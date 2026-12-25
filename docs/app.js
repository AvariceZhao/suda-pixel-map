/* Copyright (c) 2026 AvariceZhao · LicenseRef-MITNC-1.1 · see LICENSE.txt | Three.js · MIT · see three.LICENSE.txt */
(()=>{var md=0,xu=1,gd=2;var _u=1,xd=2,cr=3,wr=0,qn=1,Ii=2,Ir=0,Ds=1,bo=2,vu=3,yu=4,_d=5,jr=100,vd=101,yd=102,bd=103,Md=104,Sd=200,wd=201,Td=202,Ed=203,Al=204,Cl=205,Ad=206,Cd=207,Rd=208,Id=209,Pd=210,Ld=211,Dd=212,Ud=213,Fd=214,Kl=0,Ql=1,ec=2,Us=3,tc=4,nc=5,ic=6,rc=7,bu=0,Nd=1,zd=2,Pr=0,kd=1,Od=2,Bd=3,Vd=4,Hd=5,Gd=6,Wd=7;var Mu=300,Vs=301,Hs=302,sc=303,ac=304,Mo=306,Rl=1e3,$r=1001,Il=1002,vn=1003,Xd=1004;var So=1005;var Yi=1006,oc=1007;var ss=1008;var hr=1009,Su=1010,wu=1011,Ra=1012,lc=1013,Ji=1014,$i=1015,Ia=1016,cc=1017,hc=1018,Gs=1020,Tu=35902,Eu=1021,Au=1022,Pi=1023,Cu=1024,Ru=1025,Ls=1026,Fs=1027,uc=1028,fc=1029,Iu=1030,dc=1031;var pc=1033,wo=33776,To=33777,Eo=33778,Ao=33779,mc=35840,gc=35841,xc=35842,_c=35843,vc=36196,yc=37492,bc=37496,Mc=37808,Sc=37809,wc=37810,Tc=37811,Ec=37812,Ac=37813,Cc=37814,Rc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Uc=37820,Fc=37821,Co=36492,Nc=36494,zc=36495,Pu=36283,kc=36284,Oc=36285,Bc=36286;var to=2300,Pl=2301,El=2302,cu=2400,hu=2401,uu=2402;var qd=3200,Yd=3201;var Zd=0,Jd=1,Lr="",fi="srgb",Ns="srgb-linear",no="linear",zt="srgb";var Ps=7680;var fu=519,$d=512,jd=513,Kd=514,Lu=515,Qd=516,ep=517,tp=518,np=519,du=35044;var Du="300 es",ar=2e3,io=2001,Tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vh=Math.PI/180,Ll=180/Math.PI;function Ro(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function a0(n,e){return(n%e+e)%e}function Hh(n,e,t){return(1-t)*n+t*e}function Za(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ei(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var At=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],S=r[1],v=r[4],y=r[7],I=r[2],C=r[5],R=r[8];return s[0]=a*x+o*S+l*I,s[3]=a*m+o*v+l*C,s[6]=a*p+o*y+l*R,s[1]=c*x+h*S+f*I,s[4]=c*m+h*v+f*C,s[7]=c*p+h*y+f*R,s[2]=u*x+d*S+g*I,s[5]=u*m+d*v+g*C,s[8]=u*p+d*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,g=t*f+i*u+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new et;function Uu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ip(){let n=ro("canvas");return n.style.display="block",n}var Yf={};function Ws(n){n in Yf||(Yf[n]=!0,console.warn(n))}function rp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function sp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ap(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Zf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o0(){let n={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===zt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(r.r=Aa(r.r),r.g=Aa(r.g),r.b=Aa(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?no:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ns]:{primaries:e,whitePoint:i,transfer:no,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),n}var St=o0();function Sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var da,Dl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{da===void 0&&(da=ro("canvas")),da.width=e.width,da.height=e.height;let i=da.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=da}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Sr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sr(t[i]/255)*255):t[i]=Sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},l0=0,so=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ro(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Wh(r[a].image)):s.push(Wh(r[a]))}else s=Wh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var c0=0,Xn=class n extends Tr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$r,r=$r,s=Yi,a=ss,o=Pi,l=hr,c=n.DEFAULT_ANISOTROPY,h=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Ro(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rl:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case Il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rl:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case Il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Mu;Xn.DEFAULT_ANISOTROPY=1;var an=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,I=(p+1)/2,C=(h+u)/4,R=(f+x)/4,E=(g+m)/4;return v>y&&v>I?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=C/i,s=R/i):y>I?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=C/r,s=E/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=R/s,r=E/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(f-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends Tr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Xn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new so(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ao=class extends Xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-o,p=l*u+c*d+h*g+f*x,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let I=Math.sqrt(v),C=Math.atan2(I,p*S);m=Math.sin(m*C)/I,o=Math.sin(o*C)/I}let y=o*S;if(l=l*m+u*y,c=c*m+d*y,h=h*m+g*y,f=f*m+x*y,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[a],u=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),f=o(s/2),u=l(i/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xh.copy(this).projectOnVector(e),this.sub(Xh)}reflect(e){return this.sub(Xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new V,$f=new Er,or=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wi):Wi.fromBufferAttribute(s,a),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),al.subVectors(this.max,Ja),pa.subVectors(e.a,Ja),ma.subVectors(e.b,Ja),ga.subVectors(e.c,Ja),Gr.subVectors(ma,pa),Wr.subVectors(ga,ma),As.subVectors(pa,ga);let t=[0,-Gr.z,Gr.y,0,-Wr.z,Wr.y,0,-As.z,As.y,Gr.z,0,-Gr.x,Wr.z,0,-Wr.x,As.z,0,-As.x,-Gr.y,Gr.x,0,-Wr.y,Wr.x,0,-As.y,As.x,0];return!qh(t,pa,ma,ga,al)||(t=[1,0,0,0,1,0,0,0,1],!qh(t,pa,ma,ga,al))?!1:(ol.crossVectors(Gr,Wr),t=[ol.x,ol.y,ol.z],qh(t,pa,ma,ga,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_r=[new V,new V,new V,new V,new V,new V,new V,new V],Wi=new V,sl=new or,pa=new V,ma=new V,ga=new V,Gr=new V,Wr=new V,As=new V,Ja=new V,al=new V,ol=new V,Cs=new V;function qh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Cs.fromArray(n,s);let o=r.x*Math.abs(Cs.x)+r.y*Math.abs(Cs.y)+r.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var h0=new or,$a=new V,Yh=new V,Kr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):h0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);let t=$a.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($a,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(Yh)),this.expandByPoint($a.copy(e.center).sub(Yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vr=new V,Zh=new V,ll=new V,Xr=new V,Jh=new V,cl=new V,$h=new V,Nl=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Zh.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),Xr.copy(this.origin).sub(Zh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ll),o=Xr.dot(this.direction),l=-Xr.dot(ll),c=Xr.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=s*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Zh).addScaledVector(ll,u),d}intersectSphere(e,t){vr.subVectors(e.center,this.origin);let i=vr.dot(this.direction),r=vr.dot(vr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,i,r,s){Jh.subVectors(t,e),cl.subVectors(i,e),$h.crossVectors(Jh,cl);let a=this.direction.dot($h),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xr.subVectors(this.origin,e);let l=o*this.direction.dot(cl.crossVectors(Xr,cl));if(l<0)return null;let c=o*this.direction.dot(Jh.cross(Xr));if(c<0||l+c>a)return null;let h=-o*Xr.dot($h);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class n{constructor(e,t,i,r,s,a,o,l,c,h,f,u,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,f,u,d,g,x,m)}set(e,t,i,r,s,a,o,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/xa.setFromMatrixColumn(e,0).length(),s=1/xa.setFromMatrixColumn(e,1).length(),a=1/xa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;t[0]=u+x*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u0,e,f0)}lookAt(e,t,i){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),qr.crossVectors(i,hi),qr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),qr.crossVectors(i,hi)),qr.normalize(),hl.crossVectors(hi,qr),r[0]=qr.x,r[4]=hl.x,r[8]=hi.x,r[1]=qr.y,r[5]=hl.y,r[9]=hi.y,r[2]=qr.z,r[6]=hl.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],v=i[7],y=i[11],I=i[15],C=r[0],R=r[4],E=r[8],w=r[12],M=r[1],P=r[5],H=r[9],N=r[13],W=r[2],$=r[6],X=r[10],ne=r[14],G=r[3],ce=r[7],_e=r[11],Pe=r[15];return s[0]=a*C+o*M+l*W+c*G,s[4]=a*R+o*P+l*$+c*ce,s[8]=a*E+o*H+l*X+c*_e,s[12]=a*w+o*N+l*ne+c*Pe,s[1]=h*C+f*M+u*W+d*G,s[5]=h*R+f*P+u*$+d*ce,s[9]=h*E+f*H+u*X+d*_e,s[13]=h*w+f*N+u*ne+d*Pe,s[2]=g*C+x*M+m*W+p*G,s[6]=g*R+x*P+m*$+p*ce,s[10]=g*E+x*H+m*X+p*_e,s[14]=g*w+x*N+m*ne+p*Pe,s[3]=S*C+v*M+y*W+I*G,s[7]=S*R+v*P+y*$+I*ce,s[11]=S*E+v*H+y*X+I*_e,s[15]=S*w+v*N+y*ne+I*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*f-r*c*f-s*o*u+i*c*u+r*o*d-i*l*d)+x*(+t*l*d-t*c*u+s*a*u-r*a*d+r*c*h-s*l*h)+m*(+t*c*f-t*o*d-s*a*f+i*a*d+s*o*h-i*c*h)+p*(-r*o*h-t*l*f+t*o*u+r*a*f-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],S=f*m*c-x*u*c+x*l*d-o*m*d-f*l*p+o*u*p,v=g*u*c-h*m*c-g*l*d+a*m*d+h*l*p-a*u*p,y=h*x*c-g*f*c+g*o*d-a*x*d-h*o*p+a*f*p,I=g*f*l-h*x*l-g*o*u+a*x*u+h*o*m-a*f*m,C=t*S+i*v+r*y+s*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=S*R,e[1]=(x*u*s-f*m*s-x*r*d+i*m*d+f*r*p-i*u*p)*R,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*p+i*l*p)*R,e[3]=(f*l*s-o*u*s-f*r*c+i*u*c+o*r*d-i*l*d)*R,e[4]=v*R,e[5]=(h*m*s-g*u*s+g*r*d-t*m*d-h*r*p+t*u*p)*R,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*R,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*d+t*l*d)*R,e[8]=y*R,e[9]=(g*f*s-h*x*s-g*i*d+t*x*d+h*i*p-t*f*p)*R,e[10]=(a*x*s-g*o*s+g*i*c-t*x*c-a*i*p+t*o*p)*R,e[11]=(h*o*s-a*f*s-h*i*c+t*f*c+a*i*d-t*o*d)*R,e[12]=I*R,e[13]=(h*x*r-g*f*r+g*i*u-t*x*u-h*i*m+t*f*m)*R,e[14]=(g*o*r-a*x*r-g*i*l+t*x*l+a*i*m-t*o*m)*R,e[15]=(a*f*r-h*o*r+h*i*l-t*f*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,g=s*f,x=a*h,m=a*f,p=o*f,S=l*c,v=l*h,y=l*f,I=i.x,C=i.y,R=i.z;return r[0]=(1-(x+p))*I,r[1]=(d+y)*I,r[2]=(g-v)*I,r[3]=0,r[4]=(d-y)*C,r[5]=(1-(u+p))*C,r[6]=(m+S)*C,r[7]=0,r[8]=(g+v)*R,r[9]=(m-S)*R,r[10]=(1-(u+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=xa.set(r[0],r[1],r[2]).length(),a=xa.set(r[4],r[5],r[6]).length(),o=xa.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xi.copy(this);let c=1/s,h=1/a,f=1/o;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,t.setFromRotationMatrix(Xi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ar){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),u=(i+r)/(i-r),d,g;if(o===ar)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===io)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ar){let l=this.elements,c=1/(t-e),h=1/(i-r),f=1/(a-s),u=(t+e)*c,d=(i+r)*h,g,x;if(o===ar)g=(a+s)*f,x=-2*f;else if(o===io)g=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xa=new V,Xi=new Xt,u0=new V(0,0,0),f0=new V(1,1,1),qr=new V,hl=new V,hi=new V,jf=new Xt,Kf=new Er,lr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d0=0,Qf=new V,_a=new Er,yr=new Xt,ul=new V,ja=new V,p0=new V,m0=new Er,ed=new V(1,0,0),td=new V(0,1,0),nd=new V(0,0,1),id={type:"added"},g0={type:"removed"},va={type:"childadded",child:null},jh={type:"childremoved",child:null},Ci=class n extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new lr,i=new Er,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xt},normalMatrix:{value:new et}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.multiply(_a),this}rotateOnWorldAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.premultiply(_a),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ul.copy(e):ul.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(ja,ul,this.up):yr.lookAt(ul,ja,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),_a.setFromRotationMatrix(yr),this.quaternion.premultiply(_a.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),va.child=e,this.dispatchEvent(va),va.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g0),jh.child=e,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),va.child=e,this.dispatchEvent(va),va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,p0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,m0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ci.DEFAULT_UP=new V(0,1,0);Ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=new V,br=new V,Kh=new V,Mr=new V,ya=new V,ba=new V,rd=new V,Qh=new V,eu=new V,tu=new V,nu=new an,iu=new an,ru=new an,Jr=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),qi.subVectors(e,t),r.cross(qi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){qi.subVectors(r,t),br.subVectors(i,t),Kh.subVectors(e,t);let a=qi.dot(qi),o=qi.dot(br),l=qi.dot(Kh),c=br.dot(br),h=br.dot(Kh),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Mr)===null?!1:Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mr.x),l.addScaledVector(a,Mr.y),l.addScaledVector(o,Mr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return nu.setScalar(0),iu.setScalar(0),ru.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,i),ru.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(nu,s.x),a.addScaledVector(iu,s.y),a.addScaledVector(ru,s.z),a}static isFrontFacing(e,t,i,r){return qi.subVectors(i,t),br.subVectors(e,t),qi.cross(br).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),br.subVectors(this.a,this.b),qi.cross(br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ya.subVectors(r,i),ba.subVectors(s,i),Qh.subVectors(e,i);let l=ya.dot(Qh),c=ba.dot(Qh);if(l<=0&&c<=0)return t.copy(i);eu.subVectors(e,r);let h=ya.dot(eu),f=ba.dot(eu);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(ya,a);tu.subVectors(e,s);let d=ya.dot(tu),g=ba.dot(tu);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ba,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return rd.subVectors(s,r),o=(f-h)/(f-h+(d-g)),t.copy(r).addScaledVector(rd,o);let p=1/(m+x+u);return a=x*p,o=u*p,t.copy(i).addScaledVector(ya,a).addScaledVector(ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function su(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var It=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=St.workingColorSpace){if(e=a0(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=su(a,s,e+1/3),this.g=su(a,s,e),this.b=su(a,s,e-1/3)}return St.toWorkingColorSpace(this,r),this}setStyle(e,t=fi){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fi){let i=op[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return St.fromWorkingColorSpace(kn.copy(this),e),Math.round(ft(kn.r*255,0,255))*65536+Math.round(ft(kn.g*255,0,255))*256+Math.round(ft(kn.b*255,0,255))}getHexString(e=fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.fromWorkingColorSpace(kn.copy(this),t);let i=kn.r,r=kn.g,s=kn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.fromWorkingColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=fi){St.fromWorkingColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,r=kn.b;return e!==fi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yr),this.setHSL(Yr.h+e,Yr.s+t,Yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yr),e.getHSL(fl);let i=Hh(Yr.h,fl.h,t),r=Hh(Yr.s,fl.s,t),s=Hh(Yr.l,fl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new It;It.NAMES=op;var x0=0,zs=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=Ds,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Cl,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==wr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Al&&(i.blendSrc=this.blendSrc),this.blendDst!==Cl&&(i.blendDst=this.blendDst),this.blendEquation!==jr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ar=class extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new V,dl=new At,ti=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=du,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix3(e),this.setXY(t,dl.x,dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Za(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Za(t,this.array)),t}setX(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Za(t,this.array)),t}setY(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Za(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Za(t,this.array)),t}setW(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),i=ei(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),i=ei(i,this.array),r=ei(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),i=ei(i,this.array),r=ei(r,this.array),s=ei(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==du&&(e.usage=this.usage),e}};var lo=class extends ti{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var co=class extends ti{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Wn=class extends ti{constructor(e,t,i){super(new Float32Array(e),t,i)}},_0=0,Ai=new Xt,au=new Ci,Ma=new V,ui=new or,Ka=new or,An=new V,Zi=class n extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?co:lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wn(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(ui.min,Ka.min),ui.expandByPoint(An),An.addVectors(ui.max,Ka.max),ui.expandByPoint(An)):(ui.expandByPoint(Ka.min),ui.expandByPoint(Ka.max))}ui.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)An.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(An));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)An.fromBufferAttribute(o,c),l&&(Ma.fromBufferAttribute(e,c),An.add(Ma)),r=Math.max(r,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new V,l[E]=new V;let c=new V,h=new V,f=new V,u=new At,d=new At,g=new At,x=new V,m=new V;function p(E,w,M){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),u.fromBufferAttribute(s,E),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[E].add(x),o[w].add(x),o[M].add(x),l[E].add(m),l[w].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,w=S.length;E<w;++E){let M=S[E],P=M.start,H=M.count;for(let N=P,W=P+H;N<W;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new V,y=new V,I=new V,C=new V;function R(E){I.fromBufferAttribute(r,E),C.copy(I);let w=o[E];v.copy(w),v.sub(I.multiplyScalar(I.dot(w))).normalize(),y.crossVectors(C,w);let P=y.dot(l[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,P)}for(let E=0,w=S.length;E<w;++E){let M=S[E],P=M.start,H=M.count;for(let N=P,W=P+H;N<W;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ti(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new ti(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new Xt,Rs=new Nl,pl=new Kr,ad=new V,ml=new V,gl=new V,xl=new V,ou=new V,_l=new V,od=new V,vl=new V,Cn=class extends Ci{constructor(e=new Zi,t=new Ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_l.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(ou.fromBufferAttribute(f,e),a?_l.addScaledVector(ou,h):_l.addScaledVector(ou.sub(t),h))}t.add(_l)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),Rs.copy(e.ray).recast(e.near),!(pl.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(pl,ad)===null||Rs.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(sd.copy(s).invert(),Rs.copy(e.ray).applyMatrix4(sd),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,I=v;y<I;y+=3){let C=o.getX(y),R=o.getX(y+1),E=o.getX(y+2);r=yl(this,p,e,i,c,h,f,C,R,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);r=yl(this,a,e,i,c,h,f,S,v,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,I=v;y<I;y+=3){let C=y,R=y+1,E=y+2;r=yl(this,p,e,i,c,h,f,C,R,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,v=m+1,y=m+2;r=yl(this,a,e,i,c,h,f,S,v,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function v0(n,e,t,i,r,s,a,o){let l;if(e.side===qn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===wr,o),l===null)return null;vl.copy(o),vl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:n}}function yl(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,ml),n.getVertexPosition(l,gl),n.getVertexPosition(c,xl);let h=v0(n,e,t,i,ml,gl,xl,od);if(h){let f=new V;Jr.getBarycoord(od,ml,gl,xl,f),r&&(h.uv=Jr.getInterpolatedAttribute(r,o,l,c,f,new At)),s&&(h.uv1=Jr.getInterpolatedAttribute(s,o,l,c,f,new At)),a&&(h.normal=Jr.getInterpolatedAttribute(a,o,l,c,f,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Jr.getNormal(ml,gl,xl,u.normal),h.face=u,h.barycoord=f}return h}var Qr=class n extends Zi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Wn(c,3)),this.setAttribute("normal",new Wn(h,3)),this.setAttribute("uv",new Wn(f,2));function g(x,m,p,S,v,y,I,C,R,E,w){let M=y/R,P=I/E,H=y/2,N=I/2,W=C/2,$=R+1,X=E+1,ne=0,G=0,ce=new V;for(let _e=0;_e<X;_e++){let Pe=_e*P-N;for(let $e=0;$e<$;$e++){let Ft=$e*M-H;ce[x]=Ft*S,ce[m]=Pe*v,ce[p]=W,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[m]=0,ce[p]=C>0?1:-1,h.push(ce.x,ce.y,ce.z),f.push($e/R),f.push(1-_e/E),ne+=1}}for(let _e=0;_e<E;_e++)for(let Pe=0;Pe<R;Pe++){let $e=u+Pe+$*_e,Ft=u+Pe+$*(_e+1),Z=u+(Pe+1)+$*(_e+1),le=u+(Pe+1)+$*_e;l.push($e,Ft,le),l.push(Ft,Z,le),G+=6}o.addGroup(d,G,w),d+=G,u+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let r in i)e[r]=i[r]}return e}function y0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var lp={clone:Xs,merge:Bn},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ho=class extends Ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ar}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zr=new V,ld=new At,cd=new At,On=class extends ho{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zr.x,Zr.y).multiplyScalar(-e/Zr.z),Zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zr.x,Zr.y).multiplyScalar(-e/Zr.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sa=-90,wa=1,zl=class extends Ci{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new On(Sa,wa,e,t);r.layers=this.layers,this.add(r);let s=new On(Sa,wa,e,t);s.layers=this.layers,this.add(s);let a=new On(Sa,wa,e,t);a.layers=this.layers,this.add(a);let o=new On(Sa,wa,e,t);o.layers=this.layers,this.add(o);let l=new On(Sa,wa,e,t);l.layers=this.layers,this.add(l);let c=new On(Sa,wa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ar)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===io)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},uo=class extends Xn{constructor(e,t,i,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Vs,super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kl=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new uo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qr(5,5,5),s=new ni({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Ir});s.uniforms.tEquirect.value=t;let a=new Cn(r,s),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=Yi),new zl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}};var fo=class extends Ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ol=class extends Xn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=vn,h=vn,f,u){super(null,a,o,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class extends ti{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ta=new Xt,hd=new Xt,bl=[],ud=new or,S0=new Xt,Qa=new Cn,eo=new Kr,ks=class extends Cn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,S0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new or),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ta),ud.copy(e.boundingBox).applyMatrix4(Ta),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ta),eo.copy(e.boundingSphere).applyMatrix4(Ta),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(i),e.ray.intersectsSphere(eo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ta),hd.multiplyMatrices(i,Ta),Qa.matrixWorld=hd,Qa.raycast(e,bl);for(let a=0,o=bl.length;a<o;a++){let l=bl[a];l.instanceId=s,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ol(new Float32Array(r*this.count),r,this.count,uc,$i));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},lu=new V,w0=new V,T0=new et,sr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=lu.subVectors(i,t).cross(w0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(lu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||T0.getNormalMatrix(e),r=this.coplanarPoint(lu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new Kr,Ml=new V,po=class{constructor(e=new sr,t=new sr,i=new sr,r=new sr,s=new sr,a=new sr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ar){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],f=r[6],u=r[7],d=r[8],g=r[9],x=r[10],m=r[11],p=r[12],S=r[13],v=r[14],y=r[15];if(i[0].setComponents(l-s,u-c,m-d,y-p).normalize(),i[1].setComponents(l+s,u+c,m+d,y+p).normalize(),i[2].setComponents(l+a,u+h,m+g,y+S).normalize(),i[3].setComponents(l-a,u-h,m-g,y-S).normalize(),i[4].setComponents(l-o,u-f,m-x,y-v).normalize(),t===ar)i[5].setComponents(l+o,u+f,m+x,y+v).normalize();else if(t===io)i[5].setComponents(o,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ml.x=r.normal.x>0?e.max.x:e.min.x,Ml.y=r.normal.y>0?e.max.y:e.min.y,Ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends Ci{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ca=class extends Xn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class extends Xn{constructor(e,t,i,r,s,a,o,l,c,h=Ls){if(h!==Ls&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ls&&(i=Ji),i===void 0&&h===Fs&&(i=Gs),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var mo=class n extends Zi{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new V,h=new At;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Wn(a,3)),this.setAttribute("normal",new Wn(o,3)),this.setAttribute("uv",new Wn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var E0={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=cp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,f,u,d;if(i&&(s=P0(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<r;g+=t)f=n[g],u=n[g+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return go(s,a,t,o,l,d,0),a}};function cp(n,e,t,i,r){let s,a;if(r===H0(n,e,t,i)>0)for(s=e;s<t;s+=i)a=fd(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=fd(s,n[s],n[s+1],a);return a&&Vc(a,a.next)&&(_o(a),a=a.next),a}function Os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vc(t,t.next)||tn(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function go(n,e,t,i,r,s,a){if(!n)return;!a&&s&&N0(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?C0(n,i,r,s):A0(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),_o(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=R0(Os(n),e,t),go(n,e,t,i,r,s,2)):a===2&&I0(n,e,t,i,r,s):go(Os(n),e,t,i,r,s,1);break}}}function A0(n){let e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,f=o<l?o<c?o:c:l<c?l:c,u=r>s?r>a?r:a:s>a?s:a,d=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Ea(r,o,s,l,a,c,g.x,g.y)&&tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function C0(n,e,t,i){let r=n.prev,s=n,a=n.next;if(tn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,f=s.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=o>l?o>c?o:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=pu(d,g,e,t,i),S=pu(x,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=S;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&Ea(o,h,l,f,c,u,v.x,v.y)&&tn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Ea(o,h,l,f,c,u,y.x,y.y)&&tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&Ea(o,h,l,f,c,u,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Ea(o,h,l,f,c,u,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function R0(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Vc(r,s)&&hp(r,i,i.next,s)&&xo(r,s)&&xo(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),_o(i),_o(i.next),i=n=s),i=i.next}while(i!==n);return Os(i)}function I0(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&O0(a,o)){let l=up(a,o);a=Os(a,a.next),l=Os(l,l.next),go(a,e,t,i,r,s,0),go(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function P0(n,e,t,i){let r=[],s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=cp(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(k0(c));for(r.sort(L0),s=0;s<r.length;s++)t=D0(r[s],t);return t}function L0(n,e){return n.x-e.x}function D0(n,e){let t=U0(n,e);if(!t)return e;let i=up(t,n);return Os(i,i.next),Os(t,t.next)}function U0(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>i&&(i=u,r=t.x<t.next.x?t:t.next,u===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0,f;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Ea(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(f=Math.abs(a-t.y)/(s-t.x),xo(t,n)&&(f<h||f===h&&(t.x>r.x||t.x===r.x&&F0(r,t)))&&(r=t,h=f)),t=t.next;while(t!==o);return r}function F0(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function N0(n,e,t,i){let r=n;do r.z===0&&(r.z=pu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,z0(r)}function z0(n){let e,t,i,r,s,a,o,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(a>1);return n}function pu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function k0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ea(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function O0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!B0(n,e)&&(xo(n,e)&&xo(e,n)&&V0(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||Vc(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vc(n,e){return n.x===e.x&&n.y===e.y}function hp(n,e,t,i){let r=wl(tn(n,e,t)),s=wl(tn(n,e,i)),a=wl(tn(t,i,n)),o=wl(tn(t,i,e));return!!(r!==s&&a!==o||r===0&&Sl(n,t,e)||s===0&&Sl(n,i,e)||a===0&&Sl(t,n,i)||o===0&&Sl(t,e,i))}function Sl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function wl(n){return n>0?1:n<0?-1:0}function B0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&hp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function xo(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function V0(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function up(n,e){let t=new mu(n.i,n.x,n.y),i=new mu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function fd(n,e,t,i){let r=new mu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function H0(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var vo=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];dd(e),pd(i,e);let a=e.length;t.forEach(dd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,pd(i,t[l]);let o=E0.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function dd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function pd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Rr=class n extends Zi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*u-a;for(let v=0;v<c;v++){let y=v*f-s;g.push(y,-S,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let v=S+c*p,y=S+c*(p+1),I=S+1+c*(p+1),C=S+1+c*p;d.push(v,y,C),d.push(y,I,C)}this.setIndex(d),this.setAttribute("position",new Wn(g,3)),this.setAttribute("normal",new Wn(x,3)),this.setAttribute("uv",new Wn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bl=class extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vl=class extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function G0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Bs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends Bs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hu:s=e,o=2*t-i;break;case uu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hu:a=e,l=2*i-t;break;case uu:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,S=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let I=0;I!==o;++I)s[I]=p*a[h+I]+S*a[c+I]+v*a[l+I]+y*a[f+I];return s}},Gl=class extends Bs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},Wl=class extends Bs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ri=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tl(t,this.TimeBufferType),this.values=Tl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Tl(e.times,Array),values:Tl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case Pl:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&G0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===El,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Pl;var ns=class extends Ri{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=to;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Ri{};Xl.prototype.ValueTypeName="color";var ql=class extends Ri{};ql.prototype.ValueTypeName="number";var Yl=class extends Bs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Er.slerpFlat(s,0,a,c-o,a,c,l);return s}},yo=class extends Ri{InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ri{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=to;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Ri{};Zl.prototype.ValueTypeName="vector";var Jl=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},fp=new Jl,$l=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=class extends ho{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var jl=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Nu="\\[\\]\\.:\\/",W0=new RegExp("["+Nu+"]","g"),zu="[^"+Nu+"]",X0="[^"+Nu.replace("\\.","")+"]",q0=/((?:WC+[\/:])*)/.source.replace("WC",zu),Y0=/(WCOD+)?/.source.replace("WCOD",X0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),$0=new RegExp("^"+q0+Y0+Z0+J0+"$"),j0=["material","materials","bones","map"],gu=class{constructor(e,t,i){let r=i||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W0,"")}static parseTrackName(e){let t=$0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);j0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=gu;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);function ku(n,e,t,i){let r=K0(i);switch(t){case Eu:return n*e;case Cu:return n*e;case Ru:return n*e*2;case uc:return n*e/r.components*r.byteLength;case fc:return n*e/r.components*r.byteLength;case Iu:return n*e*2/r.components*r.byteLength;case dc:return n*e*2/r.components*r.byteLength;case Au:return n*e*3/r.components*r.byteLength;case Pi:return n*e*4/r.components*r.byteLength;case pc:return n*e*4/r.components*r.byteLength;case wo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:case _c:return Math.max(n,16)*Math.max(e,8)/4;case mc:case xc:return Math.max(n,8)*Math.max(e,8)/2;case vc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Co:case Nc:case zc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pu:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oc:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K0(n){switch(n){case hr:case Su:return{byteLength:1,components:1};case Ra:case wu:case Ia:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case Ji:case lc:case $i:return{byteLength:4,components:1};case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Np(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function em(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`#include <common>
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
}`,o2=`#if DEPTH_PACKING == 3200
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
}`,l2=`#define DISTANCE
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
}`,c2=`#define DISTANCE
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#include <common>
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#define LAMBERT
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
}`,x2=`#define LAMBERT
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
}`,_2=`#define MATCAP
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
}`,v2=`#define MATCAP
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
}`,y2=`#define NORMAL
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
}`,b2=`#define NORMAL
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
}`,M2=`#define PHONG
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
}`,S2=`#define PHONG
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
}`,w2=`#define STANDARD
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
}`,T2=`#define STANDARD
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
}`,E2=`#define TOON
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
}`,A2=`#define TOON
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
}`,C2=`uniform float size;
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
}`,R2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,L2=`uniform float rotation;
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
}`,D2=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:tm,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:rm,alphatest_fragment:sm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:bm,color_pars_vertex:Mm,color_vertex:Sm,common:wm,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Am,displacementmap_vertex:Cm,emissivemap_fragment:Rm,emissivemap_pars_fragment:Im,colorspace_fragment:Pm,colorspace_pars_fragment:Lm,envmap_fragment:Dm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Fm,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Ym,envmap_vertex:zm,fog_vertex:km,fog_pars_vertex:Om,fog_fragment:Bm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Zm,lights_toon_pars_fragment:Jm,lights_phong_fragment:$m,lights_phong_pars_fragment:jm,lights_physical_fragment:Km,lights_physical_pars_fragment:Qm,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:bg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Ag,opaque_fragment:Cg,packing:Rg,premultiplied_alpha_fragment:Ig,project_vertex:Pg,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:zg,shadowmap_vertex:kg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:Vg,skinning_vertex:Hg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:Jg,uv_pars_fragment:$g,uv_pars_vertex:jg,uv_vertex:Kg,worldpos_vertex:Qg,background_vert:e2,background_frag:t2,backgroundCube_vert:n2,backgroundCube_frag:i2,cube_vert:r2,cube_frag:s2,depth_vert:a2,depth_frag:o2,distanceRGBA_vert:l2,distanceRGBA_frag:c2,equirect_vert:h2,equirect_frag:u2,linedashed_vert:f2,linedashed_frag:d2,meshbasic_vert:p2,meshbasic_frag:m2,meshlambert_vert:g2,meshlambert_frag:x2,meshmatcap_vert:_2,meshmatcap_frag:v2,meshnormal_vert:y2,meshnormal_frag:b2,meshphong_vert:M2,meshphong_frag:S2,meshphysical_vert:w2,meshphysical_frag:T2,meshtoon_vert:E2,meshtoon_frag:A2,points_vert:C2,points_frag:R2,shadow_vert:I2,shadow_frag:P2,sprite_vert:L2,sprite_frag:D2},fe={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ur={basic:{uniforms:Bn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Bn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new It(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Bn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Bn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Bn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new It(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Bn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Bn([fe.points,fe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Bn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Bn([fe.common,fe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Bn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Bn([fe.sprite,fe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Bn([fe.common,fe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Bn([fe.lights,fe.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ur.physical={uniforms:Bn([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Hc={r:0,b:0,g:0},qs=new lr,U2=new Xt;function F2(n,e,t,i,r,s,a){let o=new It(0),l=s===!0?0:1,c,h,f=null,u=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,I=g(v);I===null?p(o,l):I&&I.isColor&&(p(I,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let I=g(y);I&&(I.isCubeTexture||I.mapping===Mo)?(h===void 0&&(h=new Cn(new Qr(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Xs(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),qs.copy(y.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U2.makeRotationFromEuler(qs)),h.material.toneMapped=St.getTransfer(I.colorSpace)!==zt,(f!==I||u!==I.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=I,u=I.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Cn(new Rr(2,2),new ni({name:"BackgroundMaterial",uniforms:Xs(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=St.getTransfer(I.colorSpace)!==zt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||u!==I.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=I,u=I.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Hc,Fu(n)),i.buffers.color.setClear(Hc.r,Hc.g,Hc.b,y,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m,dispose:S}}function N2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(M,P,H,N,W){let $=!1,X=f(N,H,P);s!==X&&(s=X,c(s.object)),$=d(M,N,H,W),$&&g(M,N,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(M,P,H,N),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,P,H){let N=H.wireframe===!0,W=i[M.id];W===void 0&&(W={},i[M.id]=W);let $=W[P.id];$===void 0&&($={},W[P.id]=$);let X=$[N];return X===void 0&&(X=u(l()),$[N]=X),X}function u(M){let P=[],H=[],N=[];for(let W=0;W<t;W++)P[W]=0,H[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,P,H,N){let W=s.attributes,$=P.attributes,X=0,ne=H.getAttributes();for(let G in ne)if(ne[G].location>=0){let _e=W[G],Pe=$[G];if(Pe===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor)),_e===void 0||_e.attribute!==Pe||Pe&&_e.data!==Pe.data)return!0;X++}return s.attributesNum!==X||s.index!==N}function g(M,P,H,N){let W={},$=P.attributes,X=0,ne=H.getAttributes();for(let G in ne)if(ne[G].location>=0){let _e=$[G];_e===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor));let Pe={};Pe.attribute=_e,_e&&_e.data&&(Pe.data=_e.data),W[G]=Pe,X++}s.attributes=W,s.attributesNum=X,s.index=N}function x(){let M=s.newAttributes;for(let P=0,H=M.length;P<H;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let H=s.newAttributes,N=s.enabledAttributes,W=s.attributeDivisors;H[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),W[M]!==P&&(n.vertexAttribDivisor(M,P),W[M]=P)}function S(){let M=s.newAttributes,P=s.enabledAttributes;for(let H=0,N=P.length;H<N;H++)P[H]!==M[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function v(M,P,H,N,W,$,X){X===!0?n.vertexAttribIPointer(M,P,H,W,$):n.vertexAttribPointer(M,P,H,N,W,$)}function y(M,P,H,N){x();let W=N.attributes,$=H.getAttributes(),X=P.defaultAttributeValues;for(let ne in $){let G=$[ne];if(G.location>=0){let ce=W[ne];if(ce===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ce!==void 0){let _e=ce.normalized,Pe=ce.itemSize,$e=e.get(ce);if($e===void 0)continue;let Ft=$e.buffer,Z=$e.type,le=$e.bytesPerElement,Re=Z===n.INT||Z===n.UNSIGNED_INT||ce.gpuType===lc;if(ce.isInterleavedBufferAttribute){let de=ce.data,Xe=de.stride,je=ce.offset;if(de.isInstancedInterleavedBuffer){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,de.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Ft);for(let ot=0;ot<G.locationSize;ot++)v(G.location+ot,Pe/G.locationSize,Z,_e,Xe*le,(je+Pe/G.locationSize*ot)*le,Re)}else{if(ce.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)p(G.location+de,ce.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let de=0;de<G.locationSize;de++)m(G.location+de);n.bindBuffer(n.ARRAY_BUFFER,Ft);for(let de=0;de<G.locationSize;de++)v(G.location+de,Pe/G.locationSize,Z,_e,Pe*le,Pe/G.locationSize*de*le,Re)}}else if(X!==void 0){let _e=X[ne];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(G.location,_e);break;case 3:n.vertexAttrib3fv(G.location,_e);break;case 4:n.vertexAttrib4fv(G.location,_e);break;default:n.vertexAttrib1fv(G.location,_e)}}}}S()}function I(){E();for(let M in i){let P=i[M];for(let H in P){let N=P[H];for(let W in N)h(N[W].object),delete N[W];delete P[H]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let H in P){let N=P[H];for(let W in N)h(N[W].object),delete N[W];delete P[H]}delete i[M.id]}function R(M){for(let P in i){let H=i[P];if(H[M.id]===void 0)continue;let N=H[M.id];for(let W in N)h(N[W].object),delete N[W];delete H[M.id]}}function E(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function z2(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function k2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Pi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let E=R===Ia&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==hr&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==$i&&!E)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:I,maxSamples:C}}function O2(n){let e=this,t=null,i=0,r=!1,s=!1,a=new sr,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||r;return r=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let S=s?0:i,v=S*4,y=p.clippingState||null;l.value=y,y=h(g,u,v,d);for(let I=0;I!==v;++I)y[I]=t[I];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(f[v]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function B2(n){let e=new WeakMap;function t(a,o){return o===sc?a.mapping=Vs:o===ac&&(a.mapping=Hs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===sc||o===ac)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new kl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var La=4,dp=[.125,.215,.35,.446,.526,.582],Js=20,Ou=new rs,pp=new It,Bu=null,Vu=0,Hu=0,Gu=!1,Zs=(1+Math.sqrt(5))/2,Pa=1/Zs,mp=[new V(-Zs,Pa,0),new V(Zs,Pa,0),new V(-Pa,0,Zs),new V(Pa,0,Zs),new V(0,Zs,-Pa),new V(0,Zs,Pa),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Xc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Bu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bu,Vu,Hu),this._renderer.xr.enabled=Gu,e.scissorTest=!1,Gc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:Ia,format:Pi,colorSpace:Ns,depthBuffer:!1},r=gp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V2(s)),this._blurMaterial=H2(s,e,t)}return r}_compileMaterial(e){let t=new Cn(this._lodPlanes[0],e);this._renderer.compile(t,Ou)}_sceneToCubeUV(e,t,i,r){let o=new On(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(pp),h.toneMapping=Pr,h.autoClear=!1;let d=new Ar({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),g=new Cn(new Qr,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(pp),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Gc(r,S*v,p>2?v:0,v,v),h.setRenderTarget(r),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Vs||e.mapping===Hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Cn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Gc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ou)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=mp[(r-s-1)%mp.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Cn(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Js-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Js;m>Js&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let p=[],S=0;for(let R=0;R<Js;++R){let E=R/x,w=Math.exp(-E*E/2);p.push(w),R===0?S+=w:R<m&&(S+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let y=this._sizeLods[r],I=3*y*(r>v-La?r-v+La:0),C=4*(this._cubeSize-y);Gc(t,I,C,3*y,2*y),l.setRenderTarget(t),l.render(f,Ou)}};function V2(n){let e=[],t=[],i=[],r=n,s=n-La+1+dp.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-La?l=dp[a-n+La-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){let R=C%3*2/3-1,E=C>2?0:-1,w=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];S.set(w,x*g*C),v.set(u,m*g*C);let M=[C,C,C,C,C,C];y.set(M,p*g*C)}let I=new Zi;I.setAttribute("position",new ti(S,x)),I.setAttribute("uv",new ti(v,m)),I.setAttribute("faceIndex",new ti(y,p)),e.push(I),r>La&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function gp(n,e,t){let i=new di(n,e,t);return i.texture.mapping=Mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function H2(n,e,t){let i=new Float32Array(Js),r=new V(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function xp(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function _p(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function Qu(){return`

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
	`}function G2(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===sc||l===ac,h=l===Vs||l===Hs;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Xc(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Xc(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function W2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ws("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function X2(n,e,t,i){let r={},s=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let v=0,y=S.length;v<y;v+=3){let I=S[v+0],C=S[v+1],R=S[v+2];u.push(I,C,C,R,R,I)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,y=S.length/3-1;v<y;v+=3){let I=v+0,C=v+1,R=v+2;u.push(I,C,C,R,R,I)}}else return;let m=new(Uu(u)?co:lo)(u,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function h(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function q2(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*a),t.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,u*a,g),t.update(d,i,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function f(u,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Y2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Z2(n,e,t){let i=new WeakMap,r=new an;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let w=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*I*4*f),R=new ao(C,y,I,f);R.type=$i,R.needsUpdate=!0;let E=v*4;for(let M=0;M<f;M++){let P=m[M],H=p[M],N=S[M],W=y*I*4*M;for(let $=0;$<P.count;$++){let X=$*E;d===!0&&(r.fromBufferAttribute(P,$),C[W+X+0]=r.x,C[W+X+1]=r.y,C[W+X+2]=r.z,C[W+X+3]=0),g===!0&&(r.fromBufferAttribute(H,$),C[W+X+4]=r.x,C[W+X+5]=r.y,C[W+X+6]=r.z,C[W+X+7]=0),x===!0&&(r.fromBufferAttribute(N,$),C[W+X+8]=r.x,C[W+X+9]=r.y,C[W+X+10]=r.z,C[W+X+11]=N.itemSize===4?r.w:1)}}u={count:f,texture:R,size:new At(y,I)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function J2(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var zp=new Xn,vp=new ts(1,1),kp=new ao,Op=new Fl,Bp=new uo,yp=[],bp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),wp=new Float32Array(4);function Ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=yp[r];if(s===void 0&&(s=new Float32Array(r),yp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function yn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yc(n,e){let t=bp[e];t===void 0&&(t=new Int32Array(e),bp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function j2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function ex(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,i))return;wp.set(i),n.uniformMatrix2fv(this.addr,!1,wp),bn(t,i)}}function tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,i))return;Sp.set(i),n.uniformMatrix3fv(this.addr,!1,Sp),bn(t,i)}}function nx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,i))return;Mp.set(i),n.uniformMatrix4fv(this.addr,!1,Mp),bn(t,i)}}function ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function ox(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function ux(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(vp.compareFunction=Lu,s=vp):s=zp,t.setTexture2D(e||s,r)}function fx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Op,r)}function dx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Bp,r)}function px(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||kp,r)}function mx(n){switch(n){case 5126:return $2;case 35664:return j2;case 35665:return K2;case 35666:return Q2;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return rx;case 35668:case 35672:return sx;case 35669:case 35673:return ax;case 5125:return ox;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(n,e){n.uniform1fv(this.addr,e)}function xx(n,e){let t=Ua(e,this.size,2);n.uniform2fv(this.addr,t)}function _x(n,e){let t=Ua(e,this.size,3);n.uniform3fv(this.addr,t)}function vx(n,e){let t=Ua(e,this.size,4);n.uniform4fv(this.addr,t)}function yx(n,e){let t=Ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bx(n,e){let t=Ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mx(n,e){let t=Ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Sx(n,e){n.uniform1iv(this.addr,e)}function wx(n,e){n.uniform2iv(this.addr,e)}function Tx(n,e){n.uniform3iv(this.addr,e)}function Ex(n,e){n.uniform4iv(this.addr,e)}function Ax(n,e){n.uniform1uiv(this.addr,e)}function Cx(n,e){n.uniform2uiv(this.addr,e)}function Rx(n,e){n.uniform3uiv(this.addr,e)}function Ix(n,e){n.uniform4uiv(this.addr,e)}function Px(n,e,t){let i=this.cache,r=e.length,s=Yc(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||zp,s[a])}function Lx(n,e,t){let i=this.cache,r=e.length,s=Yc(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Op,s[a])}function Dx(n,e,t){let i=this.cache,r=e.length,s=Yc(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Bp,s[a])}function Ux(n,e,t){let i=this.cache,r=e.length,s=Yc(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||kp,s[a])}function Fx(n){switch(n){case 5126:return gx;case 35664:return xx;case 35665:return _x;case 35666:return vx;case 35674:return yx;case 35675:return bx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return Ax;case 36294:return Cx;case 36295:return Rx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ux}}var Xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mx(t.type)}},qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fx(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function Tp(n,e){n.seq.push(e),n.map[e.id]=e}function Nx(n,e,t){let i=n.name,r=i.length;for(Wu.lastIndex=0;;){let s=Wu.exec(i),a=Wu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Tp(t,c===void 0?new Xu(o,n,e):new qu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Yu(o),Tp(t,f)),t=f}}}var Da=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Nx(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Ep(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var zx=37297,kx=0;function Ox(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ap=new et;function Bx(n){St._getMatrix(Ap,St.workingColorSpace,n);let e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case no:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Ox(n.getShaderSource(e),a)}else return r}function Vx(n,e){let t=Bx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hx(n,e){let t;switch(e){case kd:t="Linear";break;case Od:t="Reinhard";break;case Bd:t="Cineon";break;case Vd:t="ACESFilmic";break;case Gd:t="AgX";break;case Wd:t="Neutral";break;case Hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wc=new V;function Gx(){St.getLuminanceCoefficients(Wc);let n=Wc.x.toFixed(4),e=Wc.y.toFixed(4),t=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Xx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Io(n){return n!==""}function Rp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ip(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(n){return n.replace(Yx,Jx)}var Zx=new Map;function Jx(n,e){let t=rt[e];if(t===void 0){let i=Zx.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zu(t)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(n){return n.replace($x,jx)}function jx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Kx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_u?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cr&&(e="SHADOWMAP_TYPE_VSM"),e}function Qx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function t_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bu:e="ENVMAP_BLENDING_MULTIPLY";break;case Nd:e="ENVMAP_BLENDING_MIX";break;case zd:e="ENVMAP_BLENDING_ADD";break}return e}function n_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function i_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Kx(t),c=Qx(t),h=e_(t),f=t_(t),u=n_(t),d=Wx(t),g=Xx(s),x=r.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),p.length>0&&(p+=`
`)):(m=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),p=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?rt.tonemapping_pars_fragment:"",t.toneMapping!==Pr?Hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Vx("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),a=Zu(a),a=Rp(a,t),a=Ip(a,t),o=Zu(o),o=Rp(o,t),o=Ip(o,t),a=Pp(a),o=Pp(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+a,y=S+p+o,I=Ep(r,r.VERTEX_SHADER,v),C=Ep(r,r.FRAGMENT_SHADER,y);r.attachShader(x,I),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(P){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(x).trim(),N=r.getShaderInfoLog(I).trim(),W=r.getShaderInfoLog(C).trim(),$=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,I,C);else{let ne=Cp(r,I,"vertex"),G=Cp(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+ne+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||W==="")&&(X=!1);X&&(P.diagnostics={runnable:$,programLog:H,vertexShader:{log:N,prefix:m},fragmentShader:{log:W,prefix:p}})}r.deleteShader(I),r.deleteShader(C),E=new Da(r,x),w=qx(r,x)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,zx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}var r_=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $u(e),t.set(e,i)),i}},$u=class{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}};function s_(n,e,t,i,r,s,a){let o=new oo,l=new Ju,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,H,N){let W=H.fog,$=N.geometry,X=w.isMeshStandardMaterial?H.environment:null,ne=(w.isMeshStandardMaterial?t:e).get(w.envMap||X),G=ne&&ne.mapping===Mo?ne.image.height:null,ce=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let _e=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pe=_e!==void 0?_e.length:0,$e=0;$.morphAttributes.position!==void 0&&($e=1),$.morphAttributes.normal!==void 0&&($e=2),$.morphAttributes.color!==void 0&&($e=3);let Ft,Z,le,Re;if(ce){let Nt=ur[ce];Ft=Nt.vertexShader,Z=Nt.fragmentShader}else Ft=w.vertexShader,Z=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),Re=l.getFragmentShaderID(w);let de=n.getRenderTarget(),Xe=n.state.buffers.depth.getReversed(),je=N.isInstancedMesh===!0,ot=N.isBatchedMesh===!0,en=!!w.map,yt=!!w.matcap,hn=!!ne,L=!!w.aoMap,wi=!!w.lightMap,gt=!!w.bumpMap,xt=!!w.normalMap,ze=!!w.displacementMap,Yt=!!w.emissiveMap,Fe=!!w.metalnessMap,A=!!w.roughnessMap,b=w.anisotropy>0,k=w.clearcoat>0,j=w.dispersion>0,te=w.iridescence>0,J=w.sheen>0,Ue=w.transmission>0,ge=b&&!!w.anisotropyMap,Se=k&&!!w.clearcoatMap,bt=k&&!!w.clearcoatNormalMap,se=k&&!!w.clearcoatRoughnessMap,we=te&&!!w.iridescenceMap,We=te&&!!w.iridescenceThicknessMap,Ze=J&&!!w.sheenColorMap,Te=J&&!!w.sheenRoughnessMap,_t=!!w.specularMap,it=!!w.specularColorMap,Wt=!!w.specularIntensityMap,D=Ue&&!!w.transmissionMap,pe=Ue&&!!w.thicknessMap,q=!!w.gradientMap,K=!!w.alphaMap,ve=w.alphaTest>0,xe=!!w.alphaHash,nt=!!w.extensions,rn=Pr;w.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(rn=n.toneMapping);let Nn={shaderID:ce,shaderType:w.type,shaderName:w.name,vertexShader:Ft,fragmentShader:Z,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:Re,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ot,batchingColor:ot&&N._colorsTexture!==null,instancing:je,instancingColor:je&&N.instanceColor!==null,instancingMorph:je&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ns,alphaToCoverage:!!w.alphaToCoverage,map:en,matcap:yt,envMap:hn,envMapMode:hn&&ne.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:wi,bumpMap:gt,normalMap:xt,displacementMap:u&&ze,emissiveMap:Yt,normalMapObjectSpace:xt&&w.normalMapType===Jd,normalMapTangentSpace:xt&&w.normalMapType===Zd,metalnessMap:Fe,roughnessMap:A,anisotropy:b,anisotropyMap:ge,clearcoat:k,clearcoatMap:Se,clearcoatNormalMap:bt,clearcoatRoughnessMap:se,dispersion:j,iridescence:te,iridescenceMap:we,iridescenceThicknessMap:We,sheen:J,sheenColorMap:Ze,sheenRoughnessMap:Te,specularMap:_t,specularColorMap:it,specularIntensityMap:Wt,transmission:Ue,transmissionMap:D,thicknessMap:pe,gradientMap:q,opaque:w.transparent===!1&&w.blending===Ds&&w.alphaToCoverage===!1,alphaMap:K,alphaTest:ve,alphaHash:xe,combine:w.combine,mapUv:en&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:wi&&x(w.lightMap.channel),bumpMapUv:gt&&x(w.bumpMap.channel),normalMapUv:xt&&x(w.normalMap.channel),displacementMapUv:ze&&x(w.displacementMap.channel),emissiveMapUv:Yt&&x(w.emissiveMap.channel),metalnessMapUv:Fe&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:ge&&x(w.anisotropyMap.channel),clearcoatMapUv:Se&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:bt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:We&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(w.sheenRoughnessMap.channel),specularMapUv:_t&&x(w.specularMap.channel),specularColorMapUv:it&&x(w.specularColorMap.channel),specularIntensityMapUv:Wt&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:pe&&x(w.thicknessMap.channel),alphaMapUv:K&&x(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(xt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(en||K),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Xe,skinning:N.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:$e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:rn,decodeVideoTexture:en&&w.map.isVideoTexture===!0&&St.getTransfer(w.map.colorSpace)===zt,decodeVideoTextureEmissive:Yt&&w.emissiveMap.isVideoTexture===!0&&St.getTransfer(w.emissiveMap.colorSpace)===zt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ii,flipSided:w.side===qn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:nt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&w.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Nn.vertexUv1s=c.has(1),Nn.vertexUv2s=c.has(2),Nn.vertexUv3s=c.has(3),c.clear(),Nn}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(S(M,w),v(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function S(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let M=g[w.type],P;if(M){let H=ur[M];P=lp.clone(H.uniforms)}else P=w.uniforms;return P}function I(w,M){let P;for(let H=0,N=h.length;H<N;H++){let W=h[H];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new i_(n,M,w,s),h.push(P)),P}function C(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:E}}function a_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function o_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Dp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Up(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f,u,d,g,x,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function o(f,u,d,g,x,m){let p=a(f,u,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(f,u,d,g,x,m){let p=a(f,u,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||o_),i.length>1&&i.sort(u||Dp),r.length>1&&r.sort(u||Dp)}function h(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function l_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Up,n.set(i,[a])):r>=s.length?(a=new Up,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function c_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new It};break;case"SpotLight":t={position:new V,direction:new V,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new It,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new It,groundColor:new It};break;case"RectAreaLight":t={color:new It,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function h_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var u_=0;function f_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d_(n){let e=new c_,t=h_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let r=new V,s=new Xt,a=new Xt;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,v=0,y=0,I=0,C=0,R=0;c.sort(f_);for(let w=0,M=c.length;w<M;w++){let P=c[w],H=P.color,N=P.intensity,W=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*N,f+=H.g*N,u+=H.b*N;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],N);R++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,G=t.get(P);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=P.shadow.matrix,S++}i.directional[d]=X,d++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(H).multiplyScalar(N),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[x]=X;let ne=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,ne.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[x]=ne.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=$,y++}x++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(H).multiplyScalar(N),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ne=P.shadow,G=t.get(P);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,G.shadowCameraNear=ne.camera.near,G.shadowCameraFar=ne.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=X,g++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(N),X.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==v||E.numSpotShadows!==y||E.numSpotMaps!==I||E.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=v,E.numSpotShadows=y,E.numSpotMaps=I,E.numLightProbes=R,i.version=u_++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Fp(n){let e=new d_(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function p_(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Fp(n),e.set(r,[o])):s>=a.length?(o=new Fp(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`;function x_(n,e,t){let i=new po,r=new At,s=new At,a=new an,o=new Bl({depthPacking:Yd}),l=new Vl,c={},h=t.maxTextureSize,f={[wr]:qn,[qn]:wr,[Ii]:Ii},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Zi;g.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Cn(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let p=this.type;this.render=function(C,R,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ir),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=p!==cr&&this.type===cr,W=p===cr&&this.type!==cr;for(let $=0,X=C.length;$<X;$++){let ne=C[$],G=ne.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let ce=G.getFrameExtents();if(r.multiply(ce),s.copy(G.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ce.x),r.x=s.x*ce.x,G.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ce.y),r.y=s.y*ce.y,G.mapSize.y=s.y)),G.map===null||N===!0||W===!0){let Pe=this.type!==cr?{minFilter:vn,magFilter:vn}:{};G.map!==null&&G.map.dispose(),G.map=new di(r.x,r.y,Pe),G.map.texture.name=ne.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let _e=G.getViewportCount();for(let Pe=0;Pe<_e;Pe++){let $e=G.getViewport(Pe);a.set(s.x*$e.x,s.y*$e.y,s.x*$e.z,s.y*$e.w),H.viewport(a),G.updateMatrices(ne,Pe),i=G.getFrustum(),y(R,E,G.camera,ne,this.type)}G.isPointLightShadow!==!0&&this.type===cr&&S(G,E),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,P)};function S(C,R){let E=e.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new di(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,E,u,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,E,d,x,null)}function v(C,R,E,w){let M=null,P=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)M=P;else if(M=E.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=M.uuid,N=R.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let $=W[N];$===void 0&&($=M.clone(),W[N]=$,R.addEventListener("dispose",I)),M=$}if(M.visible=R.visible,M.wireframe=R.wireframe,w===cr?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=n.properties.get(M);H.light=E}return M}function y(C,R,E,w,M){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===cr)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let N=e.update(C),W=C.material;if(Array.isArray(W)){let $=N.groups;for(let X=0,ne=$.length;X<ne;X++){let G=$[X],ce=W[G.materialIndex];if(ce&&ce.visible){let _e=v(C,ce,w,M);C.onBeforeShadow(n,C,R,E,N,_e,G),n.renderBufferDirect(E,null,N,_e,C,G),C.onAfterShadow(n,C,R,E,N,_e,G)}}}else if(W.visible){let $=v(C,W,w,M);C.onBeforeShadow(n,C,R,E,N,$,null),n.renderBufferDirect(E,null,N,$,C,null),C.onAfterShadow(n,C,R,E,N,$,null)}}let H=C.children;for(let N=0,W=H.length;N<W;N++)y(H[N],R,E,w,M)}function I(C){C.target.removeEventListener("dispose",I);for(let E in c){let w=c[E],M=C.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var __={[Kl]:Ql,[ec]:ic,[tc]:rc,[Us]:nc,[Ql]:Kl,[ic]:ec,[rc]:tc,[nc]:Us};function v_(n,e){function t(){let D=!1,pe=new an,q=null,K=new an(0,0,0,0);return{setMask:function(ve){q!==ve&&!D&&(n.colorMask(ve,ve,ve,ve),q=ve)},setLocked:function(ve){D=ve},setClear:function(ve,xe,nt,rn,Nn){Nn===!0&&(ve*=rn,xe*=rn,nt*=rn),pe.set(ve,xe,nt,rn),K.equals(pe)===!1&&(n.clearColor(ve,xe,nt,rn),K.copy(pe))},reset:function(){D=!1,q=null,K.set(-1,0,0,0)}}}function i(){let D=!1,pe=!1,q=null,K=null,ve=null;return{setReversed:function(xe){if(pe!==xe){let nt=e.get("EXT_clip_control");pe?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let rn=ve;ve=null,this.setClear(rn)}pe=xe},getReversed:function(){return pe},setTest:function(xe){xe?de(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(xe){q!==xe&&!D&&(n.depthMask(xe),q=xe)},setFunc:function(xe){if(pe&&(xe=__[xe]),K!==xe){switch(xe){case Kl:n.depthFunc(n.NEVER);break;case Ql:n.depthFunc(n.ALWAYS);break;case ec:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case tc:n.depthFunc(n.EQUAL);break;case nc:n.depthFunc(n.GEQUAL);break;case ic:n.depthFunc(n.GREATER);break;case rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=xe}},setLocked:function(xe){D=xe},setClear:function(xe){ve!==xe&&(pe&&(xe=1-xe),n.clearDepth(xe),ve=xe)},reset:function(){D=!1,q=null,K=null,ve=null,pe=!1}}}function r(){let D=!1,pe=null,q=null,K=null,ve=null,xe=null,nt=null,rn=null,Nn=null;return{setTest:function(Nt){D||(Nt?de(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Nt){pe!==Nt&&!D&&(n.stencilMask(Nt),pe=Nt)},setFunc:function(Nt,Hi,xr){(q!==Nt||K!==Hi||ve!==xr)&&(n.stencilFunc(Nt,Hi,xr),q=Nt,K=Hi,ve=xr)},setOp:function(Nt,Hi,xr){(xe!==Nt||nt!==Hi||rn!==xr)&&(n.stencilOp(Nt,Hi,xr),xe=Nt,nt=Hi,rn=xr)},setLocked:function(Nt){D=Nt},setClear:function(Nt){Nn!==Nt&&(n.clearStencil(Nt),Nn=Nt)},reset:function(){D=!1,pe=null,q=null,K=null,ve=null,xe=null,nt=null,rn=null,Nn=null}}}let s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,I=null,C=null,R=new It(0,0,0),E=0,w=!1,M=null,P=null,H=null,N=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=ne>=1):G.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=ne>=2);let ce=null,_e={},Pe=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),Ft=new an().fromArray(Pe),Z=new an().fromArray($e);function le(D,pe,q,K){let ve=new Uint8Array(4),xe=n.createTexture();n.bindTexture(D,xe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<q;nt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(pe+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return xe}let Re={};Re[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(Us),gt(!1),xt(xu),de(n.CULL_FACE),L(Ir);function de(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Xe(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function je(D,pe){return f[D]!==pe?(n.bindFramebuffer(D,pe),f[D]=pe,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pe),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function ot(D,pe){let q=d,K=!1;if(D){q=u.get(pe),q===void 0&&(q=[],u.set(pe,q));let ve=D.textures;if(q.length!==ve.length||q[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,nt=ve.length;xe<nt;xe++)q[xe]=n.COLOR_ATTACHMENT0+xe;q.length=ve.length,K=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,K=!0);K&&n.drawBuffers(q)}function en(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let yt={[jr]:n.FUNC_ADD,[vd]:n.FUNC_SUBTRACT,[yd]:n.FUNC_REVERSE_SUBTRACT};yt[bd]=n.MIN,yt[Md]=n.MAX;let hn={[Sd]:n.ZERO,[wd]:n.ONE,[Td]:n.SRC_COLOR,[Al]:n.SRC_ALPHA,[Pd]:n.SRC_ALPHA_SATURATE,[Rd]:n.DST_COLOR,[Ad]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[Cl]:n.ONE_MINUS_SRC_ALPHA,[Id]:n.ONE_MINUS_DST_COLOR,[Cd]:n.ONE_MINUS_DST_ALPHA,[Ld]:n.CONSTANT_COLOR,[Dd]:n.ONE_MINUS_CONSTANT_COLOR,[Ud]:n.CONSTANT_ALPHA,[Fd]:n.ONE_MINUS_CONSTANT_ALPHA};function L(D,pe,q,K,ve,xe,nt,rn,Nn,Nt){if(D===Ir){x===!0&&(Xe(n.BLEND),x=!1);return}if(x===!1&&(de(n.BLEND),x=!0),D!==_d){if(D!==m||Nt!==w){if((p!==jr||y!==jr)&&(n.blendEquation(n.FUNC_ADD),p=jr,y=jr),Nt)switch(D){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,v=null,I=null,C=null,R.set(0,0,0),E=0,m=D,w=Nt}return}ve=ve||pe,xe=xe||q,nt=nt||K,(pe!==p||ve!==y)&&(n.blendEquationSeparate(yt[pe],yt[ve]),p=pe,y=ve),(q!==S||K!==v||xe!==I||nt!==C)&&(n.blendFuncSeparate(hn[q],hn[K],hn[xe],hn[nt]),S=q,v=K,I=xe,C=nt),(rn.equals(R)===!1||Nn!==E)&&(n.blendColor(rn.r,rn.g,rn.b,Nn),R.copy(rn),E=Nn),m=D,w=!1}function wi(D,pe){D.side===Ii?Xe(n.CULL_FACE):de(n.CULL_FACE);let q=D.side===qn;pe&&(q=!q),gt(q),D.blending===Ds&&D.transparent===!1?L(Ir):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function xt(D){D!==md?(de(n.CULL_FACE),D!==P&&(D===xu?n.cullFace(n.BACK):D===gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),P=D}function ze(D){D!==H&&(X&&n.lineWidth(D),H=D)}function Yt(D,pe,q){D?(de(n.POLYGON_OFFSET_FILL),(N!==pe||W!==q)&&(n.polygonOffset(pe,q),N=pe,W=q)):Xe(n.POLYGON_OFFSET_FILL)}function Fe(D){D?de(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function A(D){D===void 0&&(D=n.TEXTURE0+$-1),ce!==D&&(n.activeTexture(D),ce=D)}function b(D,pe,q){q===void 0&&(ce===null?q=n.TEXTURE0+$-1:q=ce);let K=_e[q];K===void 0&&(K={type:void 0,texture:void 0},_e[q]=K),(K.type!==D||K.texture!==pe)&&(ce!==q&&(n.activeTexture(q),ce=q),n.bindTexture(D,pe||Re[D]),K.type=D,K.texture=pe)}function k(){let D=_e[ce];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function We(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ze(D){Ft.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ft.copy(D))}function Te(D){Z.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function _t(D,pe){let q=c.get(pe);q===void 0&&(q=new WeakMap,c.set(pe,q));let K=q.get(D);K===void 0&&(K=n.getUniformBlockIndex(pe,D.name),q.set(D,K))}function it(D,pe){let K=c.get(pe).get(D);l.get(pe)!==K&&(n.uniformBlockBinding(pe,K,D.__bindingPointIndex),l.set(pe,K))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ce=null,_e={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,I=null,C=null,R=new It(0,0,0),E=0,w=!1,M=null,P=null,H=null,N=null,W=null,Ft.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:Xe,bindFramebuffer:je,drawBuffers:ot,useProgram:en,setBlending:L,setMaterial:wi,setFlipSided:gt,setCullFace:xt,setLineWidth:ze,setPolygonOffset:Yt,setScissorTest:Fe,activeTexture:A,bindTexture:b,unbindTexture:k,compressedTexImage2D:j,compressedTexImage3D:te,texImage2D:we,texImage3D:We,updateUBOMapping:_t,uniformBlockBinding:it,texStorage2D:bt,texStorage3D:se,texSubImage2D:J,texSubImage3D:Ue,compressedTexSubImage2D:ge,compressedTexSubImage3D:Se,scissor:Ze,viewport:Te,reset:Wt}}function y_(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):ro("canvas")}function x(A,b,k){let j=1,te=Fe(A);if((te.width>k||te.height>k)&&(j=k/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(j*te.width),Ue=Math.floor(j*te.height);f===void 0&&(f=g(J,Ue));let ge=b?g(J,Ue):f;return ge.width=J,ge.height=Ue,ge.getContext("2d").drawImage(A,0,0,J,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Ue+")."),ge}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,b,k,j,te=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=b;if(b===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),b===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),b===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),b===n.RGBA){let Ue=te?no:St.getTransfer(j);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=Ue===zt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(A,b){let k;return A?b===null||b===Ji||b===Gs?k=n.DEPTH24_STENCIL8:b===$i?k=n.DEPTH32F_STENCIL8:b===Ra&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===Gs?k=n.DEPTH_COMPONENT24:b===$i?k=n.DEPTH_COMPONENT32F:b===Ra&&(k=n.DEPTH_COMPONENT16),k}function I(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==vn&&A.minFilter!==Yi?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){let b=A.target;b.removeEventListener("dispose",C),E(b),b.isVideoTexture&&h.delete(b)}function R(A){let b=A.target;b.removeEventListener("dispose",R),M(b)}function E(A){let b=i.get(A);if(b.__webglInit===void 0)return;let k=A.source,j=u.get(k);if(j){let te=j[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&w(A),Object.keys(j).length===0&&u.delete(k)}i.remove(A)}function w(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let k=A.source,j=u.get(k);delete j[b.__cacheKey],a.memory.textures--}function M(A){let b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let te=0;te<b.__webglFramebuffer[j].length;te++)n.deleteFramebuffer(b.__webglFramebuffer[j][te]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=A.textures;for(let j=0,te=k.length;j<te;j++){let J=i.get(k[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(k[j])}i.remove(A)}let P=0;function H(){P=0}function N(){let A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function W(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function $(A,b){let k=i.get(A);if(A.isVideoTexture&&ze(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,A,b);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function X(A,b){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Z(k,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function ne(A,b){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Z(k,A,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function G(A,b){let k=i.get(A);if(A.version>0&&k.__version!==A.version){le(k,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}let ce={[Rl]:n.REPEAT,[$r]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},_e={[vn]:n.NEAREST,[Xd]:n.NEAREST_MIPMAP_NEAREST,[So]:n.NEAREST_MIPMAP_LINEAR,[Yi]:n.LINEAR,[oc]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},Pe={[$d]:n.NEVER,[np]:n.ALWAYS,[jd]:n.LESS,[Lu]:n.LEQUAL,[Kd]:n.EQUAL,[tp]:n.GEQUAL,[Qd]:n.GREATER,[ep]:n.NOTEQUAL};function $e(A,b){if(b.type===$i&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Yi||b.magFilter===oc||b.magFilter===So||b.magFilter===ss||b.minFilter===Yi||b.minFilter===oc||b.minFilter===So||b.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ce[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ce[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ce[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,_e[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,_e[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vn||b.minFilter!==So&&b.minFilter!==ss||b.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ft(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));let j=b.source,te=u.get(j);te===void 0&&(te={},u.set(j,te));let J=W(b);if(J!==A.__cacheKey){te[J]===void 0&&(te[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[J].usedTimes++;let Ue=te[A.__cacheKey];Ue!==void 0&&(te[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&w(b)),A.__cacheKey=J,A.__webglTexture=te[J].texture}return k}function Z(A,b,k){let j=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=n.TEXTURE_3D);let te=Ft(A,b),J=b.source;t.bindTexture(j,A.__webglTexture,n.TEXTURE0+k);let Ue=i.get(J);if(J.version!==Ue.__version||te===!0){t.activeTexture(n.TEXTURE0+k);let ge=St.getPrimaries(St.workingColorSpace),Se=b.colorSpace===Lr?null:St.getPrimaries(b.colorSpace),bt=b.colorSpace===Lr||ge===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let se=x(b.image,!1,r.maxTextureSize);se=Yt(b,se);let we=s.convert(b.format,b.colorSpace),We=s.convert(b.type),Ze=v(b.internalFormat,we,We,b.colorSpace,b.isVideoTexture);$e(j,b);let Te,_t=b.mipmaps,it=b.isVideoTexture!==!0,Wt=Ue.__version===void 0||te===!0,D=J.dataReady,pe=I(b,se);if(b.isDepthTexture)Ze=y(b.format===Fs,b.type),Wt&&(it?t.texStorage2D(n.TEXTURE_2D,1,Ze,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Ze,se.width,se.height,0,we,We,null));else if(b.isDataTexture)if(_t.length>0){it&&Wt&&t.texStorage2D(n.TEXTURE_2D,pe,Ze,_t[0].width,_t[0].height);for(let q=0,K=_t.length;q<K;q++)Te=_t[q],it?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Te.width,Te.height,we,We,Te.data):t.texImage2D(n.TEXTURE_2D,q,Ze,Te.width,Te.height,0,we,We,Te.data);b.generateMipmaps=!1}else it?(Wt&&t.texStorage2D(n.TEXTURE_2D,pe,Ze,se.width,se.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,we,We,se.data)):t.texImage2D(n.TEXTURE_2D,0,Ze,se.width,se.height,0,we,We,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){it&&Wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Ze,_t[0].width,_t[0].height,se.depth);for(let q=0,K=_t.length;q<K;q++)if(Te=_t[q],b.format!==Pi)if(we!==null)if(it){if(D)if(b.layerUpdates.size>0){let ve=ku(Te.width,Te.height,b.format,b.type);for(let xe of b.layerUpdates){let nt=Te.data.subarray(xe*ve/Te.data.BYTES_PER_ELEMENT,(xe+1)*ve/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,xe,Te.width,Te.height,1,we,nt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Te.width,Te.height,se.depth,we,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Ze,Te.width,Te.height,se.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Te.width,Te.height,se.depth,we,We,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,Ze,Te.width,Te.height,se.depth,0,we,We,Te.data)}else{it&&Wt&&t.texStorage2D(n.TEXTURE_2D,pe,Ze,_t[0].width,_t[0].height);for(let q=0,K=_t.length;q<K;q++)Te=_t[q],b.format!==Pi?we!==null?it?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,q,Ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Te.width,Te.height,we,We,Te.data):t.texImage2D(n.TEXTURE_2D,q,Ze,Te.width,Te.height,0,we,We,Te.data)}else if(b.isDataArrayTexture)if(it){if(Wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Ze,se.width,se.height,se.depth),D)if(b.layerUpdates.size>0){let q=ku(se.width,se.height,b.format,b.type);for(let K of b.layerUpdates){let ve=se.data.subarray(K*q/se.data.BYTES_PER_ELEMENT,(K+1)*q/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,we,We,ve)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,We,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,se.width,se.height,se.depth,0,we,We,se.data);else if(b.isData3DTexture)it?(Wt&&t.texStorage3D(n.TEXTURE_3D,pe,Ze,se.width,se.height,se.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,We,se.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,se.width,se.height,se.depth,0,we,We,se.data);else if(b.isFramebufferTexture){if(Wt)if(it)t.texStorage2D(n.TEXTURE_2D,pe,Ze,se.width,se.height);else{let q=se.width,K=se.height;for(let ve=0;ve<pe;ve++)t.texImage2D(n.TEXTURE_2D,ve,Ze,q,K,0,we,We,null),q>>=1,K>>=1}}else if(_t.length>0){if(it&&Wt){let q=Fe(_t[0]);t.texStorage2D(n.TEXTURE_2D,pe,Ze,q.width,q.height)}for(let q=0,K=_t.length;q<K;q++)Te=_t[q],it?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,we,We,Te):t.texImage2D(n.TEXTURE_2D,q,Ze,we,We,Te);b.generateMipmaps=!1}else if(it){if(Wt){let q=Fe(se);t.texStorage2D(n.TEXTURE_2D,pe,Ze,q.width,q.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,We,se)}else t.texImage2D(n.TEXTURE_2D,0,Ze,we,We,se);m(b)&&p(j),Ue.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function le(A,b,k){if(b.image.length!==6)return;let j=Ft(A,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let J=i.get(te);if(te.version!==J.__version||j===!0){t.activeTexture(n.TEXTURE0+k);let Ue=St.getPrimaries(St.workingColorSpace),ge=b.colorSpace===Lr?null:St.getPrimaries(b.colorSpace),Se=b.colorSpace===Lr||Ue===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let bt=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,we=[];for(let K=0;K<6;K++)!bt&&!se?we[K]=x(b.image[K],!0,r.maxCubemapSize):we[K]=se?b.image[K].image:b.image[K],we[K]=Yt(b,we[K]);let We=we[0],Ze=s.convert(b.format,b.colorSpace),Te=s.convert(b.type),_t=v(b.internalFormat,Ze,Te,b.colorSpace),it=b.isVideoTexture!==!0,Wt=J.__version===void 0||j===!0,D=te.dataReady,pe=I(b,We);$e(n.TEXTURE_CUBE_MAP,b);let q;if(bt){it&&Wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,_t,We.width,We.height);for(let K=0;K<6;K++){q=we[K].mipmaps;for(let ve=0;ve<q.length;ve++){let xe=q[ve];b.format!==Pi?Ze!==null?it?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,xe.width,xe.height,Ze,xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,_t,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,xe.width,xe.height,Ze,Te,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,_t,xe.width,xe.height,0,Ze,Te,xe.data)}}}else{if(q=b.mipmaps,it&&Wt){q.length>0&&pe++;let K=Fe(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,_t,K.width,K.height)}for(let K=0;K<6;K++)if(se){it?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,we[K].width,we[K].height,Ze,Te,we[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,_t,we[K].width,we[K].height,0,Ze,Te,we[K].data);for(let ve=0;ve<q.length;ve++){let nt=q[ve].image[K].image;it?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,nt.width,nt.height,Ze,Te,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,_t,nt.width,nt.height,0,Ze,Te,nt.data)}}else{it?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ze,Te,we[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,_t,Ze,Te,we[K]);for(let ve=0;ve<q.length;ve++){let xe=q[ve];it?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,Ze,Te,xe.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,_t,Ze,Te,xe.image[K])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),J.__version=te.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Re(A,b,k,j,te,J){let Ue=s.convert(k.format,k.colorSpace),ge=s.convert(k.type),Se=v(k.internalFormat,Ue,ge,k.colorSpace),bt=i.get(b),se=i.get(k);if(se.__renderTarget=b,!bt.__hasExternalTextures){let we=Math.max(1,b.width>>J),We=Math.max(1,b.height>>J);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,J,Se,we,We,b.depth,0,Ue,ge,null):t.texImage2D(te,J,Se,we,We,0,Ue,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),xt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,te,se.__webglTexture,0,gt(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,te,se.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(A,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let j=b.depthTexture,te=j&&j.isDepthTexture?j.type:null,J=y(b.stencilBuffer,te),Ue=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=gt(b);xt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,J,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,J,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,J,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,A)}else{let j=b.textures;for(let te=0;te<j.length;te++){let J=j[te],Ue=s.convert(J.format,J.colorSpace),ge=s.convert(J.type),Se=v(J.internalFormat,Ue,ge,J.colorSpace),bt=gt(b);k&&xt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,Se,b.width,b.height):xt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,Se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Se,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let te=j.__webglTexture,J=gt(b);if(b.depthTexture.format===Ls)xt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(b.depthTexture.format===Fs)xt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function je(A){let b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Xe(b.__webglFramebuffer,A)}else if(k){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=n.createRenderbuffer(),de(b.__webglDepthbuffer[j],A,!1);else{let te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),de(b.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(A,b,k){let j=i.get(A);b!==void 0&&Re(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&je(A)}function en(A){let b=A.texture,k=i.get(A),j=i.get(b);A.addEventListener("dispose",R);let te=A.textures,J=A.isWebGLCubeRenderTarget===!0,Ue=te.length>1;if(Ue||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=b.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ge]=[];for(let Se=0;Se<b.mipmaps.length;Se++)k.__webglFramebuffer[ge][Se]=n.createFramebuffer()}else k.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ge=0;ge<b.mipmaps.length;ge++)k.__webglFramebuffer[ge]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ge=0,Se=te.length;ge<Se;ge++){let bt=i.get(te[ge]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&xt(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ge=0;ge<te.length;ge++){let Se=te[ge];k.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ge]);let bt=s.convert(Se.format,Se.colorSpace),se=s.convert(Se.type),we=v(Se.internalFormat,bt,se,Se.colorSpace,A.isXRRenderTarget===!0),We=gt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,we,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,k.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),de(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),$e(n.TEXTURE_CUBE_MAP,b);for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)Re(k.__webglFramebuffer[ge][Se],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se);else Re(k.__webglFramebuffer[ge],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,Se=te.length;ge<Se;ge++){let bt=te[ge],se=i.get(bt);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),$e(n.TEXTURE_2D,bt),Re(k.__webglFramebuffer,A,bt,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),m(bt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),$e(ge,b),b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)Re(k.__webglFramebuffer[Se],A,b,n.COLOR_ATTACHMENT0,ge,Se);else Re(k.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ge,0);m(b)&&p(ge),t.unbindTexture()}A.depthBuffer&&je(A)}function yt(A){let b=A.textures;for(let k=0,j=b.length;k<j;k++){let te=b[k];if(m(te)){let J=S(A),Ue=i.get(te).__webglTexture;t.bindTexture(J,Ue),p(J),t.unbindTexture()}}}let hn=[],L=[];function wi(A){if(A.samples>0){if(xt(A)===!1){let b=A.textures,k=A.width,j=A.height,te=n.COLOR_BUFFER_BIT,J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(A),ge=b.length>1;if(ge)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Se]);let bt=i.get(b[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,te,n.NEAREST),l===!0&&(hn.length=0,L.length=0,hn.push(n.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(hn.push(J),L.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Se]);let bt=i.get(b[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,bt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function gt(A){return Math.min(r.maxSamples,A.samples)}function xt(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Yt(A,b){let k=A.colorSpace,j=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ns&&k!==Lr&&(St.getTransfer(k)===zt?(j!==Pi||te!==hr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Fe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=H,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=G,this.rebindTextures=ot,this.setupRenderTarget=en,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=wi,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=xt}function b_(n,e){function t(i,r=Lr){let s,a=St.getTransfer(r);if(i===hr)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Su)return n.BYTE;if(i===wu)return n.SHORT;if(i===Ra)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===Ia)return n.HALF_FLOAT;if(i===Eu)return n.ALPHA;if(i===Au)return n.RGB;if(i===Pi)return n.RGBA;if(i===Cu)return n.LUMINANCE;if(i===Ru)return n.LUMINANCE_ALPHA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===uc)return n.RED;if(i===fc)return n.RED_INTEGER;if(i===Iu)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===wo||i===To||i===Eo||i===Ao)if(a===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===xc||i===_c)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===yc||i===bc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vc||i===yc)return a===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Fc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Mc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ec)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ac)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Nc||i===zc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Co)return a===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pu||i===kc||i===Oc||i===Bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Co)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var M_={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Xn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ni({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cn(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Tr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=new ju,m=t.getContextAttributes(),p=null,S=null,v=[],y=[],I=new At,C=null,R=new On;R.viewport=new an;let E=new On;E.viewport=new an;let w=[R,E],M=new jl,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=v[Z];return le===void 0&&(le=new Po,v[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=v[Z];return le===void 0&&(le=new Po,v[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=v[Z];return le===void 0&&(le=new Po,v[Z]=le),le.getHandSpace()};function N(Z){let le=y.indexOf(Z.inputSource);if(le===-1)return;let Re=v[le];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,c||a),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",$);for(let Z=0;Z<v.length;Z++){let le=y[Z];le!==null&&(y[Z]=null,v[Z].disconnect(le))}P=null,H=null,x.reset(),e.setRenderTarget(p),d=null,u=null,f=null,r=null,S=null,Ft.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",W),r.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Re=null,de=null,Xe=null;m.depth&&(Xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=m.stencil?Fs:Ls,de=m.stencil?Gs:Ji);let je={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:s};f=new XRWebGLBinding(r,t),u=f.createProjectionLayer(je),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new di(u.textureWidth,u.textureHeight,{format:Pi,type:hr,depthTexture:new ts(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new di(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ft.setContext(r),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Z){for(let le=0;le<Z.removed.length;le++){let Re=Z.removed[le],de=y.indexOf(Re);de>=0&&(y[de]=null,v[de].disconnect(Re))}for(let le=0;le<Z.added.length;le++){let Re=Z.added[le],de=y.indexOf(Re);if(de===-1){for(let je=0;je<v.length;je++)if(je>=y.length){y.push(Re),de=je;break}else if(y[je]===null){y[je]=Re,de=je;break}if(de===-1)break}let Xe=v[de];Xe&&Xe.connect(Re)}}let X=new V,ne=new V;function G(Z,le,Re){X.setFromMatrixPosition(le.matrixWorld),ne.setFromMatrixPosition(Re.matrixWorld);let de=X.distanceTo(ne),Xe=le.projectionMatrix.elements,je=Re.projectionMatrix.elements,ot=Xe[14]/(Xe[10]-1),en=Xe[14]/(Xe[10]+1),yt=(Xe[9]+1)/Xe[5],hn=(Xe[9]-1)/Xe[5],L=(Xe[8]-1)/Xe[0],wi=(je[8]+1)/je[0],gt=ot*L,xt=ot*wi,ze=de/(-L+wi),Yt=ze*-L;if(le.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Yt),Z.translateZ(ze),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Xe[10]===-1)Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Fe=ot+ze,A=en+ze,b=gt-Yt,k=xt+(de-Yt),j=yt*en/A*Fe,te=hn*en/A*Fe;Z.projectionMatrix.makePerspective(b,k,j,te,Fe,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ce(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let le=Z.near,Re=Z.far;x.texture!==null&&(x.depthNear>0&&(le=x.depthNear),x.depthFar>0&&(Re=x.depthFar)),M.near=E.near=R.near=le,M.far=E.far=R.far=Re,(P!==M.near||H!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,H=M.far),R.layers.mask=Z.layers.mask|2,E.layers.mask=Z.layers.mask|4,M.layers.mask=R.layers.mask|E.layers.mask;let de=Z.parent,Xe=M.cameras;ce(M,de);for(let je=0;je<Xe.length;je++)ce(Xe[je],de);Xe.length===2?G(M,R,E):M.projectionMatrix.copy(R.projectionMatrix),_e(Z,M,de)};function _e(Z,le,Re){Re===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ll*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Pe=null;function $e(Z,le){if(h=le.getViewerPose(c||a),g=le,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let de=!1;Re.length!==M.cameras.length&&(M.cameras.length=0,de=!0);for(let je=0;je<Re.length;je++){let ot=Re[je],en=null;if(d!==null)en=d.getViewport(ot);else{let hn=f.getViewSubImage(u,ot);en=hn.viewport,je===0&&(e.setRenderTargetTextures(S,hn.colorTexture,u.ignoreDepthValues?void 0:hn.depthStencilTexture),e.setRenderTarget(S))}let yt=w[je];yt===void 0&&(yt=new On,yt.layers.enable(je),yt.viewport=new an,w[je]=yt),yt.matrix.fromArray(ot.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(ot.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(en.x,en.y,en.width,en.height),je===0&&(M.matrix.copy(yt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),de===!0&&M.cameras.push(yt)}let Xe=r.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")){let je=f.getDepthInformation(Re[0]);je&&je.isValid&&je.texture&&x.init(e,je,r.renderState)}}for(let Re=0;Re<v.length;Re++){let de=y[Re],Xe=v[Re];de!==null&&Xe!==void 0&&Xe.update(de,le,c||a)}Pe&&Pe(Z,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let Ft=new Np;Ft.setAnimationLoop($e),this.setAnimationLoop=function(Z){Pe=Z},this.dispose=function(){}}},Ys=new lr,T_=new Xt;function E_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Fu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,y=S.envMapRotation;v&&(m.envMap.value=v,Ys.copy(y),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(Ys)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function A_(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let y=v.program;i.uniformBlockBinding(S,y)}function c(S,v){let y=r[S.id];y===void 0&&(g(S),y=h(S),r[S.id]=y,S.addEventListener("dispose",m));let I=v.program;i.updateUBOMapping(S,I);let C=e.render.frame;s[S.id]!==C&&(u(S),s[S.id]=C)}function h(S){let v=f();S.__bindingPointIndex=v;let y=n.createBuffer(),I=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let v=r[S.id],y=S.uniforms,I=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,R=y.length;C<R;C++){let E=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,M=E.length;w<M;w++){let P=E[w];if(d(P,C,w,I)===!0){let H=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],W=0;for(let $=0;$<N.length;$++){let X=N[$],ne=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,H+W,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,v,y,I){let C=S.value,R=v+"_"+y;if(I[R]===void 0)return typeof C=="number"||typeof C=="boolean"?I[R]=C:I[R]=C.clone(),!0;{let E=I[R];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return I[R]=C,!0}else if(E.equals(C)===!1)return E.copy(C),!0}return!1}function g(S){let v=S.uniforms,y=0,I=16;for(let R=0,E=v.length;R<E;R++){let w=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,P=w.length;M<P;M++){let H=w[M],N=Array.isArray(H.value)?H.value:[H.value];for(let W=0,$=N.length;W<$;W++){let X=N[W],ne=x(X),G=y%I,ce=G%ne.boundary,_e=G+ce;y+=ce,_e!==0&&I-_e<ne.storage&&(y+=I-_e),H.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=ne.storage}}}let C=y%I;return C>0&&(y+=I-C),S.__size=y,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let S in r)n.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var qc=class{constructor(e={}){let{canvas:t=ip(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fi,this.toneMapping=Pr,this.toneMappingExposure=1;let y=this,I=!1,C=0,R=0,E=null,w=-1,M=null,P=new an,H=new an,N=null,W=new It(0),$=0,X=t.width,ne=t.height,G=1,ce=null,_e=null,Pe=new an(0,0,X,ne),$e=new an(0,0,X,ne),Ft=!1,Z=new po,le=!1,Re=!1;this.transmissionResolutionScale=1;let de=new Xt,Xe=new Xt,je=new V,ot=new an,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function hn(){return E===null?G:1}let L=i;function wi(T,U){return t.getContext(T,U)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",xe,!1),L===null){let U="webgl2";if(L=wi(U,T),L===null)throw wi(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let gt,xt,ze,Yt,Fe,A,b,k,j,te,J,Ue,ge,Se,bt,se,we,We,Ze,Te,_t,it,Wt,D;function pe(){gt=new W2(L),gt.init(),it=new b_(L,gt),xt=new k2(L,gt,e,it),ze=new v_(L,gt),xt.reverseDepthBuffer&&u&&ze.buffers.depth.setReversed(!0),Yt=new Y2(L),Fe=new a_,A=new y_(L,gt,ze,Fe,xt,it,Yt),b=new B2(y),k=new G2(y),j=new em(L),Wt=new N2(L,j),te=new X2(L,j,Yt,Wt),J=new J2(L,te,j,Yt),Ze=new Z2(L,xt,A),se=new O2(Fe),Ue=new s_(y,b,k,gt,xt,Wt,se),ge=new E_(y,Fe),Se=new l_,bt=new p_(gt),We=new F2(y,b,k,ze,J,d,l),we=new x_(y,J,xt),D=new A_(L,Yt,xt,ze),Te=new z2(L,gt,Yt),_t=new q2(L,gt,Yt),Yt.programs=Ue.programs,y.capabilities=xt,y.extensions=gt,y.properties=Fe,y.renderLists=Se,y.shadowMap=we,y.state=ze,y.info=Yt}pe();let q=new Ku(y,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(X,ne,!1))},this.getSize=function(T){return T.set(X,ne)},this.setSize=function(T,U,O=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,ne=U,t.width=Math.floor(T*G),t.height=Math.floor(U*G),O===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(X*G,ne*G).floor()},this.setDrawingBufferSize=function(T,U,O){X=T,ne=U,G=O,t.width=Math.floor(T*O),t.height=Math.floor(U*O),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Pe)},this.setViewport=function(T,U,O,B){T.isVector4?Pe.set(T.x,T.y,T.z,T.w):Pe.set(T,U,O,B),ze.viewport(P.copy(Pe).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy($e)},this.setScissor=function(T,U,O,B){T.isVector4?$e.set(T.x,T.y,T.z,T.w):$e.set(T,U,O,B),ze.scissor(H.copy($e).multiplyScalar(G).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){ze.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(T=!0,U=!0,O=!0){let B=0;if(T){let F=!1;if(E!==null){let ie=E.texture.format;F=ie===pc||ie===dc||ie===fc}if(F){let ie=E.texture.type,me=ie===hr||ie===Ji||ie===Ra||ie===Gs||ie===cc||ie===hc,Me=We.getClearColor(),Ee=We.getClearAlpha(),Je=Me.r,Ke=Me.g,Oe=Me.b;me?(g[0]=Je,g[1]=Ke,g[2]=Oe,g[3]=Ee,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Je,x[1]=Ke,x[2]=Oe,x[3]=Ee,L.clearBufferiv(L.COLOR,0,x))}else B|=L.COLOR_BUFFER_BIT}U&&(B|=L.DEPTH_BUFFER_BIT),O&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),We.dispose(),Se.dispose(),bt.dispose(),Fe.dispose(),b.dispose(),k.dispose(),J.dispose(),Wt.dispose(),D.dispose(),Ue.dispose(),q.dispose(),q.removeEventListener("sessionstart",Bf),q.removeEventListener("sessionend",Vf),Ts.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=Yt.autoReset,U=we.enabled,O=we.autoUpdate,B=we.needsUpdate,F=we.type;pe(),Yt.autoReset=T,we.enabled=U,we.autoUpdate=O,we.needsUpdate=B,we.type=F}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let U=T.target;U.removeEventListener("dispose",nt),rn(U)}function rn(T){Nn(T),Fe.remove(T)}function Nn(T){let U=Fe.get(T).programs;U!==void 0&&(U.forEach(function(O){Ue.releaseProgram(O)}),T.isShaderMaterial&&Ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,O,B,F,ie){U===null&&(U=en);let me=F.isMesh&&F.matrixWorld.determinant()<0,Me=e0(T,U,O,B,F);ze.setMaterial(B,me);let Ee=O.index,Je=1;if(B.wireframe===!0){if(Ee=te.getWireframeAttribute(O),Ee===void 0)return;Je=2}let Ke=O.drawRange,Oe=O.attributes.position,Mt=Ke.start*Je,Dt=(Ke.start+Ke.count)*Je;ie!==null&&(Mt=Math.max(Mt,ie.start*Je),Dt=Math.min(Dt,(ie.start+ie.count)*Je)),Ee!==null?(Mt=Math.max(Mt,0),Dt=Math.min(Dt,Ee.count)):Oe!=null&&(Mt=Math.max(Mt,0),Dt=Math.min(Dt,Oe.count));let dn=Dt-Mt;if(dn<0||dn===1/0)return;Wt.setup(F,B,Me,O,Ee);let sn,Et=Te;if(Ee!==null&&(sn=j.get(Ee),Et=_t,Et.setIndex(sn)),F.isMesh)B.wireframe===!0?(ze.setLineWidth(B.wireframeLinewidth*hn()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(F.isLine){let Ve=B.linewidth;Ve===void 0&&(Ve=1),ze.setLineWidth(Ve*hn()),F.isLineSegments?Et.setMode(L.LINES):F.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else F.isPoints?Et.setMode(L.POINTS):F.isSprite&&Et.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))Et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ve=F._multiDrawStarts,Pn=F._multiDrawCounts,Ut=F._multiDrawCount,Gi=Ee?j.get(Ee).bytesPerElement:1,fa=Fe.get(B).currentProgram.getUniforms();for(let ci=0;ci<Ut;ci++)fa.setValue(L,"_gl_DrawID",ci),Et.render(Ve[ci]/Gi,Pn[ci])}else if(F.isInstancedMesh)Et.renderInstances(Mt,dn,F.count);else if(O.isInstancedBufferGeometry){let Ve=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Pn=Math.min(O.instanceCount,Ve);Et.renderInstances(Mt,dn,Pn)}else Et.render(Mt,dn)};function Nt(T,U,O){T.transparent===!0&&T.side===Ii&&T.forceSinglePass===!1?(T.side=qn,T.needsUpdate=!0,rl(T,U,O),T.side=wr,T.needsUpdate=!0,rl(T,U,O),T.side=Ii):rl(T,U,O)}this.compile=function(T,U,O=null){O===null&&(O=T),p=bt.get(O),p.init(U),v.push(p),O.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==O&&T.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let B=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ie=F.material;if(ie)if(Array.isArray(ie))for(let me=0;me<ie.length;me++){let Me=ie[me];Nt(Me,O,F),B.add(Me)}else Nt(ie,O,F),B.add(ie)}),v.pop(),p=null,B},this.compileAsync=function(T,U,O=null){let B=this.compile(T,U,O);return new Promise(F=>{function ie(){if(B.forEach(function(me){Fe.get(me).currentProgram.isReady()&&B.delete(me)}),B.size===0){F(T);return}setTimeout(ie,10)}gt.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Hi=null;function xr(T){Hi&&Hi(T)}function Bf(){Ts.stop()}function Vf(){Ts.start()}let Ts=new Np;Ts.setAnimationLoop(xr),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(T){Hi=T,q.setAnimationLoop(T),T===null?Ts.stop():Ts.start()},q.addEventListener("sessionstart",Bf),q.addEventListener("sessionend",Vf),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,U,E),p=bt.get(T,v.length),p.init(U),v.push(p),Xe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Xe),Re=this.localClippingEnabled,le=se.init(this.clippingPlanes,Re),m=Se.get(T,S.length),m.init(),S.push(m),q.enabled===!0&&q.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&Oh(ie,U,-1/0,y.sortObjects)}Oh(T,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ce,_e),yt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,yt&&We.addToRenderList(m,T),this.info.render.frame++,le===!0&&se.beginShadows();let O=p.state.shadowsArray;we.render(O,T,U),le===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ie=U.cameras;if(F.length>0)for(let me=0,Me=ie.length;me<Me;me++){let Ee=ie[me];Gf(B,F,T,Ee)}yt&&We.render(T);for(let me=0,Me=ie.length;me<Me;me++){let Ee=ie[me];Hf(m,T,Ee,Ee.viewport)}}else F.length>0&&Gf(B,F,T,U),yt&&We.render(T),Hf(m,T,U);E!==null&&R===0&&(A.updateMultisampleRenderTarget(E),A.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(y,T,U),Wt.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],le===!0&&se.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Oh(T,U,O,B){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)O=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){B&&ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xe);let me=J.update(T),Me=T.material;Me.visible&&m.push(T,me,Me,O,ot.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){let me=J.update(T),Me=T.material;if(B&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ot.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ot.copy(me.boundingSphere.center)),ot.applyMatrix4(T.matrixWorld).applyMatrix4(Xe)),Array.isArray(Me)){let Ee=me.groups;for(let Je=0,Ke=Ee.length;Je<Ke;Je++){let Oe=Ee[Je],Mt=Me[Oe.materialIndex];Mt&&Mt.visible&&m.push(T,me,Mt,O,ot.z,Oe)}}else Me.visible&&m.push(T,me,Me,O,ot.z,null)}}let ie=T.children;for(let me=0,Me=ie.length;me<Me;me++)Oh(ie[me],U,O,B)}function Hf(T,U,O,B){let F=T.opaque,ie=T.transmissive,me=T.transparent;p.setupLightsView(O),le===!0&&se.setGlobalState(y.clippingPlanes,O),B&&ze.viewport(P.copy(B)),F.length>0&&il(F,U,O),ie.length>0&&il(ie,U,O),me.length>0&&il(me,U,O),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Gf(T,U,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new di(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Ia:hr,minFilter:ss,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let ie=p.state.transmissionRenderTarget[B.id],me=B.viewport||P;ie.setSize(me.z*y.transmissionResolutionScale,me.w*y.transmissionResolutionScale);let Me=y.getRenderTarget();y.setRenderTarget(ie),y.getClearColor(W),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),yt&&We.render(O);let Ee=y.toneMapping;y.toneMapping=Pr;let Je=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),le===!0&&se.setGlobalState(y.clippingPlanes,B),il(T,O,B),A.updateMultisampleRenderTarget(ie),A.updateRenderTargetMipmap(ie),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Oe=0,Mt=U.length;Oe<Mt;Oe++){let Dt=U[Oe],dn=Dt.object,sn=Dt.geometry,Et=Dt.material,Ve=Dt.group;if(Et.side===Ii&&dn.layers.test(B.layers)){let Pn=Et.side;Et.side=qn,Et.needsUpdate=!0,Wf(dn,O,B,sn,Et,Ve),Et.side=Pn,Et.needsUpdate=!0,Ke=!0}}Ke===!0&&(A.updateMultisampleRenderTarget(ie),A.updateRenderTargetMipmap(ie))}y.setRenderTarget(Me),y.setClearColor(W,$),Je!==void 0&&(B.viewport=Je),y.toneMapping=Ee}function il(T,U,O){let B=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ie=T.length;F<ie;F++){let me=T[F],Me=me.object,Ee=me.geometry,Je=B===null?me.material:B,Ke=me.group;Me.layers.test(O.layers)&&Wf(Me,U,O,Ee,Je,Ke)}}function Wf(T,U,O,B,F,ie){T.onBeforeRender(y,U,O,B,F,ie),T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(y,U,O,B,T,ie),F.transparent===!0&&F.side===Ii&&F.forceSinglePass===!1?(F.side=qn,F.needsUpdate=!0,y.renderBufferDirect(O,U,B,F,T,ie),F.side=wr,F.needsUpdate=!0,y.renderBufferDirect(O,U,B,F,T,ie),F.side=Ii):y.renderBufferDirect(O,U,B,F,T,ie),T.onAfterRender(y,U,O,B,F,ie)}function rl(T,U,O){U.isScene!==!0&&(U=en);let B=Fe.get(T),F=p.state.lights,ie=p.state.shadowsArray,me=F.state.version,Me=Ue.getParameters(T,F.state,ie,U,O),Ee=Ue.getProgramCacheKey(Me),Je=B.programs;B.environment=T.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(T.isMeshStandardMaterial?k:b).get(T.envMap||B.environment),B.envMapRotation=B.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Je===void 0&&(T.addEventListener("dispose",nt),Je=new Map,B.programs=Je);let Ke=Je.get(Ee);if(Ke!==void 0){if(B.currentProgram===Ke&&B.lightsStateVersion===me)return qf(T,Me),Ke}else Me.uniforms=Ue.getUniforms(T),T.onBeforeCompile(Me,y),Ke=Ue.acquireProgram(Me,Ee),Je.set(Ee,Ke),B.uniforms=Me.uniforms;let Oe=B.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=se.uniform),qf(T,Me),B.needsLights=n0(T),B.lightsStateVersion=me,B.needsLights&&(Oe.ambientLightColor.value=F.state.ambient,Oe.lightProbe.value=F.state.probe,Oe.directionalLights.value=F.state.directional,Oe.directionalLightShadows.value=F.state.directionalShadow,Oe.spotLights.value=F.state.spot,Oe.spotLightShadows.value=F.state.spotShadow,Oe.rectAreaLights.value=F.state.rectArea,Oe.ltc_1.value=F.state.rectAreaLTC1,Oe.ltc_2.value=F.state.rectAreaLTC2,Oe.pointLights.value=F.state.point,Oe.pointLightShadows.value=F.state.pointShadow,Oe.hemisphereLights.value=F.state.hemi,Oe.directionalShadowMap.value=F.state.directionalShadowMap,Oe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Oe.spotShadowMap.value=F.state.spotShadowMap,Oe.spotLightMatrix.value=F.state.spotLightMatrix,Oe.spotLightMap.value=F.state.spotLightMap,Oe.pointShadowMap.value=F.state.pointShadowMap,Oe.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Ke,B.uniformsList=null,Ke}function Xf(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Da.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function qf(T,U){let O=Fe.get(T);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function e0(T,U,O,B,F){U.isScene!==!0&&(U=en),A.resetTextureUnits();let ie=U.fog,me=B.isMeshStandardMaterial?U.environment:null,Me=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ns,Ee=(B.isMeshStandardMaterial?k:b).get(B.envMap||me),Je=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ke=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Oe=!!O.morphAttributes.position,Mt=!!O.morphAttributes.normal,Dt=!!O.morphAttributes.color,dn=Pr;B.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(dn=y.toneMapping);let sn=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Et=sn!==void 0?sn.length:0,Ve=Fe.get(B),Pn=p.state.lights;if(le===!0&&(Re===!0||T!==M)){let Gn=T===M&&B.id===w;se.setState(B,T,Gn)}let Ut=!1;B.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Pn.state.version||Ve.outputColorSpace!==Me||F.isBatchedMesh&&Ve.batching===!1||!F.isBatchedMesh&&Ve.batching===!0||F.isBatchedMesh&&Ve.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ve.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ve.instancing===!1||!F.isInstancedMesh&&Ve.instancing===!0||F.isSkinnedMesh&&Ve.skinning===!1||!F.isSkinnedMesh&&Ve.skinning===!0||F.isInstancedMesh&&Ve.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ve.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ve.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ve.instancingMorph===!1&&F.morphTexture!==null||Ve.envMap!==Ee||B.fog===!0&&Ve.fog!==ie||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==se.numPlanes||Ve.numIntersection!==se.numIntersection)||Ve.vertexAlphas!==Je||Ve.vertexTangents!==Ke||Ve.morphTargets!==Oe||Ve.morphNormals!==Mt||Ve.morphColors!==Dt||Ve.toneMapping!==dn||Ve.morphTargetsCount!==Et)&&(Ut=!0):(Ut=!0,Ve.__version=B.version);let Gi=Ve.currentProgram;Ut===!0&&(Gi=rl(B,U,F));let fa=!1,ci=!1,Ya=!1,jt=Gi.getUniforms(),Ti=Ve.uniforms;if(ze.useProgram(Gi.program)&&(fa=!0,ci=!0,Ya=!0),B.id!==w&&(w=B.id,ci=!0),fa||M!==T){ze.buffers.depth.getReversed()?(de.copy(T.projectionMatrix),sp(de),ap(de),jt.setValue(L,"projectionMatrix",de)):jt.setValue(L,"projectionMatrix",T.projectionMatrix),jt.setValue(L,"viewMatrix",T.matrixWorldInverse);let Qn=jt.map.cameraPosition;Qn!==void 0&&Qn.setValue(L,je.setFromMatrixPosition(T.matrixWorld)),xt.logarithmicDepthBuffer&&jt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&jt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,ci=!0,Ya=!0)}if(F.isSkinnedMesh){jt.setOptional(L,F,"bindMatrix"),jt.setOptional(L,F,"bindMatrixInverse");let Gn=F.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),jt.setValue(L,"boneTexture",Gn.boneTexture,A))}F.isBatchedMesh&&(jt.setOptional(L,F,"batchingTexture"),jt.setValue(L,"batchingTexture",F._matricesTexture,A),jt.setOptional(L,F,"batchingIdTexture"),jt.setValue(L,"batchingIdTexture",F._indirectTexture,A),jt.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&jt.setValue(L,"batchingColorTexture",F._colorsTexture,A));let Ei=O.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&Ze.update(F,O,Gi),(ci||Ve.receiveShadow!==F.receiveShadow)&&(Ve.receiveShadow=F.receiveShadow,jt.setValue(L,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Ti.envMap.value=Ee,Ti.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(Ti.envMapIntensity.value=U.environmentIntensity),ci&&(jt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&t0(Ti,Ya),ie&&B.fog===!0&&ge.refreshFogUniforms(Ti,ie),ge.refreshMaterialUniforms(Ti,B,G,ne,p.state.transmissionRenderTarget[T.id]),Da.upload(L,Xf(Ve),Ti,A)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Da.upload(L,Xf(Ve),Ti,A),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&jt.setValue(L,"center",F.center),jt.setValue(L,"modelViewMatrix",F.modelViewMatrix),jt.setValue(L,"normalMatrix",F.normalMatrix),jt.setValue(L,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Gn=B.uniformsGroups;for(let Qn=0,Bh=Gn.length;Qn<Bh;Qn++){let Es=Gn[Qn];D.update(Es,Gi),D.bind(Es,Gi)}}return Gi}function t0(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function n0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,U,O){Fe.get(T.texture).__webglTexture=U,Fe.get(T.depthTexture).__webglTexture=O;let B=Fe.get(T);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let O=Fe.get(T);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0};let i0=L.createFramebuffer();this.setRenderTarget=function(T,U=0,O=0){E=T,C=U,R=O;let B=!0,F=null,ie=!1,me=!1;if(T){let Ee=Fe.get(T);if(Ee.__useDefaultFramebuffer!==void 0)ze.bindFramebuffer(L.FRAMEBUFFER,null),B=!1;else if(Ee.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Ee.__hasExternalTextures)A.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Oe=T.depthTexture;if(Ee.__boundDepthTexture!==Oe){if(Oe!==null&&Fe.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let Je=T.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(me=!0);let Ke=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ke[U])?F=Ke[U][O]:F=Ke[U],ie=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?F=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ke)?F=Ke[O]:F=Ke,P.copy(T.viewport),H.copy(T.scissor),N=T.scissorTest}else P.copy(Pe).multiplyScalar(G).floor(),H.copy($e).multiplyScalar(G).floor(),N=Ft;if(O!==0&&(F=i0),ze.bindFramebuffer(L.FRAMEBUFFER,F)&&B&&ze.drawBuffers(T,F),ze.viewport(P),ze.scissor(H),ze.setScissorTest(N),ie){let Ee=Fe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,O)}else if(me){let Ee=Fe.get(T.texture),Je=U;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,O,Je)}else if(T!==null&&O!==0){let Ee=Fe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,O)}w=-1},this.readRenderTargetPixels=function(T,U,O,B,F,ie,me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){ze.bindFramebuffer(L.FRAMEBUFFER,Me);try{let Ee=T.texture,Je=Ee.format,Ke=Ee.type;if(!xt.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-B&&O>=0&&O<=T.height-F&&L.readPixels(U,O,B,F,it.convert(Je),it.convert(Ke),ie)}finally{let Ee=E!==null?Fe.get(E).__webglFramebuffer:null;ze.bindFramebuffer(L.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(T,U,O,B,F,ie,me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){let Ee=T.texture,Je=Ee.format,Ke=Ee.type;if(!xt.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-B&&O>=0&&O<=T.height-F){ze.bindFramebuffer(L.FRAMEBUFFER,Me);let Oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.bufferData(L.PIXEL_PACK_BUFFER,ie.byteLength,L.STREAM_READ),L.readPixels(U,O,B,F,it.convert(Je),it.convert(Ke),0);let Mt=E!==null?Fe.get(E).__webglFramebuffer:null;ze.bindFramebuffer(L.FRAMEBUFFER,Mt);let Dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rp(L,Dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ie),L.deleteBuffer(Oe),L.deleteSync(Dt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,O=0){T.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let B=Math.pow(2,-O),F=Math.floor(T.image.width*B),ie=Math.floor(T.image.height*B),me=U!==null?U.x:0,Me=U!==null?U.y:0;A.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,O,0,0,me,Me,F,ie),ze.unbindTexture()};let r0=L.createFramebuffer(),s0=L.createFramebuffer();this.copyTextureToTexture=function(T,U,O=null,B=null,F=0,ie=null){T.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1],U=arguments[2],ie=arguments[3]||0,O=null),ie===null&&(F!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=F,F=0):ie=0);let me,Me,Ee,Je,Ke,Oe,Mt,Dt,dn,sn=T.isCompressedTexture?T.mipmaps[ie]:T.image;if(O!==null)me=O.max.x-O.min.x,Me=O.max.y-O.min.y,Ee=O.isBox3?O.max.z-O.min.z:1,Je=O.min.x,Ke=O.min.y,Oe=O.isBox3?O.min.z:0;else{let Ei=Math.pow(2,-F);me=Math.floor(sn.width*Ei),Me=Math.floor(sn.height*Ei),T.isDataArrayTexture?Ee=sn.depth:T.isData3DTexture?Ee=Math.floor(sn.depth*Ei):Ee=1,Je=0,Ke=0,Oe=0}B!==null?(Mt=B.x,Dt=B.y,dn=B.z):(Mt=0,Dt=0,dn=0);let Et=it.convert(U.format),Ve=it.convert(U.type),Pn;U.isData3DTexture?(A.setTexture3D(U,0),Pn=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Pn=L.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Pn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let Ut=L.getParameter(L.UNPACK_ROW_LENGTH),Gi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),fa=L.getParameter(L.UNPACK_SKIP_PIXELS),ci=L.getParameter(L.UNPACK_SKIP_ROWS),Ya=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,sn.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,sn.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Je),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oe);let jt=T.isDataArrayTexture||T.isData3DTexture,Ti=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Ei=Fe.get(T),Gn=Fe.get(U),Qn=Fe.get(Ei.__renderTarget),Bh=Fe.get(Gn.__renderTarget);ze.bindFramebuffer(L.READ_FRAMEBUFFER,Qn.__webglFramebuffer),ze.bindFramebuffer(L.DRAW_FRAMEBUFFER,Bh.__webglFramebuffer);for(let Es=0;Es<Ee;Es++)jt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,F,Oe+Es),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,ie,dn+Es)),L.blitFramebuffer(Je,Ke,me,Me,Mt,Dt,me,Me,L.DEPTH_BUFFER_BIT,L.NEAREST);ze.bindFramebuffer(L.READ_FRAMEBUFFER,null),ze.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||Fe.has(T)){let Ei=Fe.get(T),Gn=Fe.get(U);ze.bindFramebuffer(L.READ_FRAMEBUFFER,r0),ze.bindFramebuffer(L.DRAW_FRAMEBUFFER,s0);for(let Qn=0;Qn<Ee;Qn++)jt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ei.__webglTexture,F,Oe+Qn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ei.__webglTexture,F),Ti?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gn.__webglTexture,ie,dn+Qn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gn.__webglTexture,ie),F!==0?L.blitFramebuffer(Je,Ke,me,Me,Mt,Dt,me,Me,L.COLOR_BUFFER_BIT,L.NEAREST):Ti?L.copyTexSubImage3D(Pn,ie,Mt,Dt,dn+Qn,Je,Ke,me,Me):L.copyTexSubImage2D(Pn,ie,Mt,Dt,Je,Ke,me,Me);ze.bindFramebuffer(L.READ_FRAMEBUFFER,null),ze.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ti?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Pn,ie,Mt,Dt,dn,me,Me,Ee,Et,Ve,sn.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Pn,ie,Mt,Dt,dn,me,Me,Ee,Et,sn.data):L.texSubImage3D(Pn,ie,Mt,Dt,dn,me,Me,Ee,Et,Ve,sn):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ie,Mt,Dt,me,Me,Et,Ve,sn.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ie,Mt,Dt,sn.width,sn.height,Et,sn.data):L.texSubImage2D(L.TEXTURE_2D,ie,Mt,Dt,me,Me,Et,Ve,sn);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ut),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Gi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,fa),L.pixelStorei(L.UNPACK_SKIP_ROWS,ci),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ya),ie===0&&U.generateMipmaps&&L.generateMipmap(Pn),ze.unbindTexture()},this.copyTextureToTexture3D=function(T,U,O=null,B=null,F=0){return T.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,T=arguments[2],U=arguments[3],F=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,O,B,F)},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),ze.unbindTexture()},this.resetState=function(){C=0,R=0,E=null,ze.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var ke=Math.PI,re=ke/2,Fn=ke*2,{sin:ue,cos:Ce,hypot:ut,sqrt:ms,min:De,max:ye,round:Ge,floor:dt,ceil:pr,atan2:jn,abs:at,pow:aM}=Math,mn=(...n)=>new V(...n),st=(n,e,t)=>De(t,ye(e,n)),ct=(n,e,t)=>n+(e-n)*t,l1=n=>n*n*(3-2*n),z=n=>document.getElementById(n),aa=n=>[...document.querySelectorAll(n)],_i=1999;function Ye(){return _i=Math.imul(_i,1664525)+1013904223>>>0,_i/4294967296}function Bt(n){return n[~~(Ye()*n.length)]}function Lt(n,e){return n+(e-n)*Ye()}function el(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var c1=n=>[(n>>16)/255,(n>>8&255)/255,(n&255)/255];var os=n=>"#"+n.toString(16).padStart(6,"0");function $t(n,e){return(De(255,(n>>16)*e)<<16)+(De(255,(n>>8&255)*e)<<8)+dt(De(255,(n&255)*e))}var kt=z("gl"),h1=z("sky"),ki=new fo,ri=new rs(-1,1,1,-1,1,3401),fn=()=>innerWidth<705,si=matchMedia("(pointer:coarse)").matches,R_=matchMedia("(prefers-reduced-motion)").matches,ai,of;var ls,oa,u1,vf,f1,yf,d1,he=innerWidth,oe=innerHeight,Qc,I_=0,Nr=0,Rt=!0,P_=0,Be=0,sh=0,Ot=2,ah=!1,cs=R_,mt=!1,Le,cn,Ht;var ea=[{name:"晨光",time:"08:30",sun:[-520,700,435],ambient:[.745,.784,.843],direct:[.355,.319,.262],sky:["#99d4df","#d9efdd","#fff1cc"],cloud:"#fffdf2",sky2:"#f9edcf"},{name:"正午",time:"12:00",sun:[-300,900,262],ambient:[.79,.814,.86],direct:[.303,.288,.243],sky:["#74c6ec","#b9e9f4","#eef8d9"],cloud:"#fffef7",sky2:"#dcf4f9"},{name:"黄昏",time:"17:40",sun:[630,386,438],ambient:[.685,.615,.722],direct:[.56,.389,.212],sky:["#959ccf","#f7bba9","#fce49b"],cloud:"#ffe4ca",sky2:"#f5ad80"},{name:"夜色",time:"20:00",sun:[-382,582,-468],ambient:[.223,.302,.447],direct:[.124,.148,.228],sky:["#0a2045","#173d66","#2d6a82"],cloud:"#a8b6dc",sky2:"#364571"}],oh=["春","夏","秋","冬"],L_=["04.05","07.15","11.12","01.12"],p1=()=>T3[ht],wt={tShadow:{value:null},tLand:{value:null},depthMatrix:{value:new Xt},texel:{value:1/3072},sunDir:{value:mn()},ambient:{value:mn()},sunColor:{value:mn()},night:{value:0},wet:{value:0},ice:{value:0},haze:{value:0},hazeCol:{value:mn()},time:{value:0},quarter:{value:2},pickID:{value:-1},activeID:{value:-1},roaming:{value:0},preview:{value:0}};function D_(){try{let n=kt.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!1,antialias:!1,powerPreference:"high-performance"});if(!n)throw Error("no WebGL2");ai=new qc({canvas:kt,context:n,alpha:!0,antialias:!1,premultipliedAlpha:!1}),ai.setClearColor(0,0),ai.setPixelRatio(1),ai.autoClear=!0;let e=De(ai.capabilities.maxTextureSize,si?2048:4096);of=new di(e,e,{depthTexture:new ts(e,e,Ji),minFilter:vn,magFilter:vn}),wt.texel.value=1/e,d1=new rs(-800,800,800,-800,5,3500),f1=new Ar({colorWrite:!1,side:Ii});let t=i=>new ni({defines:i,uniforms:wt,vertexShader:U_,fragmentShader:F_});vf=t({}),yf=t({LANDING:1}),u1=new rs(-1,1,1,-1,0,2),oa=new Cn(new Rr(2,2),new ni({uniforms:{buf:{value:null},depth:{value:null},invSize:{value:new At},unit:{value:1},bloom:{value:0},ao:{value:1},perspective:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:N_,depthTest:!1,depthWrite:!1})),oa.frustumCulled=!1}catch{mt=!0}}function lh(n=0){if(mt)return;Qc=n||(He?De(si?1.32:1.47,ye(1,devicePixelRatio),(si?1320:1840)/ye(he,oe)):De(si?1.55:1.65,ye(1,devicePixelRatio),(si?1450:2290)/ye(he,oe)));let e=Ge(he*Qc),t=Ge(oe*Qc);ai.setSize(e,t,!1),ls&&ls.dispose(),ls=new di(e,t,{depthTexture:new ts(e,t,Ji),samples:De(ai.capabilities.maxSamples,He||si?2:4),minFilter:vn,magFilter:vn});let i=oa.material.uniforms;i.buf.value=ls.texture,i.depth.value=ls.depthTexture,i.invSize.value.set(1/e,1/t)}function m1(n=!0){if(mt)return;let e=Ni||If(),t=e.lights,i=e.v;if(wt.night.value=t,wt.wet.value=ah?tr:0,wt.quarter.value=Ot,wt.ice.value=E1,wt.haze.value=ht===4?.39*tr:ht===2?.094*tr:ht===3?.085*tr:0,wt.hazeCol.value.set(...c1(e.c[1])),wt.sunDir.value.copy(i),wt.ambient.value.copy(e.av),wt.sunColor.value.copy(e.dv),oa.material.uniforms.bloom.value=t,!n&&wt.tShadow.value)return;let{cx:r,cz:s,radius:a}=Le,o=d1;o.left=-a,o.right=a,o.top=a,o.bottom=-a,o.position.set(r,0,s).addScaledVector(i,1510),o.lookAt(r,0,s),o.updateProjectionMatrix(),o.updateMatrixWorld(),wt.depthMatrix.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),ai.setRenderTarget(of),ki.overrideMaterial=f1,o.layers.set(0),ai.render(ki,o),ki.overrideMaterial=null,ai.setRenderTarget(null),wt.tShadow.value=of.depthTexture,oa.material.uniforms.bloom.value=t,Rt=!0}function g1(){if(mt){Lv();return}wt.time.value=Nr;let n=He?jo:ri;wt.roaming.value=He?1:0,U3(n),ai.setRenderTarget(ls),ai.render(ki,n);let e=oa.material.uniforms;e.perspective.value=He?1:0,e.unit.value=He?2*Math.tan(jo.fov*ke/360)/ls.height:(ri.top-ri.bottom)/ls.height,e.ao.value=si?.8:1,ai.setRenderTarget(null),ai.render(oa,u1),P_++}var U_=`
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
}`,F_=`
varying vec4 vc;
varying vec3 vn;
varying vec3 wp;
varying vec2 id;
varying vec2 st;
uniform sampler2D tShadow;
uniform sampler2D tLand;
uniform mat4 depthMatrix;
uniform vec3 hazeCol;
uniform float texel,night,wet,ice,haze,time,quarter,activeID,pickID,preview,roaming;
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
   if(roaming>.5&&water<.5){
     float blade=step(c.r*1.13,c.g)*step(c.b*1.13,c.g);
     vec2 cell=floor(wp.xz*3.6);
     float pat=hash(cell)-.5;
     float fall=1.-smoothstep(12.,68.,distance(wp,cameraPosition));
     c+=(pat*(.043+blade*.058)+.017*(hash(floor(wp.xz*1.55))-.5))*fall;
     if(blade>.5&&hash(cell)>.986&&quarter>1.5&&quarter<2.5)c=mix(c,vec3(.96,.598,.167),.62*fall);
   }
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
 if(roaming>.5){
   float dist=distance(cameraPosition,wp);
   float mist=1.-exp(-dist*(.00161+.029*haze));
   mist=max(mist,smoothstep(275.,550.,dist));
   base=mix(base,hazeCol,mist*.97);
 }else if(haze>.01)base=mix(base,hazeCol,haze*(.64+smoothstep(.3,.6,gl_FragCoord.z)*.64));
 gl_FragColor=vec4(base,1.);
}`,N_=`
varying vec2 v;
uniform sampler2D buf,depth;
uniform vec2 invSize;
uniform float unit,bloom,ao,perspective;
float linearZ(float v){
 return perspective>.5?.095/(1.-v*(1.-.095/720.)):3400.*v;
}
float occ(vec2 uv,float z,float r){
 float d=z-linearZ(textureLod(depth,uv,0.).x);
 return clamp((d-.08)/(r*.94+.036),-1.,1.)*(1.-smoothstep(1.65*r+1.,5.*r+5.,abs(d)));
}
void main(){
 vec4 c=texture2D(buf,v);vec3 a=c.rgb;
 if(c.a<.001){
  if(perspective>.5){gl_FragColor=vec4(0.);return;}
  float da=texture2D(buf,v+vec2(0.,invSize.y*6.)).a;
  if(da>.12)gl_FragColor=vec4(.076,.216,.259,.18*da);
  else gl_FragColor=vec4(0.);
  return;
 }
 if(c.a<.99)a/=c.a;
 float z=linearZ(texture2D(depth,v).x);
 float px=perspective>.5?unit*z:unit;
 float o=0.;
 float r=clamp(2.83/px,2.8,10.);
 vec2 rot=vec2(1.,0.);
 for(int i=0;i<8;i++){
   float f=(float(i)+1.)/8.;
   float l=1.+r*f;
   vec2 q=invSize*rot*l;
   float x=occ(v+q,z,px*l)+occ(v-q,z,px*l);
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
}`,ka=0,Oa=0,Hn=0,fr=0,hs=1,us=0;var li=0,Qi=[],ji,fs=new Xt,ch,qe,yh=[],vi=[],bh=[],Mh=[],bf=[],Mf=[],Sf=[],Sh=[],wf=[],Wo=[],z_=[],k_=[],wh=[],x1=0;var qt=16772557,Tt=16774361,Kt=16579308;var ta=4215651,yi=4937058,_1=12997437,zr=12477517,Zc=14122841;var kr=8865838,Tf=16758315,xn=4547962;var Or=(n,e)=>[ka+hs*n+us*e,Oa-us*n+hs*e];function Ne(n,e,t,i,r=0){let s=ka,a=Oa,o=Hn,l=fr,c=hs,h=us;[ka,Oa]=Or(n,e),Hn+=t,fr+=r,hs=Ce(Hn),us=ue(Hn),i(),ka=s,Oa=a,Hn=o,fr=l,hs=c,us=h}function _(n,e,t,i,r,s,a,o=0,l=0,c=0){if(De(i,r,s)<=1e-5)return;let h=ka+hs*n+us*e,f=Oa-us*n+hs*e;if(Qi.push(h,f,fr+t+s/2,i,r,s,a,o,l,Hn+c,li),li>0&&cn[li-1]){let u=cn[li-1];u.peak=ye(u.peak,fr+t+s),u.boxes||(u.boxes=[]),u.boxes.push([h,f,fr+t,i*.5,r*.5,s,Ce(Hn+c),ue(Hn+c)])}}function hh(n,e=vf){let t=n.length/11;if(!t)return;let i=new Qr,r=new Float32Array(t*4),s=new Float32Array(t*2),a=new ks(i,e,t);for(let o=0,l=0;o<t;o++,l+=11){let c=n[l+9],h=Ce(c),f=ue(c),u=n[l+3],d=n[l+4],g=n[l+6];fs.set(u*h,0,d*f,n[l],0,n[l+5],0,n[l+2],-u*f,0,d*h,n[l+1],0,0,0,1),a.setMatrixAt(o,fs),r[o*4]=(g>>16)/255,r[o*4+1]=(g>>8&255)/255,r[o*4+2]=(g&255)/255,r[o*4+3]=n[l+7],s[o*2]=n[l+10],s[o*2+1]=n[l+8]}return i.setAttribute("tone",new es(r,4)),i.setAttribute("code",new es(s,2)),a.frustumCulled=!1,a}function v1(n,e,t,i,r,s,a,o,l=0,c=0){_((n+t)/2,(e+i)/2,r,ut(t-n,i-e)+c,s,a,o,l,0,jn(e-i,t-n))}function uh(n,e,t,i,r=32,s=0,a=Fn){let o=[];for(let l=0;l<=r;l++){let c=ct(s,a,l/r);o.push([n+ue(c)*t,e+Ce(c)*i])}return o}function Li(n,e,t,i,r,s,a,o=0,l=32,c=0,h=Fn){for(let f=0;f<l;f++){let u=c+(h-c)*(f+.5)/l;_(n+ue(u)*i,e+Ce(u)*i,t,at(Math.tan((h-c)*.5/l))*2*(i+r*.52)+.02,r,s,a,o,0,u)}}function Jn(n,e,t,i,r,s,a=0,o=16){for(let l=0;l<o;l++){let c=(2*l+1)/o-1;_(n,e+c*i,t,ms(1-c*c)*i*2,2*i/o+.001,r,s,a)}}function Vp(n,e,t,i=0){let r=ji.p.length/3,[s,a,o]=c1(t);for(let[l,c,h]of n)ji.p.push(l,c,h),ji.n.push(...e),ji.c.push(s,a,o,i),ji.code.push(li,0),ji.uv.push((l-Le.cx)/Le.texSize+.5,.5-(h-Le.cz)/Le.texSize);if(n.length===4&&e[1]===0)ji.i.push(r,r+1,r+2,r,r+2,r+3);else{let l=n.map(([h,f,u])=>new At(h,u)),c=vo.triangulateShape(l,[]);for(let h of c)ji.i.push(r+h[0],r+h[2],r+h[1])}}function Th(n,e=0){Le.border=n,n.reduce((t,[i,r],s)=>{let a=n[(s+1)%n.length];return t+i*a[1]-r*a[0]},0)<0&&(n=[...n].reverse()),Vp(n.map(([t,i])=>[t,e,i]),[0,1,0],16777215,20);for(let t=0;t<n.length;t++){let[i,r]=n[t],[s,a]=n[(t+1)%n.length],o=ut(i-s,r-a),l=[(a-r)/o,0,(i-s)/o];for(let[c,h,f]of[[0,1.45,10930286],[1.45,3,15385489],[3,7.8,12088656],[7.8,10,8999733],[10,12.6,7554103]])Vp([[i,e-c,r],[s,e-c,a],[s,e-h,a],[i,e-h,r]],l,f,c===0?10:0)}}function O_(){let n=new Zi,e=ji;for(let[r,s,a]of[["position",e.p,3],["normal",e.n,3],["tone",e.c,4],["code",e.code,2],["uv",e.uv,2]])n.setAttribute(r,new Wn(s,a));n.setIndex(e.i);let t=new Cn(n,yf);ki.add(t);let i=new Ca(ch);i.anisotropy=4,wt.tLand.value=i,Le.texture=i}function Eh(n,e){Be=n,_i=7892432+(Be+1)*593,li=0,Qi=[],ka=Oa=Hn=fr=us=0,hs=1,Le={...e},cn=[],Ht={},ji={p:[],n:[],c:[],i:[],uv:[],code:[]},vi=[],yh=[],bh=[],Mh=[],bf=[],Sf=[],Mf=[],Sh=[],z_=[],wf=[],Wo=[],k_=[],wh=[],x1=0;let t=si?2048:3072;ch=el(t),qe=ch.getContext("2d",{alpha:!1});let{cx:i,cz:r,texSize:s}=Le,a=t/s;qe.setTransform(a,0,0,a,t/2-i*a,t/2-r*a),vt(i,r,s,s,"#a9ca6d");for(let o=0;o<16e3;o++){let l=i+dt(Lt(-s/8,s/8))*4,c=r+dt(Lt(-s/8,s/8))*4,h=Bt([4,8,12,16,20]);vt(l,c,h,Bt([4,8,12]),Bt(["#b5d469","#a6c968","#9ec16b","#b4d775","#a0c468","#a5cc70","#b1cb69","#aac766"])+"99")}for(let o=0;o<17500;o++)vt(i+Lt(-.5,.5)*s,r+Lt(-.5,.5)*s,Lt(.8,3.3),Lt(.6,1.4),Bt(["#dae68270","#73b67460","#fff1a969"]))}function vt(n,e,t,i,r,s=0,a=0){qe.save(),qe.fillStyle=r,qe.translate(n,e),qe.rotate(-s),a?(qe.beginPath(),qe.roundRect(-t/2,-i/2,t,i,a),qe.fill()):qe.fillRect(-t/2,-i/2,t,i),qe.restore()}function Dn(n,e,t,i=null,r=!1){qe.beginPath(),qe.lineJoin="round",qe.lineCap=r?"butt":"round";for(let[s,a]of n)qe.lineTo(s,a);i&&qe.setLineDash(i),qe.strokeStyle=t,qe.lineWidth=e,qe.stroke(),i&&qe.setLineDash([])}function B_(n,e,t,i,r="#e4d1a6",s=0,a=0){vt(n,e,t+.85,i+.85,"#c4ad8c",s,a),vt(n,e,t,i,r,s,a)}function Pt(n,e,t,i,r=0){B_(n,e,t,i,"#e8d5b4",r,1.2),qe.save(),qe.translate(n,e),qe.rotate(-r);for(let s=0;s<t*i/30;s++)vt(Lt(1.6-t/2,t/2-1.6),Lt(1-i/2,i/2-1),3.2,1.9,Bt(["#b8a89436","#fff5cb6c"]));qe.restore()}function _n(n,e,t,i,r=0,s=1.15){let[a,o]=Or(n,e);yh.push([a,o,t,i,Hn+r,s]),Mh.push([a,o,t/2,i/2,Ce(Hn+r),ue(Hn+r)])}function la(n,e,t,i,r=0,s=1.15){let[a,o]=Or(n,e);yh.push([a,o,t,i,r+Hn,s])}function V_(){qe.save();for(let[n,e,t,i,r,s]of yh){let a=De(t,i),o=st(a/5,.72,4);for(let l=3;l>0;l--){let c=o*l*.72;vt(n+c*.19,e-c*.13,t+c,i+c,"rgba(55,46,48,"+.108*s*(1.52-l*.23)+")",r,De(a/2,c))}}qe.restore()}function gi(n,e,t=!1){Dn(n,e+5.3,"#8fab6c"),Dn(n,e+3.4,"#c1ad8c"),Dn(n,e+1.72,"#827860"),Dn(n,e,"#369da5"),Dn(n,e-1.5,"#8ddacc"),Dn(n,e-2.25,"#5fbec1"),Dn(n,e-4.5,t?"#48aeb5":"#3aa5b6");for(let i=1;i<n.length;i++){let[r,s]=n[i-1],[a,o]=n[i];bh.push([r,s,a,o,e/2])}}function ia(n,e,t,i,r=De(t,i)/2){for(let[s,a]of[[5,"#8ab574"],[3,"#d6c09c"],[1.9,"#887e70"],[0,"#42969f"],[-1.5,"#97ded2"],[-2.8,"#5bbcc4"],[-6,"#42aab8"]])vt(n,e,t+s,i+s,a,0,ye(.5,r+s/2));_n(n,e,t,i,0,0),Sf.push([n,e,t,i,r])}function Vt(n,e=6,t=0,i={}){vi.push({ps:n,w:e,type:t,...i})}var Y=(n,e,t,i,r=0)=>Vt([[e,n],[t,n]],i,r),Q=(n,e,t,i,r=0)=>Vt([[n,e],[n,t]],i,r);function Ah(){for(let n of[-1,0,1,2]){let e=vi.filter(t=>t.type===n&&!t.deck);for(let[t,i]of n<=0?[[1.25,"#988a736b"],[.62,"#fff3d1"],[0,n==-1?"#e3d1af":"#e2c996"]]:[[3.2,"#897d69"],[2.57,"#e9d7b3"],[.55,"#999279"],[0,n===1?"#9e978d":"#878886"]])for(let r of e)Dn(r.ps,r.w+t,i)}for(let n of vi)if(!n.deck&&n.type>=1&&(n.w>=9&&Dn(n.ps,.62,n.type===2?"#f9d376":"#f4f0d5",[5.7,5],!0),n.type===2))for(let e=1;e<n.ps.length;e++){let[t,i]=n.ps[e-1],[r,s]=n.ps[e],a=ut(t-r,i-s);for(let o of[-1,1]){let l=(s-i)/a*n.w*.427*o,c=(t-r)/a*n.w*.427*o;Dn([[t+l,i+c],[r+l,s+c]],.42,"#ede6d4",null,!0)}}}function Ga(n,e,t=12,i=0,r=9){qe.save(),qe.translate(n,e),qe.rotate(-i);for(let s=0;s<r;s++)vt(0,t*(s-(r-1)/2)/r,5.2,t*.53/r,"#fef4dc");qe.restore()}function ua(n,e,t,i,r,s,a,o={}){let l={id:n,name:e,x:t,z:i,h:r,cat:s,desc:a,rank:3,elev:.54,angle:.36,size:133,short:e,zone:Le.area||"",num:cn.length+1,peak:0,...o};return cn.push(l),Ht[n]=l,l}function Qe(n,e){let t=li;li=Ht[n].num,e(),li=t}function dr(n,e,t,i,r,s,a=0,o=0){wh.push({id:n,x:e,z:t,w:i,d:r,h:s,y:a,a:o})}function Mn(n,e,t,i,r){Qe(n,()=>Ne(e,t,i,r))}function Xo(n,e,t,i,r,s){let a=st(((n-t)*(r-t)+(e-i)*(s-i))/((r-t)**2+(s-i)**2||1),0,1);return ut(n-t-a*(r-t),e-i-a*(s-i))}function Fr(n,e,t,i,r=0){Mh.push([n,e,t*.5,i*.5,Ce(r),ue(r)])}function H_(n){Le&&(Le.texture&&Le.texture.dispose(),ki.traverse(e=>{e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose(),e.material&&e.material!==vf&&e.material!==yf&&e.material.dispose()}),ki.clear()),[n3,p3,v3,M3][n](),Le.roads=vi,Le.spots=cn,Le.by=Ht,Le.hot=wh,typeof Xp=="function"&&Xp(),V_(),mt||(O_(),fv(Qi),typeof Kp=="function"&&Kp(),m1()),Qi=[],ji=null,qe=ch=null,Rt=!0}var Ef={buff:[15914670,11236172,7830658,5141891,16773326],rose:[15052419,12282184,9533297,4547703,16769973],white:[16051936,13017729,7438989,4812677,16774626],aqua:[13032407,6327956,5862020,3503237,15003368],brown:[12936777,9324341,7814717,3689816,16766368],ivory:[16773067,12155212,5857393,4354427,16775135],tile:[16380127,9868690,4608602,3954279,16709608],glass:[5348522,3629171,7703449,2119542,13821929],coral:[16044948,13400403,11883581,4548985,16771008],cream:[16769197,14915177,9999244,4750990,16777189],red:[12867138,11157039,7165265,3688532,16442571],green:[11454639,6658180,7112581,3565953,16775395]},ee=[-1,1];function Vr(n,e,t){for(let i=0;i<4;i++){let r=re*i;Ne(ue(r)*(i%2?n:e)/2,Ce(r)*(i%2?n:e)/2,r,()=>t(i%2?e:n,i))}}function Kn(n,e,t,i,r=0,s=5){Ne(n,e,r,()=>{for(let a=0;a<s;a++)_(0,a*.81,0,t+s*.18,1,(s-a)*i/s,a%2?15258796:16772037,6);for(let a of ee)_(a*t/2,1.2,0,.8,4.52,i+.3,14204560,6)})}function mr(n,e,t,i,r,s=1,a=0,o=.88){let l=a||ye(3,pr(i/1.23)),c=i/l;_(0,0,t-.74,n-.22,e-.22,.83,$t(r,.64),5);for(let u=0;u<l;u++){let d=u/l,g=(n>e?e-1.12:n-1.12)*d,x=n>=e?g*s:g,m=n>=e?g:g*s;_(0,0,t+u*c,n-x,e-m,c+.02,$t(r,1+d*.115+(u===0?.083:u%2*.018)),5)}let h=n>=e?n-(e-1)*s:1.12,f=n>=e?1.12:e-(n-1)*s;_(0,0,t+i,h+1,f+1,.76,$t(r,1.21),5)}function Af(n,e,t,i,r=0){_(0,0,t,n+.96,e+.96,.92,$t(i,1.18),5),_(0,0,t+.9,n-.65,e-.65,.18,$t(i,.93),5);for(let c of ee)_(c*(n*.5-.09),0,t+.93,.57,e+.27,.62,$t(i,1.35),5),_(0,c*(e*.5-.1),t+.93,n+.27,.58,.62,$t(i,1.36),5);if(n<13||e<10||r===-1)return;let s=De(9,n*.27),a=De(6,e*.43),o=Bt(ee)*n*.239,l=Bt(ee)*e*.1;_(o,l,t+1,s,a,2.36,$t(i,1.3),6),_(o,l,t+3.27,s+.56,a+.38,.5,$t(i,1.65),5);for(let c=0;c<De(3,dt(e*.22));c++)_(-o,-e*.28+c*3,t+1,De(n*.22,7),2.3,.67,11780797,6),_(-o,-e*.28+c*3,t+1.62,De(n*.21,6.5),1.63,.18,5664637,5);if(n>32&&e>14)for(let c=0;c<3;c++)_((c-1)*2.66,e*.27,t+1.1,2,2,1.7,13749441,6),_((c-1)*2.66,e*.27,t+2.78,1.1,1.1,.1,8949392)}function gs(n=7,e=4,t=qt,i=xn){_(0,.24,0,n,.62,e,i,3,.97);for(let r of[-.45,0,.45])_(r*n,.63,0,.34,.48,e,t);_(0,1.11,e,n+1.73,3.24,.63,t,6),_(0,1.11,e-.32,n+1.25,3.13,.34,$t(t,.75));for(let r of ee)_(r*n*.53,2.19,0,.44,.55,e,t);_(0,1.4,0,n+1,3,.54,t,6),_(0,2.9,0,n+1.3,1.65,.31,$t(t,.84),6)}function Ae(n,e,t=4,i="buff",r={}){let[s,a,o,l,c]=typeof i=="string"?Ef[i]:i,h=r.F||3.72,f=h*t+.65,u=r.r||0,d=r.edge??2,g=r.band??!1,x=r.frieze||!1,m=r.G||4.34;return _(0,0,0,n+.72,e+.72,1.2,a,6),_(0,0,1,n,e,f-.99,s,6),r.high||_n(0,0,n,e),Vr(n,e,(p,S)=>{let v=ye(1,Ge((p-1.31)/m)),y=(p-1.22)/v,I=p<9;for(let C=0;C<t;C++){let R=.65+C*h;if((g||r.horizontal)&&_(0,.08,R+.73,p-.82,.22,h*.65,l,3,Ye()*.4),!r.blank||S===0)if(!x||S%2===0)for(let E=0;E<v;E++){let w=y*(E-(v-1)/2),M=Ye(),P=$t(l,Lt(.94,1.19));_(w,.176,R+.83,y*(g?.86:r.tall?.51:.64),.24,h*(r.tall?.743:.58),P,3,M),r.detail&&!I&&_(w,.32,R+.55,y*.78,.45,.39,c,6)}else p>4&&_(0,.11,R+.57,p*.31,.32,h*.72,l,3,Ye());(r.horizontal||C%2===0&&d===1)&&_(0,.22,R+h-.18,p+.56,.75,.36,c,6)}if(d&&p>7)for(let C of ee)_(C*(p/2-.59),.18,1,.95,.63,f-1,d===2?a:c,6);if(!r.door&&S===0&&p>=12&&gs(De(7,n*.32),h*.93,c,l),r.door===S+1&&gs(De(10,p*.36),h*1.06,c,l),r.pier&&p>10)for(let C=2;C<v;C+=2)_(-p*.5+C*y+.62,.22,.82,.68,.84,f-.75,c,6)}),_(0,0,f-.86,n+.75,e+.74,.56,c,6),u?mr(n+2.08,e+2.08,f,u,r.roof||o,r.hip??.73):r.nocap||Af(n,e,f,r.roof||o,r.bare?-1:0),f}function ae(n,e,t,i,r,s="buff",a=0,o={}){Ne(n,e,a,()=>Ae(t,i,r,s,o))}function ds(n,e,t=14,i=11,r=0,s="tile",a=5592668,o=2){ae(n,e,t,i,o,s,r,{r:De(5,De(t,i)*.31),G:4.55,edge:0,hip:.6,roof:a,F:3.42})}function Jt(n,e,t,i,r,s="ivory",a=0,o={}){Ne(n,e,a,()=>{let l=De(De(t,i)*.33,o.wing||12);for(let c of ee){c===-1&&o.u||Ne(0,c*(i-l)*.5,c<0?ke:0,()=>Ae(t,l,r,s,{...o,door:c<0?-1:1}));let h=o.u?i-l:i-l*2;Ne(c*(t-l)*.5,o.u?-l*.5:0,c*re,()=>Ae(h,l,o.low?r-1:r,s,{...o,door:-1,bare:h<14}))}if(!o.u){let[c,h]=Or(0,0);vt(c,h,t-l*1.92,i-l*1.92,"#dbc9a6",Hn),vt(c,h,t-l*2.5,i-l*2.5,"#94bd69",Hn)}})}function ko(n,e,t,i,r=2.25){let s=ut(n-t,e-i),a=jn(e-i,t-n),o=pr(s/11);Ne((n+t)/2,(e+i)/2,a,()=>{_(0,0,0,s,.96,r,Tt),_(0,0,r,s,1.57,.56,ta,5);for(let l=0;l<=o;l++)_(s*(l/o-.5),0,0,1.4,1.51,r+.37,Kt),_(s*(l/o-.5),0,r+.35,1.71,1.81,.58,yi,5)})}function Oi(n,e,t=0,i=29){Ne(n,e,t,()=>{for(let s of ee){_(s*i*.412,0,0,i*.242,2.4,2.78,11765858),_(s*i*.412,0,2.7,i*.252,2.8,.44,Tt,6);for(let a of[.31,.51])_(s*i*a,0,0,1.59,3.19,4.11,qt),_(s*i*a,0,4.1,1.85,3.45,.57,yi,5)}let r=De(11,i*.55);_(0,0,4.16,r,2.16,2.95,4872538,6),_(0,0,7.08,r+.66,2.71,.29,yi,5);for(let s of ee)_(s*(i*.31),0,4.16,i*.62-r+1.1,1.6,.55,7043444,6);for(let s of[0,ke])Ne(0,0,s,()=>ca(0,1.124,5.6,"苏州大学",r-.87,(r-1.15)/4.13,Tf,4));la(0,0,i,3)})}function Br(n,e,t=0,i=4214869){if(!li&&t<.1&&y1(...Or(n,e),.18))return;_(n,e,t,.4,.4,5.25,i),_(n,e,t,.76,.76,.91,i),_(n,e,t+5.15,1.34,1.34,.35,i),_(n,e,t+5.5,.99,.99,1.21,16773040,4,.78),_(n,e,t+6.69,1.38,1.38,.31,i,5),_(n,e,t+7,.61,.61,.29,i,5);let[r,s]=Or(n,e);Mf.push([r,t+6+fr,s])}function qo(n,e,t=0){Ne(n,e,t,()=>{for(let i of ee)_(i*1.46,0,0,.36,1.48,1,yi);_(0,0,.92,4.22,1.59,.39,12547653,6),_(0,-.65,1.18,4.21,.31,.95,11754552,6),la(0,0,4,1.6)})}function G_(n,e,t,i,r=1){_(n,e,t,.35,.35,i,Kt),_(n,e,t+i,.57,.57,.57,Tf);let[s,a]=Or(n,e);wf.push([s,a,fr+t+i-.28,r])}function on(n,e,t,i,r=!1,s=0){let a=r?"#b76149":"#398b7a";vt(n,e,t+2,i+2,"#849c75",s),vt(n,e,t,i,r?"#6da398":"#559997",s),qe.save(),qe.translate(n,e),qe.rotate(-s);let o=t*.409,l=i*.432;vt(0,0,o*2+1,l*2+1,"#fff7d5"),vt(0,0,o*2,l*2,a),Dn([[-o,0],[o,0]],.5,"#fff7d5");for(let c of ee)r?(vt(0,c*l*.8,o*.78,l*.38,"#f0dbb9"),vt(0,c*l*.8,o*.69,l*.349,"#db9064"),Dn(uh(0,c*l*.61,o*.31,o*.31),.43,"#fef1d8"),Ne(n,e,s,()=>{_(0,c*i*.447,0,.31,.4,3.85,Kt),_(0,c*i*.405,3.28,2.7,.38,1.72,Tt,6),_(0,c*i*.38,3.18,1,1.19,.16,_1)})):(Dn([[o*c*.76,-l],[o*c*.76,l]],.4,"#ffeebf"),Dn([[-o*.76,l*c*.57],[o*.76,l*c*.57]],.4,"#ffeebf"),Dn([[0,l*c*.57],[0,0]],.4,"#ffeebf"));r?Dn(uh(0,0,o*.36,o*.36),.49,"#fff0d8"):_(n,e,0,t*.98,.31,1.23,Kt,6,0,s),qe.restore(),Fr(n,e,t,i,s)}function Ch(n,e,t,i,r=0,s=1){let a=t*.5,o=i*.5;Fr(n,e,t,i,r),qe.save(),qe.translate(n,e),qe.rotate(-r),qe.scale(t/80,i/136);function l(h,f,u=0){let d=40-h;qe.beginPath(),qe.roundRect(-d,-28-d,d*2,56+d*2,d),u?(qe.strokeStyle=f,qe.lineWidth=u,qe.stroke()):(qe.fillStyle=f,qe.fill())}l(-2.3,"#e4d4b1"),l(-.68,"#65a577"),l(.9,"#cf6146");for(let h=1;h<=7;h++)l(h*1.33,"#f6c49f",.41);l(10.62,"#72b15f"),l(10.5,"#fde3bf",.65);for(let h=-4;h<5;h+=2)vt(0,h*7,50,7,"#80ba62");function c(h){Dn(h,.65,"#fffbdc",null,!0)}c([[-22,-34],[22,-34],[22,34],[-22,34],[-22,-34]]),c([[-22,0],[22,0]]),c(uh(0,0,6.65,6.65)),vt(0,0,1.66,1.66,"#fffbdc");for(let h of ee)c([[-12,h*34],[-12,h*23],[12,h*23],[12,h*34]]),c([[-5.6,h*34],[-5.6,h*30],[5.6,h*30],[5.6,h*34]]),c(uh(0,h*23,4,4,16,h>0?re:-re,h>0?3*re:re));qe.restore(),Ne(n,e,r,()=>{for(let h of ee)Ne(0,h*i*.253,0,()=>{for(let f of ee)_(f*t*.057,0,0,.48,.53,3.1,Kt);_(0,0,3,t*.12,.6,.5,Kt),_(0,h*1.41,.07,t*.12,2.8,.26,Tt)});if(s)for(let h of[s])Ne(-h*(a+5.7),0,h*re,()=>{let f=i*.48;for(let u=0;u<6;u++)_(0,4-u*1.6,.05,f,1.65,.8+u*.87,u%2?9284776:8501686,6);for(let u=-2;u<=2;u++)_(u*f*.236,-3.6,0,.74,.76,10.2,Tt);_(0,-1.5,10,f+2.4,9,.9,Tt,5),_(0,-1.5,10.8,f+1,8.35,.45,12046033,5),_n(0,0,f,10)});for(let h of ee)for(let f of ee){let u=h*(a-.8),d=f*o*.728;_(u,d,0,.68,.68,13.6,yi),_(u,d,13.45,4.41,1.54,2.55,yi);for(let g=-1;g<=1;g++)_(u+g*1.35,d-f*.79,13.92,1.12,.48,1.78,Kt,4,.34)}})}function xs(n,e,t,i,r,s,a,o=!1){let l=i*(o?.65:.39),c=ye(3,pr(i/2));for(let h=1;h<=c;h++){let f=h/c,u=1-(h-1)/c,d=i*.5*(1-(o?u**.7:ms(1-((h-.36)/c)**2)));if(d>.012)for(let g of ee)_(n+g*(i-d)*.5,e,t+s-l*u,d+.02,r,l/c+.024,a)}}function pi(n,e,t,i,r,s=zr,a=3490132,o=!1,l=!0){_(n,e,t,i,.42,r,a,3,Ye()),xs(n,e+.23,t,i,.19,r,s,o),l&&(_(n,e+.247,t,i,.14,.45,qt,6),_(n,e+.245,t+r*.57,i,.14,.17,$t(s,1.3)),_(n,e+.247,t,.17,.15,r-.21,$t(s,1.22)))}function lf(n,e,t,i){for(let r of ee)for(let s of ee)_(r*(n/2-.8),s*(e/2-.8),t-1.11,2.18,2.18,2.88,i),_(r*(n/2-.8),s*(e/2-.8),t+1.75,2.3,2.3,.37,$t(i,1.27),5);for(let r of ee){for(let s=-1;s<=1;s++)_(s*n*.214,r*(e-.98)*.5,t,1.49,1.32,1.06,i,6);for(let s=-1;s<=1;s++)_(r*(n-.98)*.5,s*e*.214,t,1.32,1.48,1.06,i,6)}}function Cf(n,e,t,i,r=3361114,s=Tt){for(let l=-3;l<=3;l++){let c=(l===0?1:at(l)<=2?.86:.527)*i;_(n,e,t+(l-.5)*i*.297,c*2+i*.44,.41,i*.32,s),_(n,e+.22,t+(l-.5)*i*.258,c*2,.2,i*.27,r,4,.32)}let[a,o]=Or(n,e+.46);Wo.push([a,o,t+fr,i,Hn,s]),_(n,e+.37,t-.15*i,i*.27,.31,i*.3,s)}function W_(){let n=13594695,e=14005148,t=16046244;_n(0,0,74,25),_(0,0,0,74.7,25.45,2.19,10253406),_(0,-2,1.74,73.8,20.12,23.15,n);for(let i=0;i<3;i++)_(0,-1,1+i*7.95,74.8,26.4,.62,t,6);for(let i of ee){let r=i*24.7;_(r,.21,1,24.88,25,23.93,i<0?13079928:e);for(let s of[1,8.15,16.35,22.91,24])_(r,.21,s,25.02,25.43,s>22?1.1:.75,n);for(let s=-1;s<=1;s++)_(r+s*10.9,12.87,1,.92,.67,23,zr);Ne(i*37.06,.08,re*i,()=>{for(let s of[1,9,17])for(let a=-2;a<=2;a++)pi(a*4.61,0,s+1.04,2.54,4.81,n)});for(let s=0;s<4;s++)for(let a=0;a<3;a++){let o=r+(s-1.5)*5.36,l=2.46+a*7.98;pi(o,-12.97,l,2.97,4.6,n,4868432,!1,!1),(i>0||a===0)&&(pi(o,13.02,l,2.82,4.63,n),_(o,13.13,l+4.72,3.56,.72,.65,t))}}_(-24.7,13.16,9.63,17.4,.89,12.96,e);for(let i of ee)pi(-24.7+i*8.38,13.7,10.1,2.81,8.44,n);for(let i=-5;i<=5;i++){let r=ms(30.27-i*i);_(-24.7,13.67,16.03+i,r*2+1.2,.78,1.02,t),_(-24.7,14.09,16.03+i,r*2,.34,1.02,3495786,3,.78)}for(let i=-4;i<=4;i++){let r=i*Fn/9;for(let s of[1,2,3,4,5])_(-24.7+Ce(r)*s,14.37,16.23+ue(r)*s,.57,.28,.6,t)}_(-24.7,14.44,15.34,2.38,.38,2.41,t),_(-24.7,14.74,15.83,1.41,.35,1.44,7447703,3,.94);for(let i=0;i<3;i++){let r=i*7.97+.87;_(0,8.23,r,25,.54,7.91,8866099);for(let s=-2;s<=2;s++){let a=s*4.88,o=14448978;if(_(a,8.66,r,3.53,.47,6.5,4734273,3,Ye()),xs(a,12.43,r,3.96,1.93,6.67,o),_(a,12.43,r+6.55,5.08,1.94,1.61,o),i>0){for(let l=-2;l<=2;l++)_(a+l*.77,13.32,r,.19,.27,1.32,6569014);_(a,13.3,r+1.33,4.2,.52,.31,7420977)}}for(let s=-2.5;s<=2.5;s++){let a=s*4.88;_(a,12.47,r,1.01,1.99,7.1,n),_(a,12.5,r,1.29,2.21,2.69,t);for(let o of[2.62,5.06])_(a,12.47,r+o,1.47,2.28,.48,t)}_(0,12.67,r+7.68,25,2.59,.54,t)}for(let i=-2;i<=2;i++)for(let r=0;r<3;r++)pi(i*4.8,-12.17,2+r*8,2.82,4.79,n,xn,!1,!1);Kn(0,14,22,1.29),_(0,0,24.69,75.2,26.74,1.16,n),mr(77.7,29.1,25.82,5.97,16297768,1,6),Ne(0,-5.2,0,()=>{_(0,0,28,12.66,11.96,18.77,n);for(let i of ee)for(let r of ee)_(5.97*i,5.59*r,29,1.26,1.26,18.12,16100199);for(let i of[30.16,35.2,36.21,44.52,46.55])_(0,0,i,13.41,12.84,.65,t,6);Vr(12.66,12,(i,r)=>{for(let s=-1;s<=1;s++)pi(s*2.54,.09,31.03,1.42,3.43,n,5650492,!1,!1);Cf(0,.31,40.28,3.16,3359827);for(let s=-2;s<=2;s++)_(s*2.29,.17,45.19,.65,.28,.95,11760718)}),lf(12.97,12.42,47.1,16106876),G_(0,0,47,9.99,1.18)})}function X_(){let n=12606272,e=12399937,t=16764821;_n(0,0,48,18),_(0,0,0,48,18,19.67,n),Vr(48,18,(i,r)=>{let s=r%2?4:10,a=i/s;for(let o=0;o<s;o++){let l=(o+.5)*a-i/2;for(let c=0;c<4;c++)pi(l,.15,c*4.44+1.24,a*.56,c>=2?3.54:3.1,$t(n,1.31),4537411,!0);o>0&&_(l-a*.5,.37,.1,.42,.81,19.5,$t(n,1.12))}for(let o of[.56,9.75,14.36,19.34])_(0,.24,o,i+.92,1.03,.59,t,6)}),mr(50.53,20.1,20,5.35,e,.55);for(let i of ee)Ne(i*21,8,0,()=>{_(0,0,0,5.5,5.5,24.75,zr),_(0,0,23.59,6.02,6.16,.72,t),lf(5.6,5.6,24.74,Zc);for(let r of[6,12,18])pi(0,2.82,r,1.46,3.3,Zc)}),_(i*10,6.8,19.83,5.42,5,3.58,n),_(i*10,9.42,20.3,3.24,.72,2.7,xn,3,Ye()),Ne(i*10,6.8,0,()=>mr(6.3,6,23.23,2.26,10234164,.02));Ne(0,9,0,()=>{for(let i of ee)_(i*3.69,0,0,2.03,7,23.57,Zc);_(0,0,9.71,9.41,7,14.41,Zc),_(0,.26,10,9.83,7.18,.73,t,6),xs(0,2.3,0,5.41,2.39,9.75,zr,!0),_(0,-.44,.28,5.41,.46,8.53,5518391),pi(0,3.51,11.5,4.53,4.64,n,xn,!0),pi(0,3.51,17,5.55,5.38,n,4211018,!0),lf(9.42,6.91,24.11,12940876)})}var Hp={學:[[[10,2],[6,4],[4,4]],[[4,4],[5,13]],[[5,7],[9,6.6]],[[5,10.4],[9,10]],[[12,3],[19,7]],[[18.4,1.5],[16,4.6],[12,7]],[[12.4,8.4],[19,12]],[[18.4,7.9],[15.6,10.6],[11.7,12.5]],[[22,3.1],[27,2.4],[26,12.5]],[[22,6.8],[26,6.4]],[[22,10],[26,9.7]],[[3,13.8],[1.8,18]],[[3,14.9],[12,14],[25,13.3],[30,13.5],[27,16.5]],[[9,18.2],[21.5,17],[16,21]],[[14,20.5],[16,22.5],[16.8,26],[16.1,29.5],[15.1,30.3],[11.3,28.4]],[[4.5,23.8],[8,23.6],[19.4,22.6],[27.3,22.5]]],大:[[[4.2,13.4],[6,13.8],[17,12.7],[25.5,11.6],[27.4,12]],[[14.4,2.3],[16.3,3.6],[16,10.7],[14.8,17.4],[12.7,22.1],[9.2,26],[5.4,28.1],[2.9,29.2]],[[16.1,13.3],[19.5,18.7],[23.8,24.1],[28.5,27.8],[30.3,28.3],[26.5,28.1],[22.4,23.9]]],吳:[[[10.7,3],[12,10.1]],[[11.7,3.6],[21.6,2.5],[23,3.7],[21.3,9.1]],[[12.2,9.3],[22.6,8.6]],[[6.4,8.5],[7.2,9.4],[7.2,15.2],[17.1,13.7],[24.6,13.3],[23.3,18.4]],[[3.3,20.1],[13.8,19.4],[26.8,18.8],[29,19.1]],[[16.6,14.8],[15.4,20.7],[13.3,24.3],[9.6,27.5],[4,30]],[[16.5,20.1],[20.4,23.1],[24.8,27.5],[29.7,29.3],[26.8,29.1],[24,27.6]]],東:[[[5.1,7.5],[7.5,7.6],[17,6.4],[26.3,5.4]],[[6.8,11.3],[8.8,21.1]],[[7.6,11.9],[22.9,10.1],[25.6,10.5],[23.9,18.1],[23.2,19.6]],[[9.3,15.9],[23.8,14.3]],[[9,20],[22.9,18.4]],[[15,1.4],[16.4,2.6],[16,18.7],[16.2,30.3]],[[14.5,20.3],[11.3,23.9],[6.7,27.1],[2.3,29.1]],[[17.4,20],[22.2,23.6],[26,26.1],[30.2,27.6],[26.6,27.9],[23.8,26.4]]]},ef=new Map;function q_(n){if(ef.has(n))return ef.get(n);let e=40,t=el(e).getContext("2d",{willReadFrequently:!0});if(Hp[n]){t.scale(e/32,e/32),t.lineCap="round",t.lineJoin="round";for(let s of Hp[n]){let a=s[0],o=s[s.length-1];t.lineWidth=n==="大"?2.43:n==="學"?1.73:2.09,t.beginPath();for(let[l,c]of s)t.lineTo(l,c);t.stroke(),o[0]-a[0]>6&&(t.beginPath(),t.ellipse(o[0]-.42,o[1]-.11,1.66,t.lineWidth*.657,.23,0,Fn),t.fill())}}else{t.font='bold 36px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif',t.textAlign="center",t.textBaseline="alphabetic";let s=t.measureText(n);t.fillText(n,e/2,(e+s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2)}let i=t.getImageData(0,0,e,e).data,r=[];for(let s=0;s<e;s++)for(let a=0;a<e;){let o=a;for(;a<e&&i[(s*e+a)*4+3]>94;)a++;a>o&&r.push([((o+a)/2-e/2)/e,(e/2-s-.5)/e,(a-o)/e,1/e]),a++}return ef.set(n,r),r}function ca(n,e,t,i,r,s,a,o=0,l=.091){let c=r/i.length;for(let[h,f]of Array.from(i).entries())for(let[u,d,g,x]of q_(f))_(n+(h-(i.length-1)*.5)*c+u*s,e,t+d*s,g*s,l,x*s*1.008,a,o,.71)}function Gp(){_(0,1.756,15.67,10.86,.18,3.12,16775916,6),_(0,1.801,14.11,10.96,.24,.104,14996409,6),ca(0,1.886,15.65,"學大吳東",10.1,2.34,3157555)}function Rf(n=0){_(0,0,13.45,15.9,3.41,4.47,16775655);for(let i of ee){_(i*6.93,0,0,2.52,3.46,17.74,16775655),_(i*6.93,0,0,3.11,4.08,1.76,14208699);for(let r of[12.64,13.47,16.93])_(i*6.93,0,r,2.96,4.14,.56,15391679);_(i*15.7,0,0,2.53,2.76,11.1,16775655),_(i*11.38,0,8.7,7.24,2.69,2.41,16775655),_(i*11.79,0,11.07,10.63,3.44,.55,15391679,6);for(let r=0;r<3;r++)_(i*(8.35+r*.55),0,11.46,1.46,3.05,1.72-r*.54,16775655);xs(i*11.28,0,0,6.43,2.76,8.73,16775655),_(i*15.67,0,0,3.12,3.48,1.2,14141614),n&&ko(16.3*i,0,(16.44+n)*i,0,5.3)}xs(0,0,0,11.36,3.42,13.48,16775655),_(0,0,17.7,17.36,4.46,.6,15391679),_(0,0,18.27,18.03,4.96,.47,8224888,5),Gp(),Ne(0,0,ke,()=>Gp()),la(0,0,33,4)}function fh(n,e,t,i=4,r=4411489){mr(n,e,t,i,r,.92);for(let s of ee)for(let a of ee)for(let o=0;o<4;o++)_(s*(n*.5-1.8+o*.63),a*(e*.5-1.8+o*.6),t+.55+o*.49,2.11-o*.39,2.11-o*.39,.98,$t(r,1+o*.08),5)}function Y_(){_n(0,0,13,13),_(0,0,0,14.44,14.44,1.26,10587511),_(0,0,1.2,12.8,12.8,25.74,16775137);for(let n=0;n<4;n++)_(0,0,n*6.66+1,13.29,13.29,.49,14273463),Vr(12.86,12.86,e=>{_(0,0,n*6.66+2.21,1.71,.44,2.39,4863283,3,n*.33),_(0,0,n*6.66+4.57,1.1,.44,.46,6308146,3,n*.33)});for(let n of ee)for(let e of ee)_(6.14*n,6.14*e,24,1,1,3.8,kr);_(0,0,26.58,15.81,15.81,1.37,7488054),_(0,0,27.69,18.52,18.52,.61,11170899),fh(21.62,21.62,28.74,7),_(0,0,35,1.24,1.24,4.09,yi),_(0,0,36,2.18,2.18,.88,8872e3),_(0,0,39,1.07,1.07,.97,Tf);for(let n of ee)ko(n*17,-14,n*17,22,3.78),ko(n*17,22,n*8,22,3.79);ko(-17,-14,17,-14,3.79),Ne(0,20,0,()=>{_(0,0,0,19,7,9,Tt),_(0,3.6,0,5.2,.54,6.88,kr),_(0,4.05,6.86,6,.52,1.6,12162909),_(0,4.06,7.14,4.36,.62,1,4928817),ca(0,4.4,7.66,"文星阁",3.33,.81,16764276),fh(23,12,9.5,3),Kn(0,4,6,.81,0,3)})}function Z_(n=36,e=6){_(0,0,1.9,n+8.82,e+2,1.38,qt,6);for(let t=0;t<=8;t++){let i=n*(t/8-.5);for(let r of ee)_(i,r*(e*.5-.27),0,1.21,1.21,2.1,13084801),_(i,r*(e*.5-.27),3.22,.64,.67,6.18,11285793)}for(let t of ee){_(0,t*e*.5,4.5,n,.5,.45,_1),_(0,t*e*.5,8.37,n,.59,.89,kr);for(let i=0;i<=25;i++)_(n*(i/25-.5),t*e*.5,3.18,.27,.27,1.42,11417137);Ne(n*t*.5,0,0,()=>{for(let i of ee)for(let r of ee)_(i*4.16,r*3.86,3,.77,.77,7.92,10367006);_(0,0,9.96,10,9.4,.95,kr),fh(14,13.5,11.28,4.5)})}mr(n,e+3.41,9.14,2.76,yi,.02)}function J_(){let n=11754818,e=16767664;for(let t of ee)Ne(t*15,-2,0,()=>Ae(11,16,2,"brown",{r:4.15,F:5.36,edge:2,roof:8665907,door:-1,detail:!0}));_(0,0,0,20,16,12,zr),_n(0,0,20,17);for(let t of[0,1]){let i=t*5.94;for(let r=-2;r<=2;r++){pi(r*3.82,8.19,i+.23,3,4.8,n,4800323),xs(r*3.82,9.92,i,3.14,.62,5.81,n);for(let s=-1;s<=1;s++)_(r*3.82+s*.97,10.21,i,.28,.31,1.8,e)}for(let r=-2.5;r<=2.5;r++)_(r*3.82,9.92,i,.84,1,6.1,n);_(0,9.91,i+1.8,19.8,.73,.45,e),_(0,9.37,i+5.61,20,3,.57,e)}mr(23,21,12.74,3.79,10240049,.64),_(0,9.61,11.7,8,1.04,1.76,8210236);for(let t=-3;t<=3;t++)_(t,10.21,12.1,.62,.23,.94,Tt);Kn(0,10.24,8,.96)}function $_(){Ae(34,20,2,[11295806,10643269,10371123,3557714,qt],{F:6.54,r:4.4,door:-1,hip:.33,G:5.9}),_(0,10.24,0,12,3,14.35,8473909),pi(0,11.91,.41,8.25,12.37,qt,5860712);for(let e of ee)_(e*4.25,12.13,0,.75,.79,10.71,Tt);_(0,12.18,0,5.54,.69,5.2,6434081),_(0,12.31,5.38,8.6,.47,2.02,10498855);for(let e=-2.5;e<=2.5;e++)_(e*1.26,12.63,5.75,.92,.19,1.1,qt);Kn(0,12.7,7,.92)}function j_(){let n=16775395,e=6849943;for(let t of ee)Ne(t*38.5,0,0,()=>Ae(36,26,6,"white",{r:3.87,F:3.89,tall:!0,door:-1,pier:!0,edge:1,roof:e})),Ne(t*17,1,0,()=>{Ae(14,32,7,"white",{r:4.63,F:4.26,door:-1,tall:!0,edge:1,roof:5928583});for(let i of ee)_(5.83*i,16.44,0,2.52,2,29.43,n),_(6.01*i,15.4,25.34,1.5,1.2,5.15,n);_(0,16.41,20.79,10.62,.95,5.18,15328463),_(0,17,21.49,6.45,.66,4.38,xn,3,.91);for(let i of[6.3,20.72,25.97,29.52])_(0,16.17,i,14.74,2.89,.91,n);_(0,0,30.1,17.88,35,1.26,14145227,6)});_(0,-1,16.4,21.3,16,8.18,n),_(0,7.24,20.23,21.29,.94,3.8,4281699,3,.63),_(0,0,24.54,22,17.8,.85,e,5);for(let t=-5;t<=5;t++)_(t*1.93,7.68,20.21,.28,.34,4.16,qt);_(0,7.57,16.62,21,1.7,.71,12889504),_(0,7.72,18.17,3.21,.36,1.31,12033131);for(let t of ee)_(t*7,0,0,2.41,16,16.8,n)}function K_(){let n=16772557,e=10891044;_n(0,0,29,26),_(0,0,0,28,25,63.85,n),Vr(28,25,(t,i)=>{let r=i%2?7:8;for(let s=0;s<16;s++){let a=.79+s*3.77;for(let o=0;o<r;o++){let l=(o+.5-r*.5)*(t-4)/r;_(l,.14,a,1.9,.54,s>=14?3.08:2.24,Bt([4223093,4355962,4354937]),3,Ye())}(s%4===3||s===0)&&_(0,.08,a+3.13,t+.72,.85,.45,13810071)}for(let s of ee)_(s*(t*.5-.94),0,0,2.27,2.01,63,14727825);_(0,.53,53.09,4.84,.62,7.37,3564406,3,.34);for(let s=-2;s<=2;s++)_(s*5,.06,61.43,3.63,.74,2.59,xn,3,Ye())}),_(0,0,60.42,29.78,26.2,.81,Tt),_(0,0,64.34,33.81,29.43,1.57,qt),mr(32.5,28.71,66,9.82,e,.99,8),_(0,0,76.22,.5,.48,5,Kt);for(let t of ee)Ne(0,t*18.31,t>0?0:ke,()=>Ae(48,12,3,"rose",{F:4.85,edge:1,band:!0,horizontal:!0}))}function Q_(){let n=11775392,e=15262935;for(let t of ee){Ne(t*24,0,0,()=>{Ae(29,19,3,"white",{horizontal:!0,F:4.36,door:-1,band:!0}),_(0,9.4,0,29,1.12,14.11,n)});for(let i=0;i<14;i++){let r=ms(ye(0,38.440000000000005-(i-6)**2));_(t*(r+10)*.5,8.13,i+.32,10-r,4,1.03,n),r>0&&_(t*(r+.43),10.11,i+.32,1,.78,1.12,e)}_(t*9,0,0,1.97,18,14,n)}_(0,0,13.94,79,20,.88,e,5),_(0,0,14.82,76.1,18.62,.39,9018013,5);for(let t of ee)Ne(t*28.7,-18.7,re,()=>Ae(18,13,3,"glass",{F:4.2,door:-1,band:!0}));for(let t=0;t<=21;t++){let i=(t-10.5)*.102;Ne(ue(i)*40,-Ce(i)*40,ke-i,()=>{_(0,0,0,1,1,12.2,12237756),_(0,0,5.14,5.51,11,8.46,5535105);for(let r of[5.22,9.41,13.31])_(0,0,r,5.68,12,.8,14671568,5);_(0,5.6,6.13,3.75,.63,2.74,xn,3,Ye()),_(0,5.6,10.22,3.75,.63,2.94,xn,3,Ye()),la(0,0,4.83,9,0,.72)})}}function Wp(n,e,t,i=15126699,r=9670022){let s=n.length-1;for(let a=0;a<s;a++){let[o,l]=n[a],[c,h]=n[a+1],f=ut(c-o,h-l),u=jn(l-h,c-o),d=t[a],g=t[a+1],x=(d+g)*.5;Ne((o+c)/2,(l+h)/2,u,()=>{_(0,0,x-1.51,f+.74,e,1.41,i),_(0,0,x-.18,f+.73,e-.63,.21,r);for(let m of ee)_(0,m*(e-.62)/2,x-.21,f+1.53,.62,1.58,i,6),_(0,m*(e-.58)/2,x+1.27,f+1.5,.73,.35,Tt,6),a%4===0&&_(-f*.49,m*(e-.68)/2,x-.07,.94,.94,2.15,i);a%6===3&&x>1.46&&!(n.length===49&&a>=39)&&_(0,0,0,2.32,e*.59,x-1,13023642)})}Vt(n,e,0,{deck:t})}function e3(){let n=[],e=[];for(let a=0;a<=48;a++){let o=a*Fn/48;n.push([128+ue(o)*17.1,68+Ce(o)*17.1]),e.push(.52+6.49*a/48)}Wp(n,6.45,e);let t=[[128,85.1],[143,85.1],[164,83],[187,81],[205,79],[219,76],[233,74]],i=[7,7.15,7.5,7.1,5,2.67,.47],r=[t[0]],s=[i[0]];for(let a=1;a<t.length;a++){let o=pr(ut(t[a][0]-t[a-1][0],t[a][1]-t[a-1][1])/4.4);for(let l=1;l<=o;l++)r.push(t[a-1].map((c,h)=>ct(c,t[a][h],l/o))),s.push(ct(i[a-1],i[a],l/o))}Wp(r,7.8,s);for(let a=2;a<r.length-1;a+=5)Br(r[a][0],r[a][1]-3.36,s[a]);_(128,68,0,1.42,1.42,1,10188892)}var Ie=(n,e,t,i,r=12,s=12,a=-1,o={})=>{let l=ye(1,dt(ut(t-n,i-e)/r));for(let c=0;c<=l;c++)ps(ct(n,t,c/l)+Lt(-.7,.7),ct(e,i,c/l)+Lt(-.67,.67),s*Lt(.79,1.13),Array.isArray(a)?Bt(a)+Ye()*.03:a,o)};function y1(n,e,t=0){for(let i of vi)if(!i.deck){for(let r=1;r<i.ps.length;r++)if(Xo(n,e,...i.ps[r-1],...i.ps[r])<i.w*.46+t)return!0}return!1}function ps(n,e,t=12,i=-1,r={}){let s=i<0?Ye():i,a=s<.124||r.pine,o=t*(a?.186:.316)*Lt(.86,1.1),l=$t(8475703,Lt(.74,1.04)),c=Ge(t*.084*4)*.25;if(r.strict&&!M1(n,e,o*.56,!0))return;let[h,f]=Or(n,e);if(!(!li&&y1(h,f,.41)))if(Sh.push([h,f,o*.79]),x1++,_(n,e,0,c,c,t*.61,l),la(n,e,o*1.89,o*1.79,0,1.31),la(n,e,c*2,c*2,0,1.09),a){let u=Bt([2652497,3966545,2848864,5148999,3767639]);for(let d=0;d<4;d++){let g=o*(2.26-d*.437);_(n,e,t*(.22+d*.188),g,g,t*.23,$t(u,.82+d*.118),2)}_(n,e,t*.957,o*.57,o*.57,t*.097,$t(u,1.33),2)}else{let u=Ye(),d=o*1.84,g=o*Lt(1.58,1.98),x=t*.37;_(n,e,x,d*.78,g*.79,t*.57,14473685,1,s),_(n,e,x+t*.11,d,g,t*.32,16776949,1,s),_(n-o*.044,e+o*.039,x+t*.41,d*.85,g*.83,t*.135,16448248,1,s),_(n+o*.051,e,x+t*.521,d*.57,g*.62,t*Lt(.09,.17),16777215,1,s);for(let m of ee){let p=Bt(ee),S=u>.51?.76:.87;_(n+m*S*o,e+p*o*.24,x+t*Lt(.049,.21),d*.43,g*.64,t*Lt(.21,.34),m===1?14343381:16119539,1,s),t>11&&_(n+m*p*o*.34,e+m*S*o,x+t*Lt(.03,.16),d*.53,g*.39,t*Lt(.29,.39),m===-1?15262172:16777215,1,s)}t>10&&_(n-o*.52,e+o*.54,t*.805,o*.78,o*.74,t*.135,16776427,1,s)}}function _s(n,e,t,i,r=2,s=1.75,a=6987334){v1(n,e,t,i,0,r,s,a,2);let o=pr(ut(t-n,i-e)/2.76);for(let l=0;l<=o;l++)_(ct(n,t,l/o),ct(e,i,l/o),s*.53,r*.96,r*.91,s*Lt(.45,.83),$t(a,Lt(.91,1.14)),2)}function b1(n,e,t=3.2,i=7842370){_(n,e,0,t*.89,t,.55*t,$t(i,.8),2),_(n,e,t*.41,t*.74,t*.79,t*.37,i,2),_(n-.4*t,e+.21*t,0,t*.52,t*.71,t*.54,$t(i,1.09),2),la(n,e,t,t)}function vs(n,e,t,i,r=20){vt(n,e,t,i,"#6e9d47",0,.7);for(let s=0;s<r;s++){let a=n+Lt(-.48,.48)*t,o=e+Lt(-.48,.48)*i,l=Lt(.67,1.36);_(a,o,0,1.15,1.1,l,8364866,2),_(a,o,l,.87,.84,.55,Bt([16745795,16737922,16774353,16767021]),6)}Fr(n,e,t,i)}function be(n,e,t,i,r,s=7,a=16,o=-1){bf.push([n,e,t,i,r,s,a,o])}function M1(n,e,t,i=!1){for(let[r,s,a,o,l,c]of Mh)if(at((n-r)*l-(e-s)*c)<a+t+.5&&at((e-s)*l+(n-r)*c)<o+t+.5)return!1;for(let[r,s,a]of Sh)if(at(n-r)<a+t&&ut(n-r,e-s)<(a+t)*(i?.826:.98))return!1;for(let[r,s,a,o,l]of bh)if(Xo(n,e,r,s,a,o)<t*.5+l)return!1;for(let r of vi)for(let s=1;s<r.ps.length;s++)if(Xo(n,e,...r.ps[s-1],...r.ps[s])<t*.67+r.w*.5+.94)return!1;return!0}function Xp(){let n=li;li=0;for(let[e,t,i,r,s,a,o,l]of bf){let c=0;for(let h=0;h<s*5&&c<s;h++){let f=Ge(Lt(e,i)*2)/2,u=Ge(Lt(t,r)*2)/2,d=Lt(a,o),g=Ye()<.206;M1(f,u,g?1.73:d*.247)&&(g?(b1(f,u,Lt(2.2,5),Bt([7773500,6330180,9876544])),Sh.push([f,u,2])):ps(f,u,d,Array.isArray(l)?Bt(l)+Ye()*.034:l),c++)}}li=n}function ra(n,e,t,i,r=32){for(let s=0;s<r;s++){let a=Ye()*Fn,o=ms(Ye())*.94,l=n+t*.48*o*Ce(a),c=e+i*.48*o*ue(a),h=Lt(.72,1.74);_(l,c,.08,h,h,.11,Bt([5409606,7775820,9812056]),2),Ye()<.3&&_(l,c,.17,.72,.72,.57,Bt([16763338,16749743,16771802]),6)}}function Tn(n,e,t,i,r=32){let s=ye(1,dt(ut(t-n,i-e)/r));for(let a=0;a<=s;a++)Br(ct(n,t,a/s),ct(e,i,a/s))}function Vi(n){return(e,t,i,r,s,a,o,l,c)=>{let h=ua(e,t,i,r,s,a,o,{zone:n,...l});return c&&Mn(e,i,r,l.a||0,c),h}}function Vn(n=36,e=12,t=5,i="ivory",r={}){let[s,a,o,l,c]=Ef[i],h=r.F||3.44,f=h*t+.78;Ae(n,e,t,i,{F:h,G:r.G||4.22,r:r.r??2.67,roof:r.roof||10245440,edge:1,hip:.39,frieze:!0,door:-1});let u=ye(2,Ge(n/5)),d=(n-1.53)/u;if(!r.plain){let g=e*.5;for(let x=0;x<t;x++){let m=.67+x*h;_(0,g+.54,m+.03,n-.62,1.65,.27,c,6),_(0,g+1.25,m+.51,n-.84,.24,.68,r.rail||a,6),_(0,g+1.25,m+1.02,n-.78,.32,.21,c,6);for(let p=0;p<u;p++){let S=(p-(u-1)/2)*d;p<u-1&&_(S+d*.5,g+.63,m,.24,1.5,1.19,c,6),Ye()<.42&&x>0&&_(S+.24,g+1.17,m+1.05,1.21,.24,1.02,Bt([12180448,15451990,15241325,16773070,6722987,6785155]),6)}}for(let x=0;x<=u;x+=3)_((x-u*.5)*d,g+.68,.35,.42,1.36,f-.45,s,6)}if(r.noEntry||Ne(0,e*.5+1.34,0,()=>gs(De(5.1,n*.29),3.31,c)),r.ac){let g=n/ye(4,Ge(n/4.4));for(let x=-n/2+g;x<n/2-.5;x+=g)for(let m=1;m<t;m++)_(x,-e*.5-.52,.5+m*h,1.48,.91,.85,14671823,6)}}function Di(n,e,t=15,i=0,r=!1){Ne(n,e,i,()=>{let s=Bt([7899520,9546406,7443870]);for(let a of ee)for(let o of ee)_(a*(t*.5-.58),o*1.6,0,.26,.26,3.56,ta);for(let a=-1;a<2;a++)_(0,a*1.63,3.59-at(a)*.29,t+.66,1.73,.3,r?16049085:s,6);for(let a=0,o=dt(t/2);a<o;a++){let l=(a-o/2+.5)*2;if(r){_(l,0,1.14,.93,.43,1.78,Bt([Kt,5736861,11959920,16767845,6386824]),6);continue}if(!(Ye()<.19)){_(l,.1,.92,.69,2.8,.33,Bt([15376946,2391173,14513482,6447971]),6);for(let c of ee)_(l,1.2*c,.03,.37,.82,1,ta);_(l,1.2,1.12,.41,.41,.75,ta),_(l,1.21,1.83,1.27,.28,.21,ta)}}_n(0,0,t,4,0,.42)})}function t3(n,e,t,i,r=17,s=7157287){let a=r/(i.length+.65),o=a*1.22;_(n,e,t,r,.57,o,s,6),ca(n,e+.338,t+o/2,i,r-a*.54,a*.94,Kt,4,.116)}function Wa(n,e,t,i,r,s=9192505){let a=Ae(n,e,t,i,{F:4.95,band:!0,edge:1,G:4.6,horizontal:!0,door:-1,roof:10907731}),o=e*.5;for(let l of ee)_(l*n*.39,o+1.01,.64,1.82,3.45,a-.31,Tt,6),_(l*n*.28,o+1.32,.6,.74,3.76,a-.32,Tt,6);_(0,o+1.9,4.54,n*.79,5.14,1.33,qt,6),_(0,o+2.19,5.87,n*.82,5.11,.48,s,5),_(0,o+.62,0,n*.52,1.43,4.75,xn,3,.97);for(let l=-2;l<=2;l++)_(l*n*.102,o+1.39,0,.36,.32,4.7,Tt);r&&t3(0,o+4.26,4.84,r,De(16,n*.61),s),Kn(0,o+2,n*.58,.78,0,3)}function Jc(n=17,e=12,t="brown",i=9848109,r=0){Ae(n,e,2,t,{r:De(n,e)*.34,F:3.85,roof:i,edge:r%3===1?1:0,hip:r%2?.25:.65,detail:!0,G:3.94,door:-1});let s=r%2===1?n*.18:r%3===2?-n*.21:0,[a,o,l,c,h]=Ef[t];Ne(s,e*.5,0,()=>{_(0,0,0,5.73,3.79,7.94,a);for(let f of ee)_(f*2.39,1.96,.4,.65,.65,7.4,h);_(0,2,0,2.48,.37,3.17,kr),_(0,2.22,3.1,4.3,.96,.45,h,6),_(0,2.07,4.53,2.2,.43,2.27,c,3,.66),mr(6.62,5.77,7.84,2.37,i,.61),Kn(0,2.38,3.56,.68,0,2)}),_(-s*.56,-.94,8.22,1.41,1.66,4.61,zr),_(-s*.56,-.94,12.63,1.82,1.96,.42,qt,6)}function tf(n,e,t=8,i=5,r=0){Ne(n,e,r,()=>{_(0,0,0,t,i,4.46,Tt),_(0,0,1.92,t+.23,i+.26,1.79,xn,3,.76),mr(t+1,i+1,4.71,1.67,yi,.5),_n(0,0,t,i)})}function n3(){Eh(0,{cx:206,cz:-365,radius:879,texSize:1280,area:"校本部",scale:1.13}),Th([[-137,-686],[-55,-699],[84,-693],[142,-686],[226,-686],[245,-705],[245,-924],[302,-924],[302,-971],[430,-971],[430,-925],[508,-925],[508,-963],[654,-963],[654,-946],[768,-946],[777,-801],[633,-801],[615,-772],[585,-759],[585,-699],[633,-699],[636,-599],[562,-599],[511,-607],[502,-635],[246,-651],[213,-628],[213,-183],[243,-155],[475,-155],[617,-174],[753,-174],[766,-140],[774,173],[742,201],[244,201],[196,179],[184,186],[184,212],[140,213],[125,220],[12,237],[-44,219],[-108,167],[-123,120],[-123,-55],[-172,-55],[-193,-69],[-244,-73],[-264,-107],[-250,-174],[-279,-176],[-317,-193],[-327,-259],[-359,-259],[-359,-309],[-233,-319],[-180,-343],[-178,-367],[-183,-380],[-188,-427],[-202,-427],[-202,-485],[-139,-490],[-139,-555],[-149,-634]]),gi([[159,-695],[164,-559],[172,-460],[172,-290],[165,-167],[160,-101],[169,6],[168,130],[161,236]],39),gi([[130,-642],[130,-513],[136,-443],[137,-347],[140,-239],[135,-192],[107,-123],[108,4],[112,113],[116,189],[86,206]],12,!0),gi([[-141,142],[-96,158],[-49,198],[-19,218],[12,225],[85,207],[122,194],[166,191],[184,191]],9,!0),gi([[481,-767],[481,-725],[490,-681],[499,-624]],16,!0),ia(568,85,58,20,7),Pt(-46,-641,120,38),Pt(-46,-402,54,43),Pt(-44,-532,107,38),vt(-46,-539,98,36,"#93c457",0,4),Fr(-46,-539,93,33),Pt(-52,-481,84,13),Pt(-100,-435,41,13),Pt(66,-407,44,32),Pt(-45,-367,116,10),Pt(0,14,84,19),Pt(0,-15,80,19),Pt(0,-105,47,18),Pt(-4,159,76,14),Pt(126,67,35,37),vt(128,68,32,32,"#95bc62",0,15.9),vt(0,90,75,124,"#94bf4d");for(let n=-3;n<=3;n++)vt(n*9.8,90,9.8,123,n%2?"#9ac656":"#96c150");Pt(548,44,117,33),Pt(390,-758,166,17),Pt(412,-673,121,29),Vt([[-127,-673],[113,-673],[172,-662],[201,-662],[257,-661],[483,-661],[517,-645],[523,-623],[551,-609],[619,-609]],13,2),Vt([[201,-662],[201,-165],[205,-132],[205,73],[205,161]],11,2),Q(-46,-673,-562,7,1),Y(-624,-130,121,6,1),Q(-128,-665,-470,7,1),Q(24,-667,-487,7,1),Q(119,-665,-402,6,1),Y(-565,-128,121,7,1),Y(-527,-119,119,5),Y(-487,-119,120,5),Q(-119,-565,-475,4.4),Q(3,-565,-327,6.8,1),Y(-443,-82,47,6,1),Y(-430,-169,-78,3.35),Y(-375,-129,47,6,1),Q(-78,-485,-359,7,1),Q(-88,-359,-318,5,1),Q(-129,-486,-305,6,1),Q(-173,-433,-359,3.2),Y(-359,-173,119,5),Y(-410.25,-173,-129,3.35),Y(-388,-173,-129,3.7),Vt([[-197,-480],[-129,-480],[-118,-478],[-80,-478]],4.1),Q(-186,-481,-443,3.6),Y(-442,-185,-129,3.86),Q(-113,-425,-377,3),Y(-404,-129,-77,3.1),Y(-437,3,47,4.1),Y(-437,-129,-78,4.1),Q(47,-484,-359,5.1),Q(29,-359,-321,5.1),Y(-420,47,118,5.2),Y(-380,3,123,7.1,1),Q(108,-419,-157,6,1),Y(-322,-129,111,5,1),Y(-306,-313,-124,6,1),Q(-240,-305,-158,6.6,1),Q(-309,-306,-205,4),Y(-263,-309,-241,4.2),Y(-231,-309,-242,4.4),Y(-199,-307,-112,6,1),Q(-128,-314,-106,7,1),Q(-99,-320,-199,5.6,1),Vt([[-355,-296],[-312,-296],[-294,-306]],3.7),Q(-319,-296,-264,3.7),Y(-262,-351,-309,3.6),Q(-319,-265,-262,3),Y(-255,-239,-115,4.1),Y(-225,-127,-99,4.1),Y(-262,-99,108,4.4),Q(-23,-322,-160,6.7,1),Q(20,-322,-157,6,1),Q(10,-157,-109,5.5,1),Y(-206,-129,108,8,1),Y(-157,-127,115,6.7,1),Y(-114,-241,-12,5,1),Q(-216.5,-181,-112,2.96),Y(-169,-216.5,-129,4),Q(-128,-112,-80,5),Y(-72,-176,-123,5.2),Vt([[-235,-114],[-235,-87],[-210,-84],[-198,-77],[-112,-74],[-112,146],[-84,155],[-45,155],[-45,181]],5.8,1),Q(-113,-155,-72,7,1),Q(-17,-156,-110,5),Q(101,-130,-110,5),Y(-110,-123,102,8.5,1),Q(0,-110,-24,8,1),Q(91,-110,148,3.6),Q(-100,-110,133,4.5),Y(-70,-112,92,4),Q(-39,-110,-70,5.6,1),Q(-45,-70,155,6.7,1),Q(45,-70,156,6.7,1),Y(-24,-101,108,6),Y(20,-101,91,6.2),Y(76,-100,-45,4.1),Y(78,45,91,4.5),Y(85,45,128,4.4),Q(114,85,102,3.41),Y(124,-100,-45,4.5),Y(116,45,92,3.72),Y(156,-70,96,5.2),Q(45,154,195,4),Y(195,45,99,4),Q(96,148,195,4),Y(85,-45,-37,3.66),Y(88,37,45,3.66),Y(42,-100,-83,3.5),Y(102,91,137,4),Q(137,102,187,4.4),o3(),l3(),Ah();for(let[n,e,t]of[[-46,-673,0],[-113,-110,re],[201,-662,re],[205,94,re],[396,-661,0],[750,38,re],[-23,-206,0],[45,-70,0],[-39,-110,0],[-78,-443,0],[3,-380,0],[22,-565,0],[-128,-200,0]])Ga(n,e,10.2,t);i3(),s3(),a3(),c3(),h3()}function i3(){let n=(e,t,i,r,s,a,o,l={})=>ua(e,t,i,r,s,a,o,{zone:"本部 · 东吴旧址",...l});n("clock","钟楼",0,-4,53,"古建","林堂面向大草坪。抬头看，金色屋面上立着方形钟塔，西侧的圆花窗和中间三层拱廊并不对称。",{rank:0,size:119,angle:-.38,elev:.44,alias:"林堂 东吴大学旧址",entry:[0,20]}),Mn("clock",0,0,0,W_),n("green","大草坪",0,81,1,"风景","在草坪南端向北看，左边是精正楼，右边是维正楼，尽头是金顶钟楼。",{rank:3,size:185,angle:-.17,entry:[-45,83]}),dr("green",0,89,72,122,.4),n("jing","精正楼",-63,48,27,"古建","孙堂曾是图书馆。尖拱窗、红色瓦顶和入口上方带城垛的方塔都朝着草坪。",{rank:2,angle:1.22,size:98,alias:"孙堂",entry:[-45,48]}),Mn("jing",-64,48,re,X_),n("ge","维正楼",64,48,23,"古建","葛堂隔草坪与精正楼相望，浅色墙面托着深灰色坡顶。",{rank:4,angle:-1.16,size:96,alias:"葛堂",entry:[45,48]}),Mn("ge",64,48,-re,()=>{Ae(41,19,3,"tile",{F:5.3,G:4.97,r:5.23,tall:!0,detail:!0,edge:0}),Ne(0,8.6,0,()=>{Ae(11,6.6,3,"tile",{F:5.31,r:2.04,edge:0}),Kn(0,3.27,6,1.25)})}),n("weig","维格堂",-64,100,19,"古建","精正楼南侧的长条形红砖楼。临草坪的小路一直延伸到法学院。",{rank:6,angle:1.11,size:92,entry:[-45,100]}),Qe("weig",()=>ae(-64,100,39,17,3,"brown",re,{F:4.21,edge:1,r:4.44,roof:8406841,detail:!0})),n("zishi","子实堂",64,101,17,"古建","在维正楼与博物馆之间，红砖和浅色窗套掩在树荫里。",{rank:6,angle:-1.21,size:80,entry:[45,101]}),Qe("zishi",()=>ae(64,101,25,16,3,"red",-re,{F:4.1,r:4.32,roof:9063737,detail:!0})),n("museum","苏州大学博物馆",65,136,21,"古建","旧司马德体育馆改作博物馆，大拱窗下是馆名匾额。",{rank:2,short:"博物馆",angle:-1.19,size:80,alias:"司马德体育馆",entry:[45,136]}),Mn("museum",66,136,-re,$_),n("law","王健法学院",4,171,19,"教学","草坪南端，通透的月洞门嵌在灰砖墙里。转到背面，能看见沿水岸展开的弧廊。",{rank:1,angle:2.91,size:127,elev:.41,alias:"月洞门 法学楼",entry:[4,155]}),Mn("law",4,173,ke,Q_),n("arch","东吴门",0,-104,20,"校门","白墙间的三道拱门是东吴大学旧址的标志。中央门楣上有“東吳大學”四个字。",{rank:0,size:43,angle:3.055,elev:.21,alias:"东吴大学校门 老校门",entry:[0,-104]}),Mn("arch",0,-104,ke,()=>Rf(20)),n("west","本部西门",-120,-110,6,"校门","十梓街一端的老校园入口，向东沿路就是东吴门。",{rank:1,size:92,angle:-1.23}),Qe("west",()=>Oi(-120,-110,-re,23)),n("south","本部南门",-45,181,6,"校门","百步街一侧的小门，向北可去法学院和大草坪。",{rank:3,size:79,angle:-.6,entry:[-45,181]}),Qe("south",()=>Oi(-45,181,0,17)),n("red","红楼",40,-134,19,"古建","景海女师旧址的砖楼面朝两棵大树，双层拱廊为南面留出一片深阴。",{rank:2,size:94,angle:-.4,alias:"红楼会议中心 景海女师",entry:[40,-104]}),Mn("red",40,-136,0,J_),n("zun","尊师轩",108,-40,18,"风景","水边的长廊架在柱脚上，朱红栏杆连着两头的翘檐水榭。",{rank:2,size:98,angle:-1.26,entry:[91,-30]}),Mn("zun",108,-47,re,()=>Z_(34));for(let e of[-1,1])_(100.5,-47+e*17,.23,11,4.13,1.97,14864808,6);n("bridge","东吴桥",130,74,12,"风景","本部和东区之间的跨河桥。从西岸踏上环形坡道，绕一圈就能升到桥面。",{rank:0,angle:-.58,size:153,alias:"螺旋桥 护城河",entry:[128,85.1]}),Qe("bridge",e3),r3();for(let e of ee){Ie(37*e,31,37*e,145,10.5,12,[.04,.14,.27,.71,.85,.921]),Ie(51*e,-65,51*e,-29,8,13,[.56,.74,.9]),Ie(78*e,-62,78*e,125,10,13,-1,{strict:!0}),_s(33*e,28,33*e,146,1.72,1.24),_s(e*2,151,e*36,151,1.92,1.04);for(let t of[34,60,90,113,143])Br(e*40,t),qo(e*40,t+3.85,-e*re);for(let t of[-70,-54,-39])Br(e*5.61,t);vs(e*23,15.34,17,2,21)}Ie(-12,-86,-12,-31,10,16,[.91,.77,.51]),Ie(12,-86,12,-31,10,15,[.18,.28,.75]),ps(22,-119,17,.18),ps(59,-119,17,.31),be(-107,-149,-12,-110,26),be(-108,-98,-54,126,114,7,15),be(50,-96,100,143,84,6,13),be(-70,-66,70,-30,37,8,14),be(118,-104,133,54,28,7,13),be(121,95,140,186,28),be(52,158,96,196,25),Ie(119,-105,119,30,9,13,[.17,.34,.65,.77]),ps(128,68,11,.34)}function r3(){let n=Vi("本部 · 东吴旧址"),e=[["yunxiu","蕴秀楼",-86,19,13,"东吴门西侧，向南转就是览秀楼。","蕴秀 蘊秀"],["yueyi","月异楼",-52,17,13,"月异与日新两座旧楼相邻，门前的路通向东吴门。","月异"],["rixin","日新楼",-24,17,12,"紧靠东吴门西侧，向西依次是月异楼、蕴秀楼。",""],["res","冬瑞楼",23,15,13,"从东吴门朝东走，最先遇到四时楼中的冬瑞楼。","东吴旧宅群 四时楼"],["xiarun","夏润楼",43,15,12,"小院坐落在冬瑞楼和秋韵楼之间。","东吴旧宅群"],["qiuyun","秋韵楼",62,14,11,"东吴门以东，疏落的树影落在坡屋顶上。","东吴旧宅群"],["chunhui","春晖楼",81,14,15,"这一排老楼的东端。穿过北侧的小路可到绿楼。","东吴旧宅群 春暉楼"]];for(let[t,[i,r,s,a,o,l,c]]of e.entries())n(i,r,s,-87,13,"古建",l,{a:ke,angle:2.8+t%2*.69,size:72,rank:t===3||t===1?3:5,entry:[s,-110],alias:c,...i==="res"?{}:{}},()=>Jc(a,o,["rose","tile","brown","brown","ivory","rose","red"][t],[10179387,6640982,9191476,8799538,9914684,10766386,8864564][t],t));n("lanxiu","览秀楼",-84,-51,14,"古建","位于东吴旧址西侧，向南沿小路可以到精蕴楼。",{size:75,a:re,angle:1.09,entry:[-84,-70],alias:"览秀 攬秀楼"},()=>{Jc(24,14,"rose",9716533,1),ds(-6,-6,10,12,0,"brown",9912881)}),n("jingyun","精蕴楼",-85,-3,15,"古建","钟楼西侧的小院，四段楼身围合出一方天井。",{size:75,angle:.67,rank:3,entry:[-85,-24],alias:"精藴楼"},()=>Jt(0,0,20,24,2,"brown",0,{wing:5.4,r:2.32,F:4.15,roof:10438710})),n("singleHome","单教公寓",-87,85,19,"生活","大草坪西侧的两栋公寓隔着树荫相望，东边是维格堂。",{size:95,entry:[-87,76],alias:"单身教工公寓 单1 单2 教工宿舍"},()=>{for(let t of[-25,17])ae(0,t,17,12,4,"cream",0,{r:2.8,band:!0})}),n("zongInstitute","纵横研究所",-65,141,13,"古建","维格堂南面的小楼，靠着王健法学院西侧的步道。",{size:76,a:re,angle:1.2,entry:[-45,141],alias:"苏州大学纵横研究所"},()=>Jc(19,14,"brown",11028795,2)),n("press","苏州大学出版社",83,99,14,"教学","子实堂东侧的砖红小楼，隔水可以看到东吴桥。",{rank:3,size:76,angle:1.08,entry:[91,99],short:"出版社",alias:"养正楼 苏大出版社"},()=>{ds(0,-3,10,17,0,"red",10371122),ds(1,7,10,8,0,"brown",11818820)}),n("optics","空间精密光学工程中心",126,141,22,"教学","东吴桥环形引桥南侧，沿水岸排列的楼群。",{size:115,angle:1.06,entry:[137,141],short:"光学工程中心",alias:"航天科技楼 空间精密光学"},()=>{for(let t=-1;t<=1;t++)ae(-1,26*t+2,16,12,t===0?5:3,"cream",0,{r:3.7,band:!0,roof:11096889})}),n("greenHouse","绿楼",87,-135,13,"古建","红楼东边的独立小楼。朝东走到岸边，再向南就是尊师轩。",{a:.06,size:76,angle:.46,entry:[87,-113],alias:"绿波楼"},()=>Jc(15,12,"tile",7818819,1));for(let t of[56,75])on(t,-47,13,23,!0);on(-59,-43,11,23,!0)}function s3(){let n=Vi("本部 · 文星路");n("north","本部北门",-46,-662,6,"校门","从干将东路进入校本部，校名石后面就是理工实验大楼。",{rank:0,angle:ke-.39,size:162,entry:[-46,-673],alias:"干将东路333号 北大门"},()=>Oi(0,0,ke,67)),n("science","理工实验大楼",-46,-595,38,"教学","正对北门的两座方塔由高处的连桥相接。穿过楼下门洞，就是本 7 宿舍前的草坪。",{short:"理工楼",rank:0,size:174,a:ke,angle:2.61,elev:.44,alias:"理工楼 理工大楼",entry:[-46,-624]},j_);for(let t of ee)vs(-46+t*33,-640,28,5,42),_s(-46+t*18,-652,-46+t*18,-634,2.66,1.55),Ie(-46+t*58,-656,-46+t*58,-620,6,12,[.73,.53,.23]),Br(-46+t*9,-647);Ne(-61,-642,0,()=>{_(0,0,0,9,9,1.1,10194295),_(0,0,1,7.3,7.3,1.2,14141088);for(let t of ee)for(let i of ee)_(t*1.73,i*1.76,2.18,1.2,1.22,2.03,3622722);_(0,0,4.11,5.5,5.5,3.3,5597257),_(0,0,7.4,6,6,.46,15120209);for(let t of ee)_(2.25*t,0,7.76,.83,1.53,1.54,4346952)}),n("huafeng","华丰楼",-1,-645,15,"教学","校本部北门东侧，折角楼翼朝向理工实验大楼。",{size:84,angle:2.52,entry:[-1,-624]},()=>{ae(-1,0,31,10,3,"brown",0,{r:3.8}),ae(11,6,20,9,3,"rose",re,{r:3.21})}),n("continuous","继续教育学院",71,-648,21,"教学","校园东北角的院落，北靠干将东路，南边是敬文书院。",{size:121,rank:2,angle:-.7,entry:[71,-624]},()=>{Jt(-1,0,57,30,4,"rose",ke,{u:!0,r:3.21,wing:9});for(let t=0;t<7;t++){let i=ke*t/6;_(20+ue(i)*11,Ce(i)*11,0,5.25,6,13.84,14391143,6,0,i),_(20+ue(i)*11,Ce(i)*11,13.68,6,7,1.13,11426628,5,0,i)}}),n("jingwen","敬文书院",68,-606,21,"生活","北门东边的书院，所在片区从继续教育学院一直延伸到学生公寓。",{size:105,rank:2,entry:[24,-604],alias:"敬文书院 宿舍 前庄 本前5 前5"},()=>Vn(60,13,5,"rose",{roof:10044473})),n("qian4","本前4宿舍",69,-581,21,"生活","敬文书院南面，西侧隔路是理工实验大楼。",{short:"本前4",rank:4,size:97,entry:[24,-581],alias:"前庄4号楼 前四 前4 本部前4 学生公寓"},()=>Vn(61,13,5,"coral")),n("qian3","本前3宿舍",84,-548,20,"生活","沿文星东路向南，公寓区就在路的东面。",{short:"本前3",size:92,rank:4,entry:[84,-565],alias:"前庄3号楼 前3 学生公寓"},()=>Vn(42,13,5,"white",{r:3.8})),n("teacher","单身教工宿舍",49,-544,15,"生活","文星东路东侧、研究生公寓北面的低层小楼。",{size:75,entry:[49,-527],alias:"教工公寓",short:"教工宿舍"},()=>ae(0,0,10,28,3,"tile",.07,{r:3.19}));for(let[t,i]of[-515,-497].entries())n("grad"+t,t?"本研南宿舍":"本研北宿舍",82,i,20,"生活",t?"南楼临近莘园食堂。":"北楼与南楼平行，顺着小路向南是篮球场。",{rank:4,size:88,short:t?"本研南":"本研北",entry:[119,i],alias:"研究生宿舍 学生公寓"},()=>Vn(t?36:45,10,5,"white",{plain:!0,ac:!0,roof:10248780}));n("main7","本7宿舍",-47,-503,22,"生活","楼身面朝理工楼南侧的草坪。往南一排是晾晒棚，再往南就是纵横楼。",{rank:1,short:"本7宿舍",angle:2.72,elev:.42,size:121,entry:[-47,-487],alias:"本部7号楼 7号楼 七号楼 学生公寓 本七"},()=>{Vn(80,13.3,4,"tile",{plain:!0,ac:!0,r:1.55,roof:7698552,G:4.55}),ae(0,.15,23,15,5,"white",0,{F:3.55,G:4.72,r:1.42,roof:7897469});for(let t=-4;t<=4;t++)_(t*8,-.48,15.89,1.47,1.52,2.6,14080453,6);for(let t of[-20,4,25])Di(t,20,15,0,!0)}),n("zongheng","纵横楼",-41,-465,21,"教学","这栋灰白相间的长楼就在方塔食堂东面。沿南立面走，可以看到窗下的回纹装饰。",{rank:1,size:117,angle:-.51,elev:.42,entry:[-41,-443],alias:"纵横办公楼"},()=>{Ae(64,15,4,[13223864,7565156,7108473,4674915,16774875],{G:4,F:4.21,edge:1,door:-1,tall:!0});for(let i of ee){for(let r=-7;r<=7;r++)_(r*4.1,i*7.96,.72,.76,1,16.1,8945521,6);for(let r=-7;r<7;r++)for(let s=1;s<=3;s++)_((r+.5)*4.1,i*7.95,s*4.2,2.9,.46,.89,Kt,6)}for(let i of[-19,0,19])Ne(i,7.42,0,()=>{gs(6.38,4.5,Tt),_(0,1.36,4.97,9.78,4.19,.82,Kt,6)})}),n("fangta","方塔食堂",-103,-460,12,"生活","纵横楼西边的低层餐厅，南面是树荫和台阶。往西是本新5，再往南依次是本15、本14和本13。",{rank:0,short:"方塔食堂",angle:.47,elev:.37,size:86,entry:[-100,-437],alias:"方塔餐厅 校本部方塔餐厅 二楼餐厅 方塔饭堂",zone:"本部 · 方塔生活区"},()=>{Ae(30,26,2,"white",{F:4.42,band:!0,horizontal:!0,door:-1,bare:!0,roof:10512464}),_(1.4,8,8.76,27,12,.68,12689536,5),_(-6,14,0,18.1,2.66,4.92,13945267);for(let t=0;t<8;t++){let i=(t-3.5)*2.19-6;if(_(i,15.4,.34,2.053,.18,3.73,t%2?4217194:5139323,3,.12+t*.021),_(i,15.55,3.52,2.1,.21,.099,Tt,6),_(i,15.56,1.71,2.108,.17,.116,11881271),_(i,15.56,3.59,1.976,.15,.41,9614527,3,t%2?.52:.28),(t===3||t===4)&&_(i+(t===3?.83:-.83),15.67,1.23,.074,.11,.94,14271650),[0,1,6,7].includes(t)){_(i,15.57,2.05,1.176,.14,1.09,t%2?15917494:12804151,6);for(let r=0;r<3;r++)_(i,15.66,2.3+r*.22,.814-r*.17,.049,.073,t%2?9001030:16772537)}}_(-6,16.4,4.45,19,5.17,.57,Kt,6);for(let t of[-14.5,-5.6,2.4])_(t,18,0,.57,.58,4.54,15921119);for(let t of[-12,-8,-4,0])_(t,17.63,4.341,1.06,.53,.117,16770967,4,.63);_(-6,18.94,4.72,18.33,.57,2.97,7091246,6),ca(-5.13,19.272,6.235,"方塔食堂",14.15,2.006,Kt,4),_(-14.016,19.29,5.7,1.09,.12,1.09,16768684,6),_(-14.016,19.39,5.965,.573,.099,.57,12207669),_(8.6,13.34,0,10.31,1.64,8.2,9728337,6),_(8.4,14.37,1.12,6.67,.63,6.15,2702141,3,.29),_(8.6,15.1,7.32,11.44,4.38,.64,6832694,5),_(8.6,17.36,5.63,10.17,.44,2.15,5191987,6),ca(8.6,17.623,6.73,"二楼餐厅",8.47,1.43,Kt,4);for(let t of[-1,0,1])_(8.4+2.94*t,14.76,1.32,.177,.26,5.77,11967090);Kn(8.41,15.21,8.22,1.41,0,5);for(let t of[4,12.9])_s(t,16.8,t,20.7,1.51,1.11);for(let t of[-10,-2,7])_(t,-3,10,4.6,6,1.13,11249049,6),_(t,-3,11.1,4.9,6.24,.48,13223087,5)}),ps(-123,-447,12,.23),Fr(-108,-432,21,26),ps(-88,-440,12,.42),Br(-94,-432),qo(-83,-423,re);let e=[["new5","本新5宿舍",-158,-461,43,-158,-442,"新5 新五 本部新5号楼","方塔食堂正西侧的一排学生公寓，南边连着三栋平行的宿舍楼。"],["b15","本15宿舍",-151,-421,28,-129,-422,"本部15号楼 本十五","三栋宿舍里最靠北的一栋，朝北是本新5。"],["b14","本14宿舍",-151,-401,28,-129,-401,"本部14号楼 本十四","本15与本13之间，出门沿小路向东可到文星阁。"],["b13","本13宿舍",-151,-378,28,-129,-378,"本部13号楼 本十三","最南侧的一栋公寓，南边是激光实验室和体育馆。"]];for(let[t,[i,r,s,a,o,l,c,h,f]]of e.entries())n(i,r,s,a,20,"生活",f,{size:t===0?87:79,short:r,rank:t===2||t===0?2:3,angle:1.03,entry:[l,c],alias:h+" 学生公寓 方塔宿舍区",zone:"本部 · 方塔生活区"},()=>Vn(o,t===0?13.5:10.7,5,t===0?"white":"cream",{ac:!0,r:2.32,roof:t===0?11753791:10898230,rail:9856327}));for(let t of[-419,-397])Di(-167,t,10,re);for(let[t,i]of[[-102,-419],[-90,-417],[-92,-392],[-102,-386],[-119,-396]])ds(t,i,9.7,9,0,"tile",7959400,1);ko(-72,-430,-72,-391,1.9),n("pagoda","文星阁",-46,-414,41,"古建","又称方塔。方形白塔、深色攒尖顶，四角翘起。纵横楼在北面，过南侧的路是怡远楼。",{rank:0,size:104,angle:-.646,alias:"方塔 桂香殿",entry:[-46,-375]},Y_),n("dining","莘园食堂",79,-453,16,"生活","沿文星东路往东，篮球场对面就是莘园食堂。南边隔着一条路是公共浴室。",{rank:1,size:99,a:-re,angle:-1.14,alias:"莘园餐厅 莘园学生食堂 莘园一楼 莘园二楼",entry:[47,-453]},()=>{Wa(40,30,3,"white","莘园食堂"),ae(19,-9,15,16,3,"cream",0,{F:4.24,r:2.69}),ae(-16,-13,14,11,3,"cream",0,{r:2.8})}),n("mainBath","本部浴室",79,-399,11,"生活","莘园餐厅南侧，近文星阁东边的篮球场。",{entry:[79,-420],size:85,alias:"公共浴室",a:ke,angle:2.6},()=>{ae(0,0,41,13,2,"tile",0,{r:3.2,roof:11622201}),ae(0,2,17,21,2,"ivory",0,{r:3})}),Fr(54,-452,14,23),Fr(-46,-374,14,32),Fr(-126,-400,12,63),Fr(-158,-442,31,14);for(let t of[15,34])for(let i of[-463,-406])on(t,i,14.6,29,!0);Di(97,-476,11),Di(91,-425,22),Di(14,-428,12);for(let t of[-112,-80,9,114])Ie(t,-655,t,-373,9.6,11,[.14,.23,.39,.68,.79],{strict:!0});Ie(-64,-435,-64,-383,7.8,11,[.13,.31,.61,.87]),Ie(-30,-435,-30,-383,7.41,10,[.05,.47,.23,.56]),Ie(-116,-517,-116,-569,8,11,[.34,.49,.75,.12]),Ie(-123,-681,139,-681,9.4,12,[.43,.64,.78,.8]),Tn(7,-661,7,-331,26),Tn(-124,-655,-124,-333,31),be(-134,-655,125,-574,190,7,15),be(-126,-554,127,-455,156,7,14),be(-175,-473,-86,-370,63,6,12),be(-101,-447,115,-363,93,6,14),be(137,-653,183,-112,113,7,13)}function a3(){let n=Vi("本部 · 教学区");n("yiyuan","怡远楼",-46,-342,21,"教学","文星阁南侧的长楼，正中一段略向外凸出。沿着东面的路可以到博远楼。",{rank:1,entry:[-46,-359],angle:2.8,size:118,alias:"怡远"},()=>{Ae(75,17,4,"rose",{F:4.11,r:4,roof:11883319,pier:!0,edge:1});for(let t of[-30,0,30])ae(t,0,t===0?21:13,20,4,"brown",0,{F:4.41,r:3.65,roof:10698541,detail:!0,edge:1})}),n("boyuan","博远楼",70,-341,20,"教学","从怡远楼朝东，过了路就是博远楼。楼南是情人坡。",{rank:2,entry:[70,-322],size:101},()=>Ae(53,16,4,"coral",{F:4.21,r:3.6,pier:!0,roof:11819839})),n("laser","激光实验室",-106,-338,18,"教学","怡远楼西侧的小楼，西边是本部体育馆。",{rank:3,entry:[-106,-322],size:79,alias:"激光实验楼"},()=>Ae(27,17,4,"rose",{r:3.14,band:!0,roof:11289651})),n("sport","本部体育馆",-151,-324,14,"运动","电子信息楼东侧的体育场馆，沿路往东是激光实验室。",{size:88,entry:[-151,-306],alias:"体操房 本部体育场"},()=>{Ae(33,17,2,"rose",{r:4.11,band:!0,F:4.72,roof:11028786}),ae(8,-8,13,11,2,"tile",0,{r:3});for(let t of[-12,-5,5,12])_(t,9.06,0,1.27,1.69,10.3,qt,6)}),n("electron","电子信息楼",-193,-282,24,"教学","西侧教学区的两组大楼南北相接，电子信息楼靠北。两处天井从上方看尤其明显。",{rank:1,angle:2.72,size:125,entry:[-193,-306],alias:"电子信息学院 电子信息大楼"},()=>{Jt(0,0,78,34,5,"rose",0,{wing:9,band:!0,detail:!0,r:2.5,roof:10306871}),ae(6,0,35,10,5,"coral",re,{F:3.91,r:2.3})}),n("eng","物理科技楼",-193,-229,26,"教学","物理科技楼和电子信息楼并排形成南北两组大院。向东走是鸿远楼和逸夫楼。",{rank:1,size:123,angle:.85,entry:[-193,-199],alias:"物理楼 物理科学楼 物理科学与技术学院"},()=>{Jt(0,0,79,43,5,"rose",0,{wing:12,pier:!0,detail:!0,r:2.3,roof:11357496}),ae(-8,0,42,13,5,"rose",re,{F:3.85,pier:!0,r:2.2})}),n("zhi","致远楼",-64,-287,19,"教学","北面是怡远楼，南面是鸿远楼。楼翼中间伸出一座小门厅。",{rank:2,size:91,entry:[-64,-262]},()=>{Ae(49,19,4,"rose",{r:3.27,pier:!0,roof:10044728});for(let t of ee)ae(t*18,0,12,21,4,"rose",0,{r:3.83,roof:10768960});ae(0,6,10,12,4,"brown",0,{r:2.61})}),n("hongyuan","鸿远楼",-63,-234,22,"教学","从逸夫楼向北隔路相望，东面有球场。",{rank:2,angle:-.6,size:95,entry:[-63,-206]},()=>Jt(0,0,47,27,5,"rose",0,{wing:9,r:2.88,detail:!0,roof:11094839})),n("yifu","逸夫楼",-62,-182,22,"教学","中间留着天井的教学楼。图书馆在东面，鸿远楼在北面。",{rank:1,size:103,angle:1.08,entry:[-23,-181]},()=>Jt(0,0,35,48,5,"rose",re,{band:!0,wing:9.2,r:2.8,roof:10966336})),n("hill","情人坡",64,-290,6,"风景","存菊堂北面的一方草坡，几条小路从树荫底下穿过。",{rank:2,angle:-.88,size:113,entry:[20,-290],alias:"静思坡"},()=>{for(let t=0;t<5;t++)_(t*.81,-t*.83,t*1.08,67-t*7.93,48-t*6.3,1.12,[9092444,10144090,11062881,11523426,11982952][t],10);for(let t of ee)ps(t*25,1,12,t>0?.61:.29);_n(0,0,60,47,0,.28)}),n("cun","存菊堂",64,-232,21,"教学","礼堂北面连着情人坡，是校园典礼和演出常用的场地。",{rank:1,size:103,angle:-1.24,alias:"礼堂",entry:[20,-232],a:-re},()=>{Ae(31,52,2,"rose",{F:6.14,edge:2,r:4.28,roof:10896431});for(let t=-3;t<=3;t++)_(t*4,27.82,0,1.32,2.72,11.23,Tt);_(0,28,11.16,30,5,1.4,qt,6),ae(0,-22,36,13,3,"brown",0,{F:4.72,r:4.5})}),n("lib","本部图书馆",62,-182,23,"教学","从西面的大拱门进馆，屋顶中央围出长方形采光庭院。",{rank:1,short:"图书馆",size:109,angle:-1.02,alias:"校本部图书馆 逸夫图书馆",entry:[20,-182],a:-re},()=>{Jt(0,0,36,56,5,"rose",0,{edge:1,detail:!0,F:3.85});for(let t of ee)_(t*4.65,28.76,0,1.7,3.72,18,zr);xs(0,29.51,0,7.6,2.35,12.5,qt),_(0,29.42,12.44,8.32,2.47,5.73,qt),_(0,27.97,0,8,.6,12.46,xn,3,.83),Kn(0,29.1,9,1.68)}),n("xyInn","莘园公寓",122,-292,20,"生活","两排楼依水而建，向南是教工餐厅。",{size:97,angle:-1.1,entry:[108,-292],alias:"莘园宾馆 莘园公寓楼"},()=>{for(let t of[-14,15])ae(0,t,16,12,5,"ivory",0,{r:3.2,roof:12342331})}),n("facultyFood","教工餐厅",121,-235,15,"生活","位于存菊堂东面，挨着莘园公寓的南端。",{size:87,a:-re,angle:-1.07,entry:[108,-235],alias:"本部教工食堂 教职工餐厅"},()=>Wa(39,12,2,"rose","")),n("chong","崇远楼",-49,-136,18,"教学","逸夫楼与东吴门之间的一座红瓦楼，西边紧邻敬贤堂。",{rank:3,entry:[-49,-157],size:90},()=>{Ae(42,15,3,"rose",{r:3.4,detail:!0,F:4.4,roof:10765618}),ae(12,3,12,16,3,"brown",0,{r:3.2,roof:10044468})}),n("jxHall","敬贤堂",-87,-132,15,"古建","西门入口附近，南北向的长屋顶和侧墙窄窗正对林荫路。",{a:re,angle:.9,entry:[-87,-114],size:72},()=>{Ae(25,14,2,"brown",{F:5.42,r:4.68,tall:!0,G:3.26,edge:1,roof:10175540});for(let t of[-10,-5,5,10])_(t,7.56,0,1.05,1.42,10.93,zr)});let e=Vi("本部 · 西侧生活区");for(let[t,[i,r,s,a,o,l,c]]of[["b10",10,-345,-288,17,-345,-296],["b11",11,-282,-293,48,-282,-306],["b12",12,-337,-273,25,-319,-275],["b9",9,-266,-244,42,-266,-231],["b16",16,-174,-184,53,-174,-199],["b17",17,-226,-158,34,-216.5,-158]].entries())e(i,"本"+r+"宿舍",s,a,20,"生活",r>15?"逸夫楼西面的学生公寓，旁边是球场和物理科技楼。":"西侧的学生宿舍，沿着小路向东可以到电子信息楼。",{rank:t===4||t===1?2:5,a:r===17?-re:0,short:"本"+r,angle:r===17?1.2:.56,entry:[l,c],size:86,alias:"本部"+r+"号楼 学生公寓 本"+r},()=>Vn(o,r===16?12:10,5,t%2?"cream":"coral",{r:2.94,roof:9983295}));e("changyi","常怡楼",-277,-216,18,"生活","西侧生活区的小楼，东面与物理科技楼隔路相望。",{entry:[-277,-231],size:85,alias:"学生公寓 西区宿舍"},()=>Vn(43,11,4,"white",{r:2.9})),e("changyue","常悦楼",-276,-188,18,"生活","靠近西侧校园边界，北面是常怡楼。",{entry:[-276,-199],size:84,alias:"学生公寓 西区宿舍"},()=>Vn(42,10,4,"cream",{plain:!0})),n("boxue","博学楼",-196,-126,16,"教学","网球场南面的长楼，向南走到博习楼。",{entry:[-196,-114],size:76,rank:3},()=>Ae(38,10,3,"tile",{F:3.91,r:3.21,roof:9914676})),n("bosi","博思楼",-153,-128,16,"教学","位于博学楼东面，隔路可以看到敬贤堂。",{entry:[-153,-114],size:76,alias:"博教楼"},()=>Ae(31,12,3,"tile",{F:3.91,r:3.21,roof:11556921})),n("boxi","博习楼",-168,-94,17,"教学","西门外侧的院落，博思楼与博学楼位于北面。",{entry:[-168,-114],size:95,angle:2.68,rank:3},()=>Jt(0,0,63,24,3,"white",ke,{wing:8,r:3.17,u:!0,roof:10438967}));for(let t of[-203,-184,-165,-146])on(t,-148,14,21);for(let t of[-295,-278])on(t,-274,12,16,!0);for(let t of[-12,7])on(t,-300,14,24,!0);on(-3,-276,30,15),Di(-108,-189,20,re),Di(1,-187,24,re),tf(-115,-270),tf(-108,-269),tf(-140,-190);for(let[t,i,r,s]of[[-136,-292,-136,-209],[-91,-311,-91,-202],[14,-315,14,-130],[101,-367,101,-158],[-311,-311,-135,-311],[-118,-163,101,-163]])Ie(t,i,r,s,8.4,11,[.11,.34,.62,.77,.88],{strict:!0});for(let t of[-121,-29,26,102])Tn(t,-352,t,-141,30);be(-174,-352,116,-150,202,7,14),be(-307,-309,-134,-190,91,7,13),be(-229,-197,-120,-90,69,6,13),be(-251,-158,-127,-103,39,6,10),be(127,-340,151,-130,31,7,11)}function o3(){Y(74,232,238,7.5),Vt([[205,94],[224,94],[235,83],[237,74]],5.3,1),Vt([[237,74],[267,60],[354,45],[465,42],[510,40],[519,12],[581,12],[602,38],[750,38]],10.5,1),Y(-132,205,750,8,1),Y(38,750,764,8.6,1),Q(750,-157,185,12,2),Y(185,236,750,8,1),Q(272,-132,175,6.8,1),Q(366,-132,185,7,1),Q(456,-132,41,5.4,1),Q(506,-132,40,6,1),Q(596,-132,183,7.5,1),Q(668,-132,182,7.3,1),Y(-41,596,749,6.3,1),Y(107,596,750,6,1),Y(71,506,596,4.6,1),Y(-54,272,364,4.4),Y(5,271,365,4.6),Y(-46,366,506,4),Y(5,367,506,4.1),Q(415,-131,43,4.3),Q(235,73,185,5),Q(310,51,185,4.7),Y(125,235,365,4.7),Y(98,235,309,3.4),Y(151,270,310,3.7),Q(422,44,185,5.1),Q(511,38,186,5.66),Y(109,366,596,6,1),Q(464,44,110,4),Q(551,110,185,4),Y(142,422,511,4.1),Y(162,422,511,3.54),Q(686,38,107,4.2),Q(604,-41,38,4),Y(24,604,664,3.62),Q(634,24,47,4.15),Y(47,610,665,3.62)}function l3(){Q(262,-913,-661,6.5,1),Q(396,-925,-759,8,1),Q(396,-717,-661,8,1),Y(-912,262,743,6.7,1),Y(-948,518,629,4.61),Y(-759,262,580,8,1),Y(-717,262,578,6.9,1),Q(462,-759,-717,5.2,1),Q(279,-759,-717,5.2),Y(-874,518,745,5),Y(-833,518,745,5,1),Y(-794,518,621,4.1),Q(518,-948,-717,5.3,1),Q(629,-943,-800,6,1),Q(745,-939,-807,6),Q(666,-940,-808,5.3),Q(578,-780,-675,5.4),Q(439,-717,-662,5),Y(-685,303,439,4),Q(327,-717,-684,4),Q(505,-715,-666,5),Y(-704,505,580,4),Y(-675,485,621,4.7),Q(620,-677,-609,4),Y(-640,517,589,4.7),Q(588,-640,-609,4)}function c3(){let n=Vi("东区"),e=Vi("东区 · 生活区");n("ling","凌云楼",550,42,81,"教学","东区的红顶高楼。北面是田径场，南边有荷花塘，顺着主路向东可以找到敬文图书馆。",{rank:0,size:171,a:re,angle:1.01,elev:.48,alias:"东区主楼",entry:[550,12]},K_),n("lotus","荷花塘",568,85,2,"风景","凌云楼南面的水塘。往北看，红色塔顶越过树梢。",{rank:2,size:99,angle:-.38,elev:.8,entry:[568,71],alias:"荷塘 莲花池"},()=>{for(let t=-3;t<=3;t++)_(t*2.3,5,0,2.42,2.71,.59,kr,6)}),ra(568,85,58,20,78),dr("lotus",568,85,54,19,.84),n("field","东区田径场",555,-58,4,"运动","看台在西侧，红色环形跑道把足球场围在中间。沿跑道往南是凌云楼。",{short:"东区操场",rank:1,angle:-.51,size:174,elev:.86,alias:"足球场 大操场",entry:[555,12]}),Qe("field",()=>Ch(555,-58,66,125)),dr("field",555,-58,66,125,.9),n("gym","东区体育馆",707,-85,22,"运动","体育馆和游泳馆并排立在东区北面，南边是敬文图书馆。",{rank:2,size:116,angle:.68,entry:[707,-41]},()=>{Ae(46,43,3,"white",{F:5.24,tall:!0,r:3.79,roof:7964558}),_(0,21.68,0,22,1.21,13.63,xn,3,.61);for(let t=-2;t<=2;t++)_(t*5,23.36,0,1.29,3,14.62,qt);_(0,24,14.47,24.23,6.76,1.52,Tt,6),Kn(0,24,23,1.92);for(let t=0;t<6;t++)_(14-t*2,-13+t*5,18.95,15+3*t,8,1.56,11954261,5)}),n("pool","东区游泳馆",646,-85,20,"运动","从上方能看到圆形的馆顶，体育馆在东面。",{short:"游泳馆",rank:3,size:98,elev:.76,entry:[646,-41]},()=>{Ae(33,52,2,"aqua",{band:!0,F:5.37,horizontal:!0,roof:7703204,bare:!0});for(let t=0;t<4;t++)Jn(0,0,12+t*1.29,18-t*1.71,1.4,t%2?9932424:11180687,5,24);for(let t of[0,Fn/3,Fn*2/3])v1(0,0,16*ue(t),16*Ce(t),16.91,.96,.78,Tt,6)}),n("eastlib","敬文图书馆",706,-3,23,"教学","东区图书馆前有一组宽台阶，往西穿过林荫道就是凌云楼。",{rank:1,angle:.61,size:125,alias:"东区图书馆",entry:[706,38]},()=>{Jt(0,0,54,46,4,"white",0,{band:!0,horizontal:!0,wing:13}),_(0,22.11,0,24,2.82,19.44,Tt),_(0,23.31,3.9,15.6,1.52,12.73,xn,3,.53);for(let t of[-9,-5,5,9])_(t,24.12,2.82,1.05,2.95,13.91,qt);Kn(0,25.34,22,3.2,0,7),ae(0,-11,17,16,5,"white",0,{band:!0})}),n("wenhui","文辉楼",634,-1,20,"教学","田径场与敬文图书馆之间的院落。过主路向南是财经教学大楼。",{rank:2,size:105,entry:[634,24]},()=>{Jt(0,1,52,34,4,"rose",ke,{wing:10,r:3.52,u:!0,roof:10705473}),ae(8,13,23,12,4,"white",0,{r:3.23,roof:10705473})}),n("wenc","文成楼",715,73,22,"教学","财经教学大楼以东，浅色楼翼围成小院。",{rank:3,size:105,entry:[715,38],a:ke,angle:2.7},()=>Jt(0,0,47,44,4,"rose",0,{wing:11.67,r:3.14})),n("wensi","文思楼",633,143,20,"教学","东区教学楼以西，靠近东区南面的校园道路。",{rank:3,size:103,angle:.23,entry:[633,107]},()=>{Jt(0,0,48,34,4,"coral",ke,{u:!0,r:3.4,detail:!0}),ae(13,-8,19,13,4,"white",0,{r:3.32,roof:9982784})}),n("finance","财经教学大楼",637,73,23,"教学","位于东区主干道南侧，向西可见凌云楼和荷花塘。",{rank:2,size:114,angle:2.66,alias:"商学院 财经科学馆 财经大楼",short:"财经楼",entry:[635,47]},()=>{Jt(0,0,42,38,4,"rose",ke,{F:4.3,r:3.3,u:!0,roof:12146749}),ae(0,-13,24,14,5,"rose",ke,{F:4.13,r:3.24})}),n("eastgate","东区东门",759,38,8,"校门","东环路一端的东区入口，沿主路向西可以去凌云楼和东吴桥。",{rank:0,angle:1.32,size:116,entry:[759,38],alias:"东环路50号"},()=>Oi(0,0,re,39)),n("eastStudy","东区教学楼",707,144,23,"教学","东南角两排教学楼围着小院，往北可以走到东门和文成楼。",{rank:2,size:118,angle:-.36,entry:[707,107],alias:"东教楼 东区东教楼"},()=>{Jt(0,0,58,39,5,"coral",ke,{u:!0,detail:!0,band:!0,r:3.7}),ae(10,-13,35,13,4,"rose",ke,{r:3.63})}),n("clinic","校医院",312,-90,17,"生活","校医院在东区西北一角，沿路向南是能源与材料创新研究院。",{rank:1,size:105,entry:[310,-54],alias:"苏州大学医院 医疗点 校医务室"},()=>{ae(0,6,45,16,4,"white",0,{band:!0,tall:!0,roof:7901330}),ae(-12,-9,19,17,3,"cream",0,{r:3.2}),ae(14,-9,21,11,2,"ivory",0,{r:2.7}),_(0,14.62,12.1,5.2,.59,1.67,13976116,8),_(0,14.67,10.39,1.69,.61,5.05,13976116,8)}),n("energy","能源与材料创新研究院",313,-24,23,"教学","从东吴桥向东进入东区，主路北面的院落里有几道相接的楼翼。",{rank:1,size:123,short:"能源材料院",entry:[310,5],alias:"能源学院 能源与材料创新研究院"},()=>{Jt(0,0,68,35,4,"rose",ke,{u:!0,r:3.6,pier:!0}),ae(-10,-12,43,13,5,"cream",0,{r:3.9,band:!0}),ae(20,6,17,33,4,"rose",0,{r:3.27})}),e("logistics","后勤处",238,20,17,"生活","东区西侧、东吴桥东端北面的办公楼。",{size:94,entry:[272,20],rank:2,alias:"后勤管理处"},()=>{Ae(39,23,4,"cream",{r:3.23,pier:!0}),ae(-14,8,15,16,4,"rose",0,{r:3.25})}),e("bank","交通银行",345,24,10,"生活","手绘图标注的路口小楼，与教育超市隔路相望。",{size:68,entry:[345,45],alias:"交行 银行"},()=>{Ae(19,12,2,"white",{band:!0,edge:0,r:2.18}),_(0,6.71,4.36,18,.51,1.56,3431580,6);for(let t=0;t<4;t++)_((t-1.5)*2.32,7,4.54,1.43,.21,1.06,Tt,4)}),e("market","教育超市",388,25,10,"生活","东区学生食堂南边的生活配套，西面是交通银行。",{size:71,entry:[388,44],rank:3,alias:"超市 教超"},()=>{Ae(28,14,2,"tile",{band:!0,edge:0,r:2.44,roof:10309171});for(let t=-5;t<=5;t++)_(t*2.27,8,3.8,2.29,3.45,.74,t%2?15558989:Tt,6)}),e("eastBath","东区浴室",389,-117,9,"生活","学生食堂北面的公共浴室。",{size:78,entry:[389,-132],alias:"公共浴室"},()=>Ae(29,12,2,"cream",{r:2.7,band:!0}));for(let[t,i,r,s]of[["e7","第七食堂",-94,"七"],["e5","第五食堂",-65,"五"],["e4","第四食堂",-22,"四"]])e(t,"东区"+i,389,r,12,"生活","东区生活区内的学生餐厅。东面是学生公寓，南面通往教育超市。",{short:i,size:78,rank:s==="四"?1:3,entry:[415,r],alias:"学生食堂 东区食堂 "+s+"食堂 东"+s+"食堂"},()=>Wa(28,15,2,"ivory",s+"食堂"));for(let[t,i,r]of[[436,-106,"3"],[436,-76,"1"],[436,-22,"2"],[479,-27,"研"],[436,22,"1"],[479,22,"2"],[442,63,"3"],[485,63,"9"],[442,90,"20"],[486,90,"19"]]){let s=t===436&&i===22||t===479&&i===22||t===442&&i===63,a=s?"海外"+r:"东"+r;(r==="20"||r==="19")&&(a="东区南院"+(r==="20"?"西楼":"东楼"));let o=r==="1"&&!s?"eDorm":"eHome"+(s?"ov":"")+r;e(o,a+(a.endsWith("楼")?"":"宿舍"),t,i,21,"生活","田径场西边的学生生活区，沿林荫路可到食堂、超市和教学区。",{rank:r==="1"&&!s?2:5,entry:[i>40?464:456,i+(t>460?-4.2:4.2)],short:a,size:84,alias:"东区学生公寓 东区宿舍 学生宿舍 "+(s?"留学生":"")},()=>Vn(t>460?31:27,11,5,s?"cream":"white",{r:3.32,roof:s?11232583:7503745,ac:!0}))}for(let[t,i,r,s]of[[253,86,13,28],[252,110,11,29],[251,147,12,27],[291,81,5,26],[291,108,6,26],[291,139,7,26],[291,166,8,26],[337,71,15,42],[337,105,16,42],[337,138,17,42],[337,166,18,42]])e("eDorm"+r,r===12?"东区河畔公寓":"东"+r+"宿舍",t,i,22,"生活",t<272?"跨过东吴桥后，南侧靠近河岸的宿舍楼。":"东区西南角的学生公寓，北面是主路。",{short:r===12?"河畔公寓":"东"+r,rank:r===15||r===11?3:5,size:85,entry:[t<272?235:310,t>320?i-3.8:i+3.8],alias:"东区学生公寓 东区宿舍"+(r===12?"":" 东区"+r+"号楼")},()=>Vn(s,12,5,t>320?"coral":"cream",{r:3.17,roof:11492158}));for(let t of[611,626])for(let i of[-104,-68])on(t,i,11,26);for(let t of[470,489])for(let i of[-109,-72])on(t,i,14.5,27,!0);for(let t of[445,488,531])on(t,128,26,17);for(let t of[448,485])on(t,153,24,12,!0);on(394,78,36,42),vt(395,139,40,41,"#b5cb6e",0,3),vt(574,141,32,50,"#dbc37d",0,4),Di(324,23,15),Di(407,-14,15,re),Di(486,117,24);for(let t of[211,266,359,408,462,501,589,676,740])Ie(t,-124,t,169,9.3,10,[.21,.38,.86,.56],{strict:!0});for(let t of[-142,-123,53,176])Ie(242,t,743,t,10.1,10,[.31,.48,.65,.81],{strict:!0});Ie(761,-150,762,165,9,12,[.31,.38,.71]),Tn(222,64,342,53,22),Tn(373,51,509,50,24),Tn(607,47,740,47,20),Tn(192,-617,192,143,34),be(216,-133,361,166,134,6,12),be(367,-132,498,174,122,6,11),be(512,-131,742,173,185,6,13),be(227,-148,713,-136,42,7,11),be(187,-550,211,-168,81,7,12),be(221,-102,263,-36,25,8,14)}function h3(){let n=Vi("北区");n("nGym","北区体育馆",354,-940,17,"运动","北区田径场尽头的体育馆，场馆正门面向跑道。",{size:119,rank:2,entry:[354,-912]},()=>{Ae(61,29,2,"white",{F:6.3,horizontal:!0,band:!0,r:4.45,roof:11489846});for(let t of ee)ae(t*35,1,12,22,2,"rose",0,{F:4.7,r:2.67});_(0,15.32,0,23,2.25,10.5,xn,3,.62);for(let t=-2;t<=2;t++)_(t*5,16.94,0,1.13,2.91,11.14,qt);_(0,17,10.92,24,5.3,.82,Kt,6),Kn(0,17,21,1.26)}),n("nfield","北区田径场",346,-836,5,"运动","北区西侧的运动场，北面是体育馆，隔着东侧林荫路能看到工科楼。",{rank:1,short:"北区操场",size:182,elev:.87,alias:"北区足球场 操场",entry:[346,-759]}),Qe("nfield",()=>Ch(347,-836,77,128,0,0)),dr("nfield",347,-836,77,128,.72);for(let t of[-898,-873])ae(282,t,25,12,3,"coral",.03,{band:!0,r:2.62});ae(275,-810,78,14,3,"rose",re,{band:!0,r:3.18});for(let t of[-851,-828,-801,-777])ds(292,t,10,12,0,"tile",9782579,2);n("gong","工科楼",456,-835,27,"教学","工科楼在田径场东面。三排楼身通过两道连廊相接，南端是伸向路口的门厅。",{rank:0,size:174,angle:.49,elev:.69,entry:[456,-759],alias:"工科楼A座 工科楼B座"},()=>{Jt(0,-20,83,67,5,"cream",0,{wing:16,band:!0,horizontal:!0,r:3.2,roof:11557953});for(let t of[25,48])ae(0,t,80,15,5,"ivory",0,{band:!0,r:3.51,edge:1,roof:12082497});for(let t of[-31,31])ae(t,30,10,32,3,"rose",0,{band:!0});_(0,57,0,22,4.63,15.2,14855538),Ne(0,60,0,()=>gs(10,7))});for(let[t,[i,r,s,a,o]]of[["nElectrical","电子电工实验室",-931,"coral","电工电子实验室 电子电工实验楼"],["nMachine","机械物理实验室",-891,"rose","机械物理实验楼"],["textile","丝绸实验楼",-852,"coral","纺织楼 丝绸实验室"]].entries())n(i,r,572,s,21,"教学","北区东侧的实验楼群。从北向南依次是电子电工实验室、机械物理实验室和丝绸实验楼。",{rank:t===2?1:2,size:116,entry:[572,[-912,-874,-833][t]],alias:o},()=>{Ae(72,18,4,a,{r:3.21,roof:10242358,pier:!0,edge:1,band:t===2});for(let l of ee)ae(l*32,l*(t+1),14,20,5,"rose",0,{F:3.5,r:2.63,roof:11621432});t===1&&ae(1,7,24,11,3,"cream",0,{r:3.18})});n("nFood","北区第六食堂",559,-815,14,"生活","北区的学生食堂，往北是丝绸实验楼，往西是工科楼。",{rank:1,size:92,entry:[559,-794],short:"第六食堂",alias:"六食堂 北区食堂 学生食堂"},()=>Wa(42,19,2,"cream","六食堂")),n("nBath","北区浴室",538,-776,10,"生活","在食堂南面，沿路往南就到北区图书馆。",{rank:3,size:77,entry:[538,-759],alias:"公共浴室",a:-re,angle:-1.16},()=>Ae(22,14,2,"cream",{horizontal:!0,r:2.74,roof:9783350})),ds(561,-777,18,14,0,"coral",11556920),ds(603,-816,18,12,0,"cream",10111284);let e=[[708,-927,55],[708,-895,55],[708,-857,55],[708,-811,55],[648,-892,20],[648,-852,20],[648,-816,20]];for(let[t,[i,r,s]]of e.entries()){let a=["北区学生宿舍","北区东北公寓","北区东院北楼","北区东院南楼","北区西排北楼","北区西排中楼","北区西排南楼"][t];n(t?"nDorm"+t:"northDorm",a,i,r,22,"生活","北区东北角的学生宿舍群，西面是实验楼与食堂。",{rank:t===1?2:5,size:t===0?140:95,short:t?a.replace("北区",""):"北区宿舍",entry:[i===648?629:666,r],alias:"北区学生宿舍 学生公寓"},()=>{Vn(s,s>25?13:11,5,t%2?"cream":"white",{roof:10966335,r:2.52}),t===2&&ae(-20,10,13,17,5,"coral",0,{r:2.6}),t===3&&ae(-20,-10,13,17,5,"coral",0,{r:2.6})})}Di(698,-907,26),Di(641,-837,14),n("zhix","知行楼",369,-738,24,"教学","长长的楼身沿东西展开，北侧正对田径场和工科楼。",{rank:0,size:168,entry:[369,-717],alias:"艺术楼 艺术学院"},()=>{Ae(128,18,5,"coral",{r:4.1,pier:!0,band:!0,F:3.83});for(let t of[-53,27,56])ae(t,0,14,23,5,"rose",0,{r:3.91,roof:11489852,pier:!0});Ne(0,9,0,()=>gs(10,6))}),n("nlib","北区图书馆",545,-738,21,"教学","临近北区水道。横向主楼的南面伸出一段短翼，俯看呈丁字形。",{rank:1,size:101,entry:[545,-717],alias:"北校区图书馆"},()=>{ae(0,-3,47,17,4,"aqua",0,{F:4.2,band:!0,horizontal:!0}),ae(0,7,13,17,4,"white",0,{F:4.2,band:!0})}),n("ngate","北区南门",396,-669,7,"校门","干将东路一侧的校门，进门向北是知行楼，西侧是丝韵楼。",{rank:0,size:107,entry:[396,-669],alias:"干将东路178号 北门"},()=>Oi(0,0,0,33)),n("silk","丝韵楼",344,-674.5,16,"教学","在北区南门以西，穿过小花园能到知行楼。",{size:91,rank:2,entry:[344,-685],alias:"丝韵楼 丝韵"},()=>Ae(40,12,3,"rose",{r:2.8,band:!0,roof:9979191})),ae(297,-676,19,10,3,"white",0,{r:2.8}),ae(285,-683,9,20,3,"white",0,{r:2.75}),n("north16","北校区16号楼",544,-690,18,"教学","图书馆南面的小楼，在河道的东边。",{rank:3,short:"北区16号楼",size:84,entry:[544,-675],alias:"北区16号楼 北16 十六号楼"},()=>Ae(43,13,4,"coral",{r:3.51,pier:!0})),n("xiasi","遐思楼",565,-657,18,"教学","北区东南角的横向长楼，东端与逸扬楼相接。",{rank:2,entry:[565,-675],size:112},()=>{Ae(66,15,4,"rose",{r:3.5,edge:1,pier:!0,roof:11553592}),ae(-9,0,32,20,4,"brown",0,{r:3.6})}),n("yiyang","逸扬楼",604,-633,19,"教学","南北走向的教学楼，西边是学术报告厅。",{rank:3,entry:[620,-633],size:86,a:re,angle:.87},()=>Ae(33,14,4,"coral",{r:3.33,edge:1})),n("nHall","北区学术报告厅",570,-625,16,"教学","在遐思楼和逸扬楼转角内侧。方形的主体前面有两座圆形小厅。",{short:"学术报告厅",rank:2,size:85,entry:[570,-609],alias:"北校区学术报告厅"},()=>{Ae(21,16,2,"brown",{r:4.9,roof:12014133,F:5.14});for(let t of ee)Jn(10*t,6,0,5.67,7.2,14655088,0,10),Jn(t*10,6,7.14,6.3,1.85,12078643,5,10)});for(let t of[352,371])for(let i of[-709,-693])vs(t,i,12,7,16),b1(t,i,4);for(let[t,i,r,s]of[[307,-908,307,-771],[386,-906,386,-762],[404,-904,505,-904],[407,-778,504,-778],[275,-767,574,-767],[265,-710,471,-710],[474,-754,474,-658],[500,-757,500,-662],[637,-938,636,-802],[756,-931,756,-813]])Ie(t,i,r,s,8.7,11,[.08,.23,.51,.64,.8],{strict:!0});be(255,-908,390,-776,74,7,13),be(399,-902,615,-760,146,6,11),be(266,-758,574,-672,152,6,11),be(646,-932,758,-807,72,6,12),be(301,-963,424,-925,41,7,13),be(535,-953,640,-943,25,6,11),Ie(139,-675,394,-675,9.2,10,[.22,.52,.66,.83],{strict:!0}),Tn(251,-670,476,-670,32),Tn(269,-752,552,-752,28),Tn(510,-913,510,-737,27),Tn(-110,-684,190,-684,34)}function u3(){_n(0,0,73,72),Jn(0,0,0,43,1.6,15325113,6,30),Jn(0,0,1.6,38,1.55,16772044,6,30);for(let n=0;n<10;n++){let e=[23,25,26,27,28,28.5,29,29,28.5,28][n],t=3+n*4.04;Li(0,0,t,e-3,7,3.75,n%2?3306375:3439754,3,32),Li(0,0,t+3.68,e-3,7.5,.42,2578279,6,32)}for(let n of ee)for(let e=0;e<5;e++){let t=n*(.52+e*.523);for(let i=0;i<9;i++){let r=i*4.47+3.22,s=[25,28.5,31,33,34,34.8,35.2,35,34.55][i],a=s*.46;Ne(ue(t)*s,Ce(t)*s,t,()=>{_(0,-.23,r,a,4.42,4.23,i%3?15196877:16774624,6),_(0,1.98,r+.45,a-.69,.35,2.63,Bt([9219766,9352902,9679803]),3,Ye()),_(0,2.25,r+1.63,a,.29,.41,14017501);for(let o of[-2,-1,0,1,2])_(o*a*.173,2.35,r,.43,.57,4.4,16774882,6);for(let o of ee)_(o*a*.493,1.91,r,.75,1.51,4.83,16709854,6);i===8&&_(0,-3.61,r+4.13,a,12.49,.95,15855590,5)})}}Li(0,0,42.9,21.56,10.9,.89,11847620,5,32),Li(0,0,43.7,19,1.74,1.66,Tt,6);for(let n=0;n<8;n++)Li(0,0,36.3+n*.85,4.6+n*1.77,2.13,1.53,n%2?13941917:14865593,5,32);Jn(0,0,34,9.21,2.84,8757927,5);for(let n of ee)Ne(0,n*29,n<0?ke:0,()=>gs(13,6,Tt,xn)),Kn(0,n*38,19,3,n>0?0:ke,8)}function f3(){for(let[n,e,t,i]of[[0,0,29,27],[-41,-9,16,14]]){_n(n,e,t*1.95,t*1.91);for(let r=0;r<3;r++){let s=i/3,a=r*s,o=t-r*.92;if(Li(n,e,a,o*.68,o*.54,s,r===2?5069413:2706778,3,22),Li(n,e,a+s-.7,o*.88,o*.28,r===2?1.05:2.21,16644586,6,24),r===2)Jn(n,e,a+s+.34,o*.875,.83,6845829,5,19),Li(n,e,a+s+.92,o*.51,3,2.47,4938089,6,22);else for(let l=0;l<24;l++){let c=l/24*Fn;_(n+ue(c)*o*.956,e+Ce(c)*o*.956,a+.69,1,.67,s-1.55,xn,3,Ye(),c)}}}_(-27,0,4.1,25.4,11.73,1.46,qt,5)}function qp(n,e,t=yi,i=40){Ne(n,e,0,()=>{_(0,0,0,13,10,i,t),_n(0,0,13,10);for(let r=0;r<6;r++)_(0,0,(i-10)*r/6,13.54,10.36,.47,$t(t,1.51));Vr(13,10,r=>{Cf(0,.21,i-6.09,3.24,9133881,16767605)}),_(0,0,i,13.88,11,.93,3426642);for(let r of ee)for(let s of ee)_(r*5.68,s*4.42,i,1.03,1.38,4.32,t);_(0,0,i+4,14.1,11.51,.91,t,5),_(0,0,i+4.91,11,9,.5,11849426,5)})}function d3(){_n(0,0,64,92),_(0,0,0,66,92,4.2,10438447),_(0,0,4.19,69,94,1.25,qt,6),_(0,0,5.21,57,79,6.8,3231322,3,.21);for(let n of ee){for(let e=-3;e<=3;e++)_(e*8,41*n,5.22,1.06,2,8.11,12827559);Kn(0,47*n,25,5.46,n<0?ke:0,11)}for(let n=-13;n<=13;n++){let e=n*2.4,t=ye(0,at(n)-7),i=89.3-2*t*t*.456;_(e,0,11.42+t*.45,2.43,i,15.91-t*.45,n%2?14015704:15397360,6),_(e,0,27.31,2.43,i-4.52,.96,11254980,5);for(let r of ee)_(e,i/2*r,13.7+t*.28,2.14,.67,6.23,9281701,3,Ye()),_(e,i/2*r,20.3+t*.28,1.64,.64,4,t%2?12241876:15855337,6)}for(let n of ee)for(let e=-12;e<=12;e++)_(n*32.48,e*2.84,14,1.16,2.23,11.16,e%2===0?12766673:16054005,6),_(n*33.01,e*2.84,14.73,.72,1.54,5.49,8166052,3,Ye())}function p3(){Eh(1,{cx:0,cz:0,radius:560,texSize:820,area:"一期",scale:1.54}),Th([[-399,-318],[-17,-334],[338,-334],[374,-276],[382,-73],[392,10],[394,261],[323,292],[162,300],[-141,337],[-324,358],[-353,328],[-386,118]]);let n=i=>42-.179*i,e=(i,r,s=0,a=8,o=1)=>Vt([[i,n(i)+s],[r,n(r)+s]],a,o),t=(i,r,s,a=11)=>Ie(i,n(i)+s,r,n(r)+s,9.8,a,[.16,.39,.53,.71,.89],{strict:!0});gi([[160,-222],[162,-172],[165,-114],[166,-55]],15,!0),ia(168,-141,44,139,19),ia(-242,-107,55,73,26),Pt(0,-271,136,65),Pt(0,-200,103,88),Pt(0,-18,139,71),Pt(195,92,86,121),Pt(-162,164,77,65),Pt(0,-319,94,30),vt(0,-107,90,99,"#90bd52");for(let i=0;i<8;i++)vt(0,-148+12*i,88,6,"#a4ca62");e(-375,378,0,17,2),e(-348,-65,-20,6,0),e(41,206,-21,6.42),e(-323,-5,20,7.5),e(119,360,20,7.5),Y(-307,-365,343,10.7,1),Q(-363,-307,n(-363),9.4,1),Q(348,-307,n(348),9.2,1);for(let i of[-293,-212,-159,-60,60,204,280])Q(i,-307,n(i),i===60||i===-60?9:6.41,1);Vt([[139,-307],[139,-183],[133,-178],[133,-130],[139,-124],[139,n(139)]],5.8,1),Y(-154,348,368,5.1),Q(0,-329,-245,9),Y(-245,-362,204,7.6,1),Y(-154,-363,157,8.39,1),Y(-227,139,204,5),Y(-182,204,348,6.32),Y(-127,203,348,7.16,1),Y(-77,204,348,4.3),Y(-54,-364,-61,5.44),Y(-73,60,139,5.87),Y(-40,83,139,4),Q(-247,-54,72,4.5),Q(-44,-150,-54,4.42),Q(44,-150,-54,4.42),Y(-112,-60,60,3.8),Y(-55,-60,61,5.1);for(let i of[-323,-218,-117,-5,119,238,310,362])Q(i,n(i),i===-218?252:i<-115?308:i<119?280:252,i===-117||i===119?9.4:6.8,1);Vt([[-323,308],[-117,308],[-5,282],[119,261],[362,252]],7.9,1),Vt([[-323,226],[-117,220],[-5,209],[119,198],[237,186],[361,180]],7.2,1),Y(145,-323,-218,4),Y(155,-117,119,5.67),Y(149,119,365,6),Y(81,238,364,6.2),Vt([[-5,81],[119,61]],4.3),Y(252,-323,-117,4.35),Q(199,182,251,4.52),Y(222,238,362,4.3),Ah();for(let i of[-215,-60,60,205,310])Ga(i,n(i),15,.174,10);Ga(0,-307,9),m3(),g3(),t(-352,343,-10),t(-326,359,10),Ie(-360,-316,346,-316,9,12,[.21,.24,.35,.65,.72,.85]),Ie(-371,-298,-371,78,9,13,[.15,.25,.44,.72,.98]),Ie(359,-286,359,-21,9.6,13),Tn(-352,114,362,-15,33),Tn(-353,-299,333,-299,42)}function m3(){let n=(t,i,r,s,a,o,l,c={})=>ua(t,i,r,s,a,o,l,{zone:"独墅湖 · 一期",...c});n("bing","炳麟图书馆",0,-200,46,"教学","十片浅色外壳沿圆形书库展开。转到上方，从环形屋面向下可以看见层层收拢的天井。",{rank:0,size:158,elev:.47,angle:.36,alias:"水晶莲花 炳麟馆 莲花图书馆 炳麟图书馆503",entry:[0,-245]}),Mn("bing",0,-200,0,u3),n("dGate","一期北门",0,-315,7,"校门","仁爱路一侧是一期主入口。往南沿中轴走，便能望见炳麟图书馆。",{rank:0,angle:2.94,size:155,alias:"仁爱路199号 北大门",entry:[0,-320]}),Qe("dGate",()=>Oi(0,-325,ke,74)),n("dArch","东吴门",139,-154,20,"校门","医学部与公教楼之间的三拱门。朝东穿过门洞，就到水公园西岸。",{rank:2,angle:-1.45,elev:.28,size:48,entry:[139,-154]}),Mn("dArch",139,-154,re,()=>Rf(4)),n("enling","恩玲艺术中心",1,-12,34,"生活","黑白相间的圆形建筑坐落在中轴线南端，一大一小两个圆厅隔草坪与图书馆相望。",{short:"恩玲艺术中心",rank:0,angle:-.58,elev:.57,size:155,alias:"恩玲学生活动中心 大剧场 恩玲艺术馆504",entry:[0,-55]}),Mn("enling",4,-14,0,f3),n("dGreen","中心草坪",0,-105,3,"风景","两行树把草坪夹在中间。往北看是炳麟图书馆，另一头是恩玲艺术中心。",{rank:4,angle:-.12,size:178,entry:[0,-112]}),dr("dGreen",0,-105,76,90,.61);let e=Vi("独墅湖 · 一期");for(let[t,i,r]of[[0,404,-290],[1,403,-260],[2,402,-213],[3,401,-181]]){let s=i===402?"med":"med"+i;e(s,"医学楼"+i,97,r,25,"教学","炳麟图书馆东侧，医学部的楼翼沿着南北方向依次排开。",{entry:[60,r],size:112,rank:i===402?1:4,short:i===402?"医学部":"医学楼"+i,alias:"医学部 苏州医学院 医学楼群 "+i+"号楼",...i===402?{}:{}},()=>{Ae(61,14,5,"white",{band:!0,edge:1,pier:!0}),t%2===0&&ae(8,11,16,9,4,"aqua",re,{edge:1}),i===402&&ae(19,-6,17,21,8,"white",0,{horizontal:!0,band:!0})})}e("medicine501","医学部501",47,-201,17,"教学","炳麟图书馆东侧的附属翼楼，隔路是医学楼群。",{size:93,entry:[60,-201],alias:"医学部 501号楼"},()=>Ae(14,27,4,"white",{horizontal:!0,pier:!0,door:2})),e("lecture502","学术报告厅502",-47,-201,17,"教学","炳麟图书馆西侧的低层报告厅，面向生化楼。",{size:94,entry:[-60,-201],alias:"学术报告厅 502号楼"},()=>Ae(14,27,3,"white",{F:4.4,horizontal:!0,pier:!0,door:4}));for(let[t,i]of[[303,-136],[302,-111],[301,-89]])e(t===302?"public":"public"+t,"公教楼"+t,99,i,24,"教学","公共教学楼在中心草坪和水公园之间，南边是钟塔。",{rank:t===302?1:3,angle:-.72,size:117,alias:"公共教学楼 "+t+"号楼 "+t+"公教楼",entry:[60,i],...t===302?{}:{}},()=>{Ae(55,13,5,"white",{band:!0,pier:!0}),t!==301&&ae(20,8,t===303?14:10,7,4,"aqua",re,{band:!0})});e("public304","公教楼304",116,-54,21,"教学","公教区南侧的小楼，与钟塔隔路相望。",{size:83,rank:4,entry:[139,-54],alias:"公共教学楼304"},()=>Ae(30,14,5,"aqua",{band:!0,edge:1})),n("dClock","钟塔",80,-62,48,"风景","立在公共教学区一角，深灰塔身上的金色钟面朝向草坪。",{rank:3,angle:-1.02,size:99,entry:[60,-60]}),Qe("dClock",()=>qp(80,-58,5857653,39)),n("water","水公园",168,-133,4,"风景","一期教学区和生活区之间的狭长水面。树木沿岸排列，水里可以看到荷叶。",{rank:3,angle:.35,size:171,entry:[204,-127]}),dr("water",168,-140,44,131,1.21),ra(167,-111,32,70),ra(170,-181,31,35,22),e("dFood","一期二三食堂",242,-153,21,"生活","一期生活区中间的学生餐厅，东面与一食堂隔路相对。",{rank:2,size:119,angle:.411,entry:[242,-127],alias:"一期食堂 二食堂 三食堂 205 学生食堂"},()=>{Wa(46,29,4,"white",""),qp(-27,4,11952702,23)}),e("dOne","一期一食堂",315,-154,18,"生活","从东门进来，第一排餐厅就在南北两片宿舍之间。",{rank:2,size:102,entry:[315,-127],alias:"一期食堂 105 学生食堂"},()=>Wa(47,28,3,"buff","")),e("dEast1","一期东门",361,-154,7,"校门","生活区东侧的入口，正对着学生食堂。",{rank:2,entry:[361,-154],size:107,angle:1.28},()=>Oi(0,0,re,28));for(let[t,i]of[243,315].entries())for(let[r,s]of[-290,-264,-234,-203,-113,-93,-61,-39].entries()){let a=(t?100:200)+[9,8,7,6,4,3,2,1][r];e(a===207?"dDorm":"dHome"+a,"独"+a+"宿舍",i,s,22,"生活",r<4?"食堂以北的学生宿舍区。穿过中间的林荫道，可以走到水公园。":"食堂以南的学生公寓，南面是文景路。",{rank:a===207||a===102?2:5,size:98,short:a===207?"一期北宿舍":a===102?"一期南宿舍":"独"+a,entry:[280,s+(t?3:-3)],alias:"一期学生宿舍 学生公寓 独墅湖"+a+"幢 "+a+"号楼"},()=>Vn(45,12,5,t?"white":"cream",{r:2.54,roof:7895413,ac:!0}))}for(let t of[159,183])for(let i of[-289,-260])on(t,i,18,23,i===-260);for(let[t,i]of[-289,-263,-218,-179].entries()){let r=910-t;e(t===2?"material":"material"+r,"材料大楼"+r,-327,i,23,"教学","材料大楼的四道楼翼在一期西北角展开，东面是蚕学和动物实验室。",{size:97,rank:t===2?1:4,entry:[-293,i-3.7],short:t===2?"材料大楼":"材料楼"+r,alias:"材料与化学化工学部 材料楼 "+r+"号楼"},()=>{Ae(42,13,5,"buff",{horizontal:!0,edge:1}),(t===0||t===2)&&ae(-22,t===0?5:12,t===0?24:36,9,5,"rose",re,{tall:!0})})}e("silkworm","蚕学实验室",-239,-223,16,"教学","材料大楼东边的实验楼，和北侧的几座小楼沿着林荫路排开。",{rank:1,size:105,entry:[-212,-223],short:"蚕学实验室",alias:"902 蚕学实验室902 蚕学楼"},()=>{ae(0,0,32,12,3,"tile",.37,{r:2.9}),ae(-16,9,13,9,2,"rose",-.2,{r:2.25})});for(let[t,[i,r]]of[[-266,-260],[-231,-260],[-231,-289],[-266,-289]].entries()){let s=903+t;e("dAnimal"+s,"动物实验室"+s,i,r,17,"教学","一期西北部，材料大楼和生化楼之间的小型实验楼。",{rank:5,entry:[i<-246?-293:-212,r+5.1],size:79,alias:"实验楼 "+s+"号楼"},()=>Ae(25,13,4,"white",{edge:1,r:2.6}))}e("d911","院士实验楼911",-265,-191,19,"教学","西面是材料大楼，北面是蚕学实验室。",{size:86,entry:[-293,-191],alias:"院士楼"},()=>Ae(31,17,4,"rose",{band:!0})),e("d912","材化部912",-183,-190,23,"教学","材料与化学化工学部的实验楼，东侧紧邻生化楼。",{size:90,entry:[-159,-190],alias:"材料与化学化工学部"},()=>Ae(26,39,5,"aqua",{band:!0,door:2})),e("d901","901号楼",-234,-175,10,"教学","蚕学实验室南侧的小楼。",{size:69,entry:[-212,-175],alias:"化学品仓库"},()=>Ae(23,10,2,"buff",{r:2.7}));for(let[t,[i,r,s,a]]of[[703,-113,-290,65],[706,-113,-264,65],[702,-113,-226,65],[705,-113,-201,65],[701,-113,-174,65],[704,-181,-226,25]].entries())e(i===702?"bio":"bio"+i,"生化楼"+i,r,s,22,"教学","生化楼群沿校园中轴线西侧展开，东面是炳麟图书馆。",{size:105,rank:i===702?2:5,entry:[-159,s+(t===5?-4:0)],short:i===702?"生化楼":"生化楼"+i,alias:"生物 化学 生化楼 "+i+"号楼"},()=>{Ae(a,13,5,"white",{edge:2,band:!0,horizontal:!0}),(t===0||t===2||t===3)&&ae(26,8,16,10,5,"buff",-re,{pier:!0})});n("art","艺术学院",-106,3,25,"教学","沿文景路一侧，错落的教学楼和小院组成了艺术学院。",{rank:2,size:132,angle:.71,entry:[-61,0]}),Qe("art",()=>{Jt(-110,0,56,58,4,"white",.21,{wing:12}),ae(-84,6,40,12,6,"aqua",-.78,{band:!0,edge:1})}),n("publicAff","政治与公共管理学院",-111,-100,24,"教学","位于艺术学院以北，隔着中轴草坪可以看到公教楼群。",{rank:4,short:"公共管理学院",size:132,entry:[-110,-54]}),Qe("publicAff",()=>Jt(-109,-104,69,62,5,"ivory",0,{wing:16,u:!0,horizontal:!0,edge:1})),n("piano","琴房",-182,23,9,"生活","小小的白色琴房散落在绿地上，顺着弯曲的小径排开。",{rank:3,size:110,angle:-.35,alias:"音乐 小白屋",entry:[-159,19]}),Qe("piano",()=>{for(let t=0;t<5;t++)for(let i of ee){let r=i*.81+t*.41;ds(-185+ue(r)*12,1+t*10.2,7.4,6.2,r*.46,"tile",yi,1)}}),n("dSouth","一期南门",60,30,6,"校门","文景路旁的入口，对面是独墅湖二期。",{rank:3,size:125,entry:[60,31]}),Qe("dSouth",()=>Oi(60,21,.177,27));for(let t of ee){Ie(t*39,-148,t*39,-62,7.46,13,[.82,.91,.942,.966]),Ie(t*50,-292,t*50,-251,7.5,12,[.62,.4,.86]),Ie(t*51,-151,t*51,-57,8.81,12,[.21,.41,.53,.72]);for(let i of[-148,-123,-99,-75])qo(t*41,i,-t*re),Br(t*45,i);vs(t*26,-284,20,3.2,22),vs(t*26,-260,20,3,22);for(let i of[-310,-293,-276,-259,-241,-224,-207,-190,-173])Br(t*54,i)}e("experts","专家楼",-329,35,18,"生活","位于一期西南角，隔着草地与琴房相望。东侧是教工宿舍。",{size:116,entry:[-363,35],rank:2,angle:-1.04,alias:"专家楼802 专家公寓"},()=>{ae(0,0,61,12,4,"cream",re,{r:3.4,roof:9848884});for(let t of[-21,0,21])ae(13,t,21,9,3,"tile",0,{r:2.59,roof:9662555})});for(let[t,i]of[45,14,-16].entries())e("dTeacher"+t,"教工宿舍"+[801,803,804][t],-268,i,16,"生活","西南角的教职工宿舍，西边是专家楼。",{size:80,rank:5,entry:[-247,i],alias:"教职工公寓 教师宿舍"},()=>Vn(29,11,4,"ivory",{r:2.87}));for(let t of[-343,-321])on(t,-86,17,31,!0);e("music","音乐学院",-187,-77,21,"教学","琴房北面的艺术教学楼，东面是艺术学院。",{size:97,entry:[-159,-77],alias:"音乐学院505 音乐楼"},()=>Ae(32,20,4,"tile",{tall:!0,edge:1})),Ie(199,-213,198,-59,10,12,[.12,.24,.56,.66]),Ie(147,-207,147,-72,10,13,[.14,.28,.77]),be(-349,-291,-67,-60,203,8,15),be(-356,-130,-227,60,168,8,15),be(-198,-126,-163,-18,42,8,16),be(70,-297,339,-47,238,6,13),be(-64,-299,57,-250,36,6,9)}function g3(){let n=(t,i,r,s,a,o,l,c={})=>ua(t,i,r,s,a,o,l,{zone:"独墅湖 · 二期",...c});n("dGate2","二期北门",-117,96,7,"校门","隔着文景路与一期相望。由此向南进入二期的教学区。",{rank:2,angle:ke+.12,size:123,entry:[-117,96]}),Qe("dGate2",()=>Oi(-117,96,ke+.177,33));let e=Vi("独墅湖 · 二期");for(let[t,[i,r,s]]of[[-261,210,65],[-261,193,63],[-261,176,61],[-261,159,59]].entries()){let a=1001+t;e(t===1?"liberal":"liberal"+a,"文综楼"+a,i,r,22,"教学","二期西边的文科综合楼群，楼身由短廊连接。南面隔路是手绘图标出的店楼。",{rank:t===1?1:4,angle:-.71,size:112,entry:[-218,r],short:t===1?"文综楼":"文综"+a,alias:"文科综合楼 "+a+"号楼"},()=>{Ae(s,10.7,5,"rose",{band:!0,edge:1}),t>0&&ae(-s/2+2,6.2,8.7,10,4,"red",0,{edge:1})})}e("literature","文学院",-165,151,21,"教学","二期北门西侧，背向文景路的红砖院落。",{rank:2,size:113,entry:[-117,145],alias:"文科综合楼1005 文综楼1005"},()=>Jt(0,0,54,43,4,"red",.13,{wing:11,edge:1,r:3.41,roof:7950924})),e("media","传媒学院",-264,124,23,"教学","在文综楼北面，沿路向东可以到文学院。",{rank:2,size:104,entry:[-255,145],alias:"传媒楼 新闻传播"},()=>ae(0,0,57,16,5,"cream",.12,{edge:1,tall:!0}));for(let[t,i]of[-190,-150].entries())e("yunxuan"+t,"云轩楼E0"+(t+1),i,196,19,"教学","二期文科教学区的小楼，沿路向东是药学院。",{rank:4,entry:[i,221],size:83},()=>Ae(30,17,4,"rose",{r:3.65,edge:1}));n("pharm","药学院",-65,111,21,"教学","在二期北面，邻近文景路，院内围出一片绿色的草地。",{rank:2,size:133,angle:-.34,entry:[-65,155]}),Qe("pharm",()=>Jt(-63,114,75,46,4,"red",0,{u:!0,wing:13,r:4,roof:7623760,edge:1,tall:!0})),e("goldBiz","金螳螂商学院",58,55,21,"教学","手绘图中商学院位于文景路南侧，向南是建筑与环境学院。",{rank:1,size:117,entry:[58,72],a:.166,alias:"金螳螂商学院 商学院"},()=>{ae(0,0,65,13,4,"cream",0,{r:3.12,band:!0});for(let t of ee)ae(t*26,4,12,15,4,"cream",0,{r:2.7})}),e("goldschool","金螳螂建筑与城市环境学院",59,105,22,"教学","二期的建筑教学楼群，文体中心在东面。",{rank:2,short:"金螳螂建筑学院",size:137,angle:-.74,entry:[119,114],alias:"建筑学院 金螳螂建筑与环境学院 C02 建筑学院教学楼"},()=>{Jt(0,0,69,42,4,"white",.042,{wing:11,u:!0,edge:1,tall:!0}),ae(-4,-18,47,11,4,"brown",.05,{edge:1})}),e("goldOne","建筑学院教学楼C01",62,174,21,"教学","建筑学院南段，沿着绿地北边的道路展开。",{rank:4,short:"建筑楼C01",entry:[62,155],size:104},()=>Ae(67,14,5,"rose",{horizontal:!0,pier:!0})),n("arena","文体中心",184,91,32,"运动","浅色的圆角长方形外壳架在红色基座上，面前是一段宽广的室外台阶。",{rank:0,size:174,angle:.641,elev:.586,alias:"二期体育馆 体育中心",entry:[183,149]}),Mn("arena",184,91,0,d3),n("sports","公共体育馆",271,48,17,"运动","二期体育区在学生宿舍附近，室内球馆和室外网球场相邻。",{rank:3,size:117,angle:.57,entry:[271,81]}),Qe("sports",()=>ae(272,48,48,41,3,"red",0,{F:5.5,edge:1,band:!0,tall:!0,roof:8689314}));for(let t of[252,271,292])for(let i of[99,131])on(t,i,16,28,i===131);n("dCanteen","五六食堂",333,110,22,"生活","在二期东侧的学生生活区里，球场和宿舍楼之间。",{rank:3,size:106,entry:[310,108],alias:"二期食堂 五食堂 六食堂 第五食堂 第六食堂 A05"}),Qe("dCanteen",()=>ae(336,110,31,36,4,"rose",0,{edge:1,band:!0})),n("seven","七八食堂",176,168,16,"生活","在文体中心的南面，向南走就能进入学生公寓区。",{rank:3,size:115,entry:[176,149],alias:"七食堂 八食堂 第七食堂 第八食堂 B07"}),Qe("seven",()=>{ae(174,168,66,24,3,"white",.05,{r:3.96,roof:12671564,band:!0})});for(let[t,[i,r,s,a]]of[[333,19,"A07",37],[333,44,"A06",37],[333,161,"A04",36],[333,193,"A03",36],[333,208,"A02",36],[333,235,"A01",36],[268,161,"B04",45],[268,196,"B03",45],[268,211,"B02",45],[268,235,"B01",45],[159,207,"B06",58],[159,233,"B05",58]].entries()){let o=s==="B02"?"southDorm":"dHome"+s;e(o,"独"+s+"宿舍",i,r,23,"生活",s[0]==="A"?"生活区东侧的公寓，靠近五六食堂。":"二期南面的学生宿舍，步行可到七八食堂。",{rank:s==="B02"||s==="A06"?2:5,size:98,short:"独"+s,entry:[i===333?310:i===268?238:199,r],alias:"二期学生宿舍 学生公寓 "+s+"号楼",...o==="southDorm"?{}:{}},()=>Vn(a,11.4,5,"white",{r:2.6,rail:8886167,ac:!0,roof:9664354}))}n("dEast","二期东门",363,149,6,"校门","从生活区东侧进入二期，向西经过球场、文体中心。",{rank:3,size:116,angle:1.23,entry:[362,149]}),Qe("dEast",()=>Oi(365,149,re,28)),e("storeHall","店楼",-229,276,28,"生活","手绘图西南角的楼群。沿着校园南侧道路，可以看到三座高楼和圆形附楼。",{size:179,rank:2,entry:[-229,252],alias:"西南楼群 南侧建筑群"},()=>{ae(-63,-1,29,37,7,"white",.04,{edge:1,horizontal:!0,band:!0}),ae(8,5,58,23,7,"white",.06,{edge:1,horizontal:!0,band:!0}),ae(68,-2,28,34,7,"white",0,{edge:1,horizontal:!0,band:!0});for(let t=0;t<3;t++)Jn(-36,9,t*3.7,10,3.52,xn,3,16),Jn(-36,9,t*3.7+3.34,11,.56,qt,5,18);_n(-36,9,21,21)}),vt(-58,182,87,40,"#a2ca63",-.05,6);for(let t of ee)_s(-97,182+17*t,-18,182+17*t,1.8,1.5);vt(57,232,92,41,"#9ac55d",.08,5);for(let t=-1;t<=1;t++)_s(32,229+9*t,86,226+9*t,2,2);Ie(-333,334,180,288,10.1,11,[.34,.23,.63,.78,.14]),be(-354,133,-334,302,75,7,13),be(72,69,115,186,48,6,12),Ie(-332,131,-332,306,9.4,13),Ie(-329,319,353,264,10,13,[.07,.23,.41,.48,.669,.81]),Ie(-299,234,-112,226,9,11),Ie(373,8,373,247,10,11),Ie(-110,88,-110,294,8.9,12,[.137,.266,.41,.53,.68,.941]),Ie(110,56,110,251,8.76,13,[.11,.24,.33,.45,.71,.81]),Ie(229,32,229,239,9.7,11,[.21,.35,.64,.86]),Ie(103,209,-109,221,9,12,[.17,.58,.73,.96]),be(-319,135,-126,299,150,8,14),be(-104,226,70,266,76,6,11),be(-90,80,108,154,75,7,14),be(128,38,357,245,114,6,12),Tn(-305,300,330,245,27)}function x3(){_n(0,-5,76,71);let n=16118760;for(let e=0;e<4;e++){let t=1+e*5.65;Li(0,-8,t,34.3,14,5.82,13948619,0,30,re,ke*3/2),Li(0,-8,t+.8,40.4,2.44,4.37,3756903,3,36,re,ke*3/2);for(let i=0;i<38;i++){let r=re+i*(ke/37);_(ue(r)*41.67,-8+Ce(r)*41.67,t,1.21,1.89,6.44,n,6,0,r)}}Li(0,-8,24.12,34.4,16.18,1.28,n,6,32,re,ke*3/2),Li(0,-8,25.4,34.4,14.86,.5,5596010,5,32,re,ke*3/2);for(let e of ee){Ne(e*32.8,14,0,()=>Ae(15.28,45,5,"white",{F:5.39,tall:!0,edge:1,horizontal:!0,door:-1})),_(e*27,33.2,0,18.27,13.8,30.4,n);for(let t=0;t<3;t++)_(e*(18.5+t*2),40.19,3.5,1.4,.47,23.71,xn,3,Ye())}_(0,9,0,63,25,29.21,n),_(0,9,29.19,64,26,1.37,5071470,5),_(0,28,0,40,17.82,26.61,4283500);for(let e=-3;e<=3;e++)for(let t=0;t<4;t++)_(e*5,37,4+t*4.77,4.74,1.3,4.52,4813184,3,Ye());for(let e of[-3,-1,1,3])_(e*5.46,38.12,2,1.99,3.66,24.49,n);_(0,35.27,23.12,58,10.98,6.62,n),_(0,33.36,29.61,59,14.9,1.18,13095883,6);for(let e=-9;e<=9;e++)_(e*2.59,36,30.7,1.46,8.96,2.39,7702420,5);for(let e=-1;e<=1;e++)_(e*8.58,40.84,25.42,3.83,.57,2.33,13802551);Kn(0,39.86,28,3.84,0,9),_(0,45,0,18,7,4.22,qt,6)}function Uo(n,e,t,i,r=4){Ne(n,e,0,()=>{Ae(t,i,r,"tile",{edge:0,F:4.51,r:5.45,tall:!0,hip:.055,G:4.3,detail:!0});let s=4.51*r;for(let a of ee)Ne(a*t*.502,0,re*a,()=>{for(let o=0;o<5;o++)_(0,.19,s+.31+o,i*(1-o*.2),.66,1.23,16315623);_(0,.62,s+.97,3.17,.53,1.42,5003364,3,.72);for(let o of ee)_(o*(i/2-.81),.33,.3,1.63,.96,s+.62,Kt)})})}function nf(n,e,t,i=73,r=88,s=4){let a=r/(t-1);for(let o=0;o<t;o++)Uo(n,e-r/2+o*a,i,18.7,s);for(let o of ee){ae(n+o*(i/2-6),e,r-18,11,2,"aqua",re,{F:4.1,band:!0,bare:!0,edge:1,horizontal:!0,door:-1});for(let l=0;l<t-1;l++){let c=e-r/2+l*a+a/2,h=n+o*i/2;_(h,c,0,3,10.4,9.36,14737624),_(h+o*1.47,c,.63,.73,8.6,8,xn,3,.9)}}}function _3(){for(let n of ee){_(n*13,0,0,6.4,4.7,10.7,Kt),_(n*13,0,0,2.69,5.32,9,6780284),_(n*21,0,0,10.1,4.32,6.8,Tt),_(n*21,0,6.62,10.8,5.11,.94,4412252,5);for(let e=0;e<6;e++)_(n*(1.53+e*2.69),1.6,12-e*.61,3.25,2.6,.91,ta,5)}_(0,0,10.49,34.6,5.61,2.77,Kt),_(0,0,13.21,35,5.84,.5,13027003,5),ca(0,2.893,11.93,"苏州大学",12,2.44,3557720)}function v3(){Eh(2,{cx:-1,cz:2,radius:465,texSize:700,area:"阳澄湖",scale:1.23}),Th([[-339,-175],[-304,-228],[-171,-248],[201,-286],[303,-290],[337,200],[320,238],[108,265],[-295,281],[-333,253]]),gi([[-323,-244],[-300,-176],[-303,-101],[-310,-20],[-309,110],[-300,309]],27),gi([[42,-300],[39,-220],[26,-173],[23,-130],[48,-100],[57,-78],[95,-64],[132,-33],[128,27],[105,60],[122,108],[155,135],[189,145],[224,164],[247,197],[249,279]],20),gi([[24,-114],[-22,-113],[-40,-97],[-34,-92],[-35,-118],[-60,-134]],15,!0),ia(109,-14,109,101,47),ia(-91,-133,108,31,15),gi([[260,48],[239,61],[162,87],[119,96]],12,!0),ia(239,58,100,92,42),ra(-83,-134,88,24,87),ra(120,-17,73,74,55),ra(239,58,91,82,53),Pt(-67,-6,79,47),Pt(-207,-7,69,48),Pt(14,-5,84,112),Pt(142,-198,67,33),Y(-6,-330,-6,12,1),Y(-28,-191,-6,5.8),Y(17,-188,-6,6.42),Q(-211,-199,106,9,1),Q(-272,-184,237,6,1),Q(-54,-201,104,7.53,1),Y(-188,-273,-26,7,1),Vt([[-26,-188],[32,-232],[278,-245]],7.2,1),Vt([[-6,17],[-6,-107],[40,-115],[135,-117],[204,-117],[279,-132]],6.43,1),Q(202,-239,-116,8,1),Q(148,-186,-117,4.78),Vt([[278,-245],[282,-138],[298,-55],[299,161],[294,218],[93,241],[-274,245]],8.8,1),Vt([[-272,104],[-56,104],[7,105],[116,112],[165,99],[205,7],[203,-117]],9,1),Y(185,-190,173,6.32,1),Y(145,-143,96,5.45),Y(215,-272,14,4.6),Q(14,185,244,5),Q(-143,103,185,6,1),Q(-63,104,185,6.5),Q(94,112,234,6,1),Vt([[2,104],[3,47],[32,39]],5),Vt([[116,112],[139,125],[173,185],[198,228]],6.4),Q(-194,-188,-30,5.1),Q(-185,17,104,4.6),Y(-151,-184,-55,4.4),Y(-186,39,202,5.6),Vt([[-290,-179],[-279,-210],[-42,-226],[-25,-190]],5.8),Ah();for(let n of[-211,-53,1])Ga(n,-6,11);for(let n of[-143,-63,93])Ga(n,105,8);for(let[n,e,t,i]of[[-306,-6,0,34],[111,111,-.069,19],[57,-117,0,28],[28,-116,0,0]])if(n!==28)for(let r of ee)Ne(n,e,t,()=>{_(0,r*6.3,.05,i,1.11,1.28,qt,6);for(let s=-3;s<=3;s++)_(i*s/6,6.32*r,0,1.24,1.31,2.31,qt,6)});y3();for(let n of[-14,2])Ie(-276,n,-214,n,6,13,[.18,.33,.51,.63,.78]),Ie(-185,n,-99,n,9.8,13,[.2,.37,.68,.83]);for(let n of[-18,7])_s(-260,n,-213,n,2.48,1.72);for(let n of[-19,7])vs(-87,n,37,4,52);Tn(-272,-15,-9,-15,24),Tn(-211,96,86,99,30),Ie(-285,-176,-281,234,7.3,14,[.07,.2,.29,.42,.71]),Ie(-201,-183,-201,96,9.1,13,[.1,.34,.68,.73,.82]),Ie(-47,-174,-47,95,9.3,12,[.2,.38,.48,.66,.72],{strict:!0}),Ie(303,-198,317,201,10,15,[.13,.24,.41,.87]),Ie(-275,256,265,235,9,14,[.1,.26,.39,.52,.7,.82]),Ie(205,-115,212,41,10.1,12,[.18,.36,.65,.86]),be(-280,-188,18,-45,191,8,16),be(-238,34,-77,99,72,7,14),be(-263,119,152,228,148,6,12),be(-226,-214,249,-139,155,8,17),be(80,-121,277,3,128,9,16),be(133,13,285,209,274,8,17,[.12,.23,.33,.47,.56,.65,.81,.91]),be(-44,54,100,97,100,7,13),be(3,-232,164,-192,31,7,12),be(-254,-224,-29,-185,58,7,15),be(-29,-196,-10,-128,24,8,13),be(0,-95,78,-66,30,7,12),be(147,-232,279,-144,75,6,12),be(107,-258,291,-252,46,7,13),be(17,-212,153,-198,28,8,12);for(let n=0;n<6;n++)Ie(23+n*12,192,23+n*12,225,8,9,[.12,.36,.61]);Ie(-286,-202,279,-259,11,12,[.14,.29,.38,.41,.63,.8],{strict:!0})}function y3(){let n=(i,r,s,a,o,l,c,h={})=>ua(i,r,s,a,o,l,c,{zone:"阳澄湖",...h});n("yGate","济学路校门",-280,-6,15,"校门","先过水，再穿过白色的校门。笔直的林荫道一直通到图书馆前。",{rank:0,short:"校门",size:128,angle:-1.78,elev:.35,alias:"济学路8号 正门 西门",entry:[-280,-6]}),Mn("yGate",-281,-6,-re,_3),n("avenue","林荫大道",-167,-5,10,"风景","树影沿着校门到图书馆的中轴展开，两侧是白墙深色屋顶的教学楼。",{rank:2,size:213,angle:-1.52,elev:.291,entry:[-167,-6]}),dr("avenue",-147,-6,124,15,1),n("ylib","阳澄湖校区图书馆",49,-6,35,"教学","正面是高挑的白色门厅，背后则是一圈临水的弧形阅览空间。转到湖面这一侧就能看清。",{short:"图书馆",rank:0,angle:2.21,size:171,elev:.61,entry:[-6,-6]}),Mn("ylib",49,-6,-re,x3),n("yMain","行政楼",-243,-86,26,"教学","从校门向里走，左手边是围合成院的行政办公楼。",{rank:2,size:126,angle:-.68,entry:[-242,-6]}),Qe("yMain",()=>nf(-242,-84,2,43,58,4)),n("yOne","第一教学楼",-129,-76,25,"教学","三幢白色教学楼平行展开，靠水一侧可以同时看见三个坡屋顶。",{rank:1,angle:.64,size:161,alias:"一教 1A 1B 1C 教学楼",entry:[-126,-28]}),Qe("yOne",()=>nf(-123,-76,3,96,67.5,4)),n("yTwo","第二教学楼",-124,61,24,"教学","林荫大道南侧的两幢教学楼由短廊相连，再往南就是食堂。",{rank:1,size:157,angle:-.74,alias:"二教 2A 2B 教学楼",entry:[-129,17]}),Qe("yTwo",()=>nf(-124,60,2,96,42,4)),n("traffic","交通大楼",100,-210,24,"教学","北部的教学科研楼群，向西经过水边绿地可以走到主教学区。",{rank:1,size:153,angle:.82,alias:"轨道交通学院",entry:[102,-186]}),Qe("traffic",()=>{Uo(95,-214,72,21),Uo(56,-155,46,17),ae(75,-141,14,19,3,"white",0,{band:!0}),Jn(52,-144,0,14,5,5139574),Jn(52,-144,5,15,1.21,Tt,5)}),n("metal","冶金楼",174,-211,23,"教学","位于北侧的实验楼群，向南可达机电学院实验楼。",{rank:3,size:97,entry:[174,-186]}),Qe("metal",()=>Jt(176,-212,35,36,4,"tile",0,{r:4.11,wing:9.52})),n("machine","机电学院实验楼",149,-148,23,"教学","隔着绿地与图书馆相邻，东侧是工程训练中心。",{short:"机电实验楼",rank:2,size:131,angle:.56,entry:[148,-117]}),Qe("machine",()=>{Uo(117,-159,42,22),Uo(176,-149,36,21),ae(174,-169,31,11,4,"tile",0,{r:3})}),n("robot","机器人与微系统研究中心",243,-221,24,"教学","校区东北角，和工程训练中心分布在同一条校园道路旁。",{short:"机器人研究中心",rank:3,size:125,angle:-.42,entry:[202,-215]}),Qe("robot",()=>{for(let i of[224,255])ae(i,-217,39,20,5,"white",re,{edge:1,tall:!0,r:4.15,roof:yi});ae(240,-199,41,8,3,"tile",0,{r:2.1})}),n("train","工程训练中心",242,-165,15,"教学","靠近东侧林地的长条形建筑，向北可以到机器人与微系统研究中心。",{rank:2,size:124,angle:.76,entry:[202,-165]}),Qe("train",()=>{for(let i of[224,254])ae(i,-162,47,21,2,"tile",re,{F:5.84,r:4.73,band:!0,hip:.13})}),n("yField","田径场",-231,161,4,"运动","西南侧的田径场与宿舍区相邻。向北沿路走，沿途还有几片球场。",{rank:1,size:183,elev:.992,angle:-.44,alias:"操场 足球场",entry:[-211,104]}),Qe("yField",()=>Ch(-233,160,58,112,0,-1)),dr("yField",-233,160,60,111,1);for(let i of[-250,-225])for(let r of[36,78])on(i,r,19,35,r===36);n("yC1","第一食堂",-173,141,16,"生活","在第二教学楼以南，球场和学生生活区之间。",{rank:2,size:116,alias:"一食堂 一餐",entry:[-143,138]}),Qe("yC1",()=>ae(-170,140,37,41,3,"ivory",.12,{F:4.53,band:!0,edge:1})),n("yC2","第二食堂",140,163,16,"生活","第二食堂靠近东南侧林地，周围有学生宿舍和生活配套。",{rank:2,size:114,alias:"二食堂 二餐",entry:[166,173]}),Qe("yC2",()=>{ae(128,167,38,22,3,"tile",.27,{F:4.52,r:3.21,band:!0}),ae(119,151,25,14,3,"tile",-.63,{r:2.33})});let e=Vi("阳澄湖 · 生活区");e("yLogistics","后勤楼",48,128,17,"生活","沿主路向东，生活区的后勤楼在单身教工宿舍北侧。",{rank:1,size:97,angle:-.41,entry:[48,145],alias:"后勤处 后勤服务"},()=>{Ae(45,16,4,"tile",{r:4.2,pier:!0,band:!0}),ae(19,3,12,18,4,"white",0,{r:3.8,band:!0})}),e("yFaculty","单身教工宿舍",53,165,19,"生活","位于后勤楼和第二食堂之间。楼身转了一个角，朝向东侧林地。",{short:"教工宿舍",rank:2,size:93,entry:[53,145],alias:"教师公寓 单身公寓"},()=>{ae(-10,-4,30,13,4,"tile",.03,{r:3.42,band:!0}),ae(12,2,22,13,4,"white",.63,{r:3.65,band:!0})});let t=[[-104,126],[-22,126],[-104,164],[-22,164],[-175,200],[-112,200],[-44,200],[-236,228],[-166,228],[-100,228],[-29,228]];for(let[i,[r,s]]of t.entries()){let a=i<4?"中区":i<7?"南区北排":"南区南排",o=i<4?["西北楼","东北楼","西南楼","东南楼"][i]:["西楼","中楼","东楼","西楼","中西楼","中东楼","东楼"][i-4],l=a+"宿舍"+o;e(i===5?"yDorm":"yDorm"+i,l,r,s,22,"生活",i<4?"位于教学楼南面、第一食堂东侧的学生公寓。":"校园南侧成排的学生宿舍。西面是田径场，北面通往食堂。",{rank:i===5||i===1?1:4,size:108,short:i===5?"南区宿舍":i===1?"中区宿舍":(i>=7?"南排":i>=4?"北排":"宿舍")+o,alias:"学生公寓 学生宿舍 生活区 "+a,entry:i<4?[r+(i>1?6:-6),145]:[r,215]},()=>Vn(i<4?53:48,12,5,"tile",{ac:!0,r:3.13,roof:6842211,rail:9540232}))}n("yLake","湖畔林地",235,58,3,"风景","沿东侧的小路漫步，越过水道，能看到成片的树和点点荷叶。",{rank:4,angle:.66,size:156,entry:[192,42]}),dr("yLake",239,58,86,88,.62);for(let i of[-242,-170,-123])on(i,-168,20,26);for(let i=0;i<5;i++)qo(-199+i*34,-19,0),qo(-196+i*34,7,ke);for(let[i,r]of[[157,73],[251,115]])Ne(i,r,0,()=>{for(let s of ee)for(let a of ee)_(s*4.21,a*4.21,0,.91,.91,7.6,kr);_(0,0,0,11,11,1,qt),fh(14,14,7.24,4.2)})}function Yp(n,e){Ne(n,e,re,()=>{_n(0,0,31,36),_(0,0,0,30,35,62.45,2253194,3,.21);for(let t=0;t<12;t++){let i=t*5.13;_(0,0,i,32.66,37,.85,13818581,6);for(let r of ee)_(0,r*17.72,i+1,1.33,1.35,4.38,15130836),_(15.22*r,0,i+1,1.41,1.37,4.38,13031895);Vr(30,35,r=>{for(let s=-3;s<=3;s++)_(r*.133*s,.18,i+1.09,r*.108,.46,3.86,Bt([4358044,4427690,5086130,3768996]),3,Ye());_(0,.63,i+.78,1.34,1.41,4.58,14344407)})}_(0,0,62,32.51,37.35,1.43,14937316,5),Af(30,35,63.4,6452611);for(let t of ee)_(t*11,0,64.16,4.62,28.45,1.46,5463401,5)})}function Yn(n,e,t,i,r=6,s=0,a=!0){Ne(n,e,s,()=>{let o=a?2572114:5339010;_n(0,0,t,i),_(0,0,0,t-.81,i-.81,r*4.65,o);for(let l=0;l<r;l++){let c=l*4.65,h=l<2?0:l<4?2.59:-1.25;Ne(h,0,0,()=>{if(_(0,0,c+.74,t,i,4,l%3?3295320:o),_(0,0,c+.19,t+3.47,i+3.51,1.19,a?13947847:15986662,6),Vr(t,i,f=>{let u=Ge(f/4.1);for(let d=0;d<u;d++)_(((d+.5)/u-.5)*f,.38,c+1.32,f/u-.41,.88,2.64,Bt([2646135,2380137,3698300]),3,Ye());_(0,.19,c+3.98,f+1.58,1.91,.78,3032147)}),l===r-1){Af(t+1.95,i+2.7,c+4.73,8358024),_(t*.21,0,c+5.12,t*.43,i*.69,3.4,3429219,3,.25),_(t*.21,0,c+8.43,t*.43+2,i*.69+2,.71,a?14080464:8626344,5);for(let f=0;f<3;f++)_(t*.21+(f-1)*t*.104,0,c+9.12,t*.083,i*.36,.62,6521226,5)}})}for(let l of ee)_(l*t*.09,l*(i*.5+1),r*2.28,5.26,2.81,r*2.31,12343870,6),_(l*t*.09,l*(i*.5+2.39),r*2.27,3.16,1.14,r*2.33,14385746,6);gs(10,4.91,Tt,xn)})}function cf(n,e=15,t=10,i=15854296){let r=n/e;_(0,0,t,n+1,10.33,1.52,i,6),_(0,0,t+1.51,n+.42,9.85,.45,7964561,5),_(0,0,0,n,9.53,.47,13879223,6);for(let s=0;s<=e;s++){let a=(s-e*.5)*r;for(let o of ee)_(a,o*4.04,0,1.64,1.67,t,i),_(a,o*4.04,0,1.9,1.87,1.23,12749164),s!==e&&xs(a+r/2,o*4.04,0,r-1.63,1.71,t,i)}}function b3(){let n=9655104;Ae(47,20,2,[10050375,12080697,8865328,4210498,15322782],{F:5.72,r:3.14,edge:1}),_(0,10,0,11.26,11.96,30,n);for(let e of[2,7,13,21,27,29])_(0,10,e,11.79,12.36,.53,14793089);_(0,10,29.53,11.61,12.31,11,12804931),Ne(0,10,0,()=>Vr(11.63,12.3,e=>{for(let t of[-1,0,1])pi(t*2.63,.12,25,1.68,6.12,12542529,5453361,!1,!1);Cf(0,.26,35.1,3.52,4209722);for(let t=0;t<3;t++)_(0,.12,3+t*8,1.51,.31,3.46,4015434,3,Ye())})),_(0,10,40,12.51,13.2,1,qt,5),_(0,10,41,11.85,12.73,1.68,zr,5),_(0,16,.31,3.82,.71,6.31,4731177)}function M3(){Eh(3,{cx:22,cz:0,radius:524,texSize:794,area:"未来校区",scale:1.32}),Th([[-312,-305],[-157,-351],[-36,-361],[112,-320],[225,-251],[303,-254],[332,-216],[358,275],[316,337],[47,359],[-89,336],[-112,225],[-251,196],[-306,145]]),gi([[301,-288],[321,-139],[335,91],[342,342]],46),gi([[-325,-343],[-144,-321],[8,-328],[86,-290],[111,-257],[41,-208],[30,-157],[76,-92],[88,-24],[99,119],[123,165],[113,197],[17,201],[-153,188],[-322,162]],18.6),gi([[85,-287],[174,-248],[225,-267],[260,-303]],17,!0),ia(-49,-220,69,59,27),ra(-49,-220,62,50),gi([[-258,-148],[-274,-136],[-274,94],[-257,149],[-225,175],[-178,186]],9,!0),Pt(264,1,54,191),Pt(168,0,49,103),Pt(207,0,93,115),vt(215,-27,71,44,"#92c443"),vt(215,27,71,44,"#92c443"),Pt(-107,2,152,161),vt(-106,0,123,126,"#a0c85d");for(let n=0;n<8;n++)vt(-158+15*n,2,6,123,"#a3ce6c");Pt(-97,166,126,41),Pt(154,278,62,75),Q(289,-228,302,13,2),Vt([[305,0],[289,0],[116,0],[63,0],[20,0],[-30,0],[-108,0],[-171,0],[-242,0],[-270,0]],7.4),Y(-56.6,126,289,5.4),Y(56.6,126,289,5.4),Q(126,-109,155,7.3,1),Q(273,-224,120,6.5,1),Y(-109,112,289,8.1,1),Y(-225,147,289,6),Q(147,-226,-168,5.6),Q(116,-172,-109,6),Q(181,-225,-109,5.9),Q(227,-225,-168,5.81),Y(-169,116,289,5.89),Y(117,116,289,8,1),Y(175,126,289,5.1),Q(212,171,298,6.72),Q(126,114,311,8,1),Y(240,35,212,6.45),Q(35,212,313,5.32),Y(263,-70,36,4.8),Vt([[289,302],[126,311],[5,315],[-65,291],[-82,165],[-97,119],[-101,75],[-101,-66],[-96,-144],[-110,-187],[-117,-309]],10,1),Vt([[-117,-309],[-277,-294],[-283,-187],[-262,-153],[-260,114],[-229,143],[-84,156],[70,164],[127,165]],7.4,1),Vt([[-260,-152],[-109,-152],[25,-148],[89,-61],[109,116],[128,155]],7.6,1),Y(-66,-260,83,6.5,1),Y(76,-260,103,6.5,1),Q(-180,-118,145,6),Q(-23,-143,152,7),Q(55,-87,161,6.2),Y(-114,-260,17,4.31),Y(121,-236,-36,4.31),Q(-135,-286,-162,5),Y(-228,-284,-111,5),Y(-186,-282,-110,6.2),Vt([[-113,-180],[-60,-171],[-12,-171],[10,-218],[1,-275],[-84,-253],[-112,-206]],4),Y(138,126,212,4.3),Q(212,116,173,4.4),Y(120,-254,-185,4.2),Ah();for(let n of[-110,0,117,175])Ga(289,n,10,re);for(let n of ee){for(let e of[83,104])_(e,n*5.21,0,8,.88,1.44,Kt,6);_(-78+n*8.22,198,0,.88,21,1.66,Kt,6)}S3(),w3(),Ie(300,-207,309,277,8.52,12,[.18,.36,.42,.58,.77]),Ie(-294,-285,-287,128,9.77,12,[.1,.3,.67,.76]),Ie(-251,160,-78,179,9.7,13,[.23,.38,.48,.74,.83]),Ie(-250,-162,-110,-162,9.7,13,[.26,.35,.44,.72,.76]),Ie(-157,-340,-59,-343,9.5,14),be(-246,-139,28,132,166,7,14),be(-272,-279,-140,-166,98,7,12),be(-114,-293,47,-164,153,8,15),be(90,-230,278,-119,139,7,13),be(8,220,283,295,106,6,12),be(121,114,282,183,49,6,11),be(36,-98,81,147,93,6,13),be(-72,315,256,329,55,7,13),be(-89,212,-16,293,60,7,13),be(-55,245,32,300,28,7,11),be(38,53,152,135,36,6,11),be(-190,105,-71,145,24,7,13),Ie(-129,-317,15,-308,9,13),Ie(59,179,103,179,9,11),Ie(-250,132,-204,152,8.66,11),Ie(-130,172,66,180,8,10),Tn(281,-197,281,278,34),Tn(-251,5,61,5,29),Tn(-83,172,76,170,26)}function S3(){let n=(i,r,s,a,o,l,c,h={})=>ua(i,r,s,a,o,l,c,{zone:"未来 · 东侧",...h});n("fGate","东门",291,0,5,"校门","运河一侧的主入口。穿过两片草坪之间的东吴门，便能看见长拱廊与双塔。",{rank:0,angle:1.69,elev:.46,size:154,alias:"未来校区东门 久泳西路1号 校门",entry:[290,0]}),Qe("fGate",()=>{Oi(295,0,re,38);for(let i of ee)vs(280,i*16,4,14,34)}),n("fArch","东吴门",247,0,20,"校门","白色门楼的中央拱洞正对两栋玻璃塔楼之间的空隙，老校园的轮廓在这里重现。",{rank:1,angle:re-.14,elev:.22,size:48,entry:[247,0]}),Mn("fArch",247,0,re,()=>Rf()),n("futureCenter","未来科创中心",143,-29,69,"教学","双塔中靠北的一座，蓝色玻璃和层层水平挑檐构成它的立面。",{rank:0,angle:1.088,elev:.41,size:186,alias:"双塔 双子楼 未来科学与工程学院",entry:[127,-26]}),n("innov","国际创新中心",143,29,69,"教学","拱廊后的另一座高楼，与未来科创中心南北相对。沿着长廊，能看到前方的草坪和运河。",{rank:1,size:174,angle:1.982,elev:.432,alias:"双塔 双子楼",entry:[127,27]}),Qe("futureCenter",()=>Yp(148,-28)),Qe("innov",()=>Yp(148,28)),n("arcade","长拱廊",175,0,14,"风景","一连串浅色拱洞横跨双塔前方，把教学中心和学术交流中心连在一起。",{rank:3,angle:1.13,elev:.25,size:153,alias:"连廊",entry:[175,0]}),Mn("arcade",175,0,re,()=>cf(120,17,10.56)),n("exchange","学术交流中心",221,-82,37,"教学","草坪北侧的水平楼翼逐层向外挑出，砖红色竖带穿插在深色玻璃间。",{rank:1,size:164,angle:1.015,entry:[221,-54]}),n("teach","教学中心",221,81,39,"教学","和学术交流中心分立在草坪南、北两端。透过走廊可以远望双塔。",{rank:1,size:161,angle:1.99,entry:[221,54]}),Qe("exchange",()=>Yn(220,-81,79,33,6)),Qe("teach",()=>Yn(220,81,79,33,6,ke)),n("fGym","体育馆",250,145,20,"运动","运动场北侧的低矮场馆。转动视角能看见深色檐线一层层探出。",{rank:1,size:121,angle:.88,entry:[250,175]}),Qe("fGym",()=>Yn(251,146,53,39,3)),n("fFood","东侧食堂",168,154,17,"生活","连接学生公寓和运动区的餐厅，就在体育馆西面。",{rank:3,size:104,entry:[163,175],alias:"学生食堂 一期食堂 餐厅"}),Qe("fFood",()=>Yn(169,155,54,21,3,.06,!1)),n("fField","田径场",251,237,4,"运动","红色跑道与运河平行，站在场边向北看可以望见教学中心和双塔。",{rank:1,size:167,angle:.72,elev:.82,alias:"运动场 操场",entry:[212,237]}),Qe("fField",()=>Ch(252,237,55,107,0,0)),dr("fField",252,237,55,107,.55);let e=Vi("未来 · 学生生活区"),t=[[1,86,276,126,275,.26],[2,166,273,167,240,ke],[3,160,205,126,206,-re],[4,151,-140,116,-139,-re],[5,202,-199,201,-169,0],[6,239,-139,273,-139,re],[7,248,-199,248,-169,0]];for(let[i,r,s,a,o,l]of t){let c="一二三四五六七"[i-1];e(i===2?"fdorm":i===5?"fNewDorm":"fFlat"+i,i+"号公寓",r,s,i>3?32:26,"生活",i===1?"位于校园南侧，西边是教师公寓和校医院。":i===2?"位于一号公寓东边，与田径场隔着球场相望。":i===3?"在东侧食堂南面，出门向东就是球场。":i===4?"东北生活区靠河的公寓，西边的河道转向南方。":i===5?"五号公寓与七号公寓隔路相对，北边是河湾。":i===6?"在东北生活区的南侧，西边有动力房。":"位于校园东北角，往南可以到六号公寓。",{rank:i===5||i===2?1:3,size:104,angle:l+.46,a:l,entry:[a,o],...i===2?{}:{},alias:"学生宿舍 学生公寓 "+c+"号公寓 "+i+"号楼 "+c+"号楼"},()=>{let h=i>3?34:39,f=i>3?30:33;Jt(0,0,h,f,i>3?7:6,"white",0,{u:i!==2&&i!==5,wing:9,edge:1,horizontal:!0,roof:6778743});for(let u of ee)_(u*(h*.5-3),f*.5+.76,0,4.26,2,(i>3?7:6)*3.7,11962977,6)})}e("fPower","动力房",202,-128,10,"生活","六号公寓西边的小型配套用房，南面是学术交流中心。",{rank:4,size:69,entry:[202,-109],alias:"动力中心"},()=>{Ae(21,12,2,"buff",{band:!0,bare:!0});for(let i of[-6,1,6])_(i,1,8.3,2.24,2.53,2.9,8883346,6)}),e("fTeacher","教师公寓",-3,232,25,"生活","图中位于南侧水道和校医院之间，西面是通向校门的路。",{rank:2,size:105,entry:[-2,263],alias:"教工公寓 教师宿舍"},()=>Jt(0,0,47,34,6,"white",0,{edge:1,wing:9,band:!0})),e("fClinic","校医院",-17,281,17,"生活","靠近南门的医疗服务楼，过路往北是教师公寓。",{rank:2,size:96,entry:[-17,263],alias:"校医务室 医疗点"},()=>{ae(0,0,41,26,3,"white",ke,{horizontal:!0,edge:1,band:!0,roof:4746116}),_(0,-13.41,8.83,5.3,.62,1.67,15029570,8),_(0,-13.42,7,1.67,.61,5.23,15029570,8)});for(let i of[93,111])on(i,-186,12,22);for(let i of[52,71,91,110])on(i,220,15,24,i===91);on(199,267,14,28,!0);for(let i of ee){Ie(185,i*9,236,i*9,8.2,9,[.17,.29,.45,.62]),Ie(186,i*47,246,i*47,9.4,10,[.32,.56,.66,.83]);for(let r=0;r<3;r++)Br(190+r*21,i*15);_s(183,40*i,255,40*i,1.91,1.47)}for(let i of[140,156])on(i,78,13,21,!0);on(198,209,14,29,!0)}function w3(){let n=(i,r,s,a,o,l,c,h={})=>ua(i,r,s,a,o,l,c,{zone:"未来 · 西侧",...h});n("fLib","图书馆",-138,-90,28,"教学","西侧内院的西北角是图书馆。沿着院落的边走，可以到公共教学区和学术会议中心。",{rank:0,size:138,angle:.639,entry:[-138,-66]}),Qe("fLib",()=>{Yn(-139,-89,52,28,5,0,!1),Yn(-164,-33,45,17,5,re,!1)}),n("fStudy","公共教学区",-64,-91,31,"教学","教学楼沿着内院北边展开，楼前的步道通向中央草坪。",{rank:1,size:151,entry:[-65,-66]}),Qe("fStudy",()=>{Yn(-62,-89,50,28,5),Yn(-42,-31,40,16,5,re)}),n("fLab","公共实验区",-60,98,26,"教学","隔着中央草坪与公共教学区相对。楼翼中间留下了通向南面的通道。",{rank:2,size:155,angle:2.84,entry:[-60,76]}),Qe("fLab",()=>{Yn(-60,98,47,27,5,ke,!1),Yn(-42,31,40,16,5,re,!1)}),n("meeting","学术会议中心",-131,31,22,"教学","内院西南角的圆形建筑，与周围方正的长廊形成对照。",{rank:2,size:95,angle:.77,entry:[-131,76]}),Mn("meeting",-131,31,0,()=>{for(let i=0;i<3;i++)Jn(0,0,i*5,19,4.99,4482937,3,19),Jn(0,0,4.81+i*5,20,1.13,Tt,5,21);Jn(0,0,16,17,1.34,12110284,5,21),Jn(0,0,17,8,1.18,6922929,5,12),_n(0,0,39,39)}),n("hallway","创发回廊",-53,27,12,"风景","长廊绕着校园中庭展开，把教学和实验楼串联起来。",{rank:3,angle:-1.14,size:219,elev:.76,entry:[-53,0]}),Qe("hallway",()=>{for(let i of ee)Ne(-102+i*49,1,re,()=>cf(114,15,7.65)),Ne(-102,1+i*56,0,()=>cf(99,13,7.65))}),n("newClock","二期钟楼",24,139,44,"古建","新校区的砖色钟楼也有方塔与圆钟。与天赐庄钟楼相似的细节，留在了横向的砖带上。",{rank:1,short:"二期钟楼",size:123,angle:-.53,entry:[28,161],zone:"未来 · 位置示意"}),Mn("newClock",23,129,0,b3),n("fgate","南门",-68,294,7,"校门","校园南侧的入口，道路向北跨过校内水道，通往中庭。",{rank:1,size:151,angle:-.36,entry:[-65,291]}),Qe("fgate",()=>Oi(-64,290,0,31));let e=Vi("未来 · 西侧");e("fStudent","学生活动中心",-156,-244,25,"生活","书院组团东南角的学生活动中心，沿路向南就是食堂。",{rank:2,size:108,entry:[-156,-228]},()=>Yn(0,0,25,21,4)),e("academy","书院组团",-227,-263,26,"生活","西北角的书院楼群，楼翼围合成一大一小两座庭院。",{rank:1,size:149,entry:[-226,-228],alias:"书院 学生公寓 宿舍"},()=>{Jt(-6,0,64,50,5,"ivory",0,{u:!0,edge:1,wing:13,band:!0}),ae(2,-19,59,13,5,"white",0,{band:!0,edge:1}),ae(43,-8,32,13,5,"ivory",0,{band:!0,edge:1}),ae(63,-13,15,25,5,"white",0,{band:!0,edge:1})}),e("westMeal","西侧食堂",-203,-206,16,"生活","在书院组团和学生活动中心南侧，靠近教学组团。",{rank:2,size:136,entry:[-204,-186],alias:"学生食堂 西区食堂 二期食堂 餐厅"},()=>{Yn(-21,0,43,22,3,0,!1),Yn(28,0,32,27,3,0,!1),ae(5,0,13,10,2,"white",0,{horizontal:!0})}),e("electric","变电站",-86,-292,9,"生活","手绘图西北片区的小型配套建筑，位于书院组团东面。",{rank:5,size:78,entry:[-116,-292],alias:"配电站"},()=>Ae(27,15,2,"tile",{band:!0,bare:!0})),e("fAdmin","行政办公区",-139,97,26,"教学","西侧中庭的西南角，紧邻学术会议中心。",{size:119,rank:2,entry:[-139,76],alias:"行政楼 行政办公楼"},()=>Yn(0,0,51,25,5,ke));let t=[["fTechOffice","新工科组团办公楼",-226,-134,44,20,5,-226,-114,"新工科办公楼","新工科组团"],["fTechNorth","新工科组团北实验楼",-151,-134,55,20,5,-151,-114,"北实验楼","新工科组团"],["fTechWest","新工科组团西实验楼",-220,-37,32,40,5,-180,-37,"西实验楼","新工科组团"],["fMaterialWest","新材料组团西实验楼",-220,37,32,40,5,-180,37,"西实验楼","新材料组团"],["fMaterialOffice","新材料组团办公楼",-204,99,33,20,4,-204,76,"新材料办公楼","新材料组团"],["fMaterialLab","新材料组团南实验楼",-138,136,53,18,5,-138,121,"南实验楼","新材料组团"],["fBusinessLab","国际商学院组团实验楼",-55,137,40,19,5,-55,121,"商学院实验楼","国际商学院组团"],["fBusinessOffice","国际商学院组团办公楼",18,99,40,23,5,-23,98,"商学院办公楼","国际商学院组团"],["fDesign","国际时尚与设计中心",-52,-132,46,19,5,-52,-114,"时尚设计中心","西侧北区"],["fInnovationN","创新中心学院楼（北）",16,-37,31,39,6,-23,-37,"创新中心北楼","西侧东区"],["fInnovationS","创新中心学院楼（南）",17,40,30,39,6,-23,40,"创新中心南楼","西侧东区"]];for(let[i,r,s,a,o,l,c,h,f,u,d]of t){let g=d==="新工科组团"?"新工科组团沿图书馆北侧和西侧展开。":d==="新材料组团"?"这一组楼在创发回廊西南侧，南边就是河道。":d==="国际商学院组团"?"靠近公共实验区的东南角，沿路向东可到校内河道。":i==="fDesign"?"位于公共教学区北面，西侧是新工科组团。":"两座学院楼临河排列，隔水能看到东侧的双塔。";e(i,r,s,a,c*4.7+2,"教学",g,{rank:i==="fDesign"||i==="fTechOffice"||i==="fBusinessOffice"||i==="fInnovationN"?2:4,size:102,short:u,zone:"未来 · "+d,entry:[h,f],alias:d+" "+u},()=>Yn(0,0,o,l,c,0,!1))}Ie(-157,-46,-38,-46,9.94,9,[.17,.42,.62,.74,.88]),Ie(-184,-38,-184,20,9,10,[.35,.44,.71,.85]),Ie(-62,-36,-62,47,9.8,11,[.14,.21,.51,.74]);for(let i of[-21,23])vs(-118,i,16,2,24)}var T3=["晴空","多云","下雨","飘雪","薄雾"],E3=[95,196,316,12],hf=[1096,1138,1021,1034],Rn=510,ht=0,Ui=!1,Fi=!1,S1="",w1=0,T1=0,Oo=120,ys=!1,eh=0,tr=.76,th=0,Ni,Zp=0,nr=!0,E1=0;var Xa=n=>String(n).padStart(2,"0"),A1=n=>Xa(dt(n/60)%24)+":"+Xa(dt(n)%60),uf=n=>[510,720,hf[Ot],1200][n],A3=()=>Fi?S1:L_[Ot];function C3(){let n=Rn;return n<305||n>hf[Ot]+38?3:n<622?0:n<hf[Ot]-76?1:2}function C1(n=!1){let e=new Date(Date.now()+288e5),t=e.getUTCMonth()+1;S1=Xa(t)+"."+Xa(e.getUTCDate()),w1=dt((Date.UTC(e.getUTCFullYear(),t-1,e.getUTCDate())-Date.UTC(e.getUTCFullYear(),0,0))/864e5),Rn=60*e.getUTCHours()+e.getUTCMinutes()+e.getUTCSeconds()/60;let i=Ot;Ot=t>=3&&t<=5?0:t>=6&&t<=8?1:t>=9&&t<=11?2:3,i!==Ot&&ys&&(ht=Ot===3?3:0),T1=Date.now()}function Dr(n,e,t){return Ge(ct(n>>16,e>>16,t))<<16|Ge(ct(n>>8&255,e>>8&255,t))<<8|Ge(ct(n&255,e&255,t))}var as=(n,e,t)=>l1(st((n-e)/(t-e),0,1));function If(){let n=Fi?w1:E3[Ot],e=Rn/60,t=31.32*ke/180,i=.4093*ue((n-81)/365*Fn),r=(e-11.99)*ke/12,s=-Ce(i)*ue(r),a=ue(t)*ue(i)+Ce(t)*Ce(r)*Ce(i),o=ue(t)*Ce(i)*Ce(r)-Ce(t)*ue(i),l=mn(s,ye(.285,a*1.06+.16),o).normalize(),c=1-as(a,-.233,.088),h=as(a,-.26,-.038)*(1-as(a,-.038,.42));a<0&&l.lerp(mn(-.42,.72,-.34),as(a,.01,-.26)).normalize();let f=as(a,.26,.885),u=ea[0],d=ea[1],g=ea[2],x=ea[3],m=ht===0?0:[0,.81,1,.61,.73][ht]*(.5+tr*.55),p=ht===2?[6587545,10468547,12768468]:ht===3?[10271437,13952490,15265002]:ht===4?[10468023,14214877,14738908]:[9219774,12965594,15066068],S=e<12?[13023186,16766651,16772287]:[9605061,16757661,16768650],v=[596545,1785704,3697283],w=[[10541538,16182238,16771278],[7915754,12972270,16119501],[10605791,14544090,16773062],[11128290,13887724,16774113]][Ot].map(($,X)=>{let ne=Dr($,[7784682,12184565,15398873][X],f*.93),G=Dr(Dr(ne,S[X],h),p[X],m);return Dr(G,v[X],c**1.27)}),M=h*(1-.75*m),P=mn(...u.ambient).lerp(mn(...d.ambient),f).lerp(mn(...g.ambient),M),H=mn(...u.direct).lerp(mn(...d.direct),f).lerp(mn(...g.direct),M);H.multiplyScalar(1-.72*m),P.lerp(mn(.809,.862,.921),m),P.lerp(mn(...x.ambient),c),H.lerp(mn(...x.direct),c),ht===2&&(P.multiply(mn(.89,.93,.956)),H.multiplyScalar(.96)),ht===4&&P.multiply(mn(1.012,1.014,.99)),Ot===0&&P.multiply(mn(1.025,1,1.013));let N=Dr(16776946,16768963,h);N=Dr(N,ht===2?12309220:15922678,m),N=Dr(N,9677775,c);let W=as(a,.115,-.216);return Ni={v:l,av:P,dv:H,night:c,lights:W,tw:h,cloudy:m,c:w,cloud:N,dy:a,day:n,hr:e},Ni}function ws(n=!0){sh=C3(),ah=ht===2,If(),E1=ht===3?De(1,.65+.5*tr):Ot===3?ht===2?.21:.58:0,Le&&m1(n),Rt=!0,nr=!0,typeof sa=="function"&&sa()}function R1(n){Ui=!1,Fi=!1,Rn=uf(n),ws()}function R3(n){Ui=!1,Fi=!1,Rn=st(n,0,1439),ws()}function I1(n){let e=Ot,t=!Ui&&!Fi&&at(Rn-uf(2))<1.5;Ot=n,Fi=!1,ys||(n===3&&ht===0?ht=3:n!==3&&e===3&&ht===3&&(ht=0)),t&&(Rn=uf(2)),ws()}function I3(n){ht=n,ys=!1,ws(!1)}function P3(n){let e=!1;if(Fi&&Date.now()-T1>5e3){let t=Rn;C1(),e=dt(t)!==dt(Rn)}if(Ui){let t=Rn;Rn=(Rn+n*1440/Oo)%1440,(dt(Rn)!==dt(t)||performance.now()>Zp)&&(e=!0,Zp=performance.now()+130)}if(ys&&(eh+=n,eh>=24)){eh=0;let t=Ot===3?[0,1,3,4,0,3]:[0,1,2,4,0,1];th=(th+1)%t.length,ht=t[th],e=!0}e&&ws()}var Sn=(n,e)=>"rgba("+(n>>16)+","+(n>>8&255)+","+(n&255)+","+e+")",Jp=[[-.052,.281,1.08,1.7],[.134,.171,.86,1.2],[.603,.097,.8,1.1],[.92,.303,1.01,1.43],[.016,.824,1.29,.82],[.792,.826,.77,1.14],[.931,.685,.63,1.51],[.19,.655,.46,.7],[.52,.863,.49,.53]];function P1(n,e=h1.getContext("2d")){if(He){bv(e,n);return}let t=oe,i=he,r=e,s=Ni||If(),a=De(1.38,ye(.64,De(i/1320,t/815))),o=s.night,l=r.createLinearGradient(i*.09,0,i*.77,t);l.addColorStop(0,os(s.c[0])),l.addColorStop(.655,os(s.c[1])),l.addColorStop(1,os(s.c[2])),r.fillStyle=l,r.fillRect(0,0,i,t);function c(u,d,g,x,m){let p=r.createRadialGradient(u,d,0,u,d,g);p.addColorStop(0,Sn(x,m)),p.addColorStop(1,Sn(x,0)),r.fillStyle=p,r.fillRect(u-g,d-g,2*g,2*g)}if(s.tw>.3&&c(i*(s.hr>12?.179:.783),t*.416,i*.53,16767896,s.tw*.47),o>.04){let u=_i;_i=84319;for(let d=0;d<i*t/6e3;d++){let g=~~(Ye()*i),x=~~(Ye()*t),m=Ye(),p=m>.793?2:1;r.fillStyle=Sn(16773832,o*(.52+.38*Ce(n*1.8+d*3))*(1-.87*s.cloudy)),r.fillRect(g,x,p,p),m>.953&&(r.fillRect(g-2,x,6,1),r.fillRect(g,x-3,1,7))}_i=u}if((o>.54||s.tw>.495)&&s.cloudy<.67){let u=Ge(i*(s.hr<12&&o<.54?.805:.163)),d=Ge(t*(o>.54?.324:.468)),g=Ge((o>.54?25:36)*a*(fn()?.68:1)),x=ye(2,Ge(g/7)),m=(1-s.cloudy)*(o>.54?as(o,.54,.98):as(s.tw,.495,.86));c(u,d,g*4.7,o>.54?16775385:16766343,m*.35),r.fillStyle=Sn(o>.54?16775109:16770722,m);for(let p=-7;p<=7;p++){let S=Ge(ms(53-p*p)),v=o>.54?Ge(ms(ye(0,40-(p+2)**2))):0,y=v?De(S,4-v):S;y>-S&&r.fillRect(u-S*x,d+p*x,(y+S)*x,x+.03)}}function h(u,d,g,x,m){let p=ye(3,Ge(g*8*a)),S=(y,I,C,R,E,w)=>{r.fillStyle=Sn(E,m*w),r.fillRect(y*p,I*p,C*p,R*p)};r.save(),r.translate(dt(u),dt(d)),x%2&&r.scale(-1,1);let v=s.cloud;S(0,0,25,1,v,.71),S(3,-1,19,1,v,.73),S(5,-2,15,1,v,.76),S(6,-3,10,1,v,.78),S(7,-4,6,1,v,.79),S(9,-5,3,1,v,.81),x%3===0&&(S(16,-3,3,1,v,.7),S(2,-2,4,1,v,.76)),S(2,1,21,1,v,.51),S(8,2,11,1,v,.25),r.restore()}let f=(o>.7?.31:.775)*(fn()?.66:1);for(let u=0;u<Jp.length;u++){let[d,g,x,m]=Jp[u],p=n*m*(ah?4.1:1.65),S=(i*d+p+360)%(i+445)-360;h(S,t*g,x,u,f*(u>=7?.46:1))}if(s.cloudy>.12)for(let u=0;u<10;u++){let d=(i*(.155+u*.15)+n*(ah?6.7:2.9)+330)%(i+464)-330;h(d,(u*.271+.253)%1*t,.81+Ce(u)*.41,u,s.cloudy*.44)}if(o<.61&&ht!==2&&ht!==3){let u=[[.207,.251,1],[.755,.198,.8],[.86,.747,.96],[.094,.603,.6]];r.fillStyle=Sn(2641489,(1-o)*.48),u.forEach(([d,g,x],m)=>{let p=ye(1,Ge(a*2*x));for(let S=0;S<3;S++){let v=Ge((d*i+n*(m%2?6:8)+S*32*a)%(i+100)-20),y=Ge(g*t+(S===0?7:S===1?-11:0)*a+ue(n*.61+S)*4),I=ue(n*2.93+S*2.64)>-.68?1:-1;r.fillRect(v,y,2*p,p);for(let C of[-1,1])for(let R=0;R<2;R++)r.fillRect(v+(C<0?(-R-1)*2:2+R*2)*p,y-(R+1)*I*p,p*2,p)}})}}var $c=[];function L1(n,e){let t=_i;if(!$c.length){_i=7123;for(let f=0;f<1340;f++)$c.push([Ye(),Ye(),Ye(),Ye(),Ye(),Ye()]);_i=t}let i=ht===2,r=ht===3,s=ht===4,a=Ni.night,o=tr*1.16,l=fn(),c=De(1.62,he*oe/12e5),h=i?(220+530*o)*c:r?(136+290*o)*c:s?7:Ot===1?24*c:Ot===3?0:26*c;if(n.save(),s)for(let f=0;f<h;f++){let[u,d,g,x]=$c[f],m=(u*he+g*e*12+he*.66)%(he*1.83)-he*.5,p=(.05+d*.96)*oe,S=n.createLinearGradient(0,p-oe*.14,0,p+oe*.108);for(let v of[0,.66,1])S.addColorStop(v,Sn(Ni.c[1],v===.66?.109*o:0));n.fillStyle=S,n.fillRect(m-he*.32,p-oe*.16,he*1.07,oe*.276)}else for(let f=0;f<h;f++){let[u,d,g,x,m,p]=$c[f],S=g+.27,v=(d+e*S*(i?.83:r?.067:.042))%1,y=Ge(v*(oe+38)-18),I=Ge(((u*(he+80)+e*(i?-122*S:-21*S)+ue(e*1.64+m*99)*(i?.71:16))%(he+80)+(he+80))%(he+80)-40),C=st(De(v*5,(1-v)*6),0,1),R=1+Ge((x+.04)*(l?2:3));if(i){let E=(.18+m*.32)*(.52+.78*o),w=pr(1.62+g*4);n.fillStyle=Sn(14152959,E);for(let M=0;M<3;M++)n.fillRect(I-M,y+M*w,1+(g>.95),w)}else if(r)n.fillStyle=Sn(16777215,(.54+m*.45)*C),n.fillRect(I,y,R,R),x>.84&&(n.fillRect(I+1,y-2,2,R+4),n.fillRect(I-2,y+1,R+4,2));else if(Ot===0||Ot===2)n.fillStyle=Sn(Ot===0?m>.44?16755649:16775406:m>.45?16298797:15431988,C*(.49+.39*p)*(.97-.71*a)),n.fillRect(I,y,R+1,2),n.fillRect(I+pr(ue(e*3+g*4)*2),y+2,R,R*.71);else if(a>.19&&Ot===1){let E=.55+.39*Ce(3*e+p*39);y=Ge((.41+.56*d)*oe+Ce(e+p*7)*17),n.fillStyle=Sn(16775328,E*a),n.fillRect(I,y,R,R),n.fillStyle=Sn(16770406,E*.31*a),n.fillRect(I-2,y-2,R+4,R+4)}}n.restore()}var na,Fo=-1,Ba,Ur,Bo,D1=[],Pf=[],jc;function L3(){if(jc)return jc;let n=el(96),e=n.getContext("2d"),t=e.createRadialGradient(48,48,0,48,48,48);return t.addColorStop(0,"rgba(255,239,167,1)"),t.addColorStop(.16,"rgba(255,201,91,.88)"),t.addColorStop(.47,"rgba(255,171,59,.41)"),t.addColorStop(.83,"rgba(237,133,53,.09)"),t.addColorStop(1,"rgba(243,148,61,0)"),e.fillStyle=t,e.fillRect(0,0,96,96),jc=new Ca(n),jc}function D3(){let n=L3(),e=[...Mf];for(let i of cn)if(i.entry&&i.cat!=="风景"&&i.cat!=="校门"){let r=i.entry[0],s=i.entry[1];for(let a of ee)e.push([r+a*5,.58,s,7])}if(Be)if(Be===1)for(let i=0;i<10;i++)e.push([ue(i*Fn/10)*36,4,-200+Ce(i*Fn/10)*36,17]);else if(Be===2)for(let i=-2;i<=2;i++)e.push([6,3,i*10,15]);else for(let i=-7;i<=7;i++)e.push([179,4.5,i*6.9,12]);else{for(let i of[-1,0,1])e.push([i*9,3.94,14.5,18],[i*7,1,-102,11]);e.push([0,39.95,2,16],[-51,7,48,15],[-46,26,-414,16])}let t=()=>new Ar({map:n,transparent:!0,blending:bo,depthWrite:!1,toneMapped:!1});Ur=new ks(new Rr,t(),e.length),Bo=new ks(new Rr,t(),e.length);for(let i of[Ur,Bo])i.layers.set(1),i.frustumCulled=!1,ki.add(i);e.forEach(([i,r,s,a=10],o)=>{Bo.setMatrixAt(o,fs.makeRotationX(-re).scale(mn(a*1.69,a*1.69,1)).setPosition(i,.32,s))}),Ur.userData.list=e}function U3(n){let e=wt.night.value;if(na&&dt(Rn)!==Fo){Fo=dt(Rn);let t=0;for(let[i,r,s,a,o]of Wo)for(let l=0;l<2;l++){let c=(l?Fo/720:Fo/60)*Fn,h=Ce(o),f=ue(o);for(let u=0;u<6;u++){let d=(u+1)*a*(l?.088:.125),g=d*ue(c),x=d*Ce(c),m=a*(l?.213:.153);fs.set(m*h,0,.23*f,i+h*g,0,m,0,s+x,-m*f,0,.23*h,r-f*g,0,0,0,1),na.setMatrixAt(t++,fs)}}na.instanceMatrix.needsUpdate=!0}Ur&&(Ur.visible=Bo.visible=e>.03,!(e<.03)&&(Ur.material.opacity=.38*e,Bo.material.opacity=.32*e,Ur.userData.list.forEach(([t,i,r,s=10],a)=>{let o=s*(He?.66:st((ri.top-ri.bottom)/570,.82,2.1));Ur.setMatrixAt(a,fs.makeRotationFromQuaternion(n.quaternion).scale(mn(o,o,1)).setPosition(t,i,r))}),Ur.instanceMatrix.needsUpdate=!0))}function F3(n){let e=Bt(n?[1344632,1546137,2387857]:[Kt,16630845,12337722,16510418,4749718]),t=n?13:6,i=n?3.93:3.44;_(0,0,.56,i,t,1.41,e),_(0,0,1.95,i-.25,n?t-.15:t*.62,n?1.72:1.12,3495537,8),_(0,0,n?3.61:2.97,i-.14,n?t-.11:t*.6,.47,n?Kt:e,6);for(let r of ee){for(let s of ee)_(r*(i*.5-.25),t*.311*s,.02,.72,1.31,1.22,3161414),_(r*(i*.5-.56),t*.51*s,1.12,.66,.22,.61,s===1?16773055:15679270,s>0?4:0,.95);if(n)for(let s=-3;s<=3;s++)_(r*(i*.5-.1),s*1.71,1.87,.31,.24,1.87,Tt)}}function $p(n){let e=Bt([16764576,14658428,15973e3]),t=Bt([16757282,13849673,4688820,2386027,15135189,9270956,15699298]);_(0,0,.83,1.14,.86,1.13,t),_(0,0,1.96,1.02,.93,.91,e),_(0,-.06,2.63,1.16,1.14,.52,4535601),_(0,-.48,2.12,1.12,.29,.67,4600888),_(0,-.55,1.06,.81,.42,.84,Bt([12020291,4211043,13070679]));for(let i of ee)_(i*.65,.07,1,.34,.44,.79,t),_(i*.65,.12,.85,.32,.42,.34,e);_(-.285,0,0,.42,.49,.91,3295582),_(.285,0,0,.42,.49,.91,3295582),n==="walk"&&(_(.71,.36,1.23,.14,.16,2.68,ta),_(0,0,3.64,3.52,3.6,.35,t),_(0,0,3.98,2.63,2.51,.32,t),_(0,0,4.28,1.81,1.73,.21,Tt))}function jp(){_(0,0,.12,5.6,17.6,1.11,kr);for(let n of ee){_(0,n*9.52,.42,4,2,1,7685935),_(0,n*11.03,1,2.5,1.57,.94,kr),_(n*2.65,0,1,.53,18.6,.74,14129485);for(let e of ee)_(n*1.97,e*4,1.1,.43,.43,3.56,7747376)}_(0,0,2,4.51,10.11,2.2,13996105);for(let n=-2;n<=2;n++)_(n*1.28,0,5-n*n*.27,1.32,11,1.11,3559005,5);_(0,0,5.99,.64,11.7,.38,yi);for(let n of ee)for(let e=-2;e<=2;e++)_(2.36*n,e*1.76,2.3,.29,1.26,1.77,16768921,4,.47)}function N3(n=!1){let e=n?16762169:Kt;_(0,0,.08,1.41,2.03,.82,e),_(0,.76,.68,.68,.7,1.12,e),_(0,.95,1.57,.88,.88,.74,e),_(0,1.52,1.72,.55,.72,.29,15962668);for(let t of ee)_(t*.42,1.09,1.96,.17,.17,.21,2965827)}function $s(n,e,t,i,r=Ye(),s=0){let a=0,o=Qi.length,l=[];i();for(let c=1;c<e.length;c++){let[h,f,u=0]=e[c-1],[d,g,x=0]=e[c],m=ut(h-d,f-g);l.push({x:h,z:f,y:u,u:d,v:g,h:x,d:m,a:jn(d-h,g-f),start:a}),a+=m}Pf.push({type:n,path:e,st:o,end:Qi.length,length:a,segments:l,speed:t,offset:r,lane:s})}function Kp(){Pf=[];let n=Qi;Qi=[];for(let[r,s,a,o]of wf)$s("flag",[[r,s,a],[r+.01,s,a]],0,()=>{for(let l=0;l<9;l++)_(-o*(l+.48)*.95,0,-o*5.3,o,.32,o*5.2,l%3?15091241:14040099,8);_(-o*1.62,.19,-o*1.8,.8,.22,.89,16768624,4)});let e=[[[[-124,-673],[113,-673],[172,-662],[260,-661],[480,-661]],[[750,-148],[750,165]],[[201,-639],[201,-165],[205,-132],[205,68]]],[[[-362,106],[376,-25.3]],[[-353,-307],[330,-307]],[[348,-280],[348,-35]]],[[[-252,-5],[-117,-5]],[[219,223],[290,218],[299,166],[299,-45]],[[180,228],[66,241],[-240,245]]],[[[289,-215],[289,296]],[[-254,-152],[-109,-152],[24,-148]],[[126,-102],[126,142]]]][Be];for(let r of e)for(let s=0;s<3;s++)$s("car",r,s===1?14:18.6,()=>F3(s===1),s*.28+.017,1.97);Be||$s("boat",[[171,-470],[172,-290],[160,-119],[170,-10],[166,45]],6.15,jp,.329),Be===3&&$s("boat",[[323,-164],[328,18],[338,239]],7.21,jp,.24);let t=[[[108,6],[110,55]],[[163,-175],[169,-71]],[[115,-44],[131,20]],[[-71,-231],[-42,-216]]][Be];for(let r=0;r<4;r++)$s("duck",t,1.32,()=>N3(r>0),.31-r*.039,r%2===1?-1.38:1.43);let i=vi.filter(r=>!r.deck&&r.type<2&&r.ps.length===2&&ut(r.ps[0][0]-r.ps[1][0],r.ps[0][1]-r.ps[1][1])>53);for(let r=0;r<De(i.length*2,54);r++){let s=i[r%i.length];$s("walk",s.ps,Lt(1.74,3.52),()=>$p("walk"),Ye(),ye(1,s.w/2-1))}if(!Be){let r=vi.filter(s=>s.deck).map(s=>s.ps.map(([a,o],l)=>[a,o,s.deck[l]]));for(let s=0;s<5;s++)$s("walk",[[92,85,.1],...r[0],...r[1].slice(1),[263,74,.1]],2.76,()=>$p("walk"),s*.196,.92)}if(D1=Qi,Ba=hh(Qi),Ba.layers.set(1),ki.add(Ba),Qi=n,Fo=-1,na=null,Wo.length){let r=[];for(let s of Wo)for(let a=0;a<12;a++)r.push(0,0,0,1,1,1,16773313,4,.99,0,0);na=hh(r),na.layers.set(1),ki.add(na)}D3(),U1(0)}function U1(n){if(!Ba||mt)return;let e=D1;for(let t of Pf){let i=t.offset+n*t.speed/(t.length*2);i%=1;let r=i<.5?1:-1,s=(r>0?i:1-i)*t.length*2,a=t.segments.find(m=>s<=m.start+m.d)||t.segments[t.segments.length-1],o=st((s-a.start)/a.d,0,1),l=a.a+(r<0?ke:0),c=Ce(l),h=ue(l),f=ct(a.x,a.u,o)-c*t.lane,u=ct(a.z,a.v,o)+h*t.lane,d=ct(a.y,a.h,o),g=t.type==="walk",x=t.type==="flag";g&&(d+=at(ue(n*t.speed*2.78+s*.002))*.138),x&&(c=1,h=0,l=0),He&&!x&&ut(f-He.x,u-He.z)<(g?1.55:7.14)&&at(d-He.y)<3&&(d-=25);for(let m=t.st;m<t.end;m+=11){let p=(m-t.st)/11,S=e[m],v=e[m+1],y=e[m+2],I=e[m+3],C=e[m+4],R=e[m+5];g&&p>=12&&ht!==2&&(I=C=R=1e-4,y=-1),g&&(p===10||p===11)&&(v+=(p===10?.35:-.35)*ue(n*t.speed*3.44)),x&&(v+=.93*ue(n*4.84+S*.69)*De(1,-S*.25),y+=.43*ue(n*3.9+S*.76));let E=e[m+9]+l,w=Ce(E),M=ue(E);fs.set(I*w,0,C*M,f+c*S+h*v,0,R,0,d+y,-I*M,0,C*w,u-h*S+c*v,0,0,0,1),Ba.setMatrixAt(m/11,fs)}}Ba.instanceMatrix.needsUpdate=!0}var dh,Ct=null,Zn="",oi="",zi="start",Un=!1,In=0;function z3(){let n=[],e=[],t=(l,c,h)=>{let f=e.findIndex(u=>at(l-u.x)<.7&&at(c-u.z)<.7&&at(h-u.y)<1.05);return f>=0?f:(e.push({x:l,z:c,y:h,adj:[]}),e.length-1)},i=(l,c)=>[l.x+l.dx*c,l.z+l.dz*c,ct(l.y,l.b,c)];function r(l,c){let h=st(c,0,1),f=t(...i(l,h));return l.pts.push([h,f]),f}for(let l of vi)for(let c=1;c<l.ps.length;c++){let[h,f]=l.ps[c-1],[u,d]=l.ps[c],g=l.deck?.[c-1]||0,x=l.deck?.[c]||0;if(ut(h-u,f-d)<.001)continue;let m={x:h,z:f,y:g,b:x,dx:u-h,dz:d-f,pts:[],kind:l.type};r(m,0),r(m,1),n.push(m)}for(let[l,c]of n.entries())for(let h of n.slice(0,l)){let f=c.dx*h.dz-c.dz*h.dx;if(at(f)<1e-5)continue;let u=h.x-c.x,d=h.z-c.z,g=(u*h.dz-d*h.dx)/f,x=(u*c.dz-d*c.dx)/f;g<-3e-4||g>1.0003||x<-3e-4||x>1.0003||at(ct(c.y,c.b,g)-ct(h.y,h.b,x))>.95||(r(c,g),r(h,x))}for(let l of cn){let[c,h]=l.entry||[l.x,l.z],f=1/0,u,d=0;for(let g of n){let x=st(((c-g.x)*g.dx+(h-g.z)*g.dz)/(g.dx*g.dx+g.dz*g.dz),0,1),[m,p,S]=i(g,x),v=ut(m-c,p-h)+S*.01;v<f&&(u=g,f=v,d=x)}l.node=r(u,d)}for(let l of n){l.pts.sort((c,h)=>c[0]-h[0]);for(let c=1;c<l.pts.length;c++){let h=l.pts[c-1][1],f=l.pts[c][1],u=e[h],d=e[f];if(h===f)continue;let g=ut(u.x-d.x,u.z-d.z,u.y-d.y);u.adj.push([f,g,l.kind]),d.adj.push([h,g,l.kind])}}function s(l){let c=e.length,h=new Float64Array(c).fill(1/0),f=new Int32Array(c).fill(-1),u=[l];for(h[l]=0;u.length;){let d=u.pop(),g=e[d];for(let[x,m,p]of g.adj){let S=h[d]+m*(p===2?1.08:1);S+1e-5<h[x]&&(h[x]=S,f[x]=d,u.push(x))}}return f}let a={};for(let l of cn)a[l.id]=s(l.node);function o(l,c){if(!Ht[l]||!Ht[c]||l===c)return null;let h=[],f=Ht[c].node,u=a[l];for(;f>=0&&h.length<e.length&&(h.push(e[f]),f!==Ht[l].node);)f=u[f];if(f<0)return null;h.reverse();let d=[],g=0;for(let x=0;x<h.length;x++){let{x:m,z:p,y:S}=h[x],v=d[d.length-1];v&&(g+=ut(m-v.x,p-v.z,S-v.y)),d.push({x:m,z:p,y:S,d:g})}return g<.001?null:{pts:d,from:l,to:c,length:g,meters:Ge(g*Le.scale/5)*5,seconds:st(g/22,8,54)}}dh={nodes:e,lines:n,pair:o}}function Lf(n){let{pts:e,length:t}=Ct;n=st(n,0,t);let i=1;for(;i<e.length-1&&e[i].d<n;)i++;let r=e[i-1],s=e[i],a=st((n-r.d)/(s.d-r.d||1),0,1);return{x:ct(r.x,s.x,a),z:ct(r.z,s.z,a),y:ct(r.y,s.y,a),a:jn(s.x-r.x,s.z-r.z)}}function F1(n,e){if(!Ct)return;let t=Ct.pts.map(l=>Zo(l.x,l.z,l.y+1.21)),i=t[0],r=t[t.length-1],s=st(3.35*oe/lt.span,4,8),a=(l,c,h)=>{n.strokeStyle=l,n.lineWidth=c,n.beginPath(),n.moveTo(...i);for(let f of t.slice(1))n.lineTo(...f);n.setLineDash(h||[]),n.stroke()};n.save(),n.lineJoin="round",n.lineCap="round",a("#163f3a80",s+5),a("#fffce8",s+3),a("#08776e",s),n.lineDashOffset=-e*18,a("#f9d273",s*.42,[s*.71,14.3]),n.setLineDash([]);function o([l,c],h,f){n.beginPath(),n.fillStyle=f,n.strokeStyle="#fffdea",n.lineWidth=2.6,n.arc(l,c,11.7,0,Fn),n.fill(),n.stroke(),n.fillStyle="white",n.font='bold 12px "Microsoft YaHei",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(h,l,c+.6)}if(o(i,"起","#11665c"),o(r,"终","#cc5737"),Un||In>0&&In<1){let l=Lf(In*Ct.length),[c,h]=Zo(l.x,l.z,l.y+1.54);n.fillStyle="#1431394f",n.beginPath(),n.ellipse(c,h,10,5,0,0,Fn),n.fill();let f=fn()?2.55:3,u=["  oooo  "," oyyyyoo"," ooddffd"," oddffdf","  cfff  "," eccccc ","fceebecf","ffeybeff","  dddd  ","  d  d  "," rr  rr "],d={o:"#954730",y:"#ffbc22",d:"#263443",f:"#ffdfab",e:"#cc6c24",b:"#fff5b8",r:"#934337",c:"#28796d"};u.forEach((g,x)=>{for(let m=0;m<g.length;m++){if(g[m]===" ")continue;let p=x>8&&Un?(m>3?1:-1)*Ge(ue(e*10)):0;n.fillStyle=d[g[m]],n.fillRect(Ge(c+(m-4)*f),Ge(h+(x-11)*f+p),pr(f),pr(f))}})}n.restore()}function k3(n){if(!Un||!Ct)return;In=st(In+n/Ct.seconds,0,1);let e=Lf(In*Ct.length);if(!gn){let i=ph({...lt,x:e.x,z:e.z,y:e.y+3});for(let r of["x","y","z"])lt[r]=ct(lt[r],i[r],1-Math.exp(-7.4*n))}Rt=!0;let t=z("routeFill");t&&(t.style.width=In*100+"%"),In>=1&&(Un=!1,Hr(),ln("到了 · "+Ht[Ct.to].name))}var lt={x:0,z:0,y:0,span:720,angle:-.7,elev:.658},gn=null,pt="home",nh=!0,ih=!0,za=!1,wn="",Yo="",tt="",Lo=!1,un=!1;var Qp=0;var Ln={},xi=new Map,js=null;var Vo="";var O3=0,Gt=[{id:"tcz",name:"天赐庄",address:"十梓街 1 号",angle:-.945,elev:.615,main:"clock",quick:[["clock","钟楼"],["arch","东吴门"],["pagoda","文星阁"],["fangta","方塔食堂"],["bridge","东吴桥"],["ling","凌云楼"]],route:["clock","ling"],stroll:["arch","clock","jing","law","zun","pagoda","fangta","zongheng","main7","bridge","ling","nfield"]},{id:"dsh",name:"独墅湖",address:"仁爱路 199 号",angle:-.648,elev:.667,main:"bing",quick:[["bing","炳麟馆"],["dArch","东吴门"],["enling","恩玲中心"],["arena","文体中心"],["dFood","食堂"]],route:["dGate","arena"],stroll:["dArch","bing","dGreen","enling","dClock","water","piano","arena"]},{id:"ych",name:"阳澄湖",address:"济学路 8 号",angle:-.856,elev:.658,main:"ylib",quick:[["yGate","校门"],["yOne","一教"],["ylib","图书馆"],["yField","操场"],["yLake","湖畔"]],route:["yGate","ylib"],stroll:["yGate","avenue","yOne","ylib","yLake","traffic","yField"]},{id:"wl",name:"未来",address:"久泳西路 1 号",angle:.874,elev:.66,main:"futureCenter",quick:[["fArch","东吴门"],["futureCenter","双塔"],["teach","教学中心"],["newClock","钟楼"],["fField","操场"]],route:["fgate","futureCenter"],stroll:["fGate","fArch","arcade","futureCenter","exchange","teach","fField","newClock"]}];function Zo(n,e,t=0,i=lt){let r=i.angle,s=i.elev,a=n-i.x,o=e-i.z,l=oe/i.span;return[he*.5+(a*Ce(r)-o*ue(r))*l,oe*.5+((a*ue(r)+o*Ce(r))*ue(s)-(t-i.y)*Ce(s))*l]}function bs(n,e,t){let i=n.span/oe,r=n.angle,s=t/ye(.16,ue(n.elev));return n.x-=i*(e*Ce(r)+s*ue(r)),n.z-=i*(-e*ue(r)+s*Ce(r)),n}function ph(n){let e=z("drawer"),t=he/2,i=oe/2;if(!e||e.hidden||un)return n;let r=e.getBoundingClientRect();return fn()&&oe>=he?i=(r.top+De(125,oe*.17))/2:(t=(he+r.right-64)/2,i=oe*.52),bs(n,t-he/2,i-oe/2)}function B3(){return ye((Be?1080:1630)*oe/he,Be?990:1470)*1.34}function tl(n){let{cx:e,cz:t}=Le;return n.span=st(n.span,34,B3()),n.elev=st(n.elev,.155,1.5699),n.x=st(n.x,e-(Be?600:865),e+(Be?600:865)),n.z=st(n.z,t-(Be?560:848),t+(Be?560:848)),n}function Df(n,e,t,i=!1,r=!1){let s=1/0,a=-1/0,o=1/0,l=-1/0;for(let[S,v,y=0]of n){let I=S*Ce(e)-v*ue(e),C=(S*ue(e)+v*Ce(e))*ue(t)-y*Ce(t);s=De(s,I),a=ye(a,I),o=De(o,C),l=ye(l,C)}let c=(s+a)*.5,h=(o+l)*.5/ue(t),f=2*De(100,he*.079),u=st(oe*.13,93,122),d=oe-st(oe*.145,110,132),g=f*.5,x=he-g;if(fn()&&oe>=he?(g=10,x=he-14,u=158,d=oe-151,z("clockPanel").hidden?(tt==="plan"||tt==="browse")&&(d=z("drawer").getBoundingClientRect().top-7,u=De(156,d*.39)):(d=z("clockPanel").getBoundingClientRect().top-7,u=De(156,d*.39))):oe<677&&(u=oe<481?44:73,d=oe-(oe<481?65:79)),un&&(g=u=12,x=he-12,d=oe-12),i&&tt==="plan"&&!un){let S=z("drawer").getBoundingClientRect();fn()&&oe>=he?(d=S.top-20,x=he-34,u=144):(g=S.right+24,x=he-70,u=ye(122,u))}d-u<145&&(d>120&&fn()&&oe>=he?u=60:(u=oe*.2,d=oe*.84)),x-g<156&&(g=he*.05,x=he*.93);let m=ye((a-s)*oe/(x-g),(l-o)*oe/(d-u))*(i?1.238:1.015),p={x:c*Ce(e)+h*ue(e),z:-c*ue(e)+h*Ce(e),y:0,span:ye(i?145:196,m),angle:e,elev:t};return fn()&&!i&&he/oe<.79&&!r&&!un&&z("clockPanel").hidden&&!tt&&(p.span/=1.014),tl(bs(p,(x+g-he)*.5,(u+d-oe)*.5))}function bi(n=!1){mt&&(n=!1);let e=Gt[Be],t=Le.border.flatMap(([i,r])=>[[i,r,-12.4],[i,r,8]]);return Df(t,n?0:e.angle,n?1.5698:!mt&&fn()&&oe>he*1.2?.853:e.elev,!1,n)}function nl(n,e=0){if(mt){let i=Gt[Be];return ph({x:n.x,z:n.z,y:ye(2,n.h*.34),span:ye(193,n.size*1.28)*(fn()&&oe>he?1.63:1),angle:i.angle,elev:i.elev})}let t={x:n.x,z:n.z,y:ye(2,n.h*.368),span:n.size,angle:n.angle+e*ke*.5,elev:n.elev};return fn()&&oe>=he?t.span*=st(oe/he*.84,1.38,2.5):tt&&he<1120&&(t.span*=1.13),ph(t)}function Qt(n,e=710,t="free"){tl(n),pt=t;let i=n.angle-lt.angle;n.angle=lt.angle+jn(ue(i),Ce(i)),mt&&(n.angle=Gt[Be].angle,n.elev=Gt[Be].elev),e<=0||cs?(Object.assign(lt,n),gn=null):gn={from:{...lt},to:n,t0:performance.now(),ms:e},Rt=!0}function V3(n){if(!gn)return;let{from:e,to:t,t0:i,ms:r}=gn,s=st((n-i)/r,0,1),a=l1(s);for(let c of["x","y","z","angle","elev"])lt[c]=ct(e[c],t[c],a);let o=ut(e.x-t.x,e.z-t.z),l=ye(0,o*.49-De(e.span,t.span)*.52);lt.span=Math.exp(ct(Math.log(e.span),Math.log(t.span),a))+ue(a*ke)*l,s>=1&&(Object.assign(lt,t),gn=null),Rt=!0}function N1(){if(He)return;z("atlas").classList.toggle("closeup",lt.span<De(504,880*oe/he)||pt==="route"||pt==="follow"||pt==="focus");let{x:n,z:e,y:t,span:i,angle:r,elev:s}=lt,a=i*.5,o=a*he/oe;ri.left=-o,ri.right=o,ri.top=a,ri.bottom=-a,ri.position.set(n+ue(r)*Ce(s)*1540,t+ue(s)*1540,e+Ce(r)*Ce(s)*1540),ri.lookAt(n,t,e),ri.updateProjectionMatrix(),ri.updateMatrixWorld(),z("compass").style.transform="rotate("+(r*180/ke).toFixed(2)+"deg)";let l=oe/i/Le.scale,c=[5,10,20,25,50,100,200,250,500,1e3].reduce((h,f)=>at(h*l-60)<at(f*l-60)?h:f);z("scale").style.width=ye(37,c*l)+"px",z("scale").firstChild.textContent=c+" 米"}function Kc(n,e,t=4){return n[0]<e[2]+t&&n[2]+t>e[0]&&n[1]<e[3]+t&&n[3]+t>e[1]}function H3(){let n=z("tags");n.replaceChildren();for(let e of cn){let t=document.createElement("button");t.type="button",t.textContent=e.short,t.className="tag"+(e.cat==="校门"?" bar":""),t.title=e.name,t.dataset.pin=e.id,t.setAttribute("aria-label",e.name),n.append(t),e.el=t,t.addEventListener("pointerenter",i=>{i.pointerType==="mouse"&&!xi.size&&(Vo=e.id,ha(e.id))}),t.addEventListener("pointerleave",()=>{Vo===e.id&&(Vo="",ha(""))})}z1()}function z1(){for(let n of cn)n.el.hidden=!1,n.el.classList.remove("side");for(let n of cn)n.w=n.el.offsetWidth,n.lh=n.el.offsetHeight}function G3(){let n=Be===0&&pt==="area"&&Bi==="fangta",e=un||tt==="plan"&&!!Ct,t=fn(),i=t?n?10:7:he<1101?12:15;if(e){z("tags").style.visibility="hidden";return}z("tags").style.visibility="";let r=[];for(let c of aa("#hud>:not(#tags):not([hidden])")){if(c.id==="conditions")continue;let h=c.getBoundingClientRect();h.width>1&&r.push([h.left,h.top,h.right,h.bottom])}for(let c of aa("#conditions .settingRow")){let h=c.getBoundingClientRect();h.width>0&&r.push([h.left,h.top,h.right,h.bottom])}let s=[...r],a=[],o=0;for(let c of cn){let h=c.id===wn||c.id===Yo;if((c.cat==="校门"?!ih:!nh)&&tt!=="plan")continue;let u=oe/lt.span,d=ye(c.h,c.peak-.4,1),[g,x]=Zo(c.x,c.z,d),m=t?8:12;if(g<0||g>he||x<0||x>oe+20)continue;let p=Ge(g-c.w*.5),S=Ge(x-c.lh-m),v=[p,S,p+c.w,S+c.lh+m*.51],y=n&&!gn&&!mt&&u<2.62&&["new5","b13","b14","b15"].includes(c.id)&&g>=c.w+17;y&&(x=Zo(c.x,c.z,d*.83)[1],m=st(Ge(g-c.w-9),8,43),p=Ge(g-c.w-m),S=Ge(x-9.5),v=[p,S,g,S+19]);let I=c.id===wn?1:c.id===Yo?2:0,C=h?-100:c.rank+(c.id===Gt[Be].main?-6:0)+ut((g-he*.5)/he,(x-oe*.5)/oe)*.35;n&&H1(c,"fangta")&&!h&&(C-=14),wn===c.id&&pt==="focus"&&tt==="detail"&&lt.span<280&&(C=-102),a.push({p:c,r:v,a:p,b:S,priority:C,hot:I,x:g,y:x,stem:m,side:y})}a.sort((c,h)=>c.priority-h.priority);let l=new Set;for(let{p:c,r:h,a:f,b:u,priority:d,hot:g,x,y:m,stem:p,side:S}of a)if(!(o>=i&&!g)&&!(t&&lt.span>620&&c.rank>1&&!g)&&!(h[0]<7||h[2]>he-7||h[1]<6||h[3]>oe-4)){if(s.some(v=>Kc(v,h,S?1:t?5:8))){if(S||!g&&c.rank>1&&!(n&&d<0)||s.some(I=>Kc(I,[x-4,m-5,x+4,m+1],2)))continue;let v=t?13:17,y=!1;for(let I of[v,v*2]){let C=[h[0],h[1]-I,h[2],h[3]-I];if(C[1]>5&&!s.some(R=>Kc(R,C,t?4:7)||Kc(R,[x-1,C[3],x+1,m],2))){h=C,u-=I,p+=I,y=!0;break}}if(!y)continue}l.add(c),s.push(h),o++,c.el.classList.toggle("side",S),c.el.style.setProperty("--stem",p+"px"),c.el.style.transform="translate("+f+"px,"+u+"px)",c.el.classList.toggle("hot",!!g)}for(let c of cn)c.el.hidden=!l.has(c)}function k1(n,e){let{angle:t,elev:i,x:r,z:s,y:a,span:o}=lt,l=Ce(t),c=ue(t),h=(n-he*.5)*o/oe,f=(e-oe*.5)*o/(oe*ue(i)),u=r+l*h+c*f,d=s-c*h+l*f,g=c*Ce(i)/ue(i),x=l*Ce(i)/ue(i),m=-1/0,p="";function S(v,y){let[I,C,R,E,w,M,P,H]=y,N=(u-I)*P-(d-C)*H,W=(u-I)*H+(d-C)*P,$=g*P-x*H||1e-9,X=g*H+x*P||1e-9,ne=(E-N)/$,G=(-E-N)/$,ce=(w-W)/X,_e=(-w-W)/X,Pe=ye(De(ne,G),De(ce,_e),R-a),$e=De(ye(ne,G),ye(ce,_e),R+M-a);$e>=Pe&&$e>m&&(m=$e,p=v)}for(let v of cn){if(!v.boxes)continue;if(!v.lims){let N=1/0,W=-1/0,$=1/0,X=-1/0,ne=0;for(let[G,ce,_e,Pe,$e,Ft,Z,le]of v.boxes){let Re=at(Z)*Pe+at(le)*$e,de=at(le)*Pe+at(Z)*$e;N=De(N,G-Re),W=ye(W,G+Re),$=De($,ce-de),X=ye(X,ce+de),ne=ye(ne,_e+Ft)}v.lims=[N,W,$,X,ne]}let[y,I,C,R,E]=v.lims,w=u-g*a,M=d-x*a,P=w+g*E,H=M+x*E;if(!(ye(w,P)<y||De(w,P)>I||ye(M,H)<C||De(M,H)>R))for(let N of v.boxes)S(v.id,N)}for(let v of wh)S(v.id,[v.x,v.z,v.y,v.w/2,v.d/2,v.h,Ce(v.a),ue(v.a)]);return p}function ha(n){n!==Yo&&(Yo=n,wt.pickID.value=Ht?.[n]?.num||-1,kt.classList.toggle("on",!!n),Rt=!0)}function Rh(){Un&&(Un=!1,Hr()),Ms&&Si(),gn=null,pt="free",ha("")}function Jo(n,e=he/2,t=oe/2,i=!1){let r=gn?.zoom?{...gn.to}:{...lt};Rh();let s=tl({...r,span:r.span*n}),a=r.span/s.span-1;bs(s,-(e-he/2)*a,-(t-oe/2)*a),Qt(s,i?0:144),gn&&(gn.zoom=!0)}function W3(n){if(He){Tv(n);return}if(n.button>2)return;z("clockPanel").hidden||Mi();let e=n.target.closest(".tag")?.dataset.pin||"",{clientX:t,clientY:i,pointerId:r}=n;xi.size===0?Ln={x:t,y:i,px:t,py:i,moved:!1,pan:mt||za||n.button!==0||n.ctrlKey||n.shiftKey,pin:e,t:performance.now()}:Ln.moved=!0,xi.set(r,[t,i]),kt.setPointerCapture(r),kt.classList.add("drag"),n.button===2&&n.preventDefault()}function e1(){let[[n,e],[t,i]]=[...xi.values()];return[ye(4,ut(t-n,i-e)),(n+t)/2,(e+i)/2,jn(i-e,t-n)]}function X3(n){if(He){Ev(n);return}let e=n.clientX,t=n.clientY;if(!xi.has(n.pointerId)){!gn&&!xi.size&&n.pointerType==="mouse"&&performance.now()-Qp>34&&(ha(k1(e,t)),Qp=performance.now());return}n.preventDefault();let i=xi.size>=2,r=i&&e1();if(xi.set(n.pointerId,[e,t]),!(!Ln.moved&&ut(e-Ln.x,t-Ln.y)<4.66)){if(Ln.moved=!0,Rh(),i){let s=e1();Jo(r[0]/s[0],s[1],s[2],!0),bs(lt,s[1]-r[1],s[2]-r[2]),mt||(lt.angle+=jn(ue(s[3]-r[3]),Ce(s[3]-r[3])))}else{let s=e-Ln.px,a=t-Ln.py;Ln.pan?bs(lt,s,a):(lt.angle-=s*.00632,lt.elev+=a*.00468)}Ln.px=e,Ln.py=t,tl(lt),Rt=!0}}function q3(n){if(He){Av(n);return}if(xi.has(n.pointerId)){if(xi.delete(n.pointerId),xi.size){[Ln.px,Ln.py]=[...xi.values()][0],Ln.moved=!0,Ln.pan=!0;return}if(kt.classList.remove("drag"),!Ln.moved&&n.type==="pointerup"&&n.button===0){let e=Ln.pin||k1(n.clientX,n.clientY);e?(qa(e),js=null):js&&performance.now()-js.t<340&&ut(js.x-n.clientX,js.y-n.clientY)<28?(Jo(.59,n.clientX,n.clientY),js=null):(js={t:performance.now(),x:n.clientX,y:n.clientY},tt&&tt!=="plan"&&$n(!0))}}}function Y3(){for(let n of[kt,z("tags")])n.addEventListener("contextmenu",e=>e.preventDefault()),n.addEventListener("wheel",e=>{if(e.preventDefault(),He)return;let t=st(e.deltaY*(e.deltaMode===1?22:1),-200,200);Jo(Math.exp(t*(e.ctrlKey?.0061:.00169)),e.clientX,e.clientY)},{passive:!1}),n.addEventListener("pointerdown",W3);kt.addEventListener("pointermove",X3,{passive:!1});for(let n of["pointerup","pointercancel","lostpointercapture"])kt.addEventListener(n,q3);kt.addEventListener("pointerleave",()=>{xi.size||ha("")}),z("tags").addEventListener("click",n=>{let e=n.target.closest(".tag")?.dataset.pin;n.detail===0&&e&&qa(e)}),window.addEventListener("keydown",n=>{if(He){Cv(n);return}if(n.key==="Escape"){n.preventDefault(),rv();return}if(n.altKey||n.ctrlKey||n.metaKey||n.target.matches("input,select,textarea")||!z("shade").hidden||n.key===" "&&n.target.closest("button,a")&&n.target.matches(":focus-visible"))return;let e=n.key.toLowerCase(),t={"?":"help","/":"browse",f:"full",p:"plan",v:"roam",h:"quiet",r:"home",m:"pan",b:"labels",g:"gates",n:"north",t:"clock",k:"snap","=":"plus","+":"plus","-":"minus"," ":"cycle"}[e];if(t){n.preventDefault(),Ss(t);return}if(["1","2","3","4"].includes(e)){Nf(Number(e)-1);return}if(e==="j"&&I1((Ot+1)%4),e==="l"&&R1((sh+1)%4),e.startsWith("arrow")||["w","a","s","d"].includes(e)){n.preventDefault(),Rh();let i=e==="arrowleft"||e==="a"?-1:e==="arrowright"||e==="d"?1:0,r=e==="arrowup"||e==="w"?-1:e==="arrowdown"||e==="s"?1:0;za||n.shiftKey||mt||e.length===1?bs(lt,-i*35,-r*35):(lt.angle+=i*.089,lt.elev-=r*.064),tl(lt),Rt=!0}})}var Z3={step:'<circle cx="13" cy="4" r="2"/><path d="m5 12 3-3 4-1 3 4 4 1M12 8l-2 6 4 3 2 5m-6-8-2 4-4 3"/>',student:'<circle cx="12" cy="5" r="3"/><path d="M5 18v-4q0-4 4-4h6q4 0 4 4v4M9 10v12h6V10M9 16h6"/>',target:'<path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5"/><circle cx="12" cy="12" r="3.4"/>',link:'<path d="M9 16H7a5 5 0 1 1 0-10h2m6 0h2a5 5 0 1 1 0 10h-2M8 11h8" transform="rotate(-40 12 12)"/>',route:'<circle cx="5" cy="18" r="2.7"/><circle cx="18" cy="5" r="2.7"/><path d="M8 18h9.2c4.4 0 4.4-6 0-6H7C2.5 12 2.5 5 7 5h8"/>',house:'<path d="M3 21h18M5 21V4l10-2v19m1-13 4 2v11M8 7h1m2-1h1m-4 5h1m2-1h1M8 15h1m2-1h1M9 21v-3h2v3"/>',list:'<path d="M3 20h18M4 20V7l8-4 8 4v13M2 7h20M7 10h10M7 13h10M7 16h6"/>',gate:'<path d="M2 5h20M6 3h12M4 21V6m16 15V6M8 21V9h8v12M2 21h5m10 0h5M4 16a2 2 0 0 1 4 0m8 0a2 2 0 0 1 4 0M8 14a4 4 0 0 1 8 0"/>',full:'<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>',shrink:'<path d="M3 9h6V4m6 0v5h6M3 15h6v5m6 0v-5h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',down:'<path d="m6 9 6 6 6-6"/>',move:'<path d="M2 12h20M12 2v20M9 5l3-3 3 3m0 14-3 3-3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',home:'<path d="m2.5 11 9.5-8 9.5 8M5 10v10h5v-6h4v6h5V10"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 0 1 6 0c0 3-3 2.6-3 5m0 3v.1"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',x:'<path d="M6 6l12 12M6 18 18 6"/>',right:'<path d="m9 6 6 6-6 6"/>',back:'<path d="M20 12H4m6 6-6-6 6-6"/>',swap:'<path d="M7 21V3L3 7m14-4v18l4-4"/>',search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',pin:'<path d="M20 10c0 5.6-8 12-8 12S4 15.6 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',stop:'<path stroke-width="3.8" d="M8 5v14M16 5v14"/>',play:'<path d="m6 4 14 8-14 8Z" fill="currentColor"/>',redo:'<path d="M4 12a8 8 0 1 0 2.5-5.9L4 9m0-5v5h5"/>',expand:'<path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/>',rise:'<path d="M2 16h20M5 20h14M6.7 13.3a5.5 5.5 0 0 1 10.6 0M12 2v4m-3-1 3-3 3 3M2 11l2 1m16 0 2-1M5 6l1.5 1.6M19 6l-1.5 1.6"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.7 1.7m12.6 12.6L20 20M4 20l1.7-1.7M18.3 5.7 20 4"/>',set:'<path d="M2 16h20M5 20h14M6.5 14v-.4a5.5 5.5 0 1 1 11 0v.4M12 1v4m-3-2 3 3 3-3M2 11l2 1m16 0 2-1M5 6l1.5 1.6M19 6l-1.5 1.6"/>',moon:'<path d="M20.3 15.8a8.8 8.8 0 1 1-12-12A8.9 8.9 0 0 0 20.3 15.8ZM16 3v6m-3-3h6m2 4v2m-1-1h2"/>',weather:'<path d="M6 12a5 5 0 1 1 9-4M8 3V1m-5 3-1-1m1 6H1m15-5 2-1"/><path d="M8 20a3.6 3.6 0 0 1-.6-7.1A5.3 5.3 0 0 1 17.7 12 4 4 0 1 1 18 20Z"/>',cloud:'<path d="M6 18a4.4 4.4 0 0 1-.55-8.77A6.8 6.8 0 0 1 18.75 10a4.1 4.1 0 0 1-.85 8Z"/>',rain:'<path d="M12 2v2M2 13a10 9 0 0 1 20 0c-3-2.6-5-2.6-7.2-.1q-2.8-3-5.7 0Q6 9.4 2 13Zm10-9c-2.1 2-3 4-3 8m3-8c2 2 3 4 3 8m-3 0v7a2.4 2.4 0 0 0 4.8 0"/>',drop:'<path d="M5 14c0-4 7-12 7-12s7 8 7 12a7 7 0 0 1-14 0Z"/>',fog:'<path d="M4 5h12M2 10h8m4 0h7m-14 5h15M4 20h10m4 0h2"/>',snow:'<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m0 16-3-3-3 3M3.6 10.4l4-1.2-.71-4.1M17 19l-.6-4.1 4-1.24M3.5 13.7l4.1 1.1L7 19m10-14-.6 4.1 4 1.24"/>',petal:'<g stroke="none" fill="#f28f9b"><circle cx="12" cy="6" r="4.6"/><circle cx="5.9" cy="10" r="4.52"/><circle cx="8.38" cy="17.15" r="4.6"/><circle cx="15.76" cy="17.15" r="4.6"/><circle cx="18.1" cy="10" r="4.52"/><circle cx="12" cy="12" r="2.5" fill="#ffdc64"/></g>',leaf:'<path stroke="none" fill="#4c9764" d="M2 21C7 17 3 9 13 6q7-2 8-5 2 18-11 18 4-3 6-9-4 6-14 11"/>',maple:'<path stroke="none" fill="#d9792c" d="M11 20v-4L1 13l4-1-3-6 6 3-1-5 3 2 2-6 2 6 3-2-1 5 6-3-3 6 4 1-10 3v4Z"/>'},ir=(n,e=18)=>'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(Z3[n]||"")+"</svg>";function J3(n=document){n.querySelectorAll("i[data-i]").forEach(e=>{e.innerHTML=ir(e.dataset.i),e.removeAttribute("data-i")})}function O1(n){return'<canvas class="miniArt" data-art="'+n+'"></canvas>'}function Uf(n=document){n.querySelectorAll("canvas[data-art]").forEach(e=>$3(e,e.dataset.art))}function $3(n,e){n.width=34,n.height=24;let t=n.getContext("2d"),i=(E,w,M,P,H)=>{t.fillStyle="#"+H,t.fillRect(E,w,M,P)},r="274648",s="445763",a="694436",o="975435",l="ffedae",c="d8743d",h="f4a728",f="e6aa5e",u="fff4cc",d="6bb4c2",g="357082",x="234958";function m(E,w,M=0){let[P,H,N]=[["568237","87b746","cdd44a"],["cc6934","ffa524","ffdb46"],["477438","67a34b","a4c652"],["b5462b","e16b32","ffa645"]][M];i(E,w-4,1,5,a),i(E-3,w-6,7,4,P),i(E-2,w-8,5,7,P),i(E-3,w-7,6,4,H),i(E-2,w-9,4,6,H),i(E-2,w-8,3,3,N),i(E-1,w-9,3,2,N)}function p(E,w,M,P=1,H=r,N=3){for(let W=0;W<M;W++)for(let $=0;$<P;$++)i(E+W*N,w+$*4,2,3,H)}function S(E,w,M,P,H=f,N=c,W=r){i(E+1,w+1,M,P,a),i(E,w,M,P,H),i(E,w,M,1,l),i(E-1,w-2,M+2,2,N),i(E+2,w-3,M-4,1,N);for(let $=0;$<dt((P-1)/4);$++)p(E+1,w+1+$*4,dt((M-1)/3),1,W)}function v(E,w,M,P,H){i(E,w,M,H,P),i(E+1,w-2,M-2,2,P)}function y(){i(1,21,32,1,"b0bc6a"),i(4,22,26,1,"567449"),i(6,23,22,1,"c78847"),i(2,20,30,1,"769944")}function I(E,w){i(E-2,w-1,5,3,u),i(E-1,w-2,3,5,u),i(E,w-1,1,2,r),i(E+1,w-1,1,1,r)}function C(E,w,M,P,H=g){i(E,w,M,P,x),i(E+1,w,M-3,P-1,H);for(let N=0;N<P-1;N+=3)i(E-1,w+N,M+1,1,"caddcf"),i(E+1,w+N+1,2,1,d)}switch(y(),e){case"logo":case"clock":case"newClock":i(16,2,1,7,a),i(17,1,5,2,"ed5240"),i(22,2,1,1,"cc422c"),i(13,5,9,10,a),i(13,5,7,9,"de8448"),i(12,4,10,1,"edcf8c");for(let E of[13,16,19])i(E,3,1,1,"b76d42");I(16,8),S(5,13,24,8,"df8b51",e==="newClock"?c:h),i(6,11,22,1,"ffdc57"),i(6,14,5,6,c),i(6,15,5,4,l),i(7,15,3,4,r),i(8,16,1,1,u),i(12,13,11,1,"b85532"),i(12,17,11,1,"ffdb90"),p(13,14,3),p(13,18,3),m(29,21,2),m(4,21,1),e==="logo"&&(m(5,16,1),i(13,21,9,1,"efc894"),i(15,22,6,1,"f0d7a5"));break;case"arch":case"dArch":case"fArch":m(4,21,2),m(29,21,1),i(3,11,29,10,"ac9971"),i(3,10,28,10,"edcf91"),i(3,10,28,1,u),i(10,5,15,16,"c4945f"),i(10,5,14,16,u),i(10,4,16,1,"886444"),i(9,5,16,1,"ffe7aa");for(let E of[13,15,17,19])i(E,7,1,2,a);v(13,13,8,r,8),v(5,15,4,r,6),v(25,15,4,r,6),i(14,12,6,1,g),i(11,21,12,1,f);break;case"pagoda":m(6,21,2),m(27,21,1),i(12,6,11,15,"bfac82"),i(12,6,9,15,u),i(16,1,2,4,r),i(8,4,18,2,r),i(12,3,10,2,s),i(10,6,14,1,x),i(7,3,2,2,r),i(25,3,2,2,r),i(12,10,10,1,"d7bc91"),i(16,8,2,2,r),i(16,12,2,2,r),i(8,15,18,2,x),i(11,14,12,1,s),i(6,17,20,4,u),i(14,17,6,4,a),i(7,14,1,2,s),i(26,14,1,2,s);break;case"bridge":i(0,20,34,2,"439ba3"),i(3,22,28,1,"83c7b9"),i(22,20,6,1,u),m(5,19,1),m(28,19,2);for(let E=0;E<3;E++){let w=28-E*4;i(3+2*E,10-E,w,2,"9b794f")}for(let E=0;E<3;E++){let w=E*9+4;i(w,13,7,6,s),i(w+1,11,5,3,r),i(w+1,15,5,4,d),i(w+2,14,3,1,d)}i(1,12,32,2,a),i(1,11,32,1,l),i(14,6,6,2,c),i(11,10,12,1,f);break;case"ling":case"dClock":m(5,21),C(11,6,12,15,e==="ling"?"7b967a":"595659"),e==="ling"?(i(10,5,14,1,"b34234"),i(12,4,10,1,c),i(14,3,6,1,c),i(16,2,2,1,c)):I(16,9),S(19,16,10,5,u,f),m(29,21,2);break;case"bing":m(4,21),m(29,21,1),i(8,5,18,15,r),i(11,4,12,1,"bcab91"),i(12,6,9,13,g);for(let E=0;E<5;E++)i(13,6+3*E,8,1,d),i(5+dt(E*.85),6+E*3,8,3,"aac4bf"),i(21-dt(E*.85),6+E*3,8,3,"abc3c0");for(let E=0;E<8;E++)i(5+dt(E/2),5+E*2,7,1,u),i(22-dt(E/2),5+E*2,7,1,u);i(12,4,2,16,"f9e2aa"),i(20,4,2,16,"ebd8af"),i(10,20,14,1,"cfa472");break;case"enling":case"ylib":i(6,8,24,13,x),i(8,6,19,14,g),i(11,4,13,2,s);for(let E of[7,12,17])i(6,E,24,2,u);if(e==="ylib"){for(let E=0;E<6;E++)i(7+4*E,7,2,14,"e1ca9b");i(9,4,17,3,u),i(1,21,31,1,"64aeaf")}else i(2,13,11,7,s),i(2,14,11,2,u),i(1,19,12,1,"f1d5ac");m(4,21,2);break;case"futureCenter":C(5,3,10,18),C(20,3,10,18),i(2,17,30,4,r),i(2,16,30,2,u);for(let E=0;E<8;E++)i(2+E*4,18,1,3,l);break;case"teach":case"exchange":case"fGym":C(4,7,25,14,g),i(12,6,3,11,c),m(30,21,2),m(3,21,1);break;case"yLake":case"water":i(2,19,30,3,d),i(5,21,11,1,g),i(21,19,7,1,u),m(5,18,2),m(28,18),i(12,11,2,8,c),i(21,11,2,8,c),i(9,10,17,2,r),i(12,8,11,2,s),i(15,6,5,2,R()),i(10,18,15,1,f);break;case"arena":case"yField":case"field":case"fField":i(2,13,30,8,c),i(5,11,24,11,c),i(5,14,24,5,"85ba4d"),i(7,13,20,7,"7aae47"),i(17,13,1,7,u),i(3,8,1,9,s),i(29,8,1,9,s),i(1,6,6,3,"f8cb68"),i(27,6,6,3,"f8cb68"),i(8,9,18,3,g),i(7,8,20,1,u);break;case"yGate":i(5,10,24,3,u),i(7,13,4,8,"e9c999"),i(22,13,4,8,"e9c999"),m(29,21),m(4,21,1);for(let E=0;E<10;E++)i(7+E,13-dt(E/2),1,2,s),i(26-E,13-dt(E/2),1,2,s);break;case"fangta":case"dFood":case"yC1":i(4,12,26,3,g),i(6,15,22,3,r),i(9,18,16,2,g),i(11,20,12,1,a);for(let E=8;E<=25;E+=4)i(E,10-E%3,4,2+E%3,E%8?c:f);for(let E=10;E<23;E+=6)i(E,3,1,3,f),i(E-1,6,1,2,f);break;default:S(4,10,24,11,u,e==="yOne"||e==="yTwo"?s:c),i(13,7,7,14,f),i(14,10,5,11,g),m(29,21),m(4,21,1)}function R(){return"506267"}n.removeAttribute("data-art")}var Ms=!1,Ho=0,Ff=0,t1=0,j3="",rf="",Ih=0;var Ki="全部";var K3=["rise","sun","set","moon"],Q3=["petal","leaf","maple","snow"],B1=["weather","cloud","rain","snow","fog"],ev=["晴","阴","雨","雪","雾"];function ln(n,e=2200){let t=z("toast");clearTimeout(t1),t.textContent=n,t.classList.add("show"),t1=setTimeout(()=>t.classList.remove("show"),e)}var En=(n,e)=>n.setAttribute("aria-pressed",String(!!e)),nn=(n,e,t="",i="",r="")=>'<button type="button" data-do="'+n+'" data-val="'+i+'" '+r+">"+(t?"<i>"+ir(t)+"</i>":"")+(e?"<span>"+e+"</span>":"")+"</button>";function sf(n,e,t,i,r){z(n).innerHTML=e.map((s,a)=>nn(n,s,t[a],a,'aria-label="'+i[a]+'" title="'+i[a]+'" class="'+(r[a]||"")+'"')).join("")}function tv(){J3(),Uf(),z("schools").innerHTML=Gt.map((n,e)=>nn("campus",n.name,"",e,'aria-label="'+n.name+'校区"')).join(""),sf("tod",ea.map(n=>n.name),K3,ea.map(n=>n.name),[]),sf("season",oh,Q3,["春季 · 樱花","夏季 · 绿荫","秋季 · 银杏","冬季 · 飘雪"],["warm","fresh","","cool"]),sf("clime",ev,B1,["晴天","多云","下雨","飘雪","薄雾"],["","cool","cool","cool","cool"]),z("mobileClimate").innerHTML=["tod","season","clime"].map((n,e)=>'<div class="picks '+n+'">'+z(n).innerHTML+"</div>").join("");for(let n of aa("button[title]:not([aria-label])"))n.textContent.trim()||n.setAttribute("aria-label",n.title);document.addEventListener("click",n=>{let e=n.target.closest("[data-do]");if(e&&!e.disabled){let t=e.dataset.do;!z("clockPanel").hidden&&!e.closest("#clockPanel,#conditions,#miniClimate")&&Mi(),Ss(t,e.dataset.val||"",e)}else n.target===z("shade")&&Lh()}),z("timeBar").addEventListener("input",n=>R3(+n.target.value)),z("amount").addEventListener("input",n=>{tr=+n.target.value/100,ws(!1)}),document.addEventListener("fullscreenchange",()=>{z("full").innerHTML=ir(document.fullscreenElement?"shrink":"full",19),z("full").title=document.fullscreenElement?"退出全屏":"全屏",z("full").setAttribute("aria-label",z("full").title)}),window.addEventListener("hashchange",V1),Rv(),Y3()}var ff=!1;function gr(n=""){if(ff)return;let e="#"+Gt[Be].id+(n?"/"+n:"");if(location.hash!==e)try{history.replaceState(null,"",e)}catch{}}function V1(){let n=location.hash,e=n.slice(1).split("/").map(s=>{try{return decodeURIComponent(s)}catch{return""}}),t=e[0]==="future"?3:ye(0,Gt.findIndex(s=>s.id===e[0])),i=["walk","third"].includes(e[e.length-1])?e.pop():"",r=e[1]||"";ff=!0;try{He&&kh(!1),Le&&Be===t?(tt&&$n(!1),Si(),Mi(),Bi="",Qt(bi(),0,"home")):Nf(t,!1);let s=r&&Object.prototype.hasOwnProperty.call(Ht,r);r.startsWith("~")&&Ph[Be].some(a=>a[0]===r.slice(1))?G1(r.slice(1),!1):s&&(qa(r),Qt(nl(Ht[r]),0,"focus")),i&&(mt?ln("当前为平面地图，自由步行需要 WebGL 2",4400):xf(s?r:"",i==="third"))}finally{ff=!1}He?zh():n&&gr(wn||(Bi?"~"+Bi:""))}var mi="",Bi="",nv=[{main:"lib",east:"ling",north:"nlib",fangta:"fangta",old:"arch"},{first:"bing",second:"liberal"},{study:"ylib",halls:"yC1"},{west:"fLib",east:"fArch",halls:"fFlat1",north:"fFlat7"}],Ph=[[["main","本部",-359,-694,185,229],["east","东区",200,-174,770,200],["north","北区",244,-968,773,-601],["fangta","方塔生活区",-184,-523,9,-354],["old","东吴旧址",-124,-107,155,216]],[["first","一期",-380,-332,380,80],["second","二期",-360,6,380,337]],[["study","教学区",-280,-252,285,103],["halls","生活区",-267,103,190,248]],[["west","西侧",-300,-324,94,184],["east","东侧",106,-241,302,297],["halls","生活区",-53,163,211,316],["north","东北公寓",113,-236,267,-108]]];function H1(n,e){return e?Be===0?e==="fangta"?n.zone.includes("方塔")||["pagoda","main7","zongheng"].includes(n.id):e==="old"?n.zone.includes("旧址"):n.zone.startsWith({main:"本部",north:"北区",east:"东区"}[e]):Be===1?n.zone.endsWith(e==="first"?"一期":"二期"):Be===2?e==="halls"?n.z>103:n.z<=103:e==="halls"?n.z>=196&&n.x<210:e==="north"?n.z<-110&&n.x>104:e==="east"?n.x>103:n.x<=103:!0}function mh(n,e=!1){let t=Ph[Be].find(f=>f[0]===n);if(!t)return bi();let[,,i,r,s,a]=t,o=Gt[Be],l=mt?o.angle:n==="fangta"?.094:n==="main"?.67:-.38,c=n==="fangta"&&fn()&&!mt&&oe>he;c&&(i-=19,s-=19,l=.052);let h=Df([[i,r,26],[i,a],[s,r,27],[s,a]],l,mt?o.elev:c?.964:n==="fangta"?.81:.862);if(e&&he>=860&&oe>=520){let f=rr.getBoundingClientRect().right+6;h.span*=he/(he-f),bs(h,(f-64)*.5,0)}return h}function G1(n,e=!0){Si(),tt&&$n(),Mi(),Bi=n,gr("~"+n),Qt(mh(n),e?676:0,"area")}function W1(n=""){let e=new Map;for(let t of cn)e.has(t.zone)||e.set(t.zone,[]),e.get(t.zone).push('<option value="'+t.id+'"'+(n===t.id?" selected":"")+">"+$o(t.name)+"</option>");return Array.from(e,([t,i])=>'<optgroup label="'+$o(t)+'">'+i.join("")+"</optgroup>").join("")}function Nf(n,e=!0){if(!Gt[n])return;He&&kh(!1),Si(),Mi(),tt&&$n(!1),gn=null,wn="",Yo="",wt.pickID.value=-1,wt.activeID.value=-1,Ct=null,Un=!1,In=0,Zn=oi="",j3="",Vo="",H_(n),z3();let t=Gt[n];mt&&Pv(),z("roam").hidden=mt,Bi="",mi="",H3(),document.title="苏州大学像素地图 · "+t.name,z("caption").textContent=t.name+"校区 · "+t.address,e&&gr(),aa("#schools button").forEach((i,r)=>En(i,n===r)),z("quick").innerHTML=t.quick.map(([i,r])=>'<button data-do="locate" data-val="'+i+'" title="'+Ht[i].name+'">'+O1(i)+"<span>"+r+"</span></button>").join(""),Uf(z("quick")),Qt(bi(),0,"home"),sa(),Rt=!0}function sa(){if(!z("bigTime"))return;let n=A1(Rn),e=A3(),t=p1(),i=ea[sh].name;z("atlas").classList.toggle("night",Ni.night>.49);for(let[r,s]of[["tod",sh],["season",Ot],["clime",ht]])aa('button[data-do="'+r+'"]').forEach(a=>En(a,Number(a.dataset.val)===s));z("clock").querySelector("span").textContent=e+" · "+n,z("clock").setAttribute("aria-label","时间与天气 "+e+" "+n+" "+t),z("clock").querySelector("i").innerHTML=ir(Ui?"play":"clock"),z("miniSky").innerHTML=ir(B1[ht],17),z("miniTime").textContent=oh[Ot]+" "+n,z("bigTime").textContent=n,z("bigSeason").textContent=e+" · "+oh[Ot]+"日 · "+i+" · "+t,z("timeBar").value=~~Rn,z("timeBar").setAttribute("aria-valuetext",n),z("cycle").innerHTML=ir(Ui?"stop":"play",16)+(Ui?"暂停循环":"昼夜循环"),z("speed").textContent=Oo/60+" 分钟 / 天",En(z("cycle"),Ui),En(z("live"),Fi),En(z("wxAuto"),ys),z("weatherWeight").hidden=ht===0&&!ys,z("amount").value=Ge(tr*100),mt&&Le&&j1()}function Mi(){z("clockPanel").hidden=!0,En(z("clock"),!1),En(z("miniClimate"),!1),Rt=!0,!He&&fn()&&pt==="home"&&Le&&Qt(bi(),344,"home")}function iv(){if(!z("clockPanel").hidden)return Mi();!He&&fn()&&tt&&$n(!0),He&&Ha(),z("clockPanel").hidden=!1,En(z("clock"),!0),En(z("miniClimate"),!0),sa(),Rt=!0,!He&&fn()&&pt==="home"&&Le&&Qt(bi(),344,"home")}function gh(n=!0){Bi="",gr(),Si(),Mi(),tt&&$n(!1),Qt(bi(),n?728:0,"home")}function Ss(n,e="",t=null){if(!(He&&Mv(n,e)))switch(n){case"roam":xf(e||wn);break;case"roamRoute":Ct&&xf(Ct.from,xh,Ct);break;case"area":G1(e);break;case"campus":Nf(+e);break;case"tod":R1(+e);break;case"season":I1(+e);break;case"clime":I3(+e);break;case"clock":iv();break;case"cycle":Ui=!Ui,Fi=!1,sa(),Ui&&z("clockPanel").hidden&&ln("昼夜循环已开启 · 空格暂停");break;case"speed":Oo=Oo===60?120:Oo===120?300:60,sa();break;case"live":Fi=!Fi,Ui=!1,Fi&&C1(!0),ws();break;case"wxAuto":ys=!ys,th=[0,1,2,3,4].indexOf(ht),eh=0,sa();break;case"home":gh();break;case"pan":za=!za,En(z("pan"),za),ln(za?"拖动地图即可平移":"拖动地图即可旋转");break;case"labels":nh=!nh,En(z("labelsBtn"),nh),Rt=!0;break;case"gates":ih=!ih,En(z("gatesBtn"),ih),Rt=!0;break;case"plus":Jo(.73);break;case"minus":Jo(1.37);break;case"north":if(gr(),Bi="",mt){gh();break}Rh(),tt&&$n(!1),Qt(bi(!0),687,"north");break;case"fold":Lo=!Lo,z("fold").classList.toggle("closed",Lo),z("quick").hidden=Lo,z("fold").title=Lo?"展开快捷栏":"收起快捷栏",z("fold").setAttribute("aria-label",z("fold").title),Rt=!0;break;case"quiet":tt==="detail"&&!un&&$n(!0),un||!tt||tt!=="plan"?(un=!un,z("hud").hidden=un,z("restore").hidden=!un,pt==="home"&&Qt(bi(),337,"home"),Rt=!0):ln("请先退出路线规划");break;case"full":try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>ln("当前浏览器未允许全屏，可按 F11")):Ss("quiet")}catch{ln("当前浏览器暂时无法全屏")}break;case"locate":qa(e);break;case"snap":uv();break;case"modalX":Lh();break;default:cv(n,e,t)}}function rv(){z("shade").hidden?un?Ss("quiet"):z("clockPanel").hidden?tt?$n(!0):Ms?Si():gh():Mi():Lh()}function Lh(){z("hud").inert=!1,z("shade").hidden=!0,pf?.focus({preventScroll:!0}),pf=null,z("modal").innerHTML="",Rt=!0}function Si(){let n=Ms;Ms=!1,Ff=0,n&&wn&&tt==="detail"&&(qa(wn),gn=null)}var Va="",df=0;var pf=null,rr=z("drawer"),$o=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Dh=(n="dismiss")=>nn(n,"","x","",'title="关闭" aria-label="关闭" class="x"'),Fa=(n,e)=>'<a href="'+$o(n)+'" target="_blank" rel="noopener noreferrer">'+$o(e)+"</a>";function Uh(n,e=""){tt=n,wn=e,wt.activeID.value=Ht[e]?.num||-1,Vo="",ha(""),rr.hidden=!tt,rr.dataset.panel=tt,z("hud").dataset.panel=tt,En(z("plan"),tt==="plan"),En(z("browse"),tt==="browse");for(let t of aa("#quick button"))En(t,t.dataset.val===e);tt&&(rr.scrollTop=0),Rt=!0}function $n(n=!1){tt==="detail"&&gr();let e=tt,t=Ht[wn];Ms&&Si(),Uh(""),rr.replaceChildren(),Un=!1,Ct=null,In=0,Zn=oi="",zi="start",n&&(e==="detail"&&t&&pt==="focus"?Qt(nl(t,Ih),325,"free"):e==="plan"&&(pt==="route"||pt==="home")||e==="browse"&&pt==="browse"?Qt(bi(),480,"home"):(pt==="follow"||pt==="route"||pt==="browse")&&(pt="free"))}function n1(n=!1){Si(),tt==="plan"&&$n(!1),n&&(Ki="全部",Va="",df=0,mi=pt==="area"?Bi:""),gr(),Uh("browse");let e=["全部","古建","风景","教学","运动","生活","校门"].filter(t=>t==="全部"||cn.some(i=>i.cat===t));if(rr.innerHTML='<div class="heading"><h2>'+Gt[Be].name+'</h2><select id="areas" aria-label="按片区选择"><option value="">全校区</option>'+Ph[Be].map(([t,i])=>'<option value="'+t+'">'+i+"</option>").join("")+'</select><span class="count">'+cn.length+"</span>"+Dh()+'</div><label class="find">'+ir("search",17)+'<input id="search" aria-label="搜索本校区" autocomplete="off" type="search" placeholder="输入楼名、别名或区域"></label><div id="filters">'+e.map(t=>nn("filter",t,"",t)).join("")+'</div><div id="subareas"></div><div id="results"></div>',z("areas").value=mi,z("areas").addEventListener("change",t=>{mi=t.target.value,Go(),Qt(mh(mi,!0),483,"browse")}),z("search").value=Va,z("search").addEventListener("input",t=>{Va=t.target.value,Go()}),z("search").addEventListener("keydown",t=>{t.key==="Enter"&&!t.isComposing&&z("results").querySelector("button")?.click()}),Go(),z("results").scrollTop=df,!fn()&&!si&&n&&z("search").focus({preventScroll:!0}),mi)Qt(mh(mi,!0),498,"browse");else if(pt==="home"||pt==="focus"||pt==="route"||pt==="follow"){let t=bi();if(he>=1024&&oe>=520){let i=rr.getBoundingClientRect().right+4,r=he-90-i,s=De(1,r/(he-130));t.span/=ye(.69,s),bs(t,(i-78)*.5,0)}Qt(t,525,"browse")}}function Do(n){return(n||"").normalize("NFKC").toLowerCase().replace(/校本部/g,"本部").replace(/[一二三四五六七八九]?十[一二三四五六七八九]?|[零一二三四五六七八九〇两]/g,e=>{let t=s=>s==="〇"?0:s==="两"?2:"零一二三四五六七八九".indexOf(s);if(!e.includes("十"))return t(e);let[i,r]=e.split("十");return(i?t(i):1)*10+(r?t(r):0)}).replace(/[\s·（）()－\-_]/g,"")}function Go(){let n=Va.trim().split(/\s+/).map(Do),e=n.join(""),t=["宿舍","食堂"].includes(Ki);aa("#filters button").forEach(r=>En(r,r.dataset.val===(t?"生活":Ki))),z("subareas").innerHTML=(t||Ki==="生活"?["生活","宿舍","食堂"].map(r=>nn("filter",r==="生活"?"生活全部":r,"",r,'aria-pressed="'+(Ki===r)+'"')).join(""):"")+(mi?nn("area","看"+Ph[Be].find(r=>r[0]===mi)?.[1],"target",mi,'class="zoomArea"'):""),z("subareas").hidden=!z("subareas").childElementCount;let i=cn.filter(r=>{if(!H1(r,mi))return!1;let s=r.name+r.alias;if(Ki==="宿舍"?!/楼宿|宿舍|学生公寓|公寓|北区东院|北区西排/.test(s):Ki==="食堂"?!/食堂|餐厅|饭堂/.test(s):Ki!=="全部"&&Ki!==r.cat)return!1;let a="",o=r.name.match(/(本|独|东)(新|前)?([A-Za-z]?\d+)宿舍/);if(o){let c=o[3];a=o[1]+"部"+(o[2]||"")+c+" "+c+"号楼 "+c+"号宿舍 "+c+"舍"}/宿舍|学生公寓|教工公寓/.test(s)&&(a+=" 宿舍 公寓"),/食堂|餐厅/.test(s)&&(a+=" 食堂 餐厅");let l=Va&&[r.name,r.short,r.zone,r.alias||"",r.cat,a].map(Do).join(" ");return!e||n.every(c=>l.includes(c))||l.includes(e)});if(e){let r=s=>Do(s.name)===e?0:Do(s.name).startsWith(e)?1:Do(s.name).includes(e)?2:3;i.sort((s,a)=>r(s)-r(a))}rr.querySelector(".count").textContent=i.length+" 处",z("results").innerHTML=i.map(r=>'<button class="result" data-do="locate" data-val="'+r.id+'"><span class="kind k'+r.cat+'">'+r.cat+'</span><span class="placeText">'+r.name+"<small>"+r.zone+"</small></span>"+ir("right",16)+"</button>").join("")||'<div class="noPlace">这个分类里没有匹配的地点。'+nn("resetList","显示本校区全部地点","redo")+"</div>",z("results").scrollTop=0}async function sv(){let n=location.href;try{await navigator.clipboard.writeText(n),ln("已复制地点链接")}catch{let e=document.createElement("input");e.value=n,e.readOnly=!0,e.className="shareUrl",rr.querySelector(".where").after(e),e.select(),document.execCommand("copy")?(e.remove(),ln("已复制地点链接")):ln("选中后即可复制链接")}}function qa(n,e=!1){let t=Ht[n];if(!(!t||!t.name)){if(un&&!e&&Ss("quiet"),tt==="plan"&&!e){X1(zi,n);return}e||Si(),fn()&&Mi(),tt==="browse"&&(df=z("results").scrollTop),tt!=="detail"&&(rf=tt),e&&(rf=""),Ih=0,Uh("detail",n),e||gr(n),rr.innerHTML='<div class="heading">'+(rf==="browse"?nn("backlist","","back","",'class="x back" title="返回地点列表" aria-label="返回地点列表"'):"")+"<h2>"+t.name+"</h2>"+Dh()+'</div><div class="where"><span class="kind k'+t.cat+'">'+t.cat+"</span>"+t.zone+(!e&&location.protocol.startsWith("http")?nn("copy","复制链接","link","",'class="copyPlace"'):"")+"</div>"+(t.alias?'<div class="alias">相关名称　'+$o(t.alias.split(" ").slice(0,3).join(" · "))+"</div>":"")+'<p class="story">'+t.desc+"</p>"+(e?'<div class="tourBar"><span>'+Xa(Ho+1)+" / "+Xa(Gt[Be].stroll.length)+"</span>"+nn("tourEnd","停在这里","stop")+nn("tourNext","下一站","right","",'class="primary"')+"</div>":'<div class="pair">'+nn("from","从这出发","route")+nn("to","到这里去","pin","",'class="primary"')+"</div>")+(mt||e?"":'<div class="toolsRow">'+nn("roam","从这步行","step",n,'class="walkHere"')+nn("rotate","换角度","redo")+nn("snap","拍照","camera")+"</div>"),Qt(nl(t),e?1530:821,"focus")}}function af(n="",e=""){Si(),tt&&$n(!1),Zn=n,oi=e,zi=Zn?"end":"start",Uh("plan"),Hr(),Ct?Fh():Qt(bi(),696,"home")}function X1(n,e){if(!(!Ht[e]&&e!=="")){if(e&&(n==="start"?oi:Zn)===e){ln("请选择两个不同的地点"),Hr();return}n==="start"?(Zn=e,zi=e?"end":"start"):(oi=e,zi=e?"start":"end"),rh()}}function rh(){Un=!1,In=0,gn=null,Hr(),Ct?Fh():Qt(bi(),445,"home")}function Hr(){if(tt!=="plan")return;(!Ct||Ct.from!==Zn||Ct.to!==oi)&&(Ct=Zn&&oi?dh.pair(Zn,oi):null);let n=(i,r,s)=>{let a=i==="start"?"起":"终";return'<div class="station '+i+(i===zi?" active":"")+'">'+nn("choose",a,"",i,'title="点选地图作为'+s+'" aria-label="在地图上选择'+s+'" aria-pressed="'+(i===zi)+'"')+'<div><select id="'+i+'Choice" aria-label="'+s+'"><option value="">请选择'+s+"</option>"+W1(r)+"</select>"+ir("down",15)+"</div></div>"},e=Gt[Be].route,t;if(Ct){let i=Ct.meters>=1e3?(Ct.meters/1e3).toFixed(2)+" 公里":Ct.meters+" 米";t='<div class="est"><strong>约 '+ye(1,Ge(Ct.meters/75))+" 分钟</strong><span>步行 · "+i+'</span></div><div class="track"><b id="routeFill" style="width:'+In*100+'%"></b></div><div class="pair">'+nn("fit","看全程","route")+nn("walk",Un?"暂停漫游":In>=1?"再走一次":In>0?"继续漫游":"开始漫游",Un?"stop":In>=1?"redo":"play","",'class="primary"')+'</div><div class="foot">'+(mt?'<p class="fine">图上估算，仅供漫游。</p>':nn("roamRoute","沿线自由步行","step"))+nn("clear","清空路线")+"</div>"}else t='<p class="planHelp">'+(Zn&&oi?"暂时找不到相通道路。":"点地图选"+(zi==="start"?"起点":"终点")+"，或从上方列表中选取。")+'</p><button data-do="suggest" class="suggest"><span>试试这条</span>'+Ht[e[0]].short+" "+ir("right",14)+" "+Ht[e[1]].short+"</button>";rr.innerHTML='<div class="heading"><h2>路线规划</h2>'+Dh()+'</div><div class="planInputs"><div>'+n("start",Zn,"起点")+n("end",oi,"终点")+"</div>"+nn("swap","","swap","",'class="switch" title="交换起终点" aria-label="交换起终点"')+"</div>"+t;for(let i of["start","end"])z(i+"Choice").addEventListener("change",r=>X1(i,r.target.value));Rt=!0}function Fh(n=!0){if(!Ct)return;Un&&(Un=!1,Hr());let e=Df(Ct.pts.map(t=>[t.x,t.z,t.y]),mt?Gt[Be].angle:Gt[Be].angle*.73,mt?Gt[Be].elev:1.025,!0);Qt(e,n?646:0,"route")}function av(){if(Ct){if(Un=!Un,Un){In>=1&&(In=0);let n=Lf(In*Ct.length),e={x:n.x,z:n.z,y:n.y+3,span:fn()?292:164,angle:mt?Gt[Be].angle:Gt[Be].angle*.74,elev:mt?Gt[Be].elev:.864};Qt(ph(e),609,"follow")}else gn=null;Hr()}}function ov(n,e,t=""){let i=z("modal");pf=document.activeElement,z("shade").hidden=!1,i.setAttribute("aria-label",e),i.className="paper panel "+t,i.innerHTML=n,i.scrollTop=0,z("hud").inert=!0,i.querySelector("button")?.focus({preventScroll:!0})}function lv(){let n='<div class="heading">'+O1("logo")+"<h2>漫游苏大</h2>"+Dh("modalX")+"</div>",e=[["move","转动校园",mt?"当前使用平面模式。拖动平移，滚轮或双指缩放。":"拖动旋转，右键拖动平移，滚轮缩放。手机上用双指移动或缩放。点指南针转向正北。"],["list","寻找建筑","点击模型、地名或底部图标看近景。点「建筑」可搜索本校区的地点。"],...mt?[]:[["step","自由步行","在全景或地点卡上开始步行。WASD 或摇杆移动，拖动转向，V 切换第一、第三人称。调节下方步速，按住 Shift 加速，R 回到起点，Esc 退出。"]],["clock","看四季和昼夜","点右上角时间，拖动时间条或开启昼夜循环。也可以跟随苏州时间。天气为离线模拟，可单独切换和调节强度。"],["route","走一段路","点选两个地点，沿路线漫游。拖动地图会暂停漫游，点「看全程」可回到路线全景。"],["camera","拍张照片","点「拍照」保存当前时刻的校园画面，照片会隐藏按钮和地名。"]],i='<div class="credits"><p>非官方像素地图。建筑、道路与比例经过简化，未来校区西侧及二期钟楼位置为示意。部分无单独标注的建筑按方位命名。校门通行与实际路线请以校方指引为准。</p><p>取景与布局参考　'+[["https://welcome.suda.edu.cn/_s536/40/fd/c31813a540925/page.psp","校区平面图"],["https://www.suda.edu.cn/general_situation/xyfg.jsp","校园风光"],["https://xcb.suda.edu.cn/6d/f8/c31026a683512/page.htm","苏大航拍"],["https://finance.sina.com.cn/wm/2026-09-18/doc-inisfiii0184403.shtml","未来校区二期"]].map(r=>Fa(...r)).join(" · ")+"</p><p>交互灵感来自 "+Fa("https://fdumap.gicp.fun/#zj","复旦大学像素地图")+"。使用 "+Fa("https://threejs.org/","Three.js")+" 绘制。</p><p>部分楼名参考 "+Fa("https://www.openstreetmap.org/copyright","© OpenStreetMap contributors")+"。</p><p>"+Fa("https://github.com/AvariceZhao/suda-pixel-map","项目源码")+"　"+Fa("https://github.com/AvariceZhao/suda-pixel-map/blob/main/LICENSE","MITNC-1.1")+"</p></div>";ov(n+'<div class="helpList">'+e.map(([r,s,a])=>"<div>"+ir(r,20)+"<div><h3>"+s+"</h3><p>"+a+"</p></div></div>").join("")+'</div><div class="keyboard">1 – 4　切换校区　 /　搜索　 T　时间　 H　隐藏界面<br>R　全景　 K　拍照　 空格　昼夜循环　 Esc　返回</div>'+nn("tour","自动游览"+Gt[Be].name+"校区","play","",'class="primary beginTour"')+i,"操作指南","guide"),Uf(z("modal"))}function mf(){let n=Gt[Be].stroll;if(Ms){if(Ho++,Ho>=n.length){Si(),gh(),ln("已游览"+Gt[Be].name+"校区的 "+n.length+" 个地标");return}qa(n[Ho],!0),Ff=performance.now()+6200}}function cv(n,e,t){switch(n){case"help":lv();break;case"tour":Lh(),tt&&$n(!1),Ho=-1,Ms=!0,mf();break;case"tourEnd":Si();break;case"tourNext":mf();break;case"browse":tt==="browse"?$n(!0):n1(!0);break;case"backlist":n1();break;case"filter":Ki=e,Go();break;case"copy":sv();break;case"resetList":mi=z("areas").value="",Ki="全部",Va=z("search").value="",Go();break;case"dismiss":$n(!0);break;case"rotate":Ht[wn]&&Qt(nl(Ht[wn],++Ih),659,"focus");break;case"plan":tt==="plan"?$n(!0):af();break;case"from":wn&&af(wn);break;case"to":wn&&af("",wn);break;case"choose":zi=e,Hr(),ln("在地图上点选"+(e==="start"?"起点":"终点"));break;case"suggest":[Zn,oi]=Gt[Be].route,rh();break;case"swap":[Zn,oi]=[oi,Zn],zi=zi==="start"?"end":"start",rh();break;case"clear":Zn=oi="",zi="start",rh();break;case"fit":Fh();break;case"walk":av();break}}function hv(){let n=De(si?1750:2560,si?1550:Math.max(1920,he*1.65,oe*1.65))/ye(he,oe),e=el(Ge(he*n),Ge(oe*n)),t=e.getContext("2d"),i=[wt.pickID.value,wt.activeID.value],r=!mt&&n>Qc*1.065;try{t.setTransform(e.width/he,0,0,e.height/oe,0,0),P1(Nr,t),wt.pickID.value=wt.activeID.value=-1,r&&lh(n),N1(),g1(),t.drawImage(mt?z("still"):kt,0,0,he,oe),L1(t,Nr)}finally{r&&lh(),[wt.pickID.value,wt.activeID.value]=i,Rt=!0}return e}function uv(){let n="苏州大学-"+Gt[Be].name+"-"+oh[Ot]+p1()+"-"+A1(Rn).replace(":","")+".png";try{let e=hv();e.toBlob(t=>{if(!t){ln("保存失败，请重试");return}let i=URL.createObjectURL(t),r=document.createElement("a");r.href=i,r.download=n,r.rel="noopener",document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(i),45e3),ln("已拍照 · "+e.width+" × "+e.height)},"image/png")}catch{ln("浏览器暂时无法拍照")}}var He=null,jo=new On(63,1,.095,720);jo.layers.enableAll();var q1=(n,e)=>dt(n/14)+dt(e/14)*4096;function fv(n){let e=new Map,t=new Map,i=Ht.bridge?.num||-1;Le.walkCells=t,Le.decks=vi.filter(r=>r.deck),Le.crossings=vi.filter(r=>!r.deck);for(let r=0;r<n.length;r+=11){let s=n[r],a=n[r+1],o=n[r+2],l=n[r+3]/2,c=n[r+4]/2,h=n[r+5]/2,f=dt(s/132)+4096*dt(a/132);e.has(f)||e.set(f,[]);let u=e.get(f);for(let I=0;I<11;I++)u.push(n[r+I]);let d=n[r+7],g=n[r+10];if(o-h>16||o+h<.12||l+c<.17)continue;let x=n[r+9],m=Ce(x),p=ue(x),S=l*at(m)+c*at(p)+1,v=l*at(p)+c*at(m)+1,y={x:s,z:a,w:l,d:c,base:o-h,top:o+h,c:m,s:p,kind:d,n:g,deck:g===i};for(let I=dt((s-S)/14);I<=dt((s+S)/14);I++)for(let C=dt((a-v)/14);C<=dt((a+v)/14);C++){let R=I+C*4096;t.has(R)||t.set(R,[]),t.get(R).push(y)}}for(let r of e.values()){let s=hh(r);s.frustumCulled=!0,s.computeBoundingSphere(),ki.add(s)}}function dv(n,e){let t=Le.border,i=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let a=t[r],o=t[s];a[1]>e!=o[1]>e&&n<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function pv(n,e){let t=!1;for(let[i,r,s,a,o]of bh)if(Xo(n,e,i,r,s,a)<o+.17){t=!0;break}if(!t){for(let[i,r,s,a,o]of Sf)if(ut(ye(0,at(n-i)-s*.5+o),ye(0,at(e-r)-a*.5+o))<o+.12){t=!0;break}}if(!t)return!1;for(let i of Le.crossings)for(let r=1;r<i.ps.length;r++)if(Xo(n,e,...i.ps[r-1],...i.ps[r])<i.w*.5-.21)return!1;return!0}function mv(n,e,t){let i=-1,r=1/0;for(let s of Le.decks){let a=s.w*.5-1.04;for(let o=1;o<s.ps.length;o++){let[l,c]=s.ps[o-1],[h,f]=s.ps[o],u=h-l,d=f-c,g=st(((n-l)*u+(e-c)*d)/(u*u+d*d),0,1),x=ct(s.deck[o-1],s.deck[o],g);if(at(t-x)>.92)continue;let m=(n-l-u*g)**2+(e-c-d*g)**2;m<a*a&&m<r&&(i=x,r=m)}}return i}function gf(n,e,t,i){let r=e-n.x,s=t-n.z,a=at(n.c*r-n.s*s)-n.w,o=at(n.s*r+n.c*s)-n.d;return a<i&&o<i&&(a<=0||o<=0||a*a+o*o<i*i)}function Ko(n,e,t,i=.63){if(!dv(n,e))return null;let r=Le.decks.length&&n>103&&n<241&&e>40&&e<98?mv(n,e,t):-1;if(r<0&&pv(n,e))return null;let s=Le.walkCells.get(q1(n,e)),a=ye(0,r);if(s){for(let o of s)o.top<=a||o.top-t>.64&&o.kind!==10||o.kind===10&&o.top-t>1.14||o.deck||o.kind===1||o.kind===2||gf(o,n,e,i)&&(a=o.top);for(let o of s)if(!(o.base>a+3.11||o.top<=a+.034)&&!(o.deck&&r>=0&&o.top<a+.8)&&!(o.kind===1&&o.base>a+2.88)&&gf(o,n,e,i))return null}return a<t-1.23?null:a}function No(n,e,t,i=.24,r=0){let s=Le.walkCells.get(q1(n,e));if(!s)return!1;for(let a of s)if((!r||a.n!==r)&&a.base<t+i&&a.top>t-i&&gf(a,n,e,i))return!0;return!1}var gv=[[0,83,0,.217],[0,-94,0,.21],[-86,-6,re,.071],[237,0,-re,.285]];function xv(n,e,t,i){let r=ut(n.x-e,n.z-t),s=jn(n.x-e,t-n.z),a=st(jn(ye(1.5,n.h*.39)-i-2.46,ye(5,r)),-.16,.57);return{x:e,z:t,y:i,yaw:s,pitch:a}}function Y1(n=""){let e=Ht[n],t=null,i=1/0;if(!e){let[o,l,c,h]=gv[Be];return{x:o,z:l,y:Ko(o,l,0)??0,yaw:c,pitch:h}}if(!Be&&["b13","b14","b15"].includes(n))return{x:-120,z:{b13:-367,b14:-388,b15:-410.25}[n],y:0,yaw:-1.98,pitch:.339};if(n==="bridge")return{x:99,z:85,y:0,yaw:re,pitch:.095};if(n==="arch")return{x:0,z:-135,y:0,yaw:ke,pitch:.205};if(n==="clock")return{x:1,z:78,y:0,yaw:-.018,pitch:.22};if(n==="bing")return{x:0,z:-94,y:0,yaw:0,pitch:.21};if(n==="ylib")return{x:-76,z:-6,y:0,yaw:re,pitch:.08};if(n==="green")return{x:0,z:136,y:0,yaw:0,pitch:.048};if(n==="dining")return{x:37,z:-453,y:0,yaw:re,pitch:.182};if(n==="dArch")return{x:104,z:-154,y:0,yaw:re,pitch:.201};if(n==="fangta")return{x:-113,z:-425,y:0,yaw:.282,pitch:.183};if(n==="pagoda")return{x:-46,z:-362,y:0,yaw:0,pitch:.225};if(n==="fArch")return{x:277,z:0,y:0,yaw:-re,pitch:.21};let r=dh.nodes[e.node],s=st(ye(e.size*.414,e.h*1.4),27,115);function a(o,l,c,h){let f=ut(o-e.x,l-e.z),u=ut(o-r.x,l-r.z)*.39+at(s-f)+h;if(u>i||f<6)return;let d=Ko(o,l,c,.8);if(d===null||No(o,l,d+2.4,.66))return;let g=ye(2,e.h*.43),x=f,m=(e.x-o)/f,p=(e.z-l)/f;for(let S=1;S<f-1;S+=1.11){let v=o+m*S,y=l+p*S;if(No(v,y,d+2.46,.535)){x=S;break}}u+=ye(0,De(s*.51,28)-x)*2.61;for(let S=1;S<=9;S++)if(No(o-m*S,l-p*S,d+3.013,.55)){u+=De(14,(10-S)*2.4);break}for(let S=2;S<f-3;S+=1.1){let v=S/f;if(No(ct(o,e.x,v),ct(l,e.z,v),ct(d+2.5,g,v),.29,e.num)){u+=S<6?56:28;break}}u<i&&(i=u,t=xv(e,o,l,d),t.pitch=st(jn(ye(1.55,e.h*.379)-d-2.46,ye(7,x)),-.16,.53))}a(r.x,r.z,r.y,0);for(let o of dh.lines){let l=st(((e.x-o.x)*o.dx+(e.z-o.z)*o.dz)/(o.dx*o.dx+o.dz*o.dz),0,1),c=o.x+l*o.dx,h=o.z+l*o.dz;if(ut(e.x-c,e.z-h)>s*2.3)continue;let f=ut(o.dx,o.dz);for(let u=-6;u<=6;u++){let d=st(l+u*s/(5*f),0,1);a(o.x+d*o.dx,o.z+d*o.dz,ct(o.y,o.b,d),1)}}return t||Y1()}function _v(){if(Le.mini)return Le.mini;let n=el(1650),e=n.getContext("2d"),t=n.width/Le.texSize;e.drawImage(Le.texture.image,0,0,n.width,n.height),e.setTransform(t,0,0,t,n.width/2-t*Le.cx,n.height/2-t*Le.cz),e.lineCap="round",e.lineJoin="round";for(let i of vi){e.beginPath();for(let[r,s]of i.ps)e.lineTo(r,s);e.lineWidth=i.w,e.strokeStyle=i.type===2?"#fff2c5":"#fff7df",e.stroke()}for(let i of cn)for(let[r,s,a,o,l,c,h,f]of i.boxes||[])a>3||o*l<2||c<1.4||(e.save(),e.translate(r,s),e.rotate(-jn(f,h)),e.fillStyle={古建:"#aa5740",生活:"#c28950",教学:"#9d6b57",运动:"#647887",校门:"#4d6759"}[i.cat]||"#836758",e.fillRect(-o,-l,o*2,l*2),e.restore());return Le.mini=n,n}function Z1(n){let e=z("miniMap"),t=e.getContext("2d"),i=e.width,r=i/2,s=_v(),a=s.width/Le.texSize,o=i/196;t.fillStyle="#81b2b4",t.fillRect(0,0,i,i),t.save(),t.translate(r,r),t.scale(o,o),t.translate(-n.x,-n.z),t.beginPath();for(let[u,d]of Le.border)t.lineTo(u,d);if(t.closePath(),t.clip(),t.drawImage(s,Le.cx-Le.texSize/2,Le.cz-Le.texSize/2,Le.texSize,Le.texSize),n.trail){t.beginPath();for(let u of n.trail.pts)t.lineTo(u.x,u.z);t.lineWidth=5,t.strokeStyle="#fffbee",t.stroke(),t.lineWidth=3,t.strokeStyle="#047568",t.stroke()}t.restore(),t.save(),t.translate(r,r),t.rotate(n.yaw);let l=t.createRadialGradient(0,0,14,0,0,r);l.addColorStop(0,"#0d5244ac"),l.addColorStop(1,"#0d524400"),t.fillStyle=l,t.beginPath(),t.moveTo(0,0),t.arc(0,0,r,-re-.61,-re+.61),t.fill(),t.lineJoin="round",t.lineWidth=6,t.strokeStyle="#fffcf5",t.fillStyle="#0b514b",t.beginPath(),t.moveTo(0,-23),t.lineTo(16,14),t.lineTo(0,9),t.lineTo(-16,14),t.closePath(),t.stroke(),t.fill(),t.restore();let h=cn.reduce((u,d)=>ut(n.x-d.x,n.z-d.z)<ut(n.x-u.x,n.z-u.z)?d:u,cn[0]).short+"附近";n.trail&&(h="前往"+Ht[n.trail.to].short),z("nearby").textContent!==h&&(z("nearby").textContent=h);let f=Ge(n.yaw*4/ke);z("bearing").textContent=["北","东北","东","东南","南","西南","西","西北"][(f%8+8)%8]}function vv(){if(Le.student)return Le.student;let n=new Cr,e=1868663,t=1203291,i=2902102,r=4402731,s=16233348,a=7030839,o=(d,g,x,m)=>{let p=[];for(let[v,y,I,C,R,E,w,M=0]of m)p.push(v,I,y,C,E,R,w,M,.62,0,0);let S=hh(p);return S.position.set(d,g,x),S.layers.set(1),n.add(S),S},l=o(0,0,0,[[0,1.52,0,1.01,1.02,.68,e],[0,1.09,0,1.03,.19,.73,t],[0,1.9,0,1.1,.25,.76,4105105],[0,1.83,-.358,.3,.51,.07,Tt],[0,1.88,-.4,.11,.29,.052,16758581],[0,2.01,0,.51,.34,.46,s],[0,1.9,.41,1.02,.29,.34,t],[0,1.87,.49,.74,.32,.31,e],[0,1.46,.531,.96,.92,.47,11426850],[0,1.51,.58,.89,.89,.48,15770419],[0,1.65,.83,.95,.31,.11,16762200],[0,1.57,.888,.19,.21,.075,11161126],[0,1.34,.813,.67,.22,.12,13136158],[0,1.37,.863,.61,.2,.094,16230709],[0,1.76,.9,.28,.088,.045,16777175],[0,1.99,.528,.4,.11,.12,9719851]]);for(let d of ee)o(0,0,0,[[d*.392,1.68,-.368,.125,.65,.091,8930597],[d*.392,1.92,.02,.127,.2,.835,10636323],[d*.494,1.18,.526,.15,.36,.3,13464095],[d*.5,1.43,.54,.149,.22,.22,d>0?7519172:16763735]]);let c=o(0,2.1,0,[[0,.389,-.03,1.02,.8,.89,s],[0,.717,0,1.16,.45,1.02,r],[0,.886,.02,1.032,.247,.916,4994094],[0,.992,.13,.72,.113,.48,r],[0,.45,.325,1.132,.637,.43,r],[0,.186,.39,.91,.247,.24,r],[-.27,.515,-.503,.43,.245,.117,r],[.288,.587,-.509,.51,.205,.127,r],[-.083,.538,-.51,.2,.39,.12,r],[.154,.78,.514,.543,.113,.058,6637626],[.152,.98,.274,.178,.231,.23,r],[.284,1.093,.22,.21,.099,.12,r],[-.138,.25,-.497,.112,.176,.057,2238257],[.285,.25,-.497,.112,.176,.057,2238257]]),h=[],f=[];for(let d of ee)h.push(o(d*.247,1.13,0,[[0,-.484,0,.441,.933,.535,i],[0,-.874,.012,.455,.135,.543,5664889],[0,-.972,-.066,.47,.184,.681,16248782],[0,-1.077,-.08,.484,.102,.705,a],[0,-.957,.23,.474,.111,.122,15500094]])),f.push(o(d*.641,1.928,0,[[0,-.315,0,.317,.753,.477,e],[0,-.628,0,.33,.155,.49,t],[0,-.79,-.03,.289,.28,.36,s],[0,-.404,0,.322,.075,.482,16049593]]));let u=new Cn(new mo(.93,14),new Ar({transparent:!0,opacity:.34,color:2565914,depthWrite:!1}));return u.rotation.x=-re,u.layers.set(1),ki.add(n,u),Le.student={model:n,torso:l,head:c,legs:h,arms:f,shadow:u},Le.student}function yv(n){let{model:e,head:t,arms:i,legs:r,shadow:s}=Le.student;if(e.visible=s.visible=n.third&&n.boom>2.08,!e.visible)return;let a=ue(n.beat)*n.power,o=at(ue(n.beat))*n.power;e.position.set(n.x,n.alt+.072*o,n.z),e.rotation.y=-n.facing,t.rotation.x=st(n.pitch*.63,-.24,.27),t.rotation.y=st(n.facing-n.yaw,-.47,.47),s.position.set(n.x,n.y+.048,n.z);for(let l=0;l<2;l++)r[l].rotation.x=(l?1:-1)*a*.515,i[l].rotation.x=(l?-1:1)*a*.468+.065}function bv(n,e){let t=He,i=Ni,r=oe/(2*Math.tan(jo.fov*ke/360)),s=t.camTilt||0,a=oe/2+r*Math.tan(s),o=ye(2,Ge(oe/252)),l=i.c[0],c=i.c[1],h=Dr(c,i.c[2],.43),f=n.createLinearGradient(0,a-oe*1.06,0,a+oe*.28);f.addColorStop(0,os(l)),f.addColorStop(.46,os(l)),f.addColorStop(.72,os(c)),f.addColorStop(.801,os(h)),f.addColorStop(1,os(Dr(c,4819079,.69))),n.fillStyle=f,n.fillRect(0,0,he,oe);let u=(g,x)=>{let m=g-t.yaw,p=Ce(m),S=Math.tan(x),v=p*Ce(s)+S*ue(s);return v<.04?[-5e3,-5e3]:[Ge(he*.5+r*ue(m)/v),Ge(oe*.5-r*(S*Ce(s)-p*ue(s))/v)]},d=_i;if(_i=8291,i.night>.2)for(let g=0;g<520;g++){let[x,m]=u(Ye()*Fn,.072+Ye()*1.453);n.fillStyle=Sn(16776139,(.49+.36*ue(g+e))*i.night*(1-i.cloudy)),n.fillRect(x,m,o,o)}if(i.cloudy<.75){let g=jn(i.v.x,-i.v.z),x=Math.asin(st(i.v.y,-1,1));i.night>.5&&(g+=ke,x=-x);let[m,p]=u(g,x),S=12*o;if(m>=-S*4&&m<=he+S*4&&p<a){let v=n.createRadialGradient(m,p,o,m,p,S*4);v.addColorStop(0,Sn(16777179,.72*(1-i.cloudy))),v.addColorStop(1,Sn(16763779,0)),n.fillStyle=v,n.fillRect(m-4*S,p-4*S,8*S,8*S),n.fillStyle=Sn(16774081,.91);for(let y=-9;y<=9;y++){let I=Ge(ms(85-y*y));n.fillRect(m-I*o,p+y*o,2*I*o,o)}}}for(let g=0;g<32;g++){let[x,m]=u((g*.193+Ye()*.136+e*.00187)%Fn,.09+Ye()*.76),p=(1+Ge(Ye()*2))*o;if(!(x<-p*50||x>he+p*50)){n.fillStyle=Sn(i.cloud,(i.night>.6?.15:.68)*(.75+.14*ue(g)));for(let[S,v,y,I]of[[-16,0,37,2],[-10,-3,23,3],[-5,-6,13,3],[-2,-7,8,1],[13,-2,4,2],[-19,1,3,1]])n.fillRect(x+S*p,m+v*p,y*p,I*p)}}if(_i=d,a>0&&a<oe*1.36)for(let g=0;g<2;g++){let x=o*6,m=dt(t.yaw*r/x),p=t.yaw*r-m*x;for(let S=-1;S<he/x+2;S++){let v=S+m,y=o*Ge((g?6:10)+ue(v*.6)*3+ue(v*13.2+g)*3),I=S*x-Ge(p);n.fillStyle=Sn(g?5144960:8891829,(g?.45:.34)*(1-i.cloudy*.64)),n.fillRect(I,a-y,x,y+10*o)}}}var ii=1,xh=!1,Nh=new Set,er=null,Na=null,Ks=0,Qs=0;function Qo(n){ii=st(Ge(n*4)/4,.5,4),z("pace").value=ii,z("pace").style.setProperty("--percent",(ii-.5)/3.5*100+"%"),z("pace").setAttribute("aria-valuetext",ii+" 倍步速"),z("paceValue").textContent=Number.isInteger(ii)?ii+".0×":ii+"×",z("slower").disabled=ii<=.5,z("faster").disabled=ii>=4}function J1(n){xh=!!n;let e=He;e&&(e.third=xh,e.boom=e.third?7.95:0,En(z("person1"),!e.third),En(z("person3"),e.third),z("atlas").classList.toggle("rearCam",e.third),z("gl").setAttribute("aria-label",(e.third?"第三":"第一")+"人称自由步行，WASD 移动，拖动转向，V 切换视角，Esc 返回地图"),Rt=nr=!0)}function Ha(){Nh.clear(),Ks=Qs=0,er=Na=null,z("joystick").classList.remove("held"),z("knob").style.transform="",kt.classList.remove("drag")}function zf(n="",e=!1,t=null){let i=He;Ha();let r=t||Y1(n);if(e&&i.trail){let s=i.trail.pts[0],a=i.trail.pts[1],o=Ko(s.x,s.z,s.y);o!==null&&(r={x:s.x,z:s.z,y:o,yaw:jn(a.x-s.x,s.z-a.z),pitch:.02})}Object.assign(i,r,{id:n,alt:r.y,facing:r.yaw,beat:0,power:0,miniStamp:0,initial:r,vx:0,vz:0}),z("changeStart").value=n,z("goBackHere").title="回到"+(Ht[n]?.short||"起点")+" (R)",z("goBackHere").setAttribute("aria-label",z("goBackHere").title),e||(i.trail=null),i.boom=7.95,Rt=nr=!0}function xf(n="",e=xh,t=null){if(mt){ln("自由步行需要浏览器开启 WebGL 2");return}if(He)return;un&&Ss("quiet"),Si(),Mi(),Un=!1,gn&&(Object.assign(lt,gn.to),gn=null),Ct&&tt==="plan"&&Hr();let i=null;if(!n&&!t&&(pt==="area"||pt==="browse")&&(n=nv[Be][pt==="area"?Bi:mi]||""),!n&&!t&&pt==="free"&&lt.span<345){let r=Ko(lt.x,lt.z,0);r!==null&&(i={x:lt.x,z:lt.z,y:r,yaw:-lt.angle,pitch:.069})}He={trail:t,third:e,hidden:!1,oldID:wt.activeID.value,oldTitle:document.title,returnHash:location.hash},ha(""),wt.activeID.value=-1,wt.pickID.value=-1,z("changeStart").innerHTML='<option value="">校区初始位置</option>'+W1(),z("walkCampus").textContent=Gt[Be].name+"校区",z("walkHUD").hidden=!1,z("atlas").classList.add("walking"),z("walkHint").hidden=!1,kt.focus({preventScroll:!0}),vv(),J1(e),zf(n,!!t,i),lh(),Qo(ii),kf(0),Z1(He),document.title="自由步行 · "+Gt[Be].name+" · 苏州大学像素地图",zh()}function zh(){let n=He;n&&gr((n.id?n.id+"/":"")+(n.third?"third":"walk"))}function kh(n=!0){let e=He;e&&(Ha(),Mi(),He=null,un=!1,document.pointerLockElement===kt&&document.exitPointerLock?.(),z("hud").hidden=!1,z("restore").hidden=!0,Le.student.model.visible=Le.student.shadow.visible=!1,z("atlas").classList.remove("walking","rearCam"),z("walkHUD").hidden=!0,kt.setAttribute("aria-label","苏州大学三维像素地图。拖动旋转，右键平移，滚轮缩放。"),document.title=e.oldTitle,wt.activeID.value=e.oldID,wt.roaming.value=0,n&&gr(tt==="detail"?wn:pt==="area"?"~"+Bi:""),_f(),Rt=nr=!0)}function Mv(n,e){let t=He;if(!t)return!1;switch(n){case"returnMap":kh();break;case"first":case"third":J1(n==="third"),zh();break;case"slower":Qo(ii-.25);break;case"faster":Qo(ii+.25);break;case"resetWalk":zf(t.id,!!t.trail,t.initial);break;case"quiet":un=!un,z("hud").hidden=un,z("restore").hidden=!un;break;case"lockLook":document.pointerLockElement===kt?document.exitPointerLock?.():Sv();break;default:return!1}return!0}function Sv(){if(!(!He||!kt.requestPointerLock||si))try{kt.requestPointerLock()?.catch(()=>ln("请按住鼠标拖动视角"))}catch{ln("请按住鼠标拖动视角")}}function kf(n){let e=He;if(!e)return;let t=jo,i=ue(e.yaw),r=-Ce(e.yaw),s=e.x,a=e.z,o=e.alt+2.46+(cs?0:ue(e.beat*2)*e.power*.033),l=e.pitch;if(t.fov=st((e.third?70:64)+ye(0,oe/he-1)*12,64,86),t.aspect=he/oe,t.updateProjectionMatrix(),e.third){l=st(e.pitch-.094,-1.1,.31);let c=fn()&&oe>he?9.05:7.95,h=-i*Ce(l),f=-r*Ce(l),u=-ue(l),d=e.alt+3.04;for(let x=.5;x<=c;x+=.21)if(No(s+h*x,a+f*x,d+u*x,.33)){c=ye(.25,x-.56);break}e.boom=c<e.boom||n===0?c:ct(e.boom,c,1-Math.exp(-7*n));let g=st((e.boom-.75)/2.44,0,1);s+=h*e.boom,a+=f*e.boom,o=ct(o,d+u*e.boom,g),l=ct(e.pitch,l,g)}e.camTilt=l,t.position.set(s,o,a),t.rotation.set(l,-e.yaw,0,"YXZ"),t.updateMatrixWorld(),yv(e)}function wv(n,e){let t=He;if(!t)return;let i=y=>Nh.has(y)?1:0,r=i("arrowright")-i("arrowleft")+i("e")-i("q"),s=i("pageup")-i("pagedown"),a=ye(i("w"),i("arrowup"))-ye(i("s"),i("arrowdown"))+Qs,o=i("d")-i("a")+Ks,l=ye(1,ut(a,o));(r||s)&&(t.yaw+=r*n*1.925,t.pitch=st(t.pitch+s*n,-1.19,1.14),nr=!0);let c=5.6*ii*(i("shift")?1.74:1)/l,h=(a*ue(t.yaw)+o*Ce(t.yaw))*c,f=(-a*Ce(t.yaw)+o*ue(t.yaw))*c,u=1-Math.exp(-n*(l>1||o||a?19:31));t.vx=ct(t.vx,h,u),t.vz=ct(t.vz,f,u),at(t.vx)<.008&&(t.vx=0),at(t.vz)<.008&&(t.vz=0);let d=ut(t.vx,t.vz)*n,g=ye(1,pr(d/.235)),x=t.vx*n/g,m=t.vz*n/g,p=0;if(d>1e-4){let y=function(I,C){let R=t.x+I,E=t.z+C,w=Ko(R,E,t.y);return w===null?!1:(t.x=R,t.z=E,t.y=w,p+=ut(I,C),!0)};for(let I=0;I<g;I++)y(x,m)||(at(x)>1e-4&&y(x,0),at(m)>1e-4&&y(0,m));z("walkHint").hidden=!0}let S=p>.001;S&&(t.beat+=De(p*1.84,n*15),!cs&&!er&&!s&&e-(t.lastLook||0)>1850&&at(t.pitch)>.09&&(t.pitch=ct(t.pitch,.035,1-Math.exp(-n*1.3)),nr=!0)),t.facing+=jn(ue(t.yaw-t.facing),Ce(t.yaw-t.facing))*(1-Math.exp(-n*12));let v=S||r||s||t.power>.002||at(t.alt-t.y)>.001||at(t.facing-t.yaw)>.001||t.third&&t.boom<7.94;t.power=ct(t.power,S?1:0,1-Math.exp(-n*15)),t.alt=ct(t.alt,t.y,1-Math.exp(-n*21)),v&&(Rt=!0),(Rt||!t.miniStamp)&&(kf(n),!un&&(!t.miniStamp||e-t.miniStamp>52)&&(Z1(t),t.miniStamp=e))}function $1(n,e){let t=He;if(!t)return;let i=st(2.68/De(he,oe),.00226,.0081);t.yaw+=n*i,t.pitch=st(t.pitch-e*i*.861,-1.19,1.14),t.lastLook=performance.now(),Rt=nr=!0}function Tv(n){!He||er||document.pointerLockElement===kt||(z("clockPanel").hidden||Mi(),kt.focus({preventScroll:!0}),kt.setPointerCapture(n.pointerId),er={x:n.clientX,y:n.clientY,id:n.pointerId},kt.classList.add("drag"),n.preventDefault())}function Ev(n){n.pointerId!==er?.id||document.pointerLockElement===kt||($1(n.clientX-er.x,n.clientY-er.y),er.x=n.clientX,er.y=n.clientY)}function Av(n){n.pointerId===er?.id&&(er=null,kt.classList.remove("drag"))}function Cv(n){let e=n.key.toLowerCase();if(n.key==="Escape"){n.preventDefault(),z("clockPanel").hidden?un?Ss("quiet"):kh():Mi();return}if(n.ctrlKey||n.metaKey||n.altKey||n.target.matches("select,textarea")||n.target.matches("input")&&(e.startsWith("arrow")||e==="home"||e==="end"||e.startsWith("page")))return;if(["w","a","s","d","shift","arrowleft","arrowup","arrowdown","arrowright","q","e","pageup","pagedown"].includes(e)){n.preventDefault(),Nh.add(e);return}let t={v:He.third?"first":"third",r:"resetWalk",t:"clock",h:"quiet",k:"snap",f:"full",l:"lockLook","+":"faster","=":"faster","-":"slower"}[e];t&&(n.preventDefault(),(!n.repeat||t==="faster"||t==="slower")&&Ss(t))}function Rv(){Qo(ii),z("pace").addEventListener("input",t=>Qo(+t.target.value)),z("changeStart").addEventListener("change",t=>{He&&(zf(t.target.value),zh(),kt.focus({preventScroll:!0}))});let n=z("joystick");function e(t){if(Na!==t.pointerId)return;let i=n.getBoundingClientRect(),r=t.clientX-i.left-i.width/2,s=t.clientY-i.top-i.height/2,a=i.width*.317,o=ye(1,ut(r,s)/a);Ks=r/o/a,Qs=-s/o/a,ut(Ks,Qs)<.098&&(Ks=Qs=0),z("knob").style.transform="translate("+Ks*a+"px,"+-Qs*a+"px)",t.preventDefault()}n.addEventListener("pointerdown",t=>{Na===null&&(Na=t.pointerId,n.setPointerCapture(t.pointerId),n.classList.add("held"),e(t))}),n.addEventListener("pointermove",e);for(let t of["pointercancel","pointerup","lostpointercapture"])n.addEventListener(t,i=>{Na===i.pointerId&&(Na=null,Ks=Qs=0,n.classList.remove("held"),z("knob").style.transform="")});window.addEventListener("keyup",t=>Nh.delete(t.key.toLowerCase())),window.addEventListener("blur",Ha),document.addEventListener("visibilitychange",Ha),document.addEventListener("pointerlockchange",()=>{let t=document.pointerLockElement===kt;En(z("lookLock"),t),He&&(Ha(),t&&ln("鼠标已锁定 · 按 Esc 释放",2500))}),document.addEventListener("mousemove",t=>{He&&document.pointerLockElement===kt&&$1(t.movementX,t.movementY)}),(!kt.requestPointerLock||si)&&(z("lookLock").hidden=!0)}var _h=null,Iv=[],zo="",i1=!1,Of=[];function Pv(){_h||(_h=JSON.parse(z("posters").textContent||"{}")),z("still").hidden=!1,z("pan").hidden=!0,z("north").hidden=!0,kt.setAttribute("aria-label","平面地图。拖动平移，滚轮缩放。"),zo="",Of=[],j1(),i1||(i1=!0,ln("设备未启用 WebGL 2，已切换为平面地图",4700))}function j1(){if(!_h)return;let n=""+Be+Ot;if(zo===n)return;zo=n;let e=[0,1].map(t=>{let[i,r,s,a]=_h[n+t]||[0,0,1e3,null],o=new Image,l={x:i,z:r,span:s,img:o,ok:!1};return o.onload=()=>{l.ok=!0,zo===n&&(Of=e,Rt=!0)},o.onerror=()=>{zo===n&&ln("平面地图载入失败，请刷新页面")},a&&(o.src=a),l});Iv=e}function Lv(){let n=z("still").getContext("2d");n.clearRect(0,0,he,oe);let[e,t]=Of;if(!e?.ok&&!t?.ok)return;let i=e.ok?t.ok?Ni.lights:0:1;n.save(),n.imageSmoothingQuality="high";let r=Ni.cloudy,s=Ni.tw*(1-i);n.filter="saturate("+(1-r*.43)+") brightness("+(1-.13*r-s*.12)+") sepia("+s*.44+")",n.globalCompositeOperation="lighter";for(let[a,o]of[[e,1-i],[t,i]]){if(!a.ok||o<.001)continue;let[l,c]=Zo(a.x,a.z),h=a.span*oe/lt.span,f=h*a.img.width/a.img.height;n.globalAlpha=o,n.drawImage(a.img,l-f/2,c-h/2,f,h)}n.restore(),(ht===4||ht===3||s>.04)&&(n.save(),n.globalCompositeOperation="source-atop",n.fillStyle=Sn(s>.04?16749650:Ni.c[1],ht===4?.36*tr:ht===3?.13*tr:s*.2),n.fillRect(0,0,he,oe),n.restore())}var r1=0,K1=0,s1=0,a1=0,o1=z("weather").getContext("2d"),vh=z("paths").getContext("2d");function _f(){he=innerWidth,oe=innerHeight;let n=De(1.7,devicePixelRatio||1);for(let e of[h1,z("paths"),z("weather"),z("still")])e.width=Ge(he*n),e.height=Ge(oe*n),e.getContext("2d").setTransform(n,0,0,n,0,0);lh(),nr=Rt=!0,He?kf(0):Le&&(z1(),pt==="home"||pt==="north"?Qt(bi(pt==="north"),0,pt):pt==="area"?Qt(mh(Bi),0,"area"):pt==="focus"&&Ht[wn]?Qt(nl(Ht[wn],Ih),0,"focus"):pt==="route"&&Ct&&Fh(!1))}function Dv(n){Rt&&N1(),mt||U1(Nr),g1(),Rt&&!He&&G3(),vh.clearRect(0,0,he,oe),He||F1(vh,Nr),K1=n,Rt=!1}function Q1(n){let e=De(.12,ye(0,n-r1)/1e3);r1=n,document.hidden||(I_=n/1e3,cs||(Nr+=e),P3(e),He?wv(e,n):(V3(n),k3(e)),Ms&&n>Ff&&mf(),(nr||!cs&&n-s1>60)&&(P1(Nr),s1=n),(nr||!cs&&n-a1>32)&&(a1=n,o1.clearRect(0,0,he,oe),L1(o1,Nr)),nr=!1,Rt||!cs&&!mt&&n-K1>(si?66:51)?Dv(n):!He&&Ct&&!cs&&(vh.clearRect(0,0,he,oe),He||F1(vh,Nr))),O3=requestAnimationFrame(Q1)}function Uv(){tv(),D_(),_f(),ri.layers.enableAll(),ws(),V1(),window.addEventListener("resize",_f),Q1(0),z("loader").style.opacity="0",setTimeout(()=>z("loader")?.remove(),320)}Uv();})();
