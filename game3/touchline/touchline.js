(()=>{var xh=0,xl=1,vh=2;var _c=1,Bo=2,Ii=3,Ji=0,Pe=1,Li=2,Ki=0,Vn=1,xr=2,vl=3,yl=4,yh=5,ln=100,_h=101,Mh=102,bh=103,Sh=104,wh=200,Th=201,Eh=202,Ah=203,Aa=204,Ra=205,Rh=206,Ch=207,Ih=208,Ph=209,Lh=210,Dh=211,zh=212,Uh=213,Nh=214,Ca=0,Ia=1,Pa=2,qn=3,La=4,Da=5,za=6,Ua=7,Mc=0,kh=1,Fh=2,yi=0,Oh=1,Bh=2,Hh=3,Vh=4,Gh=5,Wh=6,Xh=7;var bc=300,Yn=301,$n=302,Na=303,ka=304,zr=306,_i=1e3,un=1001,Fa=1002,je=1003,qh=1004;var Gs=1005;var xi=1006,Kr=1007;var ui=1008;var Ui=1009,Sc=1010,wc=1011,Es=1012,Ho=1013,fn=1014,qe=1015,Fi=1016,Vo=1017,Go=1018,Zn=1020,Tc=35902,Ec=1021,Ac=1022,ke=1023,Rc=1024,Cc=1025,Gn=1026,Kn=1027,Wo=1028,Xo=1029,Ic=1030,qo=1031;var Yo=1033,fr=33776,dr=33777,pr=33778,mr=33779,Oa=35840,Ba=35841,Ha=35842,Va=35843,Ga=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,$a=37810,Za=37811,Ka=37812,Ja=37813,ja=37814,Qa=37815,to=37816,eo=37817,io=37818,no=37819,so=37820,ro=37821,gr=36492,ao=36494,oo=36495,Pc=36283,lo=36284,co=36285,ho=36286;var vr=2300,uo=2301,Jr=2302,_l=2400,Ml=2401,bl=2402;var Yh=3200,$o=3201;var Lc=0,$h=1,gi="",Xe="srgb",ns="srgb-linear",Ur="linear",se="srgb";var En=7680;var Sl=519,Zh=512,Kh=513,Jh=514,Dc=515,jh=516,Qh=517,tu=518,eu=519,wl=35044,zs=35048;var Tl="300 es",Di=2e3,yr=2001,ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jr=Math.PI/180,fo=180/Math.PI;function Us(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ce[r&255]+Ce[r>>8&255]+Ce[r>>16&255]+Ce[r>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]).toLowerCase()}function Ue(r,t,e){return Math.max(t,Math.min(e,r))}function iu(r,t){return(r%t+t)%t}function Qr(r,t,e){return(1-e)*r+e*t}function gs(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function We(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Xt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class r{constructor(t,e,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],y=n[1],v=n[4],_=n[7],R=n[2],S=n[5],w=n[8];return s[0]=a*x+o*y+l*R,s[3]=a*m+o*v+l*S,s[6]=a*p+o*_+l*w,s[1]=c*x+h*y+f*R,s[4]=c*m+h*v+f*S,s[7]=c*p+h*_+f*w,s[2]=u*x+d*y+g*R,s[5]=u*m+d*v+g*S,s[8]=u*p+d*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,g=e*f+i*u+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ta=new Ft;function zc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function _r(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function nu(){let r=_r("canvas");return r.style.display="block",r}var El={};function Ss(r){r in El||(El[r]=!0,console.warn(r))}function su(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function ru(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function au(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(r.r=zi(r.r),r.g=zi(r.g),r.b=zi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?Ur:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function zi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Wn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Al=[.64,.33,.3,.6,.15,.06],Rl=[.2126,.7152,.0722],Cl=[.3127,.329],Il=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[ns]:{primaries:Al,whitePoint:Cl,transfer:Ur,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:Rl,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:Al,whitePoint:Cl,transfer:se,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:Rl,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});var An,po=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{An===void 0&&(An=_r("canvas")),An.width=t.width,An.height=t.height;let i=An.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=An}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=zi(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ou=0,Mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(ea(n[a].image)):s.push(ea(n[a]))}else s=ea(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function ea(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?po.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,Ye=class r extends ji{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=un,n=un,s=xi,a=ui,o=ke,l=Ui,c=r.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Us(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=bc;Ye.DEFAULT_ANISOTROPY=1;var de=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,R=(p+1)/2,S=(h+u)/4,w=(f+x)/4,A=(g+m)/4;return v>_&&v>R?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=S/i,s=w/i):_>R?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=S/n,s=A/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=w/s,n=A/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends ji{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ye(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends mo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},br=class extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-o,p=l*u+c*d+h*g+f*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),S=Math.atan2(R,p*y);m=Math.sin(m*S)/R,o=Math.sin(o*S)/R}let _=o*y;if(l=l*m+u*_,c=c*m+d*_,h=h*m+g*_,f=f*m+x*_,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=s[a],u=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(s/2),u=l(i/2),d=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=n*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ll.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),f=2*(s*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=n+l*f+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ia=new V,Ll=new Oe,Ni=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ws.copy(i.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Xs.subVectors(this.max,xs),Rn.subVectors(t.a,xs),Cn.subVectors(t.b,xs),In.subVectors(t.c,xs),Wi.subVectors(Cn,Rn),Xi.subVectors(In,Cn),tn.subVectors(Rn,In);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-tn.z,tn.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,tn.z,0,-tn.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-tn.y,tn.x,0];return!na(e,Rn,Cn,In,Xs)||(e=[1,0,0,0,1,0,0,0,1],!na(e,Rn,Cn,In,Xs))?!1:(qs.crossVectors(Wi,Xi),e=[qs.x,qs.y,qs.z],na(e,Rn,Cn,In,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new V,new V,new V,new V,new V,new V,new V,new V],li=new V,Ws=new Ni,Rn=new V,Cn=new V,In=new V,Wi=new V,Xi=new V,tn=new V,xs=new V,Xs=new V,qs=new V,en=new V;function na(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){en.fromArray(r,s);let o=n.x*Math.abs(en.x)+n.y*Math.abs(en.y)+n.z*Math.abs(en.z),l=t.dot(en),c=e.dot(en),h=i.dot(en);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cu=new Ni,vs=new V,sa=new V,dn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cu.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(vs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(sa)),this.expandByPoint(vs.copy(t.center).sub(sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new V,ra=new V,Ys=new V,qi=new V,aa=new V,$s=new V,oa=new V,xo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ra.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(ra);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Ys),o=qi.dot(this.direction),l=-qi.dot(Ys),c=qi.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=s*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(ra).addScaledVector(Ys,u),d}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),n=Ei.dot(Ei)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,n,s){aa.subVectors(e,t),$s.subVectors(i,t),oa.crossVectors(aa,$s);let a=this.direction.dot(oa),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,t);let l=o*this.direction.dot($s.crossVectors(qi,$s));if(l<0)return null;let c=o*this.direction.dot(aa.cross(qi));if(c<0||l+c>a)return null;let h=-o*qi.dot(oa);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class r{constructor(t,e,i,n,s,a,o,l,c,h,f,u,d,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,f,u,d,g,x,m)}set(t,e,i,n,s,a,o,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Pn.setFromMatrixColumn(t,0).length(),s=1/Pn.setFromMatrixColumn(t,1).length(),a=1/Pn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,i){let n=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Yi.crossVectors(i,Ke),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Yi.crossVectors(i,Ke)),Yi.normalize(),Zs.crossVectors(Ke,Yi),n[0]=Yi.x,n[4]=Zs.x,n[8]=Ke.x,n[1]=Yi.y,n[5]=Zs.y,n[9]=Ke.y,n[2]=Yi.z,n[6]=Zs.z,n[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],v=i[7],_=i[11],R=i[15],S=n[0],w=n[4],A=n[8],b=n[12],M=n[1],I=n[5],k=n[9],L=n[13],P=n[2],G=n[6],H=n[10],q=n[14],F=n[3],B=n[7],tt=n[11],at=n[15];return s[0]=a*S+o*M+l*P+c*F,s[4]=a*w+o*I+l*G+c*B,s[8]=a*A+o*k+l*H+c*tt,s[12]=a*b+o*L+l*q+c*at,s[1]=h*S+f*M+u*P+d*F,s[5]=h*w+f*I+u*G+d*B,s[9]=h*A+f*k+u*H+d*tt,s[13]=h*b+f*L+u*q+d*at,s[2]=g*S+x*M+m*P+p*F,s[6]=g*w+x*I+m*G+p*B,s[10]=g*A+x*k+m*H+p*tt,s[14]=g*b+x*L+m*q+p*at,s[3]=y*S+v*M+_*P+R*F,s[7]=y*w+v*I+_*G+R*B,s[11]=y*A+v*k+_*H+R*tt,s[15]=y*b+v*L+_*q+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*f-n*c*f-s*o*u+i*c*u+n*o*d-i*l*d)+x*(+e*l*d-e*c*u+s*a*u-n*a*d+n*c*h-s*l*h)+m*(+e*c*f-e*o*d-s*a*f+i*a*d+s*o*h-i*c*h)+p*(-n*o*h-e*l*f+e*o*u+n*a*f-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=f*m*c-x*u*c+x*l*d-o*m*d-f*l*p+o*u*p,v=g*u*c-h*m*c-g*l*d+a*m*d+h*l*p-a*u*p,_=h*x*c-g*f*c+g*o*d-a*x*d-h*o*p+a*f*p,R=g*f*l-h*x*l-g*o*u+a*x*u+h*o*m-a*f*m,S=e*y+i*v+n*_+s*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=y*w,t[1]=(x*u*s-f*m*s-x*n*d+i*m*d+f*n*p-i*u*p)*w,t[2]=(o*m*s-x*l*s+x*n*c-i*m*c-o*n*p+i*l*p)*w,t[3]=(f*l*s-o*u*s-f*n*c+i*u*c+o*n*d-i*l*d)*w,t[4]=v*w,t[5]=(h*m*s-g*u*s+g*n*d-e*m*d-h*n*p+e*u*p)*w,t[6]=(g*l*s-a*m*s-g*n*c+e*m*c+a*n*p-e*l*p)*w,t[7]=(a*u*s-h*l*s+h*n*c-e*u*c-a*n*d+e*l*d)*w,t[8]=_*w,t[9]=(g*f*s-h*x*s-g*i*d+e*x*d+h*i*p-e*f*p)*w,t[10]=(a*x*s-g*o*s+g*i*c-e*x*c-a*i*p+e*o*p)*w,t[11]=(h*o*s-a*f*s-h*i*c+e*f*c+a*i*d-e*o*d)*w,t[12]=R*w,t[13]=(h*x*n-g*f*n+g*i*u-e*x*u-h*i*m+e*f*m)*w,t[14]=(g*o*n-a*x*n-g*i*l+e*x*l+a*i*m-e*o*m)*w,t[15]=(a*f*n-h*o*n+h*i*l-e*f*l-a*i*u+e*o*u)*w,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,g=s*f,x=a*h,m=a*f,p=o*f,y=l*c,v=l*h,_=l*f,R=i.x,S=i.y,w=i.z;return n[0]=(1-(x+p))*R,n[1]=(d+_)*R,n[2]=(g-v)*R,n[3]=0,n[4]=(d-_)*S,n[5]=(1-(u+p))*S,n[6]=(m+y)*S,n[7]=0,n[8]=(g+v)*w,n[9]=(m-y)*w,n[10]=(1-(u+x))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Pn.set(n[0],n[1],n[2]).length(),a=Pn.set(n[4],n[5],n[6]).length(),o=Pn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],ci.copy(this);let c=1/s,h=1/a,f=1/o;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,e.setFromRotationMatrix(ci),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=Di){let l=this.elements,c=2*s/(e-t),h=2*s/(i-n),f=(e+t)/(e-t),u=(i+n)/(i-n),d,g;if(o===Di)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===yr)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Di){let l=this.elements,c=1/(e-t),h=1/(i-n),f=1/(a-s),u=(e+t)*c,d=(i+n)*h,g,x;if(o===Di)g=(a+s)*f,x=-2*f;else if(o===yr)g=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Pn=new V,ci=new le,hu=new V(0,0,0),uu=new V(1,1,1),Yi=new V,Zs=new V,Ke=new V,Dl=new le,zl=new Oe,ni=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zl.setFromEuler(this),this.setFromQuaternion(zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fu=0,Ul=new V,Ln=new Oe,Ai=new le,Ks=new V,ys=new V,du=new V,pu=new Oe,Nl=new V(1,0,0),kl=new V(0,1,0),Fl=new V(0,0,1),Ol={type:"added"},mu={type:"removed"},Dn={type:"childadded",child:null},la={type:"childremoved",child:null},Be=class r extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new V,e=new ni,i=new Oe,n=new V(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new le},normalMatrix:{value:new Ft}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.premultiply(Ln),this}rotateX(t){return this.rotateOnAxis(Nl,t)}rotateY(t){return this.rotateOnAxis(kl,t)}rotateZ(t){return this.rotateOnAxis(Fl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nl,t)}translateY(t){return this.translateOnAxis(kl,t)}translateZ(t){return this.translateOnAxis(Fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ks.copy(t):Ks.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(ys,Ks,this.up):Ai.lookAt(Ks,ys,this.up),this.quaternion.setFromRotationMatrix(Ai),n&&(Ai.extractRotation(n.matrixWorld),Ln.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ol),Dn.child=t,this.dispatchEvent(Dn),Dn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mu),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ol),Dn.child=t,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,du),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Be.DEFAULT_UP=new V(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new V,Ri=new V,ca=new V,Ci=new V,zn=new V,Un=new V,Bl=new V,ha=new V,ua=new V,fa=new V,da=new de,pa=new de,ma=new de,cn=class r{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),hi.subVectors(t,e),n.cross(hi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){hi.subVectors(n,e),Ri.subVectors(i,e),ca.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Ri),l=hi.dot(ca),c=Ri.dot(Ri),h=Ri.dot(ca),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return da.setScalar(0),pa.setScalar(0),ma.setScalar(0),da.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,i),ma.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(da,s.x),a.addScaledVector(pa,s.y),a.addScaledVector(ma,s.z),a}static isFrontFacing(t,e,i,n){return hi.subVectors(i,e),Ri.subVectors(t,e),hi.cross(Ri).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),hi.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;zn.subVectors(n,i),Un.subVectors(s,i),ha.subVectors(t,i);let l=zn.dot(ha),c=Un.dot(ha);if(l<=0&&c<=0)return e.copy(i);ua.subVectors(t,n);let h=zn.dot(ua),f=Un.dot(ua);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(zn,a);fa.subVectors(t,s);let d=zn.dot(fa),g=Un.dot(fa);if(g>=0&&d<=g)return e.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Un,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Bl.subVectors(s,n),o=(f-h)/(f-h+(d-g)),e.copy(n).addScaledVector(Bl,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(zn,a).addScaledVector(Un,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Js={h:0,s:0,l:0};function ga(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=iu(t,1),e=Ue(e,0,1),i=Ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=ga(a,s,t+1/3),this.g=ga(a,s,t),this.b=ga(a,s,t-1/3)}return Zt.toWorkingColorSpace(this,n),this}setStyle(t,e=Xe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Uc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Zt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ue(Ie.r*255,0,255))*65536+Math.round(Ue(Ie.g*255,0,255))*256+Math.round(Ue(Ie.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ie.copy(this),e);let i=Ie.r,n=Ie.g,s=Ie.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Xe){Zt.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,i=Ie.g,n=Ie.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Js);let i=Qr($i.h,Js.h,e),n=Qr($i.s,Js.s,e),s=Qr($i.l,Js.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new yt;yt.NAMES=Uc;var gu=0,pn=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Us(),this.name="",this.blending=Vn,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=En,this.stencilZFail=En,this.stencilZPass=En,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vn&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Aa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ra&&(i.blendDst=this.blendDst),this.blendEquation!==ln&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==En&&(i.stencilFail=this.stencilFail),this.stencilZFail!==En&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==En&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mn=class extends pn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ge=new V,js=new Xt,Fe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wl,this.updateRanges=[],this.gpuType=qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=We(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}};var wr=class extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Tr=class extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},xu=0,ei=new le,xa=new Be,Nn=new V,Je=new Ni,_s=new Ni,_e=new V,$e=class r extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zc(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ft().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(Je.min,_s.min),Je.expandByPoint(_e),_e.addVectors(Je.max,_s.max),Je.expandByPoint(_e)):(Je.expandByPoint(_s.min),Je.expandByPoint(_s.max))}Je.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)_e.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(_e));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_e.fromBufferAttribute(o,c),l&&(Nn.fromBufferAttribute(t,c),_e.add(Nn)),n=Math.max(n,i.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new V,l[A]=new V;let c=new V,h=new V,f=new V,u=new Xt,d=new Xt,g=new Xt,x=new V,m=new V;function p(A,b,M){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),u.fromBufferAttribute(s,A),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),o[A].add(x),o[b].add(x),o[M].add(x),l[A].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,b=y.length;A<b;++A){let M=y[A],I=M.start,k=M.count;for(let L=I,P=I+k;L<P;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new V,_=new V,R=new V,S=new V;function w(A){R.fromBufferAttribute(n,A),S.copy(R);let b=o[A];v.copy(b),v.sub(R.multiplyScalar(R.dot(b))).normalize(),_.crossVectors(S,b);let I=_.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,b=y.length;A<b;++A){let M=y[A],I=M.start,k=M.count;for(let L=I,P=I+k;L<P;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new V,s=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),f.subVectors(n,s),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),f.subVectors(n,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Fe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hl=new le,nn=new xo,Qs=new dn,Vl=new V,tr=new V,er=new V,ir=new V,va=new V,nr=new V,Gl=new V,sr=new V,Vt=class extends Be{constructor(t=new $e,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){nr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(va.fromBufferAttribute(f,t),a?nr.addScaledVector(va,h):nr.addScaledVector(va.sub(e),h))}e.add(nr)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(s),nn.copy(t.ray).recast(t.near),!(Qs.containsPoint(nn.origin)===!1&&(nn.intersectSphere(Qs,Vl)===null||nn.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(Hl.copy(s).invert(),nn.copy(t.ray).applyMatrix4(Hl),!(i.boundingBox!==null&&nn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,nn)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,R=v;_<R;_+=3){let S=o.getX(_),w=o.getX(_+1),A=o.getX(_+2);n=rr(this,p,t,i,c,h,f,S,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);n=rr(this,a,t,i,c,h,f,y,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,R=v;_<R;_+=3){let S=_,w=_+1,A=_+2;n=rr(this,p,t,i,c,h,f,S,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;n=rr(this,a,t,i,c,h,f,y,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function vu(r,t,e,i,n,s,a,o){let l;if(t.side===Pe?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Ji,o),l===null)return null;sr.copy(o),sr.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:r}}function rr(r,t,e,i,n,s,a,o,l,c){r.getVertexPosition(o,tr),r.getVertexPosition(l,er),r.getVertexPosition(c,ir);let h=vu(r,t,e,i,tr,er,ir,Gl);if(h){let f=new V;cn.getBarycoord(Gl,tr,er,ir,f),n&&(h.uv=cn.getInterpolatedAttribute(n,o,l,c,f,new Xt)),s&&(h.uv1=cn.getInterpolatedAttribute(s,o,l,c,f,new Xt)),a&&(h.normal=cn.getInterpolatedAttribute(a,o,l,c,f,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};cn.getNormal(tr,er,ir,u.normal),h.face=u,h.barycoord=f}return h}var Mi=class r extends $e{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function g(x,m,p,y,v,_,R,S,w,A,b){let M=_/w,I=R/A,k=_/2,L=R/2,P=S/2,G=w+1,H=A+1,q=0,F=0,B=new V;for(let tt=0;tt<H;tt++){let at=tt*I-L;for(let mt=0;mt<G;mt++){let _t=mt*M-k;B[x]=_t*y,B[m]=at*v,B[p]=P,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=S>0?1:-1,h.push(B.x,B.y,B.z),f.push(mt/w),f.push(1-tt/A),q+=1}}for(let tt=0;tt<A;tt++)for(let at=0;at<w;at++){let mt=u+at+G*tt,_t=u+at+G*(tt+1),$=u+(at+1)+G*(tt+1),it=u+(at+1)+G*tt;l.push(mt,_t,it),l.push(_t,$,it),F+=6}o.addGroup(d,F,b),d+=F,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Jn(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ze(r){let t={};for(let e=0;e<r.length;e++){let i=Jn(r[e]);for(let n in i)t[n]=i[n]}return t}function yu(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Nc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var _u={clone:Jn,merge:ze},Mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends pn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Er=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new V,Wl=new Xt,Xl=new Xt,Ne=class extends Er{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kn=-90,Fn=1,As=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ne(kn,Fn,t,e);n.layers=this.layers,this.add(n);let s=new Ne(kn,Fn,t,e);s.layers=this.layers,this.add(s);let a=new Ne(kn,Fn,t,e);a.layers=this.layers,this.add(a);let o=new Ne(kn,Fn,t,e);o.layers=this.layers,this.add(o);let l=new Ne(kn,Fn,t,e);l.layers=this.layers,this.add(l);let c=new Ne(kn,Fn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ar=class extends Ye{constructor(t,e,i,n,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Yn,super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rs=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ar(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Mi(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pe,blending:Ki});s.uniforms.tEquirect.value=e;let a=new Vt(n,s),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=xi),new As(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},ya=new V,Su=new V,wu=new Ft,Pi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=ya.subVectors(i,e).cross(Su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ya),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wu.getNormalMatrix(t),n=this.coplanarPoint(ya).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},sn=new dn,ar=new V,Cs=class{constructor(t=new Pi,e=new Pi,i=new Pi,n=new Pi,s=new Pi,a=new Pi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di){let i=this.planes,n=t.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],f=n[6],u=n[7],d=n[8],g=n[9],x=n[10],m=n[11],p=n[12],y=n[13],v=n[14],_=n[15];if(i[0].setComponents(l-s,u-c,m-d,_-p).normalize(),i[1].setComponents(l+s,u+c,m+d,_+p).normalize(),i[2].setComponents(l+a,u+h,m+g,_+y).normalize(),i[3].setComponents(l-a,u-h,m-g,_-y).normalize(),i[4].setComponents(l-o,u-f,m-x,_-v).normalize(),e===Di)i[5].setComponents(l+o,u+f,m+x,_+v).normalize();else if(e===yr)i[5].setComponents(o,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sn)}intersectsSprite(t){return sn.center.set(0,0,0),sn.radius=.7071067811865476,sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(sn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ar.x=n.normal.x>0?t.max.x:t.min.x,ar.y=n.normal.y>0?t.max.y:t.min.y,ar.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kc(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Tu(r){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(r.bindBuffer(c,o),f.length===0)r.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var ki=class r extends $e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*u-a;for(let v=0;v<c;v++){let _=v*f-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,_=y+c*(p+1),R=y+1+c*(p+1),S=y+1+c*p;d.push(v,_,S),d.push(_,R,S)}this.setIndex(d),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zu=`#ifdef USE_BATCHING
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
#endif`,Uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zu=`#define PI 3.141592653589793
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
} // validated`,Ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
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
#endif`,Tf=`struct PhysicalMaterial {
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
}`,Ef=`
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nf=`#if defined( USE_POINTS_UV )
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
#endif`,kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,td=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ed=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ad=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ud=`float getShadowMask() {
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
}`,fd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dd=`#ifdef USE_SKINNING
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
#endif`,pd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,md=`#ifdef USE_SKINNING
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
#endif`,gd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,Md=`#ifdef USE_TRANSMISSION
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ad=`uniform sampler2D t2D;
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ld=`#include <common>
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
}`,Dd=`#if DEPTH_PACKING == 3200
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
}`,zd=`#define DISTANCE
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
}`,Ud=`#define DISTANCE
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
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fd=`uniform float scale;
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
}`,Od=`uniform vec3 diffuse;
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
}`,Bd=`#include <common>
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
}`,Hd=`uniform vec3 diffuse;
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
}`,Vd=`#define LAMBERT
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
}`,Gd=`#define LAMBERT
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
}`,Wd=`#define MATCAP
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
}`,Xd=`#define MATCAP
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
}`,qd=`#define NORMAL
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
}`,Yd=`#define NORMAL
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
}`,$d=`#define PHONG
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
}`,Zd=`#define PHONG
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
}`,Kd=`#define STANDARD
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
}`,Jd=`#define STANDARD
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
}`,jd=`#define TOON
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
}`,Qd=`#define TOON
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
}`,tp=`uniform float size;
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
}`,ep=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,np=`uniform vec3 color;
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
}`,sp=`uniform float rotation;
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
}`,rp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Eu,alphahash_pars_fragment:Au,alphamap_fragment:Ru,alphamap_pars_fragment:Cu,alphatest_fragment:Iu,alphatest_pars_fragment:Pu,aomap_fragment:Lu,aomap_pars_fragment:Du,batching_pars_vertex:zu,batching_vertex:Uu,begin_vertex:Nu,beginnormal_vertex:ku,bsdfs:Fu,iridescence_fragment:Ou,bumpmap_pars_fragment:Bu,clipping_planes_fragment:Hu,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Gu,clipping_planes_vertex:Wu,color_fragment:Xu,color_pars_fragment:qu,color_pars_vertex:Yu,color_vertex:$u,common:Zu,cube_uv_reflection_fragment:Ku,defaultnormal_vertex:Ju,displacementmap_pars_vertex:ju,displacementmap_vertex:Qu,emissivemap_fragment:tf,emissivemap_pars_fragment:ef,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:af,envmap_pars_fragment:of,envmap_pars_vertex:lf,envmap_physical_pars_fragment:yf,envmap_vertex:cf,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:ff,fog_pars_fragment:df,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:xf,lights_pars_begin:vf,lights_toon_fragment:_f,lights_toon_pars_fragment:Mf,lights_phong_fragment:bf,lights_phong_pars_fragment:Sf,lights_physical_fragment:wf,lights_physical_pars_fragment:Tf,lights_fragment_begin:Ef,lights_fragment_maps:Af,lights_fragment_end:Rf,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:Lf,map_fragment:Df,map_pars_fragment:zf,map_particle_fragment:Uf,map_particle_pars_fragment:Nf,metalnessmap_fragment:kf,metalnessmap_pars_fragment:Ff,morphinstance_vertex:Of,morphcolor_vertex:Bf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Gf,normal_fragment_begin:Wf,normal_fragment_maps:Xf,normal_pars_fragment:qf,normal_pars_vertex:Yf,normal_vertex:$f,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Qf,opaque_fragment:td,packing:ed,premultiplied_alpha_fragment:id,project_vertex:nd,dithering_fragment:sd,dithering_pars_fragment:rd,roughnessmap_fragment:ad,roughnessmap_pars_fragment:od,shadowmap_pars_fragment:ld,shadowmap_pars_vertex:cd,shadowmap_vertex:hd,shadowmask_pars_fragment:ud,skinbase_vertex:fd,skinning_pars_vertex:dd,skinning_vertex:pd,skinnormal_vertex:md,specularmap_fragment:gd,specularmap_pars_fragment:xd,tonemapping_fragment:vd,tonemapping_pars_fragment:yd,transmission_fragment:_d,transmission_pars_fragment:Md,uv_pars_fragment:bd,uv_pars_vertex:Sd,uv_vertex:wd,worldpos_vertex:Td,background_vert:Ed,background_frag:Ad,backgroundCube_vert:Rd,backgroundCube_frag:Cd,cube_vert:Id,cube_frag:Pd,depth_vert:Ld,depth_frag:Dd,distanceRGBA_vert:zd,distanceRGBA_frag:Ud,equirect_vert:Nd,equirect_frag:kd,linedashed_vert:Fd,linedashed_frag:Od,meshbasic_vert:Bd,meshbasic_frag:Hd,meshlambert_vert:Vd,meshlambert_frag:Gd,meshmatcap_vert:Wd,meshmatcap_frag:Xd,meshnormal_vert:qd,meshnormal_frag:Yd,meshphong_vert:$d,meshphong_frag:Zd,meshphysical_vert:Kd,meshphysical_frag:Jd,meshtoon_vert:jd,meshtoon_frag:Qd,points_vert:tp,points_frag:ep,shadow_vert:ip,shadow_frag:np,sprite_vert:sp,sprite_frag:rp},lt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},mi={basic:{uniforms:ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ze([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ze([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ze([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ze([lt.points,lt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ze([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ze([lt.common,lt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ze([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ze([lt.sprite,lt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:ze([lt.common,lt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:ze([lt.lights,lt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};mi.physical={uniforms:ze([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var or={r:0,b:0,g:0},rn=new ni,ap=new le;function op(r,t,e,i,n,s,a){let o=new yt(0),l=s===!0?0:1,c,h,f=null,u=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=g(y);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===zr)?(h===void 0&&(h=new Vt(new Mi(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Jn(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),rn.copy(v.backgroundRotation),rn.x*=-1,rn.y*=-1,rn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(rn)),h.material.toneMapped=Zt.getTransfer(_.colorSpace)!==se,(f!==_||u!==_.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Vt(new ki(2,2),new we({name:"BackgroundMaterial",uniforms:Jn(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(_.colorSpace)!==se,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(or,Nc(r)),i.buffers.color.setClear(or.r,or.g,or.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m}}function lp(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(M,I,k,L,P){let G=!1,H=f(L,k,I);s!==H&&(s=H,c(s.object)),G=d(M,L,k,P),G&&g(M,L,k,P),P!==null&&t.update(P,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(M,I,k,L),P!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function f(M,I,k){let L=k.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let G=P[I.id];G===void 0&&(G={},P[I.id]=G);let H=G[L];return H===void 0&&(H=u(l()),G[L]=H),H}function u(M){let I=[],k=[],L=[];for(let P=0;P<e;P++)I[P]=0,k[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,I,k,L){let P=s.attributes,G=I.attributes,H=0,q=k.getAttributes();for(let F in q)if(q[F].location>=0){let tt=P[F],at=G[F];if(at===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),tt===void 0||tt.attribute!==at||at&&tt.data!==at.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function g(M,I,k,L){let P={},G=I.attributes,H=0,q=k.getAttributes();for(let F in q)if(q[F].location>=0){let tt=G[F];tt===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));let at={};at.attribute=tt,tt&&tt.data&&(at.data=tt.data),P[F]=at,H++}s.attributes=P,s.attributesNum=H,s.index=L}function x(){let M=s.newAttributes;for(let I=0,k=M.length;I<k;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let k=s.newAttributes,L=s.enabledAttributes,P=s.attributeDivisors;k[M]=1,L[M]===0&&(r.enableVertexAttribArray(M),L[M]=1),P[M]!==I&&(r.vertexAttribDivisor(M,I),P[M]=I)}function y(){let M=s.newAttributes,I=s.enabledAttributes;for(let k=0,L=I.length;k<L;k++)I[k]!==M[k]&&(r.disableVertexAttribArray(k),I[k]=0)}function v(M,I,k,L,P,G,H){H===!0?r.vertexAttribIPointer(M,I,k,P,G):r.vertexAttribPointer(M,I,k,L,P,G)}function _(M,I,k,L){x();let P=L.attributes,G=k.getAttributes(),H=I.defaultAttributeValues;for(let q in G){let F=G[q];if(F.location>=0){let B=P[q];if(B===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),B!==void 0){let tt=B.normalized,at=B.itemSize,mt=t.get(B);if(mt===void 0)continue;let _t=mt.buffer,$=mt.type,it=mt.bytesPerElement,ht=$===r.INT||$===r.UNSIGNED_INT||B.gpuType===Ho;if(B.isInterleavedBufferAttribute){let st=B.data,wt=st.stride,At=B.offset;if(st.isInstancedInterleavedBuffer){for(let Ct=0;Ct<F.locationSize;Ct++)p(F.location+Ct,st.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ct=0;Ct<F.locationSize;Ct++)m(F.location+Ct);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let Ct=0;Ct<F.locationSize;Ct++)v(F.location+Ct,at/F.locationSize,$,tt,wt*it,(At+at/F.locationSize*Ct)*it,ht)}else{if(B.isInstancedBufferAttribute){for(let st=0;st<F.locationSize;st++)p(F.location+st,B.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let st=0;st<F.locationSize;st++)m(F.location+st);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let st=0;st<F.locationSize;st++)v(F.location+st,at/F.locationSize,$,tt,at*it,at/F.locationSize*st*it,ht)}}else if(H!==void 0){let tt=H[q];if(tt!==void 0)switch(tt.length){case 2:r.vertexAttrib2fv(F.location,tt);break;case 3:r.vertexAttrib3fv(F.location,tt);break;case 4:r.vertexAttrib4fv(F.location,tt);break;default:r.vertexAttrib1fv(F.location,tt)}}}}y()}function R(){A();for(let M in i){let I=i[M];for(let k in I){let L=I[k];for(let P in L)h(L[P].object),delete L[P];delete I[k]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let k in I){let L=I[k];for(let P in L)h(L[P].object),delete L[P];delete I[k]}delete i[M.id]}function w(M){for(let I in i){let k=i[I];if(k[M.id]===void 0)continue;let L=k[M.id];for(let P in L)h(L[P].object),delete L[P];delete k[M.id]}}function A(){b(),a=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function cp(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,f){f!==0&&(r.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hp(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(w){return!(w!==ke&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ui&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qe&&!A)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:R,maxSamples:S}}function up(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Pi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=r.get(f);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:i,v=y*4,_=p.clippingState||null;l.value=_,_=h(g,u,v,d);for(let R=0;R!==v;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)a.copy(f[v]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function fp(r){let t=new WeakMap;function e(a,o){return o===Na?a.mapping=Yn:o===ka&&(a.mapping=$n),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Na||o===ka)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Rs(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var jn=class extends Er{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hn=4,ql=[.125,.215,.35,.446,.526,.582],hn=20,_a=new jn,Yl=new yt,Ma=null,ba=0,Sa=0,wa=!1,on=(1+Math.sqrt(5))/2,On=1/on,$l=[new V(-on,On,0),new V(on,On,0),new V(-On,0,on),new V(On,0,on),new V(0,on,-On),new V(0,on,On),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Qn=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ma=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,ba,Sa),this._renderer.xr.enabled=wa,t.scissorTest=!1,lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yn||t.mapping===$n?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Fi,format:ke,colorSpace:ns,depthBuffer:!1},n=Zl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dp(s)),this._blurMaterial=pp(s,t,e)}return n}_compileMaterial(t){let e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,i,n){let o=new Ne(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Yl),h.toneMapping=yi,h.autoClear=!1;let d=new mn({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),g=new Vt(new Mi,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Yl),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;lr(n,y*v,p>2?v:0,v,v),h.setRenderTarget(n),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Yn||t.mapping===$n;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;lr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,_a)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$l[(n-s-1)%$l.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Vt(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*hn-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):hn;m>hn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hn}`);let p=[],y=0;for(let w=0;w<hn;++w){let A=w/x,b=Math.exp(-A*A/2);p.push(b),w===0?y+=b:w<m&&(y+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let _=this._sizeLods[n],R=3*_*(n>v-Hn?n-v+Hn:0),S=4*(this._cubeSize-_);lr(e,R,S,3*_,2*_),l.setRenderTarget(e),l.render(f,_a)}};function dp(r){let t=[],e=[],i=[],n=r,s=r-Hn+1+ql.length;for(let a=0;a<s;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>r-Hn?l=ql[a-r+Hn-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,A=S>2?0:-1,b=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(b,x*g*S),v.set(u,m*g*S);let M=[S,S,S,S,S,S];_.set(M,p*g*S)}let R=new $e;R.setAttribute("position",new Fe(y,x)),R.setAttribute("uv",new Fe(v,m)),R.setAttribute("faceIndex",new Fe(_,p)),t.push(R),n>Hn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zl(r,t,e){let i=new ii(r,t,e);return i.texture.mapping=zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lr(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function pp(r,t,e){let i=new Float32Array(hn),n=new V(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:hn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Kl(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Jl(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function mp(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Na||l===ka,h=l===Yn||l===$n;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Qn(r)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new Qn(r)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function gp(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ss("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function xp(r,t,e,i){let n={},s=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete n[u.id];let d=s.get(u);d&&(t.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)t.update(u[g],r.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let R=y[v+0],S=y[v+1],w=y[v+2];u.push(R,S,S,w,w,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let R=v+0,S=v+1,w=v+2;u.push(R,S,S,w,w,R)}}else return;let m=new(zc(u)?Tr:wr)(u,1);m.version=x;let p=s.get(f);p&&t.remove(p),s.set(f,m)}function h(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function vp(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),e.update(d,i,1)}function c(u,d,g){g!==0&&(r.drawElementsInstanced(i,d,s,u*a,g),e.update(d,i,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function yp(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function _p(r,t,e){let i=new WeakMap,n=new de;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let b=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*R*4*f),w=new br(S,_,R,f);w.type=qe,w.needsUpdate=!0;let A=v*4;for(let M=0;M<f;M++){let I=m[M],k=p[M],L=y[M],P=_*R*4*M;for(let G=0;G<I.count;G++){let H=G*A;d===!0&&(n.fromBufferAttribute(I,G),S[P+H+0]=n.x,S[P+H+1]=n.y,S[P+H+2]=n.z,S[P+H+3]=0),g===!0&&(n.fromBufferAttribute(k,G),S[P+H+4]=n.x,S[P+H+5]=n.y,S[P+H+6]=n.z,S[P+H+7]=0),x===!0&&(n.fromBufferAttribute(L,G),S[P+H+8]=n.x,S[P+H+9]=n.y,S[P+H+10]=n.z,S[P+H+11]=L.itemSize===4?n.w:1)}}u={count:f,texture:w,size:new Xt(_,R)},i.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Mp(r,t,e,i){let n=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return f}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var ts=class extends Ye{constructor(t,e,i,n,s,a,o,l,c,h=Gn){if(h!==Gn&&h!==Kn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Gn&&(i=fn),i===void 0&&h===Kn&&(i=Zn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fc=new Ye,jl=new ts(1,1),Oc=new br,Bc=new go,Hc=new Ar,Ql=[],tc=[],ec=new Float32Array(16),ic=new Float32Array(9),nc=new Float32Array(4);function ss(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Ql[n];if(s===void 0&&(s=new Float32Array(n),Ql[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function xe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ve(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Nr(r,t){let e=tc[t];e===void 0&&(e=new Int32Array(t),tc[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function bp(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Sp(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2fv(this.addr,t),ve(e,t)}}function wp(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;r.uniform3fv(this.addr,t),ve(e,t)}}function Tp(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4fv(this.addr,t),ve(e,t)}}function Ep(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,i))return;nc.set(i),r.uniformMatrix2fv(this.addr,!1,nc),ve(e,i)}}function Ap(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,i))return;ic.set(i),r.uniformMatrix3fv(this.addr,!1,ic),ve(e,i)}}function Rp(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,i))return;ec.set(i),r.uniformMatrix4fv(this.addr,!1,ec),ve(e,i)}}function Cp(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ip(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2iv(this.addr,t),ve(e,t)}}function Pp(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;r.uniform3iv(this.addr,t),ve(e,t)}}function Lp(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4iv(this.addr,t),ve(e,t)}}function Dp(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function zp(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2uiv(this.addr,t),ve(e,t)}}function Up(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;r.uniform3uiv(this.addr,t),ve(e,t)}}function Np(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4uiv(this.addr,t),ve(e,t)}}function kp(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(jl.compareFunction=Dc,s=jl):s=Fc,e.setTexture2D(t||s,n)}function Fp(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Bc,n)}function Op(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Hc,n)}function Bp(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Oc,n)}function Hp(r){switch(r){case 5126:return bp;case 35664:return Sp;case 35665:return wp;case 35666:return Tp;case 35674:return Ep;case 35675:return Ap;case 35676:return Rp;case 5124:case 35670:return Cp;case 35667:case 35671:return Ip;case 35668:case 35672:return Pp;case 35669:case 35673:return Lp;case 5125:return Dp;case 36294:return zp;case 36295:return Up;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}function Vp(r,t){r.uniform1fv(this.addr,t)}function Gp(r,t){let e=ss(t,this.size,2);r.uniform2fv(this.addr,e)}function Wp(r,t){let e=ss(t,this.size,3);r.uniform3fv(this.addr,e)}function Xp(r,t){let e=ss(t,this.size,4);r.uniform4fv(this.addr,e)}function qp(r,t){let e=ss(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Yp(r,t){let e=ss(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function $p(r,t){let e=ss(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Zp(r,t){r.uniform1iv(this.addr,t)}function Kp(r,t){r.uniform2iv(this.addr,t)}function Jp(r,t){r.uniform3iv(this.addr,t)}function jp(r,t){r.uniform4iv(this.addr,t)}function Qp(r,t){r.uniform1uiv(this.addr,t)}function tm(r,t){r.uniform2uiv(this.addr,t)}function em(r,t){r.uniform3uiv(this.addr,t)}function im(r,t){r.uniform4uiv(this.addr,t)}function nm(r,t,e){let i=this.cache,n=t.length,s=Nr(e,n);xe(i,s)||(r.uniform1iv(this.addr,s),ve(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Fc,s[a])}function sm(r,t,e){let i=this.cache,n=t.length,s=Nr(e,n);xe(i,s)||(r.uniform1iv(this.addr,s),ve(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Bc,s[a])}function rm(r,t,e){let i=this.cache,n=t.length,s=Nr(e,n);xe(i,s)||(r.uniform1iv(this.addr,s),ve(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Hc,s[a])}function am(r,t,e){let i=this.cache,n=t.length,s=Nr(e,n);xe(i,s)||(r.uniform1iv(this.addr,s),ve(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Oc,s[a])}function om(r){switch(r){case 5126:return Vp;case 35664:return Gp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return $p;case 5124:case 35670:return Zp;case 35667:case 35671:return Kp;case 35668:case 35672:return Jp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return tm;case 36295:return em;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}var vo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hp(e.type)}},yo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=om(e.type)}},_o=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Ta=/(\w+)(\])?(\[|\.)?/g;function sc(r,t){r.seq.push(t),r.map[t.id]=t}function lm(r,t,e){let i=r.name,n=i.length;for(Ta.lastIndex=0;;){let s=Ta.exec(i),a=Ta.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){sc(e,c===void 0?new vo(o,r,t):new yo(o,r,t));break}else{let f=e.map[o];f===void 0&&(f=new _o(o),sc(e,f)),e=f}}}var Xn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);lm(s,a,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function rc(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var cm=37297,hm=0;function um(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ac=new Ft;function fm(r){Zt._getMatrix(ac,Zt.workingColorSpace,r);let t=`mat3( ${ac.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case Ur:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function oc(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+um(r.getShaderSource(t),a)}else return n}function dm(r,t){let e=fm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pm(r,t){let e;switch(t){case Oh:e="Linear";break;case Bh:e="Reinhard";break;case Hh:e="Cineon";break;case Vh:e="ACESFilmic";break;case Wh:e="AgX";break;case Xh:e="Neutral";break;case Gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cr=new V;function mm(){Zt.getLuminanceCoefficients(cr);let r=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function xm(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vm(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ws(r){return r!==""}function lc(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(r){return r.replace(ym,Mm)}var _m=new Map;function Mm(r,t){let e=Ht[t];if(e===void 0){let i=_m.get(t);if(i!==void 0)e=Ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mo(e)}var bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(r){return r.replace(bm,Sm)}function Sm(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function uc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wm(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Bo?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Tm(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Yn:case $n:t="ENVMAP_TYPE_CUBE";break;case zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Em(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===$n&&(t="ENVMAP_MODE_REFRACTION"),t}function Am(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Mc:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case Fh:t="ENVMAP_BLENDING_ADD";break}return t}function Rm(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Cm(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wm(e),c=Tm(e),h=Em(e),f=Am(e),u=Rm(e),d=gm(e),g=xm(s),x=n.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(m=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==yi?pm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,dm("linearToOutputTexel",e.outputColorSpace),mm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),a=Mo(a),a=lc(a,e),a=cc(a,e),o=Mo(o),o=lc(o,e),o=cc(o,e),a=hc(a),o=hc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,_=y+p+o,R=rc(n,n.VERTEX_SHADER,v),S=rc(n,n.FRAGMENT_SHADER,_);n.attachShader(x,R),n.attachShader(x,S),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function w(I){if(r.debug.checkShaderErrors){let k=n.getProgramInfoLog(x).trim(),L=n.getShaderInfoLog(R).trim(),P=n.getShaderInfoLog(S).trim(),G=!0,H=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,R,S);else{let q=oc(n,R,"vertex"),F=oc(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+q+`
`+F)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||P==="")&&(H=!1);H&&(I.diagnostics={runnable:G,programLog:k,vertexShader:{log:L,prefix:m},fragmentShader:{log:P,prefix:p}})}n.deleteShader(R),n.deleteShader(S),A=new Xn(n,x),b=vm(n,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,cm)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=S,this}var Im=0,bo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new So(t),e.set(t,i)),i}},So=class{constructor(t){this.id=Im++,this.code=t,this.usedTimes=0}};function Pm(r,t,e,i,n,s,a){let o=new Sr,l=new bo,c=new Set,h=[],f=n.logarithmicDepthBuffer,u=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,k,L){let P=k.fog,G=L.geometry,H=b.isMeshStandardMaterial?k.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),F=q&&q.mapping===zr?q.image.height:null,B=g[b.type];b.precision!==null&&(d=n.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=tt!==void 0?tt.length:0,mt=0;G.morphAttributes.position!==void 0&&(mt=1),G.morphAttributes.normal!==void 0&&(mt=2),G.morphAttributes.color!==void 0&&(mt=3);let _t,$,it,ht;if(B){let ie=mi[B];_t=ie.vertexShader,$=ie.fragmentShader}else _t=b.vertexShader,$=b.fragmentShader,l.update(b),it=l.getVertexShaderID(b),ht=l.getFragmentShaderID(b);let st=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),At=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,Jt=!!b.map,Ot=!!b.matcap,ne=!!q,D=!!b.aoMap,Se=!!b.lightMap,Wt=!!b.bumpMap,qt=!!b.normalMap,Rt=!!b.displacementMap,jt=!!b.emissiveMap,ot=!!b.metalnessMap,C=!!b.roughnessMap,T=b.anisotropy>0,O=b.clearcoat>0,j=b.dispersion>0,et=b.iridescence>0,Z=b.sheen>0,Tt=b.transmission>0,ut=T&&!!b.anisotropyMap,gt=O&&!!b.clearcoatMap,$t=O&&!!b.clearcoatNormalMap,nt=O&&!!b.clearcoatRoughnessMap,xt=et&&!!b.iridescenceMap,It=et&&!!b.iridescenceThicknessMap,Dt=Z&&!!b.sheenColorMap,vt=Z&&!!b.sheenRoughnessMap,Yt=!!b.specularMap,Bt=!!b.specularColorMap,ae=!!b.specularIntensityMap,z=Tt&&!!b.transmissionMap,ct=Tt&&!!b.thicknessMap,Y=!!b.gradientMap,Q=!!b.alphaMap,pt=b.alphaTest>0,ft=!!b.alphaHash,Nt=!!b.extensions,pe=yi;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(pe=r.toneMapping);let Re={shaderID:B,shaderType:b.type,shaderName:b.name,vertexShader:_t,fragmentShader:$,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:At,instancingColor:At&&L.instanceColor!==null,instancingMorph:At&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ns,alphaToCoverage:!!b.alphaToCoverage,map:Jt,matcap:Ot,envMap:ne,envMapMode:ne&&q.mapping,envMapCubeUVHeight:F,aoMap:D,lightMap:Se,bumpMap:Wt,normalMap:qt,displacementMap:u&&Rt,emissiveMap:jt,normalMapObjectSpace:qt&&b.normalMapType===$h,normalMapTangentSpace:qt&&b.normalMapType===Lc,metalnessMap:ot,roughnessMap:C,anisotropy:T,anisotropyMap:ut,clearcoat:O,clearcoatMap:gt,clearcoatNormalMap:$t,clearcoatRoughnessMap:nt,dispersion:j,iridescence:et,iridescenceMap:xt,iridescenceThicknessMap:It,sheen:Z,sheenColorMap:Dt,sheenRoughnessMap:vt,specularMap:Yt,specularColorMap:Bt,specularIntensityMap:ae,transmission:Tt,transmissionMap:z,thicknessMap:ct,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Vn&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:pt,alphaHash:ft,combine:b.combine,mapUv:Jt&&x(b.map.channel),aoMapUv:D&&x(b.aoMap.channel),lightMapUv:Se&&x(b.lightMap.channel),bumpMapUv:Wt&&x(b.bumpMap.channel),normalMapUv:qt&&x(b.normalMap.channel),displacementMapUv:Rt&&x(b.displacementMap.channel),emissiveMapUv:jt&&x(b.emissiveMap.channel),metalnessMapUv:ot&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:ut&&x(b.anisotropyMap.channel),clearcoatMapUv:gt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(b.sheenRoughnessMap.channel),specularMapUv:Yt&&x(b.specularMap.channel),specularColorMapUv:Bt&&x(b.specularColorMap.channel),specularIntensityMapUv:ae&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:ct&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(qt||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Jt||Q),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:wt,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:mt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:pe,decodeVideoTexture:Jt&&b.map.isVideoTexture===!0&&Zt.getTransfer(b.map.colorSpace)===se,decodeVideoTextureEmissive:jt&&b.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(b.emissiveMap.colorSpace)===se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Li,flipSided:b.side===Pe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Nt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&b.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let M=g[b.type],I;if(M){let k=mi[M];I=_u.clone(k.uniforms)}else I=b.uniforms;return I}function R(b,M){let I;for(let k=0,L=h.length;k<L;k++){let P=h[k];if(P.cacheKey===M){I=P,++I.usedTimes;break}}return I===void 0&&(I=new Cm(r,M,b,s),h.push(I)),I}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:A}}function Lm(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Dm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function fc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function dc(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(f,u,d,g,x,m){let p=r[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},r[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function o(f,u,d,g,x,m){let p=a(f,u,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function l(f,u,d,g,x,m){let p=a(f,u,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Dm),i.length>1&&i.sort(u||fc),n.length>1&&n.sort(u||fc)}function h(){for(let f=t,u=r.length;f<u;f++){let d=r[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function zm(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new dc,r.set(i,[a])):n>=s.length?(a=new dc,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Um(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new yt};break;case"SpotLight":e={position:new V,direction:new V,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new V,halfWidth:new V,halfHeight:new V};break}return r[t.id]=e,e}}}function Nm(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var km=0;function Fm(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Om(r){let t=new Um,e=Nm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let n=new V,s=new le,a=new le;function o(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,R=0,S=0,w=0;c.sort(Fm);for(let b=0,M=c.length;b<M;b++){let I=c[b],k=I.color,L=I.intensity,P=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*L,f+=k.g*L,u+=k.b*L;else if(I.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(I.sh.coefficients[H],L);w++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,F=e.get(I);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=H,d++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(k).multiplyScalar(L),H.distance=P,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,i.spot[x]=H;let q=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,q.updateMatrices(I),I.castShadow&&S++),i.spotLightMatrix[x]=q.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=G,_++}x++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(k).multiplyScalar(L),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=H,m++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let q=I.shadow,F=e.get(I);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,F.shadowCameraNear=q.camera.near,F.shadowCameraFar=q.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=I.shadow.matrix,v++}i.point[g]=H,g++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(L),H.groundColor.copy(I.groundColor).multiplyScalar(L),i.hemi[p]=H,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==R||A.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+R-S,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=R,A.numLightProbes=w,i.version=km++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function pc(r){let t=new Om(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Bm(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new pc(r),t.set(n,[o])):s>=a.length?(o=new pc(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Is=class extends pn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends pn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vm=`uniform sampler2D shadow_pass;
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
}`;function Gm(r,t,e){let i=new Cs,n=new Xt,s=new Xt,a=new de,o=new Is({depthPacking:$o}),l=new wo,c={},h=e.maxTextureSize,f={[Ji]:Pe,[Pe]:Ji,[Li]:Li},u=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Hm,fragmentShader:Vm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(S,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Ki),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=p!==Ii&&this.type===Ii,P=p===Ii&&this.type!==Ii;for(let G=0,H=S.length;G<H;G++){let q=S[G],F=q.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let B=F.getFrameExtents();if(n.multiply(B),s.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/B.x),n.x=s.x*B.x,F.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/B.y),n.y=s.y*B.y,F.mapSize.y=s.y)),F.map===null||L===!0||P===!0){let at=this.type!==Ii?{minFilter:je,magFilter:je}:{};F.map!==null&&F.map.dispose(),F.map=new ii(n.x,n.y,at),F.map.texture.name=q.name+".shadowMap",F.camera.updateProjectionMatrix()}r.setRenderTarget(F.map),r.clear();let tt=F.getViewportCount();for(let at=0;at<tt;at++){let mt=F.getViewport(at);a.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),k.viewport(a),F.updateMatrices(q,at),i=F.getFrustum(),_(w,A,F.camera,q,this.type)}F.isPointLightShadow!==!0&&this.type===Ii&&y(F,A),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,M,I)};function y(S,w){let A=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ii(n.x,n.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(w,null,A,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(w,null,A,d,x,null)}function v(S,w,A,b){let M=null,I=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)M=I;else if(M=A.isPointLight===!0?l:o,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let k=M.uuid,L=w.uuid,P=c[k];P===void 0&&(P={},c[k]=P);let G=P[L];G===void 0&&(G=M.clone(),P[L]=G,w.addEventListener("dispose",R)),M=G}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Ii?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=r.properties.get(M);k.light=A}return M}function _(S,w,A,b,M){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ii)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let L=t.update(S),P=S.material;if(Array.isArray(P)){let G=L.groups;for(let H=0,q=G.length;H<q;H++){let F=G[H],B=P[F.materialIndex];if(B&&B.visible){let tt=v(S,B,b,M);S.onBeforeShadow(r,S,w,A,L,tt,F),r.renderBufferDirect(A,null,L,tt,S,F),S.onAfterShadow(r,S,w,A,L,tt,F)}}}else if(P.visible){let G=v(S,P,b,M);S.onBeforeShadow(r,S,w,A,L,G,null),r.renderBufferDirect(A,null,L,G,S,null),S.onAfterShadow(r,S,w,A,L,G,null)}}let k=S.children;for(let L=0,P=k.length;L<P;L++)_(k[L],w,A,b,M)}function R(S){S.target.removeEventListener("dispose",R);for(let A in c){let b=c[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Wm={[Ca]:Ia,[Pa]:za,[La]:Ua,[qn]:Da,[Ia]:Ca,[za]:Pa,[Ua]:La,[Da]:qn};function Xm(r,t){function e(){let z=!1,ct=new de,Y=null,Q=new de(0,0,0,0);return{setMask:function(pt){Y!==pt&&!z&&(r.colorMask(pt,pt,pt,pt),Y=pt)},setLocked:function(pt){z=pt},setClear:function(pt,ft,Nt,pe,Re){Re===!0&&(pt*=pe,ft*=pe,Nt*=pe),ct.set(pt,ft,Nt,pe),Q.equals(ct)===!1&&(r.clearColor(pt,ft,Nt,pe),Q.copy(ct))},reset:function(){z=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let z=!1,ct=!1,Y=null,Q=null,pt=null;return{setReversed:function(ft){if(ct!==ft){let Nt=t.get("EXT_clip_control");ct?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let pe=pt;pt=null,this.setClear(pe)}ct=ft},getReversed:function(){return ct},setTest:function(ft){ft?st(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!z&&(r.depthMask(ft),Y=ft)},setFunc:function(ft){if(ct&&(ft=Wm[ft]),Q!==ft){switch(ft){case Ca:r.depthFunc(r.NEVER);break;case Ia:r.depthFunc(r.ALWAYS);break;case Pa:r.depthFunc(r.LESS);break;case qn:r.depthFunc(r.LEQUAL);break;case La:r.depthFunc(r.EQUAL);break;case Da:r.depthFunc(r.GEQUAL);break;case za:r.depthFunc(r.GREATER);break;case Ua:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=ft}},setLocked:function(ft){z=ft},setClear:function(ft){pt!==ft&&(ct&&(ft=1-ft),r.clearDepth(ft),pt=ft)},reset:function(){z=!1,Y=null,Q=null,pt=null,ct=!1}}}function n(){let z=!1,ct=null,Y=null,Q=null,pt=null,ft=null,Nt=null,pe=null,Re=null;return{setTest:function(ie){z||(ie?st(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(ie){ct!==ie&&!z&&(r.stencilMask(ie),ct=ie)},setFunc:function(ie,ai,Si){(Y!==ie||Q!==ai||pt!==Si)&&(r.stencilFunc(ie,ai,Si),Y=ie,Q=ai,pt=Si)},setOp:function(ie,ai,Si){(ft!==ie||Nt!==ai||pe!==Si)&&(r.stencilOp(ie,ai,Si),ft=ie,Nt=ai,pe=Si)},setLocked:function(ie){z=ie},setClear:function(ie){Re!==ie&&(r.clearStencil(ie),Re=ie)},reset:function(){z=!1,ct=null,Y=null,Q=null,pt=null,ft=null,Nt=null,pe=null,Re=null}}}let s=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,R=null,S=null,w=new yt(0,0,0),A=0,b=!1,M=null,I=null,k=null,L=null,P=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=q>=1):F.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=q>=2);let B=null,tt={},at=r.getParameter(r.SCISSOR_BOX),mt=r.getParameter(r.VIEWPORT),_t=new de().fromArray(at),$=new de().fromArray(mt);function it(z,ct,Y,Q){let pt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(z,ft),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Nt=0;Nt<Y;Nt++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,pt):r.texImage2D(ct+Nt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pt);return ft}let ht={};ht[r.TEXTURE_2D]=it(r.TEXTURE_2D,r.TEXTURE_2D,1),ht[r.TEXTURE_CUBE_MAP]=it(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[r.TEXTURE_2D_ARRAY]=it(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ht[r.TEXTURE_3D]=it(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(r.DEPTH_TEST),a.setFunc(qn),Wt(!1),qt(xl),st(r.CULL_FACE),D(Ki);function st(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function wt(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function At(z,ct){return f[z]!==ct?(r.bindFramebuffer(z,ct),f[z]=ct,z===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ct),z===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ct(z,ct){let Y=d,Q=!1;if(z){Y=u.get(ct),Y===void 0&&(Y=[],u.set(ct,Y));let pt=z.textures;if(Y.length!==pt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Nt=pt.length;ft<Nt;ft++)Y[ft]=r.COLOR_ATTACHMENT0+ft;Y.length=pt.length,Q=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,Q=!0);Q&&r.drawBuffers(Y)}function Jt(z){return g!==z?(r.useProgram(z),g=z,!0):!1}let Ot={[ln]:r.FUNC_ADD,[_h]:r.FUNC_SUBTRACT,[Mh]:r.FUNC_REVERSE_SUBTRACT};Ot[bh]=r.MIN,Ot[Sh]=r.MAX;let ne={[wh]:r.ZERO,[Th]:r.ONE,[Eh]:r.SRC_COLOR,[Aa]:r.SRC_ALPHA,[Lh]:r.SRC_ALPHA_SATURATE,[Ih]:r.DST_COLOR,[Rh]:r.DST_ALPHA,[Ah]:r.ONE_MINUS_SRC_COLOR,[Ra]:r.ONE_MINUS_SRC_ALPHA,[Ph]:r.ONE_MINUS_DST_COLOR,[Ch]:r.ONE_MINUS_DST_ALPHA,[Dh]:r.CONSTANT_COLOR,[zh]:r.ONE_MINUS_CONSTANT_COLOR,[Uh]:r.CONSTANT_ALPHA,[Nh]:r.ONE_MINUS_CONSTANT_ALPHA};function D(z,ct,Y,Q,pt,ft,Nt,pe,Re,ie){if(z===Ki){x===!0&&(wt(r.BLEND),x=!1);return}if(x===!1&&(st(r.BLEND),x=!0),z!==yh){if(z!==m||ie!==b){if((p!==ln||_!==ln)&&(r.blendEquation(r.FUNC_ADD),p=ln,_=ln),ie)switch(z){case Vn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xr:r.blendFunc(r.ONE,r.ONE);break;case vl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Vn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xr:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case vl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,v=null,R=null,S=null,w.set(0,0,0),A=0,m=z,b=ie}return}pt=pt||ct,ft=ft||Y,Nt=Nt||Q,(ct!==p||pt!==_)&&(r.blendEquationSeparate(Ot[ct],Ot[pt]),p=ct,_=pt),(Y!==y||Q!==v||ft!==R||Nt!==S)&&(r.blendFuncSeparate(ne[Y],ne[Q],ne[ft],ne[Nt]),y=Y,v=Q,R=ft,S=Nt),(pe.equals(w)===!1||Re!==A)&&(r.blendColor(pe.r,pe.g,pe.b,Re),w.copy(pe),A=Re),m=z,b=!1}function Se(z,ct){z.side===Li?wt(r.CULL_FACE):st(r.CULL_FACE);let Y=z.side===Pe;ct&&(Y=!Y),Wt(Y),z.blending===Vn&&z.transparent===!1?D(Ki):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let Q=z.stencilWrite;o.setTest(Q),Q&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),jt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(z){M!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),M=z)}function qt(z){z!==xh?(st(r.CULL_FACE),z!==I&&(z===xl?r.cullFace(r.BACK):z===vh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),I=z}function Rt(z){z!==k&&(H&&r.lineWidth(z),k=z)}function jt(z,ct,Y){z?(st(r.POLYGON_OFFSET_FILL),(L!==ct||P!==Y)&&(r.polygonOffset(ct,Y),L=ct,P=Y)):wt(r.POLYGON_OFFSET_FILL)}function ot(z){z?st(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function C(z){z===void 0&&(z=r.TEXTURE0+G-1),B!==z&&(r.activeTexture(z),B=z)}function T(z,ct,Y){Y===void 0&&(B===null?Y=r.TEXTURE0+G-1:Y=B);let Q=tt[Y];Q===void 0&&(Q={type:void 0,texture:void 0},tt[Y]=Q),(Q.type!==z||Q.texture!==ct)&&(B!==Y&&(r.activeTexture(Y),B=Y),r.bindTexture(z,ct||ht[z]),Q.type=z,Q.texture=ct)}function O(){let z=tt[B];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{r.compressedTexImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{r.compressedTexImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{r.texSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{r.texSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(){try{r.texStorage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{r.texStorage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{r.texImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{r.texImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(z){_t.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),_t.copy(z))}function vt(z){$.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),$.copy(z))}function Yt(z,ct){let Y=c.get(ct);Y===void 0&&(Y=new WeakMap,c.set(ct,Y));let Q=Y.get(z);Q===void 0&&(Q=r.getUniformBlockIndex(ct,z.name),Y.set(z,Q))}function Bt(z,ct){let Q=c.get(ct).get(z);l.get(ct)!==Q&&(r.uniformBlockBinding(ct,Q,z.__bindingPointIndex),l.set(ct,Q))}function ae(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},B=null,tt={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,R=null,S=null,w=new yt(0,0,0),A=0,b=!1,M=null,I=null,k=null,L=null,P=null,_t.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:st,disable:wt,bindFramebuffer:At,drawBuffers:Ct,useProgram:Jt,setBlending:D,setMaterial:Se,setFlipSided:Wt,setCullFace:qt,setLineWidth:Rt,setPolygonOffset:jt,setScissorTest:ot,activeTexture:C,bindTexture:T,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:xt,texImage3D:It,updateUBOMapping:Yt,uniformBlockBinding:Bt,texStorage2D:$t,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:Tt,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Dt,viewport:vt,reset:ae}}function mc(r,t,e,i){let n=qm(i);switch(e){case Ec:return r*t;case Rc:return r*t;case Cc:return r*t*2;case Wo:return r*t/n.components*n.byteLength;case Xo:return r*t/n.components*n.byteLength;case Ic:return r*t*2/n.components*n.byteLength;case qo:return r*t*2/n.components*n.byteLength;case Ac:return r*t*3/n.components*n.byteLength;case ke:return r*t*4/n.components*n.byteLength;case Yo:return r*t*4/n.components*n.byteLength;case fr:case dr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Va:return Math.max(r,16)*Math.max(t,8)/4;case Oa:case Ha:return Math.max(r,8)*Math.max(t,8)/2;case Ga:case Wa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case to:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case no:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case gr:case ao:case oo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Pc:case lo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case co:case ho:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(r){switch(r){case Ui:case Sc:return{byteLength:1,components:1};case Es:case wc:case Fi:return{byteLength:2,components:1};case Vo:case Go:return{byteLength:2,components:4};case fn:case Ho:case qe:return{byteLength:4,components:1};case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Ym(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return d?new OffscreenCanvas(C,T):_r("canvas")}function x(C,T,O){let j=1,et=ot(C);if((et.width>O||et.height>O)&&(j=O/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(j*et.width),Tt=Math.floor(j*et.height);f===void 0&&(f=g(Z,Tt));let ut=T?g(Z,Tt):f;return ut.width=Z,ut.height=Tt,ut.getContext("2d").drawImage(C,0,0,Z,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+Tt+")."),ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(C,T,O,j,et=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=T;if(T===r.RED&&(O===r.FLOAT&&(Z=r.R32F),O===r.HALF_FLOAT&&(Z=r.R16F),O===r.UNSIGNED_BYTE&&(Z=r.R8)),T===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(Z=r.R8UI),O===r.UNSIGNED_SHORT&&(Z=r.R16UI),O===r.UNSIGNED_INT&&(Z=r.R32UI),O===r.BYTE&&(Z=r.R8I),O===r.SHORT&&(Z=r.R16I),O===r.INT&&(Z=r.R32I)),T===r.RG&&(O===r.FLOAT&&(Z=r.RG32F),O===r.HALF_FLOAT&&(Z=r.RG16F),O===r.UNSIGNED_BYTE&&(Z=r.RG8)),T===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(Z=r.RG8UI),O===r.UNSIGNED_SHORT&&(Z=r.RG16UI),O===r.UNSIGNED_INT&&(Z=r.RG32UI),O===r.BYTE&&(Z=r.RG8I),O===r.SHORT&&(Z=r.RG16I),O===r.INT&&(Z=r.RG32I)),T===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),O===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),O===r.UNSIGNED_INT&&(Z=r.RGB32UI),O===r.BYTE&&(Z=r.RGB8I),O===r.SHORT&&(Z=r.RGB16I),O===r.INT&&(Z=r.RGB32I)),T===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),O===r.UNSIGNED_INT&&(Z=r.RGBA32UI),O===r.BYTE&&(Z=r.RGBA8I),O===r.SHORT&&(Z=r.RGBA16I),O===r.INT&&(Z=r.RGBA32I)),T===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),T===r.RGBA){let Tt=et?Ur:Zt.getTransfer(j);O===r.FLOAT&&(Z=r.RGBA32F),O===r.HALF_FLOAT&&(Z=r.RGBA16F),O===r.UNSIGNED_BYTE&&(Z=Tt===se?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(C,T){let O;return C?T===null||T===fn||T===Zn?O=r.DEPTH24_STENCIL8:T===qe?O=r.DEPTH32F_STENCIL8:T===Es&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fn||T===Zn?O=r.DEPTH_COMPONENT24:T===qe?O=r.DEPTH_COMPONENT32F:T===Es&&(O=r.DEPTH_COMPONENT16),O}function R(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==je&&C.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function S(C){let T=C.target;T.removeEventListener("dispose",S),A(T),T.isVideoTexture&&h.delete(T)}function w(C){let T=C.target;T.removeEventListener("dispose",w),M(T)}function A(C){let T=i.get(C);if(T.__webglInit===void 0)return;let O=C.source,j=u.get(O);if(j){let et=j[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(C),Object.keys(j).length===0&&u.delete(O)}i.remove(C)}function b(C){let T=i.get(C);r.deleteTexture(T.__webglTexture);let O=C.source,j=u.get(O);delete j[T.__cacheKey],a.memory.textures--}function M(C){let T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let et=0;et<T.__webglFramebuffer[j].length;et++)r.deleteFramebuffer(T.__webglFramebuffer[j][et]);else r.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)r.deleteFramebuffer(T.__webglFramebuffer[j]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let O=C.textures;for(let j=0,et=O.length;j<et;j++){let Z=i.get(O[j]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(O[j])}i.remove(C)}let I=0;function k(){I=0}function L(){let C=I;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),I+=1,C}function P(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function G(C,T){let O=i.get(C);if(C.isVideoTexture&&Rt(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,C,T);return}}e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+T)}function H(C,T){let O=i.get(C);if(C.version>0&&O.__version!==C.version){$(O,C,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+T)}function q(C,T){let O=i.get(C);if(C.version>0&&O.__version!==C.version){$(O,C,T);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+T)}function F(C,T){let O=i.get(C);if(C.version>0&&O.__version!==C.version){it(O,C,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+T)}let B={[_i]:r.REPEAT,[un]:r.CLAMP_TO_EDGE,[Fa]:r.MIRRORED_REPEAT},tt={[je]:r.NEAREST,[qh]:r.NEAREST_MIPMAP_NEAREST,[Gs]:r.NEAREST_MIPMAP_LINEAR,[xi]:r.LINEAR,[Kr]:r.LINEAR_MIPMAP_NEAREST,[ui]:r.LINEAR_MIPMAP_LINEAR},at={[Zh]:r.NEVER,[eu]:r.ALWAYS,[Kh]:r.LESS,[Dc]:r.LEQUAL,[Jh]:r.EQUAL,[tu]:r.GEQUAL,[jh]:r.GREATER,[Qh]:r.NOTEQUAL};function mt(C,T){if(T.type===qe&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xi||T.magFilter===Kr||T.magFilter===Gs||T.magFilter===ui||T.minFilter===xi||T.minFilter===Kr||T.minFilter===Gs||T.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,B[T.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,B[T.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,B[T.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,tt[T.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,tt[T.minFilter]),T.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,at[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==Gs&&T.minFilter!==ui||T.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function _t(C,T){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",S));let j=T.source,et=u.get(j);et===void 0&&(et={},u.set(j,et));let Z=P(T);if(Z!==C.__cacheKey){et[Z]===void 0&&(et[Z]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[Z].usedTimes++;let Tt=et[C.__cacheKey];Tt!==void 0&&(et[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&b(T)),C.__cacheKey=Z,C.__webglTexture=et[Z].texture}return O}function $(C,T,O){let j=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=r.TEXTURE_3D);let et=_t(C,T),Z=T.source;e.bindTexture(j,C.__webglTexture,r.TEXTURE0+O);let Tt=i.get(Z);if(Z.version!==Tt.__version||et===!0){e.activeTexture(r.TEXTURE0+O);let ut=Zt.getPrimaries(Zt.workingColorSpace),gt=T.colorSpace===gi?null:Zt.getPrimaries(T.colorSpace),$t=T.colorSpace===gi||ut===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let nt=x(T.image,!1,n.maxTextureSize);nt=jt(T,nt);let xt=s.convert(T.format,T.colorSpace),It=s.convert(T.type),Dt=v(T.internalFormat,xt,It,T.colorSpace,T.isVideoTexture);mt(j,T);let vt,Yt=T.mipmaps,Bt=T.isVideoTexture!==!0,ae=Tt.__version===void 0||et===!0,z=Z.dataReady,ct=R(T,nt);if(T.isDepthTexture)Dt=_(T.format===Kn,T.type),ae&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,Dt,nt.width,nt.height,0,xt,It,null));else if(T.isDataTexture)if(Yt.length>0){Bt&&ae&&e.texStorage2D(r.TEXTURE_2D,ct,Dt,Yt[0].width,Yt[0].height);for(let Y=0,Q=Yt.length;Y<Q;Y++)vt=Yt[Y],Bt?z&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,vt.width,vt.height,xt,It,vt.data):e.texImage2D(r.TEXTURE_2D,Y,Dt,vt.width,vt.height,0,xt,It,vt.data);T.generateMipmaps=!1}else Bt?(ae&&e.texStorage2D(r.TEXTURE_2D,ct,Dt,nt.width,nt.height),z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,It,nt.data)):e.texImage2D(r.TEXTURE_2D,0,Dt,nt.width,nt.height,0,xt,It,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Bt&&ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Dt,Yt[0].width,Yt[0].height,nt.depth);for(let Y=0,Q=Yt.length;Y<Q;Y++)if(vt=Yt[Y],T.format!==ke)if(xt!==null)if(Bt){if(z)if(T.layerUpdates.size>0){let pt=mc(vt.width,vt.height,T.format,T.type);for(let ft of T.layerUpdates){let Nt=vt.data.subarray(ft*pt/vt.data.BYTES_PER_ELEMENT,(ft+1)*pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,ft,vt.width,vt.height,1,xt,Nt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,nt.depth,xt,vt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Dt,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?z&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,nt.depth,xt,It,vt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Dt,vt.width,vt.height,nt.depth,0,xt,It,vt.data)}else{Bt&&ae&&e.texStorage2D(r.TEXTURE_2D,ct,Dt,Yt[0].width,Yt[0].height);for(let Y=0,Q=Yt.length;Y<Q;Y++)vt=Yt[Y],T.format!==ke?xt!==null?Bt?z&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?z&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,vt.width,vt.height,xt,It,vt.data):e.texImage2D(r.TEXTURE_2D,Y,Dt,vt.width,vt.height,0,xt,It,vt.data)}else if(T.isDataArrayTexture)if(Bt){if(ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Dt,nt.width,nt.height,nt.depth),z)if(T.layerUpdates.size>0){let Y=mc(nt.width,nt.height,T.format,T.type);for(let Q of T.layerUpdates){let pt=nt.data.subarray(Q*Y/nt.data.BYTES_PER_ELEMENT,(Q+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,xt,It,pt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,It,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,xt,It,nt.data);else if(T.isData3DTexture)Bt?(ae&&e.texStorage3D(r.TEXTURE_3D,ct,Dt,nt.width,nt.height,nt.depth),z&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,It,nt.data)):e.texImage3D(r.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,xt,It,nt.data);else if(T.isFramebufferTexture){if(ae)if(Bt)e.texStorage2D(r.TEXTURE_2D,ct,Dt,nt.width,nt.height);else{let Y=nt.width,Q=nt.height;for(let pt=0;pt<ct;pt++)e.texImage2D(r.TEXTURE_2D,pt,Dt,Y,Q,0,xt,It,null),Y>>=1,Q>>=1}}else if(Yt.length>0){if(Bt&&ae){let Y=ot(Yt[0]);e.texStorage2D(r.TEXTURE_2D,ct,Dt,Y.width,Y.height)}for(let Y=0,Q=Yt.length;Y<Q;Y++)vt=Yt[Y],Bt?z&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,xt,It,vt):e.texImage2D(r.TEXTURE_2D,Y,Dt,xt,It,vt);T.generateMipmaps=!1}else if(Bt){if(ae){let Y=ot(nt);e.texStorage2D(r.TEXTURE_2D,ct,Dt,Y.width,Y.height)}z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,It,nt)}else e.texImage2D(r.TEXTURE_2D,0,Dt,xt,It,nt);m(T)&&p(j),Tt.__version=Z.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function it(C,T,O){if(T.image.length!==6)return;let j=_t(C,T),et=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+O);let Z=i.get(et);if(et.version!==Z.__version||j===!0){e.activeTexture(r.TEXTURE0+O);let Tt=Zt.getPrimaries(Zt.workingColorSpace),ut=T.colorSpace===gi?null:Zt.getPrimaries(T.colorSpace),gt=T.colorSpace===gi||Tt===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let $t=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!$t&&!nt?xt[Q]=x(T.image[Q],!0,n.maxCubemapSize):xt[Q]=nt?T.image[Q].image:T.image[Q],xt[Q]=jt(T,xt[Q]);let It=xt[0],Dt=s.convert(T.format,T.colorSpace),vt=s.convert(T.type),Yt=v(T.internalFormat,Dt,vt,T.colorSpace),Bt=T.isVideoTexture!==!0,ae=Z.__version===void 0||j===!0,z=et.dataReady,ct=R(T,It);mt(r.TEXTURE_CUBE_MAP,T);let Y;if($t){Bt&&ae&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Yt,It.width,It.height);for(let Q=0;Q<6;Q++){Y=xt[Q].mipmaps;for(let pt=0;pt<Y.length;pt++){let ft=Y[pt];T.format!==ke?Dt!==null?Bt?z&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ft.width,ft.height,Dt,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Yt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ft.width,ft.height,Dt,vt,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Yt,ft.width,ft.height,0,Dt,vt,ft.data)}}}else{if(Y=T.mipmaps,Bt&&ae){Y.length>0&&ct++;let Q=ot(xt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Yt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Bt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,Dt,vt,xt[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,xt[Q].width,xt[Q].height,0,Dt,vt,xt[Q].data);for(let pt=0;pt<Y.length;pt++){let Nt=Y[pt].image[Q].image;Bt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Nt.width,Nt.height,Dt,vt,Nt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Yt,Nt.width,Nt.height,0,Dt,vt,Nt.data)}}else{Bt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt,vt,xt[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,Dt,vt,xt[Q]);for(let pt=0;pt<Y.length;pt++){let ft=Y[pt];Bt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Dt,vt,ft.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Yt,Dt,vt,ft.image[Q])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),Z.__version=et.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ht(C,T,O,j,et,Z){let Tt=s.convert(O.format,O.colorSpace),ut=s.convert(O.type),gt=v(O.internalFormat,Tt,ut,O.colorSpace),$t=i.get(T),nt=i.get(O);if(nt.__renderTarget=T,!$t.__hasExternalTextures){let xt=Math.max(1,T.width>>Z),It=Math.max(1,T.height>>Z);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,gt,xt,It,T.depth,0,Tt,ut,null):e.texImage2D(et,Z,gt,xt,It,0,Tt,ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),qt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,et,nt.__webglTexture,0,Wt(T)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,et,nt.__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(C,T,O){if(r.bindRenderbuffer(r.RENDERBUFFER,C),T.depthBuffer){let j=T.depthTexture,et=j&&j.isDepthTexture?j.type:null,Z=_(T.stencilBuffer,et),Tt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=Wt(T);qt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,Z,T.width,T.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,Z,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Z,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,C)}else{let j=T.textures;for(let et=0;et<j.length;et++){let Z=j[et],Tt=s.convert(Z.format,Z.colorSpace),ut=s.convert(Z.type),gt=v(Z.internalFormat,Tt,ut,Z.colorSpace),$t=Wt(T);O&&qt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,gt,T.width,T.height):qt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$t,gt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,gt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function wt(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let et=j.__webglTexture,Z=Wt(T);if(T.depthTexture.format===Gn)qt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(T.depthTexture.format===Kn)qt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function At(C){let T=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=j}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");wt(T.__webglFramebuffer,C)}else if(O){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=r.createRenderbuffer(),st(T.__webglDepthbuffer[j],C,!1);else{let et=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),st(T.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,et)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ct(C,T,O){let j=i.get(C);T!==void 0&&ht(j.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&At(C)}function Jt(C){let T=C.texture,O=i.get(C),j=i.get(T);C.addEventListener("dispose",w);let et=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=T.version,a.memory.textures++),Z){O.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[ut]=[];for(let gt=0;gt<T.mipmaps.length;gt++)O.__webglFramebuffer[ut][gt]=r.createFramebuffer()}else O.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)O.__webglFramebuffer[ut]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let ut=0,gt=et.length;ut<gt;ut++){let $t=i.get(et[ut]);$t.__webglTexture===void 0&&($t.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&qt(C)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let gt=et[ut];O.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[ut]);let $t=s.convert(gt.format,gt.colorSpace),nt=s.convert(gt.type),xt=v(gt.internalFormat,$t,nt,gt.colorSpace,C.isXRRenderTarget===!0),It=Wt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,It,xt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,O.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),st(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),mt(r.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)ht(O.__webglFramebuffer[ut][gt],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else ht(O.__webglFramebuffer[ut],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,gt=et.length;ut<gt;ut++){let $t=et[ut],nt=i.get($t);e.bindTexture(r.TEXTURE_2D,nt.__webglTexture),mt(r.TEXTURE_2D,$t),ht(O.__webglFramebuffer,C,$t,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),m($t)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),mt(ut,T),T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)ht(O.__webglFramebuffer[gt],C,T,r.COLOR_ATTACHMENT0,ut,gt);else ht(O.__webglFramebuffer,C,T,r.COLOR_ATTACHMENT0,ut,0);m(T)&&p(ut),e.unbindTexture()}C.depthBuffer&&At(C)}function Ot(C){let T=C.textures;for(let O=0,j=T.length;O<j;O++){let et=T[O];if(m(et)){let Z=y(C),Tt=i.get(et).__webglTexture;e.bindTexture(Z,Tt),p(Z),e.unbindTexture()}}}let ne=[],D=[];function Se(C){if(C.samples>0){if(qt(C)===!1){let T=C.textures,O=C.width,j=C.height,et=r.COLOR_BUFFER_BIT,Z=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=i.get(C),ut=T.length>1;if(ut)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);let $t=i.get(T[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$t,0)}r.blitFramebuffer(0,0,O,j,0,0,O,j,et,r.NEAREST),l===!0&&(ne.length=0,D.length=0,ne.push(r.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ne.push(Z),D.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);let $t=i.get(T[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,$t,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let T=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Wt(C){return Math.min(n.maxSamples,C.samples)}function qt(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Rt(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function jt(C,T){let O=C.colorSpace,j=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==ns&&O!==gi&&(Zt.getTransfer(O)===se?(j!==ke||et!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=F,this.rebindTextures=Ct,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=qt}function $m(r,t){function e(i,n=gi){let s,a=Zt.getTransfer(n);if(i===Ui)return r.UNSIGNED_BYTE;if(i===Vo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Go)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Tc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Sc)return r.BYTE;if(i===wc)return r.SHORT;if(i===Es)return r.UNSIGNED_SHORT;if(i===Ho)return r.INT;if(i===fn)return r.UNSIGNED_INT;if(i===qe)return r.FLOAT;if(i===Fi)return r.HALF_FLOAT;if(i===Ec)return r.ALPHA;if(i===Ac)return r.RGB;if(i===ke)return r.RGBA;if(i===Rc)return r.LUMINANCE;if(i===Cc)return r.LUMINANCE_ALPHA;if(i===Gn)return r.DEPTH_COMPONENT;if(i===Kn)return r.DEPTH_STENCIL;if(i===Wo)return r.RED;if(i===Xo)return r.RED_INTEGER;if(i===Ic)return r.RG;if(i===qo)return r.RG_INTEGER;if(i===Yo)return r.RGBA_INTEGER;if(i===fr||i===dr||i===pr||i===mr)if(a===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oa||i===Ba||i===Ha||i===Va)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Wa||i===Xa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ga||i===Wa)return a===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xa)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qa||i===Ya||i===$a||i===Za||i===Ka||i===Ja||i===ja||i===Qa||i===to||i===eo||i===io||i===no||i===so||i===ro)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qa)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ya)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$a)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ka)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ja)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qa)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===to)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===io)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===no)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===so)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ro)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gr||i===ao||i===oo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===gr)return a===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ao)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===lo||i===co||i===ho)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===gr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===co)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ho)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zn?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var To=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},vi=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jm=`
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

}`,Eo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Ye,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:Km,fragmentShader:Jm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ao=class extends ji{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=new Eo,m=e.getContextAttributes(),p=null,y=null,v=[],_=[],R=new Xt,S=null,w=new Ne;w.viewport=new de;let A=new Ne;A.viewport=new de;let b=[w,A],M=new To,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=v[$];return it===void 0&&(it=new Ts,v[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=v[$];return it===void 0&&(it=new Ts,v[$]=it),it.getGripSpace()},this.getHand=function($){let it=v[$];return it===void 0&&(it=new Ts,v[$]=it),it.getHandSpace()};function L($){let it=_.indexOf($.inputSource);if(it===-1)return;let ht=v[it];ht!==void 0&&(ht.update($.inputSource,$.frame,c||a),ht.dispatchEvent({type:$.type,data:$.inputSource}))}function P(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",P),n.removeEventListener("inputsourceschange",G);for(let $=0;$<v.length;$++){let it=_[$];it!==null&&(_[$]=null,v[$].disconnect(it))}I=null,k=null,x.reset(),t.setRenderTarget(p),d=null,u=null,f=null,n=null,y=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",P),n.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(R),n.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,it),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ii(d.framebufferWidth,d.framebufferHeight,{format:ke,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,ht=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Kn:Gn,ht=m.stencil?Zn:fn);let wt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};f=new XRWebGLBinding(n,e),u=f.createProjectionLayer(wt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ii(u.textureWidth,u.textureHeight,{format:ke,type:Ui,depthTexture:new ts(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),_t.setContext(n),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G($){for(let it=0;it<$.removed.length;it++){let ht=$.removed[it],st=_.indexOf(ht);st>=0&&(_[st]=null,v[st].disconnect(ht))}for(let it=0;it<$.added.length;it++){let ht=$.added[it],st=_.indexOf(ht);if(st===-1){for(let At=0;At<v.length;At++)if(At>=_.length){_.push(ht),st=At;break}else if(_[At]===null){_[At]=ht,st=At;break}if(st===-1)break}let wt=v[st];wt&&wt.connect(ht)}}let H=new V,q=new V;function F($,it,ht){H.setFromMatrixPosition(it.matrixWorld),q.setFromMatrixPosition(ht.matrixWorld);let st=H.distanceTo(q),wt=it.projectionMatrix.elements,At=ht.projectionMatrix.elements,Ct=wt[14]/(wt[10]-1),Jt=wt[14]/(wt[10]+1),Ot=(wt[9]+1)/wt[5],ne=(wt[9]-1)/wt[5],D=(wt[8]-1)/wt[0],Se=(At[8]+1)/At[0],Wt=Ct*D,qt=Ct*Se,Rt=st/(-D+Se),jt=Rt*-D;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(jt),$.translateZ(Rt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),wt[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let ot=Ct+Rt,C=Jt+Rt,T=Wt-jt,O=qt+(st-jt),j=Ot*Jt/C*ot,et=ne*Jt/C*ot;$.projectionMatrix.makePerspective(T,O,j,et,ot,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function B($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let it=$.near,ht=$.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),M.near=A.near=w.near=it,M.far=A.far=w.far=ht,(I!==M.near||k!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,k=M.far),w.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,M.layers.mask=w.layers.mask|A.layers.mask;let st=$.parent,wt=M.cameras;B(M,st);for(let At=0;At<wt.length;At++)B(wt[At],st);wt.length===2?F(M,w,A):M.projectionMatrix.copy(w.projectionMatrix),tt($,M,st)};function tt($,it,ht){ht===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(ht.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=fo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let at=null;function mt($,it){if(h=it.getViewerPose(c||a),g=it,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let st=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let At=0;At<ht.length;At++){let Ct=ht[At],Jt=null;if(d!==null)Jt=d.getViewport(Ct);else{let ne=f.getViewSubImage(u,Ct);Jt=ne.viewport,At===0&&(t.setRenderTargetTextures(y,ne.colorTexture,u.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(y))}let Ot=b[At];Ot===void 0&&(Ot=new Ne,Ot.layers.enable(At),Ot.viewport=new de,b[At]=Ot),Ot.matrix.fromArray(Ct.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Ct.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),At===0&&(M.matrix.copy(Ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(Ot)}let wt=n.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let At=f.getDepthInformation(ht[0]);At&&At.isValid&&At.texture&&x.init(t,At,n.renderState)}}for(let ht=0;ht<v.length;ht++){let st=_[ht],wt=v[ht];st!==null&&wt!==void 0&&wt.update(st,it,c||a)}at&&at($,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let _t=new kc;_t.setAnimationLoop(mt),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}},an=new ni,jm=new le;function Qm(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Nc(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,an.copy(_),an.x*=-1,an.y*=-1,an.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(an.y*=-1,an.z*=-1),m.envMapRotation.value.setFromMatrix4(jm.makeRotationFromEuler(an)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function t0(r,t,e,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=n[y.id];_===void 0&&(g(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",m));let R=v.program;i.updateUBOMapping(y,R);let S=t.render.frame;s[y.id]!==S&&(u(y),s[y.id]=S)}function h(y){let v=f();y.__bindingPointIndex=v;let _=r.createBuffer(),R=y.__size,S=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,R,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=n[y.id],_=y.uniforms,R=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,w=_.length;S<w;S++){let A=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,M=A.length;b<M;b++){let I=A[b];if(d(I,S,b,R)===!0){let k=I.__offset,L=Array.isArray(I.value)?I.value:[I.value],P=0;for(let G=0;G<L.length;G++){let H=L[G],q=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,k+P,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,v,_,R){let S=y.value,w=v+"_"+_;if(R[w]===void 0)return typeof S=="number"||typeof S=="boolean"?R[w]=S:R[w]=S.clone(),!0;{let A=R[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return R[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(y){let v=y.uniforms,_=0,R=16;for(let w=0,A=v.length;w<A;w++){let b=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,I=b.length;M<I;M++){let k=b[M],L=Array.isArray(k.value)?k.value:[k.value];for(let P=0,G=L.length;P<G;P++){let H=L[P],q=x(H),F=_%R,B=F%q.boundary,tt=F+B;_+=B,tt!==0&&R-tt<q.storage&&(_+=R-tt),k.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=q.storage}}}let S=_%R;return S>0&&(_+=R-S),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function p(){for(let y in n)r.deleteBuffer(n[y]);a=[],n={},s={}}return{bind:l,update:c,dispose:p}}var Rr=class{constructor(t={}){let{canvas:e=nu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=yi,this.toneMappingExposure=1;let _=this,R=!1,S=0,w=0,A=null,b=-1,M=null,I=new de,k=new de,L=null,P=new yt(0),G=0,H=e.width,q=e.height,F=1,B=null,tt=null,at=new de(0,0,H,q),mt=new de(0,0,H,q),_t=!1,$=new Cs,it=!1,ht=!1,st=new le,wt=new le,At=new V,Ct=new de,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function ne(){return A===null?F:1}let D=i;function Se(E,U){return e.getContext(E,U)}try{let E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){let U="webgl2";if(D=Se(U,E),D===null)throw Se(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Wt,qt,Rt,jt,ot,C,T,O,j,et,Z,Tt,ut,gt,$t,nt,xt,It,Dt,vt,Yt,Bt,ae,z;function ct(){Wt=new gp(D),Wt.init(),Bt=new $m(D,Wt),qt=new hp(D,Wt,t,Bt),Rt=new Xm(D,Wt),qt.reverseDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),jt=new yp(D),ot=new Lm,C=new Ym(D,Wt,Rt,ot,qt,Bt,jt),T=new fp(_),O=new mp(_),j=new Tu(D),ae=new lp(D,j),et=new xp(D,j,jt,ae),Z=new Mp(D,et,j,jt),Dt=new _p(D,qt,C),nt=new up(ot),Tt=new Pm(_,T,O,Wt,qt,ae,nt),ut=new Qm(_,ot),gt=new zm,$t=new Bm(Wt),It=new op(_,T,O,Rt,Z,d,l),xt=new Gm(_,Z,qt),z=new t0(D,jt,qt,Rt),vt=new cp(D,Wt,jt),Yt=new vp(D,Wt,jt),jt.programs=Tt.programs,_.capabilities=qt,_.extensions=Wt,_.properties=ot,_.renderLists=gt,_.shadowMap=xt,_.state=Rt,_.info=jt}ct();let Y=new Ao(_,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(H,q,!1))},this.getSize=function(E){return E.set(H,q)},this.setSize=function(E,U,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,q=U,e.width=Math.floor(E*F),e.height=Math.floor(U*F),W===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(H*F,q*F).floor()},this.setDrawingBufferSize=function(E,U,W){H=E,q=U,F=W,e.width=Math.floor(E*W),e.height=Math.floor(U*W),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,U,W,X){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,U,W,X),Rt.viewport(I.copy(at).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(mt)},this.setScissor=function(E,U,W,X){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,U,W,X),Rt.scissor(k.copy(mt).multiplyScalar(F).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(E){Rt.setScissorTest(_t=E)},this.setOpaqueSort=function(E){B=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(E=!0,U=!0,W=!0){let X=0;if(E){let N=!1;if(A!==null){let rt=A.texture.format;N=rt===Yo||rt===qo||rt===Xo}if(N){let rt=A.texture.type,dt=rt===Ui||rt===fn||rt===Es||rt===Zn||rt===Vo||rt===Go,Mt=It.getClearColor(),bt=It.getClearAlpha(),zt=Mt.r,kt=Mt.g,St=Mt.b;dt?(g[0]=zt,g[1]=kt,g[2]=St,g[3]=bt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=zt,x[1]=kt,x[2]=St,x[3]=bt,D.clearBufferiv(D.COLOR,0,x))}else X|=D.COLOR_BUFFER_BIT}U&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),$t.dispose(),ot.dispose(),T.dispose(),O.dispose(),Z.dispose(),ae.dispose(),z.dispose(),Tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",cl),Y.removeEventListener("sessionend",hl),Qi.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=jt.autoReset,U=xt.enabled,W=xt.autoUpdate,X=xt.needsUpdate,N=xt.type;ct(),jt.autoReset=E,xt.enabled=U,xt.autoUpdate=W,xt.needsUpdate=X,xt.type=N}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Nt(E){let U=E.target;U.removeEventListener("dispose",Nt),pe(U)}function pe(E){Re(E),ot.remove(E)}function Re(E){let U=ot.get(E).programs;U!==void 0&&(U.forEach(function(W){Tt.releaseProgram(W)}),E.isShaderMaterial&&Tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,W,X,N,rt){U===null&&(U=Jt);let dt=N.isMesh&&N.matrixWorld.determinant()<0,Mt=ph(E,U,W,X,N);Rt.setMaterial(X,dt);let bt=W.index,zt=1;if(X.wireframe===!0){if(bt=et.getWireframeAttribute(W),bt===void 0)return;zt=2}let kt=W.drawRange,St=W.attributes.position,Kt=kt.start*zt,oe=(kt.start+kt.count)*zt;rt!==null&&(Kt=Math.max(Kt,rt.start*zt),oe=Math.min(oe,(rt.start+rt.count)*zt)),bt!==null?(Kt=Math.max(Kt,0),oe=Math.min(oe,bt.count)):St!=null&&(Kt=Math.max(Kt,0),oe=Math.min(oe,St.count));let ce=oe-Kt;if(ce<0||ce===1/0)return;ae.setup(N,X,Mt,W,bt);let Ge,Qt=vt;if(bt!==null&&(Ge=j.get(bt),Qt=Yt,Qt.setIndex(Ge)),N.isMesh)X.wireframe===!0?(Rt.setLineWidth(X.wireframeLinewidth*ne()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(N.isLine){let Et=X.linewidth;Et===void 0&&(Et=1),Rt.setLineWidth(Et*ne()),N.isLineSegments?Qt.setMode(D.LINES):N.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else N.isPoints?Qt.setMode(D.POINTS):N.isSprite&&Qt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Et=N._multiDrawStarts,wi=N._multiDrawCounts,te=N._multiDrawCount,oi=bt?j.get(bt).bytesPerElement:1,Tn=ot.get(X).currentProgram.getUniforms();for(let Ze=0;Ze<te;Ze++)Tn.setValue(D,"_gl_DrawID",Ze),Qt.render(Et[Ze]/oi,wi[Ze])}else if(N.isInstancedMesh)Qt.renderInstances(Kt,ce,N.count);else if(W.isInstancedBufferGeometry){let Et=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wi=Math.min(W.instanceCount,Et);Qt.renderInstances(Kt,ce,wi)}else Qt.render(Kt,ce)};function ie(E,U,W){E.transparent===!0&&E.side===Li&&E.forceSinglePass===!1?(E.side=Pe,E.needsUpdate=!0,Vs(E,U,W),E.side=Ji,E.needsUpdate=!0,Vs(E,U,W),E.side=Li):Vs(E,U,W)}this.compile=function(E,U,W=null){W===null&&(W=E),p=$t.get(W),p.init(U),v.push(p),W.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==W&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let X=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let rt=N.material;if(rt)if(Array.isArray(rt))for(let dt=0;dt<rt.length;dt++){let Mt=rt[dt];ie(Mt,W,N),X.add(Mt)}else ie(rt,W,N),X.add(rt)}),v.pop(),p=null,X},this.compileAsync=function(E,U,W=null){let X=this.compile(E,U,W);return new Promise(N=>{function rt(){if(X.forEach(function(dt){ot.get(dt).currentProgram.isReady()&&X.delete(dt)}),X.size===0){N(E);return}setTimeout(rt,10)}Wt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ai=null;function Si(E){ai&&ai(E)}function cl(){Qi.stop()}function hl(){Qi.start()}let Qi=new kc;Qi.setAnimationLoop(Si),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(E){ai=E,Y.setAnimationLoop(E),E===null?Qi.stop():Qi.start()},Y.addEventListener("sessionstart",cl),Y.addEventListener("sessionend",hl),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,U,A),p=$t.get(E,v.length),p.init(U),v.push(p),wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(wt),ht=this.localClippingEnabled,it=nt.init(this.clippingPlanes,ht),m=gt.get(E,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let rt=_.xr.getDepthSensingMesh();rt!==null&&Zr(rt,U,-1/0,_.sortObjects)}Zr(E,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(B,tt),Ot=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ot&&It.addToRenderList(m,E),this.info.render.frame++,it===!0&&nt.beginShadows();let W=p.state.shadowsArray;xt.render(W,E,U),it===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let rt=U.cameras;if(N.length>0)for(let dt=0,Mt=rt.length;dt<Mt;dt++){let bt=rt[dt];fl(X,N,E,bt)}Ot&&It.render(E);for(let dt=0,Mt=rt.length;dt<Mt;dt++){let bt=rt[dt];ul(m,E,bt,bt.viewport)}}else N.length>0&&fl(X,N,E,U),Ot&&It.render(E),ul(m,E,U);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(_,E,U),ae.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],it===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Zr(E,U,W,X){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){X&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let dt=Z.update(E),Mt=E.material;Mt.visible&&m.push(E,dt,Mt,W,Ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){let dt=Z.update(E),Mt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ct.copy(dt.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(Mt)){let bt=dt.groups;for(let zt=0,kt=bt.length;zt<kt;zt++){let St=bt[zt],Kt=Mt[St.materialIndex];Kt&&Kt.visible&&m.push(E,dt,Kt,W,Ct.z,St)}}else Mt.visible&&m.push(E,dt,Mt,W,Ct.z,null)}}let rt=E.children;for(let dt=0,Mt=rt.length;dt<Mt;dt++)Zr(rt[dt],U,W,X)}function ul(E,U,W,X){let N=E.opaque,rt=E.transmissive,dt=E.transparent;p.setupLightsView(W),it===!0&&nt.setGlobalState(_.clippingPlanes,W),X&&Rt.viewport(I.copy(X)),N.length>0&&Hs(N,U,W),rt.length>0&&Hs(rt,U,W),dt.length>0&&Hs(dt,U,W),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function fl(E,U,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ii(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Fi:Ui,minFilter:ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let rt=p.state.transmissionRenderTarget[X.id],dt=X.viewport||I;rt.setSize(dt.z,dt.w);let Mt=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(P),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Ot&&It.render(W);let bt=_.toneMapping;_.toneMapping=yi;let zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),it===!0&&nt.setGlobalState(_.clippingPlanes,X),Hs(E,W,X),C.updateMultisampleRenderTarget(rt),C.updateRenderTargetMipmap(rt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let St=0,Kt=U.length;St<Kt;St++){let oe=U[St],ce=oe.object,Ge=oe.geometry,Qt=oe.material,Et=oe.group;if(Qt.side===Li&&ce.layers.test(X.layers)){let wi=Qt.side;Qt.side=Pe,Qt.needsUpdate=!0,dl(ce,W,X,Ge,Qt,Et),Qt.side=wi,Qt.needsUpdate=!0,kt=!0}}kt===!0&&(C.updateMultisampleRenderTarget(rt),C.updateRenderTargetMipmap(rt))}_.setRenderTarget(Mt),_.setClearColor(P,G),zt!==void 0&&(X.viewport=zt),_.toneMapping=bt}function Hs(E,U,W){let X=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=E.length;N<rt;N++){let dt=E[N],Mt=dt.object,bt=dt.geometry,zt=X===null?dt.material:X,kt=dt.group;Mt.layers.test(W.layers)&&dl(Mt,U,W,bt,zt,kt)}}function dl(E,U,W,X,N,rt){E.onBeforeRender(_,U,W,X,N,rt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,U,W,X,E,rt),N.transparent===!0&&N.side===Li&&N.forceSinglePass===!1?(N.side=Pe,N.needsUpdate=!0,_.renderBufferDirect(W,U,X,N,E,rt),N.side=Ji,N.needsUpdate=!0,_.renderBufferDirect(W,U,X,N,E,rt),N.side=Li):_.renderBufferDirect(W,U,X,N,E,rt),E.onAfterRender(_,U,W,X,N,rt)}function Vs(E,U,W){U.isScene!==!0&&(U=Jt);let X=ot.get(E),N=p.state.lights,rt=p.state.shadowsArray,dt=N.state.version,Mt=Tt.getParameters(E,N.state,rt,U,W),bt=Tt.getProgramCacheKey(Mt),zt=X.programs;X.environment=E.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(E.isMeshStandardMaterial?O:T).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Nt),zt=new Map,X.programs=zt);let kt=zt.get(bt);if(kt!==void 0){if(X.currentProgram===kt&&X.lightsStateVersion===dt)return ml(E,Mt),kt}else Mt.uniforms=Tt.getUniforms(E),E.onBeforeCompile(Mt,_),kt=Tt.acquireProgram(Mt,bt),zt.set(bt,kt),X.uniforms=Mt.uniforms;let St=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(St.clippingPlanes=nt.uniform),ml(E,Mt),X.needsLights=gh(E),X.lightsStateVersion=dt,X.needsLights&&(St.ambientLightColor.value=N.state.ambient,St.lightProbe.value=N.state.probe,St.directionalLights.value=N.state.directional,St.directionalLightShadows.value=N.state.directionalShadow,St.spotLights.value=N.state.spot,St.spotLightShadows.value=N.state.spotShadow,St.rectAreaLights.value=N.state.rectArea,St.ltc_1.value=N.state.rectAreaLTC1,St.ltc_2.value=N.state.rectAreaLTC2,St.pointLights.value=N.state.point,St.pointLightShadows.value=N.state.pointShadow,St.hemisphereLights.value=N.state.hemi,St.directionalShadowMap.value=N.state.directionalShadowMap,St.directionalShadowMatrix.value=N.state.directionalShadowMatrix,St.spotShadowMap.value=N.state.spotShadowMap,St.spotLightMatrix.value=N.state.spotLightMatrix,St.spotLightMap.value=N.state.spotLightMap,St.pointShadowMap.value=N.state.pointShadowMap,St.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=kt,X.uniformsList=null,kt}function pl(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Xn.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function ml(E,U){let W=ot.get(E);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function ph(E,U,W,X,N){U.isScene!==!0&&(U=Jt),C.resetTextureUnits();let rt=U.fog,dt=X.isMeshStandardMaterial?U.environment:null,Mt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ns,bt=(X.isMeshStandardMaterial?O:T).get(X.envMap||dt),zt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,kt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),St=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,oe=!!W.morphAttributes.color,ce=yi;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ce=_.toneMapping);let Ge=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qt=Ge!==void 0?Ge.length:0,Et=ot.get(X),wi=p.state.lights;if(it===!0&&(ht===!0||E!==M)){let ti=E===M&&X.id===b;nt.setState(X,E,ti)}let te=!1;X.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==wi.state.version||Et.outputColorSpace!==Mt||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==bt||X.fog===!0&&Et.fog!==rt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==kt||Et.morphTargets!==St||Et.morphNormals!==Kt||Et.morphColors!==oe||Et.toneMapping!==ce||Et.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Et.__version=X.version);let oi=Et.currentProgram;te===!0&&(oi=Vs(X,U,N));let Tn=!1,Ze=!1,ps=!1,he=oi.getUniforms(),pi=Et.uniforms;if(Rt.useProgram(oi.program)&&(Tn=!0,Ze=!0,ps=!0),X.id!==b&&(b=X.id,Ze=!0),Tn||M!==E){Rt.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),ru(st),au(st),he.setValue(D,"projectionMatrix",st)):he.setValue(D,"projectionMatrix",E.projectionMatrix),he.setValue(D,"viewMatrix",E.matrixWorldInverse);let Vi=he.map.cameraPosition;Vi!==void 0&&Vi.setValue(D,At.setFromMatrixPosition(E.matrixWorld)),qt.logarithmicDepthBuffer&&he.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&he.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ze=!0,ps=!0)}if(N.isSkinnedMesh){he.setOptional(D,N,"bindMatrix"),he.setOptional(D,N,"bindMatrixInverse");let ti=N.skeleton;ti&&(ti.boneTexture===null&&ti.computeBoneTexture(),he.setValue(D,"boneTexture",ti.boneTexture,C))}N.isBatchedMesh&&(he.setOptional(D,N,"batchingTexture"),he.setValue(D,"batchingTexture",N._matricesTexture,C),he.setOptional(D,N,"batchingIdTexture"),he.setValue(D,"batchingIdTexture",N._indirectTexture,C),he.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&he.setValue(D,"batchingColorTexture",N._colorsTexture,C));let ms=W.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&Dt.update(N,W,oi),(Ze||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,he.setValue(D,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(pi.envMap.value=bt,pi.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(pi.envMapIntensity.value=U.environmentIntensity),Ze&&(he.setValue(D,"toneMappingExposure",_.toneMappingExposure),Et.needsLights&&mh(pi,ps),rt&&X.fog===!0&&ut.refreshFogUniforms(pi,rt),ut.refreshMaterialUniforms(pi,X,F,q,p.state.transmissionRenderTarget[E.id]),Xn.upload(D,pl(Et),pi,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xn.upload(D,pl(Et),pi,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&he.setValue(D,"center",N.center),he.setValue(D,"modelViewMatrix",N.modelViewMatrix),he.setValue(D,"normalMatrix",N.normalMatrix),he.setValue(D,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let ti=X.uniformsGroups;for(let Vi=0,Gi=ti.length;Vi<Gi;Vi++){let gl=ti[Vi];z.update(gl,oi),z.bind(gl,oi)}}return oi}function mh(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function gh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,U,W){ot.get(E.texture).__webglTexture=U,ot.get(E.depthTexture).__webglTexture=W;let X=ot.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let W=ot.get(E);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,W=0){A=E,S=U,w=W;let X=!0,N=null,rt=!1,dt=!1;if(E){let bt=ot.get(E);if(bt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(bt.__hasExternalTextures)C.rebindTextures(E,ot.get(E.texture).__webglTexture,ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let St=E.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&ot.has(St)&&(E.width!==St.image.width||E.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(dt=!0);let kt=ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?N=kt[U][W]:N=kt[U],rt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?N=ot.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[W]:N=kt,I.copy(E.viewport),k.copy(E.scissor),L=E.scissorTest}else I.copy(at).multiplyScalar(F).floor(),k.copy(mt).multiplyScalar(F).floor(),L=_t;if(Rt.bindFramebuffer(D.FRAMEBUFFER,N)&&X&&Rt.drawBuffers(E,N),Rt.viewport(I),Rt.scissor(k),Rt.setScissorTest(L),rt){let bt=ot.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,W)}else if(dt){let bt=ot.get(E.texture),zt=U||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.__webglTexture,W||0,zt)}b=-1},this.readRenderTargetPixels=function(E,U,W,X,N,rt,dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){Rt.bindFramebuffer(D.FRAMEBUFFER,Mt);try{let bt=E.texture,zt=bt.format,kt=bt.type;if(!qt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-X&&W>=0&&W<=E.height-N&&D.readPixels(U,W,X,N,Bt.convert(zt),Bt.convert(kt),rt)}finally{let bt=A!==null?ot.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(D.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(E,U,W,X,N,rt,dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){let bt=E.texture,zt=bt.format,kt=bt.type;if(!qt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-X&&W>=0&&W<=E.height-N){Rt.bindFramebuffer(D.FRAMEBUFFER,Mt);let St=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.bufferData(D.PIXEL_PACK_BUFFER,rt.byteLength,D.STREAM_READ),D.readPixels(U,W,X,N,Bt.convert(zt),Bt.convert(kt),0);let Kt=A!==null?ot.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(D.FRAMEBUFFER,Kt);let oe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await su(D,oe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,rt),D.deleteBuffer(St),D.deleteSync(oe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,W=0){E.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let X=Math.pow(2,-W),N=Math.floor(E.image.width*X),rt=Math.floor(E.image.height*X),dt=U!==null?U.x:0,Mt=U!==null?U.y:0;C.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,dt,Mt,N,rt),Rt.unbindTexture()},this.copyTextureToTexture=function(E,U,W=null,X=null,N=0){E.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,W=null);let rt,dt,Mt,bt,zt,kt,St,Kt,oe,ce=E.isCompressedTexture?E.mipmaps[N]:E.image;W!==null?(rt=W.max.x-W.min.x,dt=W.max.y-W.min.y,Mt=W.isBox3?W.max.z-W.min.z:1,bt=W.min.x,zt=W.min.y,kt=W.isBox3?W.min.z:0):(rt=ce.width,dt=ce.height,Mt=ce.depth||1,bt=0,zt=0,kt=0),X!==null?(St=X.x,Kt=X.y,oe=X.z):(St=0,Kt=0,oe=0);let Ge=Bt.convert(U.format),Qt=Bt.convert(U.type),Et;U.isData3DTexture?(C.setTexture3D(U,0),Et=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Et=D.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let wi=D.getParameter(D.UNPACK_ROW_LENGTH),te=D.getParameter(D.UNPACK_IMAGE_HEIGHT),oi=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),Ze=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ce.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,kt);let ps=E.isDataArrayTexture||E.isData3DTexture,he=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let pi=ot.get(E),ms=ot.get(U),ti=ot.get(pi.__renderTarget),Vi=ot.get(ms.__renderTarget);Rt.bindFramebuffer(D.READ_FRAMEBUFFER,ti.__webglFramebuffer),Rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Gi=0;Gi<Mt;Gi++)ps&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(E).__webglTexture,N,kt+Gi),E.isDepthTexture?(he&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(U).__webglTexture,N,oe+Gi),D.blitFramebuffer(bt,zt,rt,dt,St,Kt,rt,dt,D.DEPTH_BUFFER_BIT,D.NEAREST)):he?D.copyTexSubImage3D(Et,N,St,Kt,oe+Gi,bt,zt,rt,dt):D.copyTexSubImage2D(Et,N,St,Kt,oe+Gi,bt,zt,rt,dt);Rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else he?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Et,N,St,Kt,oe,rt,dt,Mt,Ge,Qt,ce.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,N,St,Kt,oe,rt,dt,Mt,Ge,ce.data):D.texSubImage3D(Et,N,St,Kt,oe,rt,dt,Mt,Ge,Qt,ce):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,St,Kt,rt,dt,Ge,Qt,ce.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,St,Kt,ce.width,ce.height,Ge,ce.data):D.texSubImage2D(D.TEXTURE_2D,N,St,Kt,rt,dt,Ge,Qt,ce);D.pixelStorei(D.UNPACK_ROW_LENGTH,wi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,te),D.pixelStorei(D.UNPACK_SKIP_PIXELS,oi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ze),N===0&&U.generateMipmaps&&D.generateMipmap(Et),Rt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,W=null,X=null,N=0){return E.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,W,X,N)},this.initRenderTarget=function(E){ot.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,Rt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Cr=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var gn=class extends Ye{constructor(t=null,e=1,i=1,n,s,a,o,l,c=je,h=je,f,u){super(null,a,o,l,c,h,n,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class extends Fe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bn=new le,gc=new le,hr=[],xc=new Ni,e0=new le,Ms=new Vt,bs=new dn,es=class extends Vt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,e0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bn),xc.copy(t.boundingBox).applyMatrix4(Bn),this.boundingBox.union(xc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bn),bs.copy(t.boundingSphere).applyMatrix4(Bn),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(i),t.ray.intersectsSphere(bs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Bn),gc.multiplyMatrices(i,Bn),Ms.matrixWorld=gc,Ms.raycast(t,hr);for(let a=0,o=hr.length;a<o;a++){let l=hr[a];l.instanceId=s,l.object=this,e.push(l)}hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(n*this.count),n,this.count,Wo,qe));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ir=class extends Ye{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class r extends $e{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],f=[],u=[],d=[],g=0,x=[],m=i/2,p=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function y(){let _=new V,R=new V,S=0,w=(e-t)/i;for(let A=0;A<=s;A++){let b=[],M=A/s,I=M*(e-t)+t;for(let k=0;k<=n;k++){let L=k/n,P=L*l+o,G=Math.sin(P),H=Math.cos(P);R.x=I*G,R.y=-M*i+m,R.z=I*H,f.push(R.x,R.y,R.z),_.set(G,w,H).normalize(),u.push(_.x,_.y,_.z),d.push(L,1-M),b.push(g++)}x.push(b)}for(let A=0;A<n;A++)for(let b=0;b<s;b++){let M=x[b][A],I=x[b+1][A],k=x[b+1][A+1],L=x[b][A+1];(t>0||b!==0)&&(h.push(M,I,L),S+=3),(e>0||b!==s-1)&&(h.push(I,k,L),S+=3)}c.addGroup(p,S,0),p+=S}function v(_){let R=g,S=new Xt,w=new V,A=0,b=_===!0?t:e,M=_===!0?1:-1;for(let k=1;k<=n;k++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;let I=g;for(let k=0;k<=n;k++){let P=k/n*l+o,G=Math.cos(P),H=Math.sin(P);w.x=b*H,w.y=m*M,w.z=b*G,f.push(w.x,w.y,w.z),u.push(0,M,0),S.x=G*.5+.5,S.y=H*.5*M+.5,d.push(S.x,S.y),g++}for(let k=0;k<n;k++){let L=R+k,P=I+k;_===!0?h.push(P,P+1,L):h.push(P+1,P,L),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ls=class r extends $e{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new V,u=new V,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let S=R/e;f.x=-t*Math.cos(n+S*s)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(n+S*s)*Math.sin(a+v*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(S+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],R=h[p+1][y],S=h[p+1][y+1];(p!==0||a>0)&&d.push(v,_,S),(p!==i-1||l<Math.PI)&&d.push(_,R,S)}this.setIndex(d),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ri=class extends pn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xn=class extends ri{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ur(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function i0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var is=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends is{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ml:s=t,o=2*e-i;break;case bl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ml:a=t,l=2*i-e;break;case bl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let R=0;R!==o;++R)s[R]=p*a[h+R]+y*a[c+R]+v*a[l+R]+_*a[f+R];return s}},Co=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},Io=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case uo:e=this.InterpolantFactoryMethodLinear;break;case Jr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&i0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Jr,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=uo;var vn=class extends fi{constructor(t,e,i){super(t,e,i)}};vn.prototype.ValueTypeName="bool";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=vr;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends fi{};Po.prototype.ValueTypeName="color";var Lo=class extends fi{};Lo.prototype.ValueTypeName="number";var Do=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oe.slerpFlat(s,0,a,c-o,a,c,l);return s}},Pr=class extends fi{InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends fi{constructor(t,e,i){super(t,e,i)}};yn.prototype.ValueTypeName="string";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=vr;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends fi{};zo.prototype.ValueTypeName="vector";var Uo=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},n0=new Uo,No=class{constructor(t){this.manager=t!==void 0?t:n0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Dr=class extends Lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ea=new le,vc=new V,yc=new V,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(vc),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fo=class extends ko{constructor(){super(new jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Fo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _n=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ko="\\[\\]\\.:\\/",s0=new RegExp("["+Ko+"]","g"),Jo="[^"+Ko+"]",r0="[^"+Ko.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",Jo),o0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jo),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jo),h0=new RegExp("^"+a0+o0+l0+c0+"$"),u0=["material","materials","bones","map"],Oo=class{constructor(t,e,i){let n=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(t){let e=h0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);u0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Oo;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");async function Vc(r,t){let e=await fetch(r);if(!e.ok)throw new Error("pack "+e.status);let i,n=+e.headers.get("content-length")||31e5;if(e.body&&e.body.getReader){let u=e.body.getReader(),d=[],g=0;for(;;){let{done:p,value:y}=await u.read();if(p)break;d.push(y),g+=y.length,t&&t(Math.min(1,g/n))}let x=new Uint8Array(g),m=0;for(let p of d)x.set(p,m),m+=p.length;i=x.buffer}else i=await e.arrayBuffer();let s=new DataView(i),a=s.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,a))),l=8+a,c=(u,d)=>new u(i,l+d[0],d[1]/u.BYTES_PER_ELEMENT),h={mesh:{},img:{},rig:o.rig,anim:o.anim};for(let[u,d]of Object.entries(o.mesh)){let g=c(Int16Array,d.pos),x=new Float32Array(g.length);for(let y=0;y<g.length;y++)x[y]=g[y]/15e3;let m=c(Int8Array,d.nrm),p=new Float32Array(m.length/4*3);for(let y=0,v=0;y<m.length;y+=4)p[v++]=m[y]/127,p[v++]=m[y+1]/127,p[v++]=m[y+2]/127;h.mesh[u]={n:d.n,alts:d.alts,pos:x,nrm:p,uv:c(Float32Array,d.uv).slice(),ji:c(Uint8Array,d.ji).slice(),jw:c(Uint8Array,d.jw).slice(),ext:d.ext?c(Float32Array,d.ext).slice():null,lod:d.lod.map(y=>c(Uint16Array,y).slice())}}await Promise.all(Object.entries(o.img).map(async([u,d])=>{let g=new Blob([new Uint8Array(i,l+d[0],d[1])],{type:"image/webp"});h.img[u]=await createImageBitmap(g)}));let f=l+o.animBin[0];h.clips={};for(let[u,d]of Object.entries(o.anim.clips)){let g=o.anim.bones.length,x=new Int16Array(i.slice(f+d.q,f+d.q+d.n*g*8)),m=new Float32Array(x.length);for(let p=0;p<x.length;p++)m[p]=x[p]/32767;h.clips[u]={n:d.n,dur:d.dur,loop:d.loop,speed:d.speed,q:m,h:new Float32Array(i.slice(f+d.h,f+d.h+d.n*12))}}return h}function He(r,t=!0,e=!1){let i=new Ir(r);return i.flipY=!1,t&&(i.colorSpace=Xe),i.anisotropy=8,e&&(i.wrapS=i.wrapT=_i),i.generateMipmaps=!0,i.minFilter=ui,i}var di=(r,t)=>{let e=document.createElement("canvas");return e.width=r,e.height=t,e};var Ns='"Barlow Condensed","Arial Narrow","Roboto Condensed",Impact,sans-serif';function jo(r,t,e,i,n){if(r.save(),r.translate(t,e),r.scale(i/100,i/100),r.beginPath(),n.shape===1?r.arc(0,0,46,0,7):n.shape===2?(r.moveTo(0,-50),r.lineTo(44,-25),r.lineTo(44,25),r.lineTo(0,52),r.lineTo(-44,25),r.lineTo(-44,-25)):(r.moveTo(-42,-46),r.lineTo(42,-46),r.lineTo(42,8),r.quadraticCurveTo(38,38,0,54),r.quadraticCurveTo(-38,38,-42,8)),r.closePath(),r.fillStyle=n.c1,r.fill(),r.lineWidth=6,r.strokeStyle=n.c3||"#fff",r.stroke(),r.clip(),r.fillStyle=n.c2,n.mark===0)r.fillRect(-10,-60,20,120);else if(n.mark===1)r.beginPath(),r.moveTo(-60,40),r.lineTo(60,-40),r.lineTo(60,-10),r.lineTo(-60,70),r.fill();else if(n.mark===2)for(let s=-2;s<3;s++)r.beginPath(),r.arc(0,60,40+s*14+20,Math.PI,0),r.lineWidth=6,r.strokeStyle=n.c2,r.stroke();else{r.beginPath();for(let s=0;s<10;s++){let a=s*Math.PI/5-Math.PI/2,o=s%2?12:30;r.lineTo(Math.cos(a)*o,Math.sin(a)*o-4)}r.fill()}r.fillStyle=n.c3||"#fff",r.font="700 26px "+Ns,r.textAlign="center",r.fillText(n.abbr,0,n.mark===3?42:8),r.restore()}function Gc(r,t,e,i){let n=i.width/2,s=i.height/5,a=e*s;for(let o=0;o<2;o++){let l=o*n;if(r.save(),r.beginPath(),r.rect(l,a,n,s),r.clip(),r.translate(l,a),r.scale(n/512,s/512),r.fillStyle=t.a,r.fillRect(0,0,512,512),r.fillStyle=t.b,t.pat==="stripes")for(let c=40;c<512;c+=96)r.fillRect(c,0,48,512);if(t.pat==="hoops")for(let c=30;c<512;c+=104)r.fillRect(0,c,512,52);if(t.pat==="half"&&r.fillRect(o?0:256,0,256,512),t.pat==="sash"){r.beginPath();let c=o?1:-1;r.moveTo(256-c*330,30),r.lineTo(256-c*330+c*150,-40),r.lineTo(256+c*330,430),r.lineTo(256+c*200,520),r.fill()}if(t.pat==="fade"){let c=r.createLinearGradient(0,120,0,512);c.addColorStop(0,t.a),c.addColorStop(1,t.b),r.fillStyle=c,r.fillRect(0,0,512,512)}if(t.pat==="band"&&r.fillRect(0,170,512,96),t.pat==="pin")for(let c=16;c<512;c+=32)r.fillRect(c,0,4,512);if(t.pat==="chev"){r.lineWidth=34,r.strokeStyle=t.b;for(let c=0;c<3;c++)r.beginPath(),r.moveTo(60,120+c*62),r.lineTo(256,210+c*62),r.lineTo(452,120+c*62),r.stroke()}r.globalAlpha=.05,r.fillStyle="#000";for(let c=0;c<26;c++)for(let h=0;h<26;h++)(h*7+c*13)%3===0&&(r.beginPath(),r.moveTo(h*20,c*20),r.lineTo(h*20+20,c*20),r.lineTo(h*20+10,c*20+18),r.fill());r.globalAlpha=1,r.fillStyle=t.trim,r.fillRect(86,200,7,312),r.fillRect(419,200,7,312),!o&&t.team&&(jo(r,326,150,48,t.team.crest),r.fillStyle=t.num,r.textAlign="center",r.font="700 48px "+Ns,r.save(),(t.pat==="stripes"||t.pat==="hoops")&&(r.shadowColor=t.a,r.shadowBlur=14),r.fillText(t.team.sponsor,256,262),r.restore(),r.beginPath(),r.moveTo(170,140),r.lineTo(186,164),r.lineTo(202,140),r.lineTo(194,140),r.lineTo(186,152),r.lineTo(178,140),r.fill()),r.restore()}}function Wc(r,t,e,i){let s=i%6*384,a=Math.floor(i/6)*384;if(t.kit===4)return;r.save(),r.beginPath(),r.rect(s,a,384,384),r.clip(),r.translate(s,a),r.textAlign="center",r.fillStyle=e.num,r.lineJoin="round",r.strokeStyle=e.numEdge||"rgba(0,0,0,0)";let o=58;r.font=`700 ${o}px ${Ns}`;let l=t.name.toUpperCase();for(;r.measureText(l).width>340&&o>26;)o-=3,r.font=`700 ${o}px ${Ns}`;r.lineWidth=5,r.strokeText(l,384/2,62),r.fillText(l,384/2,62),r.font=`800 300px ${Ns}`,r.lineWidth=12;let c=String(t.num);r.save(),r.translate(384/2,350);let h=r.measureText(c).width;r.scale(Math.min(1,330/h),1),r.strokeText(c,0,0),r.fillText(c,0,0),r.restore(),r.restore()}var ks=24,Fr=class{constructor(t,e,i){this.pack=t,this.scene=e,this.nb=t.rig.bones.length,this.boneData=new Float32Array(this.nb*3*ks*4),this.boneTex=new gn(this.boneData,this.nb*3,ks,ke,qe),this.info=new Float32Array(8*ks*4),this.infoTex=new gn(this.info,8,ks,ke,qe),this.u={boneTex:{value:this.boneTex},infoTex:{value:this.infoTex},kitTex:{value:null},plateTex:{value:null},uTime:{value:0}},this.makeTextures(),this.parts={},this.players=[];let n=t.img,s=this.u,a=f=>new ri(Object.assign({metalness:0,envMapIntensity:.75},f)),o=()=>a({roughness:.52,map:this.skinAtlas}),l={skin:{map:"vec2 suv=vMapUv; float sk=floor(vInf0.w+.5); suv.y=1.0-suv.y; vec4 c0=texture2D(map,(clamp(suv,0.002,0.998)+vec2(mod(sk,2.),floor(sk/2.)))*.5); c0.rgb*=vInf0.rgb; diffuseColor*=c0;",sss:1},eyes:{map:"vec2 suv=vMapUv; suv.y=1.0-suv.y; vec4 c0=texture2D(map,vec2((suv.x+floor(vInf3.z+.5))*.5,suv.y)); diffuseColor*=c0;"},hair:{map:"vec2 suv=vMapUv; suv.y=1.0-suv.y; vec4 c0=texture2D(map,suv); float l=dot(c0.rgb,vec3(.33)); diffuseColor=vec4(vInf1.rgb*(.55+1.6*l),c0.a);"}};this.add("head",o(),l.skin,"pos"),this.add("arms",o(),l.skin),this.add("legs",o(),l.skin),this.add("eyes",a({roughness:.12,map:this.eyeAtlas}),l.eyes),this.add("brows",a({roughness:.9,map:this.tex(n.brows),alphaTest:.35,side:2}),l.hair);for(let f of["short01","short02","short04","afro01"])this.add("hair_"+f,a({roughness:f==="afro01"?.95:.62,map:this.tex(n["hair_"+f]),alphaTest:.42,side:2}),l.hair);let c=`
      vec2 k=vec2(vExt.x/.62+.5,1.0-(vExt.y-.93)/.62); float kit=floor(vInf2.x+.5); float back=vExt.z<0.?1.:0.; float slv=smoothstep(.42,.5,vExt.w);
      vec2 cell=vec2((clamp(k.x,.004,.996)+back)*.5,(clamp(k.y,.004,.996)+kit)/5.0);
      vec4 kc=texture2D(kitTex,cell); vec4 sc=texture2D(kitTex,vec2((clamp((abs(vExt.x)-.17)/.2,.01,.99)*.12+.44+back*.0)*.5,(.03+kit)/5.0));
      vec3 col=mix(kc.rgb,texelFetch(infoTex,ivec2(4,int(vPid+.5)),0).rgb,slv);
      float cuff=smoothstep(.775,.785,vExt.w*0.+clamp((abs(vExt.x)-.19)/.12,0.,1.)); col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,cuff*slv);
      col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,smoothstep(-.28,-.34,vExt.w));
      if(slv<.5){ vec2 pc=back>.5?vec2(1.-k.x,k.y):vec2(k.x,k.y);
        vec2 pu=back>.5?(pc-vec2(.2,.17))/vec2(.6,.56):(pc-vec2(.44,.60))/vec2(.12,.12); 
        if(pu.x>0.&&pu.x<1.&&pu.y>0.&&pu.y<1.){ if(back<.5)pu=vec2(pu.x*.6+.2,.36+pu.y*.62); float pn=floor(vPid+.5); vec2 cc=vec2(mod(pn,6.),floor(pn/6.)); vec4 pl=texture2D(plateTex,(pu+cc)/vec2(6.,4.)); col=mix(col,pl.rgb/max(pl.a,.01),pl.a);} }
      diffuseColor.rgb=pow(col,vec3(1.)); diffuseColor.rgb*=mix(1.,texture2D(aoT,vec2(vMapUv.x,1.-vMapUv.y)).r,.75);`;this.clothN=this.tex(n.cloth_n,!1),this.aoT=this.tex(n.cloth_ao,!1);let h=(f={})=>new xn(Object.assign({roughness:.78,metalness:0,sheen:.35,sheenRoughness:.5,sheenColor:new yt(.25,.25,.28),envMapIntensity:.7,map:this.white,normalMap:this.clothN,normalScale:new Xt(1.5,-1.5),side:2},f));this.add("jersey",h(),{map:c,ao:1}),this.add("shorts",h(),{map:"vec4 a=texelFetch(infoTex,ivec2(6,int(vPid+.5)),0); vec3 col=a.rgb; float st=smoothstep(.018,.012,abs(abs(vExt.x)-.205)*1.)*0.; col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,smoothstep(.93,.95,vExt.w)); diffuseColor.rgb=col*mix(1.,texture2D(aoT,vec2(vMapUv.x,1.-vMapUv.y)).r,.8);",ao:1}),this.add("socks",a({roughness:.9,map:this.white,side:2}),{map:"vec3 col=texelFetch(infoTex,ivec2(7,int(vPid+.5)),0).rgb; vec3 tr=texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb; float b=smoothstep(.215,.21,vExt.x); col=mix(col,tr,b); col*=.86+.14*sin(vExt.x*420.); diffuseColor.rgb=col;"}),this.add("boots",a({roughness:.32,map:this.white}),{map:`vec3 col=vInf2.yzw; vec3 ac=dot(col,vec3(.33))>.45?vec3(.03):vec3(.92); float y=vExt.y,z=vExt.z; 
        float sw=smoothstep(.006,.003,abs(y-.030-.35*(z-.02)-.02*sin(z*9.))-.004)*step(-.03,z)*step(z,.12); float hl=smoothstep(-.035,-.045,z)*smoothstep(.05,.056,y);
        col=mix(col,ac,max(sw,hl*.8)); col*=.93+.07*sin(z*420.)*step(.07,z); col=mix(col,ac*.6+.12,smoothstep(.020,.017,y)); diffuseColor.rgb=col;`}),this.add("gloves",a({roughness:.7,map:this.white}),{map:"diffuseColor.rgb=mix(texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,vec3(.93),.5);"}),this.mats()}tex(t,e=!0){let i=di(t.width,t.height);return i.getContext("2d").drawImage(t,0,0),He(i,e)}makeTextures(){let t=this.pack.img,e=di(2048,2048),i=e.getContext("2d");for(let n=0;n<4;n++)i.drawImage(t["skin"+n],n%2*1024,(n>>1)*1024);this.skinAtlas=He(e),e=di(512,256),i=e.getContext("2d"),i.fillStyle="#fff",i.fillRect(0,0,512,256),i.drawImage(t.eye0,0,0),i.drawImage(t.eye1,256,0),this.eyeAtlas=He(e),e=di(4,4),i=e.getContext("2d"),i.fillStyle="#fff",i.fillRect(0,0,4,4),this.white=He(e),this.kitCanvas=di(2048,5120/2),this.plateCanvas=di(2304,1536),this.u.kitTex.value=He(this.kitCanvas),this.u.plateTex.value=He(this.plateCanvas),this.u.aoT={value:null}}add(t,e,i){let n=this.pack.mesh[t],s=[];if(n.alts>1){let y=Math.ceil(n.n*n.alts/2048),v=new Float32Array(2048*y*4);for(let R=0;R<n.n*n.alts;R++){v[R*4]=n.pos[R*3],v[R*4+1]=n.pos[R*3+1],v[R*4+2]=n.pos[R*3+2];let S=Math.round((n.nrm[R*3]*.5+.5)*255),w=Math.round((n.nrm[R*3+1]*.5+.5)*255),A=Math.round((n.nrm[R*3+2]*.5+.5)*255);v[R*4+3]=S*65536+w*256+A}let _=new gn(v,2048,y,ke,qe);_.needsUpdate=!0,n.altTex=_}let a=(p,y,v)=>new Fe(p,y,v),o=a(n.pos.subarray(0,n.n*3),3),l=a(n.nrm.subarray(0,n.n*3),3),c=a(n.uv,2),h=a(n.ji,4),f=a(n.jw,4,!0),u=n.ext?a(n.ext,4):null,d=n.altTex?a(Float32Array.from({length:n.n},(p,y)=>y),1):null,g=(p,y)=>(p.onBeforeCompile=v=>{Object.assign(v.uniforms,this.u,{altTex:{value:n.altTex||null},aoT:{value:this.aoT}}),this.patch(v,n,i,y,u)},p.customProgramCacheKey=()=>t+(y?"d":""),p);g(e,!1);let x=g(new Is({depthPacking:$o,side:e.side,map:e.alphaTest?e.map:null,alphaTest:e.alphaTest}),!0),m=n.lod.map((p,y)=>{let v=new _n;v.setIndex(a(p,1)),v.setAttribute("position",o),v.setAttribute("normal",l),v.setAttribute("uv",c),v.setAttribute("ji",h),v.setAttribute("jw",f),u&&v.setAttribute("ext",u),d&&v.setAttribute("vid",d);let _=new si(new Float32Array(ks),1);_.setUsage(zs),v.setAttribute("pid",_),v.instanceCount=0;let R=new Vt(v,e);return R.frustumCulled=!1,R.castShadow=!["eyes","brows"].includes(t),R.receiveShadow=!0,R.customDepthMaterial=x,R.visible=!1,this.scene.add(R),R});this.parts[t]={meshes:m,mat:e}}mats(){}patch(t,e,i,n,s){let a=!!e.altTex;t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ji; attribute vec4 jw; attribute float pid; ${s?"attribute vec4 ext; varying vec4 vExt;":""} ${a?"attribute float vid; uniform highp sampler2D altTex;":""}
      uniform highp sampler2D boneTex; uniform highp sampler2D infoTex; varying vec4 vInf0; varying vec4 vInf1; varying vec4 vInf2; varying vec4 vInf3; varying float vPid;
      mat4 tlB(float b){ int x=int(b+.5)*3; int y=int(pid+.5); vec4 a=texelFetch(boneTex,ivec2(x,y),0),c=texelFetch(boneTex,ivec2(x+1,y),0),d=texelFetch(boneTex,ivec2(x+2,y),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
      mat4 tlSkin(){ return tlB(ji.x)*jw.x+tlB(ji.y)*jw.y+tlB(ji.z)*jw.z+tlB(ji.w)*jw.w; }`);let l=`mat4 tlM=tlSkin(); vec3 tlP=position; vec3 tlN=normal; ${a?`float hv=texelFetch(infoTex,ivec2(3,int(pid+.5)),0).x; int ai=int(vid+.5)+int(hv+.5)*${e.n}; vec4 av=texelFetch(altTex,ivec2(ai%2048,ai/2048),0); tlP=av.xyz; float an=av.w; tlN=vec3(floor(an/65536.),floor(mod(an,65536.)/256.),mod(an,256.))/127.5-1.;`:""} int pi=int(pid+.5); vPid=pid; vInf0=texelFetch(infoTex,ivec2(0,pi),0); vInf1=texelFetch(infoTex,ivec2(1,pi),0); vInf2=texelFetch(infoTex,ivec2(2,pi),0); vInf3=texelFetch(infoTex,ivec2(3,pi),0); ${s?"vExt=ext;":""}`;if(t.vertexShader.includes("#include <beginnormal_vertex>")&&!n?t.vertexShader=t.vertexShader.replace("#include <beginnormal_vertex>",l+" vec3 objectNormal=normalize(mat3(tlM)*tlN);").replace("#include <begin_vertex>","vec3 transformed=(tlM*vec4(tlP,1.)).xyz;"):t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",l+" vec3 transformed=(tlM*vec4(tlP,1.)).xyz;"),n){t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
 diffuseColor.a*=texture2D(map,vec2(vMapUv.x,1.-vMapUv.y)).a;
#endif`);return}t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      ${s?"varying vec4 vExt;":""} varying vec4 vInf0; varying vec4 vInf1; varying vec4 vInf2; varying vec4 vInf3; varying float vPid; uniform highp sampler2D infoTex; uniform sampler2D kitTex; uniform sampler2D plateTex; uniform sampler2D aoT;`).replace("#include <map_fragment>",i.map),i.ao&&(t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_maps>","vec3 mapN=texture2D(normalMap,vec2(vNormalMapUv.x,1.-vNormalMapUv.y)).xyz*2.-1.; mapN.xy*=normalScale; normal=normalize(tbn*mapN);")),i.sss&&(t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float w=1.-abs(dot(normal,normalize(vViewPosition))); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.10,.028,.016)*(.35+w); reflectedLight.indirectDiffuse*=vec3(1.06,1.0,.98); }`))}setPlayers(t,e){this.players=t;let i=this.kitCanvas.getContext("2d"),n=this.plateCanvas.getContext("2d");e.forEach((a,o)=>Gc(i,a,o,this.kitCanvas)),n.clearRect(0,0,9999,9999);let s=a=>{let o=new yt(a);return[o.r,o.g,o.b]};t.forEach((a,o)=>{let l=e[a.kit],c=a.look,h=this.info,f=o*32,u=(g,...x)=>{for(let m=0;m<4;m++)h[f+g*4+m]=x[m]||0};u(0,...c.tint,c.skin),u(1,...s(c.hair),0);let d=s(c.boots).map(g=>Math.min(.98,g));u(2,a.kit,...d),u(3,c.head,0,c.eye,0),u(4,...s(l.sleeve||l.a),0),u(5,...s(l.trim),0),u(6,...s(l.shorts),0),u(7,...s(l.socks),0),Wc(n,a,l,o)}),this.infoTex.needsUpdate=!0,this.u.kitTex.value.needsUpdate=!0,this.u.plateTex.value.needsUpdate=!0}draw(t,e=1){for(let n in this.parts)for(let s of this.parts[n].meshes)s.geometry.instanceCount=0;let i=(n,s,a)=>{let o=this.parts[n],l=o.meshes[Math.min(s,o.meshes.length-1)],c=l.geometry;c.attributes.pid.array[c.instanceCount++]=a};this.players.forEach((n,s)=>{if(n.hidden)return;let a=this.boneData[s*this.nb*12+3],o=this.boneData[s*this.nb*12+11],l=Math.hypot(t.position.x-a,t.position.y-1,t.position.z-o)*Math.tan(t.fov*Math.PI/360)*e,c=l<3.2?0:l<16?1:2;i("head",c,s),i("arms",c,s),i("legs",c,s),i("jersey",c,s),i("shorts",c,s),i("socks",c,s),i("boots",c,s),c<2&&(i("eyes",c,s),i("brows",c,s)),n.look.hairStyle&&i("hair_"+n.look.hairStyle,c,s),n.gk&&i("gloves",c,s)});for(let n in this.parts)for(let s of this.parts[n].meshes){let a=s.geometry.instanceCount;s.visible=a>0,a&&(s.geometry.attributes.pid.needsUpdate=!0)}this.boneTex.needsUpdate=!0}};var os={},rs,as,Zc,Te;function Kc(r){rs=r.rig.parent,as=r.rig.pos,Te=r.clips,r.rig.bones.forEach((t,e)=>os[t]=e),Zc=as.map((t,e)=>rs[e]<0?[0,0,0]:[t[0]-as[rs[e]][0],t[1]-as[rs[e]][1],t[2]-as[rs[e]][2]])}var ye=(r,t,e)=>r<t?t:r>e?e:r,Le=(r,t,e)=>(e=ye((e-r)/(t-r),0,1),e*e*(3-2*e)),Br=class{constructor(){this.q=new Float32Array(84),this.h=new Float32Array(3),this.clear()}clear(){this.q.fill(0),this.h.fill(0),this.w=0}add(t,e,i){if(i<=.001)return;let n=t.n,s=Math.floor(e),a=e-s,o=s+1;t.loop?(s=(s%n+n)%n,o=(s+1)%n):(s=ye(s,0,n-1),o=ye(o,0,n-1));let l=t.q,c=this.q;for(let h=0;h<21;h++){let f=(s*21+h)*4,u=(o*21+h)*4,d=h*4,g=l[f]+(l[u]-l[f])*a,x=l[f+1]+(l[u+1]-l[f+1])*a,m=l[f+2]+(l[u+2]-l[f+2])*a,p=l[f+3]+(l[u+3]-l[f+3])*a,y=c[d]*g+c[d+1]*x+c[d+2]*m+c[d+3]*p<0?-i:i;c[d]+=g*y,c[d+1]+=x*y,c[d+2]+=m*y,c[d+3]+=p*y}for(let h=0;h<3;h++)this.h[h]+=(t.h[s*3+h]+(t.h[o*3+h]-t.h[s*3+h])*a)*i;this.w+=i}norm(){let t=this.q;for(let e=0;e<84;e+=4){let i=Math.hypot(t[e],t[e+1],t[e+2],t[e+3])||1;t[e]/=i,t[e+1]/=i,t[e+2]/=i,t[e+3]/=i}if(this.w>0)for(let e=0;e<3;e++)this.h[e]/=this.w;this.w=1}mix(t,e,i){if(e<=.001)return;let n=this.q,s=t.q;for(let o=0;o<21;o++){let l=o*4,c=e*(i?i[o]:1);if(!c)continue;let h=n[l]*s[l]+n[l+1]*s[l+1]+n[l+2]*s[l+2]+n[l+3]*s[l+3]<0?-c:c;for(let u=0;u<4;u++)n[l+u]=n[l+u]*(1-c)+s[l+u]*h;let f=Math.hypot(n[l],n[l+1],n[l+2],n[l+3])||1;for(let u=0;u<4;u++)n[l+u]/=f}let a=e*(i?i[0]:1);for(let o=0;o<3;o++)this.h[o]+=(t.h[o]-this.h[o])*a}rot(t,e,i,n,s=1){let a=os[t]*4,o=this.q,l=Xc(e*s,i*s,n*s),[c,h,f,u]=l,d=o[a],g=o[a+1],x=o[a+2],m=o[a+3];o[a]=u*d+c*m+h*x-f*g,o[a+1]=u*g-c*x+h*m+f*d,o[a+2]=u*x+c*g-h*d+f*m,o[a+3]=u*m-c*d-h*g-f*x}set(t,e,i,n,s=1){let a=os[t]*4,o=this.q,l=Xc(e,i,n),c=o[a]*l[0]+o[a+1]*l[1]+o[a+2]*l[2]+o[a+3]*l[3]<0?-s:s;for(let f=0;f<4;f++)o[a+f]=o[a+f]*(1-s)+l[f]*c;let h=Math.hypot(o[a],o[a+1],o[a+2],o[a+3])||1;for(let f=0;f<4;f++)o[a+f]/=h}};function Xc(r,t,e){let i=Math.cos(r/2),n=Math.cos(t/2),s=Math.cos(e/2),a=Math.sin(r/2),o=Math.sin(t/2),l=Math.sin(e/2);return[a*n*s+i*o*l,i*o*s-a*n*l,i*n*l+a*o*s,i*n*s-a*o*l]}var qc={pass:[[-.22,.55,.1,-.35,.75,.12,.05,-.18,.35,-.2],[-.06,.15,.12,-.75,.7,.3,.06,-.05,.55,.2],[0,-.35,.1,-.9,.32,.32,.04,.12,.5,.45],[.12,-.8,.02,-.75,.25,.2,0,.3,.35,.5],[.34,-.2,0,-.1,.3,.1,0,.08,.1,.1]],shot:[[-.26,.95,.22,.05,1.35,.15,-.05,-.45,1,-.45],[-.1,.75,.3,0,1.75,.45,.02,-.4,1.25,-.3],[0,-.25,.3,-.1,.45,.5,.14,.1,1.05,.45],[.1,-1.25,.12,-.1,.08,.32,.2,.45,.7,.8],[.24,-1.45,-.05,0,.3,.15,.16,.5,.5,.75],[.46,-.3,0,0,.4,.1,.05,.15,.15,.2]],lob:[[-.26,.75,.2,0,1.2,.15,-.08,-.35,.9,-.3],[-.1,.55,.28,-.15,1.45,.4,-.1,-.3,1.1,-.1],[0,-.35,.28,-.35,.35,.45,-.16,.1,1,.4],[.14,-1.35,.15,-.35,.15,.3,-.2,.4,.8,.75],[.42,-.3,0,0,.3,.1,-.04,.1,.2,.2]],touch:[[-.1,.15,.1,-.3,.5,.15,.04,0,.3,0],[0,-.35,.1,-.6,.4,.2,.04,.05,.35,.2],[.22,0,0,0,.2,.1,0,0,.1,0]],poke:[[-.14,.2,.05,0,.5,.3,.15,-.1,.5,0],[0,-1.05,.1,-.1,.12,.75,.28,.2,.6,.5],[.14,-1,.1,-.1,.2,.7,.26,.2,.55,.4],[.4,0,0,0,.2,.1,.04,0,.1,0]]},Qo=[[.8,-.32,-.1,-.82,-.05],[1.12,.24,-1.16,-.1,-.72],[1.4,-.69,-1.1,-.26,-.58],[1.85,-2.28,-.25,-.82,-.05],[2.2,-2.61,-.09,-.83,-.05]],f0=[-3.1,-.35,-.82,-.05],d0=[-2.11,-.37,-.77,-.05],Jc=(r,t,e)=>{for(let[i,n]of[["L",1],["R",-1]])r.set("uarm"+i,t[0],n*t[1],n*t[2],e),r.set("farm"+i,t[3],0,0,e),r.set("clav"+i,0,0,0,e)},Yc=(r,t,e)=>{let i=0;for(;i<3&&t>Qo[i+1][0];)i++;let n=Qo[i],s=Qo[i+1],a=ye((t-n[0])/(s[0]-n[0]),0,1);Jc(r,[1,2,3,4].map(o=>n[o]+(s[o]-n[o])*a),e)},p0=(r,t,e)=>{let i=r.length;if(t<=r[0][0]){for(let n=1;n<10;n++)e[n]=r[0][n];return}for(let n=1;n<i;n++)if(t<=r[n][0]){let s=r[n-1],a=r[n],o=(t-s[0])/(a[0]-s[0]),l=n===1||n===i-1?o*o*(3-2*o):o;for(let c=1;c<10;c++)e[c]=s[c]+(a[c]-s[c])*l;return}for(let n=1;n<10;n++)e[n]=r[i-1][n]},De=new Float32Array(10),me=new Br;var tl,$c,m0=new Float32Array(189),Or=new Float32Array(63),Hr=class{constructor(t){if(this.ph=t%1,this.idle=t*97%90,this.P=new Br,this.w={},this.lx=0,this.lz=0,this.vf=0,this.vs=0,this.look=[0,0],this.act=0,this.seed=t,!tl){tl=new Float32Array(21),$c=new Float32Array(21);for(let e of["spine","chest","neck","head","clavL","clavR","uarmL","uarmR","farmL","farmR","handL","handR"])tl[os[e]]=1;for(let e of["clavL","clavR","uarmL","uarmR","farmL","farmR","handL","handR"])$c[os[e]]=1}}update(t,e){let i=this.P,n=Math.cos(t.face),s=Math.sin(t.face),a=t.vx*s+t.vz*n,o=t.vx*n-t.vz*s,l=1-Math.exp(-e*12),c=(a-this.pvf||0)/Math.max(e,.001),h=(o-this.pvs||0)/Math.max(e,.001);this.pvf=a,this.pvs=o,this.vf+=(a-this.vf)*l,this.vs+=(o-this.vs)*l;let f=Math.hypot(this.vf,this.vs),u=Math.max(0,this.vf),d=Math.max(0,-this.vf),g=Math.abs(this.vs),x=Le(.12,.8,f),m=f>.01?u/f:1,p=f>.01?d/f:0,y=Math.max(0,1-m-p),v={walk:0,jog:0,run:0,sprint:0,back:0,left:0,right:0},_=f,R;_<1.5?v.walk=1:_<3?(R=(_-1.5)/1.5,v.walk=1-R,v.jog=R):_<4.8?(R=(_-3)/1.8,v.jog=1-R,v.run=R):(R=Math.min(1,(_-4.8)/2),v.run=1-R,v.sprint=R);let S=m*m+p*p+y*y||1,w=m*m/S,A=p*p/S,b=y*y/S;for(let q of["walk","jog","run","sprint"])v[q]*=w;v.back=A,v[this.vs>0?"left":"right"]=b;let M=0;for(let q in v)M+=v[q]*Te[q].speed*Te[q].dur;let I=ye(f/Math.max(M,.5),0,2.35);this.ph=(this.ph+I*e)%1,this.idle+=e*30*.8,i.clear();let k=1-x,L=ye(t.stance||0,0,1),P=q=>{let F=q.n-1,B=this.idle%(2*F);return B>F?2*F-B:B};i.add(Te.idle,P(Te.idle),k*(1-L)),i.add(Te.stance,P(Te.stance),k*L);for(let q in v)i.add(Te[q],this.ph*Te[q].n,v[q]*x);i.norm();{let q=.1*k*(1-L)-.04;i.rot("uarmL",0,0,-q),i.rot("uarmR",0,0,q),i.rot("clavL",0,0,-.13),i.rot("clavR",0,0,.13)}let G=ye(h*.02*x,-.32,.32),H=ye(c*.014,-.16,.2)+(f>5?.05:0);if(this.lz+=(G-this.lz)*l*.55,this.lx+=(H-this.lx)*l*.55,i.rot("hips",this.lx*.7,0,-this.lz),i.rot("chest",this.lx*.4,0,this.lz*.45),t.jockey){let q=t.jockey;i.rot("uarmL",0,0,.25*q),i.rot("uarmR",0,0,-.25*q),i.h[1]-=.06*q,i.rot("thighL",-.28*q,0,.06*q),i.rot("thighR",-.28*q,0,-.06*q),i.rot("shinL",.5*q,0,0),i.rot("shinR",.5*q,0,0),i.rot("spine",.16*q,0,0)}if(t.shield&&(i.rot("uarmL",0,0,.5*t.shield),i.rot("uarmR",0,0,-.5*t.shield),i.h[1]-=.05*t.shield),t.tired>.5&&f<.6){let q=(t.tired-.5)*2;i.rot("spine",.35*q,0,0),i.rot("chest",.2*q,0,0)}if(t.hold&&Yc(i,1.12,t.hold),this.action(i,t,e),t.lookX!==void 0&&!(t.action&&t.action.noLook)){let q=t.lookX-t.x,F=t.lookZ-t.z,B=Math.atan2(q,F)-t.face;for(;B>Math.PI;)B-=2*Math.PI;for(;B<-Math.PI;)B+=2*Math.PI;let tt=Math.hypot(q,F),at=Math.abs(B)>2.2?0:ye(B,-1.15,1.15),mt=tt<6?ye((6-tt)*.09,0,.42)-ye((t.lookY||0)*.24,0,.6):-ye((t.lookY||0)*.025,0,.4);this.look[0]+=(at-this.look[0])*l*.5,this.look[1]+=(mt-this.look[1])*l*.5,i.rot("neck",this.look[1]*.4,this.look[0]*.4,0),i.rot("head",this.look[1]*.6,this.look[0]*.45,0),i.rot("chest",0,this.look[0]*.15,0)}}action(t,e,i){let n=e.action;if(!n)return;let s=n.t,a=n.dur,o=n.side<0?"L":"R",l=o==="R"?"L":"R",c=o==="R"?1:-1,h=(u,d)=>Math.min(Le(0,u,s),1-Le(a-d,a,s));if(qc[n.type]){let u=qc[n.type];p0(u,s-n.contact,De);let d=Math.min(Le(0,.09,s),1-Le(a-.2,a,s));t.set("thigh"+o,De[1],-c*De[3]*.9,-c*De[2],d),t.set("shin"+o,De[4],0,0,d),t.set("foot"+o,n.type==="pass"?-.1:.45,0,0,d*.9),t.set("thigh"+l,-.22-De[5]*.5-De[6],0,c*.06,d*.8),t.set("shin"+l,.1+De[5],0,0,d*.8),t.h[1]-=d*(.02+De[5]*.07),t.rot("hips",De[6]*.6,c*-De[7]*-.35,0,d),t.rot("chest",De[6],c*De[7],0,d),t.set("uarm"+l,-De[9],0,c*(.55+De[8]*.75),d*.85),t.set("uarm"+o,De[9]*.8,0,-c*.55,d*.75),t.set("farm"+l,-.35,0,0,d*.6),t.set("farm"+o,-.5,0,0,d*.6);return}let f=(u,d,g,x,m)=>{me.clear(),me.add(u,ye(d+s*30*1.1*g,0,u.n-1),1),me.norm(),t.mix(me,x,m)};switch(n.type){case"head":{let u=Te.head,d=14+s/n.contact*16;me.clear(),me.add(u,ye(s<n.contact?d:30+(s-n.contact)*33,0,u.n-1),1),me.norm();let g=h(.08,.22),x=t.h[1];t.mix(me,g),t.h[1]=x*(1-g)+g*Math.min(me.h[1],.97);let m=ye((s-n.contact)/.12,-1,1);t.rot("spine",g*(m<0?-.28*(1+m):.34*(1-m)),0,0),t.rot("neck",g*(m<0?-.3*(1+m):.5*(1-m)),0,0);break}case"slide":{let u=Te.slide,d=Le(0,.22,s),g=Le(a-.62,a-.1,s);me.clear(),me.add(u,4+d*14,1),me.norm(),t.mix(me,d*(1-g));let x=d*(1-g);t.h[1]=t.h[1]*(1-x)+.2*x,t.set("hips",-.95,c*-.25,c*.35,x),t.set("spine",.35,0,0,x),t.set("chest",.3,c*.15,0,x),t.set("neck",.3,0,0,x),t.set("thigh"+o,-.75,0,-c*.12,x),t.set("shin"+o,.08,0,0,x),t.set("thigh"+l,-.7,c*.35,c*.35,x),t.set("shin"+l,1.7,0,0,x),t.set("uarm"+l,.9,0,c*.75,x),t.set("uarm"+o,.2,0,-c*1,x),t.set("farm"+l,-.2,0,0,x),t.set("farm"+o,-.5,0,0,x);break}case"fall":{let u=Te.fall,d=Te.getup,g=.95,x=1.5;if(s<g)me.clear(),me.add(u,4+s/g*32,1),me.norm(),t.mix(me,Le(0,.12,s));else{let m=1-Le(a-.25,a,s);me.clear();let p=ye((s-Math.max(g,a-x))/x,0,1);me.add(d,p*(d.n-1),1),me.norm(),t.mix(me,m)}break}case"stumble":{let u=Math.sin(ye(s/a,0,1)*Math.PI);t.rot("hips",.35*u,0,c*.18*u),t.rot("chest",.3*u,0,0),t.rot("uarmL",-.5*u,0,.9*u),t.rot("uarmR",-.3*u,0,-.9*u),t.h[1]-=.1*u;break}case"volley":f(Te.volley,12,1.25,h(.1,.25));break;case"fist":f(Te.fist,0,1,h(.2,.3));break;case"cheer":f(Te.cheer,0,1,h(.2,.3));break;case"arms":{let u=h(.3,.4),d=Math.sin(s*5)*.08;t.set("uarmL",-.1,0,1.75+d,u),t.set("uarmR",-.1,0,-1.75-d,u),t.set("farmL",-.15,0,0,u),t.set("farmR",-.15,0,0,u),t.rot("chest",-.18,0,0,u),t.rot("neck",-.25,0,0,u);break}case"knees":{let u=h(.18,.6);t.h[1]=t.h[1]*(1-u)+.5*u,t.set("hips",-.2,0,0,u),t.set("spine",-.12,0,0,u);for(let[d,g]of[["L",1],["R",-1]])t.set("thigh"+d,.12,0,g*.22,u),t.set("shin"+d,1.72,0,0,u),t.set("foot"+d,.9,0,0,u),t.set("uarm"+d,-.35,0,g*1.55,u),t.set("farm"+d,-1.5,0,0,u);t.set("neck",-.35,0,0,u);break}case"despair":{let u=h(.35,.5);for(let[d,g]of[["L",1],["R",-1]])t.set("uarm"+d,-1.3,0,g*1.75,u),t.set("farm"+d,-1.2,g*1.9,0,u);t.rot("neck",.3,0,0,u),t.rot("chest",.12,0,0,u);break}case"throwin":{let u=s/n.contact,d=h(.2,.3),g=u<.75?Le(0,.7,u):1-2.2*Le(.75,1.05,u),x=ye((1-g)/2,0,1);Jc(t,f0.map((m,p)=>m+(d0[p]-m)*x),d),t.rot("spine",-.25*g,0,0,d),t.rot("chest",-.15*g,0,0,d);break}case"gthrow":{let u=s/n.contact,d=h(.15,.3),g=u<.7?Le(0,.7,u):1-Le(.7,1.1,u)*2;t.set("uarm"+o,-1.4+1.9*g,0,-c*(1+.4*g),d),t.set("farm"+o,-.5*g-.1,0,0,d),t.set("uarm"+l,-1.1,0,c*.5,d*.8),t.rot("chest",0,-c*.7*g,0,d);break}case"catch":{let u=h(.12,.3);Yc(t,n.h,u),n.h<.6&&(t.rot("spine",.8,0,0,u),t.rot("thighL",-1,0,0,u),t.rot("thighR",-1,0,0,u),t.rot("shinL",1.5,0,0,u),t.rot("shinR",1.5,0,0,u),t.h[1]-=.32*u);break}case"dive":{let u=Le(0,Math.max(.16,n.reach*.5),s),d=Le(a-.75,a-.05,s),g=u*(1-d),x=1-ye((n.h-.4)/1.2,0,1);t.set("hips",.05,-c*.2,-c*(1.18+.3*x),g),t.set("spine",-.08,0,-c*.12,g),t.set("chest",-.08,0,-c*.14,g),t.set("neck",-.1,0,c*.2,g),t.set("uarm"+o,-.5,0,-c*2.45,g),t.set("uarm"+l,-.95,0,c*2.35,g),t.set("farm"+o,-.08,0,0,g),t.set("farm"+l,-.3,0,0,g),t.set("clav"+o,0,0,-c*.3,g),t.set("clav"+l,0,0,c*.3,g),t.set("thigh"+o,-.1,0,-c*.05,g),t.set("shin"+o,.35,0,0,g),t.set("thigh"+l,-.75,0,c*.15,g),t.set("shin"+l,1.15,0,0,g);break}case"block":{let u=h(.08,.3);t.set("thigh"+o,-.15,0,-c*.95,u),t.set("shin"+o,.15,0,0,u),t.set("thigh"+l,-.7,0,c*.1,u),t.set("shin"+l,1.35,0,0,u),t.set("uarm"+o,-.3,0,-c*.9,u),t.set("uarm"+l,-.4,0,c*.95,u),t.h[1]-=.28*u;break}case"point":{let u=h(.2,.3);t.set("uarm"+o,-1.45,0,-c*.25,u),t.set("farm"+o,-.08,0,0,u);break}case"getup":f(Te.getup,0,1.15,1-Le(a-.25,a,s));break}}write(t,e,i){let n=this.P.q,s=i.scale||1,a=i.girth||1,o=Math.cos(i.face),l=Math.sin(i.face),c=m0,h=Or,f=e*21*12,u=this.P.h;for(let d=0;d<21;d++){let g=n[d*4],x=n[d*4+1],m=n[d*4+2],p=n[d*4+3],y=g+g,v=x+x,_=m+m,R=g*y,S=g*v,w=g*_,A=x*v,b=x*_,M=m*_,I=p*y,k=p*v,L=p*_,P=1-A-M,G=S-L,H=w+k,q=S+L,F=1-R-M,B=b-I,tt=w-k,at=b+I,mt=1-R-A,_t=d*9,$=rs[d],it,ht,st,wt,At,Ct,Jt,Ot,ne;if($<0)it=o,ht=0,st=l,wt=0,At=1,Ct=0,Jt=-l,Ot=0,ne=o;else{let ot=$*9;it=c[ot],ht=c[ot+1],st=c[ot+2],wt=c[ot+3],At=c[ot+4],Ct=c[ot+5],Jt=c[ot+6],Ot=c[ot+7],ne=c[ot+8]}c[_t]=it*P+ht*q+st*tt,c[_t+1]=it*G+ht*F+st*at,c[_t+2]=it*H+ht*B+st*mt,c[_t+3]=wt*P+At*q+Ct*tt,c[_t+4]=wt*G+At*F+Ct*at,c[_t+5]=wt*H+At*B+Ct*mt,c[_t+6]=Jt*P+Ot*q+ne*tt,c[_t+7]=Jt*G+Ot*F+ne*at,c[_t+8]=Jt*H+Ot*B+ne*mt;let D=Zc[d],Se=d*3;if($<0)h[0]=i.x+(o*u[0]+l*u[2])*s,h[1]=(i.y||0)+u[1]*s,h[2]=i.z+(-l*u[0]+o*u[2])*s;else{let ot=$*3;h[Se]=h[ot]+(it*D[0]+ht*D[1]+st*D[2])*s,h[Se+1]=h[ot+1]+(wt*D[0]+At*D[1]+Ct*D[2])*s,h[Se+2]=h[ot+2]+(Jt*D[0]+Ot*D[1]+ne*D[2])*s}let Wt=as[d],qt=s*a,Rt=s*a,jt=f+d*12;for(let ot=0;ot<3;ot++){let C=c[_t+ot*3]*qt,T=c[_t+ot*3+1]*s,O=c[_t+ot*3+2]*Rt;t[jt+ot*4]=C,t[jt+ot*4+1]=T,t[jt+ot*4+2]=O,t[jt+ot*4+3]=h[Se+ot]-(C*Wt[0]+T*Wt[1]+O*Wt[2])}}}bonePos(t,e){let i=os[t]*3;return e.x=Or[i],e.y=Or[i+1],e.z=Or[i+2],e}};var Mn=class{constructor(){this.x=this.z=0,this.y=.11,this.vx=this.vy=this.vz=0,this.sx=this.sy=this.sz=0,this.net=0,this.hit=null}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.vx=t.vx,this.vy=t.vy,this.vz=t.vz,this.sx=t.sx,this.sy=t.sy,this.sz=t.sz,this.net=t.net,this}speed(){return Math.hypot(this.vx,this.vy,this.vz)}set(t,e,i){this.x=t,this.y=e,this.z=i,this.vx=this.vy=this.vz=this.sx=this.sy=this.sz=0,this.net=0}step(t,e){if(this.hit=null,this.y>.11+.015||this.vy>.4){let a=this.speed(),o=.0135*a,l=-o*this.vx+.0052*(this.sy*this.vz-this.sz*this.vy),c=-9.81-o*this.vy+.0052*(this.sz*this.vx-this.sx*this.vz),h=-o*this.vz+.0052*(this.sx*this.vy-this.sy*this.vx);this.vx+=l*t,this.vy+=c*t,this.vz+=h*t;let f=1-.25*t;this.sx*=f,this.sy*=f,this.sz*=f}else{let a=Math.hypot(this.vx,this.vz);if(a>0){let o=Math.max(0,a-(.95+.135*a)*t)/a;if(this.vx*=o,this.vz*=o,Math.abs(this.sy)>1){let l=this.sy*.0052*.5*t,c=this.vx;this.vx+=l*this.vz,this.vz-=l*c,this.sy*=1-1.2*t}}this.vy=0,this.y=.11}let n=this.x,s=this.z;if(this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.y<.11)if(this.y=.11,this.vy<-.9){let a=-this.vy;this.vy=a*.58;let o=.8;this.vx=this.vx*o,this.vz=this.vz*o,this.sx*=.5,this.sz*=.5,this.sy*=.6,this.hit=["bounce",a]}else this.vy=0;this.goal(n,s,t,e)}goal(t,e,i,n){let s=Math.sign(this.x),a=Math.abs(this.x);if(!(a<52.5-1.5))if(this.net){let o=54.5-this.y*.35,l=0;a>o&&(this.x=s*o,l=Math.abs(this.vx),this.vx*=-.08,this.vz*=.35,this.vy*=.5),Math.abs(this.z)>3.66-.05&&(this.z=Math.sign(this.z)*(3.66-.05),l=Math.max(l,Math.abs(this.vz)),this.vz*=-.1,this.vx*=.5),this.y>2.44-.05&&(this.y=2.44-.05,l=Math.max(l,this.vy),this.vy*=-.1),a<52.5+.15&&this.vx*s<0&&(this.vx=0),l>1&&(this.hit=["net",l])}else{for(let o of[-1,1]){let l=this.x-s*52.5,c=this.z-o*(3.66+.06),h=Math.hypot(l,c);this.y<2.44+.1&&h<.11+.06&&h>0&&this.bounceOff(l/h,0,c/h,.11+.06-h,"post")}if(Math.abs(this.z)<3.66+.1){let o=this.x-s*52.5,l=this.y-(2.44+.06),c=Math.hypot(o,l);c<.11+.06&&c>0&&this.bounceOff(o/c,l/c,0,.11+.06-c,"post")}a>52.5+.11&&Math.abs(t)<=52.5+.11&&Math.abs(this.z)<3.66&&this.y<2.44?(this.net=1,this.scored=s):a>52.5&&a<52.5+2.1&&this.y<2.44&&Math.abs(this.z)<3.66+.3&&Math.abs(e)>=3.66&&(this.vz*=-.2,this.vx*=.4,this.z=Math.sign(e)*(3.66+.3),this.hit=["side",3])}}bounceOff(t,e,i,n,s){let a=this.vx*t+this.vy*e+this.vz*i;this.x+=t*n,this.y+=e*n,this.z+=i*n,a<0&&(this.vx-=1.62*a*t,this.vy-=1.62*a*e,this.vz-=1.62*a*i,this.sx=this.sy=this.sz=0,this.hit=[s,-a])}};function el(r,t){let e=Math.max(t,.5),i=24,n=r/i;for(let s=0;s<i;s++)e+=(.95/e+.135)*n;return e}function jc(r,t){let e=t,i=0,n=16,s=r/n;for(let a=0;a<n;a++){if(e<.6)return 99;i+=s/e,e-=(.95/e+.135)*s}return i}var Qe=new Mn;function Fs(r,t,e,i,n,s=.11,a=0){let o=Math.hypot(e-r,i-t)||.1,l=(e-r)/o,c=(i-t)/o,h=Math.cos(n),f=Math.sin(n),u=4,d=45,g=20,x=null,m=0;for(let S=0;S<11;S++){g=(u+d)/2,Qe.set(r,.2,t),Qe.vx=l*g*h,Qe.vz=c*g*h,Qe.vy=g*f,Qe.sy=a;let w=0,A=!1,b=0;for(;w<5;)if(Qe.step(1/40,1),w+=1/40,Qe.vy<0&&Qe.y<=Math.max(s,.16)||Qe.hit){A=!0;break}b=(Qe.x-r)*l+(Qe.z-t)*c,m=-(Qe.x-r)*c+(Qe.z-t)*l,x={v:g,t:w},b<o?u=g:d=g}let p=Math.atan2(m,o),y=Math.cos(p),v=Math.sin(p),_=l*y+c*v,R=c*y-l*v;return{vx:_*g*h,vy:g*f,vz:R*g*h,t:x.t}}var J=(r,t,e)=>r<t?t:r>e?e:r,Pt=(r,t,e)=>r+(t-r)*e,Ee=(r,t,e)=>(e=J((e-r)/(t-r),0,1),e*e*(3-2*e)),Me=r=>{for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;return r},Gt=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z);function Oi(r){r>>>=0;let t=()=>{r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return t.i=e=>Math.floor(t()*e),t.g=()=>{let e=0;for(let i=0;i<6;i++)e+=t();return(e-3)*1.414},t}var Bi=V,bn=(r,t)=>{let e=di(r,t);return[e,e.getContext("2d")]},Qc={night:{sun:"#f1f5ff",sunI:3.3,dir:[-.42,1,.62],hemi:["#c3d5ff","#3c5a3a",1.3],sky:["#02040c","#0a1730","#1c2d50"],fog:"#0b1424",env:.8,exp:1.12,stand:1,flood:1,multi:1},sunset:{sun:"#ffb574",sunI:7,dir:[-.85,.62,.4],hemi:["#d3c6ea","#5a5a38",1.9],sky:["#23305c","#c0668a","#ffb066"],fog:"#8a6a7a",env:1,exp:1.2,stand:1.25,flood:.6,multi:.3},day:{sun:"#fff4dc",sunI:4.6,dir:[-.5,1,.35],hemi:["#bcd8ff","#51683a",.95],sky:["#2c6fc7","#6fa8e6","#cfe4f7"],fog:"#b4cde4",env:.8,exp:.82,stand:1.5,flood:0,multi:0}};function ls(r,t=176){let e=52.5,i=34,n=r+1.5,s=[],a=[2*(e-1.5),Math.PI/2*n,2*(i-1.5),Math.PI/2*n],o=2*(a[0]+a[1]+a[2]+a[3]),l=[[0,40],[1,12],[2,28],[3,12]],c=[[1,-1],[1,1],[-1,1],[-1,-1]],h=(g,x,m,p,y,v,_)=>{for(let R=0;R<_;R++){let S=R/_;s.push([Pt(g,m,S)+y*n,Pt(x,p,S)+v*n,y,v])}},f=(g,x,m,p)=>{for(let y=0;y<p;y++){let v=m+y/p*Math.PI/2;s.push([g+Math.cos(v)*n,x+Math.sin(v)*n,Math.cos(v),Math.sin(v)])}},u=e-1.5,d=i-1.5;return h(-u,-d,u,-d,0,-1,44),f(u,-d,-Math.PI/2,12),h(u,-d,u,d,1,0,30),f(u,d,0,12),h(u,d,-u,d,0,1,44),f(-u,d,Math.PI/2,12),h(-u,d,-u,-d,-1,0,30),f(-u,-d,Math.PI,12),s}function Hi(r,t,e,i,n=1,s=1,a=0){let o=ls(r),l=ls(e),c=o.length,h=[],f=[],u=[],d=0;for(let x=0;x<=c;x++){let m=o[x%c],p=l[x%c];if(x){let y=l[(x-1)%c];d+=Math.hypot(p[0]-y[0],p[1]-y[1])}if(h.push(m[0],t,m[1],p[0],i,p[1]),f.push(d*n,0,d*n,s),x<c){let y=x*2;a?u.push(y,y+2,y+1,y+1,y+2,y+3):u.push(y,y+1,y+2,y+1,y+3,y+2)}}let g=new $e;return g.setAttribute("position",new ue(h,3)),g.setAttribute("uv",new ue(f,2)),g.setIndex(u),g.computeVertexNormals(),g}var th=[{o0:8.5,y0:1.5,o1:27,y1:12.6,rows:23},{o0:25.5,y0:17.6,o1:47,y1:36.5,rows:27}],g0=["NOVALINE","ORBIT MOBILE","AUREA WATCHES","KRAFTIG TOOLS","TOUCHLINE","MARVIVA AIR","VENTO ENERGY","TALON SPORT","LUMIERE"],Vr=class{constructor(t,e){this.q=e;let i=this.r=new Rr({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Bo,i.toneMapping=yi,i.info.autoReset=!1,this.sc=new Ps,this.cam=new Ne(24,16/9,.3,420),this.time={value:0},this.ex={value:.15},this.aniso=Math.min(8,i.capabilities.getMaxAnisotropy()),this.sun=new Ds("#fff",3),this.sun.castShadow=!0,this.hemi=new Dr,this.fill=new Ds("#cfe0ff",.7),this.sc.add(this.sun,this.sun.target,this.hemi,this.fill),this.pitch(),this.goals(),this.ballMesh(),this.blobs(),this.sky(),this.post(),this.setQuality(e)}setQuality(t){this.q=t;let e=[1024,2048,3072][t];this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.scale=this.scale||1,this.bloomOn=t>0,this.samples=t>0?4:0,this.w&&this.resize(this.w,this.h,this.dpr,1)}pitch(){let e=Oi(5),[i,n]=bn(512,512);n.fillStyle="#808080",n.fillRect(0,0,512,512);for(let c=0;c<26e3;c++){let h=e()*512,f=e()*512,u=-Math.PI/2+(e()-.5)*1.5,d=5+e()*12,g=60+e()*165|0;n.strokeStyle=`rgba(${g},${g},${g},.62)`,n.lineWidth=.8+e()*1.1;for(let[x,m]of[[0,0],[512,0],[-512,0],[0,512],[0,-512]])h+x<-20||h+x>532||f+m<-20||f+m>532||(n.beginPath(),n.moveTo(h+x,f+m),n.lineTo(h+x+Math.cos(u)*d,f+m+Math.sin(u)*d),n.stroke())}let s=He(i);s.colorSpace=gi,s.wrapS=s.wrapT=_i,s.anisotropy=this.aniso;let a=new ri({color:"#fff",roughness:.93,metalness:0,envMapIntensity:.35});this.wet={value:0},a.onBeforeCompile=c=>{c.uniforms.gt={value:s},c.uniforms.wet=this.wet,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D gt; uniform float wet; varying vec3 wp; float gH;
float ln(float d,float w){ float f=fwidth(d)*.75+.004; return 1.-smoothstep(w-f,w+f,abs(d)); }
float seg(float d,float w,float t,float a,float b){ return ln(d,w)*step(a,t)*step(t,b); }
float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }`).replace("#include <color_fragment>",`
vec2 p=wp.xz; vec2 q=abs(p); float d1=texture2D(gt,p*.62).r,d2=texture2D(gt,p.yx*.113+.3).r,d3=ns(p*.13)*.6+ns(p*.41)*.4; float near=1.-smoothstep(14.,60.,length(vViewPosition)); gH=d1;
float sx=p.x/5.25,sz=p.y/5.6666; float fx=fwidth(sx)*1.2+.02; float st=smoothstep(.5-fx,.5+fx,abs(fract(sx*.5)*2.-1.)); float sv=smoothstep(.5-fx,.5+fx,abs(fract(sz*.5+.25)*2.-1.)); float mow=mix(.5,st*.74+sv*.26,step(q.x,52.5+3.)*step(q.y,37.));
vec3 cA=vec3(.066,.116,.036),cB=vec3(.100,.170,.052); vec3 gcol=mix(cA,cB,mow); gcol*=mix(.86,1.16,d3); gcol*=mix(1.,.45+d1*1.12,.35+.65*near); gcol*=.86+.28*d2; gcol=mix(gcol,gcol*vec3(1.35,1.1,.75),smoothstep(.62,.95,d3)*.22);
float wear=exp(-pow((q.x-51.)/2.4,2.)-pow(p.y/3.2,2.))*.42+exp(-dot(p,p)/3.)*.18; gcol=mix(gcol,vec3(.17,.135,.065)*(.6+.6*d1),wear*(.5+.5*d2));
float W=.06; float L=0.; L=max(L,seg(q.x-52.5,W,q.y,0.,34.06)); L=max(L,seg(q.y-34.,W,q.x,0.,52.56)); L=max(L,seg(p.x,W,q.y,0.,34.)); float rc=length(p); L=max(L,ln(rc-9.15,W)); L=max(L,1.-smoothstep(.11,.14,rc)); L=max(L,seg(q.x-36.,W,q.y,0.,20.22)); L=max(L,seg(q.y-20.16,W,q.x,36.,52.5)); L=max(L,seg(q.x-47.,W,q.y,0.,9.22)); L=max(L,seg(q.y-9.16,W,q.x,47.,52.5)); vec2 pp=vec2(q.x-41.5,p.y); float pr=length(pp); L=max(L,1.-smoothstep(.10,.13,pr)); L=max(L,ln(pr-9.15,W)*step(q.x,36.)); L=max(L,ln(length(q-vec2(52.5,34.))-1.,W)*step(q.x,52.5)*step(q.y,34.));
gcol=mix(gcol,vec3(.80,.84,.80)*(.72+.4*d1),L*.9*(.82+.18*d2)); float outd=max(q.x-56.4,q.y-37.9); vec3 trk=vec3(.052,.06,.066)*(.8+.4*d2); gcol=mix(gcol,trk,smoothstep(-.02,.02,outd)); diffuseColor.rgb=gcol;`).replace("#include <normal_fragment_maps>","{ vec3 gx=dFdx(wp),gy=dFdy(wp); float hx=dFdx(gH),hy=dFdy(gH); vec3 r1=cross(gy,vec3(0,1,0)),r2=cross(vec3(0,1,0),gx); float dt=dot(gx,r1); vec3 g=sign(dt)*(hx*r1+hy*r2); vec3 wn=normalize(abs(dt)*vec3(0,1,0)-g*.035*(1.-smoothstep(10.,40.,length(vViewPosition)))); float lean=(step(.5,abs(fract(wp.x/10.5)*2.-1.))-.5)*.22; wn=normalize(wn+vec3(lean,0,0)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.42+.3*gH,wet);")};let o=new Vt(new ki(170,132,1,1).rotateX(-Math.PI/2),a);o.receiveShadow=!0,this.sc.add(o),this.pitchM=o;let l=this.flags=[];for(let c of[-1,1])for(let h of[-1,1]){let f=new vi,u=new Vt(new bi(.018,.018,1.5,8),new ri({color:"#f7f7f7",roughness:.4}));u.position.y=.75,u.castShadow=!0;let d=new Vt(new ki(.42,.3,6,1).translate(.21,0,0),new ri({color:"#ff3b2f",side:2,roughness:.8}));d.position.y=1.33,f.add(u,d),f.position.set(c*52.5,0,h*34),this.sc.add(f),l.push(d)}}goals(){let[e,i]=bn(128,128);i.clearRect(0,0,128,128),i.strokeStyle="#fff",i.lineWidth=5,i.beginPath();let n=[[0,32],[32,0],[96,0],[128,32],[96,64],[32,64]];for(let[o,l]of[[0,0],[0,64],[0,-64],[0,128],[64,32],[-64,32],[64,96],[-64,96],[64,-32],[-64,-32]])n.forEach((c,h)=>h?i.lineTo(c[0]+o,c[1]+l):i.moveTo(c[0]+o,c[1]+l)),i.closePath();i.clearRect(0,0,128,128),i.beginPath();for(let o=0;o<=2;o++)i.moveTo(o*64,0),i.lineTo(o*64,128),i.moveTo(0,o*64),i.lineTo(128,o*64);i.stroke();let s=He(e);s.wrapS=s.wrapT=_i,s.anisotropy=this.aniso,this.nets=[];let a=new ri({color:"#fafafa",roughness:.28,metalness:.1});for(let o of[-1,1]){let l=(w,A,b,M)=>{let I=new Vt(w,a);return I.position.set(A,b,M),I.castShadow=!0,I.receiveShadow=!0,this.sc.add(I),I};for(let w of[-1,1]){l(new bi(.06,.06,2.44+.06,16),o*52.5,2.44/2+.03,w*(3.66+.06));let A=l(new bi(.03,.03,1.2,8),o*(52.5+.58),2.44+.03,w*(3.66+.06));A.rotation.z=Math.PI/2;let b=l(new bi(.025,.025,2.6,8),o*(52.5+1.58),2.44/2,w*(3.66+.06));b.rotation.z=o*.335}let c=l(new bi(.06,.06,3.66*2+.24,16),o*52.5,2.44+.06,0);c.rotation.x=Math.PI/2;let h={hit:{value:new de(0,0,0,0)},t:this.time,map:{value:s},lum:this.netLum=this.netLum||{value:.9},s:{value:o}},f=new we({uniforms:h,transparent:!0,side:2,depthWrite:!1,vertexShader:"uniform vec4 hit; uniform float t,s; varying vec2 vu; attribute float fix; void main(){ vu=uv; vec3 p=position; float d=length(p-hit.xyz); float w=1.-fix; vec3 o=vec3(s,.12,0.); p+=o*hit.w*exp(-d*d*.55)*w; p.x+=s*sin(p.z*2.1+p.y*3.+t*1.3)*.018*w; p.y-=.0; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform sampler2D map; uniform float lum; varying vec2 vu; void main(){ float a=texture2D(map,vu).a; vec2 f=fwidth(vu); a=mix(a,.30,smoothstep(.25,.8,max(f.x,f.y)))*.8; if(a<.02)discard; gl_FragColor=vec4(vec3(lum),a); }"}),u=[],d=[],g=[],x=[],m=(w,A,b,M,I)=>{let k=u.length/3;for(let L=0;L<=b;L++)for(let P=0;P<=A;P++){let G=w(P/A,L/b);u.push(G[0],G[1],G[2]),d.push(P/A*M,L/b*I),g.push(G[3]||0)}for(let L=0;L<b;L++)for(let P=0;P<A;P++){let G=k+L*(A+1)+P;x.push(G,G+1,G+A+1,G+1,G+A+2,G+A+1)}},p=3.66+.06,y=w=>o*(52.5+2-w*.35),v=w=>Math.pow(Math.abs(w*2-1),6),_=4.6;m((w,A)=>[y(A*2.44),A*2.44,Pt(-p,p,w),Math.max(v(w),v(A))],40,14,p*2*_,2.44*_),m((w,A)=>[Pt(o*52.5,y(2.44),w),2.44+.04,Pt(-p,p,A),Math.max(v(w),v(A))],6,24,1.15*_,p*2*_);for(let w of[-p,p])m((A,b)=>[Pt(o*52.5,y(b*2.44),A),b*2.44,w,1-(1-v(A))*(1-v(b))],8,10,1.6*_,2.44*_);let R=new $e;R.setAttribute("position",new ue(u,3)),R.setAttribute("uv",new ue(d,2)),R.setAttribute("fix",new ue(g,1)),R.setIndex(x);let S=new Vt(R,f);S.frustumCulled=!1,S.renderOrder=3,this.sc.add(S),this.nets.push({u:h,v:0,a:0})}}hitNet(t,e,i,n){let s=this.nets[t<0?0:1];s.u.hit.value.set(t,e,i,s.a),s.v=Math.max(s.v,Math.min(9,n*.42))}ballMesh(){let[t,e]=bn(1024,512),i=Oi(3);e.fillStyle="#fbfbfb",e.fillRect(0,0,1024,512);let n=1.618,s=[];for(let h of[-1,1])for(let f of[-n,n])s.push([0,h,f],[h,f,0],[f,0,h]);let a=e.getImageData(0,0,1024,512),o=a.data;for(let h=0;h<512;h++)for(let f=0;f<1024;f++){let u=h/512*Math.PI,d=f/1024*2*Math.PI,g=[Math.sin(u)*Math.cos(d),Math.cos(u),Math.sin(u)*Math.sin(d)],x=-9,m=-9,p=-9,y=0;s.forEach((w,A)=>{let b=(g[0]*w[0]+g[1]*w[1]+g[2]*w[2])/1.902;b>x?(p=m,m=x,x=b,y=A):b>m?(p=m,m=b):b>p&&(p=b)});let v=Math.sin((m-p)*30+y)*.5,_=[250,250,252];x>.955+v*.012?_=y%3===0?[20,28,60]:y%3===1?[235,48,60]:[18,150,210]:x>.94+v*.012&&(_=[225,228,235]);let R=x-m;R<.012&&(_=_.map(w=>w*(.45+R*45)));let S=(h*1024+f)*4;o[S]=_[0],o[S+1]=_[1],o[S+2]=_[2]}e.putImageData(a,0,0);let l=He(t);l.flipY=!0,l.anisotropy=4;let c=new Vt(new Ls(.11,32,24),new xn({map:l,roughness:.38,clearcoat:.4,clearcoatRoughness:.3}));c.castShadow=!0,this.sc.add(c),this.ball=c,this.ballQ=new Oe}spinBall(t,e,i){let n=Math.hypot(t,e);if(n>1e-5){let s=new Oe().setFromAxisAngle(new Bi(e/n,0,-t/n),n/.11*.9);this.ball.quaternion.premultiply(s)}i&&this.ball.quaternion.premultiply(new Oe().setFromAxisAngle(new Bi(0,1,0),i))}blobs(){let e=new _n;e.setAttribute("position",new ue([-1,0,-1,1,0,-1,-1,0,1,1,0,1],3)),e.setIndex([0,2,1,1,2,3]),this.bA=new si(new Float32Array(500),4),this.bB=new si(new Float32Array(500),4),this.bA.setUsage(zs),this.bB.setUsage(zs),e.setAttribute("A",this.bA),e.setAttribute("B",this.bB);let i=new Vt(e,new we({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec4 A,B; varying vec2 q; varying float a; void main(){ q=position.xz; a=B.z; vec2 u=vec2(cos(A.w),sin(A.w)); vec2 p=A.xy+u*position.x*B.x+vec2(-u.y,u.x)*position.z*B.y; gl_Position=projectionMatrix*viewMatrix*vec4(p.x,.012,p.y,1.); }",fragmentShader:"varying vec2 q; varying float a; void main(){ float d=dot(q,q); float k=max(0.,1.-d); gl_FragColor=vec4(0.,.01,0.,k*k*a); }"}));i.frustumCulled=!1,i.renderOrder=1,this.sc.add(i),this.blobM=i}setBlobs(t){let e=0,i=this.bA.array,n=this.bB.array,s=this.T,a=[.7,2.4,3.9,5.5];for(let o of t){let l=(h,f,u,d,g,x)=>{let m=e++*4;i[m]=h,i[m+1]=f,i[m+3]=u,n[m]=d,n[m+1]=g,n[m+2]=x},c=1/(1+Math.max(0,o.y)*1.6);if(l(o.x,o.z,0,o.r*(1.15+o.y*.3),o.r*(1.15+o.y*.3),(o.r<.2?.75:.52)*c),s.multi&&o.r>.2)for(let h of a)l(o.x+Math.cos(h)*(1.05+o.y),o.z+Math.sin(h)*(1.05+o.y),h,1.05*1.05,.3,.2*s.multi)}this.blobM.geometry.instanceCount=e,this.bA.needsUpdate=this.bB.needsUpdate=!0}sky(){this.skyU={a:{value:new yt},b:{value:new yt},c:{value:new yt},st:{value:0},t:this.time};let t=new Vt(new Ls(300,32,16),new we({side:Pe,depthWrite:!1,uniforms:this.skyU,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 a,b,c; uniform float st,t; varying vec3 d; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);} float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 k=mix(c,b,smoothstep(0.,.3,y)); k=mix(k,a,smoothstep(.2,.8,y)); vec2 p=v.xz/(y+.25)*2.; float f=n(p+t*.01)*.5+n(p*2.1)*.27+n(p*4.3)*.15+n(p*9.)*.08; k=mix(k,mix(c*1.15,vec3(1.),.25)*mix(1.,.16,st),smoothstep(.5,.85,f)*.55*smoothstep(.02,.2,y)); k+=st*step(.9975,h(floor(v.xz/(y+.3)*170.)))*.5*smoothstep(.2,.5,y); gl_FragColor=vec4(k,1.); }"}));t.renderOrder=-5,this.sc.add(t),this.skyM=t}build(t,e,i){let n=this.T=Qc[i]||Qc.night,s=this.sc;this.st&&(s.remove(this.st),this.st.traverse(B=>{B.geometry?.dispose()}));let a=this.st=new vi;s.add(a),this.sun.color.set(n.sun),this.sun.intensity=n.sunI,this.hemi.color.set(n.hemi[0]),this.hemi.groundColor.set(n.hemi[1]),this.hemi.intensity=n.hemi[2],this.fill.position.set(35,30,60),this.fill.intensity=n.multi?1.5:.6,this.skyU.a.value.set(n.sky[0]),this.skyU.b.value.set(n.sky[1]),this.skyU.c.value.set(n.sky[2]),this.skyU.st.value=n.flood===1?1:0,s.fog=new Cr(n.fog,120,420),this.netLum.value=n.flood?.82:.95;let o=new yt(t.crest.c1),l=o.clone().multiplyScalar(.55),c=(B,tt)=>new ri(Object.assign({color:B,roughness:.85,side:2},tt)),[h,f]=bn(64,64);f.fillStyle="#fff",f.fillRect(0,0,64,64),f.fillStyle="#9a9a9a",f.fillRect(0,34,64,12),f.fillStyle="#4c4c4c",f.fillRect(0,46,64,18),f.fillStyle="#6a6a6a",f.fillRect(58,0,6,46);let u=He(h);u.wrapS=u.wrapT=_i,u.anisotropy=this.aniso;for(let B of th){let tt=new Vt(Hi(B.o0,B.y0,B.o1,B.y1,1.8,B.rows),c(l.clone().lerp(new yt("#888"),.15),{map:u,envMapIntensity:.4}));a.add(tt),a.add(new Vt(Hi(B.o0,B.y0-1.5,B.o0,B.y0+.75),c("#1a1f28")))}let d=c("#20252f");a.add(new Vt(Hi(27,12.6,27,17),c("#0c0f15"))),a.add(new Vt(Hi(25.5,16.1,47,30),d)),a.add(new Vt(Hi(47,30,52,47),d)),a.add(new Vt(Hi(29,43.5,53,47.5),c("#2a303b",{roughness:.6}))),a.add(new Vt(Hi(29,44.3,53,48.4),c("#59616e"))),a.add(new Vt(Hi(29,43.4,29,45.4),c("#cfd6e2")));let g=new bi(.16,.16,1,6),x=ls(29),m=ls(52),p=[];for(let B=0;B<x.length;B+=4)p.push([x[B],43.2,m[B],46.4]);let y=new es(g,c("#aeb6c4",{roughness:.5,metalness:.4}),p.length),v=new le,_=new Oe;p.forEach((B,tt)=>{let at=new Bi(B[0][0],B[1],B[0][1]),mt=new Bi(B[2][0],B[3],B[2][1]),_t=mt.clone().sub(at),$=_t.length();_.setFromUnitVectors(new Bi(0,1,0),_t.normalize()),v.compose(at.add(mt).multiplyScalar(.5),_,new Bi(1,$,1)),y.setMatrixAt(tt,v)}),a.add(y);let R=new mn({color:new yt("#eaf3ff").multiplyScalar(n.flood?5.5*n.flood:.7),side:2,fog:!1}),S=ls(30.2),w=new es(new Mi(1.5,.5,.25),R,S.length);S.forEach((B,tt)=>{_.setFromEuler(new ni(.5,Math.atan2(-B[2],-B[3]),0,"YXZ")),v.compose(new Bi(B[0],42.6,B[1]),_,new Bi(1,1,1)),w.setMatrixAt(tt,v)}),a.add(w),this.adT=this.adTex(t,e);let A=(B,tt,at)=>new we({side:2,uniforms:{map:{value:this.adT},t:this.time,rep:{value:B},sp:{value:tt},b:{value:at},flash:this.flash=this.flash||{value:0},fc:this.flashC=this.flashC||{value:new yt("#fff")}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D map; uniform float t,rep,sp,b,flash; uniform vec3 fc; varying vec2 u; void main(){ float pg=floor(t/9.); float tr=smoothstep(0.,.05,fract(t/9.)); vec2 p=vec2(u.x*rep+t*sp,u.y); vec3 c=mix(texture2D(map,vec2(p.x,(p.y+mod(pg+3.,4.))*.25)).rgb,texture2D(map,vec2(p.x,(p.y+mod(pg,4.))*.25)).rgb,step(1.-tr,u.y+.001)); c=mix(c,fc*(.35+.65*step(.5,fract(u.x*.12-t*1.6))),flash); vec2 f=fwidth(u*vec2(60.,28.)); float dot_=1.-.35*(1.-smoothstep(.2,.7,max(f.x,f.y)))*step(.55,max(abs(fract(u.x*60.)-.5),abs(fract(u.y*28.)-.5))*2.); gl_FragColor=vec4(c*c*b*dot_,1.); }"});a.add(new Vt(Hi(25.4,16.2,25.4,17.7,1,1),A(1/32,.02,n.flood?1.5:1.1)));let b=A(1/21,0,n.flood?1.35:1),M=(B,tt,at,mt)=>{let _t=Math.hypot(at-B,mt-tt),$=new $e,it=-(mt-tt)/_t*-.22,ht=(at-B)/_t*-.22;$.setAttribute("position",new ue([B,.05,tt,at,.05,mt,B+it,.98,tt+ht,at+it,.98,mt+ht],3)),$.setAttribute("uv",new ue([0,0,_t,0,0,1,_t,1],2)),$.setIndex([0,1,2,1,3,2]),a.add(new Vt($,b));let st=new Vt(new Mi(_t,.95,.3),c("#0b0d12"));st.position.set((B+at)/2+it*1.6,.47,(tt+mt)/2+ht*1.6),st.rotation.y=Math.atan2(-(mt-tt),at-B),a.add(st)},I=52.5+4.4,k=38;M(-I,-k,I,-k),M(I,-k+.6,I,-6),M(I,6,I,k-.6),M(-I,k-.6,-I,6),M(-I,-6,-I,-k+.6),M(I+1.2,-6.6,I+1.2,6.6),M(-I-1.2,6.6,-I-1.2,-6.6);for(let B of[-1,1]){let tt=new vi,at=new Vt(new bi(1.5,1.5,11,20,1,!0,Math.PI*.1,Math.PI*.75),new xn({color:"#9fb6c8",transparent:!0,opacity:.28,roughness:.08,side:2}));at.rotation.z=Math.PI/2,at.position.y=.9,tt.add(at);let mt=new es(new Mi(.55,.9,.5),c(B<0?t.crest.c1:e.crest.c1),13);for(let _t=0;_t<13;_t++)v.makeTranslation(-5+_t*.83,.75,-.3),mt.setMatrixAt(_t,v);tt.add(mt),tt.position.set(B*14,0,-34-6.6),a.add(tt)}this.screens(a),this.crowd(t,e,n);let L=this.sun.shadow,P=34;Object.assign(L.camera,{left:-P,right:P,top:P*.8,bottom:-P*.8,near:5,far:170}),L.camera.updateProjectionMatrix(),L.bias=-6e-4,L.normalBias=.035,L.radius=n.flood?3:2,this.blobM.visible=!1;let G=[this.ball];G.forEach(B=>B.visible=!1);let H=new Rs(128,{type:Fi,generateMipmaps:!0,minFilter:ui}),q=new As(.5,400,H);q.position.set(0,3,0),s.environment=null,q.update(this.r,s);let F=new Qn(this.r);this.env?.dispose(),this.env=F.fromCubemap(H.texture),s.environment=this.env.texture,s.environmentIntensity=n.env*(n.flood?1.5:1),H.dispose(),F.dispose(),G.forEach(B=>B.visible=!0),this.blobM.visible=!0,this.fin.uniforms.exp.value=n.exp}adTex(t,e){let[i,n]=bn(2048,256),s=Oi(9),a=[t.sponsor,...g0,e.sponsor];for(let l=0;l<4;l++){let c=l*64;for(let h=0;h<4;h++){let f=a[(l*4+h)%a.length],u=h*512,d=[["#0a1a3c","#fff"],["#fff","#0c1c40"],["#d3142f","#fff"],["#0b0b0d","#ffd23a"],["#0f6e4a","#fff"],["#1c49ff","#fff"],["#f3f3f3","#d3142f"],["#250b45","#7ef0ff"]][(l*3+h*5)%8];n.fillStyle=d[0],n.fillRect(u,c,512,64),n.fillStyle=d[1],n.font="italic 900 46px Arial, Helvetica, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(f,u+256,c+34,470)}}let o=He(i);return o.wrapS=o.wrapT=_i,o.flipY=!1,o.anisotropy=this.aniso,o.generateMipmaps=!0,o.flipY=!0,o}screens(t){let[e,i]=bn(512,256);this.scrC=i,this.scrT=He(e),this.scrT.flipY=!0;let n=new mn({map:this.scrT,color:new yt(1.5,1.5,1.5),fog:!1});for(let s of[-1,1]){let a=new Vt(new ki(19,9.5),n);a.position.set(s*(52.5+34),38,-48),a.lookAt(0,6,8),t.add(a);let o=new Vt(new Mi(20,10.4,.8),new ri({color:"#0a0c10"}));o.position.copy(a.position),o.quaternion.copy(a.quaternion),o.translateZ(-.5),t.add(o)}}screen(t,e,i,n,s){let a=this.scrC;if(!a)return;let o=[t.abbr,e.abbr,i,n,s].join();if(o===this.scrK)return;this.scrK=o;let l=a.createLinearGradient(0,0,512,256);l.addColorStop(0,"#0a1430"),l.addColorStop(1,"#13294f"),a.fillStyle=l,a.fillRect(0,0,512,256),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#fff",s?(a.font="900 130px Arial",a.fillText(s,256,134,480)):(a.font="900 84px Arial",a.fillText(`${i[0]} : ${i[1]}`,256,120),a.font="800 50px Arial",a.fillText(t.abbr,90,118),a.fillText(e.abbr,422,118),a.font="700 34px Arial",a.fillStyle="#8fd0ff",a.fillText(n,256,212)),this.scrT.needsUpdate=!0}crowd(t,e,i){let[o,l]=bn(1024,192),c=Oi(21),h=["#e9b896","#d9a07a","#c68a62","#8d5a3b","#5f3b26","#f0c8a8","#b97c55","#74492f"],f=["#2a1a10","#111","#5a3a1f","#0c0a09","#0c0a09","#a67a42","#222","#777"];for(let b=0;b<2;b++)for(let M=0;M<8;M++)for(let I=0;I<2;I++){l.save(),l.beginPath(),l.rect((M+I*8)*64,b*96,64,96),l.clip(),l.translate((M+I*8)*64,b*96);let k=I?"#000":h[M],L="#fff",P=32;l.lineCap="round";let G=(H,q,F,B,tt,at)=>{l.lineWidth=9,l.strokeStyle=I?L:"#d8d8d8",l.beginPath(),l.moveTo(H,q),l.lineTo(F,B),l.stroke(),l.lineWidth=7,l.strokeStyle=k,l.beginPath(),l.moveTo(F,B),l.lineTo(tt,at),l.stroke()};l.fillStyle=I?"#000":"#1c2230",l.fillRect(P-13,70,26,26),l.fillStyle=I?L:"#efefef",l.beginPath(),l.roundRect(P-15,38,30,38,8),l.fill(),I||(l.fillStyle="rgba(0,0,0,.20)",l.fillRect(P+4,40,11,36)),b?(G(P-13,43,P-20,30,P-17,9),G(P+13,43,P+20,30,P+17,9+M%3*5)):M%2?(G(P-13,44,P-18,58,P-3,56),G(P+13,44,P+18,58,P+3,56)):(G(P-14,44,P-17,60,P-12,72),G(P+14,44,P+17,60,P+12,72)),l.fillStyle=k,l.fillRect(P-4,30,8,11),l.beginPath(),l.ellipse(P,24,8.5,10.5,0,0,7),l.fill(),l.fillStyle=I?"#000":f[M],l.beginPath(),l.ellipse(P,18,9.3,7.5,0,Math.PI,7),l.fill(),(M===3||M===6)&&(l.fillStyle=I?L:"#e8e8e8",l.fillRect(P-13,36,26,7)),l.restore()}let u=He(o);u.flipY=!1,u.anisotropy=2;let d=[15e3,3e4,4e4][this.q],g=[],x=[],m=[],p=[new yt(t.home.a),new yt(t.home.b),new yt(t.home.trim)],y=[new yt(e.away.a),new yt(e.away.b)],v=["#e8e8ea","#22252c","#3a4252","#8a8f99","#5a2a2a","#28405f"].map(b=>new yt(b)),_=0,R=[];for(let b of th)for(let M=0;M<b.rows;M++){let I=(M+.5)/b.rows,k=ls(Pt(b.o0,b.o1,I)+.1),L=0;for(let P=0;P<k.length;P++){let G=k[(P+1)%k.length];L+=Math.hypot(G[0]-k[P][0],G[1]-k[P][1])}_+=L,R.push([k,Pt(b.y0,b.y1,I),L,M])}let S=Math.max(.56,_/d);for(let[b,M,I,k]of R){let L=c()*S,P=0,G=0,H=Math.floor(I/S);for(let q=0;q<H;q++){let F=q*S+L*.3;for(;P<b.length;){let B=b[(P+1)%b.length],tt=Math.hypot(B[0]-b[P][0],B[1]-b[P][1]);if(G+tt>=F){let at=(F-G)/tt,mt=Pt(b[P][0],B[0],at),_t=Pt(b[P][1],B[1],at);if(!(F*1%14<1.1)&&c()<.95){let it=Math.atan2(-b[P][2],-b[P][3]),ht=mt>52.5+2&&_t<-12||mt>30&&_t<-36&&mt>38,st=ht?y:p,wt=c(),At=wt<.72?st[c()<.7?0:c.i(st.length)]:v[c.i(6)],Ct=.72+c()*.45;g.push(mt+(c()-.5)*.16,M-.1,_t+(c()-.5)*.16,it),x.push(At.r*Ct,At.g*Ct,At.b*Ct),m.push(c(),c.i(8),ht?1:0)}break}G+=tt,P++}}}let w=new _n;w.setAttribute("position",new ue([-.46,0,0,.46,0,0,-.46,1.38,0,.46,1.38,0],3)),w.setIndex([0,1,2,1,3,2]),w.setAttribute("ip",new si(new Float32Array(g),4)),w.setAttribute("ic",new si(new Float32Array(x),3)),w.setAttribute("is",new si(new Float32Array(m),3)),w.instanceCount=g.length/4,this.exA=this.exA||{value:0};let A=new Vt(w,new we({side:2,uniforms:{map:{value:u},t:this.time,ex:this.ex,exA:this.exA,lum:{value:i.stand},tint:{value:new yt(i.sun).lerp(new yt("#fff"),.5)},fl:{value:i.flood}},vertexShader:"attribute vec4 ip; attribute vec3 ic,is; uniform float t,ex,exA; varying vec2 u; varying vec3 c; varying float up,sh,sp; void main(){ float e=mix(ex,exA,is.z); float a=step(is.x*.95+.03,e); up=a; float w=t*(5.5+is.x*2.)+is.x*40.; vec3 p=position; float j=abs(sin(w))*.24*a+sin(t*1.7+is.x*30.)*.015; p.y+=j; p.x+=sin(t*.9+is.x*50.)*.03; float s=sin(ip.w),k=cos(ip.w); vec3 q=vec3(p.x*k,p.y,-p.x*s)+ip.xyz; u=vec2((position.x/.92+.5+is.y)/16.,(1.-position.y/1.38+a)*.5); c=ic; sh=.55+.45*smoothstep(0.,.8,position.y); sh*=mix(1.,.62,smoothstep(17.,37.,ip.y)); float r=fract(sin(is.x*91.7+floor(t*7.)*3.17)*4375.5); sp=step(.99988-ex*.0011,r); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }",fragmentShader:"uniform sampler2D map; uniform float lum,fl; uniform vec3 tint; varying vec2 u; varying vec3 c; varying float up,sh,sp; void main(){ vec4 k=texture2D(map,u); if(k.a<.45)discard; float m=texture2D(map,u+vec2(.5,0.)).r; vec3 q=pow(k.rgb,vec3(1.6))*mix(vec3(1.),c,m); q*=sh*lum*tint*.95; q+=sp*fl*vec3(6.); gl_FragColor=vec4(q,1.); }"}));A.frustumCulled=!1,this.st.add(A),this.crowdM=A}post(){let t="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",e=(n,s)=>new we({vertexShader:t,fragmentShader:n,uniforms:s,depthTest:!1,depthWrite:!1}),i=()=>({value:null});this.down=e("uniform sampler2D s; uniform vec2 px; uniform float th; varying vec2 u; void main(){ vec3 c=vec3(0.); c+=texture2D(s,u).rgb*.25; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.); c+=min(texture2D(s,u+o*px).rgb,vec3(12.))*.1875; } if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(th,th+1.2,l); } gl_FragColor=vec4(c,1.); }",{s:i(),px:{value:new Xt},th:{value:0}}),this.up=e("uniform sampler2D s; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ float w=(x==0?2.:1.)*(y==0?2.:1.)/16.; c+=texture2D(s,u+vec2(x,y)*px).rgb*w; } gl_FragColor=vec4(c*k,1.); }",{s:i(),px:{value:new Xt},k:{value:1}}),this.up.blending=xr,this.up.transparent=!0,this.fin=e(`uniform sampler2D s,b,dp; uniform float exp,bl,t,dof,foc,n,f,fade,wipe,sat; uniform vec2 px; uniform vec3 wc; varying vec2 u; float lz(vec2 p){ float d=texture2D(dp,p).r; return n*f/(f-d*(f-n)); } vec3 aces(vec3 x){ mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(c*x,0.,1.); }
void main(){ vec3 c=texture2D(s,u).rgb; if(dof>0.){ float z=lz(u); float co=clamp(abs(1./z-1./foc)*foc*dof,0.,1.)*(z<foc?.6:1.); if(co>.04){ vec3 a=min(c,vec3(8.)); float w=1.; float jt=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832; for(int i=0;i<28;i++){ float r=sqrt((float(i)+.5)/28.),th=float(i)*2.39996+jt; vec2 q=u+vec2(cos(th),sin(th))*r*co*px*11.; float zz=lz(q); float k=zz<foc*.94&&z>foc*.9?.04:1.; if(z>foc&&zz<z*.75)k=.03; a+=min(texture2D(s,q).rgb,vec3(8.))*k; w+=k; } c=a/w; } }
c+=texture2D(b,u).rgb*bl; vec2 v=u-.5; c*=1.-dot(v,v)*.62; c=aces(c*exp*1.35); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); c=pow(c,vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.22); c+=(fract(sin(dot(u*913.+t,vec2(12.9898,78.233)))*43758.5)-.5)*.016; c*=fade; if(wipe>0.&&wipe<1.){ float x=u.x*.78+u.y*.22; float p=wipe*2.6-.8; float w=smoothstep(p-.02,p,x+.0)-smoothstep(p+.55,p+.57,x); vec3 k=mix(wc,vec3(1.),step(.5,fract((x-p)*14.))*.08); w=step(p-.55,x)*step(x,p+.0); c=mix(c,k*(.8+.4*u.y),w); float e=step(p,x)*step(x,p+.03)+step(p-.58,x)*step(x,p-.55); c=mix(c,vec3(1.),e); } gl_FragColor=vec4(c,1.); }`,{s:i(),b:i(),dp:i(),exp:{value:1},bl:{value:.5},t:this.time,dof:{value:0},foc:{value:10},n:{value:.3},f:{value:420},fade:{value:1},wipe:{value:0},sat:{value:1.13},px:{value:new Xt},wc:{value:new yt("#0b3cff")}}),this.qs=new Ps,this.qm=new Vt(new ki(2,2),this.fin),this.qm.frustumCulled=!1,this.qs.add(this.qm),this.qc=new jn(-1,1,1,-1,0,1)}resize(t,e,i,n){if(!n&&t===this.w&&e===this.h&&i===this.dpr)return;this.w=t,this.h=e,this.dpr=i,this.r.setPixelRatio(i),this.r.setSize(t,e,!1);let s=Math.max(2,Math.round(t*i*this.scale)),a=Math.max(2,Math.round(e*i*this.scale));this.rt?.dispose(),this.rt?.depthTexture?.dispose(),this.mips?.forEach(h=>h.dispose());let o=new ts(s,a);this.rt=new ii(s,a,{type:Fi,samples:this.samples,depthTexture:o}),this.mips=[];let l=s,c=a;for(let h=0;h<5;h++)l=Math.max(2,l>>1),c=Math.max(2,c>>1),this.mips.push(new ii(l,c,{type:Fi,depthBuffer:!1}));this.fin.uniforms.px.value.set(1.35*9/16*a/s/540,1.35/540).multiplyScalar(1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}pass(t,e){this.qm.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}aimSun(t,e,i=34){let n=this.T,s=new Bi(...n.dir).normalize(),a=this.sun.shadow,o=Math.round(t),l=Math.round(e);this.sun.target.position.set(o,0,l),this.sun.position.set(o,0,l).addScaledVector(s,85),this.sk!==i&&(this.sk=i,Object.assign(a.camera,{left:-i,right:i,top:i*.8,bottom:-i*.8}),a.camera.updateProjectionMatrix())}tick(t){this.time.value+=t;for(let e of this.nets){let i=e.a;e.v+=(-e.a*70-e.v*5.5)*t,e.a+=e.v*t,(Math.abs(i)>5e-4||e.a)&&(e.u.hit.value.w=J(e.a,-.4,.85))}this.flags.forEach((e,i)=>{e.rotation.y=-.5+Math.sin(this.time.value*2+i)*.3})}render(){let t=this.r,e=this.fin.uniforms;if(t.info.reset(),this.skyM.position.copy(this.cam.position),e.n.value=this.cam.near,e.f.value=this.cam.far,t.setRenderTarget(this.rt),t.clear(),t.render(this.sc,this.cam),this.bloomOn){let i=this.rt.texture,n=this.rt.width,s=this.rt.height,a=this.down.uniforms;t.autoClear=!1,this.mips.forEach((l,c)=>{a.s.value=i,a.px.value.set(1/n,1/s),a.th.value=c?0:.95,this.pass(this.down,l),i=l.texture,n=l.width,s=l.height});let o=this.up.uniforms;for(let l=4;l>0;l--)o.s.value=this.mips[l].texture,o.px.value.set(1/this.mips[l].width,1/this.mips[l].height),o.k.value=.85,this.pass(this.up,this.mips[l-1]);t.autoClear=!0,e.b.value=this.mips[0].texture,e.bl.value=.16}else e.bl.value=0;e.s.value=this.rt.texture,e.dp.value=this.rt.depthTexture,this.pass(this.fin,null)}};var nh={"4-3-3":[["LB",.04,-.78],["CB",0,-.27],["CB",0,.27],["RB",.04,.78],["CM",.34,-.38],["DM",.24,0],["CM",.38,.38],["LW",.84,-.76],["ST",1,0],["RW",.84,.76]],"4-2-3-1":[["LB",.05,-.78],["CB",0,-.27],["CB",0,.27],["RB",.05,.78],["DM",.26,-.24],["DM",.28,.24],["LW",.72,-.74],["AM",.64,0],["RW",.72,.74],["ST",1,0]],"4-4-2":[["LB",.04,-.78],["CB",0,-.27],["CB",0,.27],["RB",.04,.78],["LM",.5,-.78],["CM",.34,-.24],["CM",.36,.24],["RM",.5,.78],["ST",.94,-.2],["ST",1,.2]],"3-5-2":[["CB",.02,-.48],["CB",0,0],["CB",.02,.48],["LM",.42,-.88],["CM",.36,-.32],["DM",.24,0],["CM",.4,.32],["RM",.42,.88],["ST",.94,-.2],["ST",1,.2]]},Gr=nh,x0=[["Harbour City","HBR",86,"4-3-3","#c8102e","#7d0a1d","#ffffff","NOVALINE","plain",["#f4f4f4","#dfe3ea","#c8102e"],0,3,.75,.7],["Northgate United","NGU",84,"4-2-3-1","#6cb4ee","#ffffff","#0d2340","ORBIT","stripes",["#12203a","#0b1526","#6cb4ee"],1,0,.8,.55],["Real Solana","SOL",87,"4-3-3","#f7f7f5","#e9e6dc","#c9a227","AUREA","plain",["#3b1c5a","#2a1342","#c9a227"],1,1,.6,.6],["Estrela do Sul","EDS",83,"4-2-3-1","#0f7a43","#0a5a31","#ffe14d","MARVIVA","sash",["#ffe14d","#f1cf22","#0f7a43"],2,3,.55,.7],["Union Eisenwald","UEW",84,"4-4-2","#16181d","#e5b800","#e5b800","KRAFTIG","hoops",["#e5b800","#cfa600","#16181d"],0,1,.4,.9],["Atletico Brisa","ATB",82,"4-4-2","#1746a2","#d61f3a","#ffffff","VENTO","stripes",["#f2f2f2","#dcdcdc","#1746a2"],0,2,.35,.8],["Kestrel Rovers","KES",80,"4-4-2","#f26b1d","#1c1c1c","#1c1c1c","TALON","half",["#1d2b2a","#142120","#f26b1d"],2,1,.35,.65],["Olympique Azur","OAZ",85,"4-3-3","#132a63","#1b3d94","#ff4d6d","LUMIERE","chev",["#ffd9e0","#ffc4cf","#132a63"],1,2,.65,.75],["Porto Vento","PVT",81,"3-5-2","#ffffff","#0b4aa8","#0b4aa8","ATLANTE","band",["#0b4aa8","#083a85","#ffffff"],2,2,.6,.5],["Dynamo Ravna","DYR",79,"3-5-2","#7a1230","#5c0d24","#f1e3c4","STAHLER","pin",["#f1e3c4","#e2d2ac","#7a1230"],0,0,.3,.85]],eh="Mateo Luan Elias Theo Idris Kwame Rafa Joao Nico Adem Jonas Kenji Malik Sander Owen Bruno Cole Davi Emil Finn Gael Hugo Ivo Jamal Karim Leo Milan Noah Otto Paulo Remy Sami Tariq Viktor Yusuf Zane".split(" "),sl="Marlowe Okoro Vance Sandoval Ferrante Lindqvist Adeyemo Castell Brandt Moura Halvorsen Diarra Pellegri Tanaka Whitlock Kovar Amsel Barros Quill Nakano Osei Rutter Salgado Trent Ulrich Vieyra Wexler Yildiz Zanetto Aldana Boateng-Rae Crane Drummel Esposti Falk Grieves Holm Ibarra Juric Kade Lozano Merino Norde Okafor-Lee Prado Quist Rourke Selke Tomic Umana Varga Wolfe Ximen Yarrow Zeller Abara Belmonte Corvo Dahl Eklund Fontaine Garrow Hale Isaksen Jarvis Keane-Roy Laurent Mbeki Novak Orsini Penrose Rask Sorel Thorne Ueda Vidal Winslow Aksoy Birch Cisse Delacroix Ewing Farris Gallo Hendry Imani Jovan Koller Lund Moreau Nyland Oduya Pike Roman Stroud Tavares Ulloa Voss Weir Yates Zorba Arden Blythe Caron Dossa Eriksen Flint Gomis Hart Iriarte Jensen Kessel Leclair Mendel Nash Ojeda Palmer Reyes Sable Tully Usman Valente Wilde Yoon Zidar".split(" "),il=[null,"short04","short04","short02","short01","short02","afro01"],nl=["#14100d","#0b0908","#2a1a10","#4a2f1a","#7d5630","#b98d4f","#1c1512"],ih=["#f2f2f2","#ff4a1c","#1be0c4","#ffe500","#16161a","#ff2e88","#2f7bff","#b6ff1a"],v0=[[1,1,1],[1,.95,.9],[.95,.85,.78],[1.35,1.28,1.2],[.95,.95,.95],[1.75,1.62,1.5],[1,1,1],[.85,.78,.7]],y0=[0,1,1,2,2,2,3,1],Sn={GK:[-24,-60,-14,-40,-40,0],CB:[-8,-30,-8,-16,5,5],LB:[4,-20,-2,-2,0,-2],DM:[-6,-14,2,-2,2,3],CM:[-2,-6,3,2,-8,-1],AM:[1,1,4,5,-30,-8],LM:[4,-4,0,3,-14,-5],LW:[7,1,0,5,-36,-10],ST:[4,6,-7,2,-42,2]};Sn.RB=Sn.LB;Sn.RM=Sn.LM;Sn.RW=Sn.LW;var _0=0,q0=sl.slice(),ee=x0.map((r,t)=>{let e=Oi(1e3+t*77),[i,n,s,a,o,l,c,h,f,u,d,g,x,m]=r,p={c1:o==="#ffffff"||o==="#f7f7f5"?c:o,c2:l===o?c:o==="#f7f7f5"?"#f7f7f5":c,c3:"#ffffff",abbr:n,shape:d,mark:g},y={name:i,abbr:n,ovr:s,form:a,crest:p,sponsor:h,poss:x,press:m,stadium:["Harbour Lights Arena","Northgate Park","Estadio Solana","Arena do Sul","Eisenwald Stadion","Campo Brisa","The Perch","Stade Azur","Estadio do Vento","Ravna Dome"][t]},v=S=>{let w=parseInt(S.slice(1),16);return(w>>16)*.3+(w>>8&255)*.59+(w&255)*.11<140};n==="SOL"&&(p.c1="#3b1c5a",p.c2="#c9a227"),y.home={a:o,b:l,trim:c,shorts:f==="stripes"||f==="half"?c==="#ffffff"?o:c:v(o)?t%2?o:c:o,socks:o,num:v(o)&&c==="#1c1c1c"?"#ffffff":c,pat:f,team:y,sleeve:f==="half"?l:o},y.away={a:u[0],b:u[1],trim:u[2],shorts:u[0],socks:u[0],num:v(u[0])&&v(u[2])?"#ffffff":u[2],pat:"fade",team:y,sleeve:u[0]},y.gk={a:["#d7f205","#ff7a00","#12c8a0","#c43cff"][t%4],b:"#111",trim:"#111111",shorts:["#d7f205","#ff7a00","#12c8a0","#c43cff"][t%4],socks:"#111111",num:"#111111",pat:"fade",team:y},y.gk.b=y.gk.a;let _=["GK",...nh[a].map(S=>S[0]),"GK","CB","CM","LW","ST"],R=[1,3,4,5,2,8,6,10,11,9,7,13,15,16,17,19];return y.players=_.map((S,w)=>{let A=e.i(8),b=w>5&&w<11&&e()<.35?4:0,M=s+(w>10?-5:0)+b+e.i(5)-2,I=Sn[S],k=I.map(B=>Math.max(20,Math.min(97,Math.round(M+B+e.i(7)-3)))),[L,P,G,H,q,F]=k;return{name:sl[_0++*1%sl.length],first:eh[e.i(eh.length)],num:R[w],role:S,ovr:M,pac:L,sho:P,pas:G,dri:H,def:q,phy:F,gk:S==="GK"?M:0,acc:Math.min(97,L+e.i(7)-3),sta:70+e.i(26),foot:e()<.24?-1:1,skill:Math.max(1,Math.round((H-50)/10)),h:S==="GK"?1.86+e()*.1:S==="CB"?1.83+e()*.1:1.72+e()*.17,look:{tint:v0[A],skin:y0[A],head:A,hairStyle:A===6?il[1+e.i(5)]:il[e.i(il.length-([3,4,5].includes(A)?0:1))],hair:[3,4,5].includes(A)?nl[e.i(2)]:nl[e.i(nl.length)],eye:A<2&&e()<.6?1:0,boots:ih[e.i(ih.length)],girth:.97+e()*.07}}}),y}),sh={a:"#1a1a1a",b:"#1a1a1a",trim:"#e8ff3a",shorts:"#1a1a1a",socks:"#1a1a1a",num:"#ffffff",pat:"plain"};function rl(r,t){let e=s=>{let a=parseInt(s.slice(1),16);return[a>>16,a>>8&255,a&255]},i=e(r.a),n=e(t.a);return Math.hypot(i[0]-n[0],i[1]-n[1],i[2]-n[2])<150}var wn=V,cs=30,M0=cs*14,hs={TV:{h:22.5,b:42,fov:20.5,fz:.8,max:41},Wide:{h:31,b:47,fov:27,fz:.5,max:33},Close:{h:17,b:29,fov:25,fz:.82,max:44}},Wr=class{constructor(t,e){this.g=t,this.c=e,this.cam=t.cam,this.p=new wn(0,20,60),this.l=new wn,this.f=26,this.mode="broadcast",this.kind="TV",this.shake=0,this.rec=[],this.ri=0,this.rt=0,this.bp=new wn,this.t=0,this.tmp=new wn}setMatch(t,e){this.m=t;let i=t.all.map(s=>({name:s.d.name,num:s.d.num,kit:s.gk?2+s.team:s.team,gk:s.gk,look:s.d.look})),n=(s,a,o)=>({name:"",num:"",kit:4,look:{tint:[1,1,1],skin:s,head:a,hair:o,hairStyle:"short04",eye:0,boots:"#1a1a1a"}});i.push(n(1,1,"#2a1a10"),n(2,3,"#14100d")),this.kits=e,this.list=i,this.c.setPlayers(i,e),this.an=i.map((s,a)=>new Hr(a*.377%1+.05)),this.s=i.map((s,a)=>({x:0,y:0,z:0,face:0,vx:0,vz:0,scale:1,girth:1})),t.all.forEach((s,a)=>{s.vi=a}),this.ref={x:6,z:6,vx:0,vz:0,face:0},this.lin={x:0,z:-34-.8,vx:0,vz:0,face:0},this.rec.length=0,this.snapPrev()}refresh(t){let e=t.vi;this.list[e]={...this.list[e],name:t.d.name,num:t.d.num,look:t.d.look},this.c.setPlayers(this.list,this.kits)}snapPrev(){let t=this.m;for(let e of t.all)e.px=e.x,e.pz=e.z,e.py=e.y,e.pf=e.face;this.pb=[t.b.x,t.b.y,t.b.z]}sync(t,e){let i=this.m,n=i.owner&&i.owner.hold?i.owner.vi:i.state==="set"&&i.sp?.hand&&!i.sp.live?i.sp.p.vi:-1,s=null;i.all.forEach((x,m)=>{let p=this.s[m],y=Math.hypot(x.x-x.px,x.z-x.pz)>1.5;p.x=y?x.x:Pt(x.px,x.x,t),p.z=y?x.z:Pt(x.pz,x.z,t),p.y=y?x.y:Pt(x.py,x.y,t),p.face=y?x.face:x.pf+Me(x.face-x.pf)*t,p.vx=x.vx,p.vz=x.vz,p.stance=x.stance?1:0,p.jockey=x.jockey,p.shield=x.shield,p.tired=1-x.stam,p.hold=x.hold,p.action=x.act,p.scale=x.d.h/1.8,p.girth=x.d.look.girth||1;let v=i.state==="pose",_=v?this.cam.position:i.b;p.lookX=_.x,p.lookY=v?1.6:_.y,p.lookZ=_.z,this.list[m].hidden=x.off,e>0&&this.an[m].update(p,e),this.an[m].write(this.c.boneData,m,p),m===n&&(s=this.hand(m))}),e>0&&this.officials(e);let a=i.b,o=this.pb,l=Math.hypot(a.x-o[0],a.z-o[2])>3,c=this.g.ball,h=c.position.x,f=c.position.z,u=l?a.x:Pt(o[0],a.x,t),d=l?a.y:Pt(o[1],a.y,t),g=l?a.z:Pt(o[2],a.z,t);s&&(u=s.x,d=Math.max(.11,s.y),g=s.z),c.position.set(u,d,g),l||this.g.spinBall(u-h,g-f,(a.sy||0)*e*.2),this.bp.copy(c.position),this.blobs(),e>0&&this.record(e)}hand(t){let e=this.an[t];if(!e.bonePos)return null;let i=e.bonePos("handL",new wn),n=e.bonePos("handR",new wn);return i&&n?i.add(n).multiplyScalar(.5):null}officials(t){let e=this.m,i=e.b,n=this.ref,s=(l,c,h,f,u,d)=>{let g=c-l.x,x=h-l.z,m=Math.hypot(g,x),p=m<1?0:Math.min(f,m*.8),y=1-Math.exp(-t*3);l.vx+=(g/(m||1)*p-l.vx)*y,l.vz+=(x/(m||1)*p-l.vz)*y,l.x+=l.vx*t,l.z+=l.vz*t;let v=Math.hypot(l.vx,l.vz)>2.5&&!d?Math.atan2(l.vx,l.vz):Math.atan2(i.x-l.x,i.z-l.z);l.face=Me(l.face+J(Me(v-l.face),-5*t,5*t)),l.act&&(l.act.t+=t,l.act.t>l.act.dur&&(l.act=null));let _=this.s[u];Object.assign(_,{x:l.x,y:0,z:l.z,vx:l.vx,vz:l.vz,face:l.face,action:l.act,lookX:i.x,lookY:i.y,lookZ:i.z}),this.an[u].update(_,t),this.an[u].write(this.c.boneData,u,_)},a=e.dir[e.poss]||1;s(n,J(i.x-a*9,-40,40),J(i.z*.7+(i.z>0?-7:7),-24,24),6.3,22);let o=e.offLine(e.dir[0]>0?0:1);s(this.lin,J(o,0,52.5),-34-.9,7,23,1)}blobs(){let t=[],e=this.c.boneData,i=this.c.nb*12;for(let n=0;n<this.list.length;n++)this.list[n].hidden||t.push({x:e[n*i+3],z:e[n*i+11],y:Math.max(0,e[n*i+7]-1),r:.42});t.push({x:this.bp.x,z:this.bp.z,y:this.bp.y,r:.13}),this.g.setBlobs(t)}record(t){if(this.rt+=t,this.rt<1/cs)return;this.rt=Math.min(this.rt-1/cs,1/cs);let e=this.rec.length>=M0?this.rec.shift():{d:new Float32Array(this.c.boneData.length),q:new Oe,p:new wn};e.d.set(this.c.boneData),e.q.copy(this.g.ball.quaternion),e.p.copy(this.g.ball.position),e.n=[this.g.nets[0].u.hit.value.clone(),this.g.nets[1].u.hit.value.clone()],e.t=this.m.t,this.rec.push(e)}startReplay(t,e,i){let n=this.rec.findIndex(a=>a.t>=t);if(n<0)return!1;let s=this.rec.findIndex(a=>a.t>=e);return s<0&&(s=this.rec.length-1),s-n<20?!1:(this.rp={a:n,b:s,f:n,k:0,sg:i,keep:new Float32Array(this.c.boneData),kp:this.bp.clone(),kq:this.g.ball.quaternion.clone(),shot:s-Math.round(cs*2)},this.mode="replay",!0)}stepReplay(t){let e=this.rp,i=Ee(e.shot-22,e.shot-6,e.f)*(1-Ee(e.shot+26,e.shot+40,e.f)),n=Pt(e.k?.9:1.1,e.k?.4:.5,i);if(e.f+=t*cs*n,e.f>=e.b){if(e.k++,e.f=Math.max(e.a,e.shot-16),this.g.fin.uniforms.wipe.value=0,e.k>1)return this.endReplay();this.cutTo=1}let s=Math.floor(e.f),a=this.rec[s],o=this.rec[Math.min(s+1,this.rec.length-1)],l=e.f-s,c=this.c.boneData;for(let f=0;f<c.length;f++)c[f]=a.d[f]+(o.d[f]-a.d[f])*l;let h=this.c.nb*12;for(let f=0;f<this.list.length;f++)if(Math.hypot(a.d[f*h+3]-o.d[f*h+3],a.d[f*h+11]-o.d[f*h+11])>1.2)for(let u=0;u<h;u++)c[f*h+u]=a.d[f*h+u];return this.g.ball.position.lerpVectors(a.p,o.p,l),this.g.ball.quaternion.slerpQuaternions(a.q,o.q,l),this.bp.copy(this.g.ball.position),a.n.forEach((f,u)=>this.g.nets[u].u.hit.value.copy(f)),this.blobs(),!0}endReplay(){let t=this.rp;return this.c.boneData.set(t.keep),this.g.ball.position.copy(t.kp),this.g.ball.quaternion.copy(t.kq),this.rp=null,this.mode="broadcast",this.cutTo=1,!1}place(t,e,i,n,s,a,o,l,c,h=0){let f=this.cutTo?1:1-Math.exp(-l*c);this.p.x+=(t-this.p.x)*f,this.p.y+=(e-this.p.y)*f,this.p.z+=(i-this.p.z)*f,this.l.x+=(n-this.l.x)*f,this.l.y+=(s-this.l.y)*f,this.l.z+=(a-this.l.z)*f,this.f+=(o-this.f)*f,this.cutTo=0;let u=this.cam,d=this.shake;this.t+=c,u.position.copy(this.p),d>.001&&(u.position.x+=Math.sin(this.t*47)*d,u.position.y+=Math.sin(this.t*61)*d,this.shake*=Math.exp(-c*6)),u.lookAt(this.l);let g=u.aspect,x=g<1.5?2*Math.atan(Math.tan(this.f*Math.PI/360)*1.5/Math.max(g,.8)*.92)*180/Math.PI:this.f;Math.abs(u.fov-x)>.001&&(u.fov=x,u.updateProjectionMatrix());let m=this.g.fin.uniforms;m.dof.value=this.g.q>0?h:0,m.foc.value=this.p.distanceTo(this.l)}camera(t){let e=this.m,i=this.bp,n=this.mode,s=34;if(this.nearClip=.3,n==="replay"){let a=this.rp,o=a.sg,l=this.rec[Math.min(a.b,this.rec.length-1)].p,c=this.rec[J(a.shot,a.a,a.b)].p,h=Math.sign(c.z||1);a.k?this.place(o*(52.5+7.5),3.6,-h*4.6,Pt(i.x,c.x,.3),.95+i.y*.35,Pt(i.z,c.z,.2),33,6,t,.6):this.place(o*(52.5-9)-o*(52.5*o-c.x)*.25,2.2,J(c.z,-20,20)+h*10.5+2,Pt(i.x,o*52.5,.25),Pt(i.y,1,.4),i.z*.9,27,5,t,.75),s=22}else if(n==="celebrate"){let a=this.s[e.cele.p.vi],o=e.st,l=Math.PI/2*e.dir[e.goalTeam]*-1+o*.16,c=Pt(8.5,4.6,Ee(.3,3.5,o));o<1.1?this.place(a.x*.5+i.x*.5,13,J(a.z+26,0,50),Pt(a.x,i.x,.5),1,a.z*.7,22,3,t):this.place(a.x+Math.sin(l)*-c*.35+a.vx*.35,1.55,a.z+c,a.x+a.vx*.12,1.25,a.z,29,4.5,t,1),s=16}else if(n==="intro"){let a=this.it=(this.it||0)+t;if(a<4.2){let o=-2.3+a*.16;this.place(Math.cos(o)*66,34-a*2.2,Math.sin(o)*56+2,0,3,0,48,40,t)}else{let o=e.sides[0].pl[10],l=this.s[o.vi];this.place(l.x+3.6-(a-4.2)*.5,1.5,l.z+3.6,l.x,1.35,l.z,30,40,t,1),s=14}}else if(n==="menu"){this.t2=(this.t2||0)+t;let a=this.mo||{x:0,z:0,d:5.2,h:1.25,a:.1,off:0},o=a.a+Math.sin(this.t2*.22)*.16;this.place(a.x+Math.sin(o)*a.d,a.h+.15,a.z+Math.cos(o)*a.d,a.x+(a.off||0),a.h-.12,a.z,a.f||31,3.5,t,1),s=12}else{let a=hs[this.kind]||hs.TV,o=e.sp,l=e.state==="set"&&o;this.close=0;let c=l&&!o.taken||l&&o.t<9&&o.live?o.kind:null,h=e.humans.length===1&&l&&o.team===e.humans[0].team;if(c==="pen"&&!o.live||c==="pen"&&e.flight?.shot){let f=e.dir[o.team];this.place(f*(52.5-22.5),3.1,1.6,f*52.5,1.1,0,30,5,t),s=22,this.close=1}else if(c==="free"&&o.direct&&h){let f=e.dir[o.team],u=Math.atan2(f*52.5-o.x,-o.z);this.place(o.x-Math.sin(u)*9,3.3,o.z-Math.cos(u)*9,f*52.5,1.2,0,33,5,t),s=26,this.close=1}else{let f=e.b,u=e.owner,d=u?u.vx:f.vx,g=u?u.vz:f.vz,x=e.poss,m=J(d*.55,-6,6)+e.dir[x]*2.2,p=J(i.x+m,-a.max,a.max),y=J(i.z*a.fz+J(g*.2,-2,2),-18,20);(this.sx===void 0||this.cutTo)&&(this.sx=p,this.sz=y,this.sv=0);let v=2.1,_=v*v*(p-this.sx)-2*v*(this.sv||0);this.sv=(this.sv||0)+_*t,this.sx+=this.sv*t,this.sz+=(y-this.sz)*(1-Math.exp(-1.9*t));let R=Math.max(0,i.y-5);this.place(this.sx*.965,a.h+R*.3,this.sz*.75+a.b,this.sx,.6+R*.25,this.sz-1,a.fov+R*.2,12,t),this.nearClip=18,s=38}}this.cam.near!==this.nearClip&&(this.cam.near=this.nearClip,this.cam.updateProjectionMatrix()),e.yaw=this.close&&n==="broadcast"?Math.atan2(this.l.x-this.p.x,-(this.l.z-this.p.z)):0,this.g.aimSun(n==="celebrate"?this.p.x:Pt(this.l.x,i.x,.3),n==="broadcast"?this.l.z-2:(this.l.z+i.z)/2,s),this.c.draw(this.cam,this.g.q?1:1.6)}screenPos(t,e,i,n){let s=this.tmp.set(t,e,i).project(this.cam);return n.x=s.x*.5+.5,n.y=-s.y*.5+.5,n.v=s.z<1&&Math.abs(s.x)<1.1,n}},al=(r,t,e)=>[r.home,e?t.away:t.home,r.gk,{...t.gk,a:r.gk.a===t.gk.a?"#ff4fa3":t.gk.a,b:r.gk.a===t.gk.a?"#ff4fa3":t.gk.a,shorts:r.gk.a===t.gk.a?"#ff4fa3":t.gk.shorts},sh];var us=1/60,re=r=>r/100,b0={0:{react:.5,err:1.9,press:.5,pace:.92,gk:-.22,tk:.45},1:{react:.36,err:1.35,press:.72,pace:.96,gk:-.12,tk:.7},2:{react:.22,err:1.05,press:.95,pace:.99,gk:-.03,tk:.95},3:{react:.13,err:.85,press:1.1,pace:1.01,gk:.03,tk:1.1}},ol=class{constructor(t,e,i){this.d=t,this.team=e,this.i=i,this.gk=i===0,this.x=0,this.z=0,this.y=0,this.vx=0,this.vz=0,this.face=0,this.stam=1,this.act=null,this.lock=0,this.jockey=0,this.shield=0,this.hold=0,this.stance=0,this.tx=0,this.tz=0,this.want=0,this.think=Math.random()*.2,this.run=null,this.mark=null,this.yellow=0,this.off=!1,this.touchT=0,this.cool=0,this.lookx=0,this.goals=0,this.pas=0,this.rating=6,this.base()}base(){let t=this.d;this.top=6.55+re(t.pac)*2.75,this.jog=4.9+re(t.pac)*.8,this.acc=5.2+re(t.acc)*5.2,this.turn=9+re(t.dri)*7}get side(){return this.d.foot}busy(){return this.act&&this.act.t<this.act.lock}},Os=class{constructor(t){this.o=t,this.r=Oi(t.seed||Math.random()*1e9|0),this.b=new Mn,this.D=b0[t.diff??1],this.half=t.half||240,this.t=0,this.clock=0,this.period=1,this.added=0,this.dir=[1,-1],this.score=[0,0],this.ev=[],this.log=[],this.stats=[0,1].map(()=>({shots:0,on:0,xg:0,poss:0,pass:0,ok:0,tackles:0,corners:0,fouls:0,yellow:0,red:0,saves:0,offs:0})),this.owner=null,this.last=null,this.lastTeam=0,this.poss=0,this.kick=null,this.recv=null,this.flight=null,this.state="pre",this.st=0,this.subs=[5,5],this.sides=t.teams.map((e,i)=>{let n={t:e,k:i,form:t.forms?.[i]||e.form,mental:0,line:0,press:0,bench:e.players.slice(11),pl:[]};return n.pl=e.players.slice(0,11).map((s,a)=>new ol(s,i,a)),n}),this.all=[...this.sides[0].pl,...this.sides[1].pl],this.humans=(t.humans||[]).map(e=>({team:e.team,pad:e.pad,assist:e.assist,ctrl:null,buf:null,charge:null,swT:0,pressT:0})),this.kickTeam=this.r()<.5?0:1,this.firstKick=this.kickTeam,this.kickoff(this.kickTeam)}emit(t,e){let i=Object.assign({type:t,t:this.t,min:this.minute()},e);return this.ev.push(i),["goal","yellow","red","shot","sub","half","full"].includes(t)&&this.log.push(i),i}minute(){return this.clock/this.half*45+(this.period===2?45:0)}isHuman(t){return this.humans.some(e=>e.team===t)}humanOf(t){return this.humans.find(e=>e.ctrl===t)}opp(t){return this.sides[1-t].pl}mates(t){return this.sides[t].pl}step(){let t=us;this.t+=t,this.st+=t;let e=this.state;e==="play"?(this.clock+=t,this.stats[this.lastTeam].poss+=t,this.checkTime()):e==="dead"?this.st>this.deadFor&&this.arrange():e==="set"?this.setPiece(t):e==="goal"&&this.st>this.goalFor&&this.kickoff(1-this.goalTeam),this.humansStep(t),this.ai(t);for(let i of this.all)i.off||this.move(i,t);this.collide(),this.actions(t),this.ball(t),this.so?this.stepShoot(t):this.state==="play"&&this.rules()}checkTime(){if(!this.so&&(this.clock>this.half&&!this.added&&(this.added=this.half/45*(1+this.r.i(3)),this.emit("added",{n:Math.round(this.added/this.half*45)})),this.added&&this.clock>this.half+this.added)){let t=this.b,e=this.poss;if(t.x*this.dir[e]>18&&this.clock<this.half+this.added+8||this.flight?.shot)return;this.owner=null,this.period===1?(this.state="half",this.st=0,this.emit("half")):(this.state="full",this.st=0,this.emit("full"))}}startShootout(){this.so={s:[0,0],n:[0,0],k:this.r()<.5?0:1,sd:this.r()<.5?1:-1},this.so.first=this.so.k,this.nextPen()}nextPen(){let t=this.so,e=t.k;t.done=0,t.live=0,this.dir=e?[-t.sd,t.sd]:[t.sd,-t.sd],this.b.net=0,this.next={kind:"pen",team:e,x:0,z:0},this.arrange();let i=this.sides[e].pl.filter(a=>!a.off&&!a.gk).sort((a,o)=>o.d.sho-a.d.sho),n=i[t.n[e]%i.length],s=this.sp.p;n!==s&&(n.x=s.x,n.z=.8*n.side,n.face=s.face,this.sp.p=n);for(let a of this.all)a!==n&&!a.off&&!(a.gk&&a.team!==e)&&(a.x=(a.team?4:-4)-a.i*.8*(a.team?-1:1),a.z=-2+a.i*.3);this.all.forEach(a=>{a.tx=a.x,a.tz=a.z}),this.ctrlSet(e,n)}stepShoot(t){let e=this.so,i=this.b,n=this.dir[e.k];if(e.done){if(e.w+=t,e.w>2.2){let[l,c]=e.s,[h,f]=e.n,u=g=>Math.max(0,5-e.n[g]);if(h<=5&&f<=5?l>c+u(1)||c>l+u(0):h===f&&l!==c){this.state="full",this.st=0,this.emit("full");return}e.k=1-e.k,this.nextPen()}return}if(this.sp.live&&(e.live+=t),!this.sp.live)return;let s=i.net,a=Math.abs(i.x)>52.5+.3&&!i.net,o=this.owner&&this.owner.hold;(s||a||o||e.live>2.6||e.live>.7&&i.vx*n<0)&&(e.done=1,e.w=0,e.n[e.k]++,s&&e.s[e.k]++,this.emit("pen",{ok:!!s,team:e.k}))}secondHalf(){this.period=2,this.clock=0,this.added=0,this.dir=[-1,1];for(let t of this.all)t.stam=Math.min(1,t.stam+.25);this.autoSubs(),this.kickoff(1-this.firstKick)}move(t,e){t.cool-=e,t.lock-=e;let i=t.act,n=t.tx,s=t.tz,a=t.want,o=this.isHuman(t.team)?1:this.D.pace,l=1-.13*Ee(.45,0,t.stam);if(i&&(i.type==="slide"||i.type==="fall"||i.type==="dive"||i.type==="getup")){let _=i.type==="slide"?i.t<.5?1.8:5.5:i.type==="dive"?i.t<i.reach?.2:5:4.5,R=Math.exp(-_*e);t.vx*=R,t.vz*=R,t.x+=t.vx*e,t.z+=t.vz*e,i.type==="dive"?this.diveY(t,i,e):t.y=0,this.bound(t);return}if(i&&i.jump){let _=i.t-(i.contact-i.jump.up);t.y=_>0&&_<i.jump.up*2?Math.max(0,i.jump.v*_-9.81*_*_/2):0}else t.y=0;let c=this.owner===t,h=0,f=0;if(t.dirx!==void 0)h=t.dirx*a,f=t.dirz*a;else{let _=n-t.x,R=s-t.z,S=Math.hypot(_,R);if(S>.12){let w=Math.min(a,S*3.2);h=_/S*w,f=R/S*w}}let u=t.top*o*l;c&&(u*=.89+.07*re(t.d.dri)),t.jockey&&(u=Math.min(u,5.2));let d=Math.min(Math.hypot(h,f),u);i&&i.t<i.lock&&(d*=i.slow??.35),this.stride(t,d,d>.05?Math.atan2(h,f):null,c,e),t.x+=t.vx*e,t.z+=t.vz*e;let g=Math.hypot(t.vx,t.vz);this.bound(t);let x=t.face,m=this.b.x-t.x,p=this.b.z-t.z;if(t.aimFace!==void 0&&t.aimFace!==null)x=t.aimFace;else if(t.jockey||t.gk&&!c&&g<5)x=Math.atan2(m,p);else if(g>.9){x=Math.atan2(t.vx,t.vz);let _=Me(Math.atan2(m,p)-x);!c&&g<3.4&&!t.dirx&&(x+=_)}else c||(x=Math.atan2(m,p));let y=(g>5?9:12)*e;t.face=Me(t.face+J(Me(x-t.face),-y,y));let v=g/t.top;if(this.state==="play"){let _=(this.half?240/this.half:1)*e;v>.8?t.stam-=.0125*_*(1.55-re(t.d.sta)*.75):v<.45&&(t.stam+=.0028*_),t.stam-=.001*_,t.stam=J(t.stam,0,1)}}stride(t,e,i,n,s){let a=Math.hypot(t.vx,t.vz),o=re(t.d.dri)*.5+re(t.d.acc)*.5,l=.85+.15*t.stam,c=(6.2+4.6*re(t.d.acc))*l*Math.max(.1,1-Math.pow(a/(t.top*1.04),1.7)),h=10.5+5*o;if(i===null){let x=Math.max(0,a-h*s);a>0&&(t.vx*=x/a,t.vz*=x/a),t.plant=0;return}if(a<1.1){let x=Math.min(Math.max(a,.5)+c*s,Math.max(e,.3));t.vx=Pt(t.vx,Math.sin(i)*x,.4),t.vz=Pt(t.vz,Math.cos(i)*x,.4),t.plant=0;return}let f=Math.atan2(t.vx,t.vz),u=Me(i-f),d=Math.abs(u),g=e;if(d>1.75&&a>2.4)t.plant=1,a=Math.max(1,a-(h+5)*s),f+=J(u,-2.2*s,2.2*s);else{let x=(n?12:13.5)+7*o,m=Math.min(11,x/Math.max(a,1));f+=J(u,-m*s,m*s),g=e*(1-.42*Ee(.25,1.75,d)),t.plant=0,a=g>a?Math.min(g,a+c*s):Math.max(g,a-h*s)}t.vx=Math.sin(f)*a,t.vz=Math.cos(f)*a}bound(t){t.x=J(t.x,-52.5-4,52.5+4),t.z=J(t.z,-38,38),Math.abs(t.x)>52.5&&Math.abs(t.z)<3.66+.3&&Math.abs(t.x)<52.5+2.3&&!t.gk&&(t.x=Math.sign(t.x)*Math.min(Math.abs(t.x),52.5+1.5))}diveY(t,e,i){let n=J(e.h-.95,-.72,1.05);if(e.t<e.reach)t.y=n*Math.sin(Math.min(1,e.t/e.reach)*Math.PI/2);else{let s=e.t-e.reach;t.y=Math.max(-.8,t.y-(1+9*s)*i*1.2),e.t>e.dur-.8&&(t.y=Pt(-.8,0,Ee(e.dur-.75,e.dur-.1,e.t)))}}collide(){let t=this.all,e=t.length;for(let i=0;i<e;i++){let n=t[i];if(!n.off)for(let s=i+1;s<e;s++){let a=t[s];if(a.off)continue;let o=a.x-n.x,l=a.z-n.z;if(Math.abs(o)>.75||Math.abs(l)>.75)continue;let c=Math.hypot(o,l),h=n.team===a.team?.7:.58;if(c<h&&c>.001&&!(n.act?.type==="slide"||a.act?.type==="slide")){let f=50+n.d.phy+(this.owner===n?20:0),u=50+a.d.phy+(this.owner===a?20:0),d=(h-c)*.5,g=u/(f+u),x=1-g,m=o/c,p=l/c;n.x-=m*d*g*1.2,n.z-=p*d*g*1.2,a.x+=m*d*x*1.2,a.z+=p*d*x*1.2;let y=(a.vx-n.vx)*m+(a.vz-n.vz)*p;y<0&&(n.vx+=y*m*g*.5,n.vz+=y*p*g*.5,a.vx-=y*m*x*.5,a.vz-=y*p*x*.5)}}}}own(t){if(this.owner===t)return;let e=this.owner;this.owner=t,this.flight=null;let i=t.team;if(this.recv&&this.recv!==t&&(this.recv=null),this.kick){let n=this.kick;n.pass&&n.p!==t&&n.p.team===i&&(this.stats[i].ok++,n.p.pas++,this.assist={p:n.p,to:t,t:this.t}),this.kick=null}if(this.last&&this.last.team!==i){this.turnover=this.t;for(let n of this.all)n.think=Math.min(n.think,this.r()*.15)}this.poss=this.lastTeam=i,this.last=t,t.gotAt=this.t,t.touchT=0,t.fresh=1,t.run=null,t.spun=0;for(let n of this.humans)n.team===i&&!(t.gk&&this.state!=="play"&&!1)&&n.ctrl!==t&&!this.humans.some(s=>s!==n&&s.ctrl===t)&&(n.ctrl=t,n.swT=this.t)}drop(){this.owner=null}footSpot(t,e=.42){return[t.x+Math.sin(t.face)*e,t.z+Math.cos(t.face)*e]}ball(t){let e=this.b,i=this.owner;if(this.state==="set"&&this.sp&&!this.sp.live){if(this.sp.hand){let n=this.sp.p;e.set(n.x+Math.sin(n.face)*.12,2.15,n.z+Math.cos(n.face)*.12)}return}if(i&&i.hold>0){e.set(i.x+Math.sin(i.face)*.34,1.12,i.z+Math.cos(i.face)*.34),e.y+=i.y;return}i&&this.dribble(i,t),e.step(t),e.hit&&(this.emit("ballhit",{what:e.hit[0],v:e.hit[1],x:e.x,y:e.y,z:e.z}),e.hit[0]==="post"&&(this.emit("post",{}),this.flight&&(this.flight.post=1))),!(this.state!=="play"||e.net)&&(i||this.loose(t))}dribble(t,e){let i=this.b,n=Math.hypot(t.vx,t.vz),s=Math.hypot(i.x-t.x,i.z-t.z);if(s>3||i.y>1.5){this.owner=null;return}if(t.act&&rh[t.act.type]&&!t.act.fired){let[p,y]=this.footSpot(t,.45);this.tow(t,p,y,20,e);return}let a=t.dirx!==void 0?t.want>.3:Math.hypot(t.tx-t.x,t.tz-t.z)>.3,o=t.dirx!==void 0?Math.atan2(t.dirx,t.dirz):Math.atan2(t.tx-t.x,t.tz-t.z);(t.ballA===void 0||t.fresh)&&(t.ballA=s>.15?Math.atan2(i.x-t.x,i.z-t.z):t.face,t.fresh=0,t.ph=1);let l=a&&!t.shield?o:t.face,c=re(t.d.dri),h=Ee(5.6,7.4,n),f=this.nearOpp(t,2.4);t.ballA=Me(t.ballA+J(Me(l-t.ballA),-(7+8*c)*e,(7+8*c)*e));let u=Pt(.3,.46,h)*(f&&h<.5?.8:1);if(t.ph=(t.ph??1)+e/u,t.touchT=(1-Math.min(t.ph,1))*u,t.ph>=1){if(t.ph=0,n>1){t.foot=-(t.foot||1);let p=(1.15-c)*(f?.7:1);t.push=Pt(.24,.85,h)+this.r()*p*Pt(.22,.85,h),this.emit("touch",{p:t,v:n+1+h*2})}else t.push=0;if(t.knock){t.knock=0;let p=t.ballA,y=n+5.2;this.owner=null,t.cool=.3,i.vx=Math.sin(p)*y,i.vz=Math.cos(p)*y,this.last=t;return}}let d=(t.shield?.52:.44)+(n>1?(t.push||0)*Math.sin(Math.PI*Math.pow(t.ph,.72)):0),g=(n>1?.1:.02)*(t.foot||1),x=Math.sin(t.ballA),m=Math.cos(t.ballA);this.tow(t,t.x+x*d+m*g,t.z+m*d-x*g,Pt(13,21,Ee(0,.22,this.t-(t.gotAt||0))),e)}tow(t,e,i,n,s){let a=this.b,o=n*n*(e-a.x)+2*n*(t.vx-a.vx),l=n*n*(i-a.z)+2*n*(t.vz-a.vz),c=Math.hypot(o,l),h=210;c>h&&(o*=h/c,l*=h/c),a.vx+=o*s,a.vz+=l*s,a.sx=a.sy=a.sz=0,a.y>.11+.02&&a.vy>0&&(a.vy=0)}loose(t){if(this.so)return;let e=this.b,i=null,n=9,s=Math.hypot(e.vx,e.vz),a=this.flight;for(let y of this.all){if(y.off||y.cool>0||y.act&&(y.act.type==="fall"||y.act.type==="getup"||y.act.type==="slide"||y.act.type==="dive"||y.act.t<y.act.lock))continue;let v=Math.hypot(e.x-y.x,e.z-y.z);if(y.gk){if(this.keeperTake(y,v,s))return;if(a?.shot&&a.team!==y.team)continue}if(a&&a.p===y&&this.t-a.t<.35||a?.shot&&a.team===y.team&&s>9)continue;let _=this.humanOf(y),R=(y===this.recv?.95:.74)+(_?.1:0);if(e.y>1.75||v>R)continue;if(a&&a.team!==y.team&&s>11){let w=.3+.42*re(y.d.def)-(s-11)*.022-(a.shot?.12:0)-(_||this.isHuman(y.team)?0:[.22,.12,.03,0][this.o.diff??1]);if(y.tryB===a.id)continue;if(y.tryB=a.id,this.r()>w){if(this.r()<.4&&this.deflect(y),this.owner||this.flight!==a)return;continue}if(a.shot||s>21){this.deflect(y);return}}v<n&&(n=v,i=y)}if(!i)return;let o=i,l=this.humanOf(o);if(this.checkOffside(o))return;let c=l?l.buf:null;if(c&&this.t-c.t<.9&&this.firstTime(o,c)){l.buf=null;return}if(!l&&this.aiFirstTime(o))return;let h=re(o.d.dri)*.6+re(o.d.pas)*.4,f=J((s-9)/20,0,1)+(e.y>.6?.16:0),u=f*(1.25-h)*.62,d=this.nearOpp(o,1.6)?.06:0,g=this.r()<u*.7+d,x=g?.3+this.r()*.18:.06;this.own(o);let m=o.dirx!==void 0&&o.want>1?o.dirx*2.2:o.vx*.5,p=o.dirz!==void 0&&o.want>1?o.dirz*2.2:o.vz*.5;if(o.fresh=1,g){let y=Math.atan2(e.vx,e.vz)+this.r.g()*.5,v=J(s*x,2.5,6.5);e.vx=Math.sin(y)*v,e.vz=Math.cos(y)*v,this.owner=null,o.cool=.22}else e.vx=e.vx*.35+m*.3,e.vz=e.vz*.35+p*.3;e.vy=e.y>.5?-.5:0,e.sx=e.sy=e.sz=0,o.touchT=.06,this.emit("trap",{p:o,v:s,heavy:g}),!o.act&&s>5&&this.setAct(o,{type:"touch",dur:.34,contact:.06,lock:.04,slow:.8,side:this.footFor(o,e),fired:1})}deflect(t){let e=this.b,i=e.speed(),n=Math.atan2(e.vx,e.vz)+this.r.g()*.9+(this.r()<.3?Math.PI:0),s=i*(.25+this.r()*.3);e.vx=Math.sin(n)*s,e.vz=Math.cos(n)*s,e.vy=this.r()*3.5,e.sx=e.sy=e.sz=0,this.last=t,this.lastTeam=t.team;let a=this.flight;this.kick=null,this.flight=null,this.recv=null,t.cool=.25,this.emit("block",{p:t,v:i,shot:a?.shot})}footFor(t,e){let i=(e.x-t.x)*Math.cos(t.face)-(e.z-t.z)*Math.sin(t.face);return Math.abs(i)<.12?t.side:i>0?-1:1}nearOpp(t,e){let i=null,n=e;for(let s of this.opp(t.team)){if(s.off)continue;let a=Gt(t,s);a<n&&(n=a,i=s)}return i}setAct(t,e){return e.t=0,e.side=e.side||t.side,t.act=e,e}actions(t){for(let e of this.all){let i=e.act;!i||e.off||(i.t+=t,!i.fired&&i.contact!==void 0&&i.t>=i.contact&&(i.fired=1,i.fn&&i.fn()),i.type==="slide"&&i.t<.62&&this.slideHit(e,i),(i.type==="dive"||i.type==="catch"||i.type==="block")&&this.saveHit(e,i),i.t>=i.dur&&(e.act=null,e.y=0,i.done&&i.done()))}}canKick(t){return this.owner===t&&!(t.act&&(rh[t.act.type]&&!t.act.fired||["fall","slide","dive","getup"].includes(t.act.type)))}startKick(t,e,i,n,s){let a=s?.05:e==="shot"?.2:e==="lob"?.18:.11;n!==void 0&&(t.aimFace=n);let o=this.b;this.setAct(t,{type:e,contact:a,dur:a+(e==="pass"?.32:.46),lock:a+.1,slow:e==="pass"?.8:.55,side:this.footFor(t,o),fn:()=>{t.aimFace=null,!(this.owner!==t&&!s)&&i()}}),s&&(t.act.t=a)}launch(t,e,i){let n=this.b;this.owner=null,t.hold=0,n.vx=e.vx,n.vy=e.vy||0,n.vz=e.vz,n.sx=e.sx||0,n.sy=e.sy||0,n.sz=e.sz||0,n.y<.11&&(n.y=.11),n.vy>.5&&(n.y=Math.max(n.y,.16)),t.cool=.32,this.last=t,this.lastTeam=t.team,this.fid=(this.fid||0)+1,this.flight=Object.assign({p:t,team:t.team,t:this.t,id:this.fid},i),this.noteOffside(t,i),this.emit("kick",{p:t,v:Math.hypot(e.vx,e.vy||0,e.vz),shot:i.shot,x:n.x,z:n.z,lob:i.lob});for(let s of this.opp(t.team))s.think=Math.min(s.think,this.D.react*(.5+this.r()*.7))}noteOffside(t,e){if(this.offs=null,this.state==="set"&&["throw","goalkick","corner"].includes(this.sp?.kind))return;let i=t.team,n=this.dir[i],s=this.offLine(i);this.offs=new Set;for(let a of this.mates(i))a!==t&&!a.off&&a.x*n>s+.25&&a.x*n>0&&a.x*n>this.b.x*n+.1&&this.offs.add(a)}offLine(t){let e=this.dir[t],i=-99,n=-99;for(let s of this.opp(t)){if(s.off)continue;let a=s.x*e;a>i?(n=i,i=a):a>n&&(n=a)}return Math.max(n,this.b.x*e,0)}checkOffside(t){return this.offs&&this.offs.has(t)&&this.flight&&this.flight.team===t.team?(this.stats[t.team].offs++,this.emit("offside",{p:t}),this.offs=null,this.restart("free",1-t.team,t.x,t.z,1.6,{indirect:1}),!0):(this.flight?.team!==t.team&&(this.offs=null),!1)}passErr(t,e=1){let i=this.isHuman(t.team),n=this.nearOpp(t,2)?1.5:1;return(.013+(1-re(t.d.pas))*.13)*e*n*(i?.8:this.D.err)*(1+(1-t.stam)*.3)}pass(t,e,i={}){let n=this.b,s=e.x-n.x,a=e.z-n.z,o=e.x,l=e.z,c=14,h=Math.hypot(s,a),f=h/14;for(let g=0;g<4;g++){if(i.through){let m=Math.min(e.top*.88,Math.max(Math.hypot(e.vx,e.vz),5.2)),p=i.dir,y=m*f*(.82+(i.pow??.4)*.35);o=e.x+p[0]*y,l=e.z+p[1]*y}else o=e.x+e.vx*f*.85,l=e.z+e.vz*f*.85;o=J(o,-52.5+1.5,52.5-1.5),l=J(l,-33,33),h=Math.hypot(o-n.x,l-n.z);let x=i.through?4.4:J(7+h*.09+(i.pow!==void 0?(i.pow-.3)*5:0),5.6,12.5);c=J(el(h,x),6,27),f=jc(h,c),f>9&&(f=h/c*1.5)}let u=this.r.g()*this.passErr(t,i.first?1.6:1),d=Math.atan2(o-n.x,l-n.z)+u;return c*=1+this.r.g()*this.passErr(t,.6),this.recv=e,e.run=null,this.stats[t.team].pass++,this.kick={p:t,pass:1},this.launch(t,{vx:Math.sin(d)*c,vz:Math.cos(d)*c,vy:0},{pass:1,to:e,tx:o,tz:l,at:this.t+f}),this.switchTo(e),{tx:o,tz:l,t:f}}lob(t,e,i,n,s={}){let a=this.b,o=Math.hypot(e-a.x,i-a.z),l=this.passErr(t,s.first?1.8:1.15)*o;e+=this.r.g()*l,i+=this.r.g()*l*.9;let c=s.ang??J(.78-o*.006,.42,.8),h=s.curl||0,f=Fs(a.x,a.z,e,i,c,s.h??.11,h);f.sy=h,n&&(this.recv=n,this.switchTo(n)),this.stats[t.team].pass++,this.kick={p:t,pass:1},this.launch(t,f,{pass:1,lob:1,cross:s.cross,to:n,tx:e,tz:i,at:this.t+f.t})}shoot(t,e,i,n="normal",s){let a=this.b,o=t.team,l=52.5*this.dir[o],c=l-a.x,h=Math.hypot(c,a.z),f=Math.atan2(c,-a.z),u=re(t.d.sho),d=Math.abs(Me(Math.atan2(c,-a.z)-t.face)),g=this.xg(a.x,a.z,o,n==="head"),x=this.isHuman(o),m=this.nearOpp(t,1.5),p=(.05+(1-u)*.22)*(1+h*.012)*(1+d*.35)*(m?1.35:1)*(s?1.3:1)*(x?.9:this.D.err)*(1+i*i*.5)*(this.footFor(t,a)!==t.side&&n!=="head"?1.22:1),y=e*(3.66-.42),v,_,R=0;n==="finesse"?(_=19.5+i*6+u*2,v=.7+i*1.35,p*=.78,R=t.act?.side??t.side):n==="low"?(_=21+i*9+u*3,v=.22,p*=.9):n==="chip"?(_=0,v=1):n==="head"?(_=13+i*6,v=.5+this.r()*1.2,p*=1.7):(_=21+i*11.5+u*3.4,v=.35+i*1.75+Math.max(0,i-.82)*5),y+=this.r.g()*p*h*.95,v+=this.r.g()*p*h*.42+Math.max(0,h-20)*.012;let S;if(n==="chip")S=Fs(a.x,a.z,l+Math.sign(l)*.8,y,.92,1.1);else{v=Math.max(.12,v);let w=n==="finesse"?J(62*R*-Math.sign(c)*1,-70,70):this.r.g()*6,A=Math.hypot(c,y-a.z),b=A/(_*(1-.0135*A*.5)),M=new Mn,I=Math.atan2(c,y-a.z),k=(v-a.y)/b+9.81*b/2;for(let L=0;L<5;L++){M.set(a.x,Math.max(a.y,.16),a.z),M.vx=Math.sin(I)*_,M.vz=Math.cos(I)*_,M.vy=k,M.sy=w;let P=0;for(;Math.abs(M.x-a.x)<Math.abs(c)-.4&&P++<200;){let G=M.y;M.step(1/60,1)}I+=Math.atan2(y-M.z,A)*Math.sign(c)*-1*.9,k+=(v-M.y)/Math.max(b,.2)*.8}S={vx:Math.sin(I)*_,vy:k,vz:Math.cos(I)*_,sy:w}}return this.stats[o].shots++,this.stats[o].xg+=g,t.xg=(t.xg||0)+g,this.kick=null,this.launch(t,S,{shot:1,xg:g,kind:n,D:h}),this.emit("shot",{p:t,xg:g,team:o,D:h}),this.keeperReact(1-o),g}xg(t,e,i,n){let s=Math.max(.6,52.5-t*this.dir[i]),a=Math.hypot(s,e),o=Math.atan2(2*3.66*s,s*s+e*e-3.66*3.66),l=o<0?o+Math.PI:o,c=1/(1+Math.exp(-(-1.55+2.35*l-.092*a)));return J(n?c*.5:c,.005,.93)}poke(t){if(t.act&&t.act.t<t.act.lock)return;let e=this.owner,i=this.b,n=Math.atan2(i.x-t.x,i.z-t.z);t.aimFace=n,this.setAct(t,{type:"poke",contact:.13,dur:.48,lock:.36,slow:.5,side:t.side,fn:()=>{t.aimFace=null,this.pokeHit(t)}}),t.vx+=Math.sin(n)*1.3,t.vz+=Math.cos(n)*1.3}pokeHit(t){let e=this.b,i=this.owner,n=Math.hypot(e.x-t.x,e.z-t.z);if(i&&i.team===t.team||e.y>1||i&&i.hold)return;let s=this.isHuman(t.team);if(n<1.32){let a=.56+(re(t.d.def)-re(i?i.d.dri:60))*.85+(re(t.d.phy)-re(i?i.d.phy:60))*.2;if(i){let o=this.behind(t,i);a-=o*.38,a-=i.shield?.22:0,i.touchT<=.05&&(a+=.08),Math.hypot(i.vx,i.vz)>6&&(a+=.06)}else a=1;if(s||(a*=this.D.tk),i&&this.t-(i.gotAt||0)<.25&&(a-=.2),this.r()<J(a,.06,.95)){this.win(t,i);return}i&&this.r()<.15+this.behind(t,i)*.2&&Gt(t,i)<1.15?this.foul(t,i,0):i&&this.r()<.25&&(i.vx*=.6,i.vz*=.6),t.cool=.3}else i&&Gt(t,i)<.95&&this.r()<.12?this.foul(t,i,0):t.cool=.25}behind(t,e){let i=Me(Math.atan2(t.x-e.x,t.z-e.z)-e.face);return Ee(1.4,2.7,Math.abs(i))}win(t,e,i){let n=this.b;if(this.stats[t.team].tackles++,this.emit("tackle",{p:t,o:e}),this.kick=null,e&&(e.cool=.55,e.act||this.setAct(e,{type:"stumble",dur:.5,lock:.3,slow:.4})),this.lastTeam=t.team,this.last=t,i||this.r()<.4){this.owner=null;let s=t.face+this.r.g()*.6,a=3.5+this.r()*4;n.vx=Math.sin(s)*a,n.vz=Math.cos(s)*a,this.flight=null}else this.own(t),t.cool=0}slide(t){if(t.act&&t.act.t<t.act.lock)return;let e=this.b,i=e.x+e.vx*.3-t.x,n=e.z+e.vz*.3-t.z,s=Math.hypot(i,n)||1,a=Math.atan2(i,n),o=J(Math.hypot(t.vx,t.vz)+1.8,5.5,9.2),l=s<5?a:t.face;t.face=l,t.vx=Math.sin(l)*o,t.vz=Math.cos(l)*o,this.setAct(t,{type:"slide",dur:1.45,lock:1.3,side:t.side,noLook:1}),this.emit("slide",{p:t})}slideHit(t,e){let i=this.b,n=t.x+Math.sin(t.face)*.85,s=t.z+Math.cos(t.face)*.85,a=this.owner;if(!e.hit&&this.state==="play"){if(i.y<.7&&Math.hypot(i.x-n,i.z-s)<.8&&(!a||a.team!==t.team)&&!(a&&a.hold)){e.hit=1;let o=a?.74+(re(t.d.def)-re(a.d.dri))*.7-this.behind(t,a)*.4:1;if(this.r()<o){this.win(t,a,1),a&&this.r()<.45&&this.trip(a);return}a&&this.foul(t,a,1);return}for(let o of this.opp(t.team))if(!o.off&&!o.gk&&Math.hypot(o.x-n,o.z-s)<.5&&o.act?.type!=="fall"){e.hit=1,o===a||this.r()<.5?this.foul(t,o,1):this.trip(o);return}}}trip(t){t.act?.type!=="fall"&&(this.setAct(t,{type:"fall",dur:2.2,lock:2.05,noLook:1}),this.owner===t&&(this.owner=null))}foul(t,e,i){if(this.state!=="play")return;let n=t.team;this.stats[n].fouls++,this.trip(e);let s=this.dir[n],a=e.x,o=e.z,l=a*-s>52.5-16.5&&Math.abs(o)<20.16,c=this.behind(t,e),h=this.offsideClear(e),f=null,u=this.r();i&&c>.6&&h?f="red":(h||u<(i?.42+c*.3:.11))&&(f="yellow"),this.emit("foul",{p:t,o:e,pen:l}),f==="yellow"&&(t.yellow++,this.stats[n].yellow++,this.emit("yellow",{p:t,team:n}),t.yellow>1&&(f="red")),f==="red"&&(this.stats[n].red++,this.emit("red",{p:t,team:n}),t.sent=1),this.owner=null,this.restart(l?"pen":"free",e.team,a,o,2.4)}offsideClear(t){let e=this.dir[t.team];if(t.x*e<18)return!1;let i=0;for(let n of this.opp(t.team))!n.gk&&!n.off&&n.x*e>t.x*e+.3&&Math.abs(n.z-t.z)<14&&i++;return i===0&&Math.abs(t.z)<16}keeperTake(t,e,i){let n=this.b,s=t.team,a=-this.dir[s],o=n.x*a>52.5-16.5&&Math.abs(n.z)<20.16,l=this.flight;if(t.cool>0||!o||l?.shot&&l.team!==s)return!1;let c=l&&l.team===s&&l.pass&&!l.lob;return n.y<2.55&&e<(n.y>1.7?.95:1)&&i<26?c?!1:(n.y>1.7||l?.cross)&&this.r()>.82+(re(t.d.gk)-.8)?(this.parry(t),!0):(this.gather(t),!0):!1}gather(t,e){this.own(t),t.hold=1,t.gkT=this.t,this.recv=null,this.emit("catch",{p:t}),e||this.setAct(t,{type:"catch",dur:.5,lock:.35,h:J(this.b.y,.2,2.5),slow:.2})}parry(t,e,i){let n=this.b,s=n.speed(),a=this.dir[t.team],o=Math.sign(i!==void 0?i-t.z:n.z-t.z)||(n.vz>0?1:-1),l=J(s*.36,5,12),c=.5+this.r()*.7,h=n.y>1.6&&this.r()<.6,f=!h&&Math.abs(n.z)>2.2&&this.r()<.6;n.vx=h?-a*5:f?-a*l*.45:a*l*(.35+this.r()*.45),n.vz=o*l*(f?1.1:c),n.vy=h?5.5:1+this.r()*2.5,n.sx=n.sy=n.sz=0,this.last=t,this.lastTeam=t.team,this.flight=null,this.kick=null,t.cool=.5,this.owner=null}keeperReact(t){let e=this.sides[t].pl[0],i=this.b,n=this.flight;if(!e||e.off)return;let s=re(e.d.gk)+(this.isHuman(t)?0:this.D.gk),a=new Mn().copy(i),o=0,l=e.x,c=Math.sign(e.x),h=null;for(;o<2.2;){let g=a.x,x=a.y,m=a.z;if(a.step(1/90,1),o+=1/90,(a.x-l)*c>=0){h={t:o,y:a.y,z:a.z};break}}if(!h)return;let f=a.z,u=a.y;for(;a.x*c<52.5&&o<3;)a.step(1/60,1),o+=1/60,f=a.z,u=a.y;if(n.on=Math.abs(f)<3.66+.05&&u<2.44+.05,n.on&&this.stats[n.team].on++,Math.abs(f)>3.66+1.3||u>2.44+.9){n.wide=1;return}let d=this.all.some(g=>g!==e&&g!==n.p&&!g.off&&Math.abs((g.z-i.z)*(e.x-i.x)-(g.x-i.x)*(e.z-i.z))/(Gt(e,i)||1)<.45&&(g.x-i.x)*c>0&&(e.x-g.x)*c>0);e.save={at:this.t+h.t,z:h.z+this.r.g()*(1.05-s)*.55,y:h.y+this.r.g()*(1.05-s)*.35,go:this.t+.19+(1-s)*.32+(d?.07:0)+this.r()*.04,q:s,id:n.id}}keeperAI(t,e){let i=this.b,n=t.team,s=this.dir[n],a=-52.5*s,o=this.flight,l=this.humanOf(t);if(t.stance=1,t.jockey=0,t.save&&(!o||o.id!==t.save.id)&&(t.save=null),t.save){let p=t.save,y=p.at-this.t,v=p.z-t.z,_=Math.abs(v);if(t.want=0,this.t>=p.go&&!t.act)if(_<.55+.15&&p.y<2.45)y<.3?this.setAct(t,{type:"catch",dur:.75,lock:.5,h:p.y,z:p.z,slow:.1}):(t.tx=t.x,t.tz=p.z,t.want=3.5);else{let S=Math.max(.12,_-.95),w=J(y,.16,.75),A=Math.min(S/w,3.3+p.q*2.4);if(y<.62||_/Math.max(y,.1)>3.6){let b=Math.sign(v)||1,M=Math.cos(t.face);t.vz=b*A,t.vx=s*.4;let I=-(b*-Math.sin(t.face));this.setAct(t,{type:"dive",dur:1.9,lock:1.8,reach:w,h:J(p.y,.2,2.5),sg:b,side:b*-Math.sin(t.face)>0?-1:1,noLook:1}),this.emit("dive",{p:t})}else t.tx=t.x,t.tz=t.z+v*.6,t.want=4.5}return}let c=this.owner,h=c&&c.team!==n,f=i.x*-s,u=Math.hypot(i.x-a,i.z),d=!1;if(!c&&this.state==="play"&&i.x*-s>52.5-26&&i.y<2.2){let p=this.eta(t,i.x+i.vx*.4,i.z+i.vz*.4),y=9;for(let v of this.opp(n))v.off||(y=Math.min(y,this.eta(v,i.x+i.vx*.4,i.z+i.vz*.4)));p<y-.12&&!(o&&o.team===n&&o.pass)&&(d=!0)}if(o?.lob&&o.team!==n&&this.state==="play"&&o.tx*-s>52.5-8&&Math.abs(o.tz)<8&&o.at-this.t<1.5&&this.eta(t,o.tx,o.tz)<o.at-this.t+.1){t.tx=o.tx,t.tz=o.tz,t.want=t.top;return}if(h&&!c.gk){let p=Math.hypot(c.x-a,c.z),y=!1;for(let v of this.mates(n))!v.gk&&!v.off&&(v.x-c.x)*-s>.5&&Math.hypot(v.x-(c.x+a)/2,v.z-c.z/2)<p*.5&&(y=!0);if(!y&&p<17&&p>3){let v=J(p*.52,2,9),_=(c.x-a)/p,R=c.z/p;if(t.tx=a+_*v,t.tz=R*v,t.want=5.5,Gt(t,i)<1.9&&!t.act&&Math.hypot(i.x-t.x,i.z-t.z)<1.5&&this.r()<.06){let S=Math.sign(i.z-t.z)||1;t.vz=S*3,t.vx=Math.sign(i.x-t.x)*2.4,this.setAct(t,{type:"dive",dur:1.5,lock:1.4,reach:.22,h:.25,sg:S,side:S*-Math.sin(t.face)>0?-1:1,smother:1,noLook:1})}return}}if(d){t.tx=i.x+i.vx*.35,t.tz=i.z+i.vz*.35,t.want=t.top;return}let g=J((u-16)/60,0,1),x=J(1.1+u*.075,1.2,4.4)+g*(c&&c.team===n?11:6.5),m=Math.atan2(i.z,(i.x-a)*s);t.tx=a+s*Math.cos(m)*x,t.tz=J(Math.sin(m)*Math.min(x,4.6),-3,3),t.want=u<30?4.4:3}saveHit(t,e){if(e.saved||this.state!=="play")return;let i=this.b,n=this.flight,s=this.owner;if(n&&n.team===t.team||s&&(s.team===t.team||!e.smother))return;let a,o,l,c;if(e.type==="dive"){let x=J(e.t/e.reach,0,1),m=Math.sin(x*Math.PI/2);a=t.x+this.dir[t.team]*.15,l=t.z+e.sg*(.25+1*m),o=Pt(1.1,e.h,m),e.t>e.reach&&(o=Math.max(.2,t.y+.95)),c=.34+re(t.d.gk)*.15;let p=t.x,y=t.z+e.sg*.35*m,v=Pt(1,e.h*.85,m);Math.hypot(i.x-p,i.y-v,i.z-y)<.42&&(a=i.x,o=i.y,l=i.z)}else a=t.x+this.dir[t.team]*.3,l=t.z+J((e.z??i.z)-t.z,-.55,.55)*Ee(0,.2,e.t),o=e.h,c=.62,Math.hypot(i.x-t.x,i.z-t.z)<.42&&i.y<1.95&&(a=i.x,o=i.y,l=i.z);let h=9;for(let x=0;x<4;x++){let m=x/4*us,p=Math.hypot((i.x-i.vx*m-a)*.8,i.y-i.vy*m-o,i.z-i.vz*m-l);p<h&&(h=p)}if(h>c)return;e.saved=1;let f=i.speed(),u=re(t.d.gk);s&&(this.kick=null,s.cool=.6),n?.shot&&(this.stats[t.team].saves++,n.on||this.stats[t.team].saves--,this.emit("save",{p:t,v:f,xg:n.xg}));let g=J(1.12-f/30+(u-.8)*.8-(e.type==="dive"?.24:0)-h/c*.22,.04,.97);this.r()<g?(this.gather(t,1),e.type==="dive"&&(e.held=1)):this.parry(t,a,l)}keeperBall(t,e){t.stance=0;let i=this.humanOf(t);if(!t.hold)return this.aiBall(t,e);if(t.act){t.want=0;return}let n=this.dir[t.team],s=this.t-t.gkT;t.tx=J(t.x+n*4,-52.5+1,52.5-1),Math.abs(t.x)<52.5-13&&(t.tx=t.x),t.tz=t.z,t.want=s>.8&&s<2.2?2:0,t.aimFace=n>0?Math.PI/2:-Math.PI/2,!i&&(s<1.7||this.keeperPlay(t,null))}keeperPlay(t,e,i){let n=this.dir[t.team],s=null,a=-9;for(let l of this.mates(t.team)){if(l===t||l.off)continue;let c=Gt(t,l);if(c<7||c>38)continue;let h=this.laneSafe(t,l,1.1)+(l.x-t.x)*n*.012-c*.006;if(e){let f=Math.abs(Me(Math.atan2(l.x-t.x,l.z-t.z)-Math.atan2(e[0],e[1])));h-=f*1.6}h>a&&(a=h,s=l)}if(t.aimFace=null,i==="long"||!s||!e&&(a<.25||this.r()<.22)){let l=this.mates(t.team).filter(h=>!h.off&&!h.gk).sort((h,f)=>f.x*n-h.x*n),c=e?this.pickMate(t,e,30,75)||l[0]:l[this.r.i(4)];this.setAct(t,{type:"shot",contact:.34,dur:.85,lock:.5,slow:.3,side:t.side,fn:()=>{this.owner===t&&(t.hold=0,this.b.y=.5,this.lob(t,c.x+c.vx+n*2,c.z,c,{ang:.66}))}});return}let o=s;t.aimFace=Math.atan2(o.x-t.x,o.z-t.z),this.setAct(t,{type:"gthrow",contact:.42,dur:.8,lock:.6,slow:.2,side:1,fn:()=>{t.aimFace=null,this.owner===t&&(t.hold=0,this.b.y=.11,this.pass(t,o,{pow:.3}))}})}eta(t,e,i){let n=e-t.x,s=i-t.z,a=Math.hypot(n,s),o=a>.1?(t.vx*n+t.vz*s)/a:0,l=t.acc*.8,c=t.top*.96,h=Math.max(0,(c-o)/l),f=o*h+l*h*h/2;return f>=a?(-o+Math.sqrt(Math.max(0,o*o+2*l*a)))/l:h+(a-f)/c}rules(){let t=this.b;if(t.net){let s=t.scored,a=this.dir[0]===s?0:1;this.goal(a);return}if(this.owner&&this.owner.hold)return;let e=Math.abs(t.z)>34+.11,i=Math.abs(t.x)>52.5+.11;if(!e&&!i)return;let n=this.lastTeam;if(this.owner=null,i){let s=Math.sign(t.x),a=this.dir[0]===s?1:0;this.flight?.shot&&this.emit("miss",{p:this.flight.p,xg:this.flight.xg,near:Math.abs(t.z)<3.66+1.6&&t.y<2.44+1.4}),n===a?(this.stats[1-a].corners++,this.emit("corner",{team:1-a}),this.restart("corner",1-a,s*(52.5-.25),Math.sign(t.z||1)*(34-.25),1.7)):this.restart("goalkick",a,s*(52.5-5.5),Math.sign(t.z||1)*5,1.9)}else this.emit("out",{}),this.restart("throw",1-n,J(t.x,-52.5+1,52.5-1),Math.sign(t.z)*34,1.2)}goal(t){let e=this.flight,i=this.last,n=i.team!==t;e?.shot&&e.team===t&&(i=e.p),this.score[t]++,n||i.goals++;let s=!n&&this.assist&&this.assist.to===i&&this.t-this.assist.t<12&&this.assist.p!==i?this.assist.p:null;!n&&e?.shot&&!e.on&&(this.stats[t].on++,e.on=1),this.state="goal",this.st=0,this.goalTeam=t,this.scorer=i,this.goalFor=11,this.owner=null,this.emit("goal",{p:i,team:t,own:n,as:s,xg:e?.xg,D:e?.D});let a=["arms","knees","fist","cheer"][this.r.i(4)];this.cele={p:n?this.sides[t].pl[10]:i,kind:a,cx:this.dir[t]*(52.5-4),cz:Math.sign(i.z||1)*30};for(let o of this.sides[1-t].pl)!o.act&&this.r()<.4&&this.setAct(o,{type:"despair",dur:2.6,lock:2.2,slow:.3})}restart(t,e,i,n,s,a={}){this.state="dead",this.st=0,this.deadFor=s,this.next=Object.assign({kind:t,team:e,x:i,z:n},a),this.recv=null,this.owner=null,this.kick=null;for(let o of this.humans)o.charge=null,o.buf=null}clearAll(){for(let t of this.all)t.act=null,t.y=0,t.vx=t.vz=0,t.hold=0,t.aimFace=null,t.jockey=t.shield=0,t.run=null,t.save=null,t.cool=0,delete t.dirx,delete t.dirz,t.want=0,t.sent&&!t.off&&(t.off=!0,t.x=0,t.z=60);this.flight=null,this.offs=null,this.recv=null}kickoff(t){this.clearAll(),this.autoSubs(),this.state="set",this.st=0,this.b.set(0,.11,0);for(let s of this.sides){let a=this.dir[s.k];s.pl.forEach((o,l)=>{if(o.off)return;let c=this.slot(o);o.x=l?-a*Pt(36,1.5,Math.pow(J(c.d,0,1),.8)):-a*(52.5-3),o.z=l?c.w*27:0,s.k!==t&&Math.hypot(o.x,o.z)<9.6&&(o.x=-a*9.8),o.face=a>0?Math.PI/2:-Math.PI/2,o.tx=o.x,o.tz=o.z})}let e=this.sides[t],i=this.dir[t],n=e.pl.filter(s=>!s.off&&!s.gk).sort((s,a)=>this.slot(a).d-this.slot(s).d);n[0].x=-i*.5,n[0].z=0,n[1].x=-i*9,n[1].z=6,this.sp={kind:"kickoff",team:t,p:n[0],to:n[1],t:0},this.poss=this.lastTeam=t,this.ctrlSet(t,n[0]),this.emit("set",{kind:"kickoff",team:t})}ctrlSet(t,e){for(let i of this.humans)i.team===t&&!this.humans.some(n=>n!==i&&n.ctrl===e)?i.ctrl=e:(!i.ctrl||i.ctrl.off||i.team!==t)&&(i.ctrl=this.nearestTo(i.team,this.b.x,this.b.z)),i.buf=null,i.charge=null}nearestTo(t,e,i,n){let s=null,a=1e9;for(let o of this.mates(t)){if(o.off||o.gk||o===n)continue;let l=Math.hypot(o.x-e,o.z-i);l<a&&(a=l,s=o)}return s}arrange(){let t=this.next,e=t.team,i=this.dir[e],n=this.b,{kind:s,x:a,z:o}=t;this.clearAll(),this.autoSubs(),this.state="set",this.st=0;let l=this.sides[e].pl.filter(g=>!g.off),c=this.sides[1-e].pl.filter(g=>!g.off),h=(g,x,m)=>{g.x=J(x,-52.5+.5,52.5-.5),g.z=J(m,-34,34),g.tx=g.x,g.tz=g.z,g.face=Math.atan2(n.x-g.x,n.z-g.z)},f;s==="pen"&&(a=i*(52.5-11),o=0),n.set(a,.11,o),this.poss=this.lastTeam=e,this.owner=null;for(let g of[...l,...c]){let x=this.shape(g,g.team===e);h(g,x[0],x[1])}let u=g=>l.filter(x=>!x.gk).sort((x,m)=>g(m)-g(x)),d={kind:s,team:e,t:0,x:a,z:o,indirect:t.indirect};if(s==="corner"){f=u(v=>v.d.pas+v.d.dri*.5)[0],h(f,a+i*.5,o+Math.sign(o)*.5);let g=u(v=>(v===f?-99:0)+v.d.phy+v.d.h*60+(["CB","ST"].includes(v.d.role)?25:0)).slice(0,5),x=[[6,-2.5],[7.5,2],[10,4.5],[11,-1],[4.5,.5]];g.forEach((v,_)=>{h(v,i*(52.5-x[_][0]-this.r()*1.5),Math.sign(o)*-x[_][1]+this.r.g()),v.box=1});let m=l.find(v=>v!==f&&!v.gk&&!g.includes(v));m&&h(m,i*(52.5-7),Math.sign(o)*25),l.filter(v=>v!==f&&v!==m&&!v.gk&&!g.includes(v)).forEach((v,_)=>h(v,_===0?i*(52.5-20):i*(2+_*3),_===0?0:_%2?-9:9));let y=c.filter(v=>!v.gk).sort((v,_)=>_.d.def-v.d.def);g.forEach((v,_)=>{y[_]&&h(y[_],v.x+i*.9,v.z*.92)}),y.slice(5).forEach((v,_)=>h(v,_===0?i*(52.5-1.5):_===1?i*(52.5-5):i*(52.5-14-_*5),_===0?Math.sign(o)*3.2:_===1?Math.sign(o)*5.5:(_-3)*6))}else if(s==="throw"){f=u(x=>-Gt(x,n)-(["CB","ST"].includes(x.d.role)?12:0))[0],h(f,a,o+Math.sign(o)*.25),f.face=o>0?Math.PI:0,d.hand=1;let g=u(x=>x===f?-99:-Gt(x,n)).slice(0,3);g.forEach((x,m)=>h(x,a+[i*9,-i*7,i*1][m],o-Math.sign(o)*[6,8,12][m])),c.filter(x=>!x.gk).sort((x,m)=>Gt(x,n)-Gt(m,n)).slice(0,3).forEach((x,m)=>h(x,g[m].x+-i*-1.8,g[m].z-Math.sign(o)*1))}else if(s==="goalkick"){f=l.find(g=>g.gk),h(f,a-i*1.2,o);for(let g of c)g.x*-i>52.5-18&&Math.abs(g.z)<22&&!g.gk&&(g.x=-i*(52.5-19-this.r()*3))}else if(s==="pen"){f=u(x=>x.d.sho)[0],h(f,a-i*2.6,o+.8*f.side);let g=c.find(x=>x.gk);g&&h(g,i*(52.5-.15),0),[...l.filter(x=>x!==f&&!x.gk),...c.filter(x=>!x.gk)].forEach((x,m)=>h(x,i*(52.5-18.2-m%4*.9),(m-9)*1.7))}else{let g=Math.hypot(i*52.5-a,o);f=g<32?u(m=>m.d.sho+m.d.pas)[0]:u(m=>-Gt(m,n))[0];let x=Math.atan2(i*52.5-a,-o*(g<32?1:.3));if(h(f,a-Math.sin(x)*1.6,o-Math.cos(x)*1.6),f.face=x,g<32&&i*a>15){d.direct=1;let m=g<20?5:g<26?4:3,p=c.filter(_=>!_.gk).sort((_,R)=>Gt(_,n)-Gt(R,n)).slice(0,m),y=Math.sign(o)||1,v=Math.atan2(i*52.5-a,y*3.66*.55-o);p.forEach((_,R)=>{let S=(R-(m-1)/2)*.62;h(_,a+Math.sin(v)*9.15+Math.cos(v)*S,o+Math.cos(v)*9.15-Math.sin(v)*S),_.wall=1}),d.wall=p}for(let m of c){let p=Gt(m,n);if(p<9.15){let y=p||1;h(m,a+(m.x-a)/y*9.3,o+(m.z-o)/y*9.3)}}}d.p=f,this.sp=d,this.ctrlSet(e,f),this.emit("set",{kind:s,team:e})}setPiece(t){let e=this.sp;e.t+=t;let i=e.p,n=this.humanOf(i),s=this.b,a=this.dir[e.team];if(e.live)return;i.want=0,i.tx=i.x,i.tz=i.z;let o=()=>{e.live=1,this.state="play";for(let c of this.all)c.wall=0,c.box=0,c.think=Math.min(c.think,.3);this.sp=e};if(n&&e.t<(this.so?12:25))return;let l=e.kind==="kickoff"||e.kind==="throw"?.9:e.kind==="pen"?1.8:1.4;e.t<l||(e.go=e.go||1,!e.taken&&this.takeSet(null))}takeSet(t){let e=this.sp,i=e.p,n=this.b,s=e.team,a=this.dir[s];if(e.taken||e.live)return;let o=(u,d,g,x)=>{e.taken=1;let m=this.setAct(i,{type:d,contact:u,dur:u+.5,lock:u+.2,side:i.side,slow:1,fn:()=>{this.state="play",e.live=1,this.owner=null;for(let y of this.all)y.box=0,y.think=Math.min(y.think,.25);let p=this.state;this.state="set",g(),this.state="play";for(let y of this.all)y.wall&&(y.wall=0,this.flight?.shot&&this.r()<.75&&this.setAct(y,{type:"head",contact:.28,dur:.7,lock:.5,jump:{up:.24,v:2.4},fired:1}))}});x&&(i.vx=(n.x-i.x)/u*.8,i.vz=(n.z-i.z)/u*.8,i.run_=1)},l=t?.dir,c=l?Math.atan2(l[0],l[1]):null;if(e.kind==="kickoff")return o(.18,"pass",()=>this.pass(i,l&&this.pickMate(i,l,2,40)||e.to,{}));if(e.kind==="throw"){let u=l?this.pickMate(i,l,2,t?.kind==="lob"?30:20):null;if(!u){let d=-9;for(let g of this.mates(s))if(g!==i&&!g.off&&!g.gk){let x=Gt(i,g);if(x>20)continue;let m=this.nearOpp(g,6),p=(m?Gt(m,g):6)*.2+(g.x-i.x)*a*.02-x*.03;p>d&&(d=p,u=g)}}return u=u||this.nearestTo(s,i.x,i.z,i),i.aimFace=Math.atan2(u.x-i.x,u.z-i.z),o(.5,"throwin",()=>{i.aimFace=null,n.set(i.x+Math.sin(i.face)*.3,2.2,i.z+Math.cos(i.face)*.3);let d=J(Gt(i,u),3,24),g=Fs(n.x,n.z,u.x+u.vx*.5,u.z+u.vz*.5,.32,1),x=Math.hypot(g.vx,g.vz)*.92||1;this.recv=u,this.switchTo(u),this.kick={p:i,pass:1},this.stats[s].pass++,this.launch(i,{vx:g.vx*.92,vy:g.vy*.72,vz:g.vz*.92},{pass:1,to:u,tx:u.x,tz:u.z,lob:1,at:this.t+g.t})})}if(e.kind==="pen"){let u=t?J((t.dir?t.dir[1]:0)*1.15,-1,1):[-.82,.82,-.6,.7,.05][this.r.i(5)],d=t?t.pow:.35+this.r()*.3,g=this.sides[1-s].pl[0],x=this.humans.find(m=>m.team===1-s);return o(.62,"shot",()=>{n.set(n.x,.11,n.z),i.act.side=i.side;let m=this.r();this.shoot(i,u,J(d,.1,1),"normal");let p=g?.save;if(p){let y=x&&x.stick?Math.sign(x.stick[1]):m<.42?Math.sign(u):m<.84?-Math.sign(u):0;y!==Math.sign(u)||Math.abs(u)<.15&&y?(p.z=y*2.2,p.y=.8,p.go=this.t+.02):p.go=this.t+.02}},1)}if(e.kind==="corner"){if((t?.kind==="pass"&&l?null:0)===null){let p=this.pickMate(i,l,2,25);if(p)return o(.5,"pass",()=>this.pass(i,p),1)}let d=t?t.pow:.35+this.r()*.4,g=Math.sign(n.z),x=a*(52.5-Pt(5,11,this.r())-(t&&l?J(-l[0]*a,0,1)*5:0)),m=g*Pt(5,-7,d);return o(.55,"lob",()=>{let p=null,y=9;for(let v of this.mates(s))if(!v.off&&v!==i){let _=Math.hypot(v.x-x,v.z-m);_<y&&(y=_,p=v)}this.lob(i,x,m,p,{cross:1,ang:.5,h:1.7,curl:g*a*40*(this.r()<.6?1:-1)})},1)}if(e.kind==="goalkick"){if(t&&t.kind!=="pass"||!t&&this.r()<.45){let d=this.mates(s).filter(x=>!x.off&&!x.gk).sort((x,m)=>m.x*a-x.x*a),g=l&&this.pickMate(i,l,25,80)||d[this.r.i(4)];return o(.5,"lob",()=>this.lob(i,g.x,g.z,g,{ang:.68}),1)}let u=l&&this.pickMate(i,l,5,45);if(!u){let d=-9;for(let g of this.mates(s))if(g!==i&&!g.off){let x=Gt(i,g);if(x>40)continue;let m=this.laneSafe(i,g,1)-x*.006;m>d&&(d=m,u=g)}}return o(.4,"pass",()=>this.pass(i,u||this.nearestTo(s,i.x,i.z),{}),1)}let h=Math.hypot(a*52.5-n.x,n.z);if((t?t.kind==="shot":e.direct&&this.r()<.72)&&!e.indirect&&h<40){let u=t?J((t.dir?t.dir[1]:0)*1.1,-1,1):(this.r()<.6?1:-1)*.8*(Math.sign(-n.z)||1),d=t?t.pow:.42+this.r()*.2;return o(.55,"shot",()=>{this.shoot(i,u,d,"finesse"),this.b.vy+=1},1)}if(t?t.kind==="lob":h<48&&n.x*a>5&&this.r()<.7){let u=t&&l&&t.pow?n.x+l[0]*(12+40*t.pow):a*(52.5-9),d=t&&l?n.z+l[1]*(12+40*t.pow):this.r.g()*4;return o(.5,"lob",()=>this.lob(i,J(u,-52.5+3,52.5-3),J(d,-32,32),this.nearestTo(s,u,d,i),{cross:1,h:1.6}),1)}let f=l&&this.pickMate(i,l,3,45);if(!f){let u=-9;for(let d of this.mates(s))if(d!==i&&!d.off&&!d.gk){let g=Gt(i,d);if(g>32)continue;let x=this.laneSafe(i,d,1)+(d.x-i.x)*a*.01-g*.008;x>u&&(u=x,f=d)}}o(.4,"pass",()=>this.pass(i,f||this.nearestTo(s,i.x,i.z,i),{}),1)}pickMate(t,e,i,n,s={}){let a=Math.atan2(e[0],e[1]),o=null,l=-1e9;for(let c of this.mates(t.team)){if(c===t||c.off)continue;let h=c.x+c.vx*.3-t.x,f=c.z+c.vz*.3-t.z,u=Math.hypot(h,f);if(u<i||u>n)continue;let d=Math.abs(Me(Math.atan2(h,f)-a));if(d>1.05)continue;let g=-d*3.2-d*d*2;if(s.pow!==void 0){let x=7+s.pow*36;g-=Math.abs(u-x)*.03}else g-=u*.012;g+=this.laneSafe(t,c,1)*.35,s.through&&(g+=((c.x-t.x)*this.dir[t.team]>0?.3:-.4)+(c.run?.5:0)),c.gk&&(g-=.7),g>l&&(l=g,o=c)}return o}laneSafe(t,e,i=1,n,s){n=n??e.x+e.vx*.4,s=s??e.z+e.vz*.4;let a=this.b.x,o=this.b.z,l=n-a,c=s-o,h=Math.hypot(l,c)||1,f=l/h,u=c/h,d=14*i,g=1;for(let x of this.opp(t.team)){if(x.off)continue;let m=x.x+x.vx*.15-a,p=x.z+x.vz*.15-o,y=m*f+p*u;if(y<-.5)continue;let v=J(y,0,h),_=Math.hypot(m-f*v,p-u*v),R=v/d+.08,S=.85+R*5,w=Ee(S*.55,S*1.25,_);w<g&&(g=w)}return g}switchTo(t){for(let e of this.humans)e.team===t.team&&!this.humans.some(i=>i!==e&&i.ctrl===t)&&(this.humans.filter(n=>n.team===t.team).length<2||e.ctrl===this.last)&&(e.ctrl=t,e.swT=this.t)}humansStep(t){for(let e of this.humans){let i=e.pad.read();if(this.yaw){let m=Math.cos(this.yaw),p=Math.sin(this.yaw),y=i.x,v=i.z;i.x=y*m-v*p,i.z=v*m+y*p,S0(i)&&(i.x=y,i.z=v)}e.stick=Math.hypot(i.x,i.z)>.22?[i.x,i.z]:null;let n=e.ctrl;if((!n||n.off)&&(n=e.ctrl=this.nearestTo(e.team,this.b.x,this.b.z),!n))continue;let s=Math.hypot(i.x,i.z),a=s>1?s:1,o=e.stick?[i.x/s,i.z/s]:null,l=i.pressed,c=i.released;e.aim=o;let h=null,f=.55;for(let m of["pass","through","lob"])l[m]&&!(m==="through"&&e.charge)&&(h={b:m,t:f*.42,tap:1,fin:0,low:i.held.low},e.charge=null);if((l.shoot||l.finesse&&this.owner===n)&&(e.charge={b:"shoot",t:0,fin:i.finesse}),e.charge){let m=e.charge;m.t+=t,m.fin=m.fin||i.finesse,m.low=m.low||i.held.through||i.held.low,m.chip=m.chip||i.lb,(!i.held.shoot&&!i.held.finesse||m.t>f+.12)&&(h=m,e.charge=null)}if(e.pow=e.charge?J(e.charge.t/f,0,1):0,this.state==="set"){delete n.dirx,delete n.dirz;let m=this.sp;if(m.p===n&&h&&!m.taken){let p=h.b==="shoot"?"shot":h.b==="pass"||h.b==="through"?"pass":"lob";this.takeSet({kind:p,dir:o||(m.kind==="pen"||p==="shot"?[this.dir[n.team],0]:null),pow:J(h.t/f,.05,1)})}else m.p===n&&o&&!m.taken&&m.kind==="free"&&(n.aimFace=Math.atan2(o[0],o[1]));continue}if(this.state!=="play"||this.so){delete n.dirx,delete n.dirz,e.charge=null;continue}let u=this.owner===n;if(l.switch&&!u&&this.t-e.swT>.12){let m=this.switchBest(e,o);m&&(e.ctrl=m,e.swT=this.t,delete n.dirx,delete n.dirz,n=m)}if(n.hold){delete n.dirx,delete n.dirz,h&&!n.act&&this.keeperPlay(n,o||[this.dir[n.team],0],h.b==="pass"||h.b==="through"?"short":"long");continue}let d=i.sprint;if(n.dirl=s,o?(n.dirx=o[0],n.dirz=o[1],n.want=(d?n.top:n.jog)*Math.min(1,s*1.05)):(n.dirx=0,n.dirz=0,n.want=0),this.assistMove(e,n,o,d,u),n.jockey=!u&&i.jockey?1:0,n.shield=u&&i.jockey&&this.nearOpp(n,2.6)?1:0,n.jockey){let m=this.owner;if(m&&m.team!==n.team&&!m.hold&&Gt(n,m)<14){let p=-52.5*this.dir[n.team],y=Math.hypot(m.x-p,m.z)||1;this.go(n,m.x+m.vx*.25+(p-m.x)/y*2.1+(o?o[0]*.7:0),m.z+m.vz*.25-m.z/y*2.1+(o?o[1]*.7:0),d?5.4:4.8),Gt(n,m)>5&&(n.jockey=0)}else n.want=Math.min(n.want,4.2)}if(n.shield){let m=this.nearOpp(n,2.6),p=Math.atan2(n.x-m.x,n.z-m.z);n.aimFace=p,n.want*=.45}else n.aimFace!==void 0&&!(n.act&&!n.act.fired)&&(n.aimFace=null);u&&i.skill&&!n.act&&this.skill(n,i.skill,o),u&&l.sprint&&d&&o&&n.lastSp&&this.t-n.lastSp<.3&&(n.knock=1),l.sprint&&(n.lastSp=this.t);let g=this.owner&&this.owner.team!==n.team;if(u&&l.drag&&!n.act&&this.skill(n,"turn",o||[-Math.sin(n.face),-Math.cos(n.face)]),!u){if(l.tackle&&this.poke(n),l.lob&&(g||!this.owner&&this.recv!==n&&!this.airNear(n))&&(this.slide(n),h=null),g&&!i.held.jockey&&i.held.pass){let m=this.owner;this.go(n,m.x+m.vx*.3-this.dir[n.team]*.7,m.z+m.vz*.3,n.top),h=null}(g&&l.pass||g&&l.shoot)&&(h=null,e.charge=null),!g&&this.airNear(n)&&l.through&&(h={b:"shoot",t:.3}),g&&l.through&&(e.rush=this.t)}if(e.second=i.finesse&&g,!h)continue;let x={b:h.b,tap:h.tap,pow:J(h.t/f,0,1),dir:o||[Math.sin(n.face),Math.cos(n.face)],fin:h.fin,low:h.low,chip:h.chip,t:this.t};u&&this.canKick(n)?this.doKick(n,x):g||(e.buf=x)}}go(t,e,i,n){let s=e-t.x,a=i-t.z,o=Math.hypot(s,a)||1;t.dirx=s/o,t.dirz=a/o,t.want=Math.min(n,o*4+.4)}assistMove(t,e,i,n,s){if(t.assist===!1)return;let a=this.b,o=this.flight,l=this.owner,c=null,h=0,f=n?e.top:e.jog;if(!l&&this.recv===e&&o&&o.team===e.team)c=this.meet(e),h=.92,f=e.top;else if(!l&&!(o?.shot&&o.team===e.team)){let v=this.meet(e),_=Math.hypot(v[0]-e.x,v[1]-e.z);_<9&&(c=v,h=Pt(.85,.35,_/9),f=Math.max(f,_<4?e.top:e.jog),i||(h*=_<2.5?1:0))}else if(l&&l.team!==e.team&&!l.hold&&i){let v=Gt(e,l),_=this.dir[e.team];if(v<7){let R=-52.5*_,S=Math.hypot(l.x-R,l.z)||1;c=[l.x+l.vx*.28+(R-l.x)/S*1,l.z+l.vz*.28-l.z/S*1],h=Pt(.6,.1,v/7)}}else if(s&&i){let v=34-1.4;Math.abs(e.z)>v-1&&Math.sign(e.dirz)===Math.sign(e.z)&&Math.abs(e.dirx)>.3&&(e.dirz*=.15);return}if(!c)return;let u=c[0]-e.x,d=c[1]-e.z,g=Math.hypot(u,d);if(g<.2){i||(e.want=0);return}if(i){let v=(i[0]*u+i[1]*d)/g;if(h*=Ee(-.45,.35,v),h<.02)return}let x=g>1.5?f:Math.min(f,Math.max(g*4,1.4)),m=u/g*x*h+e.dirx*e.want*(1-h),p=d/g*x*h+e.dirz*e.want*(1-h),y=Math.hypot(m,p)||1;e.dirx=m/y,e.dirz=p/y,e.want=y}airNear(t){return this.b.y>.9&&Gt(t,this.b)<7}switchBest(t,e){let i=null,n=1e9,s=this.b,a=t.team,o=this.dir[a];for(let l of this.mates(a)){if(l.off||l.gk||l===t.ctrl||this.humans.some(h=>h!==t&&h.ctrl===l))continue;let c=this.eta(l,s.x+s.vx*.4,s.z+s.vz*.4);if((s.x-l.x)*o<-.5?c+=.8:c-=.25,e){let h=t.ctrl,f=Math.abs(Me(Math.atan2(l.x-h.x,l.z-h.z)-Math.atan2(e[0],e[1])));c+=f*.9}c<n&&(n=c,i=l)}return i}doKick(t,e,i){let n=t.team,s=this.dir[n],a=e.dir;if(e.b==="shoot"){let h=52.5*s;if(Math.hypot(h-t.x,t.z)<45){let u=J(a[1]*1.25,-1,1);if(Math.abs(u)<.2){let m=this.sides[1-n].pl[0];u=(m&&m.z>t.z*.15?-1:1)*.55}let d=e.chip?"chip":e.fin?"finesse":e.low?"low":"normal",g=d==="low"?Math.max(.4,e.pow):e.pow,x=Math.atan2(h-t.x,u*3.66-t.z);return this.startKick(t,"shot",()=>this.shoot(t,u,g,d,i),x,i)}}if(e.b==="lob"||e.b==="shoot"){let h=12+e.pow*46,f=Math.abs(t.z)>13&&t.x*s>22,u,d,g;if(f&&Math.sign(a[1])!==Math.sign(t.z)||f&&a[0]*s>-.3&&Math.abs(a[1])<.5){d=s*(52.5-Pt(9.5,5.5,this.r())),g=Pt(Math.sign(t.z)*5,-Math.sign(t.z)*11,e.pow),u=null;let x=13;for(let m of this.mates(n))if(m!==t&&!m.off&&!m.gk){let p=Math.hypot(m.x+m.vx-d,m.z+m.vz-g);p<x&&(x=p,u=m)}return u&&(d=Pt(d,J(u.x+u.vx*1.1,-52.5+3,52.5-3.5),.7),g=Pt(g,u.z+u.vz*1.1,.7)),this.startKick(t,"lob",()=>this.lob(t,d,g,u,{cross:1,ang:e.low?.16:.46,h:e.low?.5:1.6,first:i,curl:-Math.sign(t.z)*s*28}),Math.atan2(d-t.x,g-t.z),i)}return u=this.pickMate(t,a,8,65,e.tap?{}:{pow:(h-7)/36}),u?(d=u.x+u.vx*1.4,g=u.z+u.vz*1.4):(d=t.x+a[0]*h,g=t.z+a[1]*h),d=J(d,-52.5+2,52.5-2),g=J(g,-33,33),this.startKick(t,"lob",()=>this.lob(t,d,g,u,{first:i}),Math.atan2(d-t.x,g-t.z),i)}if(e.b==="through"){let h=this.pickMate(t,a,4,48,{through:1});if(h){let f=this.runDir(h,a);return this.startKick(t,"pass",()=>{h.run={t:2.5,x:f[0],z:f[1]},e.low?this.lob(t,J(h.x+f[0]*h.top*1.5,-52.5+3,52.5-3),J(h.z+f[1]*h.top*1.5,-32,32),h,{ang:.7,first:i}):this.pass(t,h,{through:1,dir:f,pow:e.pow,first:i})},Math.atan2(h.x+f[0]*6-t.x,h.z+f[1]*6-t.z),i)}}let o=this.pickMate(t,a,2,48,{});if(o)return this.startKick(t,"pass",()=>this.pass(t,o,{first:i}),Math.atan2(o.x-t.x,o.z-t.z),i);let l=8+e.pow*22,c=el(l,3);this.startKick(t,"pass",()=>{this.stats[n].pass++,this.kick={p:t,pass:1},this.launch(t,{vx:a[0]*c,vz:a[1]*c},{pass:1,tx:t.x+a[0]*l,tz:t.z+a[1]*l,at:this.t+l/c})},Math.atan2(a[0],a[1]),i)}runDir(t,e){let n=this.dir[t.team]*.92+t.vx*.05+(e?e[0]*.3:0),s=t.vz*.06+(e?e[1]*.35:0)-t.z*.008,a=Math.hypot(n,s);return[n/a,s/a]}skill(t,e,i){if(t.cool2>this.t)return;t.cool2=this.t+1.1;let n=re(t.d.dri),s=i?Math.atan2(i[0],i[1]):t.face+(this.r()<.5?.9:-.9),a=4.5+n*3;t.vx=Math.sin(s)*a,t.vz=Math.cos(s)*a;let o=this.b;t.ballA=s,t.ph=.2,t.face=Me(t.face+J(Me(s-t.face),-.9,.9)),t.touchT=.12,this.setAct(t,{type:"touch",dur:.3,contact:.08,lock:.02,slow:1,side:this.r()<.5?1:-1,fired:1}),this.emit("skill",{p:t});let l=this.nearOpp(t,2.4);l&&this.r()<.3+n*.5-re(l.d.def)*.25&&(this.setAct(l,{type:"stumble",dur:.55,lock:.42,slow:.15}),l.cool=.4)}firstTime(t,e){let i=this.b,n=Gt(t,i);if(i.y>1.25)return this.header(t,e);if(e.b==="shoot"&&i.y>.55){let s=J(e.dir[1]*1.2,-1,1);return this.last=t,this.owner=t,this.setAct(t,{type:"shot",contact:.05,dur:.55,lock:.3,slow:.4,side:this.footFor(t,i),fired:1}),t.act.t=.16,t.act.contact=.2,this.shoot(t,s||.4,Math.max(.35,e.pow),"normal",1),!0}return this.own(t),i.y=Math.min(i.y,.5),this.doKick(t,e,1),!0}header(t,e){let i=t.team,n=this.dir[i],s=this.b,a=e?.dir||[n,0],o=J(s.y-(t.d.h||1.8)+.05,0,.55);this.setAct(t,{type:"head",contact:.2,dur:.66,lock:.35,slow:.5,jump:{up:Math.sqrt(2*o/9.81)||.01,v:Math.sqrt(2*9.81*o)},fired:1}),t.act.t=.2,this.own(t),this.owner=null;let l=Math.hypot(52.5*n-t.x,t.z);if(!e&&l<15&&Math.abs(t.z)<11||e?.b==="shoot"&&l<24){let h=this.sides[1-i].pl[0];return this.shoot(t,e&&Math.abs(a[1])>.25?J(a[1]*1.2,-1,1):(h.z>0?-1:1)*(.45+this.r()*.45),.5+this.r()*.4,"head"),!0}let c=this.pickMate(t,a,3,24);if(c&&(e||this.r()<.65)){let h=Fs(s.x,s.z,c.x+c.vx*.6,c.z+c.vz*.6,.25,.3),f=1+this.r.g()*.12;this.recv=c,this.switchTo(c),this.kick={p:t,pass:1},this.stats[i].pass++,this.launch(t,{vx:h.vx*f*.9,vy:h.vy*.8,vz:h.vz*f*.9},{pass:1,lob:1,to:c,tx:c.x,tz:c.z,at:this.t+h.t})}else{let h=Math.atan2(a[0],a[1])+this.r.g()*.4;this.kick=null,this.launch(t,{vx:Math.sin(h)*12,vy:4.5,vz:Math.cos(h)*12},{clear:1,lob:1,tx:s.x+Math.sin(h)*14,tz:s.z+Math.cos(h)*14,at:this.t+1.3})}return!0}slot(t){let e=Gr[this.sides[t.team].form][t.i-1]||["GK",0,0];return{role:e[0],d:e[1],w:e[2]}}shape(t,e){let i=this.sides[t.team],n=this.dir[t.team],s=this.b,a=s.x*n,o=this.slot(t);if(t.gk)return[-n*(52.5-3),0];let l=i.t,c=i.mental+i.line*.6,h=m=>m*-n*1,f,u,d;e?(f=J(a*.62-14+c*4,-34,14+c*3),u=36+J(a*.1,-4,4),d=29):(f=J(a*.6-17+c*5+(l.press-.65)*8,-39.5,4+c*5),u=29,d=20+(a>0?3:0));let g=f+o.d*u,x=h(o.w)*d;return!e&&o.d>.8&&(g=Math.max(g,Math.min(a*.75+6,12))),x+=J(s.z,-30,30)*(e?.16:.42),e&&(o.role==="LB"||o.role==="RB")&&a>5&&Math.sign(s.z)===Math.sign(h(o.w))&&l.poss>.5&&(g+=13),e&&o.role==="DM"&&(g-=3),[J(g,-52.5+5,52.5-3)*n,J(x,-34+1.5,34-1.5)]}meet(t){let e=this.b,i=this.flight;if(i?.lob&&i.at>this.t+.15&&e.y>.8)return[i.tx,i.tz];let n=Math.hypot(e.vx,e.vz);if(n<.7)return[e.x,e.z];let s=e.x,a=e.z,o=n,l=e.vx/n,c=e.vz/n;for(let h=0;h<3.2;h+=.1){if(this.eta(t,s,a)<=h+.06)return[s,a];if(o=Math.max(0,o-(.95+.135*o)*.1),s+=l*o*.1,a+=c*o*.1,o<.5)break}return[s,a]}ai(t){if(this.state==="goal")return this.celebrate(t);if(this.state==="dead"||this.state==="half"||this.state==="full"){for(let n of this.all)if(!n.off)if(delete n.dirx,delete n.dirz,this.state==="dead"&&this.next&&this.st>.3){let s=this.shape(n,n.team===this.next.team);n.tx=s[0],n.tz=s[1],n.want=n.gk?2:3}else n.want=0;return}if(this.state==="set"||this.so){for(let n of this.all)this.so&&n.gk&&n.team!==this.so.k&&!n.off&&(delete n.dirx,delete n.dirz,this.state==="play"&&(this.keeperAI(n,t),n.save||(n.want=0)));for(let n of this.all)this.so&&n.gk&&this.state==="play"||n.off||(n!==this.sp?.p&&(n.want=0,n.tx=n.x,n.tz=n.z),n.jockey=n.gk?1:0,n.stance=n.gk?1:0);return}let e=this.b,i=this.flight;for(let n of this.sides){let s=n.k,a=this.dir[s],o=this.owner,l=o?o.team===s:this.lastTeam===s&&!!i?.pass;n.att=l,n.tick=(n.tick||0)-t,n.tick<=0&&(n.tick=.18,this.plan(n,l));for(let c of n.pl){if(c.off)continue;if(this.humanOf(c)&&!(c.gk&&!c.hold&&this.owner!==c)){c.gk&&c.hold&&this.keeperBall(c,t);continue}if(delete c.dirx,delete c.dirz,c.jockey=0,c.shield=0,c.act&&!c.act.fired||(c.aimFace=null),!(c.act&&["fall","slide","dive","getup"].includes(c.act.type))){if(c.think-=t,o===c){c.gk?this.keeperBall(c,t):this.aiBall(c,t);continue}if(c.gk){this.keeperAI(c,t);continue}if(this.recv===c&&i&&i.team===s){let f=this.meet(c);c.tx=f[0],c.tz=f[1];let u=Math.hypot(f[0]-c.x,f[1]-c.z);c.want=u>1.5?c.top:Math.max(u*4,1.4);continue}if(c===n.chase){this.press(c,n,t);continue}if(c.run)if(c.run.t-=t,c.run.t<=0||!l)c.run=null;else{this.runOn(c,n);continue}if(c.role2){c.tx=c.role2[0],c.tz=c.role2[1];let f=Math.hypot(c.tx-c.x,c.tz-c.z);c.want=c.role2[2]?c.top*(f>1.2?1:.6):f>9?c.top*.92:f>3?c.jog:2.6,f<.8&&(c.want=Math.min(c.want,1.6)),!l&&f<6&&Gt(c,e)<22&&(c.jockey=1)}}}}}plan(t,e){let i=t.k,n=this.dir[i],s=this.b,a=t.pl.filter(S=>!S.off&&!S.gk),o=this.owner,l=this.flight,c=s.x+s.vx*.35,h=s.z+s.vz*.35;l?.lob&&(c=l.tx,h=l.tz);let f=new Set(this.humans.map(S=>S.ctrl)),u=this.isHuman(i);for(let S of a){let w=this.shape(S,e);S.home=w,S.role2=[w[0],w[1],0]}if(e){t.chase=!o&&!this.recv?this.best(a,w=>-this.eta(w,c,h)):null;let S=this.offLine(i);for(let w of a)w===o||w===this.recv||this.support(w,t,S);if(o&&!o.gk&&this.t-(o.gotAt||0)>.1){let w=a.filter(b=>b.run).length,A=.16+(u?.07:0)+.1*t.mental+(s.x*n>-8?.12:0)+(this.t-(this.turnover||0)<5?.22:0);w<3&&this.r()<A&&this.startRun(t,a,S,o)}return}let d=this.best(a,S=>{if(f.has(S)&&!u)return-99;let w=this.eta(S,c,h);return o&&(o.x-S.x)*n<-.8&&(w+=.75),S===t.chase&&(w-=.3),-w}),g=this.humans.find(S=>S.team===i);if(t.chase=d,g&&g.ctrl){let S=g.ctrl,w=Gt(S,s)<3.2&&(s.x-S.x)*n>-.6;(d===S||w&&!g.second)&&(t.chase=null),(d===S&&!w||g.second&&d===S)&&(t.chase=this.best(a.filter(A=>A!==S&&!f.has(A)),A=>-this.eta(A,c,h)-((c-A.x)*n<-.8?.75:0)))}let x=s.x*n,m=x<14+(t.t.press+t.press*.3)*40*this.D.press;o&&!m&&t.chase&&Gt(t.chase,s)>9&&(t.chase=null);let p=this.best(a.filter(S=>S!==d&&S!==t.chase&&!f.has(S)),S=>-this.eta(S,c-n*6,h*.8));p&&o&&!f.has(p)&&(p.role2=[s.x-n*5.5,s.z*.84+(p.z-s.z)*.12,0]);let y=a.filter(S=>S!==t.chase&&S!==p&&!f.has(S)),v=this.opp(i).filter(S=>!S.off&&!S.gk&&S!==o).map(S=>({q:S,v:-(S.x*n)-Math.abs(S.z)*.25+(S.run?12:0)})).sort((S,w)=>w.v-S.v),_=new Set,R=99;for(let S of a)this.slot(S).d<.1&&(R=Math.min(R,S.home[0]*n));for(let{q:S}of v){if(!(-(S.x*n)>-12))continue;let A=null,b=15;for(let B of y){if(_.has(B))continue;let tt=Math.hypot(B.home[0]-S.x,B.home[1]-S.z)*.6+Gt(B,S)*.55;tt<b&&(b=tt,A=B)}if(!A)continue;_.add(A);let M=-52.5*n,I=Math.hypot(S.x-M,S.z),k=J(1-(I-14)/40,.12,1),L=Pt(3.2,.9,k),P=(M-S.x)/I,G=-S.z/I,H=S.x+P*L+S.vx*.25+(s.x-S.x)*.05,q=S.z+G*L+S.vz*.25+(s.z-S.z)*.06,F=J(k*1.15+.15,.3,.95)*(u?1:[.72,.86,.96,1][this.o.diff??1]);H=Pt(A.home[0],H,F),q=Pt(A.home[1],q,F),this.slot(A).d<.1&&H*n<R-3&&!S.run&&I>26&&(H=(R-3)*n),A.role2=[H,q,S.run||k>.75?1:0],A.mk=S}}best(t,e){let i=null,n=-1e9;for(let s of t){let a=e(s);a>n&&(n=a,i=s)}return i}support(t,e,i){let n=t.team,s=this.dir[n],a=this.b,o=t.home,l=this.slot(t),c=o[0],h=o[1],f=-9,u=l.d<.1;for(let x=0;x<(u?3:6);x++){let m=x/6*6.283+t.i,p=x?u?3:6.5:0,y=o[0]+Math.cos(m)*p,v=J(o[1]+Math.sin(m)*p,-33,33);y*s>i-.6&&(y=(i-.8)*s);let _=9;for(let w of this.opp(n))w.off||(_=Math.min(_,Math.hypot(w.x-y,w.z-v)));let R=Math.hypot(y-a.x,v-a.z),S=_*.17+this.laneSafe(t,t,1,y,v)*.9-p*.05+y*s*.008-(R<7?(7-R)*.16:0)-(Math.hypot(y-t.tx,v-t.tz)>3?.16:0);S>f&&(f=S,c=y,h=v)}let d=a.x*s;if(l.d>.55&&d>28&&Math.abs(a.z)>14){let x=t.i;c=s*(52.5-6.5-x%3*3.2),h=Math.sign(a.z)*[-1.5,3,-6.5][x%3],c*s>Math.max(i,d)-.3&&(c=s*(Math.max(i,d)-.5)),t.role2=[c,h,1];return}let g=this.t-(this.turnover||-9)<4&&l.d>.3;t.role2=[c,h,g||Math.abs(c-t.x)>14?1:0]}startRun(t,e,i,n){let s=this.dir[t.k],a=e.filter(f=>f!==n&&!f.run&&this.slot(f).d>.3&&Math.abs(i-f.x*s)<16&&Gt(f,n)<42&&!this.humanOf(f));if(!a.length)return;let o=this.best(a,f=>f.d.pac*.01+this.r()*.8+(this.slot(f).d>.8?.4:0)),l=Math.abs(o.z)>16,c=l&&this.r()<.55?-Math.sign(o.z)*.45:this.r.g()*.3,h=Math.hypot(1,c);o.run={t:2.6,x:s/h,z:c/h,wait:1}}runOn(t,e){let i=this.dir[t.team],n=this.offLine(t.team),s=this.flight,a=s&&s.to===t||this.recv===t,o=t.x+t.run.x*9,l=J(t.z+t.run.z*9,-32,32);!a&&o*i>n-.3&&t.x*i>n-1.6&&(o=(n-.7)*i,l=t.z+(Math.sign(t.run.z)||1)*5),t.tx=o,t.tz=l,t.want=t.top}press(t,e,i){let n=this.owner,s=this.b,a=this.dir[t.team];if(!n){let p=this.meet(t);t.tx=p[0],t.tz=p[1],t.want=t.top;let y=this.flight;s.y>1.2&&Gt(t,s)<1.4&&!t.act&&t.cool<=0&&s.y<2.45&&!(y&&y.p===t)&&this.header(t,null);return}if(n.team===t.team)return;let o=Gt(t,n),l=(n.x-t.x)*a>-.2,c=-52.5*a,h=Math.hypot(n.x-c,n.z)||1,f=h<22,u=(.35+e.t.press*.7+e.press*.2)*this.D.press,d=f?.75:1.35,g=(c-n.x)/h,x=-n.z/h;if(t.tx=n.x+g*d+n.vx*.32,t.tz=n.z+x*d+n.vz*.32,t.want=o>3?t.top:J(o*2.6+1.5,2,t.top),o<4&&l&&(t.jockey=Math.hypot(n.vx,n.vz)<5?1:0),n.hold){t.want=2,t.tx=n.x+a*-9;return}let m=Gt(t,s);if(!t.act&&t.cool<=0&&m<1.35){let p=(s.speed()>0&&Math.hypot(s.x-n.x,s.z-n.z)>.75?7:2.7)*u*i*(this.behind(t,n)>.5?.25:1)*(this.isHuman(n.team)?1:.8);this.r()<p&&this.poke(t)}else!t.act&&m<2.6&&m>1.5&&this.behind(t,n)<.35&&this.r()<.32*u*i*(Math.hypot(n.vx,n.vz)>6?3:1)&&!(f&&this.r()<.8)&&this.slide(t)}threat(t,e,i){let n=t*this.dir[i],s=Math.hypot(52.5-n,e);return Math.exp(-s/17)+n*.0052+.28}aiBall(t,e){let i=t.team,n=this.dir[i],s=this.b,a=this.sides[i],o=this.t-(t.gotAt||0);if(t.act&&!t.act.fired)return;let l=this.nearOpp(t,7),c=l?Gt(t,l):7;if(t.think<=0&&this.canKick(t)&&Gt(t,s)<1.15){t.think=.11+this.r()*.11+(this.isHuman(1-i)?this.D.react*.6:0);let u=Math.hypot(52.5-t.x*n,t.z),d=this.xg(t.x,t.z,i),g=0;for(let w of this.opp(i))if(!w.off&&!w.gk){let A=n*52.5-t.x,b=-t.z,M=Math.hypot(A,b),I=((w.x-t.x)*A+(w.z-t.z)*b)/M;I>.3&&I<Math.min(M,9)&&Math.abs((w.x-t.x)*b-(w.z-t.z)*A)/M<.55+I*.03&&g++}let x=d*(g?.45:1)*(.7+re(t.d.sho)*.5);if(u<30&&(x>.085||x>.024&&this.r()<.15+o*.03+(c<2.5?.05:0)||u<9)){let w=this.sides[1-i].pl[0],A=w.z*1>t.z*3.66*.1/3?-1:1,b=A*(.62+this.r()*.34),M=u>14&&u<24&&this.r()<.35?"finesse":this.r()<.3?"low":Gt(t,w)<7&&Gt(w,{x:n*52.5,z:0})>4&&this.r()<.3?"chip":"normal";return this.startKick(t,"shot",()=>this.shoot(t,b,J(.25+this.r()*.4+u*.006,0,.85),M),Math.atan2(n*52.5-t.x,b*3.66-t.z))}let m=this.threat(t.x,t.z,i),p=Ee(3.4,1.1,c),y=null,v=-9,_=0;for(let w of this.mates(i)){if(w===t||w.off)continue;let A=Gt(t,w);if(A<4||A>46||w.x*n>this.offLine(i)+.2&&w.x*n>s.x*n)continue;let b=this.laneSafe(t,w),M=this.nearOpp(w,8),I=M?Gt(M,w):8,k=Ee(1,5,I),L=b*(.42+.36*k)+(this.threat(w.x,w.z,i)-m)*1.9-A*.0045-(w.gk?.3:0)-(this.last2===w?.07:0);if(b<.3&&(L-=.8),L>v&&(v=L,y=w,_=0),w.run||this.slot(w).d>.75||this.recvRun===w){let P=this.runDir(w),G=1.15,H=J(w.x+P[0]*w.top*G,-52.5+3,52.5-3),q=J(w.z+P[1]*w.top*G,-32,32),F=9;for(let mt of this.opp(i))mt.off||(F=Math.min(F,this.eta(mt,H,q)));let B=this.eta(w,H,q),tt=this.laneSafe(t,w,1.25,H,q),at=tt*.62+J((F-B)*.6,-.8,.45)+(this.threat(H,q,i)-m)*2-A*.004;at>v+.03&&A<34&&(v=at,y=w,_=1)}}let R=t.x*n;if(R>29&&Math.abs(t.z)>13){let w=this.mates(i).filter(A=>A!==t&&!A.off&&A.x*n>52.5-17&&Math.abs(A.z)<11);if(w.length&&this.r()<.2+w.length*.13+p*.3){let A=w[this.r.i(w.length)],b=J(A.x+A.vx*.8+n*1.2,-52.5+4,52.5-4),M=A.z+A.vz*.8;return this.startKick(t,"lob",()=>this.lob(t,b,M,A,{cross:1,ang:.36+this.r()*.2,h:1.6,curl:-Math.sign(t.z)*n*28}),Math.atan2(b-t.x,M-t.z))}}let S=1.02-a.t.poss*.06-p*.42-Math.min(o*.17,.5);if(y&&v>S){let w=y;if(_){let A=this.runDir(w);return w.run={t:2.2,x:A[0],z:A[1]},this.startKick(t,"pass",()=>this.pass(t,w,{through:1,dir:A,pow:.45}),Math.atan2(w.x+A[0]*5-t.x,w.z+A[1]*5-t.z))}return this.startKick(t,"pass",()=>{this.last2=t,this.pass(t,w,{})},Math.atan2(w.x-t.x,w.z-t.z))}if(p>.75&&R<-22&&(!y||v<.12)){let w=this.best(this.mates(i).filter(A=>!A.off&&!A.gk&&A!==t),A=>A.x*n);return this.startKick(t,"lob",()=>this.lob(t,J(t.x+n*42,-52.5+4,52.5-4),J(t.z*1.2,-31,31),w,{ang:.7}),n>0?Math.PI/2:-Math.PI/2)}if(c<2.2&&l&&this.behind(l,t)<.4&&t.d.dri>78&&this.r()<.1){let w=Math.atan2(l.x-t.x,l.z-t.z)+(this.r()<.5?1:-1)*1;this.skill(t,"burst",[Math.sin(w),Math.cos(w)])}}if(t.dt_=(t.dt_||0)-e,t.dt_<=0){t.dt_=.16;let u=0,d=-9,g=t.x*n;for(let x=0;x<14;x++){let m=x/14*6.283,p=Math.sin(m),y=Math.cos(m),v=t.x+p*6,_=t.z+y*6;if(Math.abs(v)>52.5-1||Math.abs(_)>33)continue;let R=(this.threat(v,_,i)-this.threat(t.x,t.z,i))*3.6+p*n*.22;for(let S of this.opp(i)){if(S.off)continue;let w=S.x+S.vx*.3-t.x,A=S.z+S.vz*.3-t.z,b=Math.hypot(w,A);if(b>11)continue;let M=(w*p+A*y)/(b||1);M>.1&&(R-=M*Ee(11,1.5,b)*(S.gk?.4:.95))}R+=.16*(p*t.vx+y*t.vz)/6,R>d&&(d=R,u=m)}t.da=u,t.space=l?c:9}let h=t.da||0;t.dirx=Math.sin(h),t.dirz=Math.cos(h);let f=t.space>5.5;t.want=t.gk?3:f?t.top*(t.x*n>-10?.97:.75):t.jog*.92,c<1.4&&l&&this.behind(l,t)>.6&&(t.shield=t.d.phy>75?.6:0)}aiFirstTime(t){let e=this.b,i=t.team,n=this.dir[i],s=Math.hypot(52.5-t.x*n,t.z);if(this.flight?.p===t)return!1;if(e.y>1.25)return this.header(t,null),!0;if(s<17&&Math.abs(t.z)<11&&this.r()<.62){let a=this.sides[1-i].pl[0];this.own(t),e.y=Math.min(e.y,.5);let o=(a.z>0?-1:1)*(.45+this.r()*.4);return this.startKick(t,"shot",()=>this.shoot(t,o,.3+this.r()*.35,this.r()<.5?"low":"normal",1),void 0,1),!0}if(-(t.x*n)>52.5-17&&this.flight&&this.flight.team!==i&&this.nearOpp(t,4)){this.own(t);let a=this.best(this.mates(i).filter(o=>!o.off&&!o.gk&&o!==t),o=>o.x*n);return this.startKick(t,"lob",()=>this.lob(t,J(t.x+n*34,-52.5,52.5),J(t.z*1.6+this.r.g()*5,-32,32),a,{ang:.75}),void 0,1),!0}return!1}celebrate(t){let e=this.cele,i=e.p,n=this.st;for(let s of this.all)if(!s.off)if(delete s.dirx,delete s.dirz,s.aimFace=null,s.jockey=0,s.stance=0,s===i){let a=Math.hypot(e.cx-s.x,e.cz-s.z);!e.did&&(a<7||n>3.2)&&(e.did=1,this.setAct(s,{type:e.kind,dur:3,lock:2.8,slow:e.kind==="knees"?0:e.kind==="arms"?.8:.1,noLook:1})),s.tx=e.cx,s.tz=e.cz,s.want=e.did?1:7.4}else if(s.team===i.team&&!s.gk){let a=s.i*1.3;s.tx=i.x+Math.sin(a)*1.5,s.tz=i.z+Math.cos(a)*1.5,s.want=n>.5?6.4:0,Gt(s,i)<2.4&&!s.act&&this.r()<.02&&this.setAct(s,{type:["fist","cheer","arms"][this.r.i(3)],dur:2,lock:1.5,slow:.4})}else{let a=this.shape(s,0);s.tx=a[0],s.tz=a[1],s.want=n>2?1.6:0}}autoSubs(){let t=this.minute();for(let e of this.sides){if(this.isHuman(e.k)&&!this.o.autoSubs||t<55||this.subs[e.k]<=0)continue;let i=this.best(e.pl.filter(s=>!s.off&&!s.gk&&s.stam<.5&&!s.sub),s=>-s.stam);if(!i)continue;let n=e.bench.filter(s=>s.role!=="GK").sort((s,a)=>(a.role===i.d.role)-(s.role===i.d.role)||a.ovr-s.ovr)[0];n&&this.sub(e.k,i.i,n)}}sub(t,e,i){let n=this.sides[t],s=n.pl[e];if(this.subs[t]<=0||!n.bench.includes(i)||s.off)return!1;this.subs[t]--,n.bench.splice(n.bench.indexOf(i),1);let a=s.d;return s.d=i,s.sub=1,s.stam=1,s.yellow=0,s.base(),this.emit("sub",{team:t,out:a,in:i,p:s}),!0}},S0=r=>!isFinite(r.x+r.z),rh={pass:1,shot:1,lob:1};var w0={x:0,z:0,sprint:!1,finesse:!1,jockey:!1,lb:!1,skill:null,pressed:{},released:{},held:{}},fs={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyP:"sprint",ShiftLeft:"sprint",ShiftRight:"sprint",KeyM:"pass",KeyJ:"shoot",KeyL:"lob",KeyI:"through",KeyQ:"switch",KeyO:"low",KeyK:"jockey",KeyN:"tackle",KeyR:"drag",KeyF:"finesse",KeyH:"skill",KeyY:"lb"},T0=["pass","shoot","through","lob","switch","sprint","skill","tackle","drag","finesse"],ah=r=>r==="ShiftLeft"?4:r.startsWith("Arrow")||r==="ShiftRight"?2:1,qr=class{constructor(t){this.k={},this.lat={},this.t={x:0,z:0,b:{}},this.used="key",this.on=!1,this.ui=null,this.root=t,this.gp={},this.kd=e=>{if(!this.on)return;let i=e.code;if(this.typing)return;if((fs[i]||["Escape","Enter","Space","Tab","Backspace"].includes(i))&&e.preventDefault(),e.stopImmediatePropagation(),e.repeat){this.ui&&fs[i]&&"udlr".includes(fs[i])&&this.ui(fs[i]);return}this.used="key",this.any=1;let n=fs[i];n&&(this.k[n]=(this.k[n]||0)|ah(i),this.lat[n]=1),this.ui?n&&"udlr".includes(n)?this.ui(n):i==="Enter"||i==="Space"||i==="KeyM"?this.ui("ok"):(i==="Escape"||i==="Backspace"||i==="KeyL")&&this.ui("back"):i==="Escape"?this.menu=1:i==="KeyT"&&(this.camKey=1)},this.ku=e=>{if(!this.on)return;e.stopImmediatePropagation();let i=fs[e.code];i&&(this.k[i]=(this.k[i]||0)&~ah(e.code))},this.bl=()=>{this.k={}},window.addEventListener("keydown",this.kd,!0),window.addEventListener("keyup",this.ku,!0),window.addEventListener("blur",this.bl)}dispose(){window.removeEventListener("keydown",this.kd,!0),window.removeEventListener("keyup",this.ku,!0),window.removeEventListener("blur",this.bl)}pads(){try{return[...navigator.getGamepads?.()||[]].filter(t=>t&&t.connected&&t.buttons.length>9)}catch{return[]}}poll(){for(let t of this.pads()){let e=this.gp[t.index]||(this.gp[t.index]={}),i=o=>t.buttons[o]?.pressed,n=t.axes[0]||0,s=t.axes[1]||0,a={ok:i(0),back:i(1),u:i(12)||s<-.6,d:i(13)||s>.6,l:i(14)||n<-.6,r:i(15)||n>.6,start:i(9),sel:i(8)};for(let o in a)a[o]&&!e[o]&&(this.used="pad",this.any=1,this.ui?this.ui(o==="start"?"ok":o):o==="start"?this.menu=1:o==="sel"&&(this.camKey=1));this.gp[t.index]=a}}source(t,e=0){let i={prev:{},idx:e,kind:t,rs:0},n=this;return i.read=()=>{if(!n.on||n.ui)return i.prev={},{...w0};let s=0,a=0,o={};if(t!=="pad"){let f=n.k;s=(f.r?1:0)-(f.l?1:0),a=(f.d?1:0)-(f.u?1:0);let u=Math.hypot(s,a);u>1&&(s/=u,a/=u);for(let g of["pass","shoot","through","lob","switch","sprint","finesse","jockey","skill","lb","low","tackle","drag"])o[g]=!!f[g]||!!n.lat[g];n.lat={};let d=n.t;(d.x||d.z)&&(s=d.x,a=d.z);for(let g in d.b)d.b[g]&&(o[g]=!0,g==="shoot"&&(o.tackle=!0),d.b[g]===2&&(d.b[g]=0))}let l=null;if(t!=="key"){let f=n.pads()[e];if(f){let u=p=>f.buttons[p]&&(f.buttons[p].pressed||f.buttons[p].value>.35),d=f.axes[0]||0,g=f.axes[1]||0,x=Math.hypot(d,g);if(x>.22){let p=Math.min(1,(x-.16)/.76)/x;s=d*p,a=g*p,n.used="pad"}o.pass=o.pass||u(0),o.lob=o.lob||u(1),o.shoot=o.shoot||u(2),o.through=o.through||u(3),o.switch=o.switch||u(4),o.sprint=o.sprint||u(5)||u(7),o.low=o.low||u(6),o.jockey=o.jockey||u(6),o.finesse=o.finesse||u(11),o.drag=o.drag||u(10);let m=Math.hypot(f.axes[2]||0,f.axes[3]||0)>.6;m&&!i.rs&&(l="burst"),i.rs=m}}let c={},h={};for(let f of T0)o[f]&&!i.prev[f]&&(c[f]=1),!o[f]&&i.prev[f]&&(h[f]=1);return c.skill&&(l="burst"),i.prev=o,{x:s,z:a,sprint:!!o.sprint,finesse:!!o.finesse,jockey:!!o.jockey,lb:!!o.lb,skill:l,pressed:c,released:h,held:o}},i}};var Yr=class{constructor(){this.vol=1,this.mus=1,this.ex=.15}start(){if(this.c){this.c.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;this.m=e.createDynamicsCompressor(),this.m.threshold.value=-14,this.g=e.createGain(),this.g.gain.value=this.vol,this.m.connect(this.g).connect(e.destination);let i=e.sampleRate*4,n=this.nz=e.createBuffer(2,i,e.sampleRate);for(let o=0;o<2;o++){let l=n.getChannelData(o),c=0,h=0,f=0;for(let d=0;d<i;d++){let g=Math.random()*2-1;c=.997*c+g*.03,h=.963*h+g*.12,f=.57*f+g*.3,l[d]=(c+h+f)*.42}let u=4e3;for(let d=0;d<u;d++){let g=d/u;l[d]=l[d]*g+l[i-u+d]*(1-g)}}this.crowdNodes();let s=e.sampleRate*1.8|0,a=e.createBuffer(2,s,e.sampleRate);for(let o=0;o<2;o++){let l=a.getChannelData(o);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/s,3)}this.rv=e.createConvolver(),this.rv.buffer=a,this.rg=e.createGain(),this.rg.gain.value=.22,this.rv.connect(this.rg).connect(this.m)}crowdNodes(){let t=this.c;this.cg=t.createGain(),this.cg.gain.value=0,this.cg.connect(this.m),this.cr=[];for(let[e,i,n,s]of[[260,.7,.9,.83],[620,1.1,.75,1],[1150,1.4,.42,1.13],[2600,.8,.16,.91]]){let a=t.createBufferSource();a.buffer=this.nz,a.loop=!0,a.playbackRate.value=s;let o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=e,o.Q.value=i;let l=t.createGain();l.gain.value=n,a.connect(o).connect(l).connect(this.cg),a.start(0,Math.random()*3),this.cr.push({b:o,G:l,f:e,g:n})}}crowd(t,e,i){if(!this.c)return;let n=this.c.currentTime;this.ex+=(e-this.ex)*Math.min(1,i*(e>this.ex?5:.7));let s=this.ex;this.cg.gain.setTargetAtTime(t?.16+s*.62:0,n,.12),this.cr.forEach((a,o)=>{a.b.frequency.setTargetAtTime(a.f*(1+s*.32+Math.sin(n*(.31+o*.17))*.05),n,.15),a.G.gain.setTargetAtTime(a.g*(1+(o>0?s*.7:0)+Math.sin(n*(.9+o*.37))*.12),n,.1)}),t&&n>(this.nextCh||0)&&(this.nextCh&&s<.6&&this.chant(),this.nextCh=n+14+Math.random()*16)}tone(t,e,i,n,s="sine",a,o){let l=this.c,c=l.createOscillator(),h=l.createGain();c.type=s,c.frequency.setValueAtTime(t,e),o&&c.frequency.exponentialRampToValueAtTime(o,e+i),h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(n,e+.004),h.gain.exponentialRampToValueAtTime(8e-4,e+i),c.connect(h).connect(a||this.m),this.rv&&!a&&h.connect(this.rv),c.start(e),c.stop(e+i+.05)}noise(t,e,i,n,s,a="bandpass",o){let l=this.c,c=l.createBufferSource(),h=l.createBiquadFilter(),f=l.createGain();c.buffer=this.nz,h.type=a,h.frequency.setValueAtTime(i,t),o&&h.frequency.exponentialRampToValueAtTime(o,t+e),h.Q.value=n,f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(s,t+.005),f.gain.exponentialRampToValueAtTime(8e-4,t+e),c.connect(h).connect(f),f.connect(this.m),this.rv&&f.connect(this.rv),c.start(t,Math.random()*3),c.stop(t+e+.05)}chant(){let t=this.c,e=t.currentTime+.05,i=104+Math.random()*16,n=60/i,s=[[0,0],[1,0],[2,3],[3,5],[4,3],[5,0],[6,-2],[7,0]],a=196*(Math.random()<.5?1:.89);if(Math.random()<.4){for(let l=0;l<3;l++)for(let c of[0,1,2,2.5,3,4,4.5,5,6,6.5])this.clap(e+(l*8+c)*n*.5,.16);return}for(let l=0;l<2;l++)for(let[c,h]of s)for(let f=0;f<7;f++){let u=t.createOscillator(),d=t.createBiquadFilter(),g=t.createGain(),x=e+(l*8+c)*n+Math.random()*.07,m=n*.92;u.type="sawtooth",u.frequency.value=a*Math.pow(2,h/12)*(f%3===2?.5:1)*(1+(Math.random()-.5)*.035),d.type="bandpass",d.frequency.value=520+Math.random()*160,d.Q.value=2.2,g.gain.setValueAtTime(0,x),g.gain.linearRampToValueAtTime(.017,x+.09),g.gain.setValueAtTime(.017,x+m*.7),g.gain.linearRampToValueAtTime(0,x+m),u.connect(d).connect(g),g.connect(this.rv),g.connect(this.m),u.start(x),u.stop(x+m+.1)}}clap(t,e){for(let i=0;i<4;i++)this.noise(t+Math.random()*.05,.06,1300+Math.random()*700,1.2,e)}kick(t){if(!this.c)return;let e=this.c.currentTime,i=Math.min(1,.16+t/32);this.tone(150+t*2,e,.09+t*.002,i*.9,"sine",null,52),this.noise(e,.035,1900,.8,i*.7),t>18&&this.noise(e,.09,420,.8,i*.8)}touch(){if(!this.c)return;let t=this.c.currentTime;this.tone(125,t,.05,.1,"sine",null,70),this.noise(t,.02,1500,1,.07)}bounce(t){if(!this.c)return;let e=this.c.currentTime;this.tone(110,e,.07,Math.min(.35,t*.035),"sine",null,55)}post(){if(!this.c)return;let t=this.c.currentTime;for(let[e,i]of[[523,.32],[1240,.2],[2210,.12],[3310,.06]])this.tone(e,t,.9,i);this.noise(t,.05,2500,1,.5)}net(){if(!this.c)return;let t=this.c.currentTime;this.noise(t,.42,3800,.6,.5,"bandpass",900),this.noise(t+.03,.2,1500,1,.3)}slide(){this.c&&this.noise(this.c.currentTime,.5,900,.5,.28,"bandpass",300)}thud(t=.5){if(!this.c)return;let e=this.c.currentTime;this.tone(95,e,.14,t*.7,"sine",null,42),this.noise(e,.07,600,.8,t*.5)}whistle(t=1,e){if(!this.c)return;let i=this.c.currentTime+.02;for(let n=0;n<t;n++){let s=n===t-1&&e?.85:.24,a=this.c,o=a.createGain();o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.16,i+.02),o.gain.setValueAtTime(.16,i+s-.04),o.gain.linearRampToValueAtTime(0,i+s),o.connect(this.m),o.connect(this.rv);for(let l of[2380,2950]){let c=a.createOscillator(),h=a.createOscillator(),f=a.createGain();c.frequency.value=l,h.frequency.value=34,f.gain.value=95,h.connect(f).connect(c.frequency),c.connect(o),c.start(i),h.start(i),c.stop(i+s),h.stop(i+s)}i+=s+.11}}ui(t){if(!this.c)return;let e=this.c.currentTime;t==="ok"?(this.tone(520,e,.09,.12,"triangle"),this.tone(780,e+.05,.13,.12,"triangle")):t==="back"?this.tone(360,e,.1,.1,"triangle",null,260):this.tone(640,e,.045,.06,"triangle")}music(t){if(!this.c)return;if(!t){clearInterval(this.mt),this.mt=0,this.mg&&this.mg.gain.setTargetAtTime(0,this.c.currentTime,.3);return}if(this.mt)return;let e=this.c;this.mg=e.createGain(),this.mg.gain.value=0,this.mg.gain.setTargetAtTime(.5*this.mus,e.currentTime,.8),this.mg.connect(this.m);let i=0,n=e.currentTime+.1,s=60/118/4,a=[[0,3,7,10],[-4,0,3,7],[3,7,10,14],[-2,2,5,10]],o=h=>220*Math.pow(2,h/12),l=this.mg,c=(h,f,u,d,g)=>{let x=e.createBufferSource(),m=e.createBiquadFilter(),p=e.createGain();x.buffer=this.nz,m.type=g||"highpass",m.frequency.value=u,p.gain.setValueAtTime(d,h),p.gain.exponentialRampToValueAtTime(.001,h+f),x.connect(m).connect(p).connect(l),x.start(h,Math.random()*3),x.stop(h+f+.02)};this.mt=setInterval(()=>{for(;n<e.currentTime+.25;){let h=i%16,f=i/16|0,u=a[(f>>1)%4],d=n;if(h%4===0&&this.tone(120,d,.22,.55,"sine",l,42),h%8===4&&c(d,.16,1500,.35,"bandpass"),h%2===0&&c(d,h%4===2?.09:.035,7e3,.12),[0,3,6,10,13].includes(h)&&this.tone(o(u[0]-24),d,.2,.3,"triangle",l),f%8>1&&[0,3,6,8,11,14].includes(h))for(let g of u)this.tone(o(g),d,.17,.035,"sawtooth",l);if(f%8>3){let g=u[(i*5+f%3)%4]+12;i%3!==1&&this.tone(o(g),d,.14,.05,"square",l)}n+=s,i++}},60)}};var oh="data:font/woff2;base64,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";var lh="data:font/woff2;base64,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";var ch="data:font/woff2;base64,d09GMgABAAAAAFzkABEAAAAA2lQAAFx/AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoE6G6oyHIl2BmAAhQ4IgSAJnBURCAqCvBSCjBILhCIAATYCJAOIQAQgBYRaB4h2DIFWG/6+B/DmidbSm1UlGOFfFjMbUYPz6MenOMg44cZww8YxQLDyWfz/n5GcyBjgY9v+a2YFSzvMWZXOzqIZWDsK0yiYVu7ubnRNnJ1IMgKLetFMeVmF9bR8W9yoQBuLbvl56N43apylB6Tepw2Tqf01Vp4dpoTxNp0zYEpUTjG7sEVQ8vPd2BwwzMFms01hI3SMMf/EpBZ1qFRVvEgrw/q5Qj6D/T8eJmMjOA5c5KE/ubyKryjxdFiEvsetAmPXQ9RYderleb611/tm/yYlZAXsWMiyUBWW2KHG46uq2CFaIJvMz/Pb/HPue0QL1sR6IkZjZHxXSRhYYMUi4i8i/fu6dBWuOmR4mtMnd++dR05iJBATLAKBoEkICVAsQtCAByhdqUENSsWo/Zb6xGg7l07sy7Yv7cS00277dthchQAq2qlWamYS6krXq7nrj993i7tUH8P/X8+5j5AVHiVAheior7DBhegkFquwCI3i/f0rp/57V+m6q6dklcitSghKVIa59wNe4+lNqzUF2Biigsug2J9h7jVrP/ykRIooM5mcuKxxWyB4qKr6jfwNDuAmcHHNhPVzbo7wgbEDTA+hHKs307e7Z+a93b2D/8QdABrrQAfctwfQyKDwZQ4LGnAZUSeXoVbWZEpSKhKDUKkPFSuI/Y/N9f8noaiQhAwiIqggCPY6Y2zTmvN6Wb3V4r7dr5ttrbvvf9pSLio7qMBTfvhmN0CGDeko4fWF9IOSb31FfUWZUVc9yQzP436/nelX3J9eRG0jEkrwCI1aoHDbj4lYTTEdPI915Eu8ZFqPFnSn8C+g8w06tYCAoYBt/k00VmASkppdP9d7sR/wqMTKtMIFyjC+dtfuTt0mm/uE4wvCtcIEXm7eB07nUoT/31R723cHgARQP3A2RfBHarO+Uyvpx1i6c+U6zrz3BjNv3gzSABASKRIUvSRIBYBKBKU1BoB0QJB/D4O0IWR9p0QCEleEVqu00oaoXcccu9Q0v3VVumhd5rJ1Xfq4cmV4vt+bs3l7uJR+U6raiaQKiUIyX65R0a0cHlU9SnM7UUwcXa5QDE51TZcIiUNJiP86kTdgBxjAc03p9WMwQDehSmfSSk1LeFOCRgKQXYSdrG+hz69z0hOru329vSQ99pjXa5AgIQQJrkgQEXt/ln0srRYFTbo3FgLIzutKP8ZW/889uSwTY0MkagZEbv+f9tO+wWhKey1GBREQKUKXlL3PAw1sIy9exGRZe9izEmAWwACoCx8BCgISkcD/uXdD40MilpA1BlLwgvyEQGHCoAiJUIpUKEMOlGcgNFgRVKYcMqiB6tRBDZqhFqMQt9xC3HEHuuc+9NBD6J13UJcuVAADVGjkAAWBfsLUIZs/y+oBDj+2NRUgRgOqCQVRWOzuQUFjH/2hqgJCDvwvezn4un/Lna6KgrPIJAbfVkCwh5/UT71C4KC5xNgFILiQUQLUixCXioonJQfdOJBBT+809Po6oDY6vdrfJX1rdlG9/JXPDWCQRjZykY9ClAAbtFtBux6060C7ArSLQDsHYutSbcRCNrDjRrRjB1ZNEQ2roasLCDpv/enlAE2+hND9EvpO1vzm/iH0BfS5BZ4wH2bMe5O+29Fz6PVaDKwCq9Ar246hh9C9sN2cxfgMuiqUg/7l6AjaV9Bpxok1HRMRNLDmlqPFaCFqrzYjqkUVIDMp8gLkf8hvh4j8CFYh3yCfIR8gbyGvIP9E/oY8gzwGPGjeDezWsP8Mci1ySmxR7ACwG22NonvB3JT0rUNWIuOS78QQ0gukzLar1ngKg876upEwUr2ysjd4IN9VBlah2kL0cpbNgIBIEKJAHBH9Bzf6XAR5hVmMifBbPuTV/E+6140udabjHWxPr4A2cysMX/9kbGWLmwvMYHNtvUnQo2MBJjAW3hDChkQVKGGw5UOW256F0NNNBOLxGysuRIs/CkvcP8bvIi+00QMCZ4XDCycsH804F4STVgQMPyMRtlu2nXN4iahlhfvAKSoXQPYFvjNWDoTIgnZ8XSbY5YdBg9H7fDuRlDzCVYipeVT3/OfcBs7OYmkcMlBvIdf0o7w0E/aeLqgzeINchdnzMVJPyCtAC0tjz/TXC/IqaMWP0ZyOKY/P+QSu7hrpNcbPQqdKdpca3NZ55pntcgcL8fGcN3mlDDqTp6Ocw8a41QV1By9q1fnXGcixBAwX+mReKZnZABzMkKPEGx9CCSeGLHrSm4Ejg+bIrK36HFH4eywp4kQI4sudgt17xaz6Wli95DnvQfa7o4AM45naRCSlpb9Ot/weLHfWgPehdzhkvi4eBYVAhp82pAT9WKeBVQTSOo44RjtWOl4JjZNw5uaLhxwguOj+ivbQFRMjcUeDsizVOCxALN340PbE9LUzEES5SeJOMLy7Fwai+Jdjf8sKqL+nEKBXbdJKGidc5HBsLL3yx5+YrdbzP9MpG5z8Zosdt75y2KJawvxMvpP+iaadL//i9GUb8Onwo4Z+2aK6DodccMllN9xEtLBfgEf4Pb+MiJhkSRkpKzLWooSDKOYosjH9HArOiajknuvJi4Q3ooyvKKESzfg/eRQqDBEhEiVaNFqMJHwpcrDkvkSRvPlpgwwmoFaMRa/EsFJEWpkoUC4KVYgyhvlFjGpI1arD1aBpZc0saW64EURGirROkeVnKze4BPARbB0icUhkuyBSLom0y5zVngFE0hqvxa8eDSJm0sOQqhpfGCeOwg+RYjvXhPLD0uJFIh2eS+jjjGdlGRf2UGEBtYixCPN2jx2tmbzIxFf9xMGCroIiU5ImlbsHCFzUPGvxDf3ocQZnSmnHtj/Rao4EuYsWI1aceAkSJU/KRuly5flHvv4xa6ymoaVToFBR2DqydHJqiFM2aPzSSJ1+1g9CWAguGboURCvxrDNj06n4WqBlZK3Capg3x3fbhHpMifXRLFwuWWRbGn9CPZZQJHGUkUvXeX8FD/cEBmVUXbiMHZfN8BTDa+viK6yPWomJHRKBkS3cU1r5tnKsuVR1g4ZF8SLbb+GA/C/7O5wiAKlEc4ErbWfusojnmhANTQ7IO/UU5ScrN74zLjRUp8lkr4XqGh9BIxA/M248X+Uh9zN0SKrJ2FzzQVcE7Dbx+Y+CWJvfZaRkcOykDkwgG8VaUR1VZiDLrZoqsnJUqL0jRWyyA6Bvfu4F3NTtNs6iWxVY39FulCPjrAH2vs2mXNixZSQsfbn8lOWUnrRoVHZNTi33VFsL76nNE3RfPDBJPHgNeDHvOFnjBvSCXI3xU2alq8/mQ/vGV7bIKHS4xT6fClsbEQRNyz+VbuUVJwPKl+zA6GySIsFM/jwOFPv3SbKyIRucTZzhggKH9gS1k/xInuOnvfNgXNwOIHOIObJgbHK4ZMFgsg3jAunRTwmXlHcEFFQoXSaZZoIek/SYoMcUc5dOOzuBKZzdFOgz7cQcbh/wz3ZhGqPDzCAaqUOmCy2CJXIatFzJMJ8YvVTQX9+j0JCUG1WUiSZKU3FOIlRpFynS+zO4zBStaU3HrUqCVSd6yAQTZawEzXbkfINpdyW0OTfNnJqQfkBGHebFp8kiFJkTDTu02sjzanMhxUfOL7h4+IR13+7+IWVNyYUrN+48efPhSyVCrgpG9Zp3z18UxynMJL9pGJkTheOvwKuUuZRRqYs06TJkypIth5qGlk6BQkWKR/mMzu0dXd5fxMXd7mqhO7q2YwkbBxcPn6AX1j9E9SlxJCZSyJizYMkq1lHvsAPMkIJzlIe4iCs37jx5xVt8535jVJuJ3o2UnUhFmnQZMmXJljNyN5E3GINGDCZqaGjpFChUlGKiD1NCSofK5uVDFVMMmzDuSyWqVKtZa/eobtQPNGxpRFOabYYPM0L9yN1oW1v79dD26twBP5mh8C2xhQJrgHuMRCwUqWMvqaiguwfCYzsv0x2+jTspGqpRulscu92RCKGuKmvKG3Vky5WVsC3igGq3d6lIwEJuXI411inaJEBv3c8MddR+u2y13krzzTJLf3OcEZrU0BggH5IaZ7wJJppksimmmmaV1dbbYKNWhzxGjF9oisc/nwJ0LBizZGgpeysg1DoPagUMClUphuPGkXUPHdoqVgmq3OKtKbuCFbEquD8e/bHp1IeyK859dDP2hm+TGXM/ju9ROeLj/BslX/94wujx4mY25sV9pu7L4utcHBLWHLnwESw6J3tmvexAyVuQKJD1McTL9px5CRQJX6MJWbCj4ClAxOVrFAFztpx48Bd+eYbgk5FzcVclDOS8FX1dyoYbP6Ef8xbOxX2Y6caV73sk5ru+3IiHz0vo+xvKsePN/z/sCuH2JfWjvkiNmxcN2jJcy3IWModpS2nCz7XlVThq59frLWEL9P68THVnACFCCAcWBAqEhl3ENutBASsX94NhXcqdZ9ugv7hpNX0tINlhYL5JjFyhcsNIQkFstDHHkSyw0CKLLbHUMsutsLLcUJpSNPWQrl5jrXWjepVNNn/MFcmgRNamAxH7YB5Wq2KkHksPvpTkzIB8oZG0My2j6MtI6Y3n983wDUUM0ILINwIl1wDDD/NVZZgODdTmDaj5tl77Cl91Lj6XYtdvs27x6eYDXW2FK34KyXYCDho+VCousBILwG5ZmbjKZsjo1iL6+8zbOnQ1CxYyi4OJONY0syvLKT9cLgc5hyZxbOjV0QATkQXN/BocSizhUTOeeyvMwV9mOCiuqIFmS34xwrG5+X3R2fhgVAXl+PVZKTMZzqs+Afk8p/Ttgrft9pWy95uEvjASTHuf+mJhoLM83BTAC4DSkg5gSpUc8NUjUFCkSxNft6V9Z5MDA/kJN4wJ6ySu447frbvzQIqmeJTzFAtGzjgwCsaVCWQimCS7FcUKmcLShAADMVQiLM8/8dtr0AZUQ3Ffbc50Y+zeP4AJ5+iKgYR9LVXxzdm72QR1tV2kKwA93+0K+PyXRX95sMQK7c/P7126dxYQYBWw2y2Qy833LuasTzKnm+WHa2O3Gw66572PbjriqAMea9epzSE77PTScy/s9QFNSERCyoq1bmw4cMRwoqDkzZcfFX8BQoUJFyHKCYed9NbZhBAtWYo0GekZ1jebA+4C+qQMN97x+iT2/3vsmF+Oe+O2Pe544K6HfvscAXwx2hWvnfI1Ivjula22xYV3PtkXD7YY46rt/vO/DlwsbHwcPAJilmTMWbAnZ8uOGWfuXLjy5OYpDyECBQkWyUeFeDFiJYqTIEmqHJmyZOujh556STdEAQ2tIjrPFKpRqUq1RiWaeCn21x9dYcMll51zwUXnvRtjyI/gngOlNf1dmH23Q1YAmvYFXAIoO8Y78UHO+saDnE8EjrUDlPvHAqjp5Oh+3MMTmX4siFH3fqnL68XfVt5fUNr4F+M9P1Tg/Qmwu/dUH356jndYfwszpPdeiSOepmVO+qnsGmsJHxH2MiiAhMFVRGDQzCpiiBVbUQK6fWn1zILrM0uE4DJe7bscT+6J+XUOEidmP3aUb+cFT0wwOFbGS3aXW9ja4u4SBjniSlazBskzEp79nhZbMV0k50jJHD1KTmQrcE/WoAP/11IuP0tdKYfTIdUjbymFTn75mbhJH+6h59sHJjxhztuD8zdFBt2xYz0qXZJJ6Ot9dPS/dTBDetcOkMYCrwcIutYWpmgaD6oTTYiDhFPCqyfcHZhlNROFcn75Ip5wmaLt50SRTrWLSpSqYiA9HrQpTisqwBCUI3Zgiq1nyh3T7oy1kz1NRVXqEqLM5lTnAIMXbZhF4H/jVJq2m0q1midPpOD/7zRzfzqmXHZ8aE2cqBe1CooHj7pRjjKj3VVMgRn2CmBto/S6GXcCwrFEJO5mRH2cqbomMwDPuYzTE1k6pXwmRaPACoPdw2komRXh0N215oN0uzkZhFQCpYhdlCNwq1PUopN5GDy9rGWwQyG3OKWwGQNK46GThFj1ApStEcPL2ts+XZLJo9ZbI1bvWtrMQMYTR/zW3F2RY9UASYPvppHbuDuVcBe8cr5q6EzqiWz2ihNZ+hS1PGNA+tKOuDuJj93E+68+y8NAr5OOMq+Yxfsd//5LX8jY1ZFtbyGD2f+mmXUBUet4lrqwLA6XjTPwzYjWBZTi0LMU8ymHS++MejevVqZ9HYZBQliuyLVPaXC8SEGWSuisEk3uMwMMlwERCRcFqV4OOoeFDPjoq6fpDkMyd6ROxSAFZvEjAlF77GwufgjQXMHq0Cw/RjiIbM21+HPuXNOKNjLkeh3KCwg5AkYFQUKuICNPUFBRUFFJSKGykEa+kOlsQfRRl2rz/qsX1ERfziMt1W2Yhbbzb+nOwsT573MgwAKNXDYV2HmIjzYhv6sEoUVWtdgSq1ndGtY0zbGnCzT2i3q5gU6Dvgx5f4U1dOpdEw72YdFy1Wr/OTIAMIZ2MxI3JM5XjqYbFaAhPWYymzkywEYc1Kzo2tDfV1GNkZQqR+wZA0/475hgAYxxxDhFlByVHWwK9gEANr+QjTzWnMCfI1OgwViIOGGfpeVLaYb6XFNxPiJIJMtTmy+QsazfQJ2ShMh56r5N7058LBF+1wThzd2VuaK19bshdwmCzfwVkuOFQMczkeGMOnt7qetAk+awnFUENdEgVd6HI430L0PM5uLO78u2Gpg6W1ZddYF3QCNShBeU0TalSu/VQ/CjSWoGmaETKoxdlkehaFAPga8kZiIKPPWKjOKGEWocJTBLI6tpA2pdABNZDzpJKBGrkrBJymUuQjCpVgJrEUNNL/9aIQxSVCkgLs2GYuG5RQ1JGwGmjdfSf4FAlkTVLfFLvPkajVjjO+ngzpThQmpwo95uZaguy9q8sma6G371hh8/taaHcqfkwn2ajguIGatSqvaep2/NRD0arXNfrZ5l2e37T0w79o5AxXj3eQ8uk27hAVxlCqyxtB1M8xE5VFmzH9HRAttKjaL+eCTZqATwbUNBg1o2mOReImtT4Sa3u2F/VIxtGQuGo9ldG9kw1mqiVrlFV52w7KmGXXPSHrXSKCKpkoAbI+f84QJ+rq2J7ml9U2777pABjUKcoXZvZIsGPcwF9lBQY5SiVmXhR5h1iA+DnCcoaZGOE0QEULQFEBOC4qJ0AgkBlGwBpITkprEvCQkyDlB2ESDnCMqfICkUHKDiIkDJEb3MGI6ECq5QtQVQE4LqonQKDQHUbAG0hPA2d3Do6OAd7wIMoOcI7wMMYOCADwEGMHJk7RhZhh75pCvE4OKcQkifyZ5UENbmzyaIaOHCsXSBVitkkoa104SN0+RbQO6wU+5o7wIdXLDjtdCCk9OCs9OCi9OCqwLQzQW6u2APWBiApzMAL2cA3s4AfBSAvi7Qz0XPH8W/0T12pvHFUWzgxRqr6nr07KfNaOcp+6u3siGE1UQCyBBAmQIyCGDy3wRm/gs6h0D5D1b+8wP0xFJ/5yAoSEACOMQR2DrVQxGRFkTdlccj7RJsT6WQpYlB/ilGVwn7sOzsXZQDyx/woZg1o78ApWLSinRvj8P46m8bFyUUpApRE//QYYqvMlWxCNLYsHNSxetjsNaT/GvSBA1ysCOrlcq30vrX/TVIKnG1hVagtHtt8qDcqi5avNLNdxPzrMfFzqE+9XlML0pBvtksxSG/WpHI7B1jvltXjWGDtwnnJJ/v8X1RaZtG1+hzGvGqGfLqajFr5lutICYn2WlLGjlOCLc7lJuMm6YzOvabLve7ltXPmswbX3X7xvL7eWuYNY3CbNdddMxKk5GBwxlljBDWIaTNrtOUGUVvNvOLnHODEkIotW07xxg7NtH3evcvrGOMiUEcxw6dLuOEkQ/4FWPxybasTtYIWbHDCKWUc87IGS8wEvGYuPydTkWDGG+pNkBw3QSjNFucmcshJjRKm0w0nwIql3UeB2CpO8vSfRK168uyYBFlZr2pvUBfA62PwF29RCdVz4UbNdD68j4ffaxj7v+byFxg8qJdC2XIAAXkYR/eSaPsVVX64I3tGaUY1CBZu2EDJ+mstgxdn78EML8jV6+ImNX6uvcRu654wJ2VouLoIsj881wiMZkV8DfyQ3FG55wQqnSPoR6GWgklKTbzeQHATD2BS04JyFEV1fkeEOcY76hV81wlkPxBrU+OX1jttnHls5fYoaoiy5Iu8sC9kWG8BkwP3Q9ycwkhNt7/FeoUflKK04I7gh0yLt1XQlamhZK2W3iz6tCYDq+AmGBPGmqVvs3rv6Y4ijQosn5oBpKhirsJFmFsepXpUjKPXrF86Dhl9tgM6LD0hhQ/3FjMCKM2qmOzBCRko1JsWrwC6jyxKXHBL8ntBrwmJK+ahlK5pSMYAOzawxCloypT11g3/FdjtdVvAOYKr0dah1YEPlsXwkatrmNGA5EtF0vaqIrXuEfV8FZ88NefQ02fqWs8ElsYsBGNSvzoi83a6VKh4zclucI2x1lNyKhiTSju21ox7DJAqVMMxbkowGsV3eZPS5bnH1OP//qqKoZ0K9eNI5GFYELJpnDZuuKAYWzYKp0ZkTUX0BFok8xB7Fpz+53o0wA3K45OOywPUFj98m3vI7ZOn9sYsKIr8Rb6mT5IIUD25uOX2LYB5pfEm3jLXgGF165hdszO1CF3lEh7YhhF6ia8il8nRsf2tso40kTzKjZhVk+kttAPdnGDgXlKB2vqrZw9Dpuu6n3CoCY6v9iHNVCOVOXbJ7CO3Wyxg2kmxWdLxWvFEfU0pqfcOB4XPdQqEZUgb4v0pB58Ol3Sa/0oSmRtX5I7yVaTLJlF95UqA4w7oyRCJs+aaW7SVvPwNIBeAZiuedWcwId1srmzplNnUU9nlRGA+BoYXkxQ9UuDdYwm546Bg6TIzUvlSJoLkDF76hhv39tp+XxeleBygg+EwVreM2CbhE/BXXVgDOKDiO/FCKoD5tbJqHaQtg7TiQWBfmeQkhf4V5K81jWpquDb8nZjMpF0p630vZ3XkJsfWOsWCX6K7DtwOfbaUgg7Ms/P2UpQW9oZiz47wRT4EmSN66zXjsiVmwtJVCorWSZBpYJ1DW7eJu19n3cL4I22hlNsnLW404aB3oN3VS7aCeA6hLVhLw31CjlDOg2Nt2piELBcgztH/RaKijvaqmzLdB2NM5EoRX3+fvz3FaNeTRNophg01mC48XWQlgouGIJ8deD5TYQUrygtm7KEmxhu6pnotdYsy9YJdBCovpWs04VIGzNKvD15o9Echc/LgIx33RDUsTdGqa1/g/l+FsZOilGJaGYQMyEs2MLA8lyXWWpfPHIBc326Q24tdNQo3fgdelrGsPXJ/hE0gu1aWFte4j0iqb+OEvVEIM4/p2enTHnjp4aOD6OS7wcYnfz0KR5qmtTiQNmgEr8uwABJRfXVK5/Cr2Tk3ZKkc4n4Zaa/tA7tlPgxVbuHRxVuwNSSrlQK8BKy9AA5q86CVdhhH+Vk0waeRDHicb4ysZfmINKeGCq4MOGGye/KmZiVr2TybRDkkQm5zVHH02XGbtg0pBPnMjxx+FhaZOiY0rDWFNJqdpPWgNxX/44VVGg1/C2ACoPhUiesV5aB1lADtX4MTZOey2a7yD62GyVOtRqCa5SNdNRJsT7sNCyTtwFbFDTq7GcKu2Tc9hhcg2OsfaljZ7E1fpKp6OgZ9I0PGuGt4o4aKoKsLfNXpUO+nnaOkmp1EGBESZmWXpK2fRdt/ItE+uZCzSRZ7Cpa7OiWuJ4aqxXTXk67WHE8ZrDX2JRlEjVXFdI6yUgsw2JSnd7YXbakLsvvqORlmsJ1N91VpeW805S0PYg/ZlGsI5NaaUyKEXQU0jLlWv31eORvaVThr084YnSU4VhK8KNPZdO7VmR+fgQYclBNTY3CSQQyVaYxgkEV96cl3TgL3yBjebGaX3gCE2jSzD2DjiKRk4Q4QyzbYNkvjKDXTMkzVd4jmZrVM1N4YmK9c+d2r1RGtjpogtH7J2YTjEPn5ZeVzBhfODlFJo0jCH5LvSMZi8Gymr/DGR/XI2a9EZtqY4QTQWVnNZbS8hBzJkFlqi0WXC0bbRVF6LUq+SAgrHbwhmsAQ2uL+7iy5Kpv3A9rLcV0LMUWPtYo5KWlk3lZ0l7RxojdnqlSooTc14aBPqomXYei4xGYkxq1ZaoB07cLBZUTFwrAfRLufE4k6DVNMWV8GkVvdPFwP8iReI/TFJh3bivFMwJTURmQAuqXalpauMiaXy9U8rma+QCceQNEaCRmTR9W/B7yYzp6q0jNQorFmTKSflIMfi1UUhCJBBZUNvnOJBjp4NhvrRCxcDyGJridodiqQ11zNmPqOg2sTWYW7V6dPjPZhwfFiaYRsbyZnuWnmadS1rrvXsxSIXa8w1bAGq9JHPMUKZFEg0QkZak16trPIWyf8PYC1H/naXE0jduvOKNultgU1wmwksHRuanTjsKCEBC+mVVfZbuxqNM3aOwd9MhtC6bE05GWwwAtMuPMZUOhxNd2KgttqwZA1h/1ja52ETThPnCYwfD2CgkwK/+Cwq+qGTCsUSSnKqOjkomL3Otbf2l1hsyKTSqhnH7Yxqn1mtkM63duTlNCv4Di5ATSihyPBLelbCT9lT6BaLkhoVBfpAsPiZ2MDpSM7ObVYIFfAigqc2RsZ2+D/c/1uy5zdNEiYgKlpSJTnbpWvvmVUzV1gxQvSS7dyEzv+7U3igBP8aoxXNTJ/tSdm2VaJB65eOClyxEZtJverBq5qZfpbkGgPAZz8WF/4/2i5ETM+iqzJSKrdLv2NBI1FgheytgTgf6r7g7VasVpr7ZpPj+Mn4zdP5jvUEC7+d3H2YUIfyX+zlahCluJFx+M5C40ohW+QY2tHtyfJYLBGnFZ8ntQMnLC2TzZ4nhmlBCdsi7gFGwmBBgHnPKEXoXi0UiITqUr3ysjlmoNej2THoyR+BbrH3rs/aqrl4N5k+em23w+GnZMiAv1pncJmPF5ntmpjDE8NnGy6+woMkoBLLaK4QeulTHTaEWd5ao+XF8+ffvWREYJJ1VwYH1kRlet+qiByqVkwbBqlDk8gsXjEZmt5gpeffVTtXog/dS21ZKYBsRPaiK0Hztr8lHUcAoaIhjNMlIDHUsGBL/TBRnNr5Y1SnqG27Cps2Yu3OTDMUeNR1svfKuoCf0Wf3gT+b4uHqFpXn4AbARWJH2pVrQ2ICpVWBX4fqBlLZcH3xh9MA1bt/bZ3tuEtzV6A7uhYJy0k/zMaVSYnlzlKTzTgp88ucq2Ku/yu614TdLHcLSoxcEoiSpBDQQrhLU4SqAITwcGGPOCdyp29DeM/BSpV0VnE8o1CltFUB2XlLswWrSlvJVw3jWz5qZ9YD4sIlFOZfiXHkYdyRJE8apIGKGEjiaFLwelK4x3JxvUDl6uVfGK16pda+WFHIPyY5QNwEoMarPG/KWkkZFodBY+HTrs3FO7/siZCGXrrModPQkpmXY0u/9eN9jtyINsR89nJf0xLuobnCwz7Rufu/Kox7QuJsoP65QSaZeL6ict8tP29sh+tPUBtQp/l7bvUYhvDrf0bvdq02z9HjenZAOGbCGge49A4sRkI/W/17lCEqkaj53SZvftRsSSRkuXmwL4BIlf8Xym+mB5JnZbKuvrRW7UmaW0VpJFTh535DOk6azKqDvGj8HyXgx19fW+E9xyl88lXx9SN7uC4Sq2cbxQMbuXVxCvkJRLnASLqV49WPu8EYDM1GsGVQ0E5KY4J4UVlmzcTMpKiMIQxc3c3jH2Druu6p+Zm3kyShlh7Aa18FnkxwrLn76syOCa9Zb5X/FMr8uNkxIXN2Jn3cS6GSn1bSYIQufFRaZEModdklFinSOm5ygm5c2+R5d4yo6LRACMpry4SkLlX2KWeqNVAwYYCMCIordbdhQ35LSebqb5cEqc+MShqMlSdaojA74aczVXYNNQldryQFi9K4Y6YorTVgnTikQRjhIMcQ1R2ngTNsUs0S7pJkBBdzL235bhYh8qfFTLJi1qFZXGrYSVojqjNqCZT51M3Hvxb7gpxSX5e5VqyspaEBnOyMa7c3G+NXKRERZ6vrFVOw5K5YYB7mptoO2uHiVnslSvKxpuM0OTsMLqfj7bLyQ/Lc18Y0kRktQfKcwZ39fMws8XtX6mMHJ8DgXBMQiT9wjYw/ejB39LAaau+bOjk3LZh2Kuk0cpphuFowCvHUjWVdYFS3Fd0xpidZSFIAO7s86dVeWO5aj+rs7ZoG100KKUyINMYFCectL7mMr3lpz0tQxduoRS9MHuz9AghNjHAPAVHxcRvw/G9UxJBj4LBMkcBJMwBSQzkNhy9owtAvYsTLN0e2hUO4Q7Ud7Z6acP4zZL+gy6E5wVD1E8/ccrTABBewkJcGsvbR7MbMl0P0ff+uNLIANv68m0tik0dH8wP2Sci1PyFzOCZF7AOF2+PXufioPXBgtyVstzIWSPClhO2Sze39NGyy0eKr35it7kQHcrpSRABu6DNF2uKOf5K632JrmT52+15Ce09yc6o6J6Z6d6J9/4YhT1zySiuWe8Tory7HabcvCeCp1m/aLzDThEInxCCTUfxK+taQ/Q7yDPyhfzwjySGuxqIXmLm+qcnex75OxB7PrAj2uDBpCqST4bCK7jlpPnlac3U7x51rnJ9KMwBcwFAkZ2fUQdyEBKQL0YHvVR7l+AUE8K2RDKdkOgRhqiAgJ/Tpj8ulf9tVgzonga+NQ8kKYZybROKxlt6aASbaMOwTGLD3Q2k3JbiOzaPNGbHOwamWHow4qQQinLX2Oz1VKCT8bfYZsXsNnmMBNwBt7XHoLiEbJrdnnvusT9M3CBZuJLAGXxHnUQgghTfd/FCSxgU6odSuf533oFPtDVRPB4AGJPeIjkLDLuNnnV5dsXUvkLlZpd3pOY5sXRfAgAt+3TeuoI7vPdZcni0OhaFIzCRVrl/xIBXIJHFI/Vo3S4a4JaAfuLee9iQL10nt7D8a9C8e1ogItvLEVQW/FGDkWL7zjNupeMlh82mdKH9Zvu50hvfTgDr6TUJT1oANi7EH1jgqdo6essjULU3p1DzOEDvTFabi6g+2an+tqH0jFKbimg+rZM9VkPPlFuqQCEvJSXP+mwVlCKMt6rmjnB4xA150c55MMCsjqs4kCWC9nMi95Q0UxnQT2HvOwkST+59NyqPne/m7eat4Vqi558DiXlUU7+pN9a4WiVd4foJc4Xz8BnIZTOQThJM5IZkIErhuktEFgWsZCnRyGomy11WQMOS0sxpTQXzPrTMa/T9TrrRkW2h+U3zdP38b2XO/af7xpKqLR035o18Zrwdrn//TPwJWN+vDD3OqUGQu4YBFrXppLO4bhKS/WvWZuohlAybTlB8TrQfF40+OwOK7MxyB4TsOzy9c/2DcRVGmMOEWkcO2HgyXgjtX92cqH7XO3llNKYQw9snu7JYJSglPLX2qxBSrDJ2GuVRQypJ1AgMdNvbRebOwfjKu2Yp3O5jBMVGhGGPmQoEGQHIdDktuXlXKvUVG7A+1L1JFsIZuAemrGSvFXK36nmP77vCGuuLwr6R0dLA7H+7iaStynR7qOukOdx/A3Z8s+2Oc3f2Aie6to00bXmv/+U95CNEIa00IfkLgbWufZcJwzb8L7+mFJT/rH17+YnSrDK+IO2qp+wCio+pvtn1/bYzeTJHm6HviUxc4KmsUMggI4cctKLTOU7S076tHYH7VI8qUMMjdSjEEnUO+nVNI3XIwBtq6foA0z+v9Rs1q+3QzVpd1KzDmCz3NqEIJ1NrtTkAOnQnQEQjZxpIA/gwwziC0zR+0m1fgm4kIYlB71ft0/E5P4CE0uAoo+Q2fK3AUQb324kF7FSy+NLMGPOf1YmAk0ByUZQJvplEeGQR1KL9JiLRX/9hQV79H8TscMOi+W/yze/UcP/ovoB4HIr125TWBSPym/fWTmFulBnzZoOnrsewaU/iiVRnr+ef12yPI23upYpNFt8oXZF0AlhFU+w4r6mbHofQtPippnOmCW8zuiZaG7pagvLcNkCmIEvQ2hkL0uZomXFycBOAkagpGkkFiuJ6JNc1lm1scbqA+UQVvOfS6WdXPU7z77CpiHQyZ/Q6HN/fZTZJtgUjwq37yq7hXWhJkPev+ofiAjd6/W4H8BkHzKyqInvkLS0P8odq/GepjqSVTxKNq/p60n0tIRwVp7vCnNllyXSTo6/nnkiyubCL5KFLP3LwEm2ruruPXV3FLoJHoq11zIx07xdMXxFFPwcfkE97TmhBJoL8Suron7q13S84n4BNjGhLtbvV32r/yrullX/aHc0h7nylRS5RAdRQ1e/qZo7ScZWdfcle8WTRv/Ai/laY3mFmt9YA6L+GxpoYvWEehlCLc4F0XNneISkt5OCSJQVjSIGWZR1EerqZ4TPZbJxTjLH/SaVdZgkcyVLb8/Al4FQwH8uVb/kpHfgMAUlifF4b1KKTypMsNItj13TyVULmB8IhQgu/Ui8ugqkANVN2SIIi7bKSUap7YUwG/bPmo3BKjLeG+q4ACN8RkMGTseJWFGRPX41+98Sr94we0DmvlsjnoHTgYFQ4WrgMpaWrd0utygelt++s2IWcSG2mqkOjrtWRvu5ln9NujTP+MMBwepok+6Pta0OEPpsWdRiC9vM3l9AELSd97o3eTYa8sbshj31pROOAx6H8D0GIyg5KvwQdPGzngWPuR7Tjf5nDsk6bAfpjNRVfAn/E/5LMm7puKJopWj16PNIE11S3g7L7EZdXNt8J3mQxFDz1nuNaFthkICD6NZ8Lp7FYenWyzRGcYa/DHma2S1YHa0qWKIWJdiLjCFt714pK7U0qsi/GEnEzQ64m68UIaDkbF2vRFV8w3T+q9HYF8OfFG/3LmXKfinJyXnN8PxzuPzpqzKLu7rC8xrFk4k3j2LbU1P37luD95rfYi1r0r3JXvzs+bat7knrD3WYuOsI2Y8SWQfPX8dflnrfBp3XiMALJsSjMyndgq94myfqCUFg6uGQv9tYYsojMDcEULN5e6jB++Rdsh8l0nFuKl1G+net+Oq3MvAVCCv5z2XZ9/mpnTiMwNxzDzSuFqFscFlybgVNw16Td1mie4YFkvm907gUEd+N632rgLv+xbxOrhLGN6jcRfJxZpvc6u22tUwtwIwCctYbvK6zr3999jiQvfphZqs8FOL4jLho9oeXTuy+Fc0X96JIJEIy6jJPY045mz143oPLWOFfG2LLxf1jOZSkqXaV7YDzxpcp9lP5Waue0p3r6yY1qJ772dewAk831oix7A/bvz8ibFgq5aSyH/+Af1UFyqQ4ueyKjnhzZ2stwWbTW2AKELqPJKxdykffXIqWl7Wt609f9UEKlP2DmVq3IZ1Mp5aRPNUVdNR6Ur1qLT206YpRnJFMQ6OJFB0linIG9MAHmHENVNxiUeAyNlbtbftfyILBqQz0QKh+lWKZS6AYmzO/LmL1ETqjEkJdcJpFjxgR8Uo4A3fwcmsBz/CUQ7Ys+ShavB25U1tcW1FD8PkT1iyEj5MxbattXE2WfofQzEmKFv2GYGj1b07qhEhcefc3fvpq4wid961m5h00nfW7QaTmd4qZZhCqBfTo9+O+VcRULn3tpHczNHgVBWjpq056qwP1+RZ+4JCWSwgl6RM0oexR+Ap66qnj+DNcgh++rTDHKZWyDwVIYV8ZfVwn+YuGmdKQ3sterPIXhBYfo+gsTG1IJXRSR0XiyvNZ59uypmFzFxbOSgHpNth1zYssik4XCnlzIAPd8H4Cnjqb2U8z0vpq1ZZbot+aZ+wQFCpRL4z6HjjjyJgdWcC1b4EaqZdwkbGeQOcHYM6UhlhcyULQiRiRXoevZ/tKrybqYsK+8HuXC2JSwBh3AqGQkdTegAKWrjrSQKgNdGhtYJ980ykf8T2GQ56l/xQ0ZjfuMToXbIsFeQrvrADt2STs/xpusXT3ubpF4jzNOoqRo/Vvb8xjk/9/JSlV38d+jMEE9WMVe14jXoftoJwlkfQCK74jXfeKDwhigr6dkm3xU60ITMGrGku8vp/ySaB5H2RgG0ggqIvN19p2ecTY5gZHiJitYigB4yV5FJApDu+egb/AFEjD1sE037R65PoCBpPMxpdVVfruz6fg2my0obxS3nWpxEzm3EMzP4Cuu5mTL0TWjP5fSRRUzNDp/hilfC0bvmltdyzdF1NqRr9L/ZvWdBsPzfutQUAJv0q5eYctiJICIfUunScO6eOYAhII6lGaoibIxaZs7StHUPSZ16lDnKUZyUbQVVM7tmLtH0HE4NDJNssbn9kB27exmDQ+N9rZ3NPdRMlHnV1HiaaW2wfPUn4ywDSu6U3EBuJhMZbl9egFmqLNpPCLVJapJQJym5JFJbKiBIokKpeZURDetqUOu4kyrNOHHve5Acusny2BN3qafR9cCqaAr6zWQ8hdOXcpcKiIo6OH1fxtexrIo1ip/MSoBQtBSLUjuqn246vvvOO/7g1U63R3V6I7ntBo6H0kgdFWrWFDYRXO06JfpJqTjeR+mALuq9ywioj/VfwahOwB1MX2F1UGG8MUf/DO/3kydGxdd1eyN4HEFHZLkIivH+xqTieiBJtqj7+DlH5CSTvN9CCW6LXXhFsjHHHOFBb9IpbWedZ2oL9IpT7vfHmp/F21BYsDwR1g0pLfzMEPzgyQbKr6QOugFmtXTARfOTunp5Qtkw9lgtXVHYEvwnq1tj1qTYa8n56YzaH5RPsNo/7qyg7fJ/uMtRfrfIeP61Uk/6lYEvH0QAXBvyoR+4LaBrFdgn4mEUdr+6CFFz4TS+vD/iPd64e6WnoT9QRbuwDRTsrqdZmpfsTFVjir65qvOImbTVCxdd3dsd7WVlWBNXD188WeYVsR/6tEGq21V8Eq5GfJ7sP0oCE2oPrm1/alhgfi1GeCnK1r+22H3od+R79C/n6SurvL83PPk9eDqQGIR3bI7QJ1QLpBvfZYmP9+jSGvvk/yw69YzfFMazwz7q8w1unkdbzwIgxByf0wY4mX2D7aG+/vbiaH53ff3bRyogw5P4k2fBfYMV+CfeBrUuZWypJqpnFTur1rLA2bZLyG3kdRlAWDUUF4OLiiuNzCdvJE2W4vBKbKRjOCJfZvMfDoefiuG5q7HBwSNxDoa2yWu1LA/jifPqTh7mg7hkWsp7rqECMSKKIcDgno+96i5eX9dqZtfVc6NRDLapOsR0SRUGwy8ccDxQ69TF4mSA92dzUhz1Wf4N/+hvlN8AViRNg/oS62hlMFIy1RdOGtyxW2bJ6JbexOdwy0xXNzgSVAxOeG+mKD8QaC9drjMN4vFR4xMZNvcLgOKcLi57w6ZzZXwvK7g253k5gP91+02rm+9HdqC3aFTfID8j94DfejtoE8suzE8tBHfz1sIvjh1F8ng6FQ736JUYNEvr4uMvJd8OeHDxhZfDr0zHJ/oKbHB+7WEezUBtPY0kECUBLIWWTsrvgKICbUrFUm2z3kKRdngxJWtmsUximdErVz3M3J6ie65gbTsaFEA4vXLqXV1CBDPCBuo/pbeWu9BOcK1H4j07axp699oKVVzWrNgTN/OxHMi9bgQgnPn/CG3WFRHbft19MeMSa/Z7wxUupecEkx4Z6JZXU+vuspieJxnDqAk0+JlY/japmnfomIwxQo2n9Da7+lFIILXbsRegeuEe0fr8NTj1/VQLoIeh9OPpFtQT5Ux86G8jL3fDHOV+dcVv+YQm838GgHnGNBW5P348QeW3W6rtTrudfJJK7DbqYIJncrRd1RACpNDFSyxO5aCExEIJwnGmRRtIdmiCCcgS9284fVSd5kcLRomcvm51KAiIirGSCQyTlI7bcVATtIM+NqfugDB5XESuXxFyxYDoQNYAa2wBRogEDsvrzDPRAtKS2+0Y1SGrqFghiGsFK2WMXm4CgrozsmMAmEtN/P6m/yD6EXbROERBSLt2abZx0M9ui/d4SmIiWl3gEPIcYVTwYbKnyuxTwaGPn5uqIZDSQ2Qfz27DEstEplPuSk4KSdx5SCVNwmAssMKLERl9beqS2Vby2xYHYIrSADK/wLf4tFb+AFfmuWIzvKHHSi5rXXPcxYNW9G2S9s1o41lbwECy492BTyFkaqOdt/pJ9YrfEjtTKd6KF0V0uWJqWWyuqDKhlxOyW9Vi5j7fUYL2Hr6yu/L6kvL3Vty6MBd0NbIQ2JCUDelj0e2P8WZJvnHDQUFynypqI+n2dQhGM6+ZNDm08peQQvxIBUK5cQt5AxkCtGiQ34/6vK34VnMWB67WyU6nqdxI/5nWoSH88rUuRBrsci8vj3jWQ8lxvJf9+U81GO2nDJvA/J23ssL/9buOOXsrR+66STLb0/vQ+Md2nofYwmfBfIwHHyxwWDc8yh36PPm7BbLj3LdW2wGffW3RvtfX+Y8Kvs19WdNLPA0JE7bUc+SQHbaOHd5Xiuop5X/VhBUcxeCDsAuiU0MF4SaB/obaH4Xsme11770Z5TLk3Evtj4JHxllznX+s8pzxeMbbTwKYLnSQ70tJBy928XniKcgXvPEcOHg7UehyNca7e5AyGP3V5X67Dmntuv1aeGeNigKQh9V4tQbCRqDYWe2931p+LtnmnWgODWzENr/xWPxT91o5j1TyKAD9eZE6E/hyBqtgfM20LtrBslIiADQ1VDR2ZgBQb5ZgFaywSJReXh3JmfhnaZn7sOopVXboMlhqYJs4sgqk939iEeJHf9HlnIamRT0VNLgNipaTh8ZJUOzLZexWxWxFq81EDuxVr7dlAL/EGSohdI9aElFLbD5utI3Z2yRrbd5h/P+WnvrSliD15a4mlvek4yi4eKk5r9ioAIBUm4N1f7szW6/fbSsdzLe2/yUdCbeTuWPSvZjIengpp9gD9JPMk9up1XnfNIcNULOrwK3K1hJuinj1Mx5V83Laut7M0e8cyxSbkP7ewxeuAfodBNEVLJnbLHeAlMJu3Juip+E3gvf9HOnUKPw0k3e8zDyRySeiUPuSW48q86vPJndufVXL+LiqteiBeiV1ECr72T/G8Qv2wNYkRi1whY9b37TWP2MZPy/hevBsKRgqD6KR6tZ6ZJ5hveymby4SfSWi+hMrymKX+JXquKByBLlzzG/2+KPPRwz2aaYfYHbSULXor4+i40kCNMZfCCk95+Lp2+4KA4T35NZkcOfv7wKnqY0QaiT6UxSOU3T2FM/Fp8L4+fL7X0G+NYf9Dt47+eQUl6irR7r4aYqevqemol7vOlr0YQ39U3iCBWmL8YfQoASujNllytMy1/wjj1zVCKWXk8GF3kQgrSFxlmG5Nnuwhm4OCzLKJALDiy/crQRc39F8kCVgedL4FpmNER52/4bvrk5puS7wUBCNPMFEVTdXywubSuhOAVj841pb5/niGioVbRGiYC3B+hqHd/CaZJrNxkLAsZAQz3LfNCaKrkgr+OPCMuQ7DcC6BpWaF+BOEqI/+yLdwkGHxBL4ol0k0jEHLese/hABuuDjc1kXpqLREWXm/wRm/TmdbUUobb9JZb7aHrVneOhCQxUKT8BBugmfWoq8jfUvqDxLC2jrURzgWmPKjvS+gg1G+pTlYR/zWx7rxj15G8G3Y8PJM8RWSyraG5s7uVVrZBUARTYBbOwEIgyLqMye+o35TDVHrtFR1NnUlRI0LesE+GkAx7LyPOts5DuIWpnG2glkMoE7ABrFR+oIFchsEt8lvFV355EPs2rJDtaZMN6nDWZ1W9gBXRjHgFg2eJwXlm+cxMd3OqBybpG3ZLECLbpM0yHYl6CDajPtpmINSPz64znk9f1QVBMv1KiqyQB8GKp0KwF0K6vxyS2gkQ9udgME/ArogvCBGCMzAJsXAXStGLZLbwNgrQpred9OFakc0yeaae2ox3sLx3lj232q3MtT9WGUOe2QnXwP4UYkR+csUXuR0Ea9t1P7mgMY447wwcMy9eCUC4J2EUIgljn9McTSBIIs8c6k4kUNRbGWUh9Jpe4TXhzTUGshAHwASF2GsnwloDa9D8e436l25k80S3PVCnNRj0mjqNwaiLsFlImS3bSe54Lx6PPx9fSzI/K2xdKHlumJJsVO2cPYftKj5xN87bUkfTbME4lbjiYdDCYBavFbBfg8s/GhqLnvgmr/bGesr40cbpcOG0P56qLZIz2tCN47Tm3old9Z6Z+qdiwTxXvqVUfv1cA7maUtfNAYqeoknF3xGANPzdT690OL5obZhcbnbzwt2dk5L3f9XyaAwzN18z2xyrcruSMXdReQ+V9ds8hWOzGDDddzZKd5YY5DzDwgXMnOPTGOSWpU976Y3YNtHqbo8VjY07E4JBi9o8CvN/lU7lXb2+OrS6Ke8e1cj6qdbay6FX/r7gedNO5Ezt1i+iut88ust1mOCkEky+fSnAKUtYzV1P7tK3pLtbQpsj3XN8y0lreVFro9VpGLnBA4AlJyxC8eGu0v7oqqqa6dait9ST22+5r39g3Suilm/3tqC4XGCyWr59HcWU8l+LKBRNwuOU71c02OxIJfuaGkn5fHUn6xYeT2UTLJmcGUvFhrubGusH3/CYLJsFr/nnZPfxdMWursLGa73c3buejctzB1TkzANGd9sOOcdLrOeurDU+ackP8J4CneL2exOK899nYWrdnm8gMGKwUTqPuuR+6Loj0FefrWWGN8521w08398akmAGXRw01AGZbI9MeC73FnRrQmn21Zf+FDJd+L1tXNYx4q5pG4jXEToavMf9GxJllTJZR6790ikmdZnpy79fmNYD9p1nzeX+rhFXdf3JJ2cNODtxtVS46wCL4nSD4nPqXRzf39J0sCfbTg+tvOHWnuGegy3N+zqVNmZs5Znb0iPtXfN18VmiWasK+jPj/nDjfDi2nmgwC2H/+Fh5OHvgvzUaShfSrxY6GRsFQQYeYSgCEAsk+RjBnYAsS71I4iADF2my+XL3fMNzrfl5zR6WmKzpGyjxtw4MtZLyseruAa9f2t7eugXS3mCgxBm22yLO0ppQSe/in13weZSmc0n1CREnQoxIAmSgFqYAfyPIwGrVeWUjBgQHBBR+K4bgG/AVtVO+ar1EP2TLgZArQq8LM0AngsB/0zKq2sj1SF9zmlE9j7o4psQg2o24UNWLRYQP5eADpO0mBCDrQ8cutiYCxZ7ORLG7pi1RU9Kj9sNyTOzXqZ9SaW7PVV9QluHno5bBdxJ3Mj/4Tp5m9BgG0DAEMjsfiViR0Igeuo5QwtYUwGpdq6224yrP1hx19vXRe6jqQhTSfghmMobvoegFmmYuoLjFBKnOu6Bv9pTKaP1x3mizWppRkukkUtXDPAJG4ArKlj+svyqIAVN4OEqtIDHo7RhOkR1WSYXgbpjIHidLPRPlA8ocjNFs/qiTHC0cz3/PZbfWBm1WV+t2WA7batUm35OzdazwDwXbLiurD/5r+M2jOP/Dj/fZUf8v7SXy6699uHzXvV6AdQZ6Nb7roilApsAMDP2e0hEq9e8+p1e6J79pv+2gFsEfJei8D8IQ9TSHUeg9nGfO+92qGxld3zW29W/me0RjOmedXZ8x2DqsVsP91OvOe2IzSjT7fS/A6Sai/de2fHhLVLPemqhJAaqjwDVI3/Oz+wAUaJBuRJxnJ9ch2D4AXTk4iIA7uxTWT9C4o0qNGRpSFoWUtSFlVbVRIwsb/MNmNEowAfCkKjzkXrtCyYRQsi6UbA/l6Aau0vIaYMWkCGB9BPB/BLCxRhDTx6JvanhYDLgOwXErjMyEwQBO6VKYOkHjeDK6iNopgiPXjZkSGYyn+7sIr6BDkDuoK+YdE+xfCMDNWwOeGtDfJ+7kVe2IwlAzJtRMD/XoJKy0vBqt0IWR0WFkWhiZSMN9xCG4jkw0F7r5ucUAbO46eNLN4QLOqbf+QopUO4ts0cTiugRiaV0miuWxwpXZVbOJgE6uU2/xf05hNTBdq9NAY1FLQW5iSUsOrD1RN1/5fdoEk59vctPdy5OxbdPz84S2iTZfxtt6ucKX5a4hOoGiPTO8uD3PVzOvy/O6FZ/qgjNorp68NcDkk/+a6pH38VsD44zY40kRl51ZJn40oqavw2Q+7JaZ33xeyZqQ7aDgU6dR6Eva/fnDVdbLfeuDL9n5EWn4GYDJq4zh/KSPHt9eUH+CPH1UJ67XV+9p5uOJzx7PB389RpGI7ah9G9nJtdHci+YxkbMdVsY1O9iPjUdXI3sfl8iKozizL9hJQqW2nkgRgeXVT1wHXsO5ewjRh4rE06xghw1Z50ihdtMg40j1bH4B1XZGmKL+IHs/Pr8AZExzCu22g3HGVGXNfcWh00bmaYDOtfHCuwAXfsgVlOl9M8oTJLH7jq7DIy7eu19YKqMcdmlSbL2h8WkkI8KaN+YkqBjwShGPSFTFx9yPzCXmCbgPLa15HjwieXWyxEec1GbVD1yc3R3hBB6iUE8zspnFhP3WC4Jh42fy3LoXy9cFNxrGzu2y0o9tnr2WbbH51RqJUdqaTohewEusmJVl7eoMCiu7rje3Xk5IOl5+LlD0fSj5EpKyhMSLyvR1JAJz5xF6AGd45vmk/qGSxPE33umeGmxe1ZGJQ+TmshYWbrEL4aI3BFKO9CaSgdQm35q/azNGIIXH89Phx1TEHWBPzs5I+0S2ff9sa9AeLUJDAHiEdDfKRuQy6wAK5Gc6R68W5Bnz3R/eXWvGr+rbhVxfKMQR5aEhhApqhwLhRewASI3I+W4EMx953Jftem/CXHTQiYzqgMiJqbiw7eAhb74DG0eQd6NKBEYAznksEmywLjJIgssQTau+PBqYc3jyO/bkrogAycUxbuZvkVAD2NVgFtueiBWXkohRQ97SbZDbbnOsIpgCdGjPARv5tFqSh4uMYvsmADKinommXRSUdg6KqSalRzVE+DbuD21KPoicrZ22ttkRUcfZJODhr26PRSX5SGiru1UPrJ5W+0SGvKYwk92IdQ0SR+h53TLkvVYtat3LEPmhOJTILDa42yhi5lqVM7ak/rTAaqlrihwZ8SkVLjeqBZHthoKgrgVD6B0RoWNOzeePG0yqvfKMrEZtueTgLmUSKvBJyVQEPL1lsz4foxPp1ZJIbRTqAOYanvyOPLmrTxSJMUFXD98Bu011IKUVn5JIkHci2ualFGEowJxZ4SDnfFbtFVlVGOCQgBh6bQHWtYRK83sTcFk9uRpc3aRXwutHq/7iw+/MF7FNgYacFkxLmqyubVvMVkxKogBxywLbpr4IogABfs65rp89FEN3YQKHarYjpWW9PrJKQfd++5rSFsOZwgYVO1VqehxxczawiJes4uCCoVb1r9mtKFCZ+foQkcZCwfsB2fc9Gq5UBecqmLG2LrTym0CnScC8YEanAzmDl5OqF2fIxGJNY51LmJb6KMxoIFqk/gi1H+me9dVl3yIrtR35fyKegsiPFKSB10SH4poyOohbDNPwOywyKg0Z7w9NclUEsJLdPKq1psy8diGsM4khbAdF4celoh0Dt4oaZRk1kSVoilL/WTy1aykODoNoEQDdHTULIEfs20gjh2RSTfsdAk62T/wzyZPL8Z6SMy8x/Ep4DB7mbwIBoEDD+CM46xPwR4IMElKmVADOHDi3HlLZHPGyQwRgPEdXhY9MAu1hFo/rGtOrXlp/4Svwg+SMrWU62CIid2wC7hz5BFJ3MJGnpEo4D/aU4nBSY36z27GsBmmv5HA7DYhodZdHejuSomoAL5CD5W8UxM9Zp2QBI0jJMjdW0GulEWZuGbF6N/jM2FsLrYRDycuZPuW5bYxbNylkTM7GoU5dnHUeNSIJzZkYRk1XE1esLsdynQa1mXFsJ9Wiy76Tg3pmOef3WwlkEeoLBlDELQctzqRl6JcJUUDeHATJRjG0J5vjkeg8bBrHCRU+RYbdUA556vjR6MEW7qgNwMbNr5JEhIIHR4K71ZgNpItphVe0NrSFUlDH1xIERoCENUz1R0/bUD4eqpBsmJ6jriHQh9QGTFDjBtBhJETTCCVrC7MmrKOUct3SUM4rIZtCOP4ZZhXs71ozut1JImKOf0WibXCmfZaltzfA2+O3zz/56Pnx5ho+ZDASc0ha4Jtqf9hpYkzhdm6JhhdELN7WDVTCTKSoso25u9SQCGwrotpVkwigVM+miJw6KYL73RsKJCGVgkP2oZNKK+Mzy6HlHKUJsFxVtSRSL9teOi3nSJszu3Rykr3f4EIpHsIFVq2ogLLIMKkPLGuy11unBdXKMaYWlZJpLVz+8kY3S6efnVSQnlRLXrFcG+Xb/VLrSjzjLbLelxxuFy0I9UQtYNwmrzGnvQmnvoQ2/6Xb437UF4Ve9eWjV4TqpMJh0xgwSI0JAAd2UhORgzGIZyZFQ/sEMAhVDo+3PNpSGdmw+sQhhgi8qt1VLHhg4YyfAaTaJM37EbWvJwZ0K1Ju7kFbInBepdBMQ9XUKGORLFekUNuggqmSQhS20UeKfqvqGARVYTzGAGuCiEd8hALFVze6LJm0qmxxS8cS0BvA3N1YoU8R1NChBhgRAelGtwBaNAvgPDZTK9XtpEg0ox/4Me6XozL8CC0AmRTY9BK7L/QGrB3RUR3NnmRTuOyGTv+2nkJkq5hy4COzR4WMQhqlknAThI1ArRxDEvE35ADh+eOeE/CUJOMwcD8CII/mfaRTErQrCb0c1nhD+s/5bCvYzi8sJOrUGMaXedKjy3sSLb/VTbzXIjWU5HiHMvb3CLQJrEqQNos6hmQRKVfWAs6BsAudGAXSpUppUBNxGsKOh1UCggk0rG1VBk2XFOjZC6+zK79/I5Mbebm5SbriUQzh0VTX8vXxbpXLF/Fo1wAle95zC0KZahowW41YVtc8Qef9qIK/UR2K5RUPSVEMaqA6HBFuJSJQuVS524nlvK0zgdvPqFi60Ppoh85v7Pj6c2Zw3A+Xg4RKPO/dN1scXRs2XmZw3qVZc4Ukn1e+xCjHylRbLfMejL79lgAusdPUUs5Re+wqdYgdK3XaORL90jZLs3txd3mMG4wDiyFaQlc3m0rrDA5PNaNekBXKtMmkJ6rjwtwJPDQBgag19XblexR1vVcQ/HFhogE37Y0h84fU9y46nwFo+cYD+8Q8mLCyzoqYbjGcTDmJCCe1I6yFqioCK+IdSDJjMreYUTOAV6U7h0RpeI9g8MUbdThlSM+jDMAAhNw0AKZdE8WTWTZURQHwh9bToJKcHS2ijzC9Anb7Ksgy83mIAMeYaRvpDTcBKDWsAEePKW6H3FoyhUg6TxstUYHFBZcsCigxE4IEd4+TF2rMSS5lSF6Fiw+h+f6MNTwyiT0tEi3grl8CxT3eGgC51lWyPMRKCsusaNqR+FHZQIQ2kqPXDZEfRPrGjl6b6MQ0130jd25rlr2obtQWWhj8a60QmOBY6WcUWFRvMP+rbKyF7m4yiSwjvFhmIzapO7u3ifYLN4uWmP/Bm9lA7kKkmwcqEsK2/pGzE4weg71q45OPxXxKC0NSOu5Y9v4JHySXPY+7RT0ZaGuHtJo2DpD+Vq+smynLuzHlFPtmWtuFSWfa8LK31HGu6VJWVY8YRyNVRjso2gDcU1P6iqfCEoaSp/XTh++//eyT998eH26udmK1aJsiA+afPWcz6Vahv7ncbBQUHDZRFLlubinYH6kYkRg1+HVBlDC8waNP3397fry52m0xk5RXo7muDkQKDbVlqnis2pWG6TdnMuSi0fAL6FRedbzt3jeAqopR8IqQpcxKnUFhIhHPTocP9OlDQL59ATbPEL2RMQaO/P7cFHGXf4bOGxnIanm5VtOrofA6jTGljFOI2Of+caHEKybnmcPbW8Ct3H54erk6QsPFrGvylMXnk727hR7KzJ5Ys1LuwhpipPQ5GbEc7IWLmpcrPopeSQIOKu5LUEGPSSLoGiKJV0nFSxpir448qItlF6iviS99WxUcgsuy15kf2B4ldB6fJLvrNCcOLeRnJ7/Tn9wVc3v5SNmTjRGAhKaRFL+nafoV9yJ7Q1GWxQZFUY4oi/JxEosB7qBs3pJvEyLcTknguHO+Ku/lrWtIm1bJIcZlZ0nkHACwQU3AEunGBo/wDdxjRHg87jQd8AgOZmD6Bw+oeGad69cPnA3B971oxjFZiF1sSDOZhKo3OoOSANK+BJIgU9AxnoDaImpwjXKnHUBLnrWIMwkni9A/eMsSl81lX82L1GosrSpMc+U1QXXzsEO387/wLpT4lsc2iwILsBwBHaNFd5uc2iWXJ5tq+82C1aVAK/NC4Mic1ZrHAI9lPIoiKOYeY4+LoONNuow+6qVWt2rhLSFOsDMDEQbuydjG8j3cJgs3C1b+AFLJUj7i0zyZX+pMfpbvNKXxDSn1dKlln6TjeepFjrFgHZtV+0Xy0o7KjhJ+Y42msGyNF5ubvB7m4Y1kkWJmyeSJKbGa9tlJbwlmSDgvswWE0RT/fJY8IBg43mFT40fDaZ7SWjJE/lLLgUVZDzdd1VTWw6XdsKIjIIE1LRrdeLm52pz3LSS5Cu2Rb2Kaoo+lGbcewKpa0fNKY8iZ76nGo2KsNo0eT2WfpCNorJd2P/vbTpPTiHvcDaWndkIt7AGlcJaWkxKyqFyLpaX96SoOT4fFiVfMlVnYHo7LSj4PASPtQPGAe13hOk1mao1InpRazYiPkvC+dJ9bDdkuIYfzRCfpU/7fBqmvr1GPaQhpmXto92V279H3/9mabUuUhqEKEgfG2RAIx/8JXKIMlTVIa9Fh+U5U5rDcgtqBotfXlCkWMLi6qFNV0e5HMNyU7ePdff/h7rBbzFr0C+h99OtR2ywb/h7uey2BRbZXcm1VVXwOetu2DDZ1crutSgB2onVC0PEetLOQYBkuI1X8UZzP7UzCW+ZyXbrkr8nzhUq8/Q9209zsSiPdKajFA4XN+Idr8mFqdLmyG7B1KNOCYeMNfsa9saXYgVwTI01iRt13nC0BJ9gAQI486Qyxr7Df9KJJMQ1aQn3s+bZfI4cNQ2U3r8BnDUEQ26p/dB+LWPoNemNABOW+4O42tTxFYAuaXU4jFZ0wRXKkKIIQEI7ZV+3KqctbENsZl6GUt6Cel8GYQ594Wo93hCNve3O9fR0kSuZL2jSOpHgLIad2ntVzAHfMBtU0aZdQ/rRRNG1THwJ+1qsQRpGYDwgCufz6hqCJDa8B+1Wtp055QeMSi6EiOzVMUytr2GRw5hj8jekoNhiNtjare9deqyhI/6XZEW45Mk0JxNFIM41Ldc3O74jk0dihZaBpNraZ7nJlE70l3dJGT5WgcjRMSqvgg9X/B1fna6wwy5I8g95z4XvSIi7oL1h6U/q11XFMazH27w54zYuuX2gAwMDENVP1urX89wZ5PYjYMJZIzwE+BkDROdra8/+B0DNywTM1SRkLcECPwPOsgbVRSe6iXEGPmTa2SEh77XEsMOkEQBe7CfszCDrH7iJDQLxmJ2q1F9Nay5CFnn7GutfeKgDk621JlzD437VFGQhjZLOJsguIAXbRz3CPGi1rY2XYrRyh4iy/cKTVYgHRiCTFgCFyagAyPXialXBtSx6Il43UDFzVq75YgGo2uu7PQ0AhGuSuzdGPTP5MPhI26QLkRudaAf55716g0eDGhHd/55mw6agdT1u6x34Ekpzt53jcqtnLxXSVUMHrVM0H0Snz5S9XwzCgoHJfzns32KVXj8eqO44PgurkM6TidWggX3fr09pmHgHkhAY3yvWCiIEzW+2UhBQo013GIZu4a6tn3Sci9IOdIr93RWRk7dh4UV712owg3d0nuxrW3KC+vNie4VGowrJYMwi0oRGvMEKrk1yczl60zPgUSatj02HrA5gyHi/8k2Ppi2O0TobG6vIcAsIigAs9k/lqEFjwS6qBTpkubMwoDWmYiiwyO+qGLj7tFZuUWhZ4TVGdO2Odku5BbdfGgmf1xa7wMpSNkt1elk3CWLUqnv9epaUrb/GRa0biar2lDPa789uJSiYrmENgSD9A3lWPctug19kzsEEH5RXddnE8hnVxfIQGn5j0VGoylbpJF9gwfHOYsIb0lEvesCFVNKcdOWXRQkkqMtCtFanp0qTgmF/Vkngxq7IJ64Y20Z9mik6VWj44QjRO8N8QrfXQq4yHSvEcspO4PJuvBhQqiLTt5FfWGiP/lYd7n3P0X4Wbm8NyXPCJ8ZnSdmjGXicmyIYbA8pPB3ThEwRgvMTvdQcm3X57eljMrJ0mtkebn/Y0bHUFezw75apityPIH5MxyGGAOUbtjQzhFg0ClGE32AIYT5KodY6yBewVvTQWQR4O9mI8gC/jJA+Fzuqkz05j2RS7/Afu0x2Amj2nccRLmtx2GlGH7Io75Jz0fIhHNaXbBajGkFKC7fR02CIcAPiEz2+dHh+uL+MIAR30xFb0XFJfIdLNcSoLLcUElFSMQ/rWC1ODLy6xbbEZtfY7YS3B0VedpSwGYAWGxsxLijGn4nG8J4LsI+u89ihoLtuNxFv1VCDqAnhm/eCQ5NA9ecPedTwqBYQfIb+TV2nqi9QqDHzThDTPZfBQNBRBw2vc79vAG8n+H7XpBqSNJt+wpYHxb73MSI4u7BwZFc0oa2HbMXSPmtT3Wuvy8h3d050Qv+rwjXxBZKtU2EzUEdr/0+Qtu4BXnCAKloudfkLYbKqa+VV04fn/W9+rAV6u3RpJmwVfg/45pDaEMEUqeuC2FG/4DYCFjSA4Az1ODEEq2biF/DnJI7VaMIiZGDBs/8YEJKKBH3VlTwFUCHIBJTaNhOrWy9zQEqXLcTc0wqZaiWOK+2LlM2DoIYbhthoLo85kb+xleUmHKWwTRkWmSLy3oij5m72/sIbsgVGWVreEjqH72uNetr/a4J4hnQnSH2WDq7xeEtGc37LM99eTwHxnvrtYZ2M21E9+6gsWr/f1LI1YMIP37jMAb8Z/+BzbcrYl+Iry+MuXka3Jp/KKqB5InAv8JenoLBAqojEIpatsmltyEsnxhpRz2rwKbTU55aeh3hjDvoV4Bd9spqL/wBWahxELkFTKyvbh8qB8OvKRKHzwAeCDtx/8+NUX8GW+NFpH7HPgq62g2V82pw12cGcsYfwARzcBq4Iy/eh6jGq7jgH66wRakB6V/P+rK78E7XVOax4u4C03/6ATsxB9Ox433WHVj1v49iTPVyXKXTwqa1JQ88Mkq2/jkD5WKnvuuv0QJE9u8ZT9pd1uAxk+9u5VqBDhI2VvjNJPk1pyWxzcJTsjBr0Z7SsZrwYhecjDKZxOgNOr03effgzPeLo87+pNMP8cuVxWOybSqgqFZh33FagekcYUkaPILQDYoQZHFB4NucvSctk0YaRtNl7jdiNZPktiPcYd7ila8idDRFgXtk2gfrN+en64vtxulmP9ZHMb/TPJYlarqmc56n/1eIVDcTxzVM/aQU2mnObFS8Sc1iGUqHDJFHRL3jS6AWj8ysE2kPBs95DNEjhcOzzf3mwv5kMurMgKTwdiclYtZ8xsbg5ppCFeGhINNfROon6cXXA/GazuktHo7mjAbmMxcuafiYebs85IdjHQSa7R8xdcS231p/YBx2TWkGkNTD9/WVxnWAgxYqjTJrliMKtC5uXvOBJ6gqXH8MwOVHaXD4yItwGjdq2Zw5HTLYRj2f0fjZnthykj01d2GC2yiYM912sjb3/WUurWVknZYQ591ScTUslSVhGr1U53KajEJwGHUN/QT8caDJ3KI6ygEaVVlgMNt9XV04IAoNff/h8b/3hsHP/HbP+EBABev/bnSvLYX+dceMaul/bsyRvBQQACfrhXqPmcoP/l6cRmT70Zkmt+Lqbx4PETlR/72fA+1L+dJ8lJ9hd20Xzkr7h3OwnA0k/JaXa9SuJJdw4S/qFVknXtij1+fhH4wBfYJ3+pX8lz16deJIL+Yxx6efRjvZu816R0iTPs6yvdb4v8bsPc1fPyqTF3up0sO999Z4mjLC+trIAo2KPbWPdgv51rD0b9j+C5wckHpoEHKNt3Y3PcoWlH8FzFcY+gLMBTE/jAO1klHx8nz906+6Mr2rGwPSyLqG0JSTrbFFx7pCR6HxV2Y5+gp/azLYsvWTGRCVz7z9f7nSFpOODyQMHlDrHsVtw4scjMuvNsyhHeg6i0Mu9borSR9wCbTgvqHvImJH7nB5SALbiB1BUEvSDw4FVRwLaYVaTpZ91Ylg/Smkz2dOD6MRsG7PCAEz54xCjMA3YQihQecAIvCAV35hlCGngdv1SX15+s53rPc30ohHrCwo39yEmQd6A8Y5GaX3nde0pwaN+ZwbcCivpFHl677ppczJCySb02jfE4Y0UDz8e7KDu0zn017bp57FJOq3ELD482N2d4tLn1MP8Uk7xwIdOMeDvEq8mQDb3H6fzE4R3+Fdf+4H/YYOjb+9N6zKnjIEeGWQFssOdU5uvzU04t8eixxfdI3j3kcGmWh0BQj8DygV9nBJ1SUgMkHwUuHaJyZF+An3E8PBn0Pg/qRKCa6Sz8gb4ggn5wRxrA49mWbFqMxFok098jMzmVzix+PskaMGCZO32evUKmqcC5dy3RaKCPQhTs8ACcT8O8FgVV+FpCGMVrKT2cey0twZTXsshVvZYtRhATv/vBITXdZhTBL1FNO2B6y2qM6KualW3McGJF0fBcKbIkUFtWpkS9xLWtgk4BVA/X8ZGsQU2WUEv4sLIDS7dMvffrafVKeZU91v9oGf58BVEJO8Zi8I0xo5j7YsOfDiP1kC9BX5Gubcx290mkKaPG5vKips/OCKDiLxSjh4eCEvYsTwmDErhWlYhXu/HibrBqG3Dvnll9nyqilyVqacS0OSs/8ZJ+XtWP5tgpcj0QUH9Wt9YuQPXNniEgBQiKUqcTNLbQ2moGF6503LzkrsBJp5zmwZMXb2ecdc55PvZ1rDB/5V9wUZHLZtqmVaC3ggQLESrMFVcVuyZchEhRXouWRKJExcmXe9qNNEj1ShrjI/jGq5QuQ6Ys19WoUx8FtbKjIUduLMjzjwb5GjVr0WSFof7T3Ts/um+KiXrrY5gRRhqur376G+CNPQY66FBs5CAXeciHJZYyZ8HSMo8a2v3fWjQKUYRilKBZ2HDhI0QeRZRRRZ3saKJNTnKjiz6GGGOKOZZYY4s9jjiTp8MXX30jJWHPwSa0VRRWOmI8ETaZWAJCgwwRI45Z+bb7X4KjjmnTboedNthovwNY+PFJoTH24cTPWHNTEXvvg10YThzNtppafP64nPFMMM5kk0wxui/Q4NVJL7JNCT5KKcNPORVUUkU1NbrunhumSXTLXTc7qWdWFk/vu2JKW9YjP5NTW6FXedpRW6Ez1HDTB2f4rpgoUvMLBxcO1s9xlK3iFg0uKVx6nfNNNvLWZdiGioIiXFO/iHM95+Wgc8LPk8zS1210QrW+gYS8xwlxtsetVaHfD+cdFIesZNyTTmNhOF9EnCfSYNGNsQhEdA4RXR+LQIVDUWLoNAZDIaLghoLBkIZCRcFQcEMebYfrp79zeZzeu/wIy8Y3/tMdY3BG7yhdI+wCbx+J5/UGeOp+50gJFpzfYPvj0xcX/Vk74wid7L3eckZjrEpdZ+8v1/DU2mk8q2xgNt0ufpA1+jJdt2W3GjcYStUaw+49Qp2hJnA+rh8BMov7D/44+fD3iL/eJDLcavLl95Af/YHBHFQcTs/bzyZ5tIeN8/647YeoljRI+tJv29P6gOvN33303/xjmzb0CHQIzUThwYjS9BcMOHyv8tOn/nfi/4cL0Quhnv5bGnkeDuL9vlau8490C7o59s3X5Xh40II862N/0Z7Uiy4mT/+g//+I/qvfS5X/U3nh1eouAAA=";var hh=`
@font-face{font-family:TL;font-weight:600;src:url(${oh}) format('woff2')}@font-face{font-family:TL;font-weight:800;src:url(${lh}) format('woff2')}@font-face{font-family:TL;font-weight:800;font-style:italic;src:url(${ch}) format('woff2')}
#tl{text-align:left;position:fixed;inset:0;z-index:2147483000;background:#05080f;color:#f4f6fb;font:600 calc(var(--u)*17)/1.2 TL,"Arial Narrow",Arial,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;--u:1px;--a:#ff5a36;--b:#0f2350;--p:rgba(9,15,31,.86)}
#tl *{box-sizing:border-box}#tl canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block}#tl .lay{position:absolute;inset:0}#tl .hid{display:none!important}#tl b,#tl h1,#tl h2{font-weight:800;margin:0}
#tl .load{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*22);background:#05080f;z-index:9}#tl .bar{width:min(46%,420px);height:4px;background:#1b2640}#tl .bar i{display:block;height:100%;background:var(--a);width:0}
#tl .logo{font:italic 800 calc(var(--u)*74)/.86 TL,Arial;letter-spacing:-.01em}#tl .logo i{color:var(--a);font-style:inherit}
#tl .shade{background:linear-gradient(90deg,rgba(4,8,18,.93) 0,rgba(4,8,18,.72) 34%,rgba(4,8,18,0) 68%)}#tl .home{padding:calc(var(--u)*54) calc(var(--u)*60);display:flex;flex-direction:column;justify-content:space-between}
#tl .menu{display:flex;flex-direction:column;gap:calc(var(--u)*5);width:calc(var(--u)*420)}#tl .it{appearance:none;border:0;background:rgba(255,255,255,.055);color:#f4f6fb;font:800 calc(var(--u)*29)/1 TL,Arial;text-align:left;padding:calc(var(--u)*14) calc(var(--u)*20);cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:1em;border-left:calc(var(--u)*5) solid transparent}#tl .it small{font:600 calc(var(--u)*17)/1.1 TL;color:#9fb0d0;text-align:right}
#tl .it.on{background:#f4f6fb;color:#0a1226;border-left-color:var(--a)}#tl .it.on small{color:#475578}#tl .it.s{font-size:calc(var(--u)*22);padding:calc(var(--u)*10) calc(var(--u)*16)}#tl .it .v{color:#ffb199}#tl .it.on .v{color:#c42c0b}
#tl .hint{color:#a9b8d6;font-size:calc(var(--u)*17)}#tl .sel{display:grid;grid-template-columns:1fr calc(var(--u)*400) 1fr;gap:calc(var(--u)*26);padding:calc(var(--u)*34) calc(var(--u)*50);align-items:end;background:linear-gradient(0deg,rgba(4,8,18,.93) 0,rgba(4,8,18,.55) 45%,rgba(4,8,18,.1) 75%)}
#tl .team{display:flex;flex-direction:column;gap:calc(var(--u)*8)}#tl .team .hd{display:flex;gap:calc(var(--u)*16);align-items:center}#tl .team canvas{width:calc(var(--u)*92);height:calc(var(--u)*92)}#tl .team h2{font-size:calc(var(--u)*42);line-height:.95}#tl .rt{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*5)}#tl .rt div{background:var(--p);padding:calc(var(--u)*8) calc(var(--u)*10);font-size:calc(var(--u)*16);color:#a9b8d6}#tl .rt b{display:block;font-size:calc(var(--u)*34);color:#fff;line-height:1}
#tl .hud{pointer-events:none}#tl .sb{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*28);display:flex;height:calc(var(--u)*42);font:800 calc(var(--u)*25)/calc(var(--u)*42) TL;background:#f4f6fb;color:#0a1226}#tl .sb span{padding:0 calc(var(--u)*11)}#tl .sb .k{width:calc(var(--u)*7);padding:0}#tl .sb .sc{background:#0a1226;color:#fff;min-width:calc(var(--u)*72);text-align:center}#tl .sb .ck{background:var(--a);color:#fff;min-width:calc(var(--u)*76);text-align:center;font-variant-numeric:tabular-nums}#tl .sb .ad{background:#0a1226;color:#fff;font-size:calc(var(--u)*20)}
#tl .pl{position:absolute;bottom:calc(var(--u)*30);width:calc(var(--u)*250);background:var(--p);padding:calc(var(--u)*8) calc(var(--u)*13);font:800 calc(var(--u)*24)/1.05 TL;border-bottom:calc(var(--u)*4) solid var(--k,#fff)}#tl .pl.l{left:calc(var(--u)*34)}#tl .pl.r{right:calc(var(--u)*34);text-align:right}#tl .pl em{font:600 calc(var(--u)*17)/1 TL;color:#a9b8d6;margin-right:.4em}#tl .st{height:calc(var(--u)*5);background:#24304c;margin-top:calc(var(--u)*7)}#tl .st i{display:block;height:100%;background:#59e08b}
#tl.pan .home{visibility:hidden}#tl .aim{position:absolute;left:0;top:0;width:calc(var(--u)*34);height:calc(var(--u)*34);border:calc(var(--u)*3) solid #ff5a36;border-radius:50%;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000}#tl .rad{position:absolute;left:50%;bottom:calc(var(--u)*24);transform:translateX(-50%);width:calc(var(--u)*226);height:calc(var(--u)*148);opacity:.88}
#tl .mk{position:absolute;left:0;top:0;will-change:transform;text-align:center;white-space:nowrap;font:800 calc(var(--u)*17)/1 TL;text-shadow:0 1px 3px #000,0 0 2px #000}#tl .mk i{display:block;width:0;height:0;margin:3px auto 0;border:calc(var(--u)*8) solid transparent;border-top:calc(var(--u)*10) solid var(--k);border-bottom:0;filter:drop-shadow(0 1px 1px #000)}#tl .pw{width:calc(var(--u)*84);height:calc(var(--u)*8);background:rgba(5,8,15,.8);margin:0 auto;border:1px solid rgba(255,255,255,.55)}#tl .pw i{all:unset;display:block;height:100%;width:0}
#tl .lt{position:absolute;left:calc(var(--u)*34);bottom:calc(var(--u)*118);display:flex;transform:translateX(-120%);transition:transform .38s cubic-bezier(.2,.9,.2,1);background:#f4f6fb;color:#0a1226;min-width:calc(var(--u)*430)}#tl .lt.on{transform:none}#tl .lt .c{width:calc(var(--u)*96);background:var(--k);display:grid;place-items:center}#tl .lt .c canvas{width:calc(var(--u)*70);height:calc(var(--u)*70)}#tl .lt .tx{padding:calc(var(--u)*11) calc(var(--u)*22)}#tl .lt h2{font-size:calc(var(--u)*39);line-height:1}#tl .lt p{margin:3px 0 0;font-size:calc(var(--u)*20);color:#46547a}
#tl .big{display:grid;place-items:center;text-align:center;opacity:0;transition:opacity .2s}#tl .big.on{opacity:1}#tl .big h1{font:italic 800 calc(var(--u)*190)/.8 TL;color:#fff;text-shadow:0 calc(var(--u)*6) calc(var(--u)*40) rgba(0,0,0,.55)}#tl .rep{position:absolute;right:calc(var(--u)*34);top:calc(var(--u)*28);background:var(--a);font:italic 800 calc(var(--u)*26)/1 TL;padding:calc(var(--u)*8) calc(var(--u)*14)}#tl .note{position:absolute;left:50%;top:calc(var(--u)*86);transform:translateX(-50%);background:var(--p);padding:calc(var(--u)*9) calc(var(--u)*20);font:800 calc(var(--u)*24)/1.1 TL;opacity:0;transition:opacity .2s}#tl .note.on{opacity:1}
#tl .panel{position:absolute;inset:0;background:rgba(4,8,18,.80);display:grid;place-items:center;overflow:auto}#tl .bx{width:min(94%,calc(var(--u)*820));display:flex;flex-direction:column;gap:calc(var(--u)*16);max-height:94%}#tl .bx h1{font-size:calc(var(--u)*50);line-height:1}#tl .cols{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*24)}#tl .stt{display:grid;grid-template-columns:4em 1fr 4em;gap:calc(var(--u)*7) 0;text-align:center;font-size:calc(var(--u)*21)}#tl .stt b{font-size:calc(var(--u)*25)}#tl .stt b.w{color:#ffb199}
#tl .list{display:flex;flex-direction:column;gap:3px;overflow:auto;max-height:calc(var(--u)*470)}#tl .keys{display:grid;grid-template-columns:auto 1fr 1fr;gap:calc(var(--u)*6) calc(var(--u)*24);font-size:calc(var(--u)*20)}#tl .keys b{color:#ffb199}#tl .fsc{display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*30);font:800 calc(var(--u)*88)/1 TL}#tl .fsc canvas{width:calc(var(--u)*100);height:calc(var(--u)*100)}#tl .gl2{display:grid;grid-template-columns:1fr 1fr;gap:1em;color:#c4d0ea;font-size:calc(var(--u)*19)}#tl .gl2 div:last-child{text-align:right}
#tl .br{display:grid;grid-template-columns:1fr 1fr 1fr;gap:calc(var(--u)*24);align-items:center}#tl .br>div{display:flex;flex-direction:column;gap:calc(var(--u)*12)}#tl .tie{background:rgba(255,255,255,.07);padding:calc(var(--u)*9) calc(var(--u)*13);font:800 calc(var(--u)*21)/1.3 TL}#tl .tie div{display:flex;justify-content:space-between}#tl .tie .me{color:#ffb199}#tl .tie .out{color:#7383a6}
#tl .stick{position:absolute;left:calc(var(--u)*46);bottom:calc(var(--u)*46);width:calc(var(--u)*170);height:calc(var(--u)*170);border-radius:50%;background:rgba(255,255,255,.10);border:2px solid rgba(255,255,255,.28);pointer-events:auto}#tl .stick i{position:absolute;left:50%;top:50%;width:42%;height:42%;margin:-21%;border-radius:50%;background:rgba(255,255,255,.5)}#tl .tb{position:absolute;border-radius:50%;width:calc(var(--u)*84);height:calc(var(--u)*84);display:grid;place-items:center;background:rgba(10,18,38,.55);border:2px solid rgba(255,255,255,.4);font:800 calc(var(--u)*18)/1 TL;pointer-events:auto}#tl .tb.d{background:var(--a)}#tl.touch .pl.l{left:50%;transform:translateX(-170%)}#tl.touch .pl.r{display:none}#tl.touch .rad{bottom:auto;top:calc(var(--u)*18);left:auto;right:calc(var(--u)*90);transform:none}
#tl .pz{position:absolute;right:calc(var(--u)*24);top:calc(var(--u)*24);pointer-events:auto;background:var(--p);width:calc(var(--u)*50);height:calc(var(--u)*50);display:grid;place-items:center;font-size:calc(var(--u)*20);cursor:pointer}
@media (prefers-reduced-motion:reduce){#tl .lt{transition:none}}`,Ut=(r,t,e)=>{let i=document.createElement(r);return t&&(i.className=t),e!==void 0&&(i.innerHTML=e),i},Bs=(r,t=160)=>{let e=di(t,t),i=e.getContext("2d");return jo(i,t/2,t/2,t*.86,r.crest),e},uh=[["Move","WASD or arrows","Left stick"],["Pass / hold to close down","M","A / Cross"],["Shoot (hold for power)","J","X / Square"],["Lob or cross / slide tackle","L","B / Circle"],["Through ball","I","Y / Triangle"],["Burst, sprint while held","P or Shift","RB or RT"],["Switch player","Q","LB / L1"],["Contain","K","LT / L2"],["Stand tackle","N",""],["Finesse shot","F","Right stick click"],["Low shot or cross, lofted through ball","O with the key","LT / L2"],["Drag back","R","Left stick click"],["Skill move","H","Right stick"],["Pause, camera","Esc, T","Start, Select"]],C0=r=>{let t=r.humans.find(i=>i.team===r.sp.team&&i.ctrl===r.sp.p);if(!t)return null;let e=r.sp.kind==="pen"?1.15:1.1;return[J((t.aim?t.aim[1]:0)*e,-1,1)*3.24,t.pow||0]},$r=class{constructor(t,e,i){this.root=t,this.in=e,this.au=i,this.menuL=Ut("div","lay"),this.hud=Ut("div","lay hud hid"),this.over=Ut("div","lay hid"),t.append(this.hud,this.menuL,this.over),this.buildHud(),this.stack=null}size(t,e){this.root.style.setProperty("--u",Math.min(t/1280,e/720).toFixed(4)+"px")}nav(t,e,i){e.innerHTML="";let n=t.map((o,l)=>{let c=Ut("button","it"+(o.small?" s":""));return c.type="button",c.tabIndex=-1,o.el=c,(o.draw=()=>{c.innerHTML=`<span>${o.t}</span>${o.v?`<span class="v">${o.v()}</span>`:o.sub?`<small>${o.sub}</small>`:""}`})(),c.onpointerenter=()=>a(l),c.onclick=f=>{if(a(l),this.au.start(),o.lr&&!o.act){let u=c.getBoundingClientRect();o.lr(f.clientX<u.left+u.width*.55&&f.clientX>0?-1:1),t.forEach(d=>d.draw()),this.au.ui("mv")}else this.au.ui("ok"),o.act?.()},e.append(c),c}),s=-1,a=(o,l)=>{o!==s&&(n[s]?.classList.remove("on"),s=o,n[o].classList.add("on"),n[o].scrollIntoView?.({block:"nearest"}),l&&this.au.ui("mv"),t[o].focus?.())};a(0),this.in.ui=o=>{this.au.start(),o==="u"?a((s+n.length-1)%n.length,1):o==="d"?a((s+1)%n.length,1):o==="l"||o==="r"?t[s].lr&&(t[s].lr(o==="l"?-1:1),t.forEach(l=>l.draw()),this.au.ui("mv")):o==="ok"?t[s].act?(this.au.ui("ok"),t[s].act()):t[s].lr&&(t[s].lr(1),t.forEach(l=>l.draw()),this.au.ui("mv")):o==="back"&&i&&(this.au.ui("back"),i())}}clear(){this.root.classList.remove("pan"),this.menuL.innerHTML="",this.menuL.className="lay",this.over.innerHTML="",this.over.className="lay hid",this.in.ui=null}panel(t,e){this.root.classList.add("pan"),this.over.innerHTML="",this.over.className="panel";let i=Ut("div","bx "+(e||""));return t&&i.append(Ut("h1","",t)),this.over.append(i),i}closePanel(){this.root.classList.remove("pan"),this.over.innerHTML="",this.over.className="lay hid",this.in.ui=null}buildHud(){let t=this.hud;t.innerHTML='<div class="sb"><span class="k h1"></span><span class="n1"></span><span class="sc"></span><span class="n2"></span><span class="k h2"></span><span class="ck"></span><span class="ad hid"></span></div><div class="pl l"><span></span><div class="st"><i></i></div></div><div class="pl r"><span></span><div class="st"><i></i></div></div><canvas class="rad" width="452" height="296"></canvas><div class="lt"><div class="c"></div><div class="tx"><h2></h2><p></p></div></div><div class="lay big"><h1></h1></div><div class="note"></div><div class="rep hid">REPLAY</div>';let e=i=>t.querySelector(i);this.e={h1:e(".h1"),h2:e(".h2"),n1:e(".n1"),n2:e(".n2"),sc:e(".sc"),ck:e(".ck"),ad:e(".ad"),l:e(".pl.l"),r:e(".pl.r"),rad:e(".rad"),lt:e(".lt"),big:e(".big"),note:e(".note"),rep:e(".rep")},this.mk=[0,1,2].map(()=>{let i=Ut("div","mk",'<div class="pw hid"><i></i></div><span></span><i class="ar"></i>');return t.append(i),i}),this.rg=this.e.rad.getContext("2d"),this.aim=Ut("div","aim hid"),t.append(this.aim)}startHud(t,e){this.kits=e;let[i,n]=t.sides;this.e.n1.textContent=i.t.abbr,this.e.n2.textContent=n.t.abbr,this.e.h1.style.background=e[0].a,this.e.h2.style.background=e[1].a,this.e.lt.classList.remove("on"),this.e.big.classList.remove("on"),this.hud.classList.remove("hid"),this.last={},this.timers={}}after(t,e,i){this.timers=this.timers||{},this.timers[t]={t:e,f:i}}note(t,e=1.8){this.e.note.textContent=t,this.e.note.classList.add("on"),this.after("note",e,()=>this.e.note.classList.remove("on"))}bigText(t,e=2.4){this.e.big.firstChild.textContent=t,this.e.big.classList.add("on"),this.after("big",e,()=>this.e.big.classList.remove("on"))}third(t,e,i,n=4){let s=this.e.lt;s.style.setProperty("--k",t.home.a);let a=s.querySelector(".c");a.innerHTML="",a.append(Bs(t)),s.querySelector("h2").textContent=e,s.querySelector("p").textContent=i,s.classList.add("on"),this.after("lt",n,()=>s.classList.remove("on"))}set(t,e,i){this.last[t]!==i&&(this.last[t]=i,e.textContent=i)}tick(t,e,i,n,s){for(let _ in this.timers){let R=this.timers[_];R&&(R.t-=t)<=0&&(this.timers[_]=null,R.f())}let a=e.minute(),o=e.period*45,l=a>o,c=l?o:a,h=Math.floor(c%1*60);this.set("ck",this.e.ck,e.so?"PENS":`${String(Math.floor(c)).padStart(2,"0")}:${String(h).padStart(2,"0")}`),this.set("sc",this.e.sc,`${e.score[0]} - ${e.score[1]}`);let f=e.added&&!e.so;f!==this.last.adv&&(this.last.adv=f,this.e.ad.classList.toggle("hid",!f)),f&&this.set("ad",this.e.ad,`+${Math.round(e.added/e.half*45)}`);let u=i.mode==="replay";u!==this.last.rep&&(this.last.rep=u,this.e.rep.classList.toggle("hid",!u));let d=["play","set","dead"].includes(e.state)&&!u&&i.mode==="broadcast",g=!!i.close;g!==this.last.cl&&(this.last.cl=g,this.e.rad.style.visibility=g?"hidden":"");let x=d&&g&&e.state==="set"&&!e.sp.taken&&C0(e);if(x){let _=i.screenPos(e.dir[e.sp.team]*52.5,.5+x[1]*1.9,x[0],{});this.aim.style.transform=`translate(${_.x*n}px,${_.y*s}px) translate(-50%,-50%)`}if(!!x!==this.last.tg&&(this.last.tg=!!x,this.aim.classList.toggle("hid",!x)),d!==this.last.live){this.last.live=d;for(let _ of[this.e.l,this.e.r,this.e.rad])_.classList.toggle("hid",!d)}let m=e.humans,p=m[0]?.ctrl||(e.last?.team===0?e.last:e.sides[0].pl[9]),y=m[1]?m[1].ctrl:e.owner&&e.owner.team!==p.team?e.owner:this.rp&&this.rp.team!==p.team?this.rp:e.sides[1-p.team].pl[9];this.rp=y;for(let[_,R,S]of[[this.e.l,p,"pl"],[this.e.r,y,"pr"]]){let w=R.vi+R.d.name;this.last[S]!==w&&(this.last[S]=w,_.firstChild.innerHTML=`<em>${R.d.num}</em>${R.d.name}`,_.style.setProperty("--k",this.kits[R.team].a));let A=Math.round(R.stam*100);if(this.last[S+"s"]!==A){this.last[S+"s"]=A;let b=_.querySelector(".st i");b.style.width=A+"%",b.style.background=A>55?"#59e08b":A>30?"#ffc53d":"#ff5a4d"}}let v=this.o=this.o||{};this.mk.forEach((_,R)=>{let S=null,w="",A="",b=0;if(R<2){let L=m[R];L&&d&&L.ctrl&&!L.ctrl.off&&(S=L.ctrl,w=R?"#3fc4ff":"#ff5a36",A=S.d.name,b=L.pow||0)}else d&&e.recv&&m.length&&e.recv!==m[0].ctrl&&e.recv.team===m[0].team&&(S=e.recv,w="rgba(255,255,255,.7)");if(!S){_._v!==0&&(_.style.display="none",_._v=0);return}let M=i.s[S.vi];i.screenPos(M.x,M.y+S.d.h+.32,M.z,v),_._v!==1&&(_.style.display="",_._v=1),_.style.transform=`translate(${(J(v.x,.03,.97)*n).toFixed(1)}px,${(J(v.y,.06,.97)*s).toFixed(1)}px) translate(-50%,-100%)`,_._n!==A+w&&(_._n=A+w,_.children[1].textContent=A,_.style.setProperty("--k",w));let I=_.children[0],k=b>0;I._o!==k&&(I._o=k,I.classList.toggle("hid",!k)),k&&(I.firstChild.style.width=b*100+"%",I.firstChild.style.background=b<.6?"#59e08b":b<.85?"#ffc53d":"#ff5a4d")}),this.rt=(this.rt||0)-t,this.rt<=0&&d&&(this.rt=.05,this.radar(e))}radar(t){let e=this.rg,i=452,n=296,s=o=>i/2+o/(52.5+2)*i/2,a=o=>n/2+o/36*n/2;e.clearRect(0,0,i,n),e.fillStyle="rgba(8,20,14,.62)",e.fillRect(0,0,i,n),e.strokeStyle="rgba(255,255,255,.42)",e.lineWidth=2,e.strokeRect(s(-52.5),a(-34),s(52.5)-s(-52.5),a(34)-a(-34)),e.beginPath(),e.moveTo(s(0),a(-34)),e.lineTo(s(0),a(34)),e.stroke(),e.beginPath(),e.ellipse(s(0),a(0),38,38,0,0,7),e.stroke();for(let o of[-1,1])e.strokeRect(Math.min(s(o*52.5),s(o*(52.5-16.5))),a(-20.2),68,a(20.2)-a(-20.2));for(let o of t.all){if(o.off)continue;let l=this.kits[o.gk?2+o.team:o.team].a,c=t.humans.some(h=>h.ctrl===o);e.beginPath(),e.arc(s(o.x),a(o.z),c?11:8,0,7),e.fillStyle=l,e.fill(),e.lineWidth=c?4:2,e.strokeStyle=c?"#ff5a36":o.team?"#0008":"#fffa",e.stroke()}e.beginPath(),e.arc(s(t.b.x),a(t.b.z),6,0,7),e.fillStyle="#fff",e.fill(),e.lineWidth=2,e.strokeStyle="#000",e.stroke()}stats(t,e,i){let n=this.panel(""),[s,a]=t.sides,o=t.stats,l=Ut("div","fsc");l.append(Bs(s.t),Ut("span","",`${t.score[0]} - ${t.score[1]}`),Bs(a.t)),n.append(Ut("h1","",e),l);let c=g=>t.log.filter(x=>x.type==="goal"&&x.team===g).map(x=>`${x.p.d.name} ${Math.floor(x.min)+1}'${x.own?" (OG)":""}`).concat(t.log.filter(x=>x.type==="red"&&x.team===g).map(x=>`${x.p.d.name} red ${Math.floor(x.min)+1}'`)).join("<br>");t.so&&(l.children[1].textContent=`${t.score[0]} (${t.so.s[0]}) - (${t.so.s[1]}) ${t.score[1]}`),n.append(Ut("div","gl2",`<div>${c(0)}</div><div>${c(1)}</div>`));let h=o[0].poss+o[1].poss||1,f=Math.round(o[0].poss/h*100),u=[["Possession",f,100-f,"%"],["Shots",o[0].shots,o[1].shots],["On target",o[0].on,o[1].on],["Expected goals",o[0].xg.toFixed(2),o[1].xg.toFixed(2)],["Pass accuracy",Math.round(o[0].ok/(o[0].pass||1)*100),Math.round(o[1].ok/(o[1].pass||1)*100),"%"],["Tackles won",o[0].tackles,o[1].tackles],["Corners",o[0].corners,o[1].corners],["Fouls",o[0].fouls,o[1].fouls]];n.append(Ut("div","stt",u.map(g=>`<b class="${+g[1]>+g[2]?"w":""}">${g[1]}${g[3]||""}</b><span>${g[0]}</span><b class="${+g[2]>+g[1]?"w":""}">${g[2]}${g[3]||""}</b>`).join("")));let d=Ut("div","list");n.append(d),this.nav(i,d)}touchPad(t){let e=this.hud,i=Ut("div","stick","<i></i>"),n=t.t;e.append(i),this.root.classList.add("touch");let s=null,a=o=>{let l=i.getBoundingClientRect(),c=l.width/2,h=(o.clientX-l.left-c)/c,f=(o.clientY-l.top-c)/c,u=Math.hypot(h,f),d=u>1?1/u:1;n.x=u<.15?0:h*d,n.z=u<.15?0:f*d,n.b.sprint=u>1.12?1:0,i.firstChild.style.transform=`translate(${n.x*c*.8}px,${n.z*c*.8}px)`};i.onpointerdown=o=>{s=o.pointerId,i.setPointerCapture(s),a(o)},i.onpointermove=o=>{o.pointerId===s&&a(o)},i.onpointerup=i.onpointercancel=()=>{s=null,n.x=n.z=0,n.b.sprint=0,i.firstChild.style.transform=""};for(let[o,l,c,h]of[["Pass","pass",130,36],["Shoot","shoot",36,86],["Through","through",128,136],["Lob","lob",226,86],["Switch","switch",226,186],["Skill","skill",36,186]]){let f=Ut("div","tb",o);f.style.right=`calc(var(--u)*${c})`,f.style.bottom=`calc(var(--u)*${h})`,f.onpointerdown=u=>{u.preventDefault(),f.setPointerCapture(u.pointerId),n.b[l]=1,f.classList.add("d")},f.onpointerup=f.onpointercancel=()=>{n.b[l]=0,f.classList.remove("d")},e.append(f)}}};var I0=["Amateur","Pro","World Class","Legend"],fh=[120,180,240,360,600],dh={night:"Night",sunset:"Sunset",day:"Day"},P0=["Performance","High","Ultra"],ds=(r,t,e)=>r[(r.indexOf(t)+e+r.length)%r.length],ll=class{constructor(t,e){this.base=t,this.exitCb=e,this.alone=!e;let i=(()=>{try{return JSON.parse(localStorage.getItem("touchline")||"{}")}catch{return{}}})();this.set=Object.assign({diff:1,half:240,time:"night",q:matchMedia("(pointer:coarse)").matches?0:1,cam:"TV",vol:8,mus:6,h:0,a:1,auto:!0,assist:!0},i.set),hs[this.set.cam]||(this.set.cam="TV"),this.cup=i.cup||null,this.root=Ut("div"),this.root.id="tl";let n=Ut("style","",hh);this.cv=Ut("canvas","gl"),this.root.append(n,this.cv),document.body.append(this.root),this.in=new qr(this.root),this.in.on=!0,this.au=new Yr,this.ui=new $r(this.root,this.in,this.au),this.ui.size(innerWidth,innerHeight),this.rs=()=>this.resize(),addEventListener("resize",this.rs),this.running=!0,this.state="load",this.load()}save(){try{localStorage.setItem("touchline",JSON.stringify({set:this.set,cup:this.cup}))}catch{}}async load(){let t=Ut("div","lay load",'<div class="logo">TOUCH<i>LINE</i></div><div class="bar"><i></i></div><div class="hint">Loading players</div>');this.root.append(t);let e=t.querySelector(".bar i"),i=t.querySelector(".hint"),n=()=>new Promise(s=>setTimeout(s,30));try{this.pack=await Vc(this.base+"players.wasm",a=>{e.style.width=a*70+"%"}),i.textContent="Opening the gates",e.style.width="75%",await n(),await document.fonts.load("800 30px TL").catch(()=>0),Kc(this.pack),this.stage=new Vr(this.cv,this.set.q),this.crowd=new Fr(this.pack,this.stage.sc),this.view=new Wr(this.stage,this.crowd),this.applyAudio(),this.resize(),e.style.width="85%",await n(),this.stageFor(ee[this.set.h],ee[this.set.a]),e.style.width="95%",await n(),this.home(),matchMedia("(pointer:coarse)").matches&&this.ui.touchPad(this.in),this.frame(performance.now(),1),t.remove(),this.lastT=performance.now();let s=a=>{if(this.running){this.raf=requestAnimationFrame(s);try{this.frame(a)}catch(o){console.error("TL frame",o.stack),(this.errs=(this.errs||0)+1)>30&&(this.running=!1,this.exit())}}};this.raf=requestAnimationFrame(s),window.TLready=1}catch(s){console.error("TL load",s.stack||s),i.textContent="Could not start: "+(s.message||s)+". This mode needs WebGL 2.";let a=Ut("button","it s","Back");a.onclick=()=>this.exit(),t.append(a),this.in.ui=o=>{(o==="back"||o==="ok")&&this.exit()}}}resize(){if(!this.stage)return;let t=this.root.clientWidth||innerWidth,e=this.root.clientHeight||innerHeight;this.W=t,this.H=e,this.ui.size(t,e),this.stage.resize(t,e,Math.min(devicePixelRatio||1,[1,1.5,2][this.set.q]))}stageFor(t,e){let i=[t.abbr,e.abbr,this.set.time,this.set.q].join();this.stK!==i&&(this.stK=i,this.stage.build(t,e,this.set.time))}applyAudio(){this.au.vol=this.set.vol/8,this.au.mus=this.set.mus/8,this.au.g&&(this.au.g.gain.value=this.au.vol),this.au.mg&&this.au.mt&&(this.au.mg.gain.value=.5*this.au.mus)}pose(t,e,i){let[n,s]=t,a=al(n,s,e),o=new Os({teams:[n,s],half:240,seed:7});this.m=o,o.state="pose",o.all.forEach(h=>{h.off=!0,h.act=null,h.vx=h.vz=0});let l=h=>o.sides[h].pl.slice(5).sort((f,u)=>u.d.ovr-f.d.ovr),c=(h,f,u,d)=>{h.off=!1,h.x=f,h.z=u,h.face=d};if(i){let h=l(0);c(h[0],0,0,.12),c(h[1],.95,-1.1,-.1),c(h[2],-.9,-1.3,.25),this.view.mo={x:0,z:0,d:5.4,h:1.2,a:.06,off:-1.05,f:27}}else{let h=l(0),f=l(1);c(h[0],-1.75,0,.25),c(h[1],-2.7,-.9,.3),c(f[0],1.75,0,-.25),c(f[1],2.7,-.9,-.3),this.view.mo={x:0,z:0,d:7,h:1.02,a:0,off:0,f:32}}o.b.set(i?.42:0,.11,i?.45:.7),this.view.setMatch(o,a),this.view.mode="menu",this.view.cutTo=1;for(let h=0;h<5;h++)this.view.sync(1,1/60)}home(){this.state="menu",this.ui.clear(),this.ui.hud.classList.add("hid"),this.pose([ee[this.set.h],ee[this.set.a]],!0,!0),this.au.music(!0);let t=this.ui.menuL;t.className="lay shade home",t.append(Ut("div","",'<div class="logo">TOUCH<i>LINE</i></div><div class="hint" style="margin-top:.7em">Eleven a side. Ten clubs. One ball.</div>'));let e=Ut("div","menu");t.append(e,Ut("div","hint","Arrows and Enter, a gamepad, or the mouse")),this.ui.nav([{t:"Kick Off",sub:"You against the computer",act:()=>this.select("1p")},{t:"Touchline Cup",sub:this.cup?"Carry on your run":"Three wins for the trophy",act:()=>this.cupScreen()},{t:"Two Players",sub:"Same screen, pad needed",act:()=>this.select("2p")},{t:"Watch",sub:"Computer against computer",act:()=>this.select("cpu")},{t:"Controls",act:()=>this.controls(()=>this.home())},{t:"Settings",act:()=>this.settings(()=>this.home())},...this.alone?[]:[{t:"Back to Liquid Soccer",act:()=>this.exit()}]],e,()=>{this.alone||this.exit()})}controls(t){let e=this.ui.panel("Controls");e.append(Ut("div","keys","<b></b><b>Keyboard</b><b>Gamepad</b>"+uh.map(n=>`<span>${n[0]}</span><span>${n[1]}</span><span>${n[2]}</span>`).join("")));let i=Ut("div");e.append(i),this.ui.nav([{t:"Back",small:1,act:t}],i,t)}settings(t){let e=this.set,i=this.ui.panel("Settings"),n=Ut("div","list");i.append(n);let s=()=>{this.save(),this.applyAudio()},a=()=>{s(),t()};this.ui.nav([{t:"Graphics",small:1,v:()=>P0[e.q],lr:o=>{e.q=ds([0,1,2],e.q,o),this.stage.scale=1,this.stage.setQuality(e.q),this.resize();let l=this.m;this.stageFor(l.sides[0].t,l.sides[1].t),s()}},{t:"Lower resolution if it runs slowly",small:1,v:()=>e.auto?"On":"Off",lr:()=>{e.auto=!e.auto,e.auto||(this.stage.scale=1,this.stage.resize(this.W,this.H,this.stage.dpr,1)),s()}},{t:"Move assist",small:1,v:()=>e.assist?"On":"Off",lr:()=>{e.assist=!e.assist,this.m?.humans?.forEach(o=>{o.assist=e.assist}),s()}},{t:"Camera",small:1,v:()=>e.cam,lr:o=>{e.cam=ds(Object.keys(hs),e.cam,o),this.view.kind=e.cam,s()}},{t:"Sound",small:1,v:()=>e.vol,lr:o=>{e.vol=J(e.vol+o,0,10),s()}},{t:"Menu music",small:1,v:()=>e.mus,lr:o=>{e.mus=J(e.mus+o,0,10),s()}},{t:"Done",small:1,act:a}],n,a)}select(t,e){let i=this.set;this.state="menu",this.ui.clear(),i.a===i.h&&(i.a=(i.h+1)%10);let n=this.ui.menuL;n.className="lay sel";let s=Ut("div","team"),a=Ut("div"),o=Ut("div","team");n.append(s,a,o);let l=Ut("div","menu");l.style.width="100%",a.append(l);let c=rl(ee[i.h].home,ee[i.a].home),h=(x,m)=>{let p=v=>{let _=m.players.slice(0,11).filter(v);return Math.round(_.reduce((R,S)=>R+S.ovr,0)/_.length)};x.innerHTML="";let y=Ut("div","hd");y.append(Bs(m),Ut("div","",`<h2>${m.name}</h2><span class="hint">${m.form}, ${m.stadium}</span>`)),x.append(y,Ut("div","rt",[["OVR",p(()=>1)],["ATT",p(v=>["ST","LW","RW","AM"].includes(v.role))],["MID",p(v=>["CM","DM","AM","LM","RM"].includes(v.role))],["DEF",p(v=>["CB","LB","RB","GK"].includes(v.role))]].map(v=>`<div>${v[0]}<b>${v[1]}</b></div>`).join("")))},f=()=>{c=rl(ee[i.h].home,ee[i.a].home),h(s,ee[i.h]),h(o,ee[i.a]),this.pose([ee[i.h],ee[i.a]],c)};f();let u=(x,m)=>{do i[x]=(i[x]+m+10)%10;while(i.h===i.a);f()},d=()=>{this.save(),e?this.cupScreen():this.home()},g=[{t:"Play",act:()=>{this.save(),this.play(t,c)}}];e||g.push({t:t==="1p"?"Your club":"Home club",small:1,v:()=>ee[i.h].name,lr:x=>u("h",x)},{t:"Opponent",small:1,v:()=>ee[i.a].name,lr:x=>u("a",x)}),g.push({t:"Kit",small:1,v:()=>c?"Away side changes":"Both home",lr:()=>{c=!c,this.pose([ee[i.h],ee[i.a]],c)}},{t:"Difficulty",small:1,v:()=>I0[i.diff],lr:x=>{i.diff=J(i.diff+x,0,3)}},{t:"Half length",small:1,v:()=>fh.includes(i.half)?i.half/60+" min":"4 min",lr:x=>{i.half=ds(fh,i.half,x)}},{t:"Time of day",small:1,v:()=>dh[i.time],lr:x=>{i.time=ds(Object.keys(dh),i.time,x),this.stageFor(ee[i.h],ee[i.a])}},{t:"Back",small:1,act:d}),this.ui.nav(g,l,d)}cupScreen(){this.state="menu";let t=this.set;if(!this.cup){this.ui.clear();let o=this.ui.panel("Pick your club for the cup"),l=Ut("div","list");o.append(l),this.ui.nav(ee.map((c,h)=>({t:c.name,small:1,sub:"OVR "+c.ovr,act:()=>{let f=ee.map((u,d)=>d).filter(u=>u!==h).sort(()=>Math.random()-.5).slice(0,7);this.cup={me:h,r:0,ties:[[[h,f[0]],[f[1],f[2]],[f[3],f[4]],[f[5],f[6]]]],res:[]},this.save(),this.cupScreen()}})),l,()=>this.home());return}this.ui.clear();let e=this.cup,i=this.ui.panel(e.won?"You won the Touchline Cup":e.out?"Knocked out":["Quarter final","Semi final","The final"][e.r]),n=Ut("div","br");for(let o=0;o<3;o++){let l=Ut("div");for(let c=0;c<[4,2,1][o];c++){let h=e.ties[o]?.[c],f=e.res[o]?.[c],u=d=>h?`<div class="${h[d]===e.me?"me":""} ${f&&f.w!==h[d]?"out":""}"><span>${ee[h[d]].name}</span><span>${f?f.s[d]:""}</span></div>`:"<div><span>To be decided</span></div>";l.append(Ut("div","tie",u(0)+u(1)))}n.append(l)}i.append(n);let s=Ut("div","list");i.append(s);let a=[];!e.won&&!e.out&&a.push({t:"Go to the match",act:()=>{let o=e.ties[e.r].find(l=>l.includes(e.me));t.h=e.me,t.a=o[0]===e.me?o[1]:o[0],this.stageFor(ee[t.h],ee[t.a]),this.select("cup",1)}}),a.push({t:e.won||e.out?"New cup":"Give up and start again",small:1,act:()=>{this.cup=null,this.save(),this.cupScreen()}},{t:"Back",small:1,act:()=>this.home()}),this.ui.nav(a,s,()=>this.home())}cupResult(t){let e=this.cup,i=e.r,n=e.ties[i],s=t.score,a=s[0]!==s[1]?s[0]>s[1]?0:1:t.so.s[0]>t.so.s[1]?0:1;if(e.res[i]=n.map(o=>{if(o.includes(e.me)){let u=o[0]===e.me?0:1,d=o[1-u],g=[],x=t.so?t.so.s:null;return g[u]=s[0]+(x?` (${x[0]})`:""),g[1-u]=s[1]+(x?` (${x[1]})`:""),{s:g,w:a?d:e.me}}let l=()=>Math.min(4,Math.random()*Math.random()*5|0),c=(ee[o[0]].ovr-ee[o[1]].ovr)*.06,h=l(),f=l();return h===f&&(Math.random()+c>.5?h++:f++),{s:[h,f],w:h>f?o[0]:o[1]}}),a)e.out=1;else if(i===2)e.won=1;else{let o=e.res[i].map(l=>l.w);e.ties[i+1]=[];for(let l=0;l<o.length;l+=2)e.ties[i+1].push([o[l],o[l+1]]);e.r++}this.save()}play(t,e){let i=this.set,n=ee[i.h],s=ee[i.a];this.mode=t,this.alt=e,this.stageFor(n,s),this.au.music(!1),this.ui.clear();let a=this.in.pads().length,o=t==="cpu"?[]:t==="2p"?a>1?[{team:0,pad:this.in.source("pad",0)},{team:1,pad:this.in.source("pad",1)}]:[{team:0,pad:this.in.source("key")},{team:1,pad:this.in.source("pad",0)}]:[{team:0,pad:this.in.source("any")}];this.kits=al(n,s,e);let l=this.m=new Os({teams:[n,s],humans:o.map(c=>({...c,assist:i.assist})),diff:i.diff,half:i.half});this.view.kind=i.cam,this.view.setMatch(l,this.kits),this.view.mode="intro",this.view.it=0,this.view.cutTo=1,this.view.sx=void 0,this.ui.startHud(l,this.kits),this.ui.third(n,`${n.name} v ${s.name}`,n.stadium,6.5),this.state="intro",this.acc=0,this.ex=.4,this.in.any=0,this.rpq=null,this.au.start(),t==="2p"&&!a&&this.ui.note("Connect a gamepad for player two",5)}end(){this.state="menu",this.ui.hud.classList.add("hid"),this.mode==="cup"?(this.cupScreen(),this.pose([ee[this.set.h],ee[this.set.a]],this.alt,!0),this.view.mo.off=0):this.home(),this.au.music(!0)}pause(){if(this.state!=="play")return;this.state="pause";let t=this.m,e=t.humans[0]?.team??0,i=t.sides[e],n=()=>{this.ui.closePanel(),this.state="play",this.lastT=performance.now()},s=()=>{let o=this.ui.panel("Paused"),l=Ut("div","list");o.append(l),this.ui.nav([{t:"Resume",act:n},{t:"Formation",small:1,v:()=>i.form,lr:c=>{i.form=ds(Object.keys(Gr),i.form,c)}},{t:"Mentality",small:1,v:()=>["Defensive","Balanced","Attacking"][i.mental+1],lr:c=>{i.mental=J(i.mental+c,-1,1)}},{t:"Line and pressing",small:1,v:()=>["Low block","Balanced","High press"][i.line+1],lr:c=>{i.line=J(i.line+c,-1,1),i.press=i.line}},{t:"Substitutions",small:1,sub:t.subs[e]+" left",act:a},{t:"Settings",small:1,act:()=>this.settings(s)},{t:"Controls",small:1,act:()=>this.controls(s)},{t:"Leave match",small:1,act:()=>{let c=this.ui.panel("Leave this match?"),h=Ut("div","list");c.append(h),this.ui.nav([{t:"Keep playing",small:1,act:s},{t:this.mode==="cup"?"Leave (replay the tie later)":"Leave",small:1,act:()=>this.end()}],h,s)}}],l,n)},a=()=>{let o=this.ui.panel("Who comes off?"),l=Ut("div","list");o.append(l),this.ui.nav([...i.pl.filter(c=>!c.off).map(c=>({t:`${c.d.num} ${c.d.name}`,small:1,sub:`${t.slot(c).role}, ${c.d.ovr}, energy ${Math.round(c.stam*100)}%`,act:()=>{let h=this.ui.panel(`Who replaces ${c.d.name}?`),f=Ut("div","list");h.append(f),this.ui.nav([...i.bench.map(u=>({t:`${u.num} ${u.name}`,small:1,sub:`${u.role}, ${u.ovr}`,act:()=>{t.sub(e,c.i,u),s()}})),{t:"Back",small:1,act:a}],f,a)}})),{t:"Back",small:1,act:s}],l,s)};t.subs[e]<0||s()}events(){let t=this.m,e=this.au,i=this.ui,n=this.view,s=a=>a.d.name;for(let a of t.ev)switch(a.type){case"kick":e.kick(a.v);break;case"touch":e.touch();break;case"trap":a.v>6&&e.touch();break;case"ballhit":a.what==="bounce"?e.bounce(a.v):a.what==="net"?(e.net(),this.stage.hitNet(a.x,a.y,a.z,a.v)):a.what==="side"?e.net():a.what==="post"&&(e.post(),this.ex=1,n.shake=.08);break;case"shot":this.ex=Math.max(this.ex,.55+a.xg*.5),this.shotT=t.t,this.sg=t.dir[a.team];break;case"save":e.thud(.6),this.ex=.85,this.svT=t.t,a.xg>.12&&(this.rpq={a:this.shotT-2,b:t.t+.9,s:this.sg});break;case"miss":this.ex=.7,(a.near&&a.xg>.06||a.xg>.3)&&(this.rpq={a:this.shotT-2,b:t.t+.4,s:this.sg});break;case"catch":e.thud(.3);break;case"block":e.thud(.5);break;case"tackle":e.thud(.45);break;case"slide":e.slide();break;case"foul":e.whistle(1),e.thud(.7),this.ex=.75,i.note(a.pen?"Penalty!":`Foul by ${s(a.p)}`),n.ref.act={type:"point",t:0,dur:1.8},this.rpq=null;break;case"yellow":i.third(t.sides[a.team].t,s(a.p),a.p.yellow>1?"Second yellow card":"Yellow card",3.4);break;case"red":this.ex=1,i.third(t.sides[a.team].t,s(a.p),"Red card",4);break;case"offside":e.whistle(1),i.note("Offside");break;case"corner":this.ex=Math.max(this.ex,.5);break;case"added":i.note(`${a.n} added minute${a.n>1?"s":""}`,3);break;case"sub":n.refresh(a.p),i.third(t.sides[a.team].t,`On: ${a.in.name}`,`Off: ${a.out.name}`,3.5);break;case"set":a.kind==="kickoff"&&e.whistle(1);break;case"half":e.whistle(2,1);break;case"full":e.whistle(3,1);break;case"goal":{this.ex=1.15,n.mode="celebrate",e.whistle(1),this.stage.flashC.value.set(t.sides[a.team].t.crest.c1),this.goalE=a,this.gR=0,i.bigText("GOAL",2.2),i.after("gl",2.3,()=>{let o=t.log.filter(l=>l.type==="goal"&&l.p===a.p&&!l.own).length;i.third(t.sides[a.team].t,`${s(a.p)}${a.own?" (own goal)":""}`,`${Math.floor(a.min)+1}'${a.as?`, set up by ${s(a.as)}`:""}${!a.own&&o>1?o===2?", second of the match":o===3?", hat-trick":`, goal number ${o}`:""}`,5)});break}case"pen":this.ex=a.ok?1.1:.8,i.bigText(a.ok?"SCORED":"MISSED",1.5);break}t.ev.length=0}frame(t,e){let i=e?.016666666666666666:J((t-this.lastT)/1e3,0,.1);this.lastT=t,(this.W!==this.root.clientWidth||this.H!==this.root.clientHeight)&&this.resize(),this.in.poll();let n=this.stage,s=this.view,a=this.m,o=this.ui;e||this.perf(i),n.tick(i);let l=this.state;this.in.camKey&&(this.in.camKey=0,l==="play"&&(this.set.cam=ds(Object.keys(hs),this.set.cam,1),s.kind=this.set.cam,o.note(this.set.cam+" camera",1.2),this.save()));let c=this.in.menu;if(this.in.menu=0,l==="menu")s.sync(1,i),s.camera(i),this.ex=.12;else if(l==="intro")s.sync(1,i),s.camera(i),(s.it>7.4||this.in.any&&s.it>.8)&&(this.state="play",s.mode="broadcast",s.cutTo=1,o.e.lt.classList.remove("on"),a.st=0,a.sp&&(a.sp.t=0)),o.tick(i,a,s,this.W,this.H);else if(l==="play"){if(s.mode==="replay"){let g=this.in.any&&this.rsT>.5;this.rsT=(this.rsT||0)+i,g?s.endReplay():s.stepReplay(i),s.mode!=="replay"&&(this.wipe=this.wipe>0?this.wipe:1e-4,a.state==="goal"&&(a.st=a.goalFor),this.sync1=1,a.humans.forEach(x=>x.pad.read())),s.camera(i)}else{for(this.acc=Math.min(this.acc+i,.1);this.acc>=us&&(this.acc-=us,s.snapPrev(),a.step(),this.events(),!["half","full"].includes(a.state)););if(s.sync(J(this.acc/us,0,1),i),a.state==="goal"){if(s.mode="celebrate",a.st>5.2&&!this.gR){this.gR=1;let g=this.goalE;s.startReplay((this.shotT>g.t-4?this.shotT:g.t-1)-2.6,g.t+1.6,a.dir[g.team])?(this.wipeTo(),this.rsT=0,this.in.any=0):a.st=a.goalFor}}else s.mode==="celebrate"&&(s.mode="broadcast",s.cutTo=1,this.wipeTo());if(this.rpq&&(a.state==="dead"&&a.st>.5||a.state==="set")){let g=this.rpq;this.rpq=null,!a.so&&a.t-g.b<3&&s.startReplay(g.a,g.b,g.s)&&(s.rp.k=0,this.wipeTo(),this.rsT=0,this.in.any=0)}a.state!=="play"||a.t-(this.svT||0)>4&&(this.rpq=null),s.camera(i)}let d=Math.abs(a.b.x)>30?.22:0;this.ex+=(.16+d+(a.owner&&Math.abs(a.b.x)>38?.12:0)-this.ex)*(1-Math.exp(-i*(a.state==="goal"?.12:.75))),o.tick(i,a,s,this.W,this.H),c&&s.mode!=="replay"&&this.pause(),a.state==="half"?(this.state="break",o.stats(a,"Half time",[{t:"Second half",act:()=>{o.closePanel(),a.secondHalf(),s.cutTo=1,this.state="play",this.wipeTo()}}])):a.state==="full"&&(this.mode==="cup"&&a.score[0]===a.score[1]&&!a.so?(a.startShootout(),o.note("Penalty shoot-out",3)):(this.state="break",this.mode==="cup"&&this.cupResult(a),o.stats(a,"Full time",[{t:"Continue",act:()=>{o.closePanel(),this.end()}}].concat(this.mode==="cup"?[]:[{t:"Rematch",small:1,act:()=>{o.closePanel(),this.play(this.mode,this.alt)}}])))),this.in.any=0}else s.sync(1,l==="break"?i:0),s.camera(i);let h=n.fin.uniforms.wipe;this.wipe>0&&(this.wipe+=i/.75,this.wipe>=1&&(this.wipe=0)),h.value=this.wipe||0;let f=a.state==="goal";n.flash.value+=((f?1:0)-n.flash.value)*Math.min(1,i*4);let u=f?a.goalTeam?-1:1:0;n.ex.value+=(J(f?u>0?1:.05:this.ex*.75-.04,0,1)-n.ex.value)*Math.min(1,i*3),n.exA.value+=(J(f?u<0?1:.05:this.ex*.75-.04,0,1)-n.exA.value)*Math.min(1,i*3),a.sides&&n.screen(a.sides[0].t,a.sides[1].t,a.score,a.state==="pose"?"TOUCHLINE":Math.floor(Math.min(a.minute(),a.period*45))+"'",f?"GOAL":null),this.au.crowd(l!=="load",l==="pause"?.05:f?1.15:this.ex,i),n.render()}wipeTo(){this.wipe=.3,this.stage.fin.uniforms.wc.value.set(this.stage.flashC.value.getHex()===16777215?"#ff5a36":this.stage.flashC.value)}perf(t){if(!this.set.auto||t>.09||document.hidden)return;let e=this.pf=this.pf||{s:0,n:0};if(e.s+=t,++e.n<90)return;let i=e.s/e.n*1e3;e.s=e.n=0;let n=this.stage,s=n.scale;i>21?s=Math.max(.5,s*J(17/i,.75,.94)):i<17.2&&s<1&&(e.up=(e.up||0)+1)>6&&(s=Math.min(1,s*1.05),e.up=0),Math.abs(s-n.scale)>.01&&(n.scale=s,n.resize(n.w,n.h,n.dpr,1))}exit(){this.running=!1,cancelAnimationFrame(this.raf),this.save(),this.au.music(!1),this.au.c?.close?.(),this.in.dispose(),removeEventListener("resize",this.rs);try{this.stage?.r.dispose(),this.stage?.r.forceContextLoss()}catch{}this.root.remove(),window.TL=null,this.exitCb?.()}};window.TouchlineStart=(r,t)=>{if(!window.TL)return window.TL=new ll(r,t),window.TL};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
