(()=>{var Qc=Uint8Array.fromBase64||(()=>{for(var s=new Uint8Array(128),e=0;e<64;e++)s[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return n=>{for(var i=n.length,r=new Uint8Array((i-(n[i-1]=="=")-(n[i-2]=="="))*3/4|0),a=0,o=0;a<i;){var l=s[n.charCodeAt(a++)],c=s[n.charCodeAt(a++)],h=s[n.charCodeAt(a++)],d=s[n.charCodeAt(a++)];r[o++]=l<<2|c>>4,r[o++]=c<<4|h>>2,r[o++]=h<<6|d}return r}})();var rn=(s,e)=>t(s,e),jc=null,eh="";function Ht(s){let e=state.settings.language;return e!==eh&&(jc=new Intl.NumberFormat([LOCALES[e],"en-GB"],{numberingSystem:"latn"}),eh=e),jc.format(s)}var os=()=>calendarWords(),pl=s=>{let[e,n,i]=s.split("-").map(Number);return dateText(Date.UTC(e,n-1,i,12))},Zr=()=>fabPlace();var Ch=0,Yl=1,Ph=2;var Xi=1,Ih=2,Ps=3,gn=0,Nt=1,Vn=2,qi=0,Is=1,$l=2,Zl=3,Jl=4,so=5;var oi=100,Lh=101,Dh=102,Nh=103,Uh=104,Fh=200,ro=201,Oh=202,Bh=203,Kl=204,Ar=205,zh=206,kh=207,Vh=208,Gh=209,Hh=210,Wh=211,Xh=212,qh=213,Yh=214,va=0,ya=1,Sa=2,bs=3,Ma=4,ba=5,wa=6,Aa=7,Ql=0,$h=1,Zh=2,wn=0,jl=1,ec=2,tc=3,nc=4,ic=5,sc=6,Tr=7;var rc=300,Yi=301,Ls=302,ao=303,oo=304,Ta=1e3,On=1001,Ea=1002,Vt=1003,Jh=1004;var Er=1005;var Et=1006,lo=1007;var Ln=1008;var un=1009,ac=1010,oc=1011,Ds=1012,co=1013,Dn=1014,An=1015,tn=1016,ho=1017,uo=1018,$i=1020,lc=35902,cc=35899,hc=1021,uc=1022,_n=1023,ni=1026,li=1027,fo=1028,po=1029,Ii=1030,mo=1031;var go=1033,Rr=33776,Cr=33777,Pr=33778,Ir=33779,_o=35840,xo=35841,vo=35842,yo=35843,So=36196,Mo=37492,bo=37496,wo=37488,Ao=37489,Lr=37490,To=37491,Eo=37808,Ro=37809,Co=37810,Po=37811,Io=37812,Lo=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,ko=37821,Vo=36492,Go=36494,Ho=36495,Wo=36283,Xo=36284,Dr=36285,qo=36286;var ir=2300,Ra=2301,_a=2302,kl=2303,Vl=2400,Gl=2401,Hl=2402;var Kh=3200;var Yo=0,Qh=1,ci="",pn="srgb",sr="srgb-linear",rr="linear",pt="srgb";var xa=7680;var jh=519,eu=512,tu=513,nu=514,dc=515,iu=516,su=517,fc=518,pc=519,ru=35044,Li=35048;var mc="300 es",Sn=2e3,ws=2001;function Vd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function au(){let s=ar("canvas");return s.style.display="block",s}var th={},As=null;function gc(...s){let e="THREE."+s.shift();As?As("log",e,...s):console.log(e,...s)}function ou(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=s[1];n&&n.isStackTrace?s[0]+=" "+n.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ze(...s){s=ou(s);let e="THREE."+s.shift();if(As)As("warn",e,...s);else{let n=s[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...s)}}function We(...s){s=ou(s);let e="THREE."+s.shift();if(As)As("error",e,...s);else{let n=s[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...s)}}function ki(...s){let e=s.join(" ");e in th||(th[e]=!0,ze(...s))}function lu(s,e,n){return new Promise(function(i,r){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var cu={[va]:va,[Sa]:wa,[Ma]:Ma,[bs]:ba,[ya]:ya,[wa]:Sa,[Aa]:Aa,[ba]:bs},Bn=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(n);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,Ca=180/Math.PI;function Nr(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[s&255]+Kt[s>>8&255]+Kt[s>>16&255]+Kt[s>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[n&63|128]+Kt[n>>8&255]+"-"+Kt[n>>16&255]+Kt[n>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function Ke(s,e,n){return Math.max(e,Math.min(n,s))}function Hd(s,e){return(s%e+e)%e}function gl(s,e,n){return(1-n)*s+n*e}function hu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function _c(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(s,e){if(e.constructor===Float32Array)return s;let n=_c(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/n,-1)}function Xd(s,e){if(e.constructor===Float32Array)return s;let n=_c(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*n)}var bc=class bc{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ke(this.x,e.x,n.x),this.y=Ke(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ke(this.x,e,n),this.y=Ke(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*r+e.x,this.y=a*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bc.prototype.isVector2=!0;var Re=bc,en=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,a,o,l){let c=i[r+0],h=i[r+1],d=i[r+2],p=i[r+3],u=a[o+0],f=a[o+1],x=a[o+2],S=a[o+3];if(p!==S||c!==u||h!==f||d!==x){let g=c*u+h*f+d*x+p*S;g<0&&(u=-u,f=-f,x=-x,S=-S,g=-g);let m=1-l;if(g<.9995){let M=Math.acos(g),C=Math.sin(M);m=Math.sin(m*M)/C,l=Math.sin(l*M)/C,c=c*m+u*l,h=h*m+f*l,d=d*m+x*l,p=p*m+S*l}else{c=c*m+u*l,h=h*m+f*l,d=d*m+x*l,p=p*m+S*l;let M=1/Math.sqrt(c*c+h*h+d*d+p*p);c*=M,h*=M,d*=M,p*=M}}e[n]=c,e[n+1]=h,e[n+2]=d,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,a,o){let l=i[r],c=i[r+1],h=i[r+2],d=i[r+3],p=a[o],u=a[o+1],f=a[o+2],x=a[o+3];return e[n]=l*x+d*p+c*f-h*u,e[n+1]=c*x+d*u+h*p-l*f,e[n+2]=h*x+d*f+l*u-c*p,e[n+3]=d*x-l*p-c*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,a=e._z,o=e._order,l=Math.cos,c=Math.sin,h=l(i/2),d=l(r/2),p=l(a/2),u=c(i/2),f=c(r/2),x=c(a/2);switch(o){case"XYZ":this._x=u*d*p+h*f*x,this._y=h*f*p-u*d*x,this._z=h*d*x+u*f*p,this._w=h*d*p-u*f*x;break;case"YXZ":this._x=u*d*p+h*f*x,this._y=h*f*p-u*d*x,this._z=h*d*x-u*f*p,this._w=h*d*p+u*f*x;break;case"ZXY":this._x=u*d*p-h*f*x,this._y=h*f*p+u*d*x,this._z=h*d*x+u*f*p,this._w=h*d*p-u*f*x;break;case"ZYX":this._x=u*d*p-h*f*x,this._y=h*f*p+u*d*x,this._z=h*d*x-u*f*p,this._w=h*d*p+u*f*x;break;case"YZX":this._x=u*d*p+h*f*x,this._y=h*f*p+u*d*x,this._z=h*d*x-u*f*p,this._w=h*d*p-u*f*x;break;case"XZY":this._x=u*d*p-h*f*x,this._y=h*f*p-u*d*x,this._z=h*d*x+u*f*p,this._w=h*d*p+u*f*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],a=n[8],o=n[1],l=n[5],c=n[9],h=n[2],d=n[6],p=n[10],u=i+l+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-h)*f,this._z=(o-r)*f}else if(i>l&&i>p){let f=2*Math.sqrt(1+i-l-p);this._w=(d-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(a+h)/f}else if(l>p){let f=2*Math.sqrt(1+l-i-p);this._w=(a-h)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+p-i-l);this._w=(o-r)/f,this._x=(a+h)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,a=e._z,o=e._w,l=n._x,c=n._y,h=n._z,d=n._w;return this._x=i*d+o*l+r*h-a*c,this._y=r*d+o*c+a*l-i*h,this._z=a*d+o*h+i*c-r*l,this._w=o*d-i*l-r*c-a*h,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,a=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,a=-a,o=-o,l=-l);let c=1-n;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);c=Math.sin(c*h)/d,n=Math.sin(n*h)/d,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+a*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+a*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wc=class wc{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(nh.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(nh.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6]*r,this.y=a[1]*n+a[4]*i+a[7]*r,this.z=a[2]*n+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,a=e.elements,o=1/(a[3]*n+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*r+a[12])*o,this.y=(a[1]*n+a[5]*i+a[9]*r+a[13])*o,this.z=(a[2]*n+a[6]*i+a[10]*r+a[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,a=e.x,o=e.y,l=e.z,c=e.w,h=2*(o*r-l*i),d=2*(l*n-a*r),p=2*(a*i-o*n);return this.x=n+c*h+o*p-l*d,this.y=i+c*d+l*h-a*p,this.z=r+c*p+a*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r,this.y=a[1]*n+a[5]*i+a[9]*r,this.z=a[2]*n+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ke(this.x,e.x,n.x),this.y=Ke(this.y,e.y,n.y),this.z=Ke(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ke(this.x,e,n),this.y=Ke(this.y,e,n),this.z=Ke(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,a=e.z,o=n.x,l=n.y,c=n.z;return this.x=r*c-a*l,this.y=a*o-i*c,this.z=i*l-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wc.prototype.isVector3=!0;var U=wc,_l=new U,nh=new en,Ac=class Ac{constructor(e,n,i,r,a,o,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,o,l,c,h)}set(e,n,i,r,a,o,l,c,h){let d=this.elements;return d[0]=e,d[1]=r,d[2]=l,d[3]=n,d[4]=a,d[5]=c,d[6]=i,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,a=this.elements,o=i[0],l=i[3],c=i[6],h=i[1],d=i[4],p=i[7],u=i[2],f=i[5],x=i[8],S=r[0],g=r[3],m=r[6],M=r[1],C=r[4],w=r[7],R=r[2],A=r[5],_=r[8];return a[0]=o*S+l*M+c*R,a[3]=o*g+l*C+c*A,a[6]=o*m+l*w+c*_,a[1]=h*S+d*M+p*R,a[4]=h*g+d*C+p*A,a[7]=h*m+d*w+p*_,a[2]=u*S+f*M+x*R,a[5]=u*g+f*C+x*A,a[8]=u*m+f*w+x*_,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],o=e[4],l=e[5],c=e[6],h=e[7],d=e[8];return n*o*d-n*l*h-i*a*d+i*l*c+r*a*h-r*o*c}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],o=e[4],l=e[5],c=e[6],h=e[7],d=e[8],p=d*o-l*h,u=l*c-d*a,f=h*a-o*c,x=n*p+i*u+r*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=p*S,e[1]=(r*h-d*i)*S,e[2]=(l*i-r*o)*S,e[3]=u*S,e[4]=(d*n-r*c)*S,e[5]=(r*a-l*n)*S,e[6]=f*S,e[7]=(i*c-h*n)*S,e[8]=(o*n-i*a)*S,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,a,o,l){let c=Math.cos(a),h=Math.sin(a);return this.set(i*c,i*h,-i*(c*o+h*l)+o+e,-r*h,r*c,-r*(-h*o+c*l)+l+n,0,0,1),this}scale(e,n){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(e,n)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-e)),this}translate(e,n){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var qe=Ac,xl=new qe,ih=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let s={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(r,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===pt&&(r.r=ti(r.r),r.g=ti(r.g),r.b=ti(r.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?rr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[sr]:{primaries:e,whitePoint:i,transfer:rr,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),s}var et=qd();function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ls,Pa=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ls===void 0&&(ls=ar("canvas")),ls.width=e.width,ls.height=e.height;let r=ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ls}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=ar("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=ti(a[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ti(n[i]/255)*255):n[i]=ti(n[i]);return{data:n,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,Ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?a.push(vl(r[o].image)):a.push(vl(r[o]))}else a=vl(r);i.url=a}return n||(e.images[this.uuid]=i),i}};function vl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var $d=0,yl=new U,cn=class s extends Bn{constructor(e=s.DEFAULT_IMAGE,n=s.DEFAULT_MAPPING,i=On,r=On,a=Et,o=Ln,l=_n,c=un,h=s.DEFAULT_ANISOTROPY,d=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Nr(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){ze(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ta:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ta:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=rc;cn.DEFAULT_ANISOTROPY=1;var Tc=class Tc{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,a=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*a,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*a,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*a,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,a,c=e.elements,h=c[0],d=c[4],p=c[8],u=c[1],f=c[5],x=c[9],S=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(p-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+S)<.1&&Math.abs(x+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let C=(h+1)/2,w=(f+1)/2,R=(m+1)/2,A=(d+u)/4,_=(p+S)/4,b=(x+g)/4;return C>w&&C>R?C<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(C),r=A/i,a=_/i):w>R?w<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(w),i=A/r,a=b/r):R<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),i=_/a,r=b/a),this.set(i,r,a,n),this}let M=Math.sqrt((g-x)*(g-x)+(p-S)*(p-S)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(p-S)/M,this.z=(u-d)/M,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ke(this.x,e.x,n.x),this.y=Ke(this.y,e.y,n.y),this.z=Ke(this.z,e.z,n.z),this.w=Ke(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ke(this.x,e,n),this.y=Ke(this.y,e,n),this.z=Ke(this.z,e,n),this.w=Ke(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tc.prototype.isVector4=!0;var mt=Tc,Ia=class extends Bn{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new mt(0,0,e,n),this.scissorTest=!1,this.viewport=new mt(0,0,e,n),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new cn({width:e,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Ts(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends Ia{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},or=class extends cn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends cn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var io=class io{constructor(e,n,i,r,a,o,l,c,h,d,p,u,f,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,o,l,c,h,d,p,u,f,x,S,g)}set(e,n,i,r,a,o,l,c,h,d,p,u,f,x,S,g){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=a,m[5]=o,m[9]=l,m[13]=c,m[2]=h,m[6]=d,m[10]=p,m[14]=u,m[3]=f,m[7]=x,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new io().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/cs.setFromMatrixColumn(e,0).length(),a=1/cs.setFromMatrixColumn(e,1).length(),o=1/cs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,a=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=o*d,f=o*p,x=l*d,S=l*p;n[0]=c*d,n[4]=-c*p,n[8]=h,n[1]=f+x*h,n[5]=u-S*h,n[9]=-l*c,n[2]=S-u*h,n[6]=x+f*h,n[10]=o*c}else if(e.order==="YXZ"){let u=c*d,f=c*p,x=h*d,S=h*p;n[0]=u+S*l,n[4]=x*l-f,n[8]=o*h,n[1]=o*p,n[5]=o*d,n[9]=-l,n[2]=f*l-x,n[6]=S+u*l,n[10]=o*c}else if(e.order==="ZXY"){let u=c*d,f=c*p,x=h*d,S=h*p;n[0]=u-S*l,n[4]=-o*p,n[8]=x+f*l,n[1]=f+x*l,n[5]=o*d,n[9]=S-u*l,n[2]=-o*h,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){let u=o*d,f=o*p,x=l*d,S=l*p;n[0]=c*d,n[4]=x*h-f,n[8]=u*h+S,n[1]=c*p,n[5]=S*h+u,n[9]=f*h-x,n[2]=-h,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*h,x=l*c,S=l*h;n[0]=c*d,n[4]=S-u*p,n[8]=x*p+f,n[1]=p,n[5]=o*d,n[9]=-l*d,n[2]=-h*d,n[6]=f*p+x,n[10]=u-S*p}else if(e.order==="XZY"){let u=o*c,f=o*h,x=l*c,S=l*h;n[0]=c*d,n[4]=-p,n[8]=h*d,n[1]=u*p+S,n[5]=o*d,n[9]=f*p-x,n[2]=x*p-f,n[6]=l*d,n[10]=S*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,Jd)}lookAt(e,n,i){let r=this.elements;return dn.subVectors(e,n),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),_i.crossVectors(i,dn),_i.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),_i.crossVectors(i,dn)),_i.normalize(),Jr.crossVectors(dn,_i),r[0]=_i.x,r[4]=Jr.x,r[8]=dn.x,r[1]=_i.y,r[5]=Jr.y,r[9]=dn.y,r[2]=_i.z,r[6]=Jr.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,a=this.elements,o=i[0],l=i[4],c=i[8],h=i[12],d=i[1],p=i[5],u=i[9],f=i[13],x=i[2],S=i[6],g=i[10],m=i[14],M=i[3],C=i[7],w=i[11],R=i[15],A=r[0],_=r[4],b=r[8],D=r[12],P=r[1],O=r[5],k=r[9],V=r[13],I=r[2],$=r[6],Q=r[10],W=r[14],oe=r[3],Z=r[7],ne=r[11],se=r[15];return a[0]=o*A+l*P+c*I+h*oe,a[4]=o*_+l*O+c*$+h*Z,a[8]=o*b+l*k+c*Q+h*ne,a[12]=o*D+l*V+c*W+h*se,a[1]=d*A+p*P+u*I+f*oe,a[5]=d*_+p*O+u*$+f*Z,a[9]=d*b+p*k+u*Q+f*ne,a[13]=d*D+p*V+u*W+f*se,a[2]=x*A+S*P+g*I+m*oe,a[6]=x*_+S*O+g*$+m*Z,a[10]=x*b+S*k+g*Q+m*ne,a[14]=x*D+S*V+g*W+m*se,a[3]=M*A+C*P+w*I+R*oe,a[7]=M*_+C*O+w*$+R*Z,a[11]=M*b+C*k+w*Q+R*ne,a[15]=M*D+C*V+w*W+R*se,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],a=e[12],o=e[1],l=e[5],c=e[9],h=e[13],d=e[2],p=e[6],u=e[10],f=e[14],x=e[3],S=e[7],g=e[11],m=e[15],M=c*f-h*u,C=l*f-h*p,w=l*u-c*p,R=o*f-h*d,A=o*u-c*d,_=o*p-l*d;return n*(S*M-g*C+m*w)-i*(x*M-g*R+m*A)+r*(x*C-S*R+m*_)-a*(x*w-S*A+g*_)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10];return n*(o*d-l*h)-i*(a*d-l*c)+r*(a*h-o*c)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],o=e[4],l=e[5],c=e[6],h=e[7],d=e[8],p=e[9],u=e[10],f=e[11],x=e[12],S=e[13],g=e[14],m=e[15],M=n*l-i*o,C=n*c-r*o,w=n*h-a*o,R=i*c-r*l,A=i*h-a*l,_=r*h-a*c,b=d*S-p*x,D=d*g-u*x,P=d*m-f*x,O=p*g-u*S,k=p*m-f*S,V=u*m-f*g,I=M*V-C*k+w*O+R*P-A*D+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/I;return e[0]=(l*V-c*k+h*O)*$,e[1]=(r*k-i*V-a*O)*$,e[2]=(S*_-g*A+m*R)*$,e[3]=(u*A-p*_-f*R)*$,e[4]=(c*P-o*V-h*D)*$,e[5]=(n*V-r*P+a*D)*$,e[6]=(g*w-x*_-m*C)*$,e[7]=(d*_-u*w+f*C)*$,e[8]=(o*k-l*P+h*b)*$,e[9]=(i*P-n*k-a*b)*$,e[10]=(x*A-S*w+m*M)*$,e[11]=(p*w-d*A-f*M)*$,e[12]=(l*D-o*O-c*b)*$,e[13]=(n*O-i*D+r*b)*$,e[14]=(S*C-x*R-g*M)*$,e[15]=(d*R-p*C+u*M)*$,this}scale(e){let n=this.elements,i=e.x,r=e.y,a=e.z;return n[0]*=i,n[4]*=r,n[8]*=a,n[1]*=i,n[5]*=r,n[9]*=a,n[2]*=i,n[6]*=r,n[10]*=a,n[3]*=i,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),a=1-i,o=e.x,l=e.y,c=e.z,h=a*o,d=a*l;return this.set(h*o+i,h*l-r*c,h*c+r*l,0,h*l+r*c,d*l+i,d*c-r*o,0,h*c-r*l,d*c+r*o,a*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,a,o){return this.set(1,i,a,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,a=n._x,o=n._y,l=n._z,c=n._w,h=a+a,d=o+o,p=l+l,u=a*h,f=a*d,x=a*p,S=o*d,g=o*p,m=l*p,M=c*h,C=c*d,w=c*p,R=i.x,A=i.y,_=i.z;return r[0]=(1-(S+m))*R,r[1]=(f+w)*R,r[2]=(x-C)*R,r[3]=0,r[4]=(f-w)*A,r[5]=(1-(u+m))*A,r[6]=(g+M)*A,r[7]=0,r[8]=(x+C)*_,r[9]=(g-M)*_,r[10]=(1-(u+S))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let o=cs.set(r[0],r[1],r[2]).length(),l=cs.set(r[4],r[5],r[6]).length(),c=cs.set(r[8],r[9],r[10]).length();a<0&&(o=-o),Rn.copy(this);let h=1/o,d=1/l,p=1/c;return Rn.elements[0]*=h,Rn.elements[1]*=h,Rn.elements[2]*=h,Rn.elements[4]*=d,Rn.elements[5]*=d,Rn.elements[6]*=d,Rn.elements[8]*=p,Rn.elements[9]*=p,Rn.elements[10]*=p,n.setFromRotationMatrix(Rn),i.x=o,i.y=l,i.z=c,this}makePerspective(e,n,i,r,a,o,l=Sn,c=!1){let h=this.elements,d=2*a/(n-e),p=2*a/(i-r),u=(n+e)/(n-e),f=(i+r)/(i-r),x,S;if(c)x=a/(o-a),S=o*a/(o-a);else if(l===Sn)x=-(o+a)/(o-a),S=-2*o*a/(o-a);else if(l===ws)x=-o/(o-a),S=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=p,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,i,r,a,o,l=Sn,c=!1){let h=this.elements,d=2/(n-e),p=2/(i-r),u=-(n+e)/(n-e),f=-(i+r)/(i-r),x,S;if(c)x=1/(o-a),S=o/(o-a);else if(l===Sn)x=-2/(o-a),S=-(o+a)/(o-a);else if(l===ws)x=-1/(o-a),S=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=p,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};io.prototype.isMatrix4=!0;var nt=io,cs=new U,Rn=new nt,Zd=new U(0,0,0),Jd=new U(1,1,1),_i=new U,Jr=new U,dn=new U,rh=new nt,ah=new en,ii=class s{constructor(e=0,n=0,i=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,a=r[0],o=r[4],l=r[8],c=r[1],h=r[5],d=r[9],p=r[2],u=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ke(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kd=0,oh=new U,hs=new en,Jn=new nt,Kr=new U,Zs=new U,Qd=new U,jd=new en,lh=new U(1,0,0),ch=new U(0,1,0),hh=new U(0,0,1),uh={type:"added"},ef={type:"removed"},us={type:"childadded",child:null},Sl={type:"childremoved",child:null},an=class s extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,n=new ii,i=new en,r=new U(1,1,1);function a(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new qe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return hs.setFromAxisAngle(e,n),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,n){return hs.setFromAxisAngle(e,n),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(hh,e)}translateOnAxis(e,n){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Kr.copy(e):Kr.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Zs,Kr,this.up):Jn.lookAt(Kr,Zs,this.up),this.quaternion.setFromRotationMatrix(Jn),r&&(Jn.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(Jn),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),us.child=e,this.dispatchEvent(us),us.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ef),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*r,a[13]+=i-a[1]*n-a[5]*i-a[9]*r,a[14]+=r-a[2]*n-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let p=c[h];a(e.shapes,p)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(a(e.materials,this.material[c]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(a(e.animations,c))}}if(n){let l=o(e.geometries),c=o(e.materials),h=o(e.textures),d=o(e.images),p=o(e.shapes),u=o(e.skeletons),f=o(e.animations),x=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(l){let c=[];for(let h in l){let d=l[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new U(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,a=null,o=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let S of e.hand.values()){let g=n.getJointPose(S,i),m=this._getHandJoint(h,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=d.position.distanceTo(p.position),f=.02,x=.005;h.inputState.pinching&&u>f+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Ml(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}var Oe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=et.workingColorSpace){return this.r=e,this.g=n,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=et.workingColorSpace){if(e=Hd(e,1),n=Ke(n,0,1),i=Ke(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,o=2*i-a;this.r=Ml(o,a,e+1/3),this.g=Ml(o,a,e),this.b=Ml(o,a,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,n=pn){function i(a){a!==void 0&&parseFloat(a)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(a,16),n);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=pn){let i=uu[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return et.workingToColorSpace(Qt.copy(this),e),Math.round(Ke(Qt.r*255,0,255))*65536+Math.round(Ke(Qt.g*255,0,255))*256+Math.round(Ke(Qt.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=et.workingColorSpace){et.workingToColorSpace(Qt.copy(this),n);let i=Qt.r,r=Qt.g,a=Qt.b,o=Math.max(i,r,a),l=Math.min(i,r,a),c,h,d=(l+o)/2;if(l===o)c=0,h=0;else{let p=o-l;switch(h=d<=.5?p/(o+l):p/(2-o-l),o){case i:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-i)/p+2;break;case a:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,n=et.workingColorSpace){return et.workingToColorSpace(Qt.copy(this),n),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=pn){et.workingToColorSpace(Qt.copy(this),e);let n=Qt.r,i=Qt.g,r=Qt.b;return e!==pn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+n,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(xi),e.getHSL(Qr);let i=gl(xi.h,Qr.h,n),r=gl(xi.s,Qr.s,n),a=gl(xi.l,Qr.l,n);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*n+a[3]*i+a[6]*r,this.g=a[1]*n+a[4]*i+a[7]*r,this.b=a[2]*n+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Oe;Oe.NAMES=uu;var Mn=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Cn=new U,Kn=new U,bl=new U,Qn=new U,ds=new U,fs=new U,dh=new U,wl=new U,Al=new U,Tl=new U,El=new mt,Rl=new mt,Cl=new mt,Mi=class s{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Cn.subVectors(e,n),r.cross(Cn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,n,i,r,a){Cn.subVectors(r,n),Kn.subVectors(i,n),bl.subVectors(e,n);let o=Cn.dot(Cn),l=Cn.dot(Kn),c=Cn.dot(bl),h=Kn.dot(Kn),d=Kn.dot(bl),p=o*h-l*l;if(p===0)return a.set(0,0,0),null;let u=1/p,f=(h*c-l*d)*u,x=(o*d-l*c)*u;return a.set(1-f-x,x,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,n,i,r,a,o,l,c){return this.getBarycoord(e,n,i,r,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(l,Qn.z),c)}static getInterpolatedAttribute(e,n,i,r,a,o){return El.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(e,n),Rl.fromBufferAttribute(e,i),Cl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(El,a.x),o.addScaledVector(Rl,a.y),o.addScaledVector(Cl,a.z),o}static isFrontFacing(e,n,i,r){return Cn.subVectors(i,n),Kn.subVectors(e,n),Cn.cross(Kn).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Cn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return s.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,a){return s.getInterpolation(e,this.a,this.b,this.c,n,i,r,a)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,a=this.c,o,l;ds.subVectors(r,i),fs.subVectors(a,i),wl.subVectors(e,i);let c=ds.dot(wl),h=fs.dot(wl);if(c<=0&&h<=0)return n.copy(i);Al.subVectors(e,r);let d=ds.dot(Al),p=fs.dot(Al);if(d>=0&&p<=d)return n.copy(r);let u=c*p-d*h;if(u<=0&&c>=0&&d<=0&&c-d>0)return o=c/(c-d),n.copy(i).addScaledVector(ds,o);Tl.subVectors(e,a);let f=ds.dot(Tl),x=fs.dot(Tl);if(x>=0&&f<=x)return n.copy(a);let S=f*h-c*x;if(S<=0&&h>=0&&x<=0)return l=h/(h-x),n.copy(i).addScaledVector(fs,l);let g=d*x-f*p;if(g<=0&&p-d>=0&&f-x>=0)return dh.subVectors(a,r),l=(p-d)/(p-d+(f-x)),n.copy(r).addScaledVector(dh,l);let m=1/(g+S+u);return o=S*m,l=u*m,n.copy(i).addScaledVector(ds,o).addScaledVector(fs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zn=class{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Pn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Pn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Pn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=a.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(a,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let r=e.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),ea.subVectors(this.max,Js),ps.subVectors(e.a,Js),ms.subVectors(e.b,Js),gs.subVectors(e.c,Js),vi.subVectors(ms,ps),yi.subVectors(gs,ms),Fi.subVectors(ps,gs);let n=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];return!Pl(n,ps,ms,gs,ea)||(n=[1,0,0,0,1,0,0,0,1],!Pl(n,ps,ms,gs,ea))?!1:(ta.crossVectors(vi,yi),n=[ta.x,ta.y,ta.z],Pl(n,ps,ms,gs,ea))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new U,new U,new U,new U,new U,new U,new U,new U],Pn=new U,jr=new zn,ps=new U,ms=new U,gs=new U,vi=new U,yi=new U,Fi=new U,Js=new U,ea=new U,ta=new U,Oi=new U;function Pl(s,e,n,i,r){for(let a=0,o=s.length-3;a<=o;a+=3){Oi.fromArray(s,a);let l=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),c=e.dot(Oi),h=n.dot(Oi),d=i.dot(Oi);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}var Lt=new U,na=new Re,nf=0,jt=class extends Bn{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=ru,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?_c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)na.fromBufferAttribute(this,n),na.applyMatrix3(e),this.setXY(n,na.x,na.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix3(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix4(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyNormalMatrix(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.transformDirection(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Wd(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Xd(e,this.array)}};var cr=class extends jt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var hr=class extends jt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Mt=class extends jt{constructor(e,n,i){super(new Float32Array(e),n,i)}},sf=new zn,Ks=new U,Il=new U,bi=class{constructor(e=new U,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):sf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,o=e.length;a<o;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let n=Ks.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ks,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Il)),this.expandByPoint(Ks.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rf=0,yn=new nt,Ll=new an,_s=new U,fn=new zn,Qs=new zn,kt=new U,hn=class s extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?hr:cr)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,n,i){return yn.makeTranslation(e,n,i),this.applyMatrix4(yn),this}scale(e,n,i){return yn.makeScale(e,n,i),this.applyMatrix4(yn),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let a=e[r];n.setXYZ(r,a.x,a.y,a.z||0)}e.length>n.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let a=n[i];fn.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),n)for(let a=0,o=n.length;a<o;a++){let l=n[a];Qs.setFromBufferAttribute(l),this.morphTargetsRelative?(kt.addVectors(fn.min,Qs.min),fn.expandByPoint(kt),kt.addVectors(fn.max,Qs.max),fn.expandByPoint(kt)):(fn.expandByPoint(Qs.min),fn.expandByPoint(Qs.max))}fn.getCenter(i);let r=0;for(let a=0,o=e.count;a<o;a++)kt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(kt));if(n)for(let a=0,o=n.length;a<o;a++){let l=n[a],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)kt.fromBufferAttribute(l,h),c&&(_s.fromBufferAttribute(e,h),kt.add(_s)),r=Math.max(r,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,a=n.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],c=[],h=new Uint8Array(i.count);for(let D=0;D<i.count;D++)l[D]=new U,c[D]=new U;let d=new U,p=new U,u=new U,f=new Re,x=new Re,S=new Re,g=new U,m=new U;function M(D,P,O){h[D]=h[P]=h[O]=1,d.fromBufferAttribute(i,D),p.fromBufferAttribute(i,P),u.fromBufferAttribute(i,O),f.fromBufferAttribute(a,D),x.fromBufferAttribute(a,P),S.fromBufferAttribute(a,O),p.sub(d),u.sub(d),x.sub(f),S.sub(f);let k=1/(x.x*S.y-S.x*x.y);isFinite(k)&&(g.copy(p).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(k),m.copy(u).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(k),l[D].add(g),l[P].add(g),l[O].add(g),c[D].add(m),c[P].add(m),c[O].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,P=C.length;D<P;++D){let O=C[D],k=O.start,V=O.count;for(let I=k,$=k+V;I<$;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let w=new U,R=new U,A=new U,_=new U;function b(D){A.fromBufferAttribute(r,D),_.copy(A);let P=l[D];w.copy(P),w.sub(A.multiplyScalar(A.dot(P))).normalize(),R.crossVectors(_,P);let k=R.dot(c[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,k)}for(let D=0,P=i.count;D<P;++D)h[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new jt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U,p=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let x=e.getX(u+0),S=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,S),o.fromBufferAttribute(n,g),d.subVectors(o,a),p.subVectors(r,a),d.cross(p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,g),l.add(d),c.add(d),h.add(d),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,f=n.count;u<f;u+=3)r.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),d.subVectors(o,a),p.subVectors(r,a),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)kt.fromBufferAttribute(e,n),kt.normalize(),e.setXYZ(n,kt.x,kt.y,kt.z)}toNonIndexed(){function e(l,c){let h=l.array,d=l.itemSize,p=l.normalized,u=new h.constructor(c.length*d),f=0,x=0;for(let S=0,g=c.length;S<g;S++){l.isInterleavedBufferAttribute?f=c[S]*l.data.stride+l.offset:f=c[S]*d;for(let m=0;m<d;m++)u[x++]=h[f++]}return new jt(u,d,p)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new s,i=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=e(c,i);n.setAttribute(l,h)}let a=this.morphAttributes;for(let l in a){let c=[],h=a[l];for(let d=0,p=h.length;d<p;d++){let u=h[d],f=e(u,i);c.push(f)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let h=o[l];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let p=0,u=h.length;p<u;p++){let f=h[p];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let d=r[h];this.setAttribute(h,d.clone(n))}let a=e.morphAttributes;for(let h in a){let d=[],p=a[h];for(let u=0,f=p.length;u<f;u++)d.push(p[u].clone(n));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,d=o.length;h<d;h++){let p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dl=new U,af=new U,of=new qe,In=class{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Dl.subVectors(i,n).cross(af.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(Dl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||of.getNormalMatrix(e),r=this.coplanarPoint(Dl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lf=0,si=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Is,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Ar,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){ze(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}if(n){let a=r(e.textures),o=r(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new In().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ei=new U,Nl=new U,ia=new U,sa=new U,Da=class{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ei.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,n),ei.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Nl.copy(e).add(n).multiplyScalar(.5),ia.copy(n).sub(e).normalize(),sa.copy(this.origin).sub(Nl);let a=e.distanceTo(n)*.5,o=-this.direction.dot(ia),l=sa.dot(this.direction),c=-sa.dot(ia),h=sa.lengthSq(),d=Math.abs(1-o*o),p,u,f,x;if(d>0)if(p=o*c-l,u=o*l-c,x=a*d,p>=0)if(u>=-x)if(u<=x){let S=1/d;p*=S,u*=S,f=p*(p+o*u+2*l)+u*(o*p+u+2*c)+h}else u=a,p=Math.max(0,-(o*u+l)),f=-p*p+u*(u+2*c)+h;else u=-a,p=Math.max(0,-(o*u+l)),f=-p*p+u*(u+2*c)+h;else u<=-x?(p=Math.max(0,-(-o*a+l)),u=p>0?-a:Math.min(Math.max(-a,-c),a),f=-p*p+u*(u+2*c)+h):u<=x?(p=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+h):(p=Math.max(0,-(o*a+l)),u=p>0?a:Math.min(Math.max(-a,-c),a),f=-p*p+u*(u+2*c)+h);else u=o>0?-a:a,p=Math.max(0,-(o*u+l)),f=-p*p+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Nl).addScaledVector(ia,u),f}intersectSphere(e,n){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let i=ei.dot(this.direction),r=ei.dot(ei)-i*i,a=e.radius*e.radius;if(r>a)return null;let o=Math.sqrt(a-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,a,o,l,c,h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),d>=0?(a=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||a>r||((a>i||isNaN(i))&&(i=a),(o<r||isNaN(r))&&(r=o),p>=0?(l=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(l=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,n,i,r,a){let o=this.origin,l=this.direction,c=l.x,h=l.y,d=l.z,p=e.x-o.x,u=e.y-o.y,f=e.z-o.z,x=n.x-o.x,S=n.y-o.y,g=n.z-o.z,m=i.x-o.x,M=i.y-o.y,C=i.z-o.z,w=Math.abs(c),R=Math.abs(h),A=Math.abs(d),_,b,D,P,O,k,V,I,$,Q,W,oe;if(w>=R&&w>=A?(D=c,k=p,$=x,oe=m,c>=0?(_=h,b=d,P=u,O=f,V=S,I=g,Q=M,W=C):(_=d,b=h,P=f,O=u,V=g,I=S,Q=C,W=M)):R>=A?(D=h,k=u,$=S,oe=M,h>=0?(_=d,b=c,P=f,O=p,V=g,I=x,Q=C,W=m):(_=c,b=d,P=p,O=f,V=x,I=g,Q=m,W=C)):(D=d,k=f,$=g,oe=C,d>=0?(_=c,b=h,P=p,O=u,V=x,I=S,Q=m,W=M):(_=h,b=c,P=u,O=p,V=S,I=x,Q=M,W=m)),D===0)return null;let Z=_/D,ne=b/D,se=1/D,Ce=P-Z*k,ke=O-ne*k,j=V-Z*$,ge=I-ne*$,Me=Q-Z*oe,Se=W-ne*oe,ue=Me*ge-Se*j,Ge=Ce*Se-ke*Me,it=j*ke-ge*Ce;if(r){if(ue<0||Ge<0||it<0)return null}else if((ue<0||Ge<0||it<0)&&(ue>0||Ge>0||it>0))return null;let Ie=ue+Ge+it;if(Ie===0)return null;let tt=se*(ue*k+Ge*$+it*oe);return(Ie>0?tt<0:tt>0)?null:this.at(tt/Ie,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fh=new nt,Bi=new Da,ra=new bi,ph=new U,aa=new U,oa=new U,la=new U,Ul=new U,ca=new U,mh=new U,ha=new U,ct=class extends an{constructor(e=new hn,n=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){let l=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ca.set(0,0,0);for(let c=0,h=a.length;c<h;c++){let d=l[c],p=a[c];d!==0&&(Ul.fromBufferAttribute(p,e),o?ca.addScaledVector(Ul,d):ca.addScaledVector(Ul.sub(n),d))}n.add(ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(a),Bi.copy(e.ray).recast(e.near),!(ra.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ra,ph)===null||Bi.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(fh.copy(a).invert(),Bi.copy(e.ray).applyMatrix4(fh),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Bi)))}_computeIntersections(e,n,i){let r,a=this.geometry,o=this.material,l=a.index,c=a.attributes.position,h=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,u=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,S=u.length;x<S;x++){let g=u[x],m=o[g.materialIndex],M=Math.max(g.start,f.start),C=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=M,R=C;w<R;w+=3){let A=l.getX(w),_=l.getX(w+1),b=l.getX(w+2);r=ua(this,m,e,i,h,d,p,A,_,b),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let x=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let g=x,m=S;g<m;g+=3){let M=l.getX(g),C=l.getX(g+1),w=l.getX(g+2);r=ua(this,o,e,i,h,d,p,M,C,w),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,S=u.length;x<S;x++){let g=u[x],m=o[g.materialIndex],M=Math.max(g.start,f.start),C=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=M,R=C;w<R;w+=3){let A=w,_=w+1,b=w+2;r=ua(this,m,e,i,h,d,p,A,_,b),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let x=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let g=x,m=S;g<m;g+=3){let M=g,C=g+1,w=g+2;r=ua(this,o,e,i,h,d,p,M,C,w),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function cf(s,e,n,i,r,a,o,l){let c;if(e.side===Nt?c=i.intersectTriangle(o,a,r,!0,l):c=i.intersectTriangle(r,a,o,e.side===gn,l),c===null)return null;ha.copy(l),ha.applyMatrix4(s.matrixWorld);let h=n.ray.origin.distanceTo(ha);return h<n.near||h>n.far?null:{distance:h,point:ha.clone(),object:s}}function ua(s,e,n,i,r,a,o,l,c,h){s.getVertexPosition(l,aa),s.getVertexPosition(c,oa),s.getVertexPosition(h,la);let d=cf(s,e,n,i,aa,oa,la,mh);if(d){let p=new U;Mi.getBarycoord(mh,aa,oa,la,p),r&&(d.uv=Mi.getInterpolatedAttribute(r,l,c,h,p,new Re)),a&&(d.uv1=Mi.getInterpolatedAttribute(a,l,c,h,p,new Re)),o&&(d.normal=Mi.getInterpolatedAttribute(o,l,c,h,p,new U),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:l,b:c,c:h,normal:new U,materialIndex:0};Mi.getNormal(aa,oa,la,u.normal),d.face=u,d.barycoord=p}return d}var ur=class extends cn{constructor(e=null,n=1,i=1,r,a,o,l,c,h=Vt,d=Vt,p,u){super(null,o,l,c,h,d,r,a,p,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends jt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new nt,gh=new nt,da=[],_h=new zn,hf=new nt,js=new ct,er=new bi,kn=class extends ct{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,hf)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,xs),_h.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(_h)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,xs),er.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(er)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,o=e*a+1;for(let l=0;l<i.length;l++)i[l]=r[o+l]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),e.ray.intersectsSphere(er)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,xs),gh.multiplyMatrices(i,xs),js.matrixWorld=gh,js.raycast(e,da);for(let o=0,l=da.length;o<l;o++){let c=da[o];c.instanceId=a,c.object=this,n.push(c)}da.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(r*this.count),r,this.count,fo,An));let a=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return a[c]=l,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zi=new bi,uf=new Re(.5,.5),fa=new U,wi=class{constructor(e=new In,n=new In,i=new In,r=new In,a=new In,o=new In){this.planes=[e,n,i,r,a,o]}set(e,n,i,r,a,o){let l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(a),l[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Sn,i=!1){let r=this.planes,a=e.elements,o=a[0],l=a[1],c=a[2],h=a[3],d=a[4],p=a[5],u=a[6],f=a[7],x=a[8],S=a[9],g=a[10],m=a[11],M=a[12],C=a[13],w=a[14],R=a[15];if(r[0].setComponents(h-o,f-d,m-x,R-M).normalize(),r[1].setComponents(h+o,f+d,m+x,R+M).normalize(),r[2].setComponents(h+l,f+p,m+S,R+C).normalize(),r[3].setComponents(h-l,f-p,m-S,R-C).normalize(),i)r[4].setComponents(c,u,g,w).normalize(),r[5].setComponents(h-c,f-u,m-g,R-w).normalize();else if(r[4].setComponents(h-c,f-u,m-g,R-w).normalize(),n===Sn)r[5].setComponents(h+c,f+u,m+g,R+w).normalize();else if(n===ws)r[5].setComponents(c,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),zi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let n=uf.distanceTo(e.center);return zi.radius=.7071067811865476+n,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(fa.x=r.normal.x>0?e.max.x:e.min.x,fa.y=r.normal.y>0?e.max.y:e.min.y,fa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new nt,Na=class s{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let a=n[r];xh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new wi),i[r].setFromProjectionMatrix(xh,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new wi),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new s().copy(this)}};var dr=class extends cn{constructor(e=[],n=Yi,i,r,a,o,l,c,h,d){super(e,n,i,r,a,o,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ai=class extends cn{constructor(e,n,i=Dn,r,a,o,l=Vt,c=Vt,h,d=ni,p=1){if(d!==ni&&d!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:n,depth:p};super(u,r,a,o,l,c,d,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},fr=class extends ai{constructor(e,n=Dn,i=Yi,r,a,o=Vt,l=Vt,c,h=ni){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,n,i,r,a,o,l,c,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ai=class s extends hn{constructor(e=1,n=1,i=1,r=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:a,depthSegments:o};let l=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);let c=[],h=[],d=[],p=[],u=0,f=0;x("z","y","x",-1,-1,i,n,e,o,a,0),x("z","y","x",1,-1,i,n,-e,o,a,1),x("x","z","y",1,1,e,i,n,r,o,2),x("x","z","y",1,-1,e,i,-n,r,o,3),x("x","y","z",1,-1,e,n,i,r,a,4),x("x","y","z",-1,-1,e,n,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(p,2));function x(S,g,m,M,C,w,R,A,_,b,D){let P=w/_,O=R/b,k=w/2,V=R/2,I=A/2,$=_+1,Q=b+1,W=0,oe=0,Z=new U;for(let ne=0;ne<Q;ne++){let se=ne*O-V;for(let Ce=0;Ce<$;Ce++){let ke=Ce*P-k;Z[S]=ke*M,Z[g]=se*C,Z[m]=I,h.push(Z.x,Z.y,Z.z),Z[S]=0,Z[g]=0,Z[m]=A>0?1:-1,d.push(Z.x,Z.y,Z.z),p.push(Ce/_),p.push(1-ne/b),W+=1}}for(let ne=0;ne<b;ne++)for(let se=0;se<_;se++){let Ce=u+se+$*ne,ke=u+se+$*(ne+1),j=u+(se+1)+$*(ne+1),ge=u+(se+1)+$*ne;c.push(Ce,ke,ge),c.push(ke,j,ge),oe+=6}l.addGroup(f,oe,D),f+=oe,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),a=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),a+=i.distanceTo(r),n.push(a),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,a=i.length,o;n?o=n:o=e*i[a-1];let l=0,c=a-1,h;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),h=i[r]-o,h<0)l=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(a-1);let d=i[r],u=i[r+1]-d,f=(o-d)/u;return(r+f)/(a-1)}getTangent(e,n){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let o=this.getPoint(r),l=this.getPoint(a),c=n||(o.isVector2?new Re:new U);return c.copy(l).sub(o).normalize(),c}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new U,r=[],a=[],o=[],l=new U,c=new nt;for(let f=0;f<=e;f++){let x=f/e;r[f]=this.getTangentAt(x,new U)}a[0]=new U,o[0]=new U;let h=Number.MAX_VALUE,d=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=h&&(h=d,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),u<=h&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],l),o[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(r[f-1],r[f]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(Ke(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(l,x))}o[f].crossVectors(r[f],a[f])}if(n===!0){let f=Math.acos(Ke(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(f=-f);for(let x=1;x<=e;x++)a[x].applyMatrix4(c.makeRotationAxis(r[x],f*x)),o[x].crossVectors(r[x],a[x])}return{tangents:r,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends bn{constructor(e=0,n=0,i=1,r=1,a=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(e,n=new Re){let i=n,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(o?a=0:a=r),this.aClockwise===!0&&!o&&(a===r?a=-r:a=a-r);let l=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,f=h-this.aY;c=u*d-f*p+this.aX,h=u*p+f*d+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ua=class extends mr{constructor(e,n,i,r,a,o){super(e,n,i,i,r,a,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xc(){let s=0,e=0,n=0,i=0;function r(a,o,l,c){s=a,e=l,n=-3*a+3*o-2*l-c,i=2*a-2*o+l+c}return{initCatmullRom:function(a,o,l,c,h){r(o,l,h*(l-a),h*(c-o))},initNonuniformCatmullRom:function(a,o,l,c,h,d,p){let u=(o-a)/h-(l-a)/(h+d)+(l-o)/d,f=(l-o)/d-(c-o)/(d+p)+(c-l)/p;u*=d,f*=d,r(o,l,u,f)},calc:function(a){let o=a*a,l=o*a;return s+e*a+n*o+i*l}}}var vh=new U,yh=new U,Fl=new xc,Ol=new xc,Bl=new xc,Gi=class extends bn{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new U){let i=n,r=this.points,a=r.length,o=(a-(this.closed?0:1))*e,l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:c===0&&l===a-1&&(l=a-2,c=1);let h,d;this.closed||l>0?h=r[(l-1)%a]:(yh.subVectors(r[0],r[1]).add(r[0]),h=yh);let p=r[l%a],u=r[(l+1)%a];if(this.closed||l+2<a?d=r[(l+2)%a]:(vh.subVectors(r[a-1],r[a-2]).add(r[a-1]),d=vh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);S<1e-4&&(S=1),x<1e-4&&(x=S),g<1e-4&&(g=S),Fl.initNonuniformCatmullRom(h.x,p.x,u.x,d.x,x,S,g),Ol.initNonuniformCatmullRom(h.y,p.y,u.y,d.y,x,S,g),Bl.initNonuniformCatmullRom(h.z,p.z,u.z,d.z,x,S,g)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(h.x,p.x,u.x,d.x,this.tension),Ol.initCatmullRom(h.y,p.y,u.y,d.y,this.tension),Bl.initCatmullRom(h.z,p.z,u.z,d.z,this.tension));return i.set(Fl.calc(c),Ol.calc(c),Bl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sh(s,e,n,i,r){let a=(i-e)*.5,o=(r-n)*.5,l=s*s,c=s*l;return(2*n-2*i+a+o)*c+(-3*n+3*i-2*a-o)*l+a*s+n}function df(s,e){let n=1-s;return n*n*e}function ff(s,e){return 2*(1-s)*s*e}function pf(s,e){return s*s*e}function tr(s,e,n,i){return df(s,e)+ff(s,n)+pf(s,i)}function mf(s,e){let n=1-s;return n*n*n*e}function gf(s,e){let n=1-s;return 3*n*n*s*e}function _f(s,e){return 3*(1-s)*s*s*e}function xf(s,e){return s*s*s*e}function nr(s,e,n,i,r){return mf(s,e)+gf(s,n)+_f(s,i)+xf(s,r)}var Fa=class extends bn{constructor(e=new Re,n=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Re){let i=n,r=this.v0,a=this.v1,o=this.v2,l=this.v3;return i.set(nr(e,r.x,a.x,o.x,l.x),nr(e,r.y,a.y,o.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends bn{constructor(e=new U,n=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new U){let i=n,r=this.v0,a=this.v1,o=this.v2,l=this.v3;return i.set(nr(e,r.x,a.x,o.x,l.x),nr(e,r.y,a.y,o.y,l.y),nr(e,r.z,a.z,o.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends bn{constructor(e=new Re,n=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Re){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Re){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends bn{constructor(e=new U,n=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new U){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new U){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends bn{constructor(e=new Re,n=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Re){let i=n,r=this.v0,a=this.v1,o=this.v2;return i.set(tr(e,r.x,a.x,o.x),tr(e,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends bn{constructor(e=new U,n=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new U){let i=n,r=this.v0,a=this.v1,o=this.v2;return i.set(tr(e,r.x,a.x,o.x),tr(e,r.y,a.y,o.y),tr(e,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Re){let i=n,r=this.points,a=(r.length-1)*e,o=Math.floor(a),l=a-o,c=r[o===0?o:o-1],h=r[o],d=r[o>r.length-2?r.length-1:o+1],p=r[o>r.length-3?r.length-1:o+2];return i.set(Sh(l,c.x,h.x,d.x,p.x),Sh(l,c.y,h.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new Re().fromArray(r))}return this}},vf=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Gi,CubicBezierCurve:Fa,CubicBezierCurve3:Oa,EllipseCurve:mr,LineCurve:Ba,LineCurve3:za,QuadraticBezierCurve:ka,QuadraticBezierCurve3:gr,SplineCurve:Va});var Hi=class s extends hn{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=Ke(r,0,Math.PI*2);let a=[],o=[],l=[],c=[],h=[],d=1/n,p=new U,u=new Re,f=new U,x=new U,S=new U,g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,S.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:S.normalize(),c.push(S.x,S.y,S.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),c.push(f.x,f.y,f.z),S.copy(x)}for(let M=0;M<=n;M++){let C=i+M*d*r,w=Math.sin(C),R=Math.cos(C);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*w,p.y=e[A].y,p.z=e[A].x*R,o.push(p.x,p.y,p.z),u.x=M/n,u.y=A/(e.length-1),l.push(u.x,u.y);let _=c[3*A+0]*w,b=c[3*A+1],D=c[3*A+0]*R;h.push(_,b,D)}}for(let M=0;M<n;M++)for(let C=0;C<e.length-1;C++){let w=C+M*e.length,R=w,A=w+e.length,_=w+e.length+1,b=w+1;a.push(R,A,b),a.push(_,b,A)}this.setIndex(a),this.setAttribute("position",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2)),this.setAttribute("normal",new Mt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class s extends hn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let a=e/2,o=n/2,l=Math.floor(i),c=Math.floor(r),h=l+1,d=c+1,p=e/l,u=n/c,f=[],x=[],S=[],g=[];for(let m=0;m<d;m++){let M=m*u-o;for(let C=0;C<h;C++){let w=C*p-a;x.push(w,-M,0),S.push(0,0,1),g.push(C/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<l;M++){let C=M+h*m,w=M+h*(m+1),R=M+1+h*(m+1),A=M+1+h*m;f.push(C,w,A),f.push(w,R,A)}this.setIndex(f),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(S,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ti=class s extends hn{constructor(e=1,n=32,i=16,r=0,a=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:a,thetaStart:o,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(o+l,Math.PI),h=0,d=[],p=new U,u=new U,f=[],x=[],S=[],g=[];for(let m=0;m<=i;m++){let M=[],C=m/i,w=o+C*l,R=e*Math.cos(w),A=Math.sqrt(e*e-R*R),_=0;m===0&&o===0?_=.5/n:m===i&&c===Math.PI&&(_=-.5/n);for(let b=0;b<=n;b++){let D=b/n,P=r+D*a;p.x=-A*Math.cos(P),p.y=R,p.z=A*Math.sin(P),x.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),g.push(D+_,1-C),M.push(h++)}d.push(M)}for(let m=0;m<i;m++)for(let M=0;M<n;M++){let C=d[m][M+1],w=d[m][M],R=d[m+1][M],A=d[m+1][M+1];(m!==0||o>0)&&f.push(C,w,A),(m!==i-1||c<Math.PI)&&f.push(w,R,A)}this.setIndex(f),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(S,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _r=class s extends hn{constructor(e=1,n=.4,i=12,r=48,a=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:a,thetaStart:o,thetaLength:l},i=Math.floor(i),r=Math.floor(r);let c=[],h=[],d=[],p=[],u=new U,f=new U,x=new U;for(let S=0;S<=i;S++){let g=o+S/i*l;for(let m=0;m<=r;m++){let M=m/r*a;f.x=(e+n*Math.cos(g))*Math.cos(M),f.y=(e+n*Math.cos(g))*Math.sin(M),f.z=n*Math.sin(g),h.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),x.subVectors(f,u).normalize(),d.push(x.x,x.y,x.z),p.push(m/r),p.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=r;g++){let m=(r+1)*S+g-1,M=(r+1)*(S-1)+g-1,C=(r+1)*(S-1)+g,w=(r+1)*S+g;c.push(m,M,w),c.push(M,C,w)}this.setIndex(c),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var xr=class s extends hn{constructor(e=new gr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),n=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:a};let o=e.computeFrenetFrames(n,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new U,c=new U,h=new Re,d=new U,p=[],u=[],f=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function S(){for(let C=0;C<n;C++)g(C);g(a===!1?n:0),M(),m()}function g(C){d=e.getPointAt(C/n,d);let w=o.normals[C],R=o.binormals[C];for(let A=0;A<=r;A++){let _=A/r*Math.PI*2,b=Math.sin(_),D=-Math.cos(_);c.x=D*w.x+b*R.x,c.y=D*w.y+b*R.y,c.z=D*w.z+b*R.z,c.normalize(),u.push(c.x,c.y,c.z),l.x=d.x+i*c.x,l.y=d.y+i*c.y,l.z=d.z+i*c.z,p.push(l.x,l.y,l.z)}}function m(){for(let C=1;C<=n;C++)for(let w=1;w<=r;w++){let R=(r+1)*(C-1)+(w-1),A=(r+1)*C+(w-1),_=(r+1)*C+w,b=(r+1)*(C-1)+w;x.push(R,A,b),x.push(A,_,b)}}function M(){for(let C=0;C<=n;C++)for(let w=0;w<=r;w++)h.x=C/n,h.y=w/r,f.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new vf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var vr=class extends si{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Zi(s){let e={};for(let n in s){e[n]={};for(let i in s[n]){let r=s[n][i];if(Mh(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Mh(r[0])){let a=[];for(let o=0,l=r.length;o<l;o++)a[o]=r[o].clone();e[n][i]=a}else e[n][i]=r.slice();else e[n][i]=r}}return e}function nn(s){let e={};for(let n=0;n<s.length;n++){let i=Zi(s[n]);for(let r in i)e[r]=i[r]}return e}function Mh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function yf(s){let e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function vc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var du={clone:Zi,merge:nn},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new mt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ga=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ei=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yr=class extends Ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ha=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ri=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],a=n[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(a=r,r=n[++i],e<r)break e}o=n.length;break t}if(!(e>=a)){let l=n[1];e<l&&(i=2,a=l);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=n[--i-1],e>=a)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<n[l]?o=l:i=l+1}if(r=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let o=0;o!==r;++o)n[o]=i[a+o];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Ri{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,n,i){let r=this.parameterPositions,a=e-2,o=e+1,l=r[a],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case Gl:a=e,l=2*n-i;break;case Hl:a=r.length-2,l=n+r[a]-r[a+1];break;default:a=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gl:o=e,c=2*i-n;break;case Hl:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=n}let h=(i-n)*.5,d=this.valueSize;this._weightPrev=h/(n-l),this._weightNext=h/(c-i),this._offsetPrev=a*d,this._offsetNext=o*d}interpolate_(e,n,i,r){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(i-n)/(r-n),S=x*x,g=S*x,m=-u*g+2*u*S-u*x,M=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*x+1,C=(-1-f)*g+(1.5+f)*S+.5*x,w=f*g-f*S;for(let R=0;R!==l;++R)a[R]=m*o[d+R]+M*o[h+R]+C*o[c+R]+w*o[p+R];return a}},qa=class extends Ri{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=(i-n)/(r-n),p=1-d;for(let u=0;u!==l;++u)a[u]=o[h+u]*p+o[c+u]*d;return a}},Ya=class extends Ri{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$a=class extends Ri{interpolate_(e,n,i,r){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this.inTangents,p=this.outTangents;if(!d||!p){let x=(i-n)/(r-n),S=1-x;for(let g=0;g!==l;++g)a[g]=o[h+g]*S+o[c+g]*x;return a}let u=l*2,f=e-1;for(let x=0;x!==l;++x){let S=o[h+x],g=o[c+x],m=f*u+x*2,M=p[m],C=p[m+1],w=e*u+x*2,R=d[w],A=d[w+1],_=wf(i,n,M,R,r);a[x]=fu(_,S,C,A,g)}return a}};function fu(s,e,n,i,r){let a=1-s;return a*a*a*e+3*a*a*s*n+3*a*s*s*i+s*s*s*r}function bf(s,e,n,i,r){let a=1-s;return 3*a*a*(n-e)+6*a*s*(i-n)+3*s*s*(r-i)}function wf(s,e,n,i,r){let a=(s-e)/(r-e);for(let o=0;o<8;o++){let l=fu(a,e,n,i,r)-s;if(Math.abs(l)<1e-10)break;let c=bf(a,e,n,i,r);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-l/c))}return a}var mn=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(n,this.TimeBufferType),this.values=vs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),pa(e.settings)&&(i.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new $a(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case ir:n=this.InterpolantFactoryMethodDiscrete;break;case Ra:n=this.InterpolantFactoryMethodLinear;break;case _a:n=this.InterpolantFactoryMethodSmooth;break;case kl:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;pa(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;pa(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,a=0,o=r-1;for(;a!==r&&i[a]<e;)++a;for(;o!==-1&&i[o]>n;)--o;if(++o,a!==0||o!==r){a>=o&&(o=Math.max(o,1),a=o-1);let l=this.getValueSize();this.times=i.slice(a,o),this.values=this.values.slice(a*l,o*l)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==a;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){We("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(o!==null&&o>c){We("KeyframeTrack: Out of order keys.",this,l,c,o),e=!1;break}o=c}if(r!==void 0&&Gd(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){We("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_a,a=e.length-1,o=1;for(let l=1;l<a;++l){let c=!1,h=e[l],d=e[l+1];if(h!==d&&(l!==1||h!==e[0]))if(r)c=!0;else{let p=l*i,u=p-i,f=p+i;for(let x=0;x!==i;++x){let S=n[p+x];if(S!==n[u+x]||S!==n[f+x]){c=!0;break}}}if(c){if(l!==o){e[o]=e[l];let p=l*i,u=o*i;for(let f=0;f!==i;++f)n[u+f]=n[p+f]}++o}}if(a>0){e[o]=e[a];for(let l=a*i,c=o*i,h=0;h!==i;++h)n[c+h]=n[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,pa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function bh(s,e){for(let n=0,i=s.length;n!==i;n+=2)s[n]+=e}function wh(s,e){for(let n=0,i=s.length;n!==i;n+=2)s[n]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ra;var Ci=class extends mn{constructor(e,n,i){super(e,n,i)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ir;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends mn{constructor(e,n,i,r){super(e,n,i,r)}};Za.prototype.ValueTypeName="color";var Ja=class extends mn{constructor(e,n,i,r){super(e,n,i,r)}};Ja.prototype.ValueTypeName="number";var Ka=class extends Ri{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(i-n)/(r-n),h=e*l;for(let d=h+l;h!==d;h+=4)en.slerpFlat(a,0,o,h-l,o,h,c);return a}},Sr=class extends mn{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends mn{constructor(e,n,i){super(e,n,i)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ir;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends mn{constructor(e,n,i,r){super(e,n,i,r)}};Qa.prototype.ValueTypeName="vector";var ja=class{constructor(e,n,i){let r=this,a=!1,o=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,a===!1&&r.onStart!==void 0&&r.onStart(d,o,l),a=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){let p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=h.length;p<u;p+=2){let f=h[p],x=h[p+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pu=new ja,eo=class{constructor(e){this.manager=e!==void 0?e:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,a){i.load(e,r,n,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var zl=new nt,Ah=new U,Th=new U,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;Ah.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ah),Th.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Th),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,o=r?r.z/a.x:1,l=r?r.w/a.y:1,c=r?r.x/a.x:0,h=r?r.y/a.y:0;e.coordinateSystem===ws||e.reversedDepth?n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ma=new U,ga=new en,Fn=new U,br=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(ma,ga,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new U,Eh=new Re,Rh=new Re,Wt=class extends br{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,n){return this.getViewBounds(e,Eh,Rh),n.subVectors(Rh,Eh)}setViewOffset(e,n,i,r,a,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(ml*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,a=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;a+=o.offsetX*r/c,n-=o.offsetY*i/h,r*=o.width/c,i*=o.height/h}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Wi=class extends br{constructor(e=-1,n=1,i=1,r=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,o=i+e,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,o=a+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Wl=class extends to{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends Mr{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},wr=class extends Mr{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var ys=-90,Ss=1,Cs=class extends an{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wt(ys,Ss,e,n);r.layers=this.layers,this.add(r);let a=new Wt(ys,Ss,e,n);a.layers=this.layers,this.add(a);let o=new Wt(ys,Ss,e,n);o.layers=this.layers,this.add(o);let l=new Wt(ys,Ss,e,n);l.layers=this.layers,this.add(l);let c=new Wt(ys,Ss,e,n);c.layers=this.layers,this.add(c);let h=new Wt(ys,Ss,e,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,a,o,l,c]=n;for(let h of n)this.remove(h);if(e===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of n)this.add(h),h.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,l,c,h,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(p,u,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},no=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yc="\\[\\]\\.:\\/",Af=new RegExp("["+yc+"]","g"),Sc="[^"+yc+"]",Tf="[^"+yc.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Rf=/(WCOD+)?/.source.replace("WCOD",Tf),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),If=new RegExp("^"+Ef+Rf+Cf+Pf+"$"),Lf=["material","materials","bones","map"],Xl=class{constructor(e,n,i){let r=i||yt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},yt=class s{constructor(e,n,i){this.path=n,this.parsedPath=i||s.parseTrackName(n),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,n,i):new s(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let n=If.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Lf.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(a){for(let o=0;o<a.length;o++){let l=a[o];if(l.name===n||l.uuid===n)return l;let c=i(l.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,a=n.propertyIndex;if(e||(e=s.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[r];if(o===void 0){let h=n.nodeName;We("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Xl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z_=new Float32Array(1);var Ec=class Ec{constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let a=this.elements;return a[0]=e,a[2]=n,a[1]=i,a[3]=r,this}};Ec.prototype.isMatrix2=!0;var ql=Ec;function Mc(s,e,n,i){let r=Df(i);switch(n){case hc:return s*e;case fo:return s*e/r.components*r.byteLength;case po:return s*e/r.components*r.byteLength;case Ii:return s*e*2/r.components*r.byteLength;case mo:return s*e*2/r.components*r.byteLength;case uc:return s*e*3/r.components*r.byteLength;case _n:return s*e*4/r.components*r.byteLength;case go:return s*e*4/r.components*r.byteLength;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Ir:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xo:case yo:return Math.max(s,16)*Math.max(e,8)/4;case _o:case vo:return Math.max(s,8)*Math.max(e,8)/2;case So:case Mo:case wo:case Ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bo:case Lr:case To:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Go:case Ho:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wo:case Xo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Dr:case qo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Df(s){switch(s){case un:case ac:return{byteLength:1,components:1};case Ds:case oc:case tn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Dn:case co:case An:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fu(){let s=null,e=!1,n=null,i=null;function r(a,o){i=s.requestAnimationFrame(r),n(a,o)}return{start:function(){e!==!0&&n!==null&&s!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){s=a}}}function Uf(s){let e=new WeakMap;function n(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let d=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,d);else{p.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<p.length;f++){let x=p[u],S=p[f];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++u,p[u]=S)}p.length=u+1;for(let f=0,x=p.length;f<x;f++){let S=p[f];s.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Dp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Np=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,ym=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,jm=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rg=`#define STANDARD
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
}`,ag=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,og=`#define TOON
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
}`,lg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,fg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Vf,aomap_fragment:Gf,aomap_pars_fragment:Hf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:$f,iridescence_fragment:Zf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:hp,colorspace_fragment:up,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ep,envmap_vertex:_p,fog_vertex:xp,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:Sp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:bp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Tp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Np,lights_fragment_maps:Up,lights_fragment_end:Fp,lightprobes_pars_fragment:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Vp,map_fragment:Gp,map_pars_fragment:Hp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:$p,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:Kp,morphtarget_vertex:Qp,normal_fragment_begin:jp,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:om,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:Sm,skinning_pars_vertex:Mm,skinning_vertex:bm,skinnormal_vertex:wm,specularmap_fragment:Am,specularmap_pars_fragment:Tm,tonemapping_fragment:Em,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Nm,background_vert:Um,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:km,depth_vert:Vm,depth_frag:Gm,distance_vert:Hm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:$m,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:Km,meshlambert_frag:Qm,meshmatcap_vert:jm,meshmatcap_frag:eg,meshnormal_vert:tg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:ag,meshtoon_vert:og,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:ug,shadow_frag:dg,sprite_vert:fg,sprite_frag:pg},ye={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Hn={basic:{uniforms:nn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:nn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:nn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:nn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:nn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:nn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:nn([ye.points,ye.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:nn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:nn([ye.common,ye.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:nn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:nn([ye.sprite,ye.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:nn([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:nn([ye.lights,ye.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Hn.physical={uniforms:nn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var $o={r:0,b:0,g:0},mg=new nt,Ou=new qe;Ou.set(-1,0,0,0,1,0,0,0,1);function gg(s,e,n,i,r,a){let o=new Oe(0),l=r===!0?0:1,c,h,d=null,p=0,u=null;function f(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let w=M.backgroundBlurriness>0;C=e.get(C,w)}return C}function x(M){let C=!1,w=f(M);w===null?g(o,l):w&&w.isColor&&(g(w,1),C=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(M,C){let w=f(C);w&&w.isCubeTexture?(h===void 0&&(h=new ct(new Ai(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Zi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=w,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(C.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ou),h.material.toneMapped=et.getTransfer(w.colorSpace)!==pt,(d!==w||p!==w.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=w,p=w.version,u=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ct(new Xt(2,2),new Tt({name:"BackgroundMaterial",uniforms:Zi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=et.getTransfer(w.colorSpace)!==pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=w,p=w.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,C){M.getRGB($o,vc(s)),n.buffers.color.setClear($o.r,$o.g,$o.b,C,a)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,C=1){o.set(M),l=C,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(o,l)},render:x,addToRenderList:S,dispose:m}}function _g(s,e){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=u(null),a=r,o=!1;function l(O,k,V,I,$){let Q=!1,W=p(O,I,V,k);a!==W&&(a=W,h(a.object)),Q=f(O,I,V,$),Q&&x(O,I,V,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,w(O,k,V,I),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return s.createVertexArray()}function h(O){return s.bindVertexArray(O)}function d(O){return s.deleteVertexArray(O)}function p(O,k,V,I){let $=I.wireframe===!0,Q=i[k.id];Q===void 0&&(Q={},i[k.id]=Q);let W=O.isInstancedMesh===!0?O.id:0,oe=Q[W];oe===void 0&&(oe={},Q[W]=oe);let Z=oe[V.id];Z===void 0&&(Z={},oe[V.id]=Z);let ne=Z[$];return ne===void 0&&(ne=u(c()),Z[$]=ne),ne}function u(O){let k=[],V=[],I=[];for(let $=0;$<n;$++)k[$]=0,V[$]=0,I[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:I,object:O,attributes:{},index:null}}function f(O,k,V,I){let $=a.attributes,Q=k.attributes,W=0,oe=V.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let se=$[Z],Ce=Q[Z];if(Ce===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(Ce=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(Ce=O.instanceColor)),se===void 0||se.attribute!==Ce||Ce&&se.data!==Ce.data)return!0;W++}return a.attributesNum!==W||a.index!==I}function x(O,k,V,I){let $={},Q=k.attributes,W=0,oe=V.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let se=Q[Z];se===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(se=O.instanceColor));let Ce={};Ce.attribute=se,se&&se.data&&(Ce.data=se.data),$[Z]=Ce,W++}a.attributes=$,a.attributesNum=W,a.index=I}function S(){let O=a.newAttributes;for(let k=0,V=O.length;k<V;k++)O[k]=0}function g(O){m(O,0)}function m(O,k){let V=a.newAttributes,I=a.enabledAttributes,$=a.attributeDivisors;V[O]=1,I[O]===0&&(s.enableVertexAttribArray(O),I[O]=1),$[O]!==k&&(s.vertexAttribDivisor(O,k),$[O]=k)}function M(){let O=a.newAttributes,k=a.enabledAttributes;for(let V=0,I=k.length;V<I;V++)k[V]!==O[V]&&(s.disableVertexAttribArray(V),k[V]=0)}function C(O,k,V,I,$,Q,W){W===!0?s.vertexAttribIPointer(O,k,V,$,Q):s.vertexAttribPointer(O,k,V,I,$,Q)}function w(O,k,V,I){S();let $=I.attributes,Q=V.getAttributes(),W=k.defaultAttributeValues;for(let oe in Q){let Z=Q[oe];if(Z.location>=0){let ne=$[oe];if(ne===void 0&&(oe==="instanceMatrix"&&O.instanceMatrix&&(ne=O.instanceMatrix),oe==="instanceColor"&&O.instanceColor&&(ne=O.instanceColor)),ne!==void 0){let se=ne.normalized,Ce=ne.itemSize,ke=e.get(ne);if(ke===void 0)continue;let j=ke.buffer,ge=ke.type,Me=ke.bytesPerElement,Se=ge===s.INT||ge===s.UNSIGNED_INT||ne.gpuType===co;if(ne.isInterleavedBufferAttribute){let ue=ne.data,Ge=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,it=ne.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ie=0;Ie<Z.locationSize;Ie++)m(Z.location+Ie,ue.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ie=0;Ie<Z.locationSize;Ie++)g(Z.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Ie=0;Ie<Z.locationSize;Ie++)C(Z.location+Ie,Ce/Z.locationSize,ge,se,Ge*Me,(it+Ce/Z.locationSize*Ie)*Me,Se)}else{if(ne.isInstancedBufferAttribute){for(let ue=0;ue<Z.locationSize;ue++)m(Z.location+ue,ne.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ue=0;ue<Z.locationSize;ue++)g(Z.location+ue);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ue=0;ue<Z.locationSize;ue++)C(Z.location+ue,Ce/Z.locationSize,ge,se,Ce*Me,Ce/Z.locationSize*ue*Me,Se)}}else if(W!==void 0){let se=W[oe];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(Z.location,se);break;case 3:s.vertexAttrib3fv(Z.location,se);break;case 4:s.vertexAttrib4fv(Z.location,se);break;default:s.vertexAttrib1fv(Z.location,se)}}}}M()}function R(){D();for(let O in i){let k=i[O];for(let V in k){let I=k[V];for(let $ in I){let Q=I[$];for(let W in Q)d(Q[W].object),delete Q[W];delete I[$]}}delete i[O]}}function A(O){if(i[O.id]===void 0)return;let k=i[O.id];for(let V in k){let I=k[V];for(let $ in I){let Q=I[$];for(let W in Q)d(Q[W].object),delete Q[W];delete I[$]}}delete i[O.id]}function _(O){for(let k in i){let V=i[k];for(let I in V){let $=V[I];if($[O.id]===void 0)continue;let Q=$[O.id];for(let W in Q)d(Q[W].object),delete Q[W];delete $[O.id]}}}function b(O){for(let k in i){let V=i[k],I=O.isInstancedMesh===!0?O.id:0,$=V[I];if($!==void 0){for(let Q in $){let W=$[Q];for(let oe in W)d(W[oe].object),delete W[oe];delete $[Q]}delete V[I],Object.keys(V).length===0&&delete i[k]}}}function D(){P(),o=!0,a!==r&&(a=r,h(a.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function xg(s,e,n){let i;function r(c){i=c}function a(c,h){s.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,d){d!==0&&(s.drawArraysInstanced(i,c,h,d),n.update(h,i,d))}function l(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let f=0;f<d;f++)u+=h[f];n.update(u,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=l}function vg(s,e,n,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==_n&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let b=_===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==un&&_!==An&&!b&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",d=c(h);d!==h&&(ze("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:w,maxSamples:R,samples:A}}function yg(s){let e=this,n=null,i=0,r=!1,a=!1,o=new In,l=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||i!==0||r;return r=u,i=p.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=d(p,u,0)},this.setState=function(p,u,f){let x=p.clippingPlanes,S=p.clipIntersection,g=p.clipShadows,m=s.get(p);if(!r||x===null||x.length===0||a&&!g)a?d(null):h();else{let M=a?0:i,C=M*4,w=m.clippingState||null;c.value=w,w=d(x,u,C,f);for(let R=0;R!==C;++R)w[R]=n[R];m.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,u,f,x){let S=p!==null?p.length:0,g=null;if(S!==0){if(g=c.value,x!==!0||g===null){let m=f+S*4,M=u.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,w=f;C!==S;++C,w+=4)o.copy(p[C]).applyMatrix4(M,l),o.normal.toArray(g,w),g[w+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var Or=class extends Dt{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dr(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ai(5,5,5),a=new Tt({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:qi});a.uniforms.tEquirect.value=n;let o=new ct(r,a),l=n.minFilter;return n.minFilter===Ln&&(n.minFilter=Et),new Cs(1,10,this).update(e,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(a)}},mu=256,Sg=3,Mg=20,Bu=256,zu=16,bg=3,wg=new U,Ag=new Oe,Us=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new ct(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,a={}){let{size:o=256,position:l=wg}=a,c=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(Ag));let g=new Cs(i,r,d);return g.position.copy(l),g.update(c,e),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=x,e.background=S,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,n)),this._applyPMREM(h),h}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(mu,hu(e))}_fromTexture(e,n){e.mapping===Yi||e.mapping===Ls?this._setSize(e.image.length===0?mu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=gu(e,!1,!1),i=Math.log2(e)-Sg;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gu(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=n;let o=e.width>>n;e.viewport.set(0,0,o,o),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Yi||e.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=Eg());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/zu);for(let o=0;o<=i;o++){let l=s.lodToRoughness(o,i);if(o>i-bg)a.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{let c=l>0?Math.log2(n)+.5*Math.log2(6/(Bu*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Rg());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}};function gu(s,e,n){return new Or(s,{minFilter:Ln,generateMipmaps:e,type:tn,colorSpace:sr,depthBuffer:n})}function Br(s,e,n){return new Tt({name:s,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:n,side:Nt,blending:qi,depthTest:!1,depthWrite:!1})}function Tg(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Eg(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rg(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _u(){return Br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xu(){return Br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cg(s){let e=new WeakMap,n=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?o(u):a(u)}function a(u){if(u&&u.isTexture){let f=u.mapping;if(f===ao||f===oo)if(e.has(u)){let x=e.get(u).texture;return l(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new Or(x.height);return S.fromEquirectangularTexture(s,u),e.set(u,S),u.addEventListener("dispose",h),l(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===ao||f===oo,S=f===Yi||f===Ls;if(x||S){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Us(s)),g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return x&&M&&M.height>0||S&&M&&c(M)?(i===null&&(i=new Us(s)),g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function l(u,f){return f===ao?u.mapping=Yi:f===oo&&(u.mapping=Ls),u}function c(u){let f=0,x=6;for(let S=0;S<x;S++)u[S]!==void 0&&f++;return f===x}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let x=n.get(f);x!==void 0&&(n.delete(f),x.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function Pg(s){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=s.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&ki("WebGLRenderer: "+i+" extension not supported."),r}}}function Ig(s,e,n,i){let r={},a=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function l(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete r[x.id],o.unregister(x);let S=a.get(x);S&&(e.remove(S),a.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function h(x,S){return r[S.id]!==void 0||(S.addEventListener("dispose",l),r[S.id]=new WeakRef(S),o.register(S,S.id,S),n.memory.geometries++),S}function d(x){let S=x.attributes;for(let g in S)e.update(S[g],s.ARRAY_BUFFER)}function p(x){let S=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let M=S!==null?S.array.length:g.array.length/3-1,C=g.count>=65535?hr:cr,w=new C(Math.ceil(M/3)*6,1),R=w.array;if(S!==null){let _=S.array;m=S.version;for(let b=0,D=0;b<M;b+=3){let P=_[b+0],O=_[b+1],k=_[b+2];R[D++]=P,R[D++]=O,R[D++]=O,R[D++]=k,R[D++]=k,R[D++]=P}}else{m=g.version;for(let _=0,b=0;_<M;_+=3){let D=_+0,P=_+1,O=_+2;R[b++]=D,R[b++]=P,R[b++]=P,R[b++]=O,R[b++]=O,R[b++]=D}}w.version=m;let A=a.get(x);A&&e.remove(A),a.set(x,w)}function u(x){let S=a.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&p(x)}else p(x);return a.get(x)}function f(){for(let x in r){let S=r[x].deref();S!==void 0&&c(S)}}return{get:h,update:d,getWireframeAttribute:u,dispose:f}}function Lg(s,e,n){let i;function r(p){i=p}let a,o;function l(p){a=p.type,o=p.bytesPerElement}function c(p,u){s.drawElements(i,u,a,p*o),n.update(u,i,1)}function h(p,u,f){f!==0&&(s.drawElementsInstanced(i,u,a,p*o,f),n.update(u,i,f))}function d(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,f);let S=0;for(let g=0;g<f;g++)S+=u[g];n.update(S,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function Dg(s){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,l){switch(n.calls++,o){case s.TRIANGLES:n.triangles+=l*(a/3);break;case s.LINES:n.lines+=l*(a/2);break;case s.LINE_STRIP:n.lines+=l*(a-1);break;case s.LINE_LOOP:n.lines+=l*a;break;case s.POINTS:n.points+=l*a;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Ng(s,e,n){let i=new WeakMap,r=new mt;function a(o,l,c){let h=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0,u=i.get(l);if(u===void 0||u.count!==p){let D=function(){_.dispose(),i.delete(l),l.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],C=0;f===!0&&(C=1),x===!0&&(C=2),S===!0&&(C=3);let w=l.attributes.position.count*C,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*R*4*p),_=new or(A,w,R,p);_.type=An,_.needsUpdate=!0;let b=C*4;for(let P=0;P<p;P++){let O=g[P],k=m[P],V=M[P],I=w*R*4*P;for(let $=0;$<O.count;$++){let Q=$*b;f===!0&&(r.fromBufferAttribute(O,$),A[I+Q+0]=r.x,A[I+Q+1]=r.y,A[I+Q+2]=r.z,A[I+Q+3]=0),x===!0&&(r.fromBufferAttribute(k,$),A[I+Q+4]=r.x,A[I+Q+5]=r.y,A[I+Q+6]=r.z,A[I+Q+7]=0),S===!0&&(r.fromBufferAttribute(V,$),A[I+Q+8]=r.x,A[I+Q+9]=r.y,A[I+Q+10]=r.z,A[I+Q+11]=V.itemSize===4?r.w:1)}}u={count:p,texture:_,size:new Re(w,R)},i.set(l,u),l.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,n);else{let f=0;for(let S=0;S<h.length;S++)f+=h[S];let x=l.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Ug(s,e,n,i,r){let a=new WeakMap;function o(h){let d=r.render.frame,p=h.geometry,u=e.get(h,p);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),a.get(h)!==d&&(n.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,d))),h.isSkinnedMesh){let f=h.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return u}function l(){a=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:o,dispose:l}}var Fg={[jl]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[Tr]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function Og(s,e,n,i,r,a){let o=new Dt(e,n,{type:s,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,d=new hn;d.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let p=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ct(d,p),f=new Wi(-1,1,1,-1,0,1),x=null,S=null,g=!1,m,M=null,C=[],w=!1;this.setSize=function(R,A){o.setSize(R,A),l!==null&&l.setSize(R,A),c!==null&&c.setSize(R,A);for(let _=0;_<C.length;_++){let b=C[_];b.setSize&&b.setSize(R,A)}},this.setEffects=function(R){C=R,w=C.length>0&&C[0].isRenderPass===!0;let A=o.width,_=o.height;C.length>0&&l===null&&(l=new Dt(A,_,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new Dt(A,_,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&C.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&h===null&&(h=new ai(A,_),a===!0&&(h.format=li,h.type=$i)),o.dispose(),o.depthTexture=b?h:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<C.length;D++){let P=C[D];P.setSize&&P.setSize(A,_),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(R,A){if(g||R.toneMapping===wn&&C.length===0)return!1;if(M=A,A!==null){let _=A.width,b=A.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return w===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=wn,!0},this.hasRenderPass=function(){return w},this.end=function(R,A){R.toneMapping=m,g=!0;let _=o,b=l;for(let D=0;D<C.length;D++){let P=C[D];P.enabled!==!1&&(P.render(R,b,_,A),P.needsSwap!==!1&&(_=b,b=b===l?c:l))}if(x!==R.outputColorSpace||S!==R.toneMapping){x=R.outputColorSpace,S=R.toneMapping,p.defines={},et.getTransfer(x)===pt&&(p.defines.SRGB_TRANSFER="");let D=Fg[S];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(M),R.render(u,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var ku=new cn,Vu=new ai(1,1),Gu=new fr(1),Hu=new or,Wu=new La,Xu=new dr,vu=[],yu=[],Su=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function Os(s,e,n){let i=s[0];if(i<=0||i>0)return s;let r=e*n,a=vu[r];if(a===void 0&&(a=new Float32Array(r),vu[r]=a),e!==0){i.toArray(a,0);for(let o=1,l=0;o!==e;++o)l+=n,s[o].toArray(a,l)}return a}function Ot(s,e){if(s.length!==e.length)return!1;for(let n=0,i=s.length;n<i;n++)if(s[n]!==e[n])return!1;return!0}function Bt(s,e){for(let n=0,i=e.length;n<i;n++)s[n]=e[n]}function Jo(s,e){let n=yu[e];n===void 0&&(n=new Int32Array(e),yu[e]=n);for(let i=0;i!==e;++i)n[i]=s.allocateTextureUnit();return n}function Bg(s,e){let n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function zg(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ot(n,e))return;s.uniform2fv(this.addr,e),Bt(n,e)}}function kg(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ot(n,e))return;s.uniform3fv(this.addr,e),Bt(n,e)}}function Vg(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ot(n,e))return;s.uniform4fv(this.addr,e),Bt(n,e)}}function Gg(s,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ot(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bt(n,e)}else{if(Ot(n,i))return;bu.set(i),s.uniformMatrix2fv(this.addr,!1,bu),Bt(n,i)}}function Hg(s,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ot(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bt(n,e)}else{if(Ot(n,i))return;Mu.set(i),s.uniformMatrix3fv(this.addr,!1,Mu),Bt(n,i)}}function Wg(s,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ot(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bt(n,e)}else{if(Ot(n,i))return;Su.set(i),s.uniformMatrix4fv(this.addr,!1,Su),Bt(n,i)}}function Xg(s,e){let n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function qg(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ot(n,e))return;s.uniform2iv(this.addr,e),Bt(n,e)}}function Yg(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ot(n,e))return;s.uniform3iv(this.addr,e),Bt(n,e)}}function $g(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ot(n,e))return;s.uniform4iv(this.addr,e),Bt(n,e)}}function Zg(s,e){let n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function Jg(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ot(n,e))return;s.uniform2uiv(this.addr,e),Bt(n,e)}}function Kg(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ot(n,e))return;s.uniform3uiv(this.addr,e),Bt(n,e)}}function Qg(s,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ot(n,e))return;s.uniform4uiv(this.addr,e),Bt(n,e)}}function Ko(s){return s.version===0&&(s.compareFunction=pc,s.needsUpdate=!0),s}function jg(s,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let a;this.type===s.SAMPLER_2D_SHADOW?a=Ko(Vu):a=ku,n.setTexture2D(e||a,r)}function e0(s,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Wu,r)}function t0(s,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ko(Gu):a=Xu,n.setTextureCube(e||a,r)}function n0(s,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Hu,r)}function i0(s){switch(s){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Vg;case 35674:return Gg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return $g;case 5125:return Zg;case 36294:return Jg;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return n0}}function s0(s,e){s.uniform1fv(this.addr,e)}function r0(s,e){let n=Os(e,this.size,2);s.uniform2fv(this.addr,n)}function a0(s,e){let n=Os(e,this.size,3);s.uniform3fv(this.addr,n)}function o0(s,e){let n=Os(e,this.size,4);s.uniform4fv(this.addr,n)}function l0(s,e){let n=Os(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function c0(s,e){let n=Os(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function h0(s,e){let n=Os(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function u0(s,e){s.uniform1iv(this.addr,e)}function d0(s,e){s.uniform2iv(this.addr,e)}function f0(s,e){s.uniform3iv(this.addr,e)}function p0(s,e){s.uniform4iv(this.addr,e)}function m0(s,e){s.uniform1uiv(this.addr,e)}function g0(s,e){s.uniform2uiv(this.addr,e)}function _0(s,e){s.uniform3uiv(this.addr,e)}function x0(s,e){s.uniform4uiv(this.addr,e)}function v0(s,e,n){let i=this.cache,r=e.length,a=Jo(n,r);Ot(i,a)||(s.uniform1iv(this.addr,a),Bt(i,a));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ko(Vu):o=ku;for(let l=0;l!==r;++l)n.setTexture2D(e[l]||o,a[l])}function y0(s,e,n){let i=this.cache,r=e.length,a=Jo(n,r);Ot(i,a)||(s.uniform1iv(this.addr,a),Bt(i,a));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Wu,a[o])}function S0(s,e,n){let i=this.cache,r=e.length,a=Jo(n,r);Ot(i,a)||(s.uniform1iv(this.addr,a),Bt(i,a));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ko(Gu):o=Xu;for(let l=0;l!==r;++l)n.setTextureCube(e[l]||o,a[l])}function M0(s,e,n){let i=this.cache,r=e.length,a=Jo(n,r);Ot(i,a)||(s.uniform1iv(this.addr,a),Bt(i,a));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Hu,a[o])}function b0(s){switch(s){case 5126:return s0;case 35664:return r0;case 35665:return a0;case 35666:return o0;case 35674:return l0;case 35675:return c0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return d0;case 35668:case 35672:return f0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return _0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return M0}}var Pc=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=i0(n.type)}},Ic=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=b0(n.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let l=r[a];l.setValue(e,n[l.id],i)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function wu(s,e){s.seq.push(e),s.map[e.id]=e}function w0(s,e,n){let i=s.name,r=i.length;for(Rc.lastIndex=0;;){let a=Rc.exec(i),o=Rc.lastIndex,l=a[1],c=a[2]==="]",h=a[3];if(c&&(l=l|0),h===void 0||h==="["&&o+2===r){wu(n,h===void 0?new Pc(l,s,e):new Ic(l,s,e));break}else{let p=n.map[l];p===void 0&&(p=new Lc(l),wu(n,p)),n=p}}}var Ns=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(n,o),c=e.getUniformLocation(n,l.name);w0(l,c,this)}let r=[],a=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(e,n,i,r){let a=this.map[n];a!==void 0&&a.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let a=0,o=n.length;a!==o;++a){let l=n[a],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,a=e.length;r!==a;++r){let o=e[r];o.id in n&&i.push(o)}return i}};function Au(s,e,n){let i=s.createShader(e);return s.shaderSource(i,n),s.compileShader(i),i}var A0=37297,T0=0;function E0(s,e){let n=s.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let o=r;o<a;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}var Tu=new qe;function R0(s){et._getMatrix(Tu,et.workingColorSpace,s);let e=`mat3( ${Tu.elements.map(n=>n.toFixed(4))} )`;switch(et.getTransfer(s)){case rr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Eu(s,e,n){let i=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let l=parseInt(o[1]);return n.toUpperCase()+`

`+a+`

`+E0(s.getShaderSource(e),l)}else return a}function C0(s,e){let n=R0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P0={[jl]:"Linear",[ec]:"Reinhard",[tc]:"Cineon",[nc]:"ACESFilmic",[sc]:"AgX",[Tr]:"Neutral",[ic]:"Custom"};function I0(s,e){let n=P0[e];return n===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Zo=new U;function L0(){et.getLuminanceCoefficients(Zo);let s=Zo.x.toFixed(4),e=Zo.y.toFixed(4),n=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function N0(s){let e=[];for(let n in s){let i=s[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function U0(s,e){let n={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=s.getActiveAttrib(e,r),o=a.name,l=1;a.type===s.FLOAT_MAT2&&(l=2),a.type===s.FLOAT_MAT3&&(l=3),a.type===s.FLOAT_MAT4&&(l=4),n[o]={type:a.type,location:s.getAttribLocation(e,o),locationSize:l}}return n}function Fr(s){return s!==""}function Ru(s,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(s){return s.replace(F0,O0)}function O0(s,e){let n=Ze[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dc(n)}var B0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(s){return s.replace(B0,z0)}function z0(s,e,n,i){let r="";for(let a=parseInt(e);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Iu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var k0={[Xi]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function V0(s){return k0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G0={[Ls]:"ENVMAP_MODE_REFRACTION"};function H0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":G0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W0={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[$h]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function X0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":W0[s.combine]||"ENVMAP_BLENDING_NONE"}function q0(s,e,n,i){let r=s.getContext(),a=n.defines,o=n.vertexShader,l=n.fragmentShader,c=V0(n),h=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=H0(n),p=X0(n),u=D0(n),f=N0(a),x=r.createProgram(),S,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Fr).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Fr).join(`
`),g.length>0&&(g+=`
`)):(S=[Iu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),g=[Iu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wn?"#define TONE_MAPPING":"",n.toneMapping!==wn?Ze.tonemapping_pars_fragment:"",n.toneMapping!==wn?I0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,C0("linearToOutputTexel",n.outputColorSpace),L0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Fr).join(`
`)),o=Dc(o),o=Ru(o,n),o=Cu(o,n),l=Dc(l),l=Ru(l,n),l=Cu(l,n),o=Pu(o),l=Pu(l),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+S+o,C=m+g+l,w=Au(r,r.VERTEX_SHADER,M),R=Au(r,r.FRAGMENT_SHADER,C);r.attachShader(x,w),r.attachShader(x,R),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(P){if(s.debug.checkShaderErrors){let O=r.getProgramInfoLog(x)||"",k=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(R)||"",I=O.trim(),$=k.trim(),Q=V.trim(),W=!0,oe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,x,w,R);else{let Z=Eu(r,w,"vertex"),ne=Eu(r,R,"fragment");We("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+Z+`
`+ne)}else I!==""?ze("WebGLProgram: Program Info Log:",I):($===""||Q==="")&&(oe=!1);oe&&(P.diagnostics={runnable:W,programLog:I,vertexShader:{log:$,prefix:S},fragmentShader:{log:Q,prefix:g}})}r.deleteShader(w),r.deleteShader(R),_=new Ns(r,x),b=U0(r,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(x,A0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=T0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=R,this}var Y0=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Uc(e),n.set(e,i)),i}},Uc=class{constructor(e){this.id=Y0++,this.code=e,this.usedTimes=0}};function $0(s){return s===Ii||s===Lr||s===Dr}function Z0(s,e,n,i,r,a){let o=new lr,l=new Nc,c=new Set,h=[],d=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,b,D,P,O,k){let V=P.fog,I=O.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||$,Q),oe=u[_.type],Z=i.precision;_.precision!==null&&(Z=i.getMaxPrecision(_.precision),Z!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let ne=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=ne!==void 0?ne.length:0,Ce=0;I.morphAttributes.position!==void 0&&(Ce=1),I.morphAttributes.normal!==void 0&&(Ce=2),I.morphAttributes.color!==void 0&&(Ce=3);let ke,j,ge,Me;if(oe){let xe=Hn[oe];ke=xe.vertexShader,j=xe.fragmentShader}else{ke=_.vertexShader,j=_.fragmentShader;let xe=l.getVertexShaderStage(_),lt=l.getFragmentShaderStage(_);l.update(_,xe,lt),ge=xe.id,Me=lt.id}let Se=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),Ge=O.isInstancedMesh===!0,it=O.isBatchedMesh===!0,Ie=!!_.map,tt=!!_.matcap,Fe=!!W,Xe=Fe&&W.isPMREMTexture===!0,ot=!!_.aoMap,ut=!!_.lightMap,Rt=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,Ut=!!_.displacementMap,gt=!!_.emissiveMap,xt=!!_.metalnessMap,Ft=!!_.roughnessMap,wt=_.anisotropy>0,F=_.clearcoat>0,Pt=_.diffuseRoughness>0,st=_.dispersion>0,$e=_.retroreflectivity>0,pe=_.iridescence>0,St=_.sheen>0,Te=_.transmission>0,Be=wt&&!!_.anisotropyMap,T=F&&!!_.clearcoatMap,v=F&&!!_.clearcoatNormalMap,B=F&&!!_.clearcoatRoughnessMap,re=Pt&&!!_.diffuseRoughnessMap,te=pe&&!!_.iridescenceMap,de=pe&&!!_.iridescenceThicknessMap,he=St&&!!_.sheenColorMap,J=St&&!!_.sheenRoughnessMap,L=!!_.specularMap,Y=!!_.specularColorMap,E=!!_.specularIntensityMap,X=Te&&!!_.transmissionMap,H=Te&&!!_.thicknessMap,K=!!_.gradientMap,ee=!!_.alphaMap,ce=_.alphaTest>0,Ee=!!_.alphaHash,Ve=!!_.extensions,le=wn;_.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(le=s.toneMapping);let Ue=Xe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,He={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:ke,fragmentShader:j,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:it,batchingColor:it&&O._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&O.instanceColor!==null,instancingMorph:Ge&&O.morphTexture!==null,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:tt,envMap:Fe,envMapMode:Fe&&W.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ue.length-1:null,envMapSize:Xe?Ue[0].width:null,aoMap:ot,lightMap:ut,bumpMap:Rt,normalMap:dt,displacementMap:Ut,emissiveMap:gt,normalMapObjectSpace:dt&&_.normalMapType===Qh,normalMapTangentSpace:dt&&_.normalMapType===Yo,packedNormalMap:dt&&_.normalMapType===Yo&&$0(_.normalMap.format),metalnessMap:xt,roughnessMap:Ft,anisotropy:wt,anisotropyMap:Be,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:Pt,diffuseRoughnessMap:re,dispersion:st,retroreflection:$e,iridescence:pe,iridescenceMap:te,iridescenceThicknessMap:de,sheen:St,sheenColorMap:he,sheenRoughnessMap:J,specularMap:L,specularColorMap:Y,specularIntensityMap:E,transmission:Te,transmissionMap:X,thicknessMap:H,gradientMap:K,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:ee,alphaTest:ce,alphaHash:Ee,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:ot&&f(_.aoMap.channel),lightMapUv:ut&&f(_.lightMap.channel),bumpMapUv:Rt&&f(_.bumpMap.channel),normalMapUv:dt&&f(_.normalMap.channel),displacementMapUv:Ut&&f(_.displacementMap.channel),emissiveMapUv:gt&&f(_.emissiveMap.channel),metalnessMapUv:xt&&f(_.metalnessMap.channel),roughnessMapUv:Ft&&f(_.roughnessMap.channel),anisotropyMapUv:Be&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:L&&f(_.specularMap.channel),specularColorMapUv:Y&&f(_.specularColorMap.channel),specularIntensityMapUv:E&&f(_.specularIntensityMap.channel),transmissionMapUv:X&&f(_.transmissionMap.channel),thicknessMapUv:H&&f(_.thicknessMap.channel),alphaMapUv:ee&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(dt||wt),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(Ie||ee),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ue,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(xe=>xe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vn,flipSided:_.side===Nt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function S(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let b=u[_.type],D;if(b){let P=Hn[b];D=du.clone(P.uniforms)}else D=_.uniforms;return D}function C(_,b){let D=d.get(b);return D!==void 0?++D.usedTimes:(D=new q0(s,b,_,r),h.push(D),d.set(b,D)),D}function w(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),d.delete(_.cacheKey),_.destroy()}}function R(_){l.remove(_)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:A}}function J0(){let s=new WeakMap;function e(o){return s.has(o)}function n(o){let l=s.get(o);return l===void 0&&(l={},s.set(o,l)),l}function i(o){s.delete(o)}function r(o,l,c){s.get(o)[l]=c}function a(){s=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:a}}function K0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Lu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Du(){let s=[],e=0,n=[],i=[],r=[];function a(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function l(u,f,x,S,g,m){let M=s[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:x,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:m},s[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=x,M.materialVariant=o(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=g,M.group=m),e++,M}function c(u,f,x,S,g,m,M){M.reversedDepth===!0&&(g=-g);let C=l(u,f,x,S,g,m);x.transmission>0?i.push(C):x.transparent===!0?r.push(C):n.push(C)}function h(u,f,x,S,g,m){let M=l(u,f,x,S,g,m);x.transmission>0?i.unshift(M):x.transparent===!0?r.unshift(M):n.unshift(M)}function d(u,f){n.length>1&&n.sort(u||K0),i.length>1&&i.sort(f||Lu),r.length>1&&r.sort(f||Lu)}function p(){for(let u=e,f=s.length;u<f;u++){let x=s[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:c,unshift:h,finish:p,sort:d}}function Q0(){let s=new WeakMap;function e(i,r){let a=s.get(i),o;return a===void 0?(o=new Du,s.set(i,[o])):r>=a.length?(o=new Du,a.push(o)):o=a[r],o}function n(){s=new WeakMap}return{get:e,dispose:n}}function j0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new Oe};break;case"SpotLight":n={position:new U,direction:new U,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":n={color:new Oe,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=n,n}}}function e_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}var t_=0;function n_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function i_(s){let e=new j0,n=e_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new U);let r=new U,a=new nt,o=new nt;function l(h){let d=0,p=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,x=0,S=0,g=0,m=0,M=0,C=0,w=0,R=0,A=0,_=0,b=0,D=0,P=0;h.sort(n_);for(let k=0,V=h.length;k<V;k++){let I=h[k],$=I.color,Q=I.intensity,W=I.distance,oe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ii?oe=I.shadow.map.texture:oe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=$.r*Q,p+=$.g*Q,u+=$.b*Q;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(I.sh.coefficients[Z],Q);P++}else if(I.isSunLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,se=n.get(I);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[x]=se,i.sunShadowMap[x]=oe;let Ce=ne.getViewportCount();for(let ke=0;ke<Ce;ke++)i.sunShadowMatrix[S+ke]=ne.getMatrix(ke),i.sunShadowCascade[S+ke]=ne._cascadeData[ke];S+=Ce,x++}i.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,se=n.get(I);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.directionalShadow[g]=se,i.directionalShadowMap[g]=oe,i.directionalShadowMatrix[g]=I.shadow.matrix,R++}i.directional[g]=Z,g++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy($).multiplyScalar(Q),Z.distance=W,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[M]=Z;let ne=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,ne.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[M]=ne.matrix,I.castShadow){let se=n.get(I);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.spotShadow[M]=se,i.spotShadowMap[M]=oe,_++}M++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy($).multiplyScalar(Q),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[C]=Z,C++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let ne=I.shadow,se=n.get(I);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=oe,i.pointShadowMatrix[m]=I.shadow.matrix,A++}i.point[m]=Z,m++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(Q),Z.groundColor.copy(I.groundColor).multiplyScalar(Q),i.hemi[w]=Z,w++}}C>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=u;let O=i.hash;(O.sunLength!==f||O.directionalLength!==g||O.pointLength!==m||O.spotLength!==M||O.rectAreaLength!==C||O.hemiLength!==w||O.numSunShadows!==x||O.numDirectionalShadows!==R||O.numPointShadows!==A||O.numSpotShadows!==_||O.numSpotMaps!==b||O.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=g,i.spot.length=M,i.rectArea.length=C,i.point.length=m,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=P,O.sunLength=f,O.directionalLength=g,O.pointLength=m,O.spotLength=M,O.rectAreaLength=C,O.hemiLength=w,O.numSunShadows=x,O.numDirectionalShadows=R,O.numPointShadows=A,O.numSpotShadows=_,O.numSpotMaps=b,O.numLightProbes=P,i.version=t_++)}function c(h,d){let p=0,u=0,f=0,x=0,S=0,g=0,m=d.matrixWorldInverse;for(let M=0,C=h.length;M<C;M++){let w=h[M];if(w.isSunLight){let R=i.sun[p];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),p++}else if(w.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),u++}else if(w.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),x++}else if(w.isRectAreaLight){let R=i.rectArea[S];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),o.identity(),a.copy(w.matrixWorld),a.premultiply(m),o.extractRotation(a),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),S++}else if(w.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function Nu(s){let e=new i_(s),n=[],i=[],r=[];function a(p){d.camera=p,n.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):n.push(p)}function l(p){i.push(p)}function c(){e.setup(n),r.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function h(p){e.setupView(n,p)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l}}function s_(s){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Nu(s),e.set(r,[l])):a>=o.length?(l=new Nu(s),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],l_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Uu=new nt,Ur=new U,Cc=new U;function c_(s,e,n){let i=new wi,r=new Re,a=new Re,o=new mt,l=new Ha,c=new Wa,h={},d=n.maxTextureSize,p={[gn]:Nt,[Nt]:gn,[Vn]:Vn},u=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new hn;x.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ct(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xi;let m=this.type;this.render=function(A,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Ih&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xi);let D=s.getRenderTarget(),P=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),k=s.state;k.setBlending(qi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=m!==this.type;V&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach($=>$.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,$=A.length;I<$;I++){let Q=A[I],W=Q.shadow;if(W===void 0){ze("WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let oe=W.getFrameExtents();r.multiply(oe),a.copy(W.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/oe.x),r.x=a.x*oe.x,W.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/oe.y),r.y=a.y*oe.y,W.mapSize.y=a.y));let Z=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ps){if(Q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Dt(r.x,r.y,{format:Ii,type:tn,minFilter:Et,magFilter:Et,generateMipmaps:!1}),W.map.texture.name=Q.name+".shadowMap",W.map.depthTexture=new ai(r.x,r.y,An),W.map.depthTexture.name=Q.name+".shadowMapDepth",W.map.depthTexture.format=ni,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt}else Q.isPointLight?(W.map=new Or(r.x),W.map.depthTexture=new fr(r.x,Dn)):(W.map=new Dt(r.x,r.y),W.map.depthTexture=new ai(r.x,r.y,Dn)),W.map.depthTexture.name=Q.name+".shadowMap",W.map.depthTexture.format=ni,this.type===Xi?(W.map.depthTexture.compareFunction=Z?fc:dc,W.map.depthTexture.minFilter=Et,W.map.depthTexture.magFilter=Et):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Q.isPointLight!==!0&&W.updateMatrices(Q,b);let se=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Ce=0;Ce<ne;Ce++){let ke=W.getCamera(Ce);if(Q.isPointLight){let j=W.camera,ge=W.matrix,Me=Q.distance||j.far;Me!==j.far&&(j.far=Me,j.updateProjectionMatrix()),Ur.setFromMatrixPosition(Q.matrixWorld),j.position.copy(Ur),Cc.copy(j.position),Cc.add(o_[Ce]),j.up.copy(l_[Ce]),j.lookAt(Cc),j.updateMatrixWorld(),ge.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Uu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Uu,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,Ce),s.clear();else{Ce===0&&(s.setRenderTarget(W.map),s.clear());let j=W.getViewport(Ce);o.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),k.viewport(o)}i=W.getFrustum(Ce),w(_,b,ke,Q,se,this.type)}W.isPointLightShadow!==!0&&this.type===Ps&&M(W,b),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(D,P,O)};function M(A,_){let b=e.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Dt(r.x,r.y,{format:Ii,type:tn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(_,null,b,u,S,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(_,null,b,f,S,null)}function C(A,_,b,D){let P=null,O=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)P=O;else if(P=b.isPointLight===!0?c:l,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=P.uuid,V=_.uuid,I=h[k];I===void 0&&(I={},h[k]=I);let $=I[V];$===void 0&&($=P.clone(),I[V]=$,_.addEventListener("dispose",R)),P=$}if(P.visible=_.visible,P.wireframe=_.wireframe,D===Ps?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:p[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=s.properties.get(P);k.light=b}return P}function w(A,_,b,D,P,O){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===Ps)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=e.update(A),$=A.material;if(Array.isArray($)){let Q=I.groups;for(let W=0,oe=Q.length;W<oe;W++){let Z=Q[W],ne=$[Z.materialIndex];if(ne&&ne.visible){let se=C(A,ne,D,O);A.onBeforeShadow(s,A,_,b,I,se,Z),s.renderBufferDirect(b,null,I,se,A,Z),A.onAfterShadow(s,A,_,b,I,se,Z)}}}else if($.visible){let Q=C(A,$,D,O);A.onBeforeShadow(s,A,_,b,I,Q,null),s.renderBufferDirect(b,null,I,Q,A,null),A.onAfterShadow(s,A,_,b,I,Q,null)}}let V=A.children;for(let I=0,$=V.length;I<$;I++)w(V[I],_,b,D,P,O)}function R(A){A.target.removeEventListener("dispose",R);for(let b in h){let D=h[b],P=A.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function h_(s,e){function n(){let E=!1,X=new mt,H=null,K=new mt(0,0,0,0);return{setMask:function(ee){H!==ee&&!E&&(s.colorMask(ee,ee,ee,ee),H=ee)},setLocked:function(ee){E=ee},setClear:function(ee,ce,Ee,Ve,le){le===!0&&(ee*=Ve,ce*=Ve,Ee*=Ve),X.set(ee,ce,Ee,Ve),K.equals(X)===!1&&(s.clearColor(ee,ce,Ee,Ve),K.copy(X))},reset:function(){E=!1,H=null,K.set(-1,0,0,0)}}}function i(){let E=!1,X=!1,H=null,K=null,ee=null;return{setReversed:function(ce){if(X!==ce){let Ee=e.get("EXT_clip_control");ce?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),X=ce;let Ve=ee;ee=null,this.setClear(Ve)}},getReversed:function(){return X},setTest:function(ce){ce?ue(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(ce){H!==ce&&!E&&(s.depthMask(ce),H=ce)},setFunc:function(ce){if(X&&(ce=cu[ce]),K!==ce){switch(ce){case va:s.depthFunc(s.NEVER);break;case ya:s.depthFunc(s.ALWAYS);break;case Sa:s.depthFunc(s.LESS);break;case bs:s.depthFunc(s.LEQUAL);break;case Ma:s.depthFunc(s.EQUAL);break;case ba:s.depthFunc(s.GEQUAL);break;case wa:s.depthFunc(s.GREATER);break;case Aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ce}},setLocked:function(ce){E=ce},setClear:function(ce){ee!==ce&&(ee=ce,X&&(ce=1-ce),s.clearDepth(ce))},reset:function(){E=!1,H=null,K=null,ee=null,X=!1}}}function r(){let E=!1,X=null,H=null,K=null,ee=null,ce=null,Ee=null,Ve=null,le=null;return{setTest:function(Ue){E||(Ue?ue(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(Ue){X!==Ue&&!E&&(s.stencilMask(Ue),X=Ue)},setFunc:function(Ue,He,xe){(H!==Ue||K!==He||ee!==xe)&&(s.stencilFunc(Ue,He,xe),H=Ue,K=He,ee=xe)},setOp:function(Ue,He,xe){(ce!==Ue||Ee!==He||Ve!==xe)&&(s.stencilOp(Ue,He,xe),ce=Ue,Ee=He,Ve=xe)},setLocked:function(Ue){E=Ue},setClear:function(Ue){le!==Ue&&(s.clearStencil(Ue),le=Ue)},reset:function(){E=!1,X=null,H=null,K=null,ee=null,ce=null,Ee=null,Ve=null,le=null}}}let a=new n,o=new i,l=new r,c={},h=new WeakMap,d={},p={},u={},f=new WeakMap,x=[],S=null,g=!1,m=null,M=null,C=null,w=null,R=null,A=null,_=null,b=new Oe(0,0,0),D=0,P=!1,O=null,k=null,V=null,I=null,$=null,Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,oe=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=oe>=2);let ne=null,se={},Ce=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),j=new mt().fromArray(Ce),ge=new mt().fromArray(ke);function Me(E,X,H,K){let ee=new Uint8Array(4),ce=s.createTexture();s.bindTexture(E,ce),s.texParameteri(E,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(E,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ee=0;Ee<H;Ee++)E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ee):s.texImage2D(X+Ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ee);return ce}let Se={};Se[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ue(s.DEPTH_TEST),o.setFunc(bs),Rt(!1),dt(Yl),ue(s.CULL_FACE),ot(qi);function ue(E){d[E]!==!0&&(s.enable(E),d[E]=!0)}function Ge(E){d[E]!==!1&&(s.disable(E),d[E]=!1)}function it(E,X){return u[E]!==X?(s.bindFramebuffer(E,X),u[E]=X,E===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=X),E===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=X),!0):!1}function Ie(E,X){let H=x,K=!1;if(E){H=f.get(X),H===void 0&&(H=[],f.set(X,H));let ee=E.textures;if(H.length!==ee.length||H[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,Ee=ee.length;ce<Ee;ce++)H[ce]=s.COLOR_ATTACHMENT0+ce;H.length=ee.length,K=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,K=!0);K&&s.drawBuffers(H)}function tt(E){return S!==E?(s.useProgram(E),S=E,!0):!1}let Fe={[oi]:s.FUNC_ADD,[Lh]:s.FUNC_SUBTRACT,[Dh]:s.FUNC_REVERSE_SUBTRACT};Fe[Nh]=s.MIN,Fe[Uh]=s.MAX;let Xe={[Fh]:s.ZERO,[ro]:s.ONE,[Oh]:s.SRC_COLOR,[Kl]:s.SRC_ALPHA,[Hh]:s.SRC_ALPHA_SATURATE,[Vh]:s.DST_COLOR,[zh]:s.DST_ALPHA,[Bh]:s.ONE_MINUS_SRC_COLOR,[Ar]:s.ONE_MINUS_SRC_ALPHA,[Gh]:s.ONE_MINUS_DST_COLOR,[kh]:s.ONE_MINUS_DST_ALPHA,[Wh]:s.CONSTANT_COLOR,[Xh]:s.ONE_MINUS_CONSTANT_COLOR,[qh]:s.CONSTANT_ALPHA,[Yh]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(E,X,H,K,ee,ce,Ee,Ve,le,Ue){if(E===qi){g===!0&&(Ge(s.BLEND),g=!1);return}if(g===!1&&(ue(s.BLEND),g=!0),E!==so){if(E!==m||Ue!==P){if((M!==oi||R!==oi)&&(s.blendEquation(s.FUNC_ADD),M=oi,R=oi),Ue)switch(E){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $l:s.blendFunc(s.ONE,s.ONE);break;case Zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:We("WebGLState: Invalid blending: ",E);break}else switch(E){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $l:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zl:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",E);break}C=null,w=null,A=null,_=null,b.set(0,0,0),D=0,m=E,P=Ue}return}ee=ee||X,ce=ce||H,Ee=Ee||K,(X!==M||ee!==R)&&(s.blendEquationSeparate(Fe[X],Fe[ee]),M=X,R=ee),(H!==C||K!==w||ce!==A||Ee!==_)&&(s.blendFuncSeparate(Xe[H],Xe[K],Xe[ce],Xe[Ee]),C=H,w=K,A=ce,_=Ee),(Ve.equals(b)===!1||le!==D)&&(s.blendColor(Ve.r,Ve.g,Ve.b,le),b.copy(Ve),D=le),m=E,P=!1}function ut(E,X){E.side===Vn?Ge(s.CULL_FACE):ue(s.CULL_FACE);let H=E.side===Nt;X&&(H=!H),Rt(H),E.blending===Is&&E.transparent===!1?ot(qi):ot(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),a.setMask(E.colorWrite);let K=E.stencilWrite;l.setTest(K),K&&(l.setMask(E.stencilWriteMask),l.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),l.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),gt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(E){O!==E&&(E?s.frontFace(s.CW):s.frontFace(s.CCW),O=E)}function dt(E){E!==Ch?(ue(s.CULL_FACE),E!==k&&(E===Yl?s.cullFace(s.BACK):E===Ph?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),k=E}function Ut(E){E!==V&&(W&&s.lineWidth(E),V=E)}function gt(E,X,H){E?(ue(s.POLYGON_OFFSET_FILL),(I!==X||$!==H)&&(I=X,$=H,o.getReversed()&&(X=-X,H=-H),s.polygonOffset(X,H))):Ge(s.POLYGON_OFFSET_FILL)}function xt(E){E?ue(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function Ft(E){E===void 0&&(E=s.TEXTURE0+Q-1),ne!==E&&(s.activeTexture(E),ne=E)}function wt(E,X,H){H===void 0&&(ne===null?H=s.TEXTURE0+Q-1:H=ne);let K=se[H];K===void 0&&(K={type:void 0,texture:void 0},se[H]=K),(K.type!==E||K.texture!==X)&&(ne!==H&&(s.activeTexture(H),ne=H),s.bindTexture(E,X||Se[E]),K.type=E,K.texture=X)}function F(){let E=se[ne];E!==void 0&&E.type!==void 0&&(s.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch(E){We("WebGLState:",E)}}function st(){try{s.compressedTexImage3D(...arguments)}catch(E){We("WebGLState:",E)}}function $e(){try{s.texSubImage2D(...arguments)}catch(E){We("WebGLState:",E)}}function pe(){try{s.texSubImage3D(...arguments)}catch(E){We("WebGLState:",E)}}function St(){try{s.compressedTexSubImage2D(...arguments)}catch(E){We("WebGLState:",E)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(E){We("WebGLState:",E)}}function Be(){try{s.texStorage2D(...arguments)}catch(E){We("WebGLState:",E)}}function T(){try{s.texStorage3D(...arguments)}catch(E){We("WebGLState:",E)}}function v(){try{s.texImage2D(...arguments)}catch(E){We("WebGLState:",E)}}function B(){try{s.texImage3D(...arguments)}catch(E){We("WebGLState:",E)}}function re(E){return p[E]!==void 0?p[E]:s.getParameter(E)}function te(E,X){p[E]!==X&&(s.pixelStorei(E,X),p[E]=X)}function de(E){j.equals(E)===!1&&(s.scissor(E.x,E.y,E.z,E.w),j.copy(E))}function he(E){ge.equals(E)===!1&&(s.viewport(E.x,E.y,E.z,E.w),ge.copy(E))}function J(E,X){let H=h.get(X);H===void 0&&(H=new WeakMap,h.set(X,H));let K=H.get(E);K===void 0&&(K=s.getUniformBlockIndex(X,E.name),s.uniformBlockBinding(X,K,K),H.set(E,K))}function L(E,X,H){let ee=h.get(X).get(E);c[ee]!==H&&(s.bindBufferBase(s.UNIFORM_BUFFER,ee,H),c[ee]=H)}function Y(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},p={},ne=null,se={},u={},c={},f=new WeakMap,x=[],S=null,g=!1,m=null,M=null,C=null,w=null,R=null,A=null,_=null,b=new Oe(0,0,0),D=0,P=!1,O=null,k=null,V=null,I=null,$=null,j.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),a.reset(),o.reset(),l.reset()}return{buffers:{color:a,depth:o,stencil:l},enable:ue,disable:Ge,bindFramebuffer:it,drawBuffers:Ie,useProgram:tt,setBlending:ot,setMaterial:ut,setFlipSided:Rt,setCullFace:dt,setLineWidth:Ut,setPolygonOffset:gt,setScissorTest:xt,activeTexture:Ft,bindTexture:wt,unbindTexture:F,compressedTexImage2D:Pt,compressedTexImage3D:st,texImage2D:v,texImage3D:B,pixelStorei:te,getParameter:re,updateUBOMapping:J,uniformBlockBinding:L,texStorage2D:Be,texStorage3D:T,texSubImage2D:$e,texSubImage3D:pe,compressedTexSubImage2D:St,compressedTexSubImage3D:Te,scissor:de,viewport:he,reset:Y}}function u_(s,e,n,i,r,a,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Re,d=new WeakMap,p=new Set,u,f=new WeakMap,x=new Set,S=new FinalizationRegistry(T=>x.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return g?new OffscreenCanvas(T,v):ar("canvas")}function M(T,v,B){let re=1,te=Be(T);if((te.width>B||te.height>B)&&(re=B/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let de=Math.floor(re*te.width),he=Math.floor(re*te.height);u===void 0&&(u=m(de,he));let J=v?m(de,he):u;return J.width=de,J.height=he,J.getContext("2d").drawImage(T,0,0,de,he),ze("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+he+")."),J}else return"data"in T&&ze("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),T;return T}function C(T){return T.generateMipmaps}function w(T){s.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(T,v,B,re,te,de=!1){if(T!==null){if(s[T]!==void 0)return s[T];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;re&&(he=e.get("EXT_texture_norm16"),he||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===s.RED&&(B===s.FLOAT&&(J=s.R32F),B===s.HALF_FLOAT&&(J=s.R16F),B===s.UNSIGNED_BYTE&&(J=s.R8),B===s.UNSIGNED_SHORT&&he&&(J=he.R16_EXT),B===s.SHORT&&he&&(J=he.R16_SNORM_EXT)),v===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.R8UI),B===s.UNSIGNED_SHORT&&(J=s.R16UI),B===s.UNSIGNED_INT&&(J=s.R32UI),B===s.BYTE&&(J=s.R8I),B===s.SHORT&&(J=s.R16I),B===s.INT&&(J=s.R32I)),v===s.RG&&(B===s.FLOAT&&(J=s.RG32F),B===s.HALF_FLOAT&&(J=s.RG16F),B===s.UNSIGNED_BYTE&&(J=s.RG8),B===s.UNSIGNED_SHORT&&he&&(J=he.RG16_EXT),B===s.SHORT&&he&&(J=he.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RG8UI),B===s.UNSIGNED_SHORT&&(J=s.RG16UI),B===s.UNSIGNED_INT&&(J=s.RG32UI),B===s.BYTE&&(J=s.RG8I),B===s.SHORT&&(J=s.RG16I),B===s.INT&&(J=s.RG32I)),v===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RGB8UI),B===s.UNSIGNED_SHORT&&(J=s.RGB16UI),B===s.UNSIGNED_INT&&(J=s.RGB32UI),B===s.BYTE&&(J=s.RGB8I),B===s.SHORT&&(J=s.RGB16I),B===s.INT&&(J=s.RGB32I)),v===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),B===s.UNSIGNED_INT&&(J=s.RGBA32UI),B===s.BYTE&&(J=s.RGBA8I),B===s.SHORT&&(J=s.RGBA16I),B===s.INT&&(J=s.RGBA32I)),v===s.RGB&&(B===s.UNSIGNED_SHORT&&he&&(J=he.RGB16_EXT),B===s.SHORT&&he&&(J=he.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),v===s.RGBA){let L=de?rr:et.getTransfer(te);B===s.FLOAT&&(J=s.RGBA32F),B===s.HALF_FLOAT&&(J=s.RGBA16F),B===s.UNSIGNED_BYTE&&(J=L===pt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&he&&(J=he.RGBA16_EXT),B===s.SHORT&&he&&(J=he.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(T,v){let B;return T?v===null||v===Dn||v===$i?B=s.DEPTH24_STENCIL8:v===An?B=s.DEPTH32F_STENCIL8:v===Ds&&(B=s.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Dn||v===$i?B=s.DEPTH_COMPONENT24:v===An?B=s.DEPTH_COMPONENT32F:v===Ds&&(B=s.DEPTH_COMPONENT16),B}function b(T,v){return C(T)===!0||T.isFramebufferTexture&&T.minFilter!==Vt&&T.minFilter!==Et?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function D(T){let v=new WeakRef(T);i.get(T).__ref=v,x.add(v),S.register(T,v,v)}function P(T){let v=i.get(T).__ref;v!==void 0&&(x.delete(v),S.unregister(v))}function O(T){V(T.target)}function k(T){I(T.target)}function V(T){T.removeEventListener("dispose",O),P(T),Q(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&p.delete(T)}function I(T){T.removeEventListener("dispose",k),P(T),oe(T)}function $(){for(let T of x){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):V(v))}x.clear(),p.clear()}function Q(T){let v=i.get(T);if(v.__webglInit===void 0)return;let B=T.source,re=f.get(B);if(re){let te=re[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&W(T),Object.keys(re).length===0&&f.delete(B)}i.remove(T)}function W(T){let v=i.get(T);s.deleteTexture(v.__webglTexture);let B=T.source,re=f.get(B);delete re[v.__cacheKey],o.memory.textures--}function oe(T){let v=i.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T&&V(B),T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let de=0;de<v.__webglFramebuffer[te].length;de++)s.deleteFramebuffer(v.__webglFramebuffer[te][de]);else s.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)s.deleteFramebuffer(v.__webglFramebuffer[te]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=T.textures;for(let te=0,de=re.length;te<de;te++){let he=i.get(re[te]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),o.memory.textures--),i.remove(re[te])}i.remove(T)}let Z=0;function ne(){Z=0}function se(){return Z}function Ce(T){Z=T}function ke(){let T=Z;return T>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,T}function j(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function ge(T,v){let B=i.get(T);if(T.isVideoTexture&&St(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let re=T.image;if(re===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(B,T,v);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+v)}function Me(T,v){let B=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){ut(B,T,v);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+v)}function Se(T,v){let B=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){ut(B,T,v);return}n.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+v)}function ue(T,v){let B=i.get(T);if(T.version>0&&B.__version!==T.version){Rt(B,T,v);return}n.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+v)}let Ge={[Ta]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},it={[Vt]:s.NEAREST,[Jh]:s.NEAREST_MIPMAP_NEAREST,[Er]:s.NEAREST_MIPMAP_LINEAR,[Et]:s.LINEAR,[lo]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},Ie={[eu]:s.NEVER,[pc]:s.ALWAYS,[tu]:s.LESS,[dc]:s.LEQUAL,[nu]:s.EQUAL,[fc]:s.GEQUAL,[iu]:s.GREATER,[su]:s.NOTEQUAL};function tt(T,v){if(v.type===An&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Et||v.magFilter===lo||v.magFilter===Er||v.magFilter===Ln||v.minFilter===Et||v.minFilter===lo||v.minFilter===Er||v.minFilter===Ln)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Ge[v.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Ge[v.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Ge[v.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,it[v.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,it[v.minFilter]),v.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Ie[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Vt||v.minFilter!==Er&&v.minFilter!==Ln||v.type===An&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Fe(T,v){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",O),D(v));let re=v.source,te=f.get(re);te===void 0&&(te={},f.set(re,te));let de=j(v);if(de!==T.__cacheKey){te[de]===void 0&&(te[de]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),te[de].usedTimes++;let he=te[T.__cacheKey];he!==void 0&&(te[T.__cacheKey].usedTimes--,he.usedTimes===0&&W(v)),T.__cacheKey=de,T.__webglTexture=te[de].texture}return B}function Xe(T,v,B){return Math.floor(Math.floor(T/B)/v)}function ot(T,v,B,re){let de=T.updateRanges;if(de.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,B,re,v.data);else{de.sort((E,X)=>E.start-X.start);let he=0;for(let E=1;E<de.length;E++){let X=de[he],H=de[E],K=X.start+X.count,ee=Xe(H.start,v.width,4),ce=Xe(X.start,v.width,4);H.start<=K+1&&ee===ce&&Xe(H.start+H.count-1,v.width,4)===ee?X.count=Math.max(X.count,H.start+H.count-X.start):(++he,de[he]=H)}de.length=he+1;let J=n.getParameter(s.UNPACK_ROW_LENGTH),L=n.getParameter(s.UNPACK_SKIP_PIXELS),Y=n.getParameter(s.UNPACK_SKIP_ROWS);n.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let E=0,X=de.length;E<X;E++){let H=de[E],K=Math.floor(H.start/4),ee=Math.ceil(H.count/4),ce=K%v.width,Ee=Math.floor(K/v.width),Ve=ee,le=1;n.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(s.UNPACK_SKIP_ROWS,Ee),n.texSubImage2D(s.TEXTURE_2D,0,ce,Ee,Ve,le,B,re,v.data)}T.clearUpdateRanges(),n.pixelStorei(s.UNPACK_ROW_LENGTH,J),n.pixelStorei(s.UNPACK_SKIP_PIXELS,L),n.pixelStorei(s.UNPACK_SKIP_ROWS,Y)}}function ut(T,v,B){let re=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=s.TEXTURE_3D);let te=Fe(T,v),de=v.source;n.bindTexture(re,T.__webglTexture,s.TEXTURE0+B);let he=i.get(de);if(de.version!==he.__version||te===!0){if(n.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let le=et.getPrimaries(et.workingColorSpace),Ue=v.colorSpace===ci?null:et.getPrimaries(v.colorSpace),He=v.colorSpace===ci||le===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}n.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let L=M(v.image,!1,r.maxTextureSize);L=Te(v,L);let Y=a.convert(v.format,v.colorSpace),E=a.convert(v.type),X=A(v.internalFormat,Y,E,v.normalized,v.colorSpace,v.isVideoTexture);tt(re,v);let H,K=v.mipmaps,ee=v.isVideoTexture!==!0,ce=he.__version===void 0||te===!0,Ee=de.dataReady,Ve=b(v,L);if(v.isDepthTexture)X=_(v.format===li,v.type),ce&&(ee?n.texStorage2D(s.TEXTURE_2D,1,X,L.width,L.height):n.texImage2D(s.TEXTURE_2D,0,X,L.width,L.height,0,Y,E,null));else if(v.isDataTexture)if(K.length>0){ee&&ce&&n.texStorage2D(s.TEXTURE_2D,Ve,X,K[0].width,K[0].height);for(let le=0,Ue=K.length;le<Ue;le++)H=K[le],ee?Ee&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,H.width,H.height,Y,E,H.data):n.texImage2D(s.TEXTURE_2D,le,X,H.width,H.height,0,Y,E,H.data);v.generateMipmaps=!1}else ee?(ce&&n.texStorage2D(s.TEXTURE_2D,Ve,X,L.width,L.height),Ee&&ot(v,L,Y,E)):n.texImage2D(s.TEXTURE_2D,0,X,L.width,L.height,0,Y,E,L.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ee&&ce&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,X,K[0].width,K[0].height,L.depth);for(let le=0,Ue=K.length;le<Ue;le++)if(H=K[le],v.format!==_n)if(Y!==null)if(ee){if(Ee)if(v.layerUpdates.size>0){let He=Mc(H.width,H.height,v.format,v.type);for(let xe of v.layerUpdates){let lt=H.data.subarray(xe*He/H.data.BYTES_PER_ELEMENT,(xe+1)*He/H.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,xe,H.width,H.height,1,Y,lt)}}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,H.width,H.height,L.depth,Y,H.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,X,H.width,H.height,L.depth,0,H.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ee&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,H.width,H.height,L.depth,Y,E,H.data):n.texImage3D(s.TEXTURE_2D_ARRAY,le,X,H.width,H.height,L.depth,0,Y,E,H.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ee&&ce&&n.texStorage2D(s.TEXTURE_2D,Ve,X,K[0].width,K[0].height);for(let le=0,Ue=K.length;le<Ue;le++)H=K[le],v.format!==_n?Y!==null?ee?Ee&&n.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,H.width,H.height,Y,H.data):n.compressedTexImage2D(s.TEXTURE_2D,le,X,H.width,H.height,0,H.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ee&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,H.width,H.height,Y,E,H.data):n.texImage2D(s.TEXTURE_2D,le,X,H.width,H.height,0,Y,E,H.data)}else if(v.isDataArrayTexture)if(ee){if(ce&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,X,L.width,L.height,L.depth),Ee)if(v.layerUpdates.size>0){let le=Mc(L.width,L.height,v.format,v.type);for(let Ue of v.layerUpdates){let He=L.data.subarray(Ue*le/L.data.BYTES_PER_ELEMENT,(Ue+1)*le/L.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ue,L.width,L.height,1,Y,E,He)}v.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,Y,E,L.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,X,L.width,L.height,L.depth,0,Y,E,L.data);else if(v.isData3DTexture)ee?(ce&&n.texStorage3D(s.TEXTURE_3D,Ve,X,L.width,L.height,L.depth),Ee&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,Y,E,L.data)):n.texImage3D(s.TEXTURE_3D,0,X,L.width,L.height,L.depth,0,Y,E,L.data);else if(v.isFramebufferTexture){if(ce)if(ee)n.texStorage2D(s.TEXTURE_2D,Ve,X,L.width,L.height);else{let le=L.width,Ue=L.height;for(let He=0;He<Ve;He++)n.texImage2D(s.TEXTURE_2D,He,X,le,Ue,0,Y,E,null),le>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){let le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),L.parentNode!==le){le.appendChild(L),p.add(v),le.onpaint=Ue=>{let He=Ue.changedElements;for(let xe of p)He.includes(xe.image)&&(xe.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,L);else{let He=s.RGBA,xe=s.RGBA,lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,He,xe,lt,L)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(K.length>0){if(ee&&ce){let le=Be(K[0]);n.texStorage2D(s.TEXTURE_2D,Ve,X,le.width,le.height)}for(let le=0,Ue=K.length;le<Ue;le++)H=K[le],ee?Ee&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,Y,E,H):n.texImage2D(s.TEXTURE_2D,le,X,Y,E,H);v.generateMipmaps=!1}else if(ee){if(ce){let le=Be(L);n.texStorage2D(s.TEXTURE_2D,Ve,X,le.width,le.height)}Ee&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Y,E,L)}else n.texImage2D(s.TEXTURE_2D,0,X,Y,E,L);C(v)&&v.mipmapsAutoUpdate===!0&&w(re),he.__version=de.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Rt(T,v,B){if(v.image.length!==6)return;let re=Fe(T,v),te=v.source;n.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+B);let de=i.get(te);if(te.version!==de.__version||re===!0){n.activeTexture(s.TEXTURE0+B);let he=et.getPrimaries(et.workingColorSpace),J=v.colorSpace===ci?null:et.getPrimaries(v.colorSpace),L=v.colorSpace===ci||he===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let Y=v.isCompressedTexture||v.image[0].isCompressedTexture,E=v.image[0]&&v.image[0].isDataTexture,X=[];for(let xe=0;xe<6;xe++)!Y&&!E?X[xe]=M(v.image[xe],!0,r.maxCubemapSize):X[xe]=E?v.image[xe].image:v.image[xe],X[xe]=Te(v,X[xe]);let H=X[0],K=a.convert(v.format,v.colorSpace),ee=a.convert(v.type),ce=A(v.internalFormat,K,ee,v.normalized,v.colorSpace),Ee=v.isVideoTexture!==!0,Ve=de.__version===void 0||re===!0,le=te.dataReady,Ue=b(v,H);tt(s.TEXTURE_CUBE_MAP,v);let He;if(v.isDepthTexture){if(ce=_(v.format===li,v.type),Ve)if(Ee)n.texStorage2D(s.TEXTURE_CUBE_MAP,1,ce,H.width,H.height);else for(let xe=0;xe<6;xe++)n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,H.width,H.height,0,K,ee,null)}else if(Y){Ee&&Ve&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,ce,H.width,H.height);for(let xe=0;xe<6;xe++){He=X[xe].mipmaps;for(let lt=0;lt<He.length;lt++){let ft=He[lt];v.format!==_n?K!==null?Ee?le&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,0,0,ft.width,ft.height,K,ft.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,ce,ft.width,ft.height,0,ft.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?le&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,0,0,ft.width,ft.height,K,ee,ft.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,ce,ft.width,ft.height,0,K,ee,ft.data)}}}else{if(He=v.mipmaps,Ee&&Ve){He.length>0&&Ue++;let xe=Be(X[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,ce,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(E){Ee?le&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,X[xe].width,X[xe].height,K,ee,X[xe].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,X[xe].width,X[xe].height,0,K,ee,X[xe].data);for(let lt=0;lt<He.length;lt++){let vn=He[lt].image[xe].image;Ee?le&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,0,0,vn.width,vn.height,K,ee,vn.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,ce,vn.width,vn.height,0,K,ee,vn.data)}}else{Ee?le&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,K,ee,X[xe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,K,ee,X[xe]);for(let lt=0;lt<He.length;lt++){let ft=He[lt];Ee?le&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,0,0,K,ee,ft.image[xe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,ce,K,ee,ft.image[xe])}}}C(v)&&v.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),de.__version=te.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function dt(T,v,B,re,te,de){let he=a.convert(B.format,B.colorSpace),J=a.convert(B.type),L=A(B.internalFormat,he,J,B.normalized,B.colorSpace),Y=i.get(v),E=i.get(B);if(E.__renderTarget=v,!Y.__hasExternalTextures){let X=Math.max(1,v.width>>de),H=Math.max(1,v.height>>de);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?n.texImage3D(te,de,L,X,H,v.depth,0,he,J,null):n.texImage2D(te,de,L,X,H,0,he,J,null)}n.bindFramebuffer(s.FRAMEBUFFER,T),pe(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,te,E.__webglTexture,0,$e(v)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,te,E.__webglTexture,de),n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(T,v,B){if(s.bindRenderbuffer(s.RENDERBUFFER,T),v.depthBuffer){let re=v.depthTexture,te=re&&re.isDepthTexture?re.type:null,de=_(v.stencilBuffer,te),he=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pe(v)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e(v),de,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e(v),de,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,de,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,T)}else{let re=v.textures;for(let te=0;te<re.length;te++){let de=re[te],he=a.convert(de.format,de.colorSpace),J=a.convert(de.type),L=A(de.internalFormat,he,J,de.normalized,de.colorSpace);pe(v)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e(v),L,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e(v),L,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,L,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function gt(T,v,B){let re=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(s.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(v.depthTexture);te.__renderTarget=v;let de=re?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),re?ue(v.depthTexture,0):ge(v.depthTexture,0);let he=te.__webglTexture,J=$e(v),L=re?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,Y=v.depthTexture.format===li?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===ni)pe(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,L,he,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,Y,L,he,0);else if(v.depthTexture.format===li)pe(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,L,he,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,Y,L,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(T){let v=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let re=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=re}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let re=0;re<6;re++)gt(v.__webglFramebuffer[re],T,re);else T.texture.mipmaps.length>0?gt(v.__webglFramebuffer[0],T,0):gt(v.__webglFramebuffer,T,0);else if(B){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=s.createRenderbuffer(),Ut(v.__webglDepthbuffer[re],T,!1);else{let te=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,de)}}else if(T.texture.mipmaps.length>0?n.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Ut(v.__webglDepthbuffer,T,!1);else{let te=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,de)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(T,v,B){let re=i.get(T);v!==void 0&&dt(re.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&xt(T)}function wt(T){let v=T.texture,B=i.get(T),re=i.get(v);T.addEventListener("dispose",k),D(T);let te=T.textures,de=T.isWebGLCubeRenderTarget===!0,he=te.length>1;if(he||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=v.version,o.memory.textures++),de){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let L=0;L<v.mipmaps.length;L++)B.__webglFramebuffer[J][L]=s.createFramebuffer()}else B.__webglFramebuffer[J]=s.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[J]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(he)for(let J=0,L=te.length;J<L;J++){let Y=i.get(te[J]);Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&pe(T)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let L=te[J];B.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let Y=a.convert(L.format,L.colorSpace),E=a.convert(L.type),X=A(L.internalFormat,Y,E,L.normalized,L.colorSpace,T.isXRRenderTarget===!0),H=$e(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,H,X,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,B.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Ut(B.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){n.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),tt(s.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let L=0;L<v.mipmaps.length;L++)dt(B.__webglFramebuffer[J][L],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L);else dt(B.__webglFramebuffer[J],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);C(v)?w(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(he){for(let J=0,L=te.length;J<L;J++){let Y=te[J],E=i.get(Y),X=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(X=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(X,E.__webglTexture),tt(X,Y),dt(B.__webglFramebuffer,T,Y,s.COLOR_ATTACHMENT0+J,X,0),C(Y)&&w(X)}n.unbindTexture()}else{let J=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(J,re.__webglTexture),tt(J,v),v.mipmaps.length>0)for(let L=0;L<v.mipmaps.length;L++)dt(B.__webglFramebuffer[L],T,v,s.COLOR_ATTACHMENT0,J,L);else dt(B.__webglFramebuffer,T,v,s.COLOR_ATTACHMENT0,J,0);C(v)?w(J):v.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}T.depthBuffer&&xt(T)}function F(T){let v=T.textures;for(let B=0,re=v.length;B<re;B++){let te=v[B];if(C(te)&&te.mipmapsAutoUpdate===!0){let de=R(T),he=i.get(te).__webglTexture;n.bindTexture(de,he),w(de),n.unbindTexture()}}}let Pt=[];function st(T){if(T.samples>0){if(pe(T)===!1){let v=T.textures,B=T.width,re=T.height,te=s.COLOR_BUFFER_BIT,de=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=i.get(T),J=v.length>1;if(J)for(let Y=0;Y<v.length;Y++)n.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Y=0;Y<v.length;Y++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,he.__webglColorRenderbuffer[Y]);let E=i.get(v[Y]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,E,0)}s.blitFramebuffer(0,0,B,re,0,0,B,re,te,s.NEAREST),c===!0&&(Pt.length=0,Pt.push(s.COLOR_ATTACHMENT0+Y),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Pt.push(de),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let Y=0;Y<v.length;Y++){n.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,he.__webglColorRenderbuffer[Y]);let E=i.get(v[Y]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.TEXTURE_2D,E,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function $e(T){return Math.min(r.maxSamples,T.samples)}function pe(T){let v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function St(T){let v=o.render.frame;d.get(T)!==v&&(d.set(T,v),T.update())}function Te(T,v){let B=T.colorSpace,re=T.format,te=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==sr&&B!==ci&&(et.getTransfer(B)===pt?(re!==_n||te!==un)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",B)),v}function Be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=ke,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Ce,this.setTexture2D=ge,this.setTexture2DArray=Me,this.setTexture3D=Se,this.setTextureCube=ue,this.rebindTextures=Ft,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=pe,this.dispose=$}function d_(s,e){function n(i,r=ci){let a,o=et.getTransfer(r);if(i===un)return s.UNSIGNED_BYTE;if(i===ho)return s.UNSIGNED_SHORT_4_4_4_4;if(i===uo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===lc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===cc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ac)return s.BYTE;if(i===oc)return s.SHORT;if(i===Ds)return s.UNSIGNED_SHORT;if(i===co)return s.INT;if(i===Dn)return s.UNSIGNED_INT;if(i===An)return s.FLOAT;if(i===tn)return s.HALF_FLOAT;if(i===hc)return s.ALPHA;if(i===uc)return s.RGB;if(i===_n)return s.RGBA;if(i===ni)return s.DEPTH_COMPONENT;if(i===li)return s.DEPTH_STENCIL;if(i===fo)return s.RED;if(i===po)return s.RED_INTEGER;if(i===Ii)return s.RG;if(i===mo)return s.RG_INTEGER;if(i===go)return s.RGBA_INTEGER;if(i===Rr||i===Cr||i===Pr||i===Ir)if(o===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Rr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ir)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Rr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ir)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_o||i===xo||i===vo||i===yo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===_o)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===So||i===Mo||i===bo||i===wo||i===Ao||i===Lr||i===To)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===So||i===Mo)return o===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===bo)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===wo)return a.COMPRESSED_R11_EAC;if(i===Ao)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Lr)return a.COMPRESSED_RG11_EAC;if(i===To)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eo||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Eo)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Co)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Po)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Io)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lo)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===No)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uo)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fo)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oo)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bo)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ko)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===Go||i===Ho)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Vo)return o===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Go)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wo||i===Xo||i===Dr||i===qo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Wo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Xo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$i?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:n}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new pr(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Tt({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ct(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Bn{constructor(e,n){super();let i=this,r=null,a=1,o=null,l="local-floor",c=1,h=null,d=null,p=null,u=null,f=null,x=null,S=typeof XRWebGLBinding<"u",g=new Fc,m={},M=n.getContextAttributes(),C=null,w=null,R=[],A=[],_=new Re,b=null,D=null,P=new Wt;P.viewport=new mt;let O=new Wt;O.viewport=new mt;let k=[P,O],V=new no,I=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=R[j];return ge===void 0&&(ge=new Es,R[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=R[j];return ge===void 0&&(ge=new Es,R[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=R[j];return ge===void 0&&(ge=new Es,R[j]=ge),ge.getHandSpace()};function Q(j){let ge=A.indexOf(j.inputSource);if(ge===-1)return;let Me=R[ge];Me!==void 0&&(Me.update(j.inputSource,j.frame,h||o),Me.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",oe);for(let j=0;j<R.length;j++){let ge=A[j];ge!==null&&(A[j]=null,R[j].disconnect(ge))}I=null,$=null,g.reset();for(let j in m)delete m[j];if(e.setRenderTarget(C),f=null,u=null,p=null,r=null,w=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),D!==null){let j=D.camera;j.fov=D.fov,j.zoom=D.zoom,j.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",W),r.addEventListener("inputsourceschange",oe),M.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Se=null,ue=null;M.depth&&(ue=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Me=M.stencil?li:ni,Se=M.stencil?$i:Dn);let Ge={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Ge),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Dt(u.textureWidth,u.textureHeight,{format:_n,type:un,depthTexture:new ai(u.textureWidth,u.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,n,Me),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Dt(f.framebufferWidth,f.framebufferHeight,{format:_n,type:un,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(l),ke.setContext(r),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(j){for(let ge=0;ge<j.removed.length;ge++){let Me=j.removed[ge],Se=A.indexOf(Me);Se>=0&&(A[Se]=null,R[Se].disconnect(Me))}for(let ge=0;ge<j.added.length;ge++){let Me=j.added[ge],Se=A.indexOf(Me);if(Se===-1){for(let Ge=0;Ge<R.length;Ge++)if(Ge>=A.length){A.push(Me),Se=Ge;break}else if(A[Ge]===null){A[Ge]=Me,Se=Ge;break}if(Se===-1)break}let ue=R[Se];ue&&ue.connect(Me)}}function Z(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ge=j.near,Me=j.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),V.near=O.near=P.near=ge,V.far=O.far=P.far=Me,(I!==V.near||$!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,$=V.far),V.layers.mask=j.layers.mask|6,P.layers.mask=V.layers.mask&-5,O.layers.mask=V.layers.mask&-3;let Se=j.parent,ue=V.cameras;Z(V,Se);for(let Ge=0;Ge<ue.length;Ge++)Z(ue[Ge],Se);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&j.isPerspectiveCamera&&(D={camera:j,fov:j.fov,zoom:j.zoom}),ne(j,V,Se)};function ne(j,ge,Me){Me===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(Me.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ca*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(j){return m[j]};let se=null;function Ce(j,ge){if(d=ge.getViewerPose(h||o),x=ge,d!==null){let Me=d.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Se=!1;Me.length!==V.cameras.length&&(V.cameras.length=0,Se=!0);for(let Ie=0;Ie<Me.length;Ie++){let tt=Me[Ie],Fe=null;if(f!==null)Fe=f.getViewport(tt);else{let ot=p.getViewSubImage(u,tt);Fe=ot.viewport,Ie===0&&(e.setRenderTargetTextures(w,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(w))}let Xe=k[Ie];Xe===void 0&&(Xe=new Wt,Xe.layers.enable(Ie),Xe.viewport=new mt,k[Ie]=Xe),Xe.matrix.fromArray(tt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(tt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ie===0&&(V.matrix.copy(Xe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Se===!0&&V.cameras.push(Xe)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Ie=p.getDepthInformation(Me[0]);Ie&&Ie.isValid&&Ie.texture&&g.init(Ie,r.renderState)}if(ue&&ue.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let Ie=0;Ie<Me.length;Ie++){let tt=Me[Ie].camera;if(tt){let Fe=m[tt];Fe||(Fe=new pr,m[tt]=Fe);let Xe=p.getCameraImage(tt);Fe.sourceTexture=Xe}}}}for(let Me=0;Me<R.length;Me++){let Se=A[Me],ue=R[Me];Se!==null&&ue!==void 0&&ue.update(Se,ge,h||o)}se&&se(j,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),x=null}let ke=new Fu;ke.setAnimationLoop(Ce),this.setAnimationLoop=function(j){se=j},this.dispose=function(){}}},m_=new nt,qu=new qe;qu.set(-1,0,0,0,1,0,0,0,1);function g_(s,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,vc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,C,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),p(g,m)):m.isMeshPhongMaterial?(a(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(a(g,m),x(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),S(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,M,C):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),C=M.envMap,w=M.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=C*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function __(s,e,n,i){let r={},a={};function o(M,C){let w=C.program;i.uniformBlockBinding(M,w,r[M.id])}function l(M,C){let w=r[M.id];w===void 0&&(x(M),w=c(M),r[M.id]=w,M.addEventListener("dispose",g));let R=C.program;i.updateUBOMapping(M,R);let A=e.render.frame;a[M.id]!==A&&(h(M),a[M.id]=A)}function c(M){let C=s.createBuffer(),w=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,w,R),s.bindBuffer(s.UNIFORM_BUFFER,null),C}function h(M){let C=r[M.id],w=M.uniforms,R=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let A=0,_=w.length;A<_;A++){let b=w[A];if(Array.isArray(b))for(let D=0,P=b.length;D<P;D++)d(b[D],A,D,R);else d(b,A,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,C,w,R){if(u(M,C,w,R)===!0){let A=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let P=_[D],O=S(P,!0);p(P,M.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,M.__data)}}function p(M,C,w){typeof M=="number"||typeof M=="boolean"?C[w]=M:M.isMatrix3?(C[w]=M.elements[0],C[w+1]=M.elements[1],C[w+2]=M.elements[2],C[w+3]=0,C[w+4]=M.elements[3],C[w+5]=M.elements[4],C[w+6]=M.elements[5],C[w+7]=0,C[w+8]=M.elements[6],C[w+9]=M.elements[7],C[w+10]=M.elements[8],C[w+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-w),w):M.toArray(C,w)}function u(M,C,w,R){let A=M.value,_=C+"_"+w;if(Array.isArray(A)){R[_]===void 0&&(R[_]=[]);let b=R[_],D=!1;for(let P=0;P<A.length;P++)f(A[P],b,P)===!0&&(D=!0);return D}return f(A,R,_)}function f(M,C,w){if(C[w]===void 0)return typeof M=="number"||typeof M=="boolean"?C[w]=M:ArrayBuffer.isView(M)?C[w]=M.slice():C[w]=M.clone(),!0;{let R=C[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return C[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function x(M){let C=M.uniforms,w=0,R=16;for(let _=0,b=C.length;_<b;_++){let D=Array.isArray(C[_])?C[_]:[C[_]];for(let P=0,O=D.length;P<O;P++){let k=D[P],V=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(C[_])||Array.isArray(k.value),$=w;for(let W=0,oe=V.length;W<oe;W++){let Z=V[W],ne=S(Z,I),se=w%R,Ce=se%ne.boundary,ke=se+Ce;w+=Ce,ke!==0&&R-ke<ne.storage&&(w+=R-ke),W===0&&($=w),w+=ne.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((w-$)/Float32Array.BYTES_PER_ELEMENT),k.__offset=$}}let A=w%R;return A>0&&(w+=R-A),M.__size=w,M.__cache={},this}function S(M,C){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(M){let C=M.target;C.removeEventListener("dispose",g),s.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function m(){for(let M in r)s.deleteBuffer(r[M]);r={},a={}}return{bind:o,update:l,dispose:m}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function v_(){return Gn===null&&(Gn=new ur(x_,16,16,Ii,tn),Gn.name="DFG_LUT",Gn.minFilter=Et,Gn.magFilter=Et,Gn.wrapS=On,Gn.wrapT=On,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Fs=class{constructor(e={}){let{canvas:n=au(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=un}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let S=f,g=new Set([go,mo,po]),m=new Set([un,Dn,Ds,$i,ho,uo]),M=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},R=null,A=null,_=[],b=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,k=null,V=null,I=null,$=null;this._outputColorSpace=pn;let Q=0,W=0,oe=null,Z=-1,ne=null,se=new mt,Ce=new mt,ke=null,j=new Oe(0),ge=0,Me=n.width,Se=n.height,ue=1,Ge=null,it=null,Ie=new mt(0,0,Me,Se),tt=new mt(0,0,Me,Se),Fe=!1,Xe=new wi,ot=new Na,ut=!1,Rt=!1,dt=new nt,Ut=new U,gt=new mt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function wt(){return oe===null?ue:1}let F=i;function Pt(y,N){return n.getContext(y,N)}let st,$e,pe,St,Te,Be,T,v,B,re,te,de,he,J,L,Y,E,X,H,K,ee,ce,Ee;try{let y={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Ue,!1),n.addEventListener("webglcontextrestored",He,!1),n.addEventListener("webglcontextcreationerror",xe,!1),F===null){let N="webgl2";if(F=Pt(N,y),F===null)throw Pt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(y){throw n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",He,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),We("WebGLRenderer: "+y.message),y}function Ve(){st=new Pg(F),st.init(),ee=new d_(F,st),$e=new vg(F,st,e,ee),pe=new h_(F,st),$e.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),V=F.createFramebuffer(),I=F.createFramebuffer(),$=F.createFramebuffer(),St=new Dg(F),Te=new J0,Be=new u_(F,st,pe,Te,$e,ee,St),T=new Cg(P),v=new Uf(F),ce=new _g(F,v),B=new Ig(F,v,St,ce),re=new Ug(F,B,v,ce,St),X=new Ng(F,$e,Be),L=new yg(Te),te=new Z0(P,T,st,$e,ce,L),de=new g_(P,Te),he=new Q0,J=new s_(st),E=new gg(P,T,pe,re,x,c),Y=new c_(P,re,$e),Ee=new __(F,St,$e,pe),H=new xg(F,st,St),K=new Lg(F,st,St),St.programs=te.programs,P.capabilities=$e,P.extensions=st,P.properties=Te,P.renderLists=he,P.shadowMap=Y,P.state=pe,P.info=St}S!==un&&(D=new Og(S,n.width,n.height,l,r,a));let le=new Oc(P,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=st.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=st.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(y){y!==void 0&&(ue=y,this.setSize(Me,Se,!1))},this.getSize=function(y){return y.set(Me,Se)},this.setSize=function(y,N,q=!0){if(le.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=y,Se=N,n.width=Math.floor(y*ue),n.height=Math.floor(N*ue),q===!0&&(n.style.width=y+"px",n.style.height=N+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Me*ue,Se*ue).floor()},this.setDrawingBufferSize=function(y,N,q){Me=y,Se=N,ue=q,n.width=Math.floor(y*q),n.height=Math.floor(N*q),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(S===un){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(se)},this.getViewport=function(y){return y.copy(Ie)},this.setViewport=function(y,N,q,z){y.isVector4?Ie.set(y.x,y.y,y.z,y.w):Ie.set(y,N,q,z),pe.viewport(se.copy(Ie).multiplyScalar(wt()).round())},this.getScissor=function(y){return y.copy(tt)},this.setScissor=function(y,N,q,z){y.isVector4?tt.set(y.x,y.y,y.z,y.w):tt.set(y,N,q,z),pe.scissor(Ce.copy(tt).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(y){pe.setScissorTest(Fe=y)},this.setOpaqueSort=function(y){Ge=y},this.setTransparentSort=function(y){it=y},this.getClearColor=function(y){return y.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,q=!0){let z=0;if(y){let G=!1;if(oe!==null){let _e=oe.texture.format;G=g.has(_e)}if(G){let _e=oe.texture.type,Pe=m.has(_e),me=E.getClearColor(),be=E.getClearAlpha(),Ne=me.r,Ye=me.g,Qe=me.b;Pe?(M[0]=Ne,M[1]=Ye,M[2]=Qe,M[3]=be,F.clearBufferuiv(F.COLOR,0,M)):(C[0]=Ne,C[1]=Ye,C[2]=Qe,C[3]=be,F.clearBufferiv(F.COLOR,0,C))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",He,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),E.dispose(),he.dispose(),J.dispose(),Be.dispose(),Te.dispose(),T.dispose(),re.dispose(),B.dispose(),ce.dispose(),Ee.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",ie),le.removeEventListener("sessionend",fe),ve.stop()};function Ue(y){y.preventDefault(),gc("WebGLRenderer: Context Lost."),O=!0}function He(){gc("WebGLRenderer: Context Restored."),O=!1;let y=St.autoReset,N=Y.enabled,q=Y.autoUpdate,z=Y.needsUpdate,G=Y.type;Ve(),St.autoReset=y,Y.enabled=N,Y.autoUpdate=q,Y.needsUpdate=z,Y.type=G}function xe(y){We("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function lt(y){let N=y.target;N.removeEventListener("dispose",lt),ft(N)}function ft(y){vn(y),Te.remove(y)}function vn(y){let N=Te.get(y).programs;N!==void 0&&(N.forEach(function(q){te.releaseProgram(q)}),y.isShaderMaterial&&te.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,q,z,G,_e){N===null&&(N=xt);let Pe=G.isMesh&&G.matrixWorld.determinantAffine()<0,me=Bd(y,N,q,z,G);pe.setMaterial(z,Pe);let be=q.index,Ne=1;if(z.wireframe===!0){if(be=B.getWireframeAttribute(q),be===void 0)return;Ne=2}let Ye=q.drawRange,Qe=q.attributes.position,Le=Ye.start*Ne,je=(Ye.start+Ye.count)*Ne;_e!==null&&(Le=Math.max(Le,_e.start*Ne),je=Math.min(je,(_e.start+_e.count)*Ne)),be!==null?(Le=Math.max(Le,0),je=Math.min(je,be.count)):Qe!=null&&(Le=Math.max(Le,0),je=Math.min(je,Qe.count));let It=je-Le;if(It<0||It===1/0)return;ce.setup(G,z,me,q,be);let vt,_t=H;if(be!==null&&(vt=v.get(be),_t=K,_t.setIndex(vt)),G.isMesh)z.wireframe===!0?(pe.setLineWidth(z.wireframeLinewidth*wt()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(G.isLine){let Zt=z.linewidth;Zt===void 0&&(Zt=1),pe.setLineWidth(Zt*wt()),G.isLineSegments?_t.setMode(F.LINES):G.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else G.isPoints?_t.setMode(F.POINTS):G.isSprite&&_t.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(st.get("WEBGL_multi_draw"))_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Zt=G._multiDrawStarts,De=G._multiDrawCounts,sn=G._multiDrawCount,ht=be?v.get(be).bytesPerElement:1,Ni=Te.get(z).currentProgram.getUniforms();for(let Jt=0;Jt<sn;Jt++)Ni.setValue(F,"_gl_DrawID",Jt),_t.render(Zt[Jt]/ht,De[Jt])}else if(G.isInstancedMesh)_t.renderInstances(Le,It,G.count);else if(q.isInstancedBufferGeometry){let Zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,De=Math.min(q.instanceCount,Zt);_t.renderInstances(Le,It,De)}else _t.render(Le,It)};function $s(y,N,q,z){k!==null&&y.isNodeMaterial&&k.setObject(z,y),ut===!0&&L.setState(y,q,!1),y.transparent===!0&&y.side===Vn&&y.forceSinglePass===!1?(y.side=Nt,y.needsUpdate=!0,on(y,N,z),y.side=gn,y.needsUpdate=!0,on(y,N,z),y.side=Vn):on(y,N,z)}this.compile=function(y,N,q=null){q===null&&(q=y),k!==null&&k.renderStart(y,N,q),A=J.get(q),A.init(N),b.push(A),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),y!==q&&y.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),Rt=this.localClippingEnabled,ut=L.init(this.clippingPlanes,Rt),ut===!0&&L.setGlobalState(this.clippingPlanes,N),k!==null&&Y.render(A.state.shadowsArray,q,N);let z=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let me=_e[Pe];$s(me,q,N,G),z.add(me)}else $s(_e,q,N,G),z.add(_e)}),A=b.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(y,N,q=null){let z=this.compile(y,N,q);return new Promise(G=>{function _e(){if(z.forEach(function(Pe){let be=Te.get(Pe).currentProgram;(be===void 0||be.isReady())&&z.delete(Pe)}),z.size===0){G(y);return}setTimeout(_e,10)}st.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let as=null;function Wr(y){as&&as(y)}function ie(){ve.stop()}function fe(){ve.start()}let ve=new Fu;ve.setAnimationLoop(Wr),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(y){as=y,le.setAnimationLoop(y),y===null?ve.stop():ve.start()},le.addEventListener("sessionstart",ie),le.addEventListener("sessionend",fe),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(y,N);let q=le.enabled===!0&&le.isPresenting===!0,z=D!==null&&(oe===null||q)&&D.begin(P,oe);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,N,oe),A=J.get(y,b.length),A.init(N),A.state.textureUnits=Be.getTextureUnits(),b.push(A),dt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ot.setFromArrayCamera(N):Xe.setFromProjectionMatrix(dt,Sn,N.reversedDepth),Rt=this.localClippingEnabled,ut=L.init(this.clippingPlanes,Rt),R=he.get(y,_.length),R.init(),_.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Pe=P.xr.getDepthSensingMesh();Pe!==null&&we(Pe,N,-1/0,P.sortObjects)}we(y,N,0,P.sortObjects),R.finish(),k!==null&&k.updateLights(A.state.lightsArray),P.sortObjects===!0&&R.sort(Ge,it),Ft=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ft&&E.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),ut===!0&&L.beginShadows();let G=A.state.shadowsArray;if(Y.render(G,y,N),ut===!0&&L.endShadows(),(z&&D.hasRenderPass())===!1){let Pe=R.opaque,me=R.transmissive;if(A.setupLights(),N.isArrayCamera){let be=N.cameras;if(me.length>0)for(let Ne=0,Ye=be.length;Ne<Ye;Ne++){let Qe=be[Ne];rt(Pe,me,y,Qe)}Ft&&E.render(y);for(let Ne=0,Ye=be.length;Ne<Ye;Ne++){let Qe=be[Ne];Je(R,y,Qe,Qe.viewport)}}else me.length>0&&rt(Pe,me,y,N),Ft&&E.render(y),Je(R,y,N)}oe!==null&&W===0&&(Be.updateMultisampleRenderTarget(oe),Be.updateRenderTargetMipmap(oe)),z&&D.end(P),y.isScene===!0&&y.onAfterRender(P,y,N),ce.resetDefaultState(),Z=-1,ne=null,b.pop(),b.length>0?(A=b[b.length-1],Be.setTextureUnits(A.state.textureUnits),ut===!0&&L.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,k!==null&&k.renderEnd()};function we(y,N,q,z){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let Pe=N.isArrayCamera?ot:Xe;if(!y.frustumCulled||y.intersectsFrustum(Pe)){z&&gt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(dt);let me=re.update(y),be=y.material;be.visible&&R.push(y,me,be,q,gt.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Pe=N.isArrayCamera?ot:Xe;if(!y.frustumCulled||y.intersectsFrustum(Pe)){let me=re.update(y),be=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),gt.copy(y.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),gt.copy(me.boundingSphere.center)),gt.applyMatrix4(y.matrixWorld).applyMatrix4(dt)),Array.isArray(be)){let Ne=me.groups;for(let Ye=0,Qe=Ne.length;Ye<Qe;Ye++){let Le=Ne[Ye],je=be[Le.materialIndex];je&&je.visible&&R.push(y,me,je,q,gt.z,Le,N)}}else be.visible&&R.push(y,me,be,q,gt.z,null,N)}}}let _e=y.children;for(let Pe=0,me=_e.length;Pe<me;Pe++)we(_e[Pe],N,q,z)}function Je(y,N,q,z){let{opaque:G,transmissive:_e,transparent:Pe}=y;A.setupLightsView(q),ut===!0&&L.setGlobalState(P.clippingPlanes,q),z&&pe.viewport(se.copy(z)),G.length>0&&$t(G,N,q),_e.length>0&&$t(_e,N,q),Pe.length>0&&$t(Pe,N,q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function rt(y,N,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[z.id]===void 0){let Le=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[z.id]=new Dt(1,1,{generateMipmaps:!0,type:Le?tn:un,minFilter:Ln,samples:Math.max(4,$e.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let _e=A.state.transmissionRenderTarget[z.id],Pe=z.viewport||se;_e.setSize(Pe.z*P.transmissionResolutionScale,Pe.w*P.transmissionResolutionScale);let me=P.getRenderTarget(),be=P.getActiveCubeFace(),Ne=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(j),ge=P.getClearAlpha(),ge<1&&P.setClearColor(16777215,.5),P.clear(),Ft&&E.render(q);let Ye=P.toneMapping;P.toneMapping=wn;let Qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),A.setupLightsView(z),ut===!0&&L.setGlobalState(P.clippingPlanes,z),$t(y,q,z),Be.updateMultisampleRenderTarget(_e),Be.updateRenderTargetMipmap(_e),st.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let je=0,It=N.length;je<It;je++){let vt=N[je],{object:_t,geometry:Zt,material:De,group:sn}=vt;if(De.side===Vn&&_t.layers.test(z.layers)){let ht=De.side;De.side=Nt,De.needsUpdate=!0,Tn(_t,q,z,Zt,De,sn),De.side=ht,De.needsUpdate=!0,Le=!0}}Le===!0&&(Be.updateMultisampleRenderTarget(_e),Be.updateRenderTargetMipmap(_e))}P.setRenderTarget(me,be,Ne),P.setClearColor(j,ge),Qe!==void 0&&(z.viewport=Qe),P.toneMapping=Ye}function $t(y,N,q){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,_e=y.length;G<_e;G++){let Pe=y[G],{object:me,geometry:be,group:Ne}=Pe,Ye=Pe.material;Ye.allowOverride===!0&&z!==null&&(Ye=z),me.layers.test(q.layers)&&Tn(me,N,q,be,Ye,Ne)}}function Tn(y,N,q,z,G,_e){k!==null&&G.isNodeMaterial&&k.setObject(y,G),y.onBeforeRender(P,N,q,z,G,_e),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(P,N,q,z,y,_e),G.transparent===!0&&G.side===Vn&&G.forceSinglePass===!1?(G.side=Nt,G.needsUpdate=!0,P.renderBufferDirect(q,N,z,G,y,_e),G.side=gn,G.needsUpdate=!0,P.renderBufferDirect(q,N,z,G,y,_e),G.side=Vn):P.renderBufferDirect(q,N,z,G,y,_e),y.onAfterRender(P,N,q,z,G,_e)}function mi(y){let N=0;for(let q of y)q.texture!==null&&N++;return N}function on(y,N,q){N.isScene!==!0&&(N=xt);let z=Te.get(y),G=A.state.lights,_e=A.state.shadowsArray,Pe=G.state.version,me=te.getParameters(y,G.state,_e,N,q,A.state.lightProbeGridArray),be=te.getProgramCacheKey(me),Ne=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Ye=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=T.get(y.envMap||z.environment,Ye),z.envMapRotation=z.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",lt),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let Qe=Ne.get(be);if(Qe!==void 0){if(z.currentProgram===Qe&&z.lightsStateVersion===Pe)return Yr(y,me),Qe}else me.uniforms=te.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,q,me),y.onBeforeCompile(me,P),Qe=te.acquireProgram(me,be),Ne.set(be,Qe),z.uniforms=me.uniforms;let Le=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Le.clippingPlanes=L.uniform),Yr(y,me),z.needsLights=kd(y),z.lightsStateVersion=Pe,z.needsLights&&(Le.ambientLightColor.value=G.state.ambient,Le.lightProbe.value=G.state.probe,Le.sunLights.value=G.state.sun,Le.sunLightShadows.value=G.state.sunShadow,Le.directionalLights.value=G.state.directional,Le.directionalLightShadows.value=G.state.directionalShadow,Le.spotLights.value=G.state.spot,Le.spotLightShadows.value=G.state.spotShadow,Le.rectAreaLights.value=G.state.rectArea,Le.ltc_1.value=G.state.rectAreaLTC1,Le.ltc_2.value=G.state.rectAreaLTC2,Le.pointLights.value=G.state.point,Le.pointLightShadows.value=G.state.pointShadow,Le.hemisphereLights.value=G.state.hemi,Le.sunShadowMatrix.value=G.state.sunShadowMatrix,Le.sunShadowCascade.value=G.state.sunShadowCascade,Le.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Le.spotLightMatrix.value=G.state.spotLightMatrix,Le.spotLightMap.value=G.state.spotLightMap,Le.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=mi(A.state.lightProbeGridArray),z.currentProgram=Qe,z.uniformsList=null,Qe}function Xr(y,N,q,z,G){let _e=Te.get(y),Pe=_e.currentProgram.id+","+z+","+G,me=_e.programVariants.get(Pe);return me===void 0?(me=on(y,N,q),_e.programVariants.set(Pe,me)):(_e.currentProgram=me,_e.uniformsList=null,_e.outputColorSpace=z,_e.toneMapping=G),me}function qr(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Ns.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Yr(y,N){let q=Te.get(y);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Bd(y,N,q,z,G){N.isScene!==!0&&(N=xt),Be.resetTextureUnits();let _e=N.fog,Pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,me=oe===null?P.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:et.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=T.get(z.envMap||Pe,be),Ye=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qe=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Le=!!q.morphAttributes.position,je=!!q.morphAttributes.normal,It=!!q.morphAttributes.color,vt=wn;z.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(vt=P.toneMapping);let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Zt=_t!==void 0?_t.length:0,De=Te.get(z),sn=A.state.lights;if(ut===!0&&(Rt===!0||y!==ne)){let At=y===ne&&z.id===Z;L.setState(z,y,At)}let ht=!1,Ni=!1;z.version===De.__version?De.needsLights&&De.lightsStateVersion!==sn.state.version||G.isBatchedMesh&&De.batching===!1||!G.isBatchedMesh&&De.batching===!0||G.isBatchedMesh&&De.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&De.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&De.instancing===!1||!G.isInstancedMesh&&De.instancing===!0||G.isSkinnedMesh&&De.skinning===!1||!G.isSkinnedMesh&&De.skinning===!0||G.isInstancedMesh&&De.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&De.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&De.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&De.instancingMorph===!1&&G.morphTexture!==null||De.envMap!==Ne||z.fog===!0&&De.fog!==_e||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==L.numPlanes||De.numIntersection!==L.numIntersection)||De.vertexAlphas!==Ye||De.vertexTangents!==Qe||De.morphTargets!==Le||De.morphNormals!==je||De.morphColors!==It||De.morphTargetsCount!==Zt||De.numLightProbeGrids!==mi(A.state.lightProbeGridArray)?ht=!0:(De.outputColorSpace!==me||De.toneMapping!==vt)&&(Ni=!0):(ht=!0,De.__version=z.version);let Jt=De.currentProgram;(ht===!0||Ni===!0)&&(Jt=Ni===!0?Xr(z,N,G,me,vt):on(z,N,G),k&&z.isNodeMaterial&&k.onUpdateProgram(z,Jt,De));let $r=!1,gi=!1,Ui=!1,at=Jt.getUniforms(),Gt=De.uniforms;if(pe.useProgram(Jt.program)&&($r=!0,gi=!0,Ui=!0),z.id!==Z&&(Z=z.id,gi=!0),$r||ne!==y){pe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",y.projectionMatrix),at.setValue(F,"viewMatrix",y.matrixWorldInverse);let zt=at.map.cameraPosition;zt!==void 0&&zt.setValue(F,Ut.setFromMatrixPosition(y.matrixWorld)),$e.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&at.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),ne!==y&&(ne=y,gi=!0,Ui=!0)}if(De.needsLights&&(sn.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",sn.state.sunShadowMap,Be),sn.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",sn.state.directionalShadowMap,Be),sn.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",sn.state.spotShadowMap,Be),sn.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",sn.state.pointShadowMap,Be)),G.isSkinnedMesh){at.setOptional(F,G,"bindMatrix"),at.setOptional(F,G,"bindMatrixInverse");let At=G.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),at.setValue(F,"boneTexture",At.boneTexture,Be))}G.isBatchedMesh&&(at.setOptional(F,G,"batchingTexture"),at.setValue(F,"batchingTexture",G._matricesTexture,Be),at.setOptional(F,G,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",G._indirectTexture,Be),at.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",G._colorsTexture,Be));let En=q.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&X.update(G,q,Jt),(gi||De.receiveShadow!==G.receiveShadow)&&(De.receiveShadow=G.receiveShadow,at.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Gt.envMapIntensity.value=N.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=v_()),gi){if(at.setValue(F,"toneMappingExposure",P.toneMappingExposure),De.needsLights&&zd(Gt,Ui),_e&&z.fog===!0&&de.refreshFogUniforms(Gt,_e),de.refreshMaterialUniforms(Gt,z,ue,Se,A.state.transmissionRenderTarget[y.id]),De.needsLights&&De.numLightProbeGrids>0){let At=w,zt=0;for(let Zn of A.state.lightProbeGridArray)Zn.texture!==null&&(At.textures[zt]=Zn.texture,At.min[zt]=Zn.boundingBox.min,At.max[zt]=Zn.boundingBox.max,At.resolution[zt]=Zn.resolution,zt++);for(let Zn in At)At[Zn].length=zt;Gt.probesSH.value=At.textures,Gt.probesMin.value=At.min,Gt.probesMax.value=At.max,Gt.probesResolution.value=At.resolution}Ns.upload(F,qr(De),Gt,Be)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ns.upload(F,qr(De),Gt,Be),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&at.setValue(F,"center",G.center),at.setValue(F,"modelViewMatrix",G.modelViewMatrix),at.setValue(F,"normalMatrix",G.normalMatrix),at.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let At=z.uniformsGroups;for(let zt=0,Zn=At.length;zt<Zn;zt++){let Kc=At[zt];Ee.update(Kc,Jt),Ee.bind(Kc,Jt)}}return Jt}function zd(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function kd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(y,N,q){let z=Te.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Te.get(y.texture).__webglTexture=N,Te.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let q=Te.get(y);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,q=0){oe=y,Q=N,W=q;let z=null,G=!1,_e=!1;if(y){let me=Te.get(y);if(me.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,me.__webglFramebuffer),se.copy(y.viewport),Ce.copy(y.scissor),ke=y.scissorTest,pe.viewport(se),pe.scissor(Ce),pe.setScissorTest(ke),Z=-1;return}else if(me.__webglFramebuffer===void 0)Be.setupRenderTarget(y);else if(me.__hasExternalTextures)Be.rebindTextures(y,Te.get(y.texture).__webglTexture,Te.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ye=y.depthTexture;if(me.__boundDepthTexture!==Ye){if(Ye!==null&&Te.has(Ye)&&(y.width!==Ye.image.width||y.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(y)}}let be=y.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(_e=!0);let Ne=Te.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ne[N])?z=Ne[N][q]:z=Ne[N],G=!0):y.samples>0&&Be.useMultisampledRTT(y)===!1?z=Te.get(y).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[q]:z=Ne,se.copy(y.viewport),Ce.copy(y.scissor),ke=y.scissorTest}else se.copy(Ie).multiplyScalar(ue).floor(),Ce.copy(tt).multiplyScalar(ue).floor(),ke=Fe;if(q!==0&&(z=V),pe.bindFramebuffer(F.FRAMEBUFFER,z)&&pe.drawBuffers(y,z),pe.viewport(se),pe.scissor(Ce),pe.setScissorTest(ke),G){let me=Te.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,me.__webglTexture,q)}else if(_e){let me=N;for(let be=0;be<y.textures.length;be++){let Ne=Te.get(y.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,Ne.__webglTexture,q,me)}}else if(y!==null&&q!==0){let me=Te.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,q)}Z=-1};function Jc(y){let N=Te.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=$e.textureFormatReadable(y.format),N.__typeReadable=$e.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,q,z,G,_e,Pe,me=0){if(!(y&&y.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe],Array.isArray(be)&&(be=be[0])),be){pe.bindFramebuffer(F.FRAMEBUFFER,be);try{let Ne=y.textures[me],Ye=Ne.format,Qe=Ne.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let Le=Jc(Ne);if(Le.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-z&&q>=0&&q<=y.height-G&&F.readPixels(N,q,z,G,ee.convert(Ye),ee.convert(Qe),_e)}finally{let Ne=oe!==null?Te.get(oe).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,N,q,z,G,_e,Pe,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe],Array.isArray(be)&&(be=be[0])),be)if(N>=0&&N<=y.width-z&&q>=0&&q<=y.height-G){pe.bindFramebuffer(F.FRAMEBUFFER,be);let Ne=y.textures[me],Ye=Ne.format,Qe=Ne.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let Le=Jc(Ne);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,je),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(N,q,z,G,ee.convert(Ye),ee.convert(Qe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let It=oe!==null?Te.get(oe).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,It);let vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lu(F,vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(je),F.deleteSync(vt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,q=0){let z=Math.pow(2,-q),G=Math.floor(y.image.width*z),_e=Math.floor(y.image.height*z),Pe=N!==null?N.x:0,me=N!==null?N.y:0;Be.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Pe,me,G,_e),pe.unbindTexture()},this.copyTextureToTexture=function(y,N,q=null,z=null,G=0,_e=0){let Pe,me,be,Ne,Ye,Qe,Le,je,It,vt=y.isCompressedTexture?y.mipmaps[_e]:y.image;if(q!==null)Pe=q.max.x-q.min.x,me=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,Ye=q.min.y,Qe=q.isBox3?q.min.z:0;else{let at=Math.pow(2,-G);Pe=Math.floor(vt.width*at),me=Math.floor(vt.height*at),y.isDataArrayTexture?be=vt.depth:y.isData3DTexture?be=Math.floor(vt.depth*at):be=1,Ne=0,Ye=0,Qe=0}z!==null?(Le=z.x,je=z.y,It=z.z):(Le=0,je=0,It=0);let _t=ee.convert(N.format),Zt=ee.convert(N.type),De;N.isData3DTexture?(Be.setTexture3D(N,0),De=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Be.setTexture2DArray(N,0),De=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(N,0),De=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let sn=pe.getParameter(F.UNPACK_ROW_LENGTH),ht=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),Ni=pe.getParameter(F.UNPACK_SKIP_PIXELS),Jt=pe.getParameter(F.UNPACK_SKIP_ROWS),$r=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),pe.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe);let gi=y.isDataArrayTexture||y.isData3DTexture,Ui=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let at=Te.get(y),Gt=Te.get(N),En=Te.get(at.__renderTarget),At=Te.get(Gt.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,En.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let zt=0;zt<be;zt++)gi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(y).__webglTexture,G,Qe+zt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,_e,It+zt)),F.blitFramebuffer(Ne,Ye,Ne+Pe,Ye+me,Le,je,Le+Pe,je+me,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Te.has(y)){let at=Te.get(y),Gt=Te.get(N);pe.bindFramebuffer(F.READ_FRAMEBUFFER,I),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,$);for(let En=0;En<be;En++)gi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,G,Qe+En):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,G),Ui?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.__webglTexture,_e,It+En):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,_e),G!==0?F.blitFramebuffer(Ne,Ye,Ne+Pe,Ye+me,Le,je,Le+Pe,je+me,F.COLOR_BUFFER_BIT,F.NEAREST):Ui?F.copyTexSubImage3D(De,_e,Le,je,It+En,Ne,Ye,Pe,me):F.copyTexSubImage2D(De,_e,Le,je,Ne,Ye,Pe,me);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ui?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(De,_e,Le,je,It,Pe,me,be,_t,Zt,vt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(De,_e,Le,je,It,Pe,me,be,_t,vt.data):F.texSubImage3D(De,_e,Le,je,It,Pe,me,be,_t,Zt,vt):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,Le,je,Pe,me,_t,Zt,vt.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,Le,je,vt.width,vt.height,_t,vt.data):F.texSubImage2D(F.TEXTURE_2D,_e,Le,je,Pe,me,_t,Zt,vt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,sn),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ni),pe.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,$r),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(De),pe.unbindTexture()},this.initRenderTarget=function(y){Te.get(y).__webglFramebuffer===void 0&&Be.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Be.setTextureCube(y,0):y.isData3DTexture?Be.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Be.setTexture2DArray(y,0):Be.setTexture2D(y,0),pe.unbindTexture()},this.resetState=function(){Q=0,W=0,oe=null,pe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),n.unpackColorSpace=et._getUnpackColorSpace()}};var xn=33,jo={jade:{a:"#64927f",b:"#3b6558",la:"#d0e6d6",lb:"#98c2ab",metal:"#d8c092",tassel:"#6c9c8a",rough:.24,coat:.9,soft:.55,grain:0},moon:{a:"#5f8db6",b:"#365f88",la:"#d8ebfb",lb:"#98c6ea",metal:"#cdd7e2",tassel:"#6fa3cf",rough:.2,coat:1,soft:.6,grain:0},amber:{a:"#a96a35",b:"#74401b",la:"#fbd596",lb:"#eaa955",metal:"#d8b36f",tassel:"#c98a4b",rough:.18,coat:1,soft:.8,grain:0},olive:{a:"#8a6246",b:"#5a3a26",la:"#ecd2ad",lb:"#cfa379",metal:"#cdb083",tassel:"#a98363",rough:.5,coat:.3,soft:.12,grain:1}},Bs=.5,Yu=2.7,$u=.34,y_=3.1,Ku=3,Zu=24,Qo=(s,e,n)=>Math.min(n,Math.max(e,s)),el=(s,e,n)=>s+(e-s)*n,Qu=s=>()=>(s=s*16807%2147483647,(s-1)/2147483646);function S_(s){let n=new Float64Array(1601),i=new Float64Array(1601),r=new Float64Array(1601);for(let h=0;h<=1600;h++){let d=-Math.PI+2*Math.PI*h/1600;n[h]=Math.sin(d)*Math.pow(Math.max(0,Math.cos(d/2)),.7),i[h]=1.02*Math.cos(d),r[h]=h?r[h-1]+Math.hypot(n[h]-n[h-1],i[h]-i[h-1]):0}let a=s/r[1600],o=0;for(let h=0;h<12;h++){let d=1;for(;Math.abs(n[d])*a<Bs*1.12;)d++;o=r[d]*a,a=(s+2*o)/r[1600]}for(let h=0;h<=1600;h++)n[h]*=a,i[h]*=a,r[h]*=a;let l=r[1600],c=0;for(let h of n)c=Math.max(c,h);return{total:l,end:o,halfWidth:c,top:i[1600/2],bottom:i[0],sample(h,d){h=Qo(h,0,l);let p=0,u=1600;for(;u-p>1;){let C=p+u>>1;r[C]<=h?p=C:u=C}let f=(h-r[p])/(r[u]-r[p]||1);d.x=el(n[p],n[u],f),d.y=el(i[p],i[u],f);let x=Math.max(0,p-1),S=Math.min(1600,u+1),g=n[S]-n[x],m=i[S]-i[x],M=Math.hypot(g,m)||1;return d.tx=g/M,d.ty=m/M,d}}}var M_=`
  uniform vec3 uA, uB, uLA, uLB, uLight;
  uniform float uSoft, uGrain;
  varying float vLit, vFlash, vSeed;
  varying vec3 vObj;
  float th(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float tn(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(th(i), th(i + vec3(1,0,0)), f.x), mix(th(i + vec3(0,1,0)), th(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(th(i + vec3(0,0,1)), th(i + vec3(1,0,1)), f.x), mix(th(i + vec3(0,1,1)), th(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float tf(vec3 p) { return tn(p) * .55 + tn(p * 2.1 + 7.) * .3 + tn(p * 4.3 + 19.) * .15; }
`;function Ju(s){let e=new yr({color:16777215,clearcoatRoughness:.12});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,s),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aState;
varying float vLit, vFlash, vSeed;
varying vec3 vObj;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vLit = aState.x; vFlash = aState.y; vSeed = aState.z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+M_).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 q = vObj + vSeed * 31.;
        float cloud = smoothstep(.3, .7, tf(q * 2.3));
        float vein = smoothstep(.05, .0, abs(tf(q * 1.7 + 50.) - .5)) * .35;
        float rings = .5 + .5 * sin((length(q.xz * vec2(1., .55)) + tf(q * vec3(1.6, .5, 1.6)) * .5) * 26.);
        float tone = mix(clamp(cloud + vein, 0., 1.), rings * .7 + cloud * .3, uGrain);
        diffuseColor.rgb = mix(mix(uB, uA, tone), mix(uLB, uLA, tone * .85), vLit);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 toEye = normalize(vViewPosition);
        float through = pow(clamp(dot(normal, -uLight) * .5 + .5, 0., 1.), 2.2);
        float edge = pow(1. - clamp(dot(normal, toEye), 0., 1.), 2.4);
        totalEmissiveRadiance += diffuseColor.rgb * (through * .75 + edge * .35) * uSoft * (1. - .62 * vLit);
        totalEmissiveRadiance += uLA * vLit * .02 + uLA * vFlash * (.22 + .5 * edge);`)},e}function b_(s){let e=new Mn;e.add(new ct(new Ti(20,24,16),new Vi({color:new Oe(.2,.23,.27),side:Nt})));let n=(a,o,l,c,h,d,p,u)=>{let f=new ct(new Xt(c,h),new Vi({color:new Oe(d,p,u)}));f.position.set(a,o,l),f.lookAt(0,0,0),e.add(f)};n(-7,9,8,7,5,9,8.8,8.4),n(11,2,5,2,9,3,3.3,3.8),n(0,-11,6,12,4,1.1,.95,.8),n(-10,-2,-3,3,8,1.6,1.9,2.2);let i=new Us(s),r=i.fromScene(e,.03).texture;return i.dispose(),e.traverse(a=>{a.isMesh&&(a.geometry.dispose(),a.material.dispose())}),r}function w_(s){let a=Ku/7,o=Qu(77),l=[],c=[];for(let R=0;R<8;R++)l.push(new U(0,-R*a,0)),c.push(new U(0,-R*a,0));let h=1430*3,d=new Float32Array(h*3),p=new Float32Array(h*3),u=new Float32Array(h*3),f=[],x=[],S=0;for(let R=0;R<130;R++){let A=o()*Math.PI*2,_=Math.sqrt(o());f.push({x:Math.cos(A)*_,z:Math.sin(A)*_,len:.93+o()*.07,wave:o()*6.3});let b=(.72+.28*_)*(.9+o()*.2);for(let D=0;D<11;D++)for(let P=0;P<3;P++,S++){let O=A+P/3*Math.PI*2,k=new U(Math.cos(A)*_*1.3+Math.cos(O)*.7,.12,Math.sin(A)*_*1.3+Math.sin(O)*.7).normalize();if(p.set([k.x,k.y,k.z],S*3),u.set([b,b,b],S*3),D<10){let V=S,I=S-P+(P+1)%3;x.push(V,I,V+3,I,I+3,V+3)}}}let g=new hn;g.setAttribute("position",new jt(d,3).setUsage(Li)),g.setAttribute("normal",new jt(p,3)),g.setAttribute("color",new jt(u,3)),g.setIndex(x);let m=new ct(g,s);m.frustumCulled=!1,m.castShadow=!0;let M=new U,C=new U,w=R=>{let A=R*7,_=Math.min(6,Math.floor(A)),b=A-_,D=l[Math.max(0,_-1)],P=l[_],O=l[_+1],k=l[Math.min(7,_+2)];for(let V of["x","y","z"])C[V]=.5*(2*P[V]+(O[V]-D[V])*b+(2*D[V]-5*P[V]+4*O[V]-k[V])*b*b+(3*P[V]-D[V]-3*O[V]+k[V])*b*b*b);return C};return{mesh:m,step(R,A,_){for(let b=1;b<8;b++){let D=l[b],P=c[b];M.subVectors(D,P).multiplyScalar(.982),P.copy(D),D.add(M),D.y-=34*R*R}for(let b=0;b<8;b++){l[0].copy(A),l[1].lerp(M.copy(A).addScaledVector(_,a),.35);for(let D=1;D<8;D++){let P=l[D-1],O=l[D];M.subVectors(O,P);let k=M.length()||1,V=(k-a)/k;D===1?O.addScaledVector(M,-V):(P.addScaledVector(M,V/2),O.addScaledVector(M,-V/2))}}l[0].copy(A)},rest(R){for(let A=0;A<8;A++)l[A].set(R.x,R.y-A*a,R.z),c[A].copy(l[A])},draw(){let R=[],A=[],_=[];for(let D=0;D<11;D++){let P=w(D/10);R.push(P.x),A.push(P.y),_.push(P.z)}let b=0;for(let D of f)for(let P=0;P<11;P++){let O=P/10,k=.13+.25*(1-Math.pow(1-Math.min(1,O*1.9),2))+.07*O,V=Math.sin(O*7+D.wave)*.02*O,I=.034*(1-.45*O),$=R[P]+D.x*k+V,Q=_[P]+D.z*k-V,W=el(A[0],A[P],D.len);for(let oe=0;oe<3;oe++,b+=3){let Z=oe/3*Math.PI*2;d[b]=$+Math.cos(Z)*I,d[b+1]=W,d[b+2]=Q+Math.sin(Z)*I}}g.attributes.position.needsUpdate=!0}}}function ju(s,{onLand:e=()=>{},onLayout:n=()=>{}}={}){let i=matchMedia("(prefers-reduced-motion: reduce)"),r=new Fs({antialias:!0,alpha:!0,powerPreference:"low-power"});r.toneMapping=Tr,r.shadowMap.enabled=!0,r.shadowMap.type=Xi,r.setClearColor(0,0),s.append(r.domElement);let a=new Mn;a.environment=b_(r);let o=new Wt(Zu,1,1,200),l=[],c=0;for(let L=0;L<xn;L++)l.push({bead:L,need:L+1,base:c+Bs}),c+=2*Bs+.012,(L===10||L===21)&&(l.push({bead:-1,need:L+1,base:c+$u/2}),c+=$u);let h=S_(c+Yu),d=Qu(41);for(let L of l)Object.assign(L,{base:L.base+h.end,p:0,queue:[],lit:0,flash:0,u:0,v:0,bounce:9,seed:d(),spin:d()*6.3});let p=new wr(16777215,.5),u=new Rs(16774374,2.3);u.position.set(-7,10,15),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.radius=7,u.shadow.bias=-4e-4,u.shadow.normalBias=.03,Object.assign(u.shadow.camera,{left:-11,right:11,top:11,bottom:-14,near:2,far:46});let f=new Rs(12573951,1.1);f.position.set(8,4,-7),a.add(p,u,f);let x=new vr({opacity:.3}),S=new ct(new Xt(120,120),x);S.position.z=-1.7,S.receiveShadow=!0,a.add(S);let g={uA:{value:new Oe},uB:{value:new Oe},uLA:{value:new Oe},uLB:{value:new Oe},uLight:{value:new U},uSoft:{value:.5},uGrain:{value:0}},m=Ju(g),M=Ju(g),C=new Ei({metalness:1,roughness:.3}),w=new Ei({roughness:.75}),R=new Ei({roughness:.5,vertexColors:!0,side:2}),A=new ln;A.position.y=h.top;let _=new ln;_.position.y=-h.top,A.add(_),a.add(A);let b=new Ti(Bs,44,30);b.scale(1,.985,1);let D=new ri(new Float32Array(xn*3),3).setUsage(Li);b.setAttribute("aState",D);let P=new kn(b,m,xn);P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1;let O=(L,Y=40)=>new Hi((L[0][1]>L[L.length-1][1]?[...L].reverse():L).map(([E,X])=>new Re(E,X)),Y),k=O([[.06,-.17],[.3,-.16],[.44,-.09],[.5,-.03],[.5,.03],[.44,.09],[.3,.16],[.06,.17]]),V=new kn(k,C,l.length-xn);V.castShadow=V.receiveShadow=!0,V.frustumCulled=!1,_.add(P,V);let I={},$=[];for(let L=0;L<=200;L++)h.sample(h.total*L/200,I),$.push(new U(I.x,I.y,0));let Q=new ct(new xr(new Gi($),400,.055,8),w);Q.castShadow=!0,_.add(Q);let W=new ln;W.position.y=h.bottom+.12;let oe=(L,Y)=>new Gi(L.map(([E,X])=>new U(E,X,0))).getPoints(Y).map(E=>[Math.max(.001,E.x),E.y]),Z=new ct(O([[.001,.02],[.14,.02],[.2,-.04],[.2,-.1],[.27,-.16],[.34,-.27],[.36,-.36],[.31,-.42],[.001,-.42]]),C),ne=O(oe([[.27,-.4],[.4,-.62],[.455,-.95],[.42,-1.35],[.32,-1.75],[.235,-2.05],[.21,-2.2]],40),48),se=new jt(new Float32Array(ne.attributes.position.count*3),3).setUsage(Li);ne.setAttribute("aState",se);let Ce=new ct(ne,M),ke=new ct(O([[.001,-2.16],[.24,-2.16],[.31,-2.23],[.31,-2.29],[.2,-2.36],[.13,-2.42],[.13,-2.46],...oe([[.13,-2.46],[.23,-2.55],[.26,-2.66],[.22,-2.78],[.13,-2.86]],14),[.17,-2.9],[.24,-2.98],[.27,-3.12],[.27,-3.3],[.24,-3.34],[.001,-3.3]]),C),j=new ct(new _r(.27,.035,10,40),C);j.rotation.x=Math.PI/2,j.position.y=-3.2;for(let L of[Z,Ce,ke,j])L.castShadow=L.receiveShadow=!0,W.add(L);_.add(W);let ge=w_(R);a.add(ge.mesh);let Me=0,Se=0,ue=0,Ge=0,it=0,Ie=[],tt=(L,Y)=>Ie.push({t:Se+L,fn:Y}),Fe={x:0,y:0,z:0,vx:0,vy:0,vz:0,tx:0,ty:0},Xe=1;function ot(L,{instant:Y=!1}={}){L=Qo(L,0,xn);let E=L>Me,X=l.filter(K=>K.need<=L!=K.need<=Me),H=Math.abs(L-Me)===1;if(Me=L,re(),Y){for(let K of l)K.queue.length=0,K.p=K.lit=K.need<=L?1:0,K.flash=0,K.bounce=9;return}for(let K of l)K.need>L&&K.queue.length&&K.queue[0].to===0&&E&&(K.queue=[{to:0,wait:0,dur:.09,t:0,quiet:!0}]);E||X.reverse(),X.forEach((K,ee)=>{let ce=H?0:ee*.013;if(E){let Ee=K.queue.length>0||K.p>.02;K.queue=Ee?[{to:0,wait:0,dur:.09,t:0,quiet:!0}]:[],K.queue.push({to:1,wait:ce,dur:i.matches?.1:H?.17:.24,t:0,flick:H})}else K.queue=[{to:0,wait:ce,dur:i.matches?.12:H?.2:.34,t:0,flick:H,quiet:!H&&ee%3>0}]})}function ut(L,Y,E){let X="v"+L,H=Math.hypot(Fe[L]-(Fe["t"+L]||0),Fe[X]/5.3);Fe[X]+=Y*Math.max(0,1-H/E)}function Rt(L,Y){!Y.quiet&&L.bead>=0&&e({soft:!Y.flick,back:Y.to===0}),Y.to===1&&(L.flash=Y.flick?1:.4,L.bounce=0),!(!Y.flick||i.matches)&&(h.sample(L.base,I),L.v=Qo(L.v+(Y.to===1?2.6:1.2),-3,3),ut("z",(Y.to===1?.16:-.1)*(I.y>0?1:.7),.07),ut("y",(I.x>0?.3:-.3)*(Y.to===1?1:.5),.16),ut("x",.12,.05))}function dt(){re(),l.forEach((L,Y)=>tt(.16+Y*.017,()=>{L.flash=1.15,i.matches||(L.v+=.9)})),tt(.16+l.length*.017,()=>{it=1.3})}let Ut=new nt,gt=new en,xt=new en,Ft=new U,wt=new U(1,1,1),F=new U(0,0,1),Pt=new U(0,1,0),st=new U,$e=new U;function pe(L){Se+=L;for(let K=Ie.length-1;K>=0;K--)Ie[K].t<=Se&&Ie.splice(K,1)[0].fn();for(let K of l){let ee=K.queue[0];if(ee)if(ee.wait>0)ee.wait-=L;else{ee.from===void 0&&(ee.from=K.p),ee.t=Math.min(1,ee.t+L/ee.dur);let Ee=ee.to===1&&ee.flick?Math.pow(ee.t,1.55):ee.t*ee.t*(3-2*ee.t);K.p=el(ee.from,ee.to,Ee),ee.t>=1&&(K.queue.shift(),Rt(K,ee))}K.bounce+=L;let ce=K.p>.9?1:K.p*.35;K.lit+=(ce-K.lit)*(1-Math.exp(-L*(ce>K.lit?16:7))),K.flash*=Math.exp(-L*3.4)}it*=Math.exp(-L*1.7),Ge=.25+.5*(Me/xn);let Y=L/3;for(let K=0;K<3;K++){for(let ee=0;ee<l.length;ee++){let ce=l[ee],Ee=ee?l[ee-1].u:0,Ve=ee<l.length-1?l[ee+1].u:0;ce.v+=(820*(Ee+Ve-2*ce.u)-150*ce.u-5.5*ce.v)*Y}for(let ee of l)ee.u+=ee.v*Y}let E=i.matches?0:Xe,X=Math.sin(Se*.8)*.011*E,H=Math.sin(Se*.53+1)*.055*E;Fe.vx+=(-46*(Fe.x-Fe.tx)-5.5*Fe.vx)*L,Fe.x+=Fe.vx*L,Fe.vy+=(-30*(Fe.y-Fe.ty-H)-4.2*Fe.vy)*L,Fe.y+=Fe.vy*L,Fe.vz+=(-26*(Fe.z-X)-2.4*Fe.vz)*L,Fe.z+=Fe.vz*L,A.rotation.set(Fe.x,Fe.y,Fe.z),A.updateMatrixWorld(!0),st.set(0,-3.28,0),W.localToWorld(st),$e.set(0,-1,0).transformDirection(W.matrixWorld),ge.step(L,st,$e)}function St(){let L=0,Y=.5+.5*Math.sin(Se*2.1);for(let E of l){let X=E.bounce<.2?Math.abs(Math.sin(E.bounce*31))*.05*(1-E.bounce/.2):0;if(h.sample(E.base+Yu*(1-E.p+X*E.p),I),Ft.set(I.x-I.ty*E.u,I.y+I.tx*E.u,E.u*.6),gt.setFromAxisAngle(F,Math.atan2(I.ty,I.tx)-Math.PI/2),gt.multiply(xt.setFromAxisAngle(Pt,E.spin+E.p*1.7)),Ut.compose(Ft,gt,wt),E.bead>=0){P.setMatrixAt(E.bead,Ut);let H=E.need===Me+1&&!E.queue.length?.1+.12*Y:0;D.setXYZ(E.bead,Math.max(E.lit,H),E.flash,E.seed)}else V.setMatrixAt(L++,Ut)}P.instanceMatrix.needsUpdate=V.instanceMatrix.needsUpdate=D.needsUpdate=!0;for(let E=0;E<se.count;E++)se.setXYZ(E,Ge,it,.37);se.needsUpdate=!0,ge.draw(),r.render(a,o)}let Te=0,Be=0,T=!1,v=40;function B(L){if(Te=0,T)return;let Y=Math.min(.05,Be?(L-Be)/1e3:1/60);Be=L;let E=Math.max(1,Math.round(Y*120));for(let H=0;H<E;H++)pe(Y/E);let X=(L-ue)/1e3;Xe=Qo((v-X)/5,0,1),St(),X<v+3&&(Te=requestAnimationFrame(B))}function re(){ue=performance.now(),!Te&&!T&&(Be=0,Te=requestAnimationFrame(B))}function te(){let L=s.clientWidth,Y=s.clientHeight;if(!L||!Y)return;let E=getComputedStyle(s),X=parseFloat(E.getPropertyValue("--pad-top"))||0,H=parseFloat(E.getPropertyValue("--pad-bottom"))||0,K=2*(h.halfWidth+Bs)+.9,ee=h.top+Bs+.2,ce=h.bottom-y_-Ku-.35,Ee=ee-ce,Ve=Math.min((L-24)/K,(Y-X-H)/Ee,46),le=(ee+ce)/2+(X+(Y-X-H)/2-Y/2)/Ve;o.aspect=L/Y,o.position.set(0,le,Y/Ve/(2*Math.tan(Zu*Math.PI/360))),o.far=o.position.z+40,o.updateProjectionMatrix(),o.updateMatrixWorld(!0),g.uLight.value.copy(u.position).normalize().transformDirection(o.matrixWorldInverse),r.setPixelRatio(Math.min(2,Math.max(1,Math.sqrt(5e6/(L*Y))))),r.setSize(L,Y),n({unit:Ve,y:Y/2-(h.top*.13-le)*Ve}),re()}let de=new ResizeObserver(te);de.observe(s);function he(L){let Y=jo[L]||jo.jade;g.uA.value.set(Y.a),g.uB.value.set(Y.b),g.uLA.value.set(Y.la),g.uLB.value.set(Y.lb),g.uSoft.value=Y.soft,g.uGrain.value=Y.grain;for(let E of[m,M])E.roughness=Y.rough,E.clearcoat=Y.coat;C.color.set(Y.metal),R.color.set(Y.tassel),w.color.set(Y.metal),re()}function J(L){x.opacity=L?.26:.13,p.intensity=L?.35:.9,f.intensity=L?1.1:.3,a.environmentIntensity=L?.75:1,re()}return A.updateMatrixWorld(!0),st.set(0,-3.28,0),W.localToWorld(st),ge.rest(st),he("jade"),J(!0),te(),{setCount:ot,celebrate:dt,setBeads:he,setDark:J,resize:te,wake:re,look(L,Y){i.matches||(Fe.ty=L*.3,Fe.tx=Y*.13),re()},pause(){T=!0,cancelAnimationFrame(Te),Te=0},resume(){T=!1,re()},destroy(){T=!0,cancelAnimationFrame(Te),de.disconnect(),r.dispose(),r.domElement.remove()}}}var ed=Qc("SUQzBAAAAAABA1RQRTEAAAAOAAADQXJhYmljQXVkaW9zAFRJVDIAAAAQAAADQXN0YWdoZmlydWxsYWgAVENPUAAAACUAAANDQyBCWS1TQSAzLjAsIGNvbW1vbnMud2lraW1lZGlhLm9yZwBUU1NFAAAADgAAA0xhdmY2My4xLjEwMgAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAA6AAA8NAAIDQ0RERUaGh4eIiInKysvLzQ4ODw8QUFFSUlOTlJSVltbX19jaGhsbHBwdXl5fX2ChoaKio+Pk5eXnJygoKSpqa2tsba2urq+vsPHx8vL0NDU2Njd3eHl5erq7u7y9/f7+/8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAJyAAAAAAAAPDQQe+P3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAAC5Re7iSEdEG9PmManlABghokEaIMCMmEiOETYoOtOacYRqZPVE3twuje35GJCHCJqbd6D40D0hE1AZA0kBkM4OAZB//wsZP7HqT8akVNb/5qAwiaA4qBJAzYooXIBYzKEwiByhMMBYHA2c9IPJAQAHIcKXFcFwIQoFYrHacOiIcjQacbIDh8A3Ew+A4BmcgcFFSdHIp5FdWIQhCEt1OeT6n2IxznkIQ53V1dpCEqdCf////////+ffbRv+jf91bIhPzn05CUISc53+ShGIrpU7kISehA4KHfE/QekFgrPp8nqrXs+o0EYjP8Y6NJkSgyaoWlgGNLqN/HRRYCNITF//tixBIAEb09Ybj3gBHrNG0nsNAGonSTlxZk+1yqxsQxOpdx3umTgYnSjvHpA949+pCCGQMeMpCHHwhkePXVZ9xFYyb/q5yxpPPS+9fy7vR/Z5XEtnsaX////z/4p6Zj5pTFPiPA//////vuJndPf61ArSBvFHjm//9M+EQf1opM3pVDUCg8VSVQzVwt11yhcAKbNGhzczIZTKzxuutSqSh7JFozhKmg5h5GdTulrSUxdd0F1Oizv6LIGRTTXQsj//szvdSkUkk/skk9FbNWi2tmUizvczXrLqjJJa2NmWtjUxYyOoso+ZXdIySOonnv9/daDf1f7L6U/QAEcBD2ybqisKoDKP/7YMQGAg6JAVtMsE/BvqcqqaYJeAKzSYNDw2k3EQwyVHFPazGs40ViyOw6JSYW4ugdgx93Mz7wV34Nh5PRURB4gS2cOS0SWnKd0yzIwEtJuWfgv2zM9KKSeHQl1dW/Tdf0IqoilgxQMuIA8IEzg1zgAH1NrAhhvXap30N6oEJAUZSrhaKxYzrxuhmAIyENmALhGSGtclwnj6XHzFALzDDh0tj+t0TVmawQKbu0/a5PWpc9GBcquP2JjlQzbIWOvt/5DGCMQqVf///szr2oRAMrGOrlJq/VURgt3cOjNlU/FXiIsH2dLI8w139bFAAKKLAKhRnhF0a8MNR8GxMTVEYEug5z6f/7YMQMAA4lGVNMME3KBa/rpPSOOCl3JkSDRalAUlJD7hWdrzruTvr3s/nme9hqm0eKxH9dfWnnehgYcpFdlTuIYAY9z+dCHMS61S9UPyN6vb6OybyAhSBRjM92DH/czJQiLbdv/M6Lf/1AGmLSgBQLAVC8oCdFezNiZhuT5813gP9xrag1eq57rH/KvyhL/3/79yhGb/8XbmgVa5dAYZaMLChcu5cRmtUhO4Oeuxs1FG9Ujs/kdxYt03BAbn/C3/OJCcIlA3NAAOcLSDHXDuwAIR38oVN650OPEhgzmTIMTizdOwXAQnBGfyYzf/1h+m2rf3dIQo03xlsQvT7R+DE2FkilbP/7YMQKgA+1iW2klM2Bxqot9PYMsmsivSd37adq97BB3dXKZ7A0mRL6YKDYBYU4XQIhnc49Eljxm2IPqu2Kj5Ze7qbs/967N2h+QLYxB1WshaFs+W0vhCeELyj08WlhSrbl3Uv25VPYW2NoYiVnUWbHvsqNNNB95oXDzP//TXZddbZEAQAFcHlbFeK8RZUGwZC8FRJMXx/JCc4dRxGx9EtmGDT4RETJHrbzubhFq34zDgSiBBCqGJYRGIKehZhTdPox2l5TSCJv5f//6QgVDhwxVA45HSQ8issQiXs2NLv3O4OfYbJiVLhVU2pQ9n/7qjZmaIdmbVEEADBvCFhIyaEjRhJWI//7YsQKgA5pL3HnmE+R6y8t/YSN2lSQE4Xj/Lek1Wq6JmCQiieImRRlMtySL+d/2v++1OvPx3mrvzAcpWR1xRN6OIHMeTVKVVpZHKIVtn/0phjTKDBAMSxnYpd1KawS9Bw1hguVDZYaHhgfSsVnbpbR//rdnVoh2ZdEQAAGYiIqioXULMYxQsecqXrujqViYrKHRjTkjKhMGEKBpSW5kWstty8ytlLmYcxPx5V8iEusJNjkHYj+Q0Kpr+af850hT1pf//+EldA2ICDsBDbkvk8fOyJJa1xlI6h8sIu0kKA3L57DiFnN6HvnKrvR1evXf/7W6okAAtQuEMOEdLabp+H6I8U66Mj/+2DEDAAN/X9vp4xRmeolbXWBlnJRHC0oyG2wYjIFA9zDEZgaC7V3wpGQFz3u7d6f0QfQohB4oVGGMU61DsMVrfbvspQd1VP/rdzLIolbPKoJWZDbOINXfr8zspFoGU7r1dYUrDRiSdzP3TMvr9rrZbEQAANIDpaMDSXT7kTGVUHvlV3DGGpixZ1NV56azz2ElC3OOlpJI0f4qkBHIXJY8tD2AnkVbDyapcy7HIwWX17TQVhVCtT737lFBguJFHsy5ElaYUHEU4xqSh1gwcCaRMsA1EAABoqKhgsKPI2fUY7U+0inu1UVZmdnaFVrWSSCbjdbRMEsiFaYyGs6yinKqMO5DFL/+2DEDoANDX9x55hPEZokLbzzDdLKjR6ZeMDJFnVXfPXiph2jSgcKxk+xnZoQwQs9wVlVLXOYrNkMX8x2MzvXX/+d2pKzOuq9dytIZ7Tym3RySOzpkqpNlPlSNcs7enMQzu8s6q2rBJICcEiJ8NIiizOccD0iFskjapn6YZcSBExg+bmrQ6KbYI5UYrj+1YNI6/5+e2wlYWkN/YkgaGfjWEu36rTjp9Pn//333qCgoQq+zO0N4NJA3Zq8g1E+1Y+HjHYn0f/Qd2dpZ2d/WiSCYZrHoOKywkzSXCZBlITqQbDa4OoCU2NQE46yVcR0XtVieWtu5d7BnrpVDoCkDmnO95V93ZH/+2DEHwAM3NNx56RLUaYurfz0iZvMrsuUfXKzMCMC5id9TFLPiY2zgYkSAQ48XVVk4heWHy6A6URNhpmWJQzs7u7K3sSJAKgENhE/JwXNtRqLPBpN9EnodYVQBtEUOvFNVcV8ZuGI0CqzJVKlYWYYpe2WGZiFM5nJMiXsDvO1ujs31QoxFRzP//teyomStLKi1lu9P//aAbkuGNIxwhhqRT/mEeTqq5VnVXeGVktaJAAZiyYwfzQhUq2Pg/FGtlOZZ6KSA+QBEphBLHLSYsqvIhGIH8vSlw5sss5nRPVhBRJGmt0Yzuy9srVZHoZ/N/2s9rhrudEcj7ttMrfzdf1XXqdsM7f/+2LELoAMrW9l54xP0aEt63TBipvkg5bZ5D///TtvvrbZWiSARpAt4EwqEUAoIFYYoATDwjYeJ5PXtFrku+1ei/z+z1NX1Mwh/5EC2uTRqfWBhuxBMwVdStY6usr2drlZprNdvv/pU2RUMYzJa2ZFZ6f/y5aVVVLd1VjHAijFmUBxWT7P2ttt/tppCSQSTBJoSXsf0YuCEA+0NP6KOEYKGnBOCESw7LxOfY+rtHpjuYpp5ISm+8gNIHCf/z4CVSp5UEHFp7doaCEThQcMIwgITYnGr76msJh8DXSaxQjqP+oiKE1qF2LHmxljx93t/ttsiKcyUlYP3rkto3Hs9PujcaigbMWT//tgxEAATMStWaewbJGWqmw0wYo6QDsEmHbOIjKfULycjEGDAwAXM4amXiwb5GSmYNlzeqaRTvwrnlsc9pHcll939LKp1UxHIx7NneTMTZkIV29r4ISMGMLkC72k0jP2Imh4eYdmbWIkglsZEJFLTB0ktQo9Jj3PgcaEHuTgkLB32EhSewasWP1dFmjSmkqZiOSY7CJAybKHncjOzVdXWdOr0nS7ozfVbMyusj/37O5QkUJKEtBhSHT1q3nosKw8RDBtg8i0wEGdvM6/bW22xEEABct5fBDFSLMnTiR65NB6/jLuO2wN3nVc1pfxM26c8Hs++f2b3l3GZ2V3Z6k/du2doz5d//tgxFIADTUBZeewTNGlIax08wo6Ffx3bpvg8gU+3zM/P3oR9e3755XkFxyhmQYmCbmxA9KEX6jInPDo08pKk19WQ9Oa+eS2yIAAAUEUMoiC6Y5tS544t/30Z27TIjE5u+ZhiNwF5Oz0EDHtc1HKO9MTp3Xds0dJwOsVbGBzryvkczqhLSYpDs7OxP1RyvRmdv+tCIEIPQ5ZbnClbsWQTl8c4PwzoAyJpYQ57FZZ6eImHfUgEAqaMM8SAWihAX/NVkTLAHXg0MwF18RyOcgfKg42kqOwU08rQ8G8MltS52douRL0CMEOZkrlqxTOFtsqk5Q8tqGeSWGolYpnoPQWPHDyg8O5//tgxGCADRkVaawkS9GoF6z9lgzwISsPGP8NElFSpUyww6t2MDxZAAPsktACVUQdTi+ZQQx0mwHIjy3DaCOG6d5cw4wshGj8MhoLRRTQy7qXVKffXcrJagjyfZMbOLXJjGkcgkHmCofHPOOEQOgsJWKDqIiw1R+oXJJThOisyoGhTWTrcwi8UDCboSLMlesNYASkHagUflSIitYXWoCmQh6YjBIRIxfku++RikkUDkq4NsikEPRrEbJk0CLIagY+VmSXiaODYICkMMuDRmRMtCQFIjBYkBSwnATRUYkz//lEEyYn3hXlWFseRATG41xJaQqZGIWqAASI2jQlvc/qOJNlhLjt//tgxG8ADSSDW4e8wcGUDSxxh6VY3QNGLjXGWH8TFNqtkR0ham2ttr20HLfKalF2OVNG7ckUKByzJhf4fsfiNfPHDVa/wtVarExxJY0tY1J0RhqRUnT2rIj61hn/lQEJHjjZwIGYDG0AQNnQsi0qGgAAADUAJp3LCSA7wh8KOCdsNFO3Bf6Xr4ySll5UJi78mGnoFHP7mJeMWYfr33JxZrBWQ0Km/33VjVGiMf7QlzLxMGnigaF1icggBF0KeAgtOuxbtPPET+paOu5wBL3vMOCDsXlRcUDIxlUAAgB1IJ2aS8exFnaeRIXMnKbo5pJ0qUsbDThQw6PlKhr5hMkzCJBW38qg//tixH+ADUC7Y6w9CMGkk+u1LKCgYSMiptqjqwCHQys5i2N4I5yEXvYECChfdIhyHYz2s3/6rMZM3X+yU78lkWmpS2VXMjlo9U5FUo5zQg6kkPQAAAIyiHZtdNFiIiuQYboSCKbF9rzlMSaVEhYt2WWRaRngkyUlLd3fTj7pHP/8ZGk2SK3v/3+NtAqvv867a708zaKmRupjBQpn9Npbd/+tZlVXRObS3XabSrpZCEMxzr/VqHZryKpnZz7qDEKqAWACnEm/hhcYPW5hawUIBj5opQOFpMKRBe5VASsHMCZRJRl6sDkAxHE0YU0ZW2W1a5llQuPtyYqMwPJQ+FQ/LnW7W6fCFP/7YMSOAA0ZiWenlFLZsbFqdZMJ+AXMyzVqht4Q0wCxyO6inOAjvVkmdVIpTNr+nopdvzWvs29km95ltv/9GLd5Tsrgx6dBwmAAjqDgU06xPoYmB4ihyJ4hFVvaBNKaPmFjWkI4rEsU8dvWwgz1ePam4kmF9G6j2ONBwoBg480yM+Qgggd77n3ar7JX7og6CBC6CBbEbV7q/5/QjSMp0J///3k7TkU/6EbYOc6umrkhBPE6A+o5//8P6lvqCVbau0TltjvtlU+vpWBBiEBlYecYuAaSIAIDk+g2WQkqjArROk7tuSegE6X/2GLplcOjwSIUTC37+5N4Dknj0FeUu6ICUR0iCf/7YMSbAg8Ji0DtsE9B0C+o6ZMKIOMr4+2y3oYKVXrnD+4RqggUIzqRW6LjAkkckKLsE9cvecrrFzBGvgWFuxqPawHxpCweBWAGfEw6OKtzM9MzO78GP4ufd+zJVkQTl5C1e05rFm6rmzl04UQn+nigR1Q6NESUiIlk8uPdJk0zWZpZCAACAVRACcRU2IuQ8MwWxognOQgM0iaKBXlcSAWBM3QlRqedbDtEeJPfvTtbteXud+95qsYLAJiWKVSddXNzZzY1zSG/XpmFna1/tcj7MUVFbLoaqEIPFWYqfum9kUJEFFMY40aUv//9VVBApEKd2uzsyONVkVLs1EIMUaQYPCLF2P/7YMScgBb5o22sJYnyFLDp9ZYV8Hv//9cAAGUDtJ/jHBBsmZqSqM5zuFGuIrxXnDa4HpWCYOrxfU+5t7/d5HOHvdrQ6fF4mra8WnXJnDlXR/MjtszrOT3OQVAgGA5pjrbeiaGaqEcjERTORHsQ1iI6jEdb+vXdQFEBdhcTFhpXv//qxz5SChBQQZJ13RyI5Xo5SGcqCTXFUB0JtoL////tB8KiAImAmRBTADkQ4+dI3ahVYHU3LIgUqeTR3Ls8zpbnNj3D8KfGp83mnx3lc69ptwazCvQDSsq4VZaUdlIY6kDLjEYGyGO1v3mMUjDCCKs3ZCXc6O7f+1ZlDMgY+s3/3woc9f/7YsR2AhEphUstPK9B7zDpqaeJeEVEQSzfmv7sqPZiudiBDqKCNw4BWf///xcAAlBVkARMlygwbCIAZXZabAbSUMoabZ3YhF4afhoerSOKE4ubEVaKjvqGnuep03EgzEp17pj+jC2Cg3sIHEDkqFN0+pao6yPbLcx0R0Khv6cjwZVGMrne3/7aqZCzm0KW1a/p/Ujm3khBbXRvONgAIANyA6FfULzI2iJywQc5kaFro43IKo8mctKj9dRoVZEvPhMRcb9OIotU86uQ4QGLd5mWoWoNmUiPRnLKErrq1SKoJwxRCGWmzlfoqN+vuctgNAqKn/3VrKYGqAgE44SDZcIofqIDqhv/+2DEbAAN1YdRrKxNicwn6XGDCeh2p9YxP7ej/s9KJNlhvsANdCS7JihpelQPWUhjqZFvjuYDfM9lR0AgaJHgRn1Mu4b/tU/9+0OgaT27bu97usQRPDFmIrTEcpeJxmf/Pcg0jzjx1lQjDxw0Y1tlchM9fqQPnciq7HX/kzkKhxMBCi4mDChGECRoHIqSd2NI7Ixxd7Mg4CCAW2A4SPkOX2/OZH+gl60h/YEJMAww1ByFCnSfEqboKdVxwwF9bVFquEWHHLBHZNxs6vQyq6p873gZnba+VHd1EDvo5JHX/a5M7jjn9FTX9f/tFFKK9FQzHI//ysRjU0MjIX8p67FLC96inon/+2DEcwAQ2YFTp5ivweo0qvTyjrkBhL6WXhH+fMkBhsxPAtFEmGP+R///h5FVV39qZv2kl3JTbIKGB5SIxLHkJgLHwhF0PSqaCSJA7HywuiW+oO0m5Lj8FKrVmrP3BggIF1d6TpQQEsbIQLim6M7Zf6LDMrTqsPovkxjrvjwGCqChqSCl9cqip5h1jyhouGRfHGVlf//5f0fvohIeKSVVIACmSSCjdmJ6coiz4TlQK1AyhaVKB0EJ5UwLyMr7X3bVeqHH/qiGU7hpmZEY2xCPMY5ySUIqPvWRz7ra13RCgBDIOLZ2X/9UJMyQ7Jb7+v7WR9HV16M54csRevV6s4fZ//9DUoL/+2DEagANOL9Zpgh2Aa4rqzz2CLhmqpipnJmIfhOSJxeEfjIU2n3GXke9hrhxalObohCvY1hwbFM8bD/AK41iBiQX/+hOaq8PT1dwbNI26Bs3SILIRoTn1E/Jqhkxu0GSRyI3/9SSOlTydf9b+j3ZmTfWd2udhR1UjAw8QFA297g2gUOOkP//1/RbxOTTKydkOIkuZcUeQs4BaDRZA8CxEgnpkZvEMSD06ZGgRoVcVcp8wta32r5hcEYo2KI6VexjmRLVKKFQ7nMoRdXkMa1t6LL6HSJKOKXqlCp4SnwfdV6TLXVKT0IDaWHUtGtQy11Wj//v16earKYzPEgpEl4PpjQCQJ3/+2DEdwAOZW9n54xTgasabHz2FPiayhCAKQKGiYkurFKajhaxfuTm/vkJdDDv+tlOBQMwfouY7rdtlOrD5kINJ8cQP5wXFSJ4sOkfXNOOht5a1zmKSctapY9+MJFALDAqupDz13q//972Kbc23iIqXIjiABYJXYYx3l/NwwDsLan2lVqxiYEXAVp1Q54ogBMz13RWg1Pn3/yzUBJuVlduCqGhbVHI27Idcv/2JlT+lf+kLg4gJjXsMDUpZrj9Qjp19xWExE5waSnrOvTYiv/+R6sRJySTNmqVIxhIKSKCghfhdGgXoYAQVLIGaAhUJJTRkchtJWCYFghI3zQ4pz+yv/4bJLP/+2LEgAAM+Jdh57CnwaCZq7zzDehN1XXNFhNQwlJN9EZ3YLUZ9KoYyobZNPlabqz/9yGBEgceNESVsTi+MTexcY9p0SsBXvDmpXtMAZrliM3A5an74WEiOCBIqM9VoTnd9cgdWD+hHZeWV14eTgPHk8nLFVfQE5WTdS3mRAMWjH5ShTvW74qjlcpillm2mMEdXqSqsuX+3J79rlKj/Iejf//X0ZUsmwIbHg1cpcxkd+pXf6haAiaJy1RrVP4l8k3IcQOKKOYqSUaDBVgdBmmkpVSgVDqGiCClIu2eKjS3j4mnMqfrPZ2EwMMtarZyEp9VeS6nVoyiDDsp2dU//67v3+rnNa1l//tgxJCADMj5V+egUUGmKys9hglhIRm//6t+zpMlLAg0qLtDjGpPOf0W0AAJbkB0LZJ6YHVgYRFb4kBTWsXVtGcxOnCCfKUhqu11qUm8aNCclyws9hR6mmPuV2VQoJFczdWWIuycquqUpPxogOQ6zSJNk//2f/qq3v5WW//3Qt5m+ha1PQg0ygOPCADmQmzTZDiaEAIUWUE7Av45+IbDTDwRPNsb9rqjI4oUh3d07Eh/hXo0AyyYJRlclPji2JRaMdXaQEp0I2t6jv9PuyJkRqmYG7s1Tt//3Z//VWS10W1A6N/JJO+V0c12YynI9TuwalIIECjRRU04/pIAAlSBKkqRpSUi//tgxKCADN1bY+w8peGeq2q1p5S4t1YTrB1ExJLB1CMJykUPBQE4YlieumNnWana5OgDEShggi35+qYgKAwSD6aqHzHEMv29VRD3IdSsruytQjbf/0l/9Kt/mEn//Fn5tKuxmpSpxOtzGOQVVHHu1kweQZF2qgAW61HUHv2/XCiK/zQtfNVd94qhBGS4hhctpaiNBBA2fM2zrJjpBLcsy5PWQgs4UWVzFIjDBzFIhvndOTf3xZClI+zOiPSz1pnTf/9b7Jqdzp/VUOn+kq6mZ2GbZhfqtVpftFd/rLgqcAAtuMJByVORpDAuMbvwY+BBl3vI/1A7tJM3oU/8HTICJgIBUfO///tgxLEADQ1hWewwR4Gprut1hhT6ooGhvUZ2r/aM2ZN3M2qglZEw83Kh7YQGqchGcybzi3kqzX9SzodjGMv/9f2s9NzBiU+xgUjN6WO7blIZ7K+g6w5FfprqAJ2BQXFvGOgTXHTKYh5vQzK/TUQB2XRiQdGIlvEs3C6qbJhYGFVAh/BWx5LAZFDuvGkRMIR9x3AMfwosKLLqwQhE72+X/w6ZnJmf//zrkntGhtMtfJg48mXNgvHojaR34qwqFvb//9P7hGAAQIgCUAKEm6hecW/MxMlJIQgZEwonYj+g0CBIEwqJqIpMAj0cwqnQf5iNS8VCctKqOXvtLa2nbf6fm56/SAlv//tixL+ADRFbWaywR8mrLOp1kwnwU2Gg7T5IOgsSDI07nOdFCOWNCWIitA+piDsedkp6ddPM7Ot3///nagAiXN5Ntd5v1jqoi+z/BkHVdt94cisbafDdJEsq9Ig5E8/Fs1VCd/GLJp5nbrvy+ZFos15nMbR0mBlQSENzGVHdznUrXb87fc0v/opIVkfVkXqX6s++pA4zqHBvtYKMLCp2NB2GL7W3GXFQFEY00ZgRvBBGZyHlhMMLa2aix2YUJkxY5xINppJ+yl+8aHpWATSRzEDUyFonpmYasY3fc+z6uPkSqqV0NVnX1BGVqlKmyAg6Wt+m34Id//sUGHO+UrVNXUv12Vl2Cv/7YMTOAA1NHUkssGdBn5MpNZYYoK7mc9Z+rXMbd7IMcjg5y6hOmgCABkxFKWGbRgCm4aOGJh0DAMrGDxKBhsAD8DQOYXCgABZkIAKYriAybHECwwO0jUPOpz8hDgDic+HjFy9fB/x5Nb3orzof5Zy2NXov7JO1dEMHiTpMb+ca6Wx0d/0ToLAjNIu7v/POTX/6qOIRZH6fW1nMpcw8gp4+XDFNdoA+uSSWoVlS/ps5wSIZhpIKjJMNAoiDiYwolRmARDDDQw0l7NSUL3Uyw5tCmq2CJC89HTPPKYij0muRI3nGqHe54Y0Nj/XwQ1YNJfh6bf0wYyn/ESWf/1gITlynxVOAWv/7YMTcgA1RQ1esGE9hwC+njbMJ6C71uRUAWuIJWI34ZHvM9zJMHhyPlAhuPIwEm0ezW1YCghtoOOihELLHhxvFAzSAHFMUY5mA4xDkbtNMiqpCAlotaghhIsPAc7M9SXJKR3OpoVBSyqwJXBOZ69Ny+q1G/6MlEKFHGZdurG9f0/rZnYqrRvoZ27FNooQw8wJFhPsAQiIwfvAEDjw8+MoiI+cLDFg2IgsbI8BkgE1hlACeOFEKwEBREesIjtI5qWYYAvOyVz4ZkThSKU5y29Ug2gzFjHk0MHxUBR4spkrKak+y/LPNUzMimgOJIR6X3TZxrsj7v8Yh+Y4qQpv/se9d2+rHRP/7YMTnAw/FfTjuMO2BjRsoDbYNoI8g+oluq9Dza/v/7PrSCEaQAMEAM2KmzOwCP7AUxsuD6QrMIFZB0zSASQ4GNCmAgYPQowaKWBtDHQApKIus8bmwp2qa7JAfNr0G+SeW77nEjpFr7UtUw66mZpsTa9VM5TBSg0d2ZbbPhGF//0SyGuv/3Q4draf7cqgQpiiU/81u//+/9TBA0SCAaDJlc6plGCx1S1JiXLHCjONEIoJgGgINEhzcJipoFp+PGgiCaKyVQ8BpBIBAAF0rGv1pQWFih58mjbGHDnHtCzF0Mu6qeeoVu5t65537zeueoxHFg7BZQ8257/6ve2////mkSbjkYP/7YMTuAw8phzZtsE7KAqomCc2U+NWPn0ljSx4vbQksrf/PxXI8gEjn/7qWfr9yKXetLCMdRgCAGgoy5CjGYLOUU4VfRn0RiNqkecUUCVZ5zwiuGrBGJVQUNAZU81NOsDjrHIKnZ9Djh6O6qNuH4qKjhxFYGcUoanaxVVkMZX5lpubQ5RMpP/1r//KpT6M5RBvotRo8V7DXdP+7jEGCRtJP////+1ZtthhQQ1WfjMBYAuzBjoOUhEFFB5uL1QtdNgIBuxaggRugqf4GqzemQNBrQ7fGMlfAhyFRU3UTlmB+lqIgj7wadMq+nW619c9tJtRczciISJgAAkh73qfiFmm+v//+ZP/7YsTpAw7ZTzBuIFMCKKjljd4geJXm+REFxMtaf0w1z7gdSQWIwkb8dfZ/////9iUAAAnlZqIBgHBG+BTc+vKMLej4QAVPoIImYcCR6gSbXqFwKfa9MQfjSihUBcTHCi3FvZo8G0PVUlmvS0PZcf621+hfPX3ysrEvfVvNCpIDKJavEMZc9TPLdtf//O5M9PLWWdVVYhphvLgo0NeK1bP/////1BEwRWWChMYy8ejCYMO1CssBQM5YORiwQ1ghsRSlBB1EcSAyGMvBygppb2HoM3Lq03vlJdsbsSEZI1WCA1FTOsZWL98n/oj9y2cqCFixNBlb0jz//3+z+urFjoPhAAG51ND/+2DE4QMOKUk0bmilge4k5k3NILBQxlddGw0mlRyEAJGbanGJhHHVqbmEIog8QgRTgoaNddTAGQ5ANMKViarDE93HXa09sCyx9bUqay6sRe/sqrYj6j6g/SqUVyCjUEiDCeLLFj1Zm2sa8yethw9UZTJtFNbd7sn//81DzmcoNhECgAwOxkSkPREuPIXnGkCLLG7u7/7f//+/cokIkwFQWDTD/0wpTM66gChnugBjRYHAZhpUQIgQAkpQhcHAF82CZCKFBMSHGcNA4hbyxTIzMopn/rw6pY+rUGMzznpd656VdDXspmKORJXZ3nOj///6OUgVzijKcYGKHjhTKhqoz14dMf//+2DE4oIOfQE5TaFvwaKgZzXNDLj2bf///pUAQAjoDIFAhrQ8GOywdicJhJPh4CNesBRw6B0A1ljGPcDQAKg6Job+zMvoItZYZIPHonkm+9fOxV/O9ApGBIlcyH+o22shFNc2Ovjq1WIMZUUtNysrXUw6Z2//////3HMRLjkywPKbN55ksnfKzENo/9JAA2wIiqCjRr8MLDg9iIzDarKO+ScSEEAzZJOVGIUo0NWMwNm3JXS1YzHzBanFgcAOackmPQ3rsws4XDoQA4FWNNmsdc6dL1qNiLkYsdxHzfr8TEJ88///8f/948ihCVRccLqDD0hkLDPQxzWtJSqEUDUHF/1tFP//+2DE7AIPyRksLuzl0b0gZt20ibBaAbDDAQxMc7Ew4rTVUeCjpOcgwygZDCoLMwgALGxDVp5f1bkCqjbR2UNssj56H3ug2JhufM5iGclTKzHGSzkC50JLZ3ZKffm6eutv9cMk0Lx3ZUS7tVM0ycKpU019/P88v/X3eWaOykMEQ4IRrjzRbVBgXIH30nE/zLcR3+spXHjf+r///j/6XpHuAEcQgBoCNLIgxCTDlh9MJHMMz40cgQAQUUBCOA4GGEgi15FluzrZRVMbSeiuXRRREy+pTV0n+yXZFJCOHUnorZMyzmWLuXRmH7RsCh+R9EdDqkxkk2+tnZV2duZIk6KhCCYfFEX/+2LE7QIOPRsy7mllQeMjZl3NIKgxMo2YBQYSdJdD206f/R/////oAIAEqBAkoavVRh4WHo0GARmGe8x8NR0CGMgCYHDxQQTDYmW0tdsU9ItCqWFrzNFDcsASIgooAZNwWLB00AwIgcCb87WMxkVuiknDoDBwWYy6zoUo9a1Ndm//26OeiSoIiokFiJeNsLIxBrGvSlb0JIyswSgAToDAAD5izCmDVyZHgBhwHnHQEYXKBVExi0KgkVjxZMID15l7J7K8m3hdIYyH6j39IsC76OulWfHb4Z9VpaDVvVbC1KmMuiJOi//dLLZOjkIY8OCwslLqPYWj9t6nKf//3Y5ku6oRwMDu//tgxPACES1XLk4xD0HioyadxJXoqM7PdQgDgZOnt6JT//////ff7wCABKEQAkJGmoYAQ4fKJJjJLFHnBhZBIHJkMVSmGCECjRJjysfTpqVmIsJ246o8g2i5mapmSGr4N9PXymqvsDod7ODTVzv/SHPsk3dkqMiqz/RVdGGGU1LJ/dU5mex539TAwdLGlYjzjmGirjmZ/oj3vBBEAYJRYaDTxph9GxyqKqY8iYzAI0MRkEwUDiQ2gYZjg7E3UY5TUhysLuDE3TFqzzwtwftacVqHvTVK/RoUA3rE0N8AeH8a+vln/rnR1WLI6+5lRnOdJkVf/rXW11tYuVwFYWZU1VoexGZf//tgxOcCDlUdMu4Yr0H5oyYpx5XoZ6lWr/////+jsTUAO1rALBpvNCaEhHjt5lKefKVGICRgAOYEAGDnYCZwoVIWv23Rmj900jjF7O3vvf1zeeOduITjkWXLmpx/6a80uskmuZYg0E0DL5dLKin7nL8xFhEoVeoRB2KoghLZ9dP/2U5yVV+eQRGEJ0TqHGAEeLtkquvWjBxZwDECAALkqyEHNkxTN0k+tyMVmTqCgQ6BtwwGyBirGbuEgpDLg1klndZpKpiazrTdfHW/3vtrOdeCUuPE3acpxVKGQKQVxTvo3ZQgsAiZxaxnjmQ+TT8Zt/w+ogN/rfv/FsTAAgAIH9rPDmud//tgxOaCjmEdMu48q8HRo+Ydx5V4uEP/yG/9kkYrKR2RXYylcqKQQ4vpkSQKBxgw+148+6/uU3RGqgAAAnGAC5XHAQWeRsBrAoZJspk7YkAIRJUEiVIsgxyrE3UcO+hJjDIUDZs+6DTF//UFR6eWsuamh10qPyjhiWEii73uLTf+VgGIPI7qxw0c0scJi7aUVDOJIjVo2h3zkYn+ehCMHDq51b/ujK1yDxB23g8BZAAFdNJMPMzHAjZx1ihs00G0I9mNdJHg4AIRxQQltWDt3zTTRJAqmbHwz75O3zrejnKDhcDTdMYowvBspuQEZf/5jGduEDI0roLBf9K/1jEFGcz1qqe6//tgxOqCD2FPOG2MWko4pKepswtQagYEJO9pA4Cpb00AgAAMLAgCJhyahUZmKZkYWUBwoUmXEwdRBJkqUmCAmbLTpgkSjzgWGUZQLf91pTR0MXnO5/rH+a3U3DjKGtOHVf2DHPXjFi8Re4MBKO8WYNPSV4NPvYeicpH5faGHGs6s0gsDd//ZjLvWYgrc92NJkQjGf513XVu+AIXFFLnb/7143GqJLGTyhEvt6PHg+AAVHQu4ygUKFI0CFFVg0EnGKoizjPIQZLTHkocBU03IacUUZY8dg3Fhz49e/h4xqO/SsGsCzyA6VqXFcWkBBPtS+DVumpvDxnZppLbFBId/9f9BhmMy//tixN2CDmVXT60kr1GKJGl1ownoIA4kKX//srNKQSILoNs91ls5WrNU4mX6idLiagAAAFGAAW1gxoKtysBnK8ChoNUhzUBzcBrMwEsM0M0JZEVranzrq57c2J5fNJPAtiX/ESCWPMzVVyeM67XAgi2tHfCP9yTmHGFiWDGSCg3X0Adlb/0/4xBZLsOcf//6t7O7o6v3VWV1Zo4HRIUc7sKrCyQ5AAEjwckyUjKDU1pRLBuaWPGD5AGODMGkFDJrIYYCIoHO05iajvozO31tSbHzqudZ1GoipnWYlbMylhJcZqVQtQUlj0BmqKEkAQM4VjHdv//2szZTuUUe3/+hudlQMcjtOf/7YMTrAhGtKzjuHNyBzCVoabeVuMzoUwia6MYEZUX9qXzCyKoAAIQAA0ICABmIGGYbBZtNKGBCubQHAEiAZODIoYMfAA0cFAqHTFAGYYkgSJ2nX6ujw23N8W/vuLntquLYlVzo+oM6fVp2ieg3y/lOUScYocd+5QpFa1JYnTQ6nZ3FDt/9U/Yx53GWER///f1UHa0qPfkR9yNQpxRrUbOn0heAApCwrcZMhCSUcUpgwmNoMTAr4FjBnSiAnU1kYWYPNKVC4BwiURKJjOX6a5X2PtvN2EtEhYfwLwtwDxVAkKxcZICvlTccFGmbCevpLQIgVv/XT9iF3Q4KGb+K8Nnmeag0PP/7YMTigg5ZI0WtvK3BxypoqbeJsAT/gOoAAAAmAAB0Jp3GF1MAhgazLBgEYGxxKVZkPawxFAgSBTURVMDgowaFyUELVOthVbY4QIzBveIsK1sTa01zDhvmiWNyw3FMS1Wk1EHQobrCj8UXO1fhfbaqhCoGZQbo3//XyKyrILKcOT+CnFUg+Cq8teCxku53ICzuKO6gm84v6ZLQ4CQpswlg0wmvx4YNshwwHGrwuZtCRr0qGMQOER8AgRcCqsbiENU8qqSulv3MprlWtnq9M0K5qksuPnFphNOLM2EAEiqYj/MSjMabhF+hMmDqGMQzoDbagQFgDb//nsZDC7sxjqcKif///v/7YMToAg+dMT1OPE3BmZnoabYJuFGEFGI2Y6STuWHxMWOTBM0fdcGxj8YmAACkAASuBu5iS+Chc28WFC01YgJbAFnpjVeCkQ2YQEYyYaFP8zQspl985yZcPExvOpMb8zZc7YFYDSk9GZDLUgRqqqKh+HVnYswLOpwKUSGxlP/67UqiLeY4sEmCH///RXFAHDoOAjh4WUQVynFBosKix1ursyfc4qbJ1BQAAdjA0ow5CDh4FYoEDAFyiFmCTQyxyL2j1ECAMDRjg0pf7s13ceI5e+N59/rzPoKKs7w7iwk+rCbdAJ2KvN1Yc8HE/zjcj9ZpQdn/+t2T87OVRgYoOEAyf//9JP/7YsTuAo9wzz+uPE3CHSUnpcYXQGYxziASO1UlgAGMj5tLf3k8LlUAIAcIrIY5TxjABG1wuCT4ASGYpEhzYMmrT4ZHBJggBCMeGrg6MAuSIwz7NKR0XCZauWp4u5MVy9O1Uj9cXOkY6j5LEPoX5ISkQ5SlhP5rSLGxSxocJVbiSQWeMLsKF/9v+wgjIq4q5yf//7qhQYoYjiiIUBzvQ5WUWFyf2CzdgdgAK0KJomZxgJad5EWGQ3HMTZP0HNRpbcYBDqgwgcKFmgqFVJbVprEkHPtVC0d5b2A6xynw80miCxP2qZ418c1L1ecEUS3/+93aYEzouhQrM3///vKSx2UpqFKZQAj/+2DE5QIPfUdFTbytgb0lKOm3ibk4ZFeqDLgD/b+1AGAFgIpHXSJrKgZNNheIOjBjTts34TM1gmfEQsZuCBQUMrOxpFAUxhWLzyt1rejxv2oPqaCJAuhgSnLhyBYdI+su69oNswfMlSJBK6ZxchCggGDN//ar6njxhmh58iOkXZ///+pg6aVVShhZSZxUajWTOMj616z/8wfHg8+kEnAiyI0moMbPjQU4wkALXDoEgNC4iWDcDJhhwCX+JgpAEqyI3iU+hCqODWzW1BlSnMjL7e5NOSqBS7lKruoeIqAQWI2CpvGgUDCg7/9FOJvq4kf5JZNf//19rEJLYhDshg6ouHGDALb/+2DE5wIP7Sk8zjyvgaGk6KmjCihlxn9bDvf/dgAgg4CGJl1mYadGhK5AI5kpiHDI8aBwGKgIwNShIZW8oCHbjVILpVri0+7wo8P1vAjQmz4ls9aqmRCeRt2rT+9sdWk2RicWh4JiXIUQgT/9aIaJhHes8iX7NPdVMO/+ulm2mIZU1amHFTzVU45GJydnsrTzCZypLPMPQVfLgFQAAqkprxYlGFBGdMF4pWXNnm4JgNcVI6KR6dCgqz5XrRUTCzalUhaw1VvPuqFbPqLhg2lK51X31PYIRSKRoZGUcxIeNZH/0lGQHces9jcqFoydq+TTLItGVSCofIiuqy2dZkRhqCLIdSj/+2DE6wKPuVU2zbDtwcClp2m0lfGQlBsCi/PU2al1AEAABACw01xBBjUNBcWIhujIlCBbPWgILUhY4jGSygJ/lxBbSBDVQ3L8UgCiVWW7PFpFwijS8YRzcv7NMPhtCdNipjCohG6KZM/7jcgi3/nXTsc2n/zXR5zTkKj6B0JmhQguXCLRaFTIKmlIcl9PkQmA+5qi5e49YcGDQQHJAoqaCEI4TIDBkBAdpDjZqq5hRMndQ/VU3KJG7n1isGBHnXTeuFI9jPdtiIO1SI1Cm19ndZodL6ixepxCjuMcV1CCfq83080vd63vX/+FfAyjSOlv5Us3a1jurIbR3USSYhBYWDwkxQD/+2DE7AIPpVE0zbzvgdEn57WklfAFzq2j1Ia1Ul1VqJEkUwqKB0vN3P//2dQAAWyCAqEIALNFEZlIKMF+iE1rIUIZgj8wUOVkgjoZC4spYSrkypdk+1A/bDoJnLV2tGapFw8n1svjNLfk/SUMoNPLUUDIGBQ8hl/9HEnd90+a0tXN9ay/1dqEO73GHGumXqXOrv9fw+GAH///////eCxBB2BJACmgxppJgaEuGiDAwEmRppta2ZaCjgiZKJiwsFAoxggMiBAQPyepM/QjCLfo/ZjoV9jAwP4FjjZXM16Q/fWOVbX2WL5YOHKb83gQjAQAQqm/7q6iRiSEWy7Pk9quhK9futP/+2LE6wKOAQ847CTvgjerJhmnlfh0ECMooIDgwtKwfCwIBn93JwAAIAAVgIHSE0R1OVKzQ3k8uD/0A2Jp+HgGZ5RCSIjwgk1IwhVwHApo1iaVE4+/ls+qSQQRjc8HisEEHI6VUW6Tmomt9TpHrrZCRKPHpmv5+9s9XStrWqfY/+f/2Tc////xP8X6zGFTJjKrc9srpFwVAjdnfl/qUHZBLtDLvmi/H1CHwegq8eBWFRR8I4JOlzgUkQGrJRNbi5bNLYYImFG2oto2ESjv9Za8MQaxNhGgQTr3upxo70VGxAxAYPNqz+qs1ZWmK2n8ra///7azFGiikORyzTKbCTB1hUs9YeZ///tgxOSCDhVRN0ywr4HhIqdpthW4rQABKIYCBkKM0lcVSxkk1mIx4OkEAg0zwMxCFhIpGLAqTIkwILxYGJHM3lT+2Zx9Ydi/McZRKbus8edmZFUktqNxhnrlz5YwRXNlTDC3ZtpNB5AwLzm/5NGW5qqrLb1ulSmZ2+vvvPojmCCAcsi5UZXCyBgyttSYxkHRQrP+7////1AAK5MEISM7Rp5ea0TglHIm0AigRWmMg5lpSYeFUxmAKDQIeBVrr+d+SxqjvoIrK2XDuqevY1Vpwd4jC8PQIWTSafO37vr2257Z6SRSLULhl+3hCTSxoUu0uS3K/Ky/fn/z+VSSq0Dip0JkVV5x//tgxOgCDvUjOU3lY0Gkp6dppJXoj2HD23//9X//6f0qAAApAcUCisxO44LczFgzx8zIExEAFQzEhzXigwoJHwcaQQqCq8ahHx4TisVNGisWSpMWRKxjVp7xUjUQgKuBgIhyV+/MrkucZjAhgeULKaXGQeAxEGy4Ju/+hSg6lrINDjXo92a/3sS6mQFupHkrKloZZVitiKB/ZcSRBRBR8OOGRuVtY64jTi9bKWktaVieGoPkg8k0SCVETL9ks/ajxYykg9BCsKDCkbPyqWpk/MmkBMcFtW0eKn2gUWa+aY539NThZDnHZv/o9H6aasaojYQHQMYKRh1sIGsjGskGhEAAwRAw//tgxO+DEDVXMm4cWIHjIeZNtY4wEgMiT44GQcJC+wXCK7Fmx50mcsBiG3Rs0te0CJaSSpqFUWOswB8DBvNrPbK4+Yunvqq2thlu0DN2GIxBlRmBIxVa6vdk///2Xs1Gav2V91Vr6ulLKtexWzUshv1s6Ix2o8tHyKVikLtQ9SqeW/QFMQrUHUsiiWeRnKOxQajhCI5oRAQhBkLYavDGGiBG4loMkQmJRQKJ6BiizbDJtB6Py7nDkxQOVbgb4x1ffr/7pgEvWrnQzG7b0xmF38Y92+Vmu2+f/HXwIkna65X/3lmJ/+i2WXaNqU+9dUZliq3EljXLY04woqt4VWJKDcPjRwuV//tixOoCDtirKy0kbwFjkqZppI2cHgCTIADemnwD2jcpcY6E0xAw1BUssWWX+NJMtYEv5xpUBLJEuVidx/VyZFUVvOePQUjhdQojVUpEUtBhWhdguJGjSIddjTFsqrZ/8rR9y2nA7rtkON906+6wNoKNFmgoMMlgKQDsqw0gGGvWESoBDNRd76EorcBRAnQssI6Evj0yr4U2GhbnCobcSLuNOEiwUSVh2mrpW08enKGrS+QAUlnDjgp11kzlU04jRcFsUnVEsZPVyOeCKltn/e/Vy8j+ZzPy+tLIpHLVue0L2+mRKU5zsz+/eSMfD1W502h/nn0tNzIuL5nm5Ze1Is4jGqkxZ//7YMT6ghJmCxwuIFNJxxWj2bwYaP69/NnJSFKJAAhW5ZVqfqBBVIo8lanUNfrD8go/U9eLCQh6aEltlH1OQCMvbZqXk1X2/6R6z9V8j9UM1EnW2D2QC8VaoOhoe5UJAs4sfSIVgqKAnSRQkWItWIkHnEVEREuuVCVZYkCoCCim///9hYWVEXQE8E0ADRHBrB6ZGI4lQjHrxJUGT1Wj6FbWrRlQyeZAVYCNhSkd9vY9SY9Y3qTLxjVSb4xqXPjKU7+sFOpVVjUtcqTH1avz9TUtjqkpMdLw0FfrGOMagKARq1VdqU41WHyNVh3ZjX2PC0SQVFRMZJfOqKmy//+TYONO4/Er///7YMTwAg4sgRjMpG7CGsEiCYMN8IopqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YMTsAgzosRUnhG6iDDJdyPYMuaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==");var Ct=null,Ki=null;function Qi(){if(!Ct){let s=window.AudioContext||window.webkitAudioContext;if(!s)return!1;Ct=new s,Ki=Ct.createGain(),Ki.gain.value=.5,Ki.connect(Ct.destination)}return Ct.state==="suspended"&&Ct.resume(),!0}var tl=()=>{try{Qi()}catch{}};function hi(s,e,n,i=0,r="sine"){let a=Ct.currentTime+i,o=Ct.createOscillator(),l=Ct.createGain();o.type=r,o.frequency.value=s,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(e,a+.0015),l.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l).connect(Ki),o.start(a),o.stop(a+n+.02)}function nl({soft:s=!1,wood:e=!1}={}){try{if(!Qi())return;let n=(s?.09:.3)*(.9+Math.random()*.2),i=(e?980:1750)*(.97+Math.random()*.06);hi(i,n,.055),hi(i*2.32,n*.55,.032),hi(i*3.87,n*.28,.018);let r=Ct.createBufferSource(),a=Ct.createBuffer(1,Math.ceil(Ct.sampleRate*.012),Ct.sampleRate),o=a.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=(Math.random()*2-1)*Math.pow(1-c/o.length,3);let l=Ct.createGain();l.gain.value=n*.5,r.buffer=a,r.connect(l).connect(Ki),r.start()}catch{}}function td(s=!1){try{if(!Qi())return;let e=s?.3:1,n=.88+Math.random()*.26;for(let[i,r,a,o]of[[0,520,1180,.24],[.055,860,1720,.07]]){let l=Ct.currentTime+i,c=Ct.createOscillator(),h=Ct.createGain();c.frequency.setValueAtTime(r*n,l),c.frequency.exponentialRampToValueAtTime(a*n,l+.075),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(o*e,l+.004),h.gain.exponentialRampToValueAtTime(1e-4,l+.15),c.connect(h).connect(Ki),c.start(l),c.stop(l+.17)}}catch{}}function nd(){try{Qi()&&(hi(523.25,.1,1.2,.3),hi(1046.5,.02,.7,.3))}catch{}}function il(s=!1){try{if(!Qi())return;(s?[392,523.25,659.25]:[392,523.25]).forEach((n,i)=>{hi(n,.13,1.7,.22+i*.17),hi(n*2,.03,.9,.22+i*.17)})}catch{}}function id(){try{if(!Qi())return;[392,493.88,587.33,783.99,987.77].forEach((s,e)=>{hi(s,.13,2.2,.15+e*.13),hi(s*2,.035,1.2,.15+e*.13)})}catch{}}var Bc=null,Ji=null,zc=0;function kc(){if(zc++,!Ji)return;let{source:s,gain:e}=Ji,n=Ct.currentTime;Ji=null,e.gain.setValueAtTime(1.7,n),e.gain.linearRampToValueAtTime(0,n+.04),s.stop(n+.05)}async function sd(s=()=>{}){try{if(!Qi())return s();kc();let e=zc;Bc||=Ct.decodeAudioData(ed.slice().buffer);let n=await Bc;if(e!==zc)return;let i=Ct.createBufferSource(),r=Ct.createGain();r.gain.value=1.7,i.buffer=n,i.connect(r).connect(Ki),i.onended=()=>{Ji&&Ji.source===i&&(Ji=null),s()},i.start(),Ji={source:i,gain:r}}catch{Bc=null,s()}}var Nn=1e3,ji=[{id:"bronze",name:"tbBronze",at:25e3},{id:"silver",name:"tbSilver",at:5e4},{id:"gold",name:"tbGold",at:75e3},{id:"diamond",name:"tbDiamond",at:1e5}],zs=s=>ji.filter(e=>s>=e.at).pop(),rd="hilalTasbih",ae={page:"beads",sound:!0,mode:"prayer",round:0,n:0,beads:"jade",drops:0,glasses:0,days:{},read:!1},qt=(s=new Date)=>`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`,Wn=s=>ae.days[s]||0,ad=()=>Object.values(ae.days).reduce((s,e)=>s+e,0),zr=(s,e=1/0)=>Number.isInteger(s)&&s>=0&&s<=e;try{let s=JSON.parse(localStorage.getItem(rd))||{};s.page==="glass"&&(ae.page="glass"),s.sound===!1&&(ae.sound=!1),s.mode==="free"&&(ae.mode="free"),zr(s.round,ae.mode==="free"?1/0:3)&&(ae.round=s.round),zr(s.n,32)&&(ae.n=s.n),jo[s.beads]&&(ae.beads=s.beads),zr(s.drops,Nn)&&(ae.drops=s.drops),zr(s.glasses)&&(ae.glasses=s.glasses),s.read===!0&&(ae.read=!0);for(let[e,n]of Object.entries(s.days||{}))/^\d{4}-\d\d-\d\d$/.test(e)&&zr(n)&&n>0&&(ae.days[e]=n)}catch{}var Di=()=>{try{localStorage.setItem(rd,JSON.stringify(ae))}catch{}},Ae=s=>document.getElementById(s),sl=(s,e)=>{s&&navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate(e)};function rl(s,e){try{return s()}catch(n){return console.warn("Tasbih: this device cannot draw the 3D picture, the counter works without it.",n),e.classList.add("flat"),new Proxy({},{get:(i,r)=>r==="moving"?!1:()=>{}})}}var kr=s=>{s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump")};var Vc=[{ar:"\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650",say:"tbSubhan",n:xn},{ar:"\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650",say:"tbHamd",n:xn},{ar:"\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F",say:"tbAkbar",n:xn},{ar:"\u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u064E\u0627 \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0650\u0651 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C",say:"",n:1}];function od(){let s=Ae("tbBeads"),e=rl(()=>ju(Ae("tbStage"),{onLand:({soft:p})=>{ae.sound&&nl({soft:p,wood:ae.beads==="olive"})},onLayout:({unit:p,y:u})=>{s.style.setProperty("--unit",p+"px"),s.style.setProperty("--mid",u+"px")}}),s),n=()=>ae.mode==="free"?xn:Vc[ae.round].n,i=()=>n()===1?xn:ae.n,r=()=>ae.round*xn+ae.n,a=0,o="",l=0;function c(p){let u=Vc[ae.round],f=ae.mode==="free",x=!f&&u.n===1;s.classList.toggle("free",f),s.classList.toggle("last",x),Ae("tbArabic").textContent=f?"":u.ar,Ae("tbSay").textContent=f||!u.say?"":rn(u.say),Ae("tbDone").textContent=Ht(x||f?r():ae.n),Ae("tbOf").textContent=x?"/ 100":f?"":`/ ${u.n}`,Ae("tbHint").hidden=r()>0,[...Ae("tbRounds").children].forEach((g,m)=>{g.className=m<ae.round?"full":m===ae.round?"now":""}),p&&kr(Ae("tbDone")),Di();let S=Ae("tbArabic").textContent;S!==o&&(o=S,Zr())}function h(){clearTimeout(a),a=0}function d(){h(),ae.n=0,ae.round=ae.mode==="free"?ae.round+1:(ae.round+1)%Vc.length,e.setCount(i()),c()}return e.setBeads(ae.beads),e.setCount(i(),{instant:!0}),c(),{scene:e,show:c,canUndo:()=>r()>0,count(p){let u=performance.now();if(u<l||(l=u+750,a&&d(),ae.n++,n()>1&&e.setCount(ae.n),sl(p,ae.n===n()?[18,60,30]:9),c(!0),ae.n<n()))return;let f=ae.mode==="prayer"&&n()===1;e.celebrate(),ae.sound&&il(f),a=setTimeout(d,f?3200:1500)},undo(){r()!==0&&(h(),ae.n>0?ae.n--:(ae.round--,ae.n=n()-1),e.setCount(i()),c())},restart(){h(),ae.round=ae.n=0,e.setCount(0),c()},leave(){a&&d()},theme:p=>e.setDark(p.dark)}}var ol={bronze:["#f6cba4","#bd7540","#6b3714","#8c4a2b"],silver:["#ffffff","#b3bfcb","#5f6d7b","#5d7389"],gold:["#fff1b5","#e2ac31","#87580a","#a8322f"],diamond:["#ffffff","#9adcf5","#2b7ca6","#2f5fa8"]};function ld(){let s=(n,i,r)=>`<stop offset="0" stop-color="${n}"/><stop offset=".5" stop-color="${i}"/><stop offset="1" stop-color="${r}"/>`,e=document.createElement("div");e.className="tb-tones",e.innerHTML=`<svg width="0" height="0" aria-hidden="true"><defs>${ji.map(({id:n})=>{let[i,r,a]=ol[n];return`<linearGradient id="tbRim-${n}" x1="0" y1="0" x2="1" y2="1">${s(i,r,a)}</linearGradient>
      <linearGradient id="tbFace-${n}" x1="1" y1="1" x2="0" y2="0">${s(i,r,a)}</linearGradient>
      <radialGradient id="tbGlow-${n}" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="${i}"/><stop offset="1" stop-color="${r}"/></radialGradient>`}).join("")}</defs></svg>`,Ae("tasbih").append(e)}var T_=(s,e,n)=>Array.from({length:16},(i,r)=>{let a=Math.PI*r/8,o=r%2?n*.765:n;return`${(s+Math.sin(a)*o).toFixed(1)},${(e-Math.cos(a)*o).toFixed(1)}`}).join(" ");function E_(s){let[e,n,i]=ol[s];return s!=="diamond"?`<polygon points="${T_(50,74,23)}" fill="url(#tbGlow-${s})" stroke="${i}" stroke-opacity=".55" stroke-width="1"/><circle cx="50" cy="74" r="9.500" fill="url(#tbFace-${s})"/>`:`<g stroke="${i}" stroke-opacity=".5" stroke-width=".8" stroke-linejoin="round">
    <polygon points="37,60 63,60 73,71 50,96 27,71" fill="${n}"/>
    <polygon points="37,60 43,71 27,71" fill="#e8f8ff"/><polygon points="37,60 50,60 43,71" fill="#ffffff"/>
    <polygon points="50,60 57,71 43,71" fill="#c9eefc"/><polygon points="50,60 63,60 57,71" fill="#eefaff"/>
    <polygon points="63,60 73,71 57,71" fill="${n}"/><polygon points="27,71 43,71 50,96" fill="#bfeafb"/>
    <polygon points="43,71 57,71 50,96" fill="${e}"/><polygon points="57,71 73,71 50,96" fill="#5fb4d9"/></g>`}function Gc(s){let[,,e,n]=ol[s];return`<svg class="tb-medal" viewBox="0 0 100 118" aria-hidden="true">
    <polygon points="22,0 43,0 60,40 41,48" fill="${n}"/><polygon points="29,0 36,0 53,43 47,45" fill="#fff" fill-opacity=".5"/>
    <polygon points="78,0 57,0 40,40 59,48" fill="${n}"/><polygon points="71,0 64,0 47,43 53,45" fill="#fff" fill-opacity=".5"/>
    <circle cx="50" cy="74" r="42" fill="url(#tbRim-${s})" stroke="${e}" stroke-opacity=".6"/>
    <circle cx="50" cy="74" r="35" fill="url(#tbFace-${s})"/>
    <circle cx="50" cy="74" r="32" fill="url(#tbGlow-${s})" stroke="${e}" stroke-opacity=".35"/>
    ${E_(s)}
    <path d="M18 62a34 34 0 0 1 40-21" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>
  </svg>`}var ll=s=>`<svg class="tb-dot" viewBox="7 31 86 86" aria-hidden="true"><circle cx="50" cy="74" r="42" fill="url(#tbRim-${s})" stroke="${ol[s][2]}" stroke-width="3"/><circle cx="50" cy="74" r="28" fill="url(#tbGlow-${s})"/></svg>`,al=0;function cd(s){let e=zs(s);if(!e||e.at!==s)return!1;let n=Ae("tbAward");return n.innerHTML=`<div class="tb-rays ${e.id}"></div>${Gc(e.id)}<span></span><strong></strong><small></small>`,n.querySelector("span").textContent=rn("tbNew"),n.querySelector("strong").textContent=rn(e.name),n.querySelector("small").textContent=`${os().today}: ${Ht(e.at)}`,n.hidden=!1,n.classList.remove("gone"),clearTimeout(al),al=setTimeout(()=>{n.classList.add("gone"),al=setTimeout(Vr,600)},6500),ae.sound&&id(),!0}function Vr(){clearTimeout(al),Ae("tbAward").hidden=!0,Ae("tbAward").innerHTML=""}var Vs=Ae("tbRecord"),Gr=Ae("tbGrid"),ui=null,es="",ts=s=>s.slice(0,7),R_=()=>ts([qt(),...Object.keys(ae.days)].sort()[0]);function Hc(){let s=os(),e=qt(),n=ui.getFullYear(),i=ui.getMonth(),r=ts(qt(ui));Ae("tbMonth").textContent=s.month(n,i+1);let a=0;for(let[c,h]of Object.entries(ae.days))ts(c)===r&&(a+=h);Ae("tbMonthSum").textContent=rn("tbMonth",{n:Ht(a)});for(let[c,h,d]of[["tbPrev",-1,r<=R_()],["tbNextMonth",1,r>=ts(e)]]){let p=new Date(n,i+h,1,12);Ae(c).title=s.month(p.getFullYear(),p.getMonth()+1),Ae(c).setAttribute("aria-label",Ae(c).title),Ae(c).disabled=d}Gr.replaceChildren();for(let c=0;c<7;c++){let h=(s.weekStart+c)%7,d=document.createElement("span");d.className=h===5?"cal-wd fri":"cal-wd",d.textContent=s.weekday(h),Gr.append(d)}let o=(new Date(n,i,1).getDay()-s.weekStart+7)%7,l=new Date(n,i+1,0).getDate();for(let c=1;c<=l;c++){let h=qt(new Date(n,i,c,12)),d=Wn(h),p=zs(d),u=document.createElement("button");u.type="button",u.className="tb-cell",u.dataset.day=h,u.disabled=h>e,c===1&&(u.style.gridColumnStart=o+1),u.classList.toggle("today",h===e),u.setAttribute("aria-pressed",String(h===es)),u.setAttribute("aria-label",[pl(h),`${rn("tbIstighfar")}: ${Ht(d)}`,p&&rn(p.name)].filter(Boolean).join(", ")),u.innerHTML=`<b>${c}</b><small dir="ltr">${d?Ht(d):""}</small>${p?ll(p.id):""}`,Gr.append(u)}hd()}function hd(){let s=Wn(es),e=es===qt();Ae("tbDayName").textContent=pl(es),Ae("tbDaySaid").textContent=`${rn("tbIstighfar")}: ${Ht(s)}`,Ae("tbMedals").innerHTML=ji.map(i=>`<li class="${s>=i.at?"won":""}">${Gc(i.id)}<b></b><small dir="ltr">${Ht(i.at)}</small></li>`).join(""),Ae("tbMedals").querySelectorAll("b").forEach((i,r)=>{i.textContent=rn(ji[r].name)});let n=ji.find(i=>s<i.at);Ae("tbGoal").textContent=e&&n?rn("tbGoal",{m:rn(n.name),n:Ht(n.at-s)}):""}function C_(s){es=s;for(let e of Gr.querySelectorAll(".tb-cell"))e.setAttribute("aria-pressed",String(e.dataset.day===s));hd()}function ud(s){ui=new Date(ui.getFullYear(),ui.getMonth()+s,1,12);let e=ts(qt(ui)),n=qt();es=ts(n)===e?n:Object.keys(ae.days).filter(i=>ts(i)===e).sort((i,r)=>ae.days[r]-ae.days[i])[0]||qt(ui),Hc()}var Hr=()=>!Vs.hidden,dd=()=>{Hr()&&Hc()};function fd(){es=qt(),ui=new Date(new Date().getFullYear(),new Date().getMonth(),1,12),Vs.hidden=!1,Hc(),Ae("tbRecordClose").focus({preventScroll:!0})}function Wc(){Vs.hidden||(Vs.hidden=!0,Ae("tbToday").focus({preventScroll:!0}))}Ae("tbPrev").addEventListener("click",()=>ud(-1));Ae("tbNextMonth").addEventListener("click",()=>ud(1));Ae("tbRecordClose").addEventListener("click",Wc);Vs.addEventListener("click",s=>{s.target===Vs&&Wc()});document.addEventListener("keydown",s=>{s.key==="Escape"&&Wc()});Gr.addEventListener("click",s=>{let e=s.target.closest(".tb-cell");e&&C_(e.dataset.day)});var cl=112,hl=148,Gs=4,P_="varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",I_=`
  varying vec2 v;
  uniform sampler2D uVel, uInk, uPrs, uAux;
  uniform vec2 uPx;
  uniform float uDt, uTime, uMean, uWisp;
  uniform vec4 uJet[${Gs}];
  float bell(vec2 c, float r) { vec2 d = (v - c) / uPx; return exp(-dot(d, d) / (r * r)); }
`;function pd(s){let e={type:tn,format:_n,minFilter:Et,magFilter:Et,depthBuffer:!1,stencilBuffer:!1},n=()=>{let R={a:new Dt(cl,hl,e),b:new Dt(cl,hl,e)};return R.swap=()=>{[R.a,R.b]=[R.b,R.a]},R},i=n(),r=n(),a=n(),o=new Dt(cl,hl,e),l={uVel:{value:null},uInk:{value:null},uPrs:{value:null},uAux:{value:null},uPx:{value:new Re(1/cl,1/hl)},uDt:{value:0},uTime:{value:0},uMean:{value:1},uWisp:{value:0},uJet:{value:Array.from({length:Gs},()=>new mt)},uFill:{value:1}},c=R=>new Tt({uniforms:l,vertexShader:P_,fragmentShader:I_+R,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=c(`void main() {
    float l = texture2D(uVel, v - vec2(uPx.x, 0.)).y, r = texture2D(uVel, v + vec2(uPx.x, 0.)).y;
    float b = texture2D(uVel, v - vec2(0., uPx.y)).x, t = texture2D(uVel, v + vec2(0., uPx.y)).x;
    gl_FragColor = vec4(.5 * (r - l - t + b), 0., 0., 1.);
  }`),d=c(`void main() {
    vec2 a = texture2D(uVel, v - uDt * uPx * texture2D(uVel, v).xy).xy;
    a *= exp(-uDt * 1.1);
    float l = abs(texture2D(uAux, v - vec2(uPx.x, 0.)).x), r = abs(texture2D(uAux, v + vec2(uPx.x, 0.)).x);
    float b = abs(texture2D(uAux, v - vec2(0., uPx.y)).x), t = abs(texture2D(uAux, v + vec2(0., uPx.y)).x);
    float c = texture2D(uAux, v).x;
    vec2 g = vec2(t - b, l - r);
    a += uDt * 9. * c * g / (length(g) + .02);                      // keeps the small curls alive
    a.y += uDt * 24. * clamp(uMean - texture2D(uInk, v).x, -1., 1.); // clear water is lighter than ink
    a += uDt * 5. * vec2(sin(v.y * 9. + uTime * .7) * cos(v.x * 5. - uTime * .4), sin(v.x * 8. - uTime * .5) * cos(v.y * 6. + uTime * .3));
    for (int i = 0; i < ${Gs}; i++) a.y = mix(a.y, -uJet[i].z, min(1., uDt * 34.) * uJet[i].w * bell(uJet[i].xy, 5.5));
    vec2 e = min(v, 1. - v) / uPx;
    gl_FragColor = vec4(a * smoothstep(0., 3., min(e.x, e.y)), 0., 1.);
  }`),p=c(`void main() {
    float l = texture2D(uVel, v - vec2(uPx.x, 0.)).x, r = texture2D(uVel, v + vec2(uPx.x, 0.)).x;
    float b = texture2D(uVel, v - vec2(0., uPx.y)).y, t = texture2D(uVel, v + vec2(0., uPx.y)).y;
    gl_FragColor = vec4(.5 * (r - l + t - b), 0., 0., 1.);
  }`),u=c(`void main() {
    float l = texture2D(uPrs, v - vec2(uPx.x, 0.)).x, r = texture2D(uPrs, v + vec2(uPx.x, 0.)).x;
    float b = texture2D(uPrs, v - vec2(0., uPx.y)).x, t = texture2D(uPrs, v + vec2(0., uPx.y)).x;
    gl_FragColor = vec4((l + r + b + t - texture2D(uAux, v).x) * .25, 0., 0., 1.);
  }`),f=c(`void main() {
    float l = texture2D(uPrs, v - vec2(uPx.x, 0.)).x, r = texture2D(uPrs, v + vec2(uPx.x, 0.)).x;
    float b = texture2D(uPrs, v - vec2(0., uPx.y)).x, t = texture2D(uPrs, v + vec2(0., uPx.y)).x;
    gl_FragColor = vec4(texture2D(uVel, v).xy - .5 * vec2(r - l, t - b), 0., 1.);
  }`),x=c(`
    float veil(vec2 p) {
      float a = sin(p.x * 3.1 + sin(p.y * 2.3 + uTime * .13) * 1.7) + sin(p.y * 4.2 - uTime * .11 + sin(p.x * 3.7 + uTime * .09) * 1.4);
      a += .5 * sin(p.x * 7.3 - p.y * 5.1 + uTime * .17 + 2. * sin(p.y * 6.1));
      return a * .4;
    }
    void main() {
      float k = texture2D(uInk, v - uDt * uPx * texture2D(uVel, v).xy).x;
      float goal = uMean * clamp(1. + uWisp * veil(v * vec2(1.5, 2.)), 0., 2.);
      k += (goal - k) * (1. - exp(-uDt * .42));
      for (int i = 0; i < ${Gs}; i++) k *= 1. - min(1., uDt * 30.) * uJet[i].w * bell(uJet[i].xy, 5.6);
      gl_FragColor = vec4(k, 0., 0., 1.);
    }`),S=c("uniform float uFill; void main() { gl_FragColor = vec4(uFill, 0., 0., 1.); }"),g=new Mn,m=new Wi(-1,1,1,-1,0,1),M=new ct(new Xt(2,2),d);M.frustumCulled=!1,g.add(M);let C=(R,A)=>{M.material=R,s.setRenderTarget(A),s.render(g,m)},w=[];return{get texture(){return r.a.texture},jet(R){w.length===Gs&&w.shift(),w.push({x:R,t:0})},reset(R){w.length=0,l.uFill.value=0;for(let A of[i,a])C(S,A.a),C(S,A.b);l.uFill.value=R,C(S,r.a),C(S,r.b),s.setRenderTarget(null)},step(R,A,_,b){l.uDt.value=R,l.uTime.value=A,l.uMean.value=_,l.uWisp.value=b;for(let D=w.length-1;D>=0;D--)w[D].t+=R,w[D].t>.17&&w.splice(D,1);for(let D=0;D<Gs;D++){let P=w[D];P?l.uJet.value[D].set(P.x,.965-P.t*1.3,185,1):l.uJet.value[D].set(0,0,0,0)}l.uVel.value=i.a.texture,C(h,o),l.uAux.value=o.texture,l.uInk.value=r.a.texture,C(d,i.b),i.swap(),l.uVel.value=i.a.texture,l.uAux.value=null,C(p,o),l.uAux.value=o.texture;for(let D=0;D<16;D++)l.uPrs.value=a.a.texture,C(u,a.b),a.swap();l.uPrs.value=a.a.texture,C(f,i.b),i.swap(),l.uVel.value=i.a.texture,C(x,r.b),r.swap(),s.setRenderTarget(null)},dispose(){for(let R of[i,r,a])R.a.dispose(),R.b.dispose();o.dispose()}}}var qn=3.4,fl=.34,Yt=2.96,is=.93,di=1.16,Rd=.895,Cd=.0755,Xc=6,md=9,gd=-4,L_=-2.2,D_=1.75,_d=.62,qc=-17.6,xd=-16.7,vd=[4.12,2.12],fi=7,yd=1.32,Yc=.41,Sd=12.8,Md=5.2,bd=1.9,$c=8,wd=14,ul=36,Ad=.115,Xn=(s,e,n)=>Math.min(n,Math.max(e,s)),Ws=(s,e,n)=>s+(e-s)*n,Td=s=>s*s*(3-2*s),N_=s=>()=>(s=s*16807%2147483647,(s-1)/2147483646),ss=s=>s.toFixed(4),pi=`
  #define TALL ${ss(qn)}
  #define FLOOR ${ss(fl)}
  #define LEVEL ${ss(Yt)}
  #define IN0 ${ss(Rd)}
  #define SLOPE ${ss(Cd)}
  uniform vec3 uWallA, uWallB, uFloor, uAccent, uShine;
  uniform float uLamp, uDark, uTime;
  // What the glass and the water mirror: the room, a tall window on the left, a narrow one
  // on the right, a lamp above and a soft light at the back.
  vec3 room(vec3 d) {
    vec3 c = mix(uFloor * .7, mix(uWallB, uWallA, clamp(d.y * 1.4, 0., 1.)), smoothstep(-.25, .15, d.y));
    float a = atan(d.x, d.z);
    float tall = smoothstep(-.4, -.27, d.y) * (1. - smoothstep(.5, .72, d.y));
    float w = smoothstep(.34, .25, abs(a + 1.08)) * tall;
    w += smoothstep(.1, .05, abs(a - 1.32)) * tall * .6;
    w += smoothstep(.75, .97, d.y) * .3;
    w += smoothstep(1.1, .4, abs(abs(a) - 3.14159)) * smoothstep(.3, .42, d.y) * (1. - smoothstep(.55, .72, d.y)) * .2;
    return c + vec3(1., .975, .94) * uLamp * w;
  }
  // The edge of a glass is light in a dark room and darker in a light one.
  vec3 edgeTone() { return mix(mix(uFloor * .5, uAccent, .25), mix(uWallA, vec3(1.), .58), uDark); }
  float fres(float c, float f0) { return f0 + (1. - f0) * pow(1. - clamp(c, 0., 1.), 5.); }
`,Un=`
#include <colorspace_fragment>
`,Hs={transparent:!0,premultipliedAlpha:!0,blending:so,blendEquation:oi,blendSrc:ro,blendDst:Ar,toneMapped:!1},Ed=[[is-.02,0],[is-.006,.03],[is,.09],[Ws(is,di,.25),qn*.25],[Ws(is,di,.5),qn*.5],[Ws(is,di,.75),qn*.75],[di-.002,qn-.05],[di-.012,qn-.01],[di-.03,qn],[di-.048,qn-.01],[di-.058,qn-.05],[di-.066,Yt]],dl=(s,e)=>new Hi(s.map(([n,i])=>new Re(n,i)),e),ns=s=>Rd+(s-fl)*Cd;function Pd(s,{onLand:e=()=>{},onLayout:n=()=>{}}={}){let i=matchMedia("(prefers-reduced-motion: reduce)"),r=new Fs({antialias:!0,alpha:!1,powerPreference:"low-power"});r.toneMapping=wn,r.autoClear=!0,s.append(r.domElement);let a=new Wt(40,1,.5,80),o=pd(r),l=N_(23),c=new Mn,h=new Mn,d=new Dt(8,8,{type:tn,samples:4,generateMipmaps:!0,minFilter:Ln,magFilter:Et}),p=new Dt(8,8,{type:tn,samples:4,minFilter:Et,magFilter:Et}),u={uWallA:{value:new Oe},uWallB:{value:new Oe},uFloor:{value:new Oe},uAccent:{value:new Oe},uShine:{value:new Oe},uLamp:{value:5},uDark:{value:1},uTime:{value:0}},f={...u,uInv:{value:new nt},uEye:{value:new U},uGlow:{value:0}},x=new ct(new Xt(2,2),new Tt({uniforms:f,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 vFar; uniform mat4 uInv; void main() { vec4 p = uInv * vec4(position.xy, 1., 1.); vFar = p.xyz / p.w; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:pi+`
      varying vec3 vFar; uniform vec3 uEye; uniform float uGlow;
      void main() {
        vec3 d = normalize(vFar - uEye);
        float tw = (${ss(qc)} - uEye.z) / min(d.z, -.001);
        vec3 w = uEye + d * tw;
        vec3 wall = mix(uWallB, uWallA, smoothstep(0., 9., w.y));
        float lit = exp(-(w.x * w.x * .8 + (w.y - 2.6) * (w.y - 2.6)) / 26.);
        wall += (uAccent * .17 * uDark + vec3(.05) * (1. - uDark)) * lit * (1. + uGlow * .9);
        vec3 c = wall;
        if (d.y < 0.) {
          vec3 f = uEye - d * (uEye.y / d.y);
          float pool = exp(-(f.x * f.x + (f.z + 1.) * (f.z + 1.)) / 34.);
          vec3 table = uFloor * (1. + pool * mix(.05, .55, uDark)) + uAccent * uDark * pool * .035 * (1. + uGlow * 2.);
          c = mix(table, wall, smoothstep(-5., ${ss(qc)}, f.z));
        }
        gl_FragColor = vec4(c, 1.);${Un}
      }`}));x.frustumCulled=!1,x.renderOrder=-10,c.add(x);let S=[];for(let ie=Xc;ie>=0;ie--)for(let fe=-md;fe<=md;fe++)ie===Xc&&fe||S.push({r:ie,c:fe,dx:fe?(l()-.5)*.5:0,dz:fe?(l()-.5)*.5:0});let g=S.length+fi*2,m=new ri(new Float32Array(g*3),3).setUsage(Li),M=`
    attribute vec3 aSort; varying vec3 vSort, vP, vN, vW;
    void main() {
      vSort = aSort; vP = position;
      vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.);
      vW = w.xyz; vN = normalize(mat3(instanceMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,C=pi+`
    varying vec3 vSort, vP, vN, vW;
    void haze(inout vec4 o) { o.rgb = mix(o.rgb, uWallB * o.a, vSort.z); o *= vSort.y; }`,w=C+`
    void main() {
      vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
      if (!gl_FrontFacing) N = -N;
      float c = dot(N, V), F = fres(c, .04), side = 1. - clamp(c, 0., 1.);
      vec3 mirror = room(reflect(-V, N)) * F;
      float wet = step(FLOOR - .02, vP.y) * step(vP.y, LEVEL) * (gl_FrontFacing ? 1. : 0.);
      float foot = 1. - step(FLOOR - .02, vP.y);
      vec3 pale = edgeTone();
      vec4 ink = vec4(vec3(.003, .004, .007) + uAccent * .035 * side * side, 1.);
      float up = smoothstep(FLOOR, LEVEL, vP.y);
      float a = mix(.3, .62, side * side);
      vec3 tint = mix(mix(uWallA, uAccent, .2 + .3 * side * side) * (.8 + .14 * up), (uShine * 1.5 + pale * .3) * (.675 + .6 * up + 1.2 * side * side), uDark);
      vec4 clear = vec4(tint * a, a);
      vec4 glass = vec4(pale * side * side * .4, .05 + .4 * side * side);
      vec4 base = vec4(mix(uFloor, pale, .22 + .4 * smoothstep(.1, .0, abs(vP.y - .1))) * mix(1., .55, vSort.x), 1.) * .8;
      vec4 o = mix(glass, mix(clear, ink, vSort.x), wet);
      o = mix(o, base, foot * (gl_FrontFacing ? 1. : 0.));
      o.rgb += mirror;
      o.a = min(1., o.a + F * .5);
      haze(o);
      gl_FragColor = o;${Un}
    }`,R=C+`
    void main() {
      vec3 V = normalize(cameraPosition - vW);
      float F = fres(V.y, .02);
      vec3 mirror = room(reflect(-V, vec3(0., 1., 0.))) * F;
      vec4 o = mix(vec4(uShine * .9, .3), vec4(.012, .016, .024, 1.), vSort.x);
      o.rgb += mirror; o.a = min(1., o.a + F);
      haze(o);
      gl_FragColor = o;${Un}
    }`,A=dl(Ed,28);A.setAttribute("aSort",m);let _=dl([[ns(Yt),Yt],[.001,Yt]],28);_.setAttribute("aSort",m);let b=(ie,fe,ve,we)=>{let Je=new kn(ie,new Tt({...Hs,uniforms:u,vertexShader:M,fragmentShader:fe,side:ve}),g);return Je.frustumCulled=!1,Je.renderOrder=we,c.add(Je),Je},D=new Xt(1,1);D.setAttribute("aSort",m);let P=new kn(D,new Tt({...Hs,uniforms:u,depthWrite:!1,vertexShader:"attribute vec3 aSort; varying vec3 vSort; varying vec2 vUv; void main() { vSort = aSort; vUv = uv * 2. - 1.; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:pi+`
      varying vec3 vSort; varying vec2 vUv;
      void main() {
        float r = length(vUv), s = smoothstep(1., .25, r);
        vec4 dark = vec4(vec3(0.), s * s * mix(.3, .55, uDark) * (1. - vSort.z * .8));
        vec4 lit = vec4(uShine * 1.1 + uAccent * .12, 0.) * exp(-r * r * 3.2) * smoothstep(1., .6, r) * mix(.12, .62, uDark);
        gl_FragColor = mix(lit, dark, vSort.x) * vSort.y;${Un}
      }`}),g);P.frustumCulled=!1,P.renderOrder=-5,c.add(P);let O=b(A,w,Nt,1),k=b(_,R,gn,2),V=b(A,w,gn,3);O.material.depthWrite=!1;let I=vd.map(ie=>{let fe=new ln,ve=fi*yd+.5,we=new ct(new Ai(ve,.13,1.25),new Tt({uniforms:u,toneMapped:!1,vertexShader:"varying vec3 vN, vP; void main() { vN = normal; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:pi+`varying vec3 vN, vP; void main() {
        vec3 c = mix(mix(uWallA, uFloor, .35), vec3(1.), mix(.62, .13, uDark));
        gl_FragColor = vec4(c * (vN.y > .5 ? 1.25 : .86 + .5 * smoothstep(-.02, .065, vP.y) * step(.5, vN.z)), 1.);${Un} }`})),Je=new ct(new Xt(ve+.8,1.5),new Tt({...Hs,uniforms:u,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:pi+`varying vec2 vUv; void main() {
        float s = smoothstep(0., 1., vUv.y) * smoothstep(0., .08, vUv.x) * smoothstep(1., .92, vUv.x);
        gl_FragColor = vec4(vec3(0.), s * s * mix(.16, .34, uDark));${Un} }`}));return Je.position.set(.1,-.8,-.6),Je.renderOrder=-4,fe.add(Je,we),fe.position.set(0,ie-.065,xd),c.add(fe),fe}),$={uRoom:{value:d.texture},uSize:{value:new Re(1,1)},uBlur:{value:1}},Q=new ct(new Xt(2,2),new Tt({uniforms:{...u,...$},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:pi+`
      varying vec2 vUv; uniform sampler2D uRoom; uniform vec2 uSize; uniform float uBlur;
      void main() {
        vec3 c = texture2D(uRoom, vUv).rgb * 2.; float s = 2.;
        for (int i = 0; i < 14; i++) {
          float a = float(i) * 2.39996, r = sqrt((float(i) + .5) / 14.) * uBlur;
          c += texture2D(uRoom, vUv + vec2(cos(a), sin(a)) * r / uSize).rgb; s += 1.;
        }
        gl_FragColor = vec4(c / s, 1.);${Un}
      }`}));Q.frustumCulled=!1,Q.renderOrder=-20,h.add(Q);let W=new Mn,oe=new ct(new Xt(2,2),new Tt({uniforms:{uPicture:{value:p.texture}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D uPicture;
      void main() {
        gl_FragColor = vec4(texture2D(uPicture, vUv).rgb, 1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 200.; // no stripes in soft shades
      }`}));oe.frustumCulled=!1,W.add(oe);let Z=`
    varying vec3 vP, vN, vCam; uniform mat4 uAll;
    void main() { vP = position; vN = normal; vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,ne=pi+`
    varying vec3 vP, vN, vCam;
    uniform mat4 uAll; uniform sampler2D uRoom; uniform float uClear, uLit, uShow;
    vec3 behind(vec3 p, float lod) {
      vec4 q = uAll * vec4(p, 1.);
      return textureLod(uRoom, clamp(q.xy / q.w * .5 + .5, .003, .997), lod).rgb;
    }`,se=Array.from({length:$c},()=>new mt(0,0,99,0)),Ce=ne+`
    uniform sampler2D uInk; uniform float uMean, uFlat; uniform vec4 uHit[${$c}];
    float inkAt(vec3 p) {
      float r = IN0 + (p.y - FLOOR) * SLOPE;
      vec2 uv = vec2(p.x / r * .5 + .5, (p.y - FLOOR) / (LEVEL - FLOOR));
      float k = texture2D(uInk, clamp(uv, .01, .99)).x;
      k = mix(k, uMean, .14 * smoothstep(.3, .95, abs(p.z) / r));
      return max(0., mix(k, uMean, uFlat));
    }
    vec3 ripple(vec2 p) {
      vec2 g = vec2(0.);
      float rim = IN0 + (LEVEL - FLOOR) * SLOPE;
      for (int i = 0; i < ${$c}; i++) {
        float t = uHit[i].z;
        if (t > 3.) continue;
        vec2 q = p - uHit[i].xy;
        float r = length(q) + 1e-4, a = uHit[i].w * exp(-t * 2.1) * smoothstep(0., .05, t);
        float w = r - 1.35 * t, b = 2. * rim - r - 1.35 * t;
        g += q / r * a * (cos(w * 23.) * exp(-w * w * 22.) - .7 * cos(b * 23.) * exp(-b * b * 22.));
      }
      return normalize(vec3(-g.x, 1., -g.y));
    }
    void main() {
      vec3 rd = normalize(vP - vCam);
      bool top = vP.y > LEVEL - .004;
      vec3 N = top ? ripple(vP.xz) : normalize(vec3(vP.x, -SLOPE * length(vP.xz), vP.z));
      vec3 d = refract(rd, N, 1. / 1.33);
      // how far the light goes through the water, and where it comes out
      float r0 = IN0 + (vP.y - FLOOR) * SLOPE;
      float a = dot(d.xz, d.xz) - SLOPE * SLOPE * d.y * d.y, b = dot(vP.xz, d.xz) - SLOPE * r0 * d.y, c = dot(vP.xz, vP.xz) - r0 * r0;
      float t = (-b + sqrt(max(b * b - a * c, 0.))) / a;
      bool low = false;
      if (d.y < 0.) { float tb = (FLOOR - vP.y) / d.y; if (tb < t) { t = tb; low = true; } }
      vec3 e = vP + d * t;
      float k = 0.;
      for (int i = 0; i < 10; i++) k += inkAt(vP + d * t * (float(i) + .5) / 10.);
      k = k / 10. * mix(.55, 1., clamp(t / (2. * r0), 0., 1.));
      vec3 T = exp(-6.2 * k * vec3(1.14, 1., .84));
      vec3 M = low ? vec3(0., -1., 0.) : normalize(vec3(e.x, 0., e.z));
      vec3 out2 = refract(d, -M, 1.33);
      if (dot(out2, out2) < .1) out2 = reflect(d, -M);
      vec3 seen = behind(e + out2 * (low ? 1.2 : 6.), 1.5);
      float h = clamp((vP.y - FLOOR) / (LEVEL - FLOOR), 0., 1.);
      float side = 1. - clamp(-dot(rd, N), 0., 1.);
      // Light from the back fills clear water; ink swallows it.
      float beam = exp(-vP.x * vP.x * 1.5);
      vec3 light = uShine * (.3 + .5 * beam * (.35 + .65 * h) + .5 * smoothstep(.16, .0, h) + 1.1 * pow(side, 3.)) * (1. + 1.8 * uLit);
      light *= 1. + 1.3 * clamp(uMean - k, 0., 1.) * uMean;
      vec3 col = (seen * 1.12 + light) * T;
      col += (vec3(.0022, .003, .0055) + uAccent * .03 * pow(side, 3.)) * (1. - T);
      float F = fres(-dot(rd, N), top ? .02 : .03);
      col = mix(col, room(reflect(rd, N)), top ? F : F * .2);
      if (top) { // the thin bright edge where the water touches the glass
        float edge = smoothstep(r0 - .07, r0 - .005, length(vP.xz));
        col += mix(uWallA, vec3(1.), .5) * edge * .22;
      }
      gl_FragColor = vec4(col, 1.) * uShow;${Un}
    }`,ke=ne+`
    void main() {
      vec3 V = normalize(vCam - vP), N = normalize(vN);
      if (!gl_FrontFacing) N = -N;
      float c = dot(N, V), F = fres(c, .045), side = 1. - clamp(c, 0., 1.);
      vec3 pale = edgeTone();
      vec4 o = vec4(pale * (.003 + .42 * pow(side, 5.)), .5 * pow(side, 3.5));
      if (vP.y < FLOOR && gl_FrontFacing) { // the thick bottom works like a lens
        vec3 seen = behind(vec3(-vP.x * .9, vP.y * .3 + .05, -1.6), 1.);
        seen = seen * mix(.42, 1., uClear) + uShine * uClear * .55;
        float line = smoothstep(.035, .0, abs(vP.y - .285)) * .55 + smoothstep(.04, .0, abs(vP.y - .06)) * .4;
        seen += pale * line * mix(.35, .8, uClear);
        o = vec4(seen, 1.);
      }
      if (vP.y > TALL - .05) o += vec4(pale * .16, .12);
      o.rgb += room(reflect(-V, N)) * F * (gl_FrontFacing ? .8 : .6);
      o.a = min(1., o.a + F * .35);
      gl_FragColor = o * uShow;${Un}
    }`,j=dl(Ed,96),ge=dl([[ns(fl),fl],[ns(1.2),1.2],[ns(2.1),2.1],[ns(Yt),Yt],[ns(Yt)*.66,Yt],[ns(Yt)*.33,Yt],[5e-4,Yt]],96);function Me(ie){let fe={...u,uRoom:$.uRoom,uInk:{value:null},uHit:{value:se},uAll:{value:new nt},uMean:{value:1},uFlat:{value:1},uClear:{value:0},uLit:{value:0},uShow:{value:1},uGround:{value:1}},ve=new ln,we=(rt,$t,Tn,mi)=>{let on=new ct(rt,new Tt({...Hs,uniforms:fe,vertexShader:Z,fragmentShader:$t,side:Tn,depthTest:!1,depthWrite:!1}));on.frustumCulled=!1,on.renderOrder=ie+mi,ve.add(on)},Je=new ct(new Xt(8,5),new Tt({...Hs,uniforms:fe,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vG; void main() { vG = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:pi+`
        varying vec2 vG; uniform float uClear, uGround, uLit, uShow;
        void main() {
          vec2 p = vG;
          float near = smoothstep(1.55, .72, length(p * vec2(1., 1.12)));
          vec2 q = vec2(dot(p, normalize(vec2(1., -.42))), dot(p, normalize(vec2(.42, 1.))));
          float fall = smoothstep(1.15 + q.x * .1, .25, abs(q.y)) * smoothstep(-.4, .5, q.x) * smoothstep(3.7, .4, q.x);
          float dark = max(near * .8, fall * .62) * mix(.55, .85, uDark) * mix(1., .42, uClear);
          float spot = exp(-q.y * q.y * 5.5) * smoothstep(.7, 1.3, q.x) * smoothstep(3.1, 1.3, q.x);
          spot += .8 * exp(-pow(abs(abs(q.y) - .62 + q.x * .13), 2.) * 90.) * smoothstep(.8, 1.2, q.x) * smoothstep(3., 1.4, q.x);
          vec3 light = (uShine * 1.7 + vec3(.05)) * spot * uClear * uClear * (1. + 1.5 * uLit);
          gl_FragColor = vec4(light, dark) * uGround * uShow;${Un}
        }`}));return Je.rotation.x=-Math.PI/2,Je.frustumCulled=!1,Je.renderOrder=ie,ve.add(Je),we(j,ke,Nt,1),we(ge,Ce,gn,2),we(j,ke,gn,4),h.add(ve),{g:ve,u:fe}}let Se=Me(20),ue=Me(10);ue.g.visible=!1;let Ge=new Ti(1,20,14),it=new kn(Ge,new Tt({...Hs,uniforms:{...u,...$},depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vN, vW; varying vec4 vC; void main() { vec4 w = instanceMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(instanceMatrix) * normal); vC = projectionMatrix * viewMatrix * w; gl_Position = vC; }",fragmentShader:pi+`
      varying vec3 vN, vW; varying vec4 vC; uniform sampler2D uRoom;
      void main() {
        vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
        float c = clamp(dot(N, V), 0., 1.);
        vec2 uv = vC.xy / vC.w * .5 + .5 - N.xy * vec2(.05, .07);
        vec3 col = textureLod(uRoom, clamp(uv, 0., 1.), 1.).rgb * mix(1., 1.25, uDark) + uShine * (.9 + 1.2 * smoothstep(.2, -.9, N.y));
        col = mix(col, uAccent, .5 * (1. - uDark));
        col = mix(col, mix(uAccent * .5, vec3(.95), uDark), pow(1. - c, mix(1.3, 2.2, uDark)) * mix(.9, .7, uDark));
        col += room(reflect(-V, N)) * fres(c, .06);
        col += vec3(1.) * smoothstep(.9, .97, dot(N, normalize(vec3(-.45, .62, .64))));
        gl_FragColor = vec4(col, 1.);${Un}
      }`}),wd+ul+1);it.instanceMatrix.setUsage(Li),it.frustumCulled=!1,it.renderOrder=23,h.add(it);let Ie=0,tt=0,Fe=1,Xe=0,ot=1,ut=0,Rt=0,dt=0,Ut=0,gt=0,xt=null,Ft=0,wt=[],F=[],Pt=[],st=Yt+1.45,$e={x:0,z:0,from:-1/0,shake:0},pe=0,St=-1/0,Te={x:0,y:0,tx:0,ty:0},Be=ie=>ie>=1?0:-Math.log(.002+.998*Math.pow(Xn(ie,0,1),1.9))/6.2146;function T(ie,{instant:fe=!1}={}){Xe=pe=ie;for(let ve of wt)ve.p=Math.min(ve.p,ie);for(let ve=0;ve<Pt.length;ve++)Pt[ve]=Math.min(Pt[ve],ie);fe&&(ot=Be(ie),ut=1-Math.min(1,ot*2.4),o.reset(ot)),ft()}function v(ie){ft(),St=performance.now(),xt?Pt.push(ie):B(ie)}function B(ie){wt.length===wd&&re(wt.shift()),wt.push({x:$e.x,z:$e.z,y:st,v:.6,p:ie,r:Ad}),pe=ie,$e.x=(Math.random()-.5)*.3,$e.z=(Math.random()-.5)*.26,$e.from=St}function re(ie){Xe=Math.max(Xe,ie.p),o.jet(.5+ie.x*.42);let fe=se[0];for(let ve of se)ve.z>fe.z&&(fe=ve);if(fe.set(ie.x,ie.z,0,.62),Ft=1,!i.matches){for(let ve=0;ve<5;ve++){let we=Math.random()*6.28,Je=.35+Math.random()*.5;F.length===ul&&F.shift(),F.push({x:ie.x+Math.cos(we)*.09,z:ie.z+Math.sin(we)*.09,y:Yt,vx:Math.cos(we)*Je,vz:Math.sin(we)*Je,vy:1.5+Math.random()*1.3,r:.018+Math.random()*.022})}F.push({x:ie.x,z:ie.z,y:Yt-.05,vx:0,vz:0,vy:2.5,r:.045,wait:.09}),F.length>ul&&F.splice(0,F.length-ul)}e()}let te=ie=>{let fe=Math.min(ie,fi*2-1),ve=fe<fi?0:1;return new U((fe%fi-(fi-1)/2)*yd,vd[ve],xd)};function de(ie,fe=()=>{}){xt||(ft(),dt=0,[Se,ue]=[ue,Se],Se.u.uMean.value=1,Se.u.uFlat.value=1,Se.u.uClear.value=0,Se.u.uLit.value=0,ue.u.uMean.value=0,ue.u.uFlat.value=1,ue.u.uClear.value=1,Se.g.children.forEach(ve=>{ve.renderOrder=ve.renderOrder%10+20}),ue.g.children.forEach(ve=>{ve.renderOrder=ve.renderOrder%10+10}),Se.g.visible=ue.g.visible=!0,xt={t:0,to:te(ie-1),cleared:ie,done:fe,quick:i.matches},I[1].visible=ie>fi,Xe=pe=0,$e.from=-1/0,X())}let he=new nt,J=new en,L=new en().setFromAxisAngle(new U(1,0,0),-Math.PI/2),Y=new U,E=new U;function X(){S.forEach((ie,fe)=>{let ve=ie.c===0?ie.r-gt:ie.r,we=ie.c===0?ie.r===Xc?gt:ie.r===0&&xt?0:1:1,Je=gd+L_*ve+ie.dz,rt=ie.c*D_+ie.dx;E.setScalar(_d),he.compose(Y.set(rt,0,Je),J,E);for(let $t of[O,k,V])$t.setMatrixAt(fe,he);he.compose(Y.set(rt+.18,.004,Je+.1),L,E.set(2.5,2.1,1)),P.setMatrixAt(fe,he),m.setXYZ(fe,1,we,Xn((-Je-4)/15,0,1)*.5)});for(let ie=0;ie<fi*2;ie++){let fe=S.length+ie,ve=te(ie);he.compose(ve,J,E.setScalar(Yc));for(let we of[O,k,V])we.setMatrixAt(fe,he);he.compose(Y.set(ve.x,ve.y+.72,qc+.05),J,E.set(3.1,3.4,1)),P.setMatrixAt(fe,he),m.setXYZ(fe,0,ie<Ut?1:0,0)}for(let ie of[O,k,V,P])ie.instanceMatrix.needsUpdate=!0;m.needsUpdate=!0}function H(ie){let fe=xt,ve=fe.quick?.35:1.35,we=fe.quick?0:.55,Je=fe.quick?.35:1.05;fe.t+=ie;let rt=Td(Xn(fe.t/ve,0,1)),$t=Td(Xn((fe.t-we)/Je,0,1)),Tn=1-rt,mi=fe.to.x*.35;ue.g.position.set(2*Tn*rt*mi+rt*rt*fe.to.x,2*Tn*rt*5.4+rt*rt*fe.to.y,2*Tn*rt*-4+rt*rt*fe.to.z),ue.g.scale.setScalar(Ws(1,Yc,rt)),ue.u.uGround.value=Xn(1-rt*7,0,1),ue.u.uLit.value=.5*(1-rt),Se.g.position.set(0,0,gd*(1-$t)),Se.g.scale.setScalar(Ws(_d,1,$t)),Se.u.uGround.value=Ws(.35,1,$t),gt=$t,rt>=1&&Ut<fe.cleared&&(Ut=fe.cleared,ue.g.visible=!1),rt>=1&&$t>=1&&(xt=null,gt=0,ot=1,ut=0,o.reset(1),fe.done(),Pt.splice(0).forEach((qr,Yr)=>K.push({t:Ie+Yr*.07,p:qr}))),X()}let K=[];function ee(ie){Ie+=ie,u.uTime.value=Ie;for(let ve=K.length-1;ve>=0;ve--)K[ve].t<=Ie&&B(K.splice(ve,1)[0].p);xt&&H(ie);for(let ve=wt.length-1;ve>=0;ve--){let we=wt[ve];we.v+=34*ie,we.y-=we.v*ie,we.y<=Yt&&(wt.splice(ve,1),re(we))}for(let ve=F.length-1;ve>=0;ve--){let we=F[ve];if(we.wait>0){we.wait-=ie;continue}we.vy-=13*ie,we.x+=we.vx*ie,we.y+=we.vy*ie,we.z+=we.vz*ie,we.y<Yt-.02&&we.vy<0&&F.splice(ve,1)}for(let ve of se)ve.z+=ie;let fe=Be(Xe);ot+=(fe-ot)*(1-Math.exp(-ie*2.2)),Xe>=1&&ot<.004&&(ot=0),ut+=(Math.exp(-ot*5)-ut)*(1-Math.exp(-ie*5)),Rt+=(dt-Rt)*(1-Math.exp(-ie*2.4)),dt*=Math.exp(-ie*.5),Ft*=Math.exp(-ie*5),$e.shake*=Math.exp(-ie*7),o.step(Math.min(ie,1/50),Ie,ot,.95*Xn(1.25-ot*1.25,0,1)),Te.x+=(Te.tx-Te.x)*(1-Math.exp(-ie*4)),Te.y+=(Te.ty-Te.y)*(1-Math.exp(-ie*4))}let ce=new nt;function Ee(ie,fe){a.position.set(ie,Md+fe,Sd),a.lookAt(0,bd,0),a.updateMatrixWorld(!0)}function Ve(){let ie=i.matches?0:Math.sin(Ie*.35)*.12*Fe;Ee(Te.x+ie,Te.y),f.uEye.value.copy(a.position),ce.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),f.uInv.value.copy(ce).invert(),f.uGlow.value=Rt+ut*.35;let fe=Se.u;xt||(fe.uFlat.value=0,fe.uMean.value=ot,fe.uClear.value=ut,fe.uLit.value=Rt+Ft*.1,fe.uGround.value=1,Se.g.position.set(0,0,0),Se.g.scale.setScalar(1)),fe.uInk.value=ue.u.uInk.value=o.texture;for(let we of[Se,ue])we.g.updateMatrixWorld(!0),we.u.uAll.value.multiplyMatrices(ce,we.g.matrixWorld);let ve=0;for(let we of wt){let Je=we.r,rt=1+Math.min(.5,we.v*.03);he.compose(Y.set(we.x,we.y,we.z),J,E.set(Je/Math.sqrt(rt),Je*rt,Je/Math.sqrt(rt))),it.setMatrixAt(ve++,he)}for(let we of F)we.wait>0||(he.compose(Y.set(we.x,we.y,we.z),J,E.setScalar(we.r)),it.setMatrixAt(ve++,he));if(!xt&&pe<1){let we=Xn((performance.now()-$e.from)/750,0,1),Je=Ad*Math.cbrt(we)*(1+.18*Math.sin(Math.PI*Xn((we-.93)/.07,0,1))),rt=i.matches?0:1;we>0&&(he.compose(Y.set($e.x+rt*Math.sin(Ie*42)*.07*$e.shake,st+rt*Math.sin(Ie*1.9)*.025*Fe,$e.z),J,E.set(Je*.94,Je*1.08,Je*.94)),it.setMatrixAt(ve++,he))}it.count=ve,it.instanceMatrix.needsUpdate=!0,r.setRenderTarget(d),r.render(c,a),r.setRenderTarget(p),r.render(h,a),r.setRenderTarget(null),r.render(W,a)}let le=0,Ue=0,He=!1,xe=25;function lt(ie){if(le=0,He)return;let fe=Math.min(.05,Ue?(ie-Ue)/1e3:1/60);Ue=ie;let ve=Math.max(1,Math.round(fe*60));for(let Je=0;Je<ve;Je++)ee(fe/ve);let we=(ie-tt)/1e3;Fe=Xn((xe-we)/5,0,1),Ve(),(we<xe+3||xt)&&(le=requestAnimationFrame(lt))}function ft(){tt=performance.now(),!le&&!He&&(Ue=0,le=requestAnimationFrame(lt))}function vn(){let ie=s.clientWidth,fe=s.clientHeight;if(!ie||!fe)return;let ve=getComputedStyle(s),we=parseFloat(ve.getPropertyValue("--pad-top"))||0,Je=parseFloat(ve.getPropertyValue("--pad-bottom"))||0,rt=Math.min((fe-we-Je)/5.72,ie*.98/4.9,125),$t=Math.hypot(Sd,Md-bd);a.aspect=ie/fe,a.fov=2*Math.atan(fe/(2*rt*$t))*180/Math.PI,a.clearViewOffset(),a.updateProjectionMatrix(),Ee(0,0);let Tn=Xr=>(1-Xr.project(a).y)*fe/2,mi=fe-Je-Tn(new U(0,0,is));a.setViewOffset(ie,fe,0,-mi,ie,fe),a.updateProjectionMatrix();let on=Math.min(2,Math.max(1,Math.sqrt(3e6/(ie*fe))));r.setPixelRatio(on),r.setSize(ie,fe),d.setSize(ie,fe),p.setSize(Math.round(ie*on),Math.round(fe*on)),$.uSize.value.set(ie,fe),$.uBlur.value=Xn(rt*.021,1,2.6),n({shelf:Tn(te(0).add(new U(0,qn*Yc,0)))}),ft()}let $s=new ResizeObserver(vn);$s.observe(s);function as({bg1:ie,bg2:fe,accent:ve,dark:we}){u.uWallA.value.set(ie),u.uWallB.value.set(fe),u.uAccent.value.set(ve),u.uDark.value=we?1:0,u.uFloor.value.set(we?ie:fe).multiplyScalar(we?.8:.86),u.uLamp.value=we?4.6:3.4,u.uShine.value.set(ve).lerp(new Oe(1,1,1),we?.3:.8).multiplyScalar(we?.42:.12),ft()}function Wr(ie){Ut=ie,I[1].visible=ie>fi,X(),ft()}return as({bg1:"#0f2238",bg2:"#173655",accent:"#7cc0f5",dark:!0}),Wr(0),T(0,{instant:!0}),vn(),{set:T,drop:v,next:de,shelf:Wr,setTheme:as,resize:vn,wake:ft,tooSoon(){$e.shake=1,ft()},finish(){dt=1.6,ft()},get moving(){return!!xt},look(ie,fe){i.matches||(Te.tx=ie*.75,Te.ty=-fe*.35),ft()},pause(){He=!0,cancelAnimationFrame(le),le=0},resume(){He=!1,ft()},destroy(){He=!0,cancelAnimationFrame(le),$s.disconnect(),o.dispose(),d.dispose(),p.dispose(),r.dispose(),r.domElement.remove()}}}function Id(s){let e=Ae("tbGlass"),n=Ae("tbVoice");ld();let i=rl(()=>Pd(Ae("tbGlassStage"),{onLand:()=>{ae.sound&&td(ae.read)},onLayout:({shelf:p})=>e.style.setProperty("--shelf",p+"px")}),e),r=0,a=0,o=qt(),l=ae.glasses;function c(p){let u=ae.drops>=Nn;e.classList.toggle("done",u),Ae("tbDrops").textContent=Ht(ae.drops),Ae("tbDropsOf").textContent=`/ ${Ht(Nn)}`,Ae("tbBar").style.width=100*ae.drops/Nn+"%",Ae("tbDropHint").hidden=ae.drops+ae.glasses>0,Ae("tbKept").textContent=rn("tbGlasses",{n:Ht(l)}),Ae("tbKept").hidden=l===0,Ae("tbAll").textContent=Ht(ad()),o=qt(),Ae("tbDayWord").textContent=os().today,Ae("tbDay").textContent=Ht(Wn(o));let f=zs(Wn(o));Ae("tbDayMedal").dataset.medal!==(f?.id||"")&&(Ae("tbDayMedal").dataset.medal=f?.id||"",Ae("tbDayMedal").innerHTML=f?ll(f.id):""),p&&kr(Ae("tbDrops")),Di()}function h(){n.classList.contains("talking")&&performance.now()<a||(a=performance.now()+2500,n.classList.add("talking"),sd(()=>n.classList.remove("talking")))}function d(){kc(),n.classList.remove("talking")}return n.setAttribute("aria-pressed",String(ae.read)),n.addEventListener("click",()=>{ae.read=!ae.read,n.setAttribute("aria-pressed",String(ae.read)),ae.read?h():d(),Di()}),Ae("tbToday").addEventListener("click",fd),setInterval(()=>{o!==qt()&&(Vr(),c(),s())},5e3),i.shelf(ae.glasses),i.set(ae.drops/Nn,{instant:!0}),c(),{scene:i,show:c,canUndo:()=>ae.drops>0&&Wn(qt())>0,count(p){if(ae.drops>=Nn){kr(Ae("tbNext"));return}let u=performance.now();if(u<r){i.tooSoon();return}r=u+750,e.classList.add("wait"),setTimeout(()=>e.classList.remove("wait"),750),ae.drops++;let f=qt();ae.days[f]=Wn(f)+1,i.drop(ae.drops/Nn);let x=ae.drops===Nn;sl(p,x?[20,70,20,70,40]:9),c(!0),ae.read&&h(),x&&i.finish(),!cd(Wn(f))&&(ae.sound&&x?il(!0):ae.sound&&ae.drops%100===0&&nd())},undo(){let p=qt();ae.drops===0||!Wn(p)||Hr()||(ae.drops--,--ae.days[p]||delete ae.days[p],Vr(),i.set(ae.drops/Nn),c())},restart(){i.moving||(ae.drops=0,i.set(0,{instant:!0}),c())},next(){ae.drops<Nn||i.moving||(ae.glasses++,ae.drops=0,c(),s(),i.next(ae.glasses,()=>{l=ae.glasses,c()}),i.moving||(l=ae.glasses,c()))},leave(){d(),Vr()},theme:p=>i.setTheme(p)}}var $n=Ae("tasbih"),qs=Ae("tbMenu"),U_={beads:od,glass:()=>Id(rs)},Ld={beads:Ae("tbBeads"),glass:Ae("tbGlass")},Yn={},bt=()=>Yn[ae.page],Xs=!1;function rs(){Ae("tbUndo").disabled=!bt()||!bt().canUndo()}function Nd(){let s=getComputedStyle($n),e=a=>s.getPropertyValue(a).trim(),[n,i,r]=(s.color.match(/[\d.]+/g)||[255,255,255]).map(Number);return{bg1:e("--bg1"),bg2:e("--bg2"),accent:e("--accent"),dark:n*.3+i*.59+r*.11>140}}new MutationObserver(()=>{for(let s of Object.values(Yn))s.theme(Nd())}).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});function Ud(){let s=$n.clientHeight;s&&($n.classList.toggle("low",s<610),$n.classList.toggle("lowest",s<490))}new ResizeObserver(Ud).observe($n);function Fd(s){s!==ae.page&&bt()&&(bt().leave(),bt().scene.pause()),ae.page=s;for(let e in Ld)Ld[e].hidden=e!==s;$n.dataset.page=s;for(let e of Ae("tbSwitch").children)e.setAttribute("aria-pressed",String(e.dataset.page===s));Ud(),Yn[s]||(Yn[s]=U_[s]()),bt().theme(Nd()),bt().show(),bt().scene.resume(),bt().scene.resize(),rs(),Zr()}function Dd(s){tl(),bt()&&bt().count(s),rs()}function Od(){bt()&&bt().undo(),rs()}function Ys(s){qs.hidden=!s,Ae("tbMore").setAttribute("aria-expanded",String(s))}for(let s of $n.querySelectorAll(".tb-stage"))s.addEventListener("pointerdown",e=>{if(e.button===0){if(!qs.hidden)return Ys(!1);Dd(e.pointerType==="touch")}}),s.addEventListener("click",e=>{tl(),e.detail===0&&Dd()}),s.addEventListener("keydown",e=>{e.repeat&&(e.key===" "||e.key==="Enter")&&e.preventDefault()});document.addEventListener("keydown",s=>{!Xs||Hr()||document.querySelector(".modal:not([hidden])")||(s.key==="Escape"&&!qs.hidden&&(Ys(!1),Ae("tbMore").focus()),s.key==="Backspace"&&!s.repeat&&Od())});$n.addEventListener("pointermove",s=>{if(!bt()||s.pointerType==="touch")return;let e=$n.getBoundingClientRect();bt().scene.look((s.clientX-e.left)/e.width*2-1,(s.clientY-e.top)/e.height*2-1)});$n.addEventListener("pointerleave",()=>{bt()&&bt().scene.look(0,0)});Ae("tbSwitch").addEventListener("click",s=>{let e=s.target.closest("[data-page]");e&&e.dataset.page!==ae.page&&(Ys(!1),Fd(e.dataset.page))});Ae("tbNext").addEventListener("click",()=>{tl(),Yn.glass&&Yn.glass.next(),rs(),Ae("tbGlassStage").focus({preventScroll:!0})});Ae("tbUndo").addEventListener("click",Od);function Zc(){for(let s of qs.querySelectorAll("[data-set]"))s.setAttribute("aria-pressed",String(ae[s.dataset.set]===s.dataset.value));Ae("tbSound").setAttribute("aria-checked",String(ae.sound))}Ae("tbMore").addEventListener("click",()=>Ys(qs.hidden));Ae("tbRestart").addEventListener("click",()=>{bt()&&bt().restart(),rs(),Ys(!1)});Ae("tbSound").addEventListener("click",()=>{ae.sound=!ae.sound,Zc(),Di(),ae.sound&&nl()});qs.addEventListener("click",s=>{let e=s.target.closest("[data-set]");if(!e)return;let{set:n,value:i}=e.dataset;ae[n]!==i&&(ae[n]=i,n==="beads"&&Yn.beads&&Yn.beads.scene.setBeads(i),n==="mode"&&Yn.beads&&Yn.beads.restart(),Zc(),rs(),Di())});Zc();window.tasbihOnView=s=>{let e=s==="tasbih";if(e!==Xs){if(Xs=e,Xs){Fd(ae.page);return}Ys(!1),bt()&&(bt().leave(),bt().scene.pause())}};window.tasbihOnState=()=>{Xs&&bt().show(),dd()};document.addEventListener("visibilitychange",()=>{Xs&&bt().scene[document.hidden?"pause":"resume"]()});window.tasbihOnView(currentView);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
