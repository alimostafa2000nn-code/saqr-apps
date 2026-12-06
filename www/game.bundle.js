(()=>{var vm=Object.defineProperty;var Mm=(i,e)=>{for(var t in e)vm(i,t,{get:e[t],enumerable:!0})};var Bd=0,Gc=1,zd=2;var ho=1,Fa=2,Qs=3,Kn=0,Ht=1,En=2,as=0,er=1,Vc=2,Wc=3,Xc=4,kd=5;var ls=100,Hd=101,Gd=102,Vd=103,Wd=104,Xd=200,qd=201,Yd=202,Kd=203,qc=204,Yc=205,Zd=206,Jd=207,$d=208,jd=209,Qd=210,ef=211,tf=212,nf=213,sf=214,da=0,fa=1,pa=2,Us=3,ma=4,ga=5,_a=6,xa=7,fo=0,rf=1,of=2,Zn=0,Kc=1,Zc=2,Jc=3,$c=4,jc=5,Qc=6,eu=7,Cc="attached",af="detached",tu=300,cs=301,tr=302,Oa=303,Ba=304,Vn=1e3,bn=1001,Fs=1002,St=1003,za=1004;var us=1005;var Rt=1006,nr=1007;var An=1008;var hn=1009,nu=1010,iu=1011,ir=1012,ka=1013,zn=1014,xn=1015,kn=1016,Ha=1017,Ga=1018,hs=1020,su=35902,ru=35899,ou=1021,au=1022,Rn=1023,ui=1026,xi=1027,Va=1028,Wa=1029,Fi=1030,Xa=1031;var qa=1033,po=33776,mo=33777,go=33778,_o=33779,Ya=35840,Ka=35841,Za=35842,Ja=35843,$a=36196,ja=37492,Qa=37496,el=37488,tl=37489,xo=37490,nl=37491,il=37808,sl=37809,rl=37810,ol=37811,al=37812,ll=37813,cl=37814,ul=37815,hl=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,_l=36492,xl=36494,yl=36495,vl=36283,Ml=36284,yo=36285,Sl=36286;var es=2300,ts=2301,ua=2302,Ic=2303,Pc=2400,Lc=2401,Nc=2402,lf=2500;var lu=0,vo=1,sr=2,cf=3200;var rr=0,uf=1,yi="",Et="srgb",en="srgb-linear",Ur="linear",et="srgb";var ha=7680;var hf=519,df=512,ff=513,pf=514,cu=515,mf=516,gf=517,uu=518,hu=519,du=35044;var fu="300 es",wn=2e3,Os=2001;function Sm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=Bs("canvas");return i.style.display="block",i}var Jh={},zs=null;function Fr(...i){let e="THREE."+i.shift();zs?zs("log",e,...i):console.log(e,...i)}function xf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=xf(i);let e="THREE."+i.shift();if(zs)zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=xf(i);let e="THREE."+i.shift();if(zs)zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qi(...i){let e=i.join(" ");e in Jh||(Jh[e]=!0,Ie(...i))}function yf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vf={[da]:da,[pa]:_a,[ma]:ma,[Us]:ga,[fa]:fa,[_a]:pa,[xa]:xa,[ga]:Us},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Nr=Math.PI/180,ns=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function wm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tm(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function Em(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function Am(i,e=1){return e-Math.abs(pu(i,e*2)-e)}function Rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pm(i,e){return i+Math.random()*(e-i)}function Lm(i){return i*(.5-Math.random())}function Nm(i){i!==void 0&&($h=i);let e=$h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dm(i){return i*Nr}function Um(i){return i*ns}function Fm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*f,a*u,a*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(i,e){if(e.constructor===Float32Array)return i;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _u(i,e){if(e.constructor===Float32Array)return i;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wl={DEG2RAD:Nr,RAD2DEG:ns,generateUUID:Jn,clamp:Ke,euclideanModulo:pu,mapLinear:wm,inverseLerp:Tm,lerp:Dr,damp:Em,pingpong:Am,smoothstep:Rm,smootherstep:Cm,randInt:Im,randFloat:Pm,randFloatSpread:Lm,seededRandom:Nm,degToRad:Dm,radToDeg:Um,isPowerOfTwo:Fm,ceilPowerOfTwo:Om,floorPowerOfTwo:mu,setQuaternionFromProperEuler:Bm,normalize:_u,denormalize:gu},He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],_=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==f||u!==_){let m=l*d+c*f+u*_+h*v;m<0&&(d=-d,f=-f,_=-_,v=-v,m=-m);let p=1-a;if(m<.9995){let S=Math.acos(m),R=Math.sin(S);p=Math.sin(p*S)/R,a=Math.sin(a*S)/R,l=l*p+d*a,c=c*p+f*a,u=u*p+_*a,h=h*p+v*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+_*a,h=h*p+v*a;let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new k,jh=new tn,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],v=s[0],m=s[3],p=s[6],S=s[1],R=s[4],w=s[7],A=s[2],E=s[5],x=s[8];return r[0]=o*v+a*S+l*A,r[3]=o*m+a*R+l*E,r[6]=o*p+a*w+l*x,r[1]=c*v+u*S+h*A,r[4]=c*m+u*R+h*E,r[7]=c*p+u*w+h*x,r[2]=d*v+f*S+_*A,r[5]=d*m+f*R+_*E,r[8]=d*p+f*w+_*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,_=t*h+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Be,Qh=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===et&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===et&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:Qh,fromXYZ:ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:et,toXYZ:Qh,fromXYZ:ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var Xe=zm();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Bs("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},km=0,ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ac(s[o].image)):r.push(ac(s[o]))}else r=ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Hm=0,lc=new k,Ct=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=Rt,o=An,a=Rn,l=hn,c=i.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Jn(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case Fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case Fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=tu;Ct.DEFAULT_ANISOTROPY=1;var it=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,w=(f+1)/2,A=(p+1)/2,E=(u+d)/4,x=(h+v)/4,T=(_+m)/4;return R>w&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=x/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=T/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-_)*(m-_)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(h-v)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ct({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,_,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,_,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,_=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,_=c*u,v=c*h;t[0]=d+v*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,_=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,_=a*u,v=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,_=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,_=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gm,e,Vm)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ti.crossVectors(n,pn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ti.crossVectors(n,pn)),Ti.normalize(),zo.crossVectors(pn,Ti),s[0]=Ti.x,s[4]=zo.x,s[8]=pn.x,s[1]=Ti.y,s[5]=zo.y,s[9]=pn.y,s[2]=Ti.z,s[6]=zo.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],v=n[6],m=n[10],p=n[14],S=n[3],R=n[7],w=n[11],A=n[15],E=s[0],x=s[4],T=s[8],I=s[12],C=s[1],N=s[5],z=s[9],X=s[13],D=s[2],K=s[6],$=s[10],Y=s[14],oe=s[3],Z=s[7],ie=s[11],se=s[15];return r[0]=o*E+a*C+l*D+c*oe,r[4]=o*x+a*N+l*K+c*Z,r[8]=o*T+a*z+l*$+c*ie,r[12]=o*I+a*X+l*Y+c*se,r[1]=u*E+h*C+d*D+f*oe,r[5]=u*x+h*N+d*K+f*Z,r[9]=u*T+h*z+d*$+f*ie,r[13]=u*I+h*X+d*Y+f*se,r[2]=_*E+v*C+m*D+p*oe,r[6]=_*x+v*N+m*K+p*Z,r[10]=_*T+v*z+m*$+p*ie,r[14]=_*I+v*X+m*Y+p*se,r[3]=S*E+R*C+w*D+A*oe,r[7]=S*x+R*N+w*K+A*Z,r[11]=S*T+R*z+w*$+A*ie,r[15]=S*I+R*X+w*Y+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],v=e[7],m=e[11],p=e[15],S=l*f-c*d,R=a*f-c*h,w=a*d-l*h,A=o*f-c*u,E=o*d-l*u,x=o*h-a*u;return t*(v*S-m*R+p*w)-n*(_*S-m*A+p*E)+s*(_*R-v*A+p*x)-r*(_*w-v*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],v=e[13],m=e[14],p=e[15],S=t*a-n*o,R=t*l-s*o,w=t*c-r*o,A=n*l-s*a,E=n*c-r*a,x=s*c-r*l,T=u*v-h*_,I=u*m-d*_,C=u*p-f*_,N=h*m-d*v,z=h*p-f*v,X=d*p-f*m,D=S*X-R*z+w*N+A*C-E*I+x*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/D;return e[0]=(a*X-l*z+c*N)*K,e[1]=(s*z-n*X-r*N)*K,e[2]=(v*x-m*E+p*A)*K,e[3]=(d*E-h*x-f*A)*K,e[4]=(l*C-o*X-c*I)*K,e[5]=(t*X-s*C+r*I)*K,e[6]=(m*w-_*x-p*R)*K,e[7]=(u*x-d*w+f*R)*K,e[8]=(o*z-a*C+c*T)*K,e[9]=(n*C-t*z-r*T)*K,e[10]=(_*E-v*w+p*S)*K,e[11]=(h*w-u*E-f*S)*K,e[12]=(a*I-o*N-l*T)*K,e[13]=(t*N-n*I+s*T)*K,e[14]=(v*R-_*A-m*S)*K,e[15]=(u*A-h*R+d*S)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,_=r*h,v=o*u,m=o*h,p=a*h,S=l*c,R=l*u,w=l*h,A=n.x,E=n.y,x=n.z;return s[0]=(1-(v+p))*A,s[1]=(f+w)*A,s[2]=(_-R)*A,s[3]=0,s[4]=(f-w)*E,s[5]=(1-(d+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(_+R)*x,s[9]=(m-S)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ms.set(s[0],s[1],s[2]).length(),a=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,u=1/a,h=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=wn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,v;if(l)_=r/(o-r),v=o*r/(o-r);else if(a===wn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Os)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,v;if(l)_=1/(o-r),v=o/(o-r);else if(a===wn)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===Os)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new k,Nn=new ke,Gm=new k(0,0,0),Vm=new k(1,1,1),Ti=new k,zo=new k,pn=new k,td=new ke,nd=new tn,nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,id=new k,Ss=new tn,ii=new ke,ko=new k,wr=new k,Xm=new k,qm=new tn,sd=new k(1,0,0),rd=new k(0,1,0),od=new k(0,0,1),ad={type:"added"},Ym={type:"removed"},bs={type:"childadded",child:null},cc={type:"childremoved",child:null},ft=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new nn,n=new tn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Be}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(wr,ko,this.up):ii.lookAt(ko,wr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ii),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),bs.child=e,this.dispatchEvent(bs),bs.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ft.DEFAULT_UP=new k(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=pu(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=uc(o,r,e+1/3),this.g=uc(o,r,e),this.b=uc(o,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Xe.workingToColorSpace(qt.copy(this),e),Math.round(Ke(qt.r*255,0,255))*65536+Math.round(Ke(qt.g*255,0,255))*256+Math.round(Ke(qt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Et){Xe.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Ho);let n=Dr(Ei.h,Ho.h,t),s=Dr(Ei.s,Ho.s,t),r=Dr(Ei.l,Ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Re;Re.NAMES=Mf;var Br=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new k,si=new k,hc=new k,ri=new k,ws=new k,Ts=new k,ld=new k,dc=new k,fc=new k,pc=new k,mc=new it,gc=new it,_c=new it,Pi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Dn.subVectors(s,t),si.subVectors(n,t),hc.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(si),l=Dn.dot(hc),c=si.dot(si),u=si.dot(hc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return mc.setScalar(0),gc.setScalar(0),_c.setScalar(0),mc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(mc,r.x),o.addScaledVector(gc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,s){return Dn.subVectors(n,t),si.subVectors(e,t),Dn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Dn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Ts.subVectors(r,n),dc.subVectors(e,n);let l=ws.dot(dc),c=Ts.dot(dc);if(l<=0&&c<=0)return t.copy(n);fc.subVectors(e,s);let u=ws.dot(fc),h=Ts.dot(fc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ws,o);pc.subVectors(e,r);let f=ws.dot(pc),_=Ts.dot(pc);if(_>=0&&f<=_)return t.copy(r);let v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Ts,a);let m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return ld.subVectors(r,s),a=(h-u)/(h-u+(f-_)),t.copy(s).addScaledVector(ld,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_n=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Vo.subVectors(this.max,Tr),Es.subVectors(e.a,Tr),As.subVectors(e.b,Tr),Rs.subVectors(e.c,Tr),Ai.subVectors(As,Es),Ri.subVectors(Rs,As),Zi.subVectors(Es,Rs);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Zi.z,Zi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Zi.z,0,-Zi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Zi.y,Zi.x,0];return!xc(t,Es,As,Rs,Vo)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Es,As,Rs,Vo))?!1:(Wo.crossVectors(Ai,Ri),t=[Wo.x,Wo.y,Wo.z],xc(t,Es,As,Rs,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new k,new k,new k,new k,new k,new k,new k,new k],Un=new k,Go=new _n,Es=new k,As=new k,Rs=new k,Ai=new k,Ri=new k,Zi=new k,Tr=new k,Vo=new k,Wo=new k,Ji=new k;function xc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ji.fromArray(i,r);let a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var wt=new k,Xo=new He,Zm=0,zt=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=du,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?bl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.array)}};var kr=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hr=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jm=new _n,Er=new k,yc=new k,cn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(yc)),this.expandByPoint(Er.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$m=0,Sn=new ke,vc=new ft,Cs=new k,mn=new _n,Ar=new _n,Ft=new k,kt=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sm(e)?Hr:kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(mn.min,Ar.min),mn.expandByPoint(Ft),Ft.addVectors(mn.max,Ar.max),mn.expandByPoint(Ft)):(mn.expandByPoint(Ar.min),mn.expandByPoint(Ar.max))}mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ft.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(e,c),Ft.add(Cs)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new k,l[I]=new k;let u=new k,h=new k,d=new k,f=new He,_=new He,v=new He,m=new k,p=new k;function S(I,C,N){c[I]=c[C]=c[N]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),_.fromBufferAttribute(r,C),v.fromBufferAttribute(r,N),h.sub(u),d.sub(u),_.sub(f),v.sub(f);let z=1/(_.x*v.y-v.x*_.y);isFinite(z)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-_.y).multiplyScalar(z),p.copy(d).multiplyScalar(_.x).addScaledVector(h,-v.x).multiplyScalar(z),a[I].add(m),a[C].add(m),a[N].add(m),l[I].add(p),l[C].add(p),l[N].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let I=0,C=R.length;I<C;++I){let N=R[I],z=N.start,X=N.count;for(let D=z,K=z+X;D<K;D+=3)S(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new k,A=new k,E=new k,x=new k;function T(I){E.fromBufferAttribute(s,I),x.copy(E);let C=a[I];w.copy(C),w.sub(E.multiplyScalar(E.dot(C))).normalize(),A.crossVectors(x,C);let z=A.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,z)}for(let I=0,C=n.count;I<C;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,_=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new zt(d,u,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=du,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Jn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qt=new k,Ws=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?bl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.data.array)}},Mc=new k,jm=new k,Qm=new Be,Fn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mc.subVectors(n,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qm.getNormalMatrix(e),s=this.coplanarPoint(Mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},eg=0,Yt=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=er,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ai=new k,Sc=new k,qo=new k,Yo=new k,Li=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sc.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qo),a=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),u=Math.abs(1-o*o),h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sc).addScaledVector(qo,d),f}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,_=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=n.x-o.x,S=n.y-o.y,R=n.z-o.z,w=Math.abs(l),A=Math.abs(c),E=Math.abs(u),x,T,I,C,N,z,X,D,K,$,Y,oe;if(w>=A&&w>=E?(I=l,z=h,K=_,oe=p,l>=0?(x=c,T=u,C=d,N=f,X=v,D=m,$=S,Y=R):(x=u,T=c,C=f,N=d,X=m,D=v,$=R,Y=S)):A>=E?(I=c,z=d,K=v,oe=S,c>=0?(x=u,T=l,C=f,N=h,X=m,D=_,$=R,Y=p):(x=l,T=u,C=h,N=f,X=_,D=m,$=p,Y=R)):(I=u,z=f,K=m,oe=R,u>=0?(x=l,T=c,C=h,N=d,X=_,D=v,$=p,Y=S):(x=c,T=l,C=d,N=h,X=v,D=_,$=S,Y=p)),I===0)return null;let Z=x/I,ie=T/I,se=1/I,Ae=C-Z*z,Fe=N-ie*z,Q=X-Z*K,ye=D-ie*K,be=$-Z*oe,Pe=Y-ie*oe,he=be*ye-Pe*Q,Oe=Ae*Pe-Fe*be,xt=Q*Fe-ye*Ae;if(s){if(he<0||Oe<0||xt<0)return null}else if((he<0||Oe<0||xt<0)&&(he>0||Oe>0||xt>0))return null;let De=he+Oe+xt;if(De===0)return null;let je=se*(he*z+Oe*K+xt*oe);return(De>0?je<0:je>0)?null:this.at(je/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends Yt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ud=new ke,$i=new Li,Ko=new cn,hd=new k,Zo=new k,Jo=new k,$o=new k,bc=new k,jo=new k,dd=new k,Qo=new k,pt=class extends ft{constructor(e=new kt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(bc.fromBufferAttribute(h,e),o?jo.addScaledVector(bc,u):jo.addScaledVector(bc.sub(t),u))}t.add(jo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Ko.containsPoint($i.origin)===!1&&($i.intersectSphere(Ko,hd)===null||$i.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(ud.copy(r).invert(),$i.copy(e.ray).applyMatrix4(ud),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){let m=d[_],p=o[m.materialIndex],S=Math.max(m.start,f.start),R=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,A=R;w<A;w+=3){let E=a.getX(w),x=a.getX(w+1),T=a.getX(w+2);s=ea(this,p,e,n,c,u,h,E,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){let S=a.getX(m),R=a.getX(m+1),w=a.getX(m+2);s=ea(this,o,e,n,c,u,h,S,R,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){let m=d[_],p=o[m.materialIndex],S=Math.max(m.start,f.start),R=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,A=R;w<A;w+=3){let E=w,x=w+1,T=w+2;s=ea(this,p,e,n,c,u,h,E,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){let S=m,R=m+1,w=m+2;s=ea(this,o,e,n,c,u,h,S,R,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function tg(i,e,t,n,s,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Kn,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:i}}function ea(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Zo),i.getVertexPosition(l,Jo),i.getVertexPosition(c,$o);let u=tg(i,e,t,n,Zo,Jo,$o,dd);if(u){let h=new k;Pi.getBarycoord(dd,Zo,Jo,$o,h),s&&(u.uv=Pi.getInterpolatedAttribute(s,a,l,c,h,new He)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,a,l,c,h,new He)),o&&(u.normal=Pi.getInterpolatedAttribute(o,a,l,c,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};Pi.getNormal(Zo,Jo,$o,d.normal),u.face=d,u.barycoord=h}return u}var Rr=new it,fd=new it,pd=new it,ng=new it,md=new ke,ta=new k,wc=new cn,gd=new ke,Tc=new Li,Gr=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cc,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingBox.expandByPoint(ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingSphere.expandByPoint(ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(s),e.ray.intersectsSphere(wc)!==!1&&(gd.copy(s).invert(),Tc.copy(e.ray).applyMatrix4(gd),!(this.boundingBox!==null&&Tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===af?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;fd.fromBufferAttribute(s.attributes.skinIndex,e),pd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Rr.copy(t),t.set(0,0,0,0)):(Rr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Rr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=pd.getComponent(r);if(o!==0){let a=fd.getComponent(r);md.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ng.copy(Rr).applyMatrix4(md),o)}}return t.isVector4&&(t.w=Rr.w),t.applyMatrix4(this.bindMatrixInverse)}},Xs=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},qs=class extends Ct{constructor(e=null,t=1,n=1,s,r,o,a,l,c=St,u=St,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_d=new ke,ig=new ke,Vr=class i{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ig;_d.multiplyMatrices(a,t[r]),_d.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qs(t,e,e,Rn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ie("Skeleton: No bone found with UUID:",r),o=new Xs),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},hi=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new ke,xd=new ke,na=[],yd=new _n,sg=new ke,Cr=new pt,Ir=new cn,Wr=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),yd.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Ir.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),xd.multiplyMatrices(n,Is),Cr.matrixWorld=xd,Cr.raycast(e,na);for(let o=0,a=na.length;o<a;o++){let l=na[o];l.instanceId=r,l.object=this,t.push(l)}na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,Va,xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new cn,rg=new He(.5,.5),ia=new k,Ni=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],_=r[8],v=r[9],m=r[10],p=r[11],S=r[12],R=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,p-_,A-S).normalize(),s[1].setComponents(c+o,f+u,p+_,A+S).normalize(),s[2].setComponents(c+a,f+h,p+v,A+R).normalize(),s[3].setComponents(c-a,f-h,p-v,A-R).normalize(),n)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,f-d,p-m,A-w).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-w).normalize(),t===wn)s[5].setComponents(c+l,f+d,p+m,A+w).normalize();else if(t===Os)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=rg.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vd=new ke,Sa=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(vd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ys=class extends Yt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ba=new k,wa=new k,Md=new ke,Pr=new Li,sa=new cn,Ec=new k,Sd=new k,is=class extends ft{constructor(e=new kt,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ba.fromBufferAttribute(t,s-1),wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ba.distanceTo(wa);e.setAttribute("lineDistance",new dt(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;Md.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(Md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=f,m=_-1;v<m;v+=c){let p=u.getX(v),S=u.getX(v+1),R=ra(this,e,Pr,l,p,S,v);R&&t.push(R)}if(this.isLineLoop){let v=u.getX(_-1),m=u.getX(f),p=ra(this,e,Pr,l,v,m,_-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let v=f,m=_-1;v<m;v+=c){let p=ra(this,e,Pr,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=ra(this,e,Pr,l,_-1,f,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ra(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ba.fromBufferAttribute(a,s),wa.fromBufferAttribute(a,r),t.distanceSqToSegment(ba,wa,Ec,Sd)>n)return;Ec.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ec);if(!(c<e.near||c>e.far))return{distance:c,point:Sd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var bd=new k,wd=new k,Xr=class extends is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bd.fromBufferAttribute(t,s),wd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(wd);e.setAttribute("lineDistance",new dt(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qr=class extends is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ks=class extends Yt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new ke,Dc=new Li,oa=new cn,aa=new k,Yr=class extends ft{constructor(e=new kt,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;Td.copy(s).invert(),Dc.copy(e.ray).applyMatrix4(Td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,v=f;_<v;_++){let m=c.getX(_);aa.fromBufferAttribute(h,m),Ed(aa,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,v=f;_<v;_++)aa.fromBufferAttribute(h,_),Ed(aa,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ed(i,e,t,n,s,r,o){let a=Dc.distanceSqToPoint(i);if(a<t){let l=new k;Dc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Kr=class extends Ct{constructor(e=[],t=cs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zr=class extends Ct{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Ct{constructor(e,t,n=zn,s,r,o,a=St,l=St,c,u=ui,h=1){if(u!==ui&&u!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jr=class extends di{constructor(e,t=zn,n=cs,s,r,o=St,a=St,l,c=ui){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},On=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function _(v,m,p,S,R,w,A,E,x,T,I){let C=w/x,N=A/T,z=w/2,X=A/2,D=E/2,K=x+1,$=T+1,Y=0,oe=0,Z=new k;for(let ie=0;ie<$;ie++){let se=ie*N-X;for(let Ae=0;Ae<K;Ae++){let Fe=Ae*C-z;Z[v]=Fe*S,Z[m]=se*R,Z[p]=D,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=E>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(Ae/x),h.push(1-ie/T),Y+=1}}for(let ie=0;ie<T;ie++)for(let se=0;se<x;se++){let Ae=d+se+K*ie,Fe=d+se+K*(ie+1),Q=d+(se+1)+K*(ie+1),ye=d+(se+1)+K*ie;l.push(Ae,Fe,ye),l.push(Fe,Q,ye),oe+=6}a.addGroup(f,oe,I),f+=oe,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},jr=class i extends kt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,_=n*2+r,v=s+1,m=new k,p=new k;for(let S=0;S<=_;S++){let R=0,w=0,A=0,E=0;if(S<=n){let I=S/n,C=I*Math.PI/2;w=-u-e*Math.cos(C),A=e*Math.sin(C),E=-e*Math.cos(C),R=I*h}else if(S<=n+r){let I=(S-n)/r;w=-u+I*t,A=e,E=0,R=h+I*d}else{let I=(S-n-r)/n,C=I*Math.PI/2;w=u+e*Math.sin(C),A=e*Math.cos(C),E=e*Math.sin(C),R=h+d+I*h}let x=Math.max(0,Math.min(1,R/f)),T=0;S===0?T=.5/s:S===_&&(T=-.5/s);for(let I=0;I<=s;I++){let C=I/s,N=C*Math.PI*2,z=Math.sin(N),X=Math.cos(N);p.x=-A*X,p.y=w,p.z=A*z,a.push(p.x,p.y,p.z),m.set(-A*X,E,A*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+T,x)}if(S>0){let I=(S-1)*v;for(let C=0;C<s;C++){let N=I+C,z=I+C+1,X=S*v+C,D=S*v+C+1;o.push(N,z,X),o.push(z,D,X)}}}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Qr=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],_=0,v=[],m=n/2,p=0;S(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function S(){let w=new k,A=new k,E=0,x=(t-e)/n;for(let T=0;T<=r;T++){let I=[],C=T/r,N=C*(t-e)+e;for(let z=0;z<=s;z++){let X=z/s,D=X*l+a,K=Math.sin(D),$=Math.cos(D);A.x=N*K,A.y=-C*n+m,A.z=N*$,h.push(A.x,A.y,A.z),w.set(K,x,$).normalize(),d.push(w.x,w.y,w.z),f.push(X,1-C),I.push(_++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let C=v[I][T],N=v[I+1][T],z=v[I+1][T+1],X=v[I][T+1];(e>0||I!==0)&&(u.push(C,N,X),E+=3),(t>0||I!==r-1)&&(u.push(N,z,X),E+=3)}c.addGroup(p,E,0),p+=E}function R(w){let A=_,E=new He,x=new k,T=0,I=w===!0?e:t,C=w===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),_++;let N=_;for(let z=0;z<=s;z++){let D=z/s*l+a,K=Math.cos(D),$=Math.sin(D);x.x=I*$,x.y=m*C,x.z=I*K,h.push(x.x,x.y,x.z),d.push(0,C,0),E.x=K*.5+.5,E.y=$*.5*C+.5,f.push(E.x,E.y),_++}for(let z=0;z<s;z++){let X=A+z,D=N+z;w===!0?u.push(D,D+1,X):u.push(D+1,D,X),T+=3}c.addGroup(p,T,w===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var eo=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],v=[],m=[];for(let p=0;p<u;p++){let S=p*d-o;for(let R=0;R<c;R++){let w=R*h-r;_.push(w,-S,0),v.push(0,0,1),m.push(R/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let R=S+c*p,w=S+c*(p+1),A=S+1+c*(p+1),E=S+1+c*p;f.push(R,w,E),f.push(w,A,E)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zs=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new k,d=new k,f=[],_=[],v=[],m=[];for(let p=0;p<=n;p++){let S=[],R=p/n,w=o+R*a,A=e*Math.cos(w),E=Math.sqrt(e*e-A*A),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,C=s+I*r;h.x=-E*Math.cos(C),h.y=A,h.z=E*Math.sin(C),_.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(I+x,1-R),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let R=u[p][S+1],w=u[p][S],A=u[p+1][S],E=u[p+1][S+1];(p!==0||o>0)&&f.push(R,w,E),(p!==n-1||l<Math.PI)&&f.push(w,A,E)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ad(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function og(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Sf={clone:ds,merge:Kt},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Yt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ta=class extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ss=class extends Yt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends ss{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},to=class extends Yt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=fo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bn=class extends Yt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=fo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends Yt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Yt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ii(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function cg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Rd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function ug(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var qn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends qn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,a=2*t-n;break;case Nc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:o=e,l=2*n-t;break;case Nc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),v=_*_,m=v*_,p=-d*m+2*d*v-d*_,S=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*_+1,R=(-1-f)*m+(1.5+f)*v+.5*_,w=f*m-f*v;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+S*o[c+A]+R*o[l+A]+w*o[h+A];return r}},Ca=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ia=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends qn{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let _=(n-t)/(s-t),v=1-_;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*_;return r}let d=a*2,f=e-1;for(let _=0;_!==a;++_){let v=o[c+_],m=o[l+_],p=f*d+_*2,S=h[p],R=h[p+1],w=e*d+_*2,A=u[w],E=u[w+1],x=dg(n,t,S,A,s);r[_]=bf(x,v,R,E,m)}return r}};function bf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=bf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ii(t,this.TimeBufferType),this.values=Ii(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ii(e.times,Array),values:Ii(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lr(e.settings)&&(n.settings={inTangents:Ii(e.settings.inTangents,Array),outTangents:Ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break;case Ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lr(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lr(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ue("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){let v=t[h+_];if(v!==t[d+_]||v!==t[f+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Id(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ts;var fi=class extends un{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=es;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="color";var pi=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};pi.prototype.ValueTypeName="number";var La=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},mi=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};mi.prototype.ValueTypeName="quaternion";mi.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends un{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=es;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Di.prototype.ValueTypeName="vector";var io=class{constructor(e="",t=-1,n=[],s=lf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(pg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=cg(l);l=Rd(l,1,u),c=Rd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new pi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function fg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pi;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return no;case"quaternion":return mi;case"bool":case"boolean":return fi;case"string":return gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function pg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=fg(i.type);if(i.times===void 0){let n=[],s=[];ug(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Lr(i.settings)&&(t.settings={inTangents:Ii(i.settings.inTangents,Float32Array),outTangents:Ii(i.settings.outTangents,Float32Array)}),t}var Gn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Na=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wf=new Na,Yn=class{constructor(e){this.manager=e!==void 0?e:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var li={},Uc=class extends Error{constructor(e,t){super(e),this.response=t}},Js=class extends Yn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:s});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=li[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0,v=0,m=new ReadableStream({start(p){S();function S(){h.read().then(({done:R,value:w})=>{if(R)p.close();else{v+=w.byteLength;let A=new ProgressEvent("progress",{lengthComputable:_,loaded:v,total:f});for(let E=0,x=u.length;E<x;E++){let T=u[E];T.onProgress&&T.onProgress(A)}p.enqueue(w),S()}},R=>{p.error(R)})}}});return new Response(m)}else throw new Uc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{Gn.add(`file:${e}`,c);let u=li[e];delete li[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=li[e];if(u===void 0)throw this.manager.itemError(e),c;delete li[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ps=new WeakMap,Da=class extends Yn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ps.get(o);h===void 0&&(h=[],Ps.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Bs("img");function l(){u(),t&&t(this);let h=Ps.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ps.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Gn.remove(`image:${e}`);let d=Ps.get(this)||[];for(let f=0;f<d.length;f++){let _=d[f];_.onError&&_.onError(h)}Ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var so=class extends Yn{constructor(e){super(e)}load(e,t,n,s){let r=new Ct,o=new Da(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},rs=class extends ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ro=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ac=new ke,Ld=new k,Nd=new k,$s=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ld),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},la=new k,ca=new tn,Hn=new k,oo=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(la,ca,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new k,Dd=new He,Ud=new He,At=class extends oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Ud),t.subVectors(Ud,Dd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fc=class extends $s{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ao=class extends rs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Oc=class extends $s{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0}},lo=class extends rs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},os=class extends oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bc=class extends $s{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Rc=new WeakMap,co=class extends Yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Rc.has(o)===!0?(s&&s(Rc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Rc.set(l,c),Gn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ls=-90,Ns=1,js=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new At(Ls,Ns,e,t);s.layers=this.layers,this.add(s);let r=new At(Ls,Ns,e,t);r.layers=this.layers,this.add(r);let o=new At(Ls,Ns,e,t);o.layers=this.layers,this.add(o);let a=new At(Ls,Ns,e,t);a.layers=this.layers,this.add(a);let l=new At(Ls,Ns,e,t);l.layers=this.layers,this.add(l);let c=new At(Ls,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ua=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",mg=new RegExp("["+yu+"]","g"),vu="[^"+yu+"]",gg="[^"+yu.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",vu),xg=/(WCOD+)?/.source.replace("WCOD",gg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),Mg=new RegExp("^"+_g+xg+yg+vg+"$"),Sg=["material","materials","bones","map"],zc=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(e){let t=Mg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=zc;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);var Fd=new ke,uo=class{constructor(e,t,n=0,s=1/0){this.ray=new Li(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fd),this}intersectObject(e,t=!0,n=[]){return kc(e,this,n,t),n.sort(Od),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)kc(e[s],this,n,t);return n.sort(Od),n}};function Od(i,e){return i.distance-e.distance}function kc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)kc(r[o],e,t,!0)}}var Hc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Mu(i,e,t,n){let s=bg(n);switch(t){case ou:return i*e;case Va:return i*e/s.components*s.byteLength;case Wa:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case Xa:return i*e*2/s.components*s.byteLength;case au:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case qa:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case Za:return Math.max(i,8)*Math.max(e,8)/2;case $a:case ja:case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case xo:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _l:case xl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bg(i){switch(i){case hn:case nu:return{byteLength:1,components:1};case ir:case iu:case kn:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case zn:case ka:case xn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){let _=h[d],v=h[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zg=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d_=`#ifdef USE_GRADIENTMAP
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
}`,f_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,__=`#ifdef USE_ENVMAP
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
#endif`,x_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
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
#endif`,b_=`uniform sampler2D dfgLUT;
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
}`,w_=`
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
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
#endif`,k_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,j0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Eg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Ig,alphatest_pars_fragment:Pg,aomap_fragment:Lg,aomap_pars_fragment:Ng,batching_pars_vertex:Dg,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:zg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:Kg,common:Zg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:$g,displacementmap_vertex:jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:e_,colorspace_fragment:t_,colorspace_pars_fragment:n_,envmap_fragment:i_,envmap_common_pars_fragment:s_,envmap_pars_fragment:r_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:__,envmap_vertex:a_,fog_vertex:l_,fog_pars_vertex:c_,fog_fragment:u_,fog_pars_fragment:h_,gradientmap_pars_fragment:d_,lightmap_pars_fragment:f_,lights_lambert_fragment:p_,lights_lambert_pars_fragment:m_,lights_pars_begin:g_,lights_toon_fragment:x_,lights_toon_pars_fragment:y_,lights_phong_fragment:v_,lights_phong_pars_fragment:M_,lights_physical_fragment:S_,lights_physical_pars_fragment:b_,lights_fragment_begin:w_,lights_fragment_maps:T_,lights_fragment_end:E_,lightprobes_pars_fragment:A_,logdepthbuf_fragment:R_,logdepthbuf_pars_fragment:C_,logdepthbuf_pars_vertex:I_,logdepthbuf_vertex:P_,map_fragment:L_,map_pars_fragment:N_,map_particle_fragment:D_,map_particle_pars_fragment:U_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:O_,morphinstance_vertex:B_,morphcolor_vertex:z_,morphnormal_vertex:k_,morphtarget_pars_vertex:H_,morphtarget_vertex:G_,normal_fragment_begin:V_,normal_fragment_maps:W_,normal_pars_fragment:X_,normal_pars_vertex:q_,normal_vertex:Y_,normalmap_pars_fragment:K_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:j_,opaque_fragment:Q_,packing:e0,premultiplied_alpha_fragment:t0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:u0,skinbase_vertex:h0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:x0,transmission_fragment:y0,transmission_pars_fragment:v0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:b0,worldpos_vertex:w0,background_vert:T0,background_frag:E0,backgroundCube_vert:A0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:I0,depth_vert:P0,depth_frag:L0,distance_vert:N0,distance_frag:D0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:H0,meshlambert_frag:G0,meshmatcap_vert:V0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:K0,meshphysical_vert:Z0,meshphysical_frag:J0,meshtoon_vert:$0,meshtoon_frag:j0,points_vert:Q0,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Me={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},jn={basic:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Kt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Kt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Re(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Kt([Me.points,Me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Kt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Kt([Me.common,Me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Kt([Me.sprite,Me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Kt([Me.common,Me.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Kt([Me.lights,Me.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};jn.physical={uniforms:Kt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Tl={r:0,b:0,g:0},rx=new ke,Yf=new Be;Yf.set(-1,0,0,0,1,0,0,0,1);function ox(i,e,t,n,s,r){let o=new Re(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(S){let R=S.isScene===!0?S.background:null;if(R&&R.isTexture){let w=S.backgroundBlurriness>0;R=e.get(R,w)}return R}function _(S){let R=!1,w=f(S);w===null?m(o,a):w&&w.isColor&&(m(w,1),R=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,R){let w=f(R);w&&w.isCubeTexture?(c===void 0&&(c=new pt(new On(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:ds(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(R.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yf),c.material.toneMapped=Xe.getTransfer(w.colorSpace)!==et,(u!==w||h!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new pt(new eo(2,2),new Tn({name:"BackgroundMaterial",uniforms:ds(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(w.colorSpace)!==et,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,h=w.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,R){S.getRGB(Tl,xu(i)),t.buffers.color.setClear(Tl.r,Tl.g,Tl.b,R,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,R=1){o.set(S),a=R,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:_,addToRenderList:v,dispose:p}}function ax(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,z,X,D,K){let $=!1,Y=h(N,D,X,z);r!==Y&&(r=Y,c(r.object)),$=f(N,D,X,K),$&&_(N,D,X,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,w(N,z,X,D),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,z,X,D){let K=D.wireframe===!0,$=n[z.id];$===void 0&&($={},n[z.id]=$);let Y=N.isInstancedMesh===!0?N.id:0,oe=$[Y];oe===void 0&&(oe={},$[Y]=oe);let Z=oe[X.id];Z===void 0&&(Z={},oe[X.id]=Z);let ie=Z[K];return ie===void 0&&(ie=d(l()),Z[K]=ie),ie}function d(N){let z=[],X=[],D=[];for(let K=0;K<t;K++)z[K]=0,X[K]=0,D[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,z,X,D){let K=r.attributes,$=z.attributes,Y=0,oe=X.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let se=K[Z],Ae=$[Z];if(Ae===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),se===void 0||se.attribute!==Ae||Ae&&se.data!==Ae.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function _(N,z,X,D){let K={},$=z.attributes,Y=0,oe=X.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let se=$[Z];se===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(se=N.instanceColor));let Ae={};Ae.attribute=se,se&&se.data&&(Ae.data=se.data),K[Z]=Ae,Y++}r.attributes=K,r.attributesNum=Y,r.index=D}function v(){let N=r.newAttributes;for(let z=0,X=N.length;z<X;z++)N[z]=0}function m(N){p(N,0)}function p(N,z){let X=r.newAttributes,D=r.enabledAttributes,K=r.attributeDivisors;X[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),K[N]!==z&&(i.vertexAttribDivisor(N,z),K[N]=z)}function S(){let N=r.newAttributes,z=r.enabledAttributes;for(let X=0,D=z.length;X<D;X++)z[X]!==N[X]&&(i.disableVertexAttribArray(X),z[X]=0)}function R(N,z,X,D,K,$,Y){Y===!0?i.vertexAttribIPointer(N,z,X,K,$):i.vertexAttribPointer(N,z,X,D,K,$)}function w(N,z,X,D){v();let K=D.attributes,$=X.getAttributes(),Y=z.defaultAttributeValues;for(let oe in $){let Z=$[oe];if(Z.location>=0){let ie=K[oe];if(ie===void 0&&(oe==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),oe==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor)),ie!==void 0){let se=ie.normalized,Ae=ie.itemSize,Fe=e.get(ie);if(Fe===void 0)continue;let Q=Fe.buffer,ye=Fe.type,be=Fe.bytesPerElement,Pe=ye===i.INT||ye===i.UNSIGNED_INT||ie.gpuType===ka;if(ie.isInterleavedBufferAttribute){let he=ie.data,Oe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,xt=ie.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let De=0;De<Z.locationSize;De++)p(Z.location+De,he.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let De=0;De<Z.locationSize;De++)m(Z.location+De);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let De=0;De<Z.locationSize;De++)R(Z.location+De,Ae/Z.locationSize,ye,se,Oe*be,(xt+Ae/Z.locationSize*De)*be,Pe)}else{if(ie.isInstancedBufferAttribute){for(let he=0;he<Z.locationSize;he++)p(Z.location+he,ie.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let he=0;he<Z.locationSize;he++)m(Z.location+he);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let he=0;he<Z.locationSize;he++)R(Z.location+he,Ae/Z.locationSize,ye,se,Ae*be,Ae/Z.locationSize*he*be,Pe)}}else if(Y!==void 0){let se=Y[oe];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Z.location,se);break;case 3:i.vertexAttrib3fv(Z.location,se);break;case 4:i.vertexAttrib4fv(Z.location,se);break;default:i.vertexAttrib1fv(Z.location,se)}}}}S()}function A(){I();for(let N in n){let z=n[N];for(let X in z){let D=z[X];for(let K in D){let $=D[K];for(let Y in $)u($[Y].object),delete $[Y];delete D[K]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let X in z){let D=z[X];for(let K in D){let $=D[K];for(let Y in $)u($[Y].object),delete $[Y];delete D[K]}}delete n[N.id]}function x(N){for(let z in n){let X=n[z];for(let D in X){let K=X[D];if(K[N.id]===void 0)continue;let $=K[N.id];for(let Y in $)u($[Y].object),delete $[Y];delete K[N.id]}}}function T(N){for(let z in n){let X=n[z],D=N.isInstancedMesh===!0?N.id:0,K=X[D];if(K!==void 0){for(let $ in K){let Y=K[$];for(let oe in Y)u(Y[oe].object),delete Y[oe];delete K[$]}delete X[D],Object.keys(X).length===0&&delete n[z]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function lx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Rn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==hn&&x!==xn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:w,maxSamples:A,samples:E}}function ux(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Fn,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let _=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,R=S*4,w=p.clippingState||null;l.value=w,w=u(_,d,R,f);for(let A=0;A!==R;++A)w[A]=t[A];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,_!==!0||m===null){let p=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,w=f;R!==v;++R,w+=4)o.copy(h[R]).applyMatrix4(S,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var bo=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:as});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Rt),new js(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Tf=256,hx=3,dx=20,Kf=256,Zf=16,fx=3,px=new k,mx=new Re,Al=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new js(1,10,null),this._boxMesh=new pt(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=px}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(mx));let m=new js(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tf,mu(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===tr?this._setSize(e.image.length===0?Tf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ef(e,!1,!1),n=Math.log2(e)-hx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ef(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cs||e.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=_x());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-fx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Kf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ef(i,e,t){return new bo(i,{minFilter:An,generateMipmaps:e,type:kn,colorSpace:en,depthBuffer:t})}function wo(i,e,t){return new Tn({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:Ht,blending:as,depthTest:!1,depthWrite:!1})}function gx(){return wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function _x(){return wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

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
	`)}function xx(){return wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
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
	`)}function Af(){return wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(){return wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Oa||f===Ba)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let v=new bo(_.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===Oa||f===Ba,v=f===cs||f===tr;if(_||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Al(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return _&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Al(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Oa?d.mapping=cs:f===Ba&&(d.mapping=tr),d}function l(d){let f=0,_=6;for(let v=0;v<_;v++)d[v]!==void 0&&f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function vx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qi("WebGLRenderer: "+n+" extension not supported."),s}}}function Mx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(_){let v=_.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(_){let v=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let S=v!==null?v.array.length:m.array.length/3-1,R=m.count>=65535?Hr:kr,w=new R(Math.ceil(S/3)*6,1),A=w.array;if(v!==null){let x=v.array;p=v.version;for(let T=0,I=0;T<S;T+=3){let C=x[T+0],N=x[T+1],z=x[T+2];A[I++]=C,A[I++]=N,A[I++]=N,A[I++]=z,A[I++]=z,A[I++]=C}}else{p=m.version;for(let x=0,T=0;x<S;x+=3){let I=x+0,C=x+1,N=x+2;A[T++]=I,A[T++]=C,A[T++]=C,A[T++]=N,A[T++]=N,A[T++]=I}}w.version=p;let E=r.get(_);E&&e.remove(E),r.set(_,w)}function d(_){let v=r.get(_);if(v){let m=_.index;m!==null&&v.version<m.version&&h(_)}else h(_);return r.get(_)}function f(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Sx(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wx(i,e,t){let n=new WeakMap,s=new it;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;f===!0&&(R=1),_===!0&&(R=2),v===!0&&(R=3);let w=a.attributes.position.count*R,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let E=new Float32Array(w*A*4*h),x=new Or(E,w,A,h);x.type=xn,x.needsUpdate=!0;let T=R*4;for(let C=0;C<h;C++){let N=m[C],z=p[C],X=S[C],D=w*A*4*C;for(let K=0;K<N.count;K++){let $=K*T;f===!0&&(s.fromBufferAttribute(N,K),E[D+$+0]=s.x,E[D+$+1]=s.y,E[D+$+2]=s.z,E[D+$+3]=0),_===!0&&(s.fromBufferAttribute(z,K),E[D+$+4]=s.x,E[D+$+5]=s.y,E[D+$+6]=s.z,E[D+$+7]=0),v===!0&&(s.fromBufferAttribute(X,K),E[D+$+8]=s.x,E[D+$+9]=s.y,E[D+$+10]=s.z,E[D+$+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new He(w,A)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tx(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ex={[Kc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function Ax(i,e,t,n,s,r){let o=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new kt;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let h=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pt(u,h),f=new os(-1,1,1,-1,0,1),_=null,v=null,m=!1,p,S=null,R=[],w=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let x=0;x<R.length;x++){let T=R[x];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){R=A,w=R.length>0&&R[0].isRenderPass===!0;let E=o.width,x=o.height;R.length>0&&a===null&&(a=new gn(E,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(E,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&R.some(I=>I.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new di(E,x),r===!0&&(c.format=xi,c.type=hs)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let I=0;I<R.length;I++){let C=R[I];C.setSize&&C.setSize(E,x),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,E){if(m||A.toneMapping===Zn&&R.length===0)return!1;if(S=E,E!==null){let x=E.width,T=E.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return w===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=Zn,!0},this.hasRenderPass=function(){return w},this.end=function(A,E){A.toneMapping=p,m=!0;let x=o,T=a;for(let I=0;I<R.length;I++){let C=R[I];C.enabled!==!1&&(C.render(A,T,x,E),C.needsSwap!==!1&&(x=T,T=T===a?l:a))}if(_!==A.outputColorSpace||v!==A.toneMapping){_=A.outputColorSpace,v=A.toneMapping,h.defines={},Xe.getTransfer(_)===et&&(h.defines.SRGB_TRANSFER="");let I=Ex[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(S),A.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Jf=new Ct,$f=new di(1,1),jf=new Jr(1),Qf=new Or,ep=new Ma,tp=new Kr,Cf=[],If=[],Pf=new Float32Array(16),Lf=new Float32Array(9),Nf=new Float32Array(4);function ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cf[s];if(r===void 0&&(r=new Float32Array(s),Cf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cl(i,e){let t=If[e];t===void 0&&(t=new Int32Array(e),If[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),Pt(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Lf.set(n),i.uniformMatrix3fv(this.addr,!1,Lf),Pt(t,n)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Pf.set(n),i.uniformMatrix4fv(this.addr,!1,Pf),Pt(t,n)}}function Ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function Il(i){return i.version===0&&(i.compareFunction=hu,i.needsUpdate=!0),i}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Il($f):r=Jf,t.setTexture2D(e||r,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ep,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Il(jf):r=tp,t.setTextureCube(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qf,s)}function Yx(i){switch(i){case 5126:return Rx;case 35664:return Cx;case 35665:return Ix;case 35666:return Px;case 35674:return Lx;case 35675:return Nx;case 35676:return Dx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return kx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function Kx(i,e){i.uniform1fv(this.addr,e)}function Zx(i,e){let t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Jx(i,e){let t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function $x(i,e){let t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function jx(i,e){let t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qx(i,e){let t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ey(i,e){let t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ty(i,e){i.uniform1iv(this.addr,e)}function ny(i,e){i.uniform2iv(this.addr,e)}function iy(i,e){i.uniform3iv(this.addr,e)}function sy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function oy(i,e){i.uniform2uiv(this.addr,e)}function ay(i,e){i.uniform3uiv(this.addr,e)}function ly(i,e){i.uniform4uiv(this.addr,e)}function cy(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Il($f):o=Jf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function uy(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ep,r[o])}function hy(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Il(jf):o=tp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function dy(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qf,r[o])}function fy(i){switch(i){case 5126:return Kx;case 35664:return Zx;case 35665:return Jx;case 35666:return $x;case 35674:return jx;case 35675:return Qx;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return dy}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fy(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function Df(i,e){i.seq.push(e),i.map[e.id]=e}function py(i,e,t){let n=i.name,s=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),o=Su.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Df(t,c===void 0?new wu(a,i,e):new Tu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Eu(a),Df(t,h)),t=h}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);py(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Uf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var my=37297,gy=0;function _y(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ff=new Be;function xy(i){Xe._getMatrix(Ff,Xe.workingColorSpace,i);let e=`mat3( ${Ff.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Of(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_y(i.getShaderSource(e),a)}else return r}function yy(i,e){let t=xy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vy={[Kc]:"Linear",[Zc]:"Reinhard",[Jc]:"Cineon",[$c]:"ACESFilmic",[Qc]:"AgX",[eu]:"Neutral",[jc]:"Custom"};function My(i,e){let t=vy[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new k;function Sy(){Xe.getLuminanceCoefficients(El);let i=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function So(i){return i!==""}function Bf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(Ey,Ay)}function Ay(i,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Au(t)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(i){return i.replace(Ry,Cy)}function Cy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Iy={[ho]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function Py(i){return Iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[tr]:"ENVMAP_MODE_REFRACTION"};function Ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[fo]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function Uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[i.combine]||"ENVMAP_BLENDING_NONE"}function Fy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Py(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ny(t),h=Uy(t),d=by(t),f=wy(r),_=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(So).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(So).join(`
`),m.length>0&&(m+=`
`)):(v=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?We.tonemapping_pars_fragment:"",t.toneMapping!==Zn?My("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),Sy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=Au(o),o=Bf(o,t),o=zf(o,t),a=Au(a),a=Bf(a,t),a=zf(a,t),o=kf(o),a=kf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+v+o,R=p+m+a,w=Uf(s,s.VERTEX_SHADER,S),A=Uf(s,s.FRAGMENT_SHADER,R);s.attachShader(_,w),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(w)||"",X=s.getShaderInfoLog(A)||"",D=N.trim(),K=z.trim(),$=X.trim(),Y=!0,oe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{let Z=Of(s,w,"vertex"),ie=Of(s,A,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Z+`
`+ie)}else D!==""?Ie("WebGLProgram: Program Info Log:",D):(K===""||$==="")&&(oe=!1);oe&&(C.diagnostics={runnable:Y,programLog:D,vertexShader:{log:K,prefix:v},fragmentShader:{log:$,prefix:m}})}s.deleteShader(w),s.deleteShader(A),x=new or(s,_),T=Ty(s,_)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,my)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var Oy=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}};function By(i){return i===Fi||i===xo||i===yo}function zy(i,e,t,n,s,r){let o=new Hs,a=new Ru,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,T,I,C,N,z){let X=C.fog,D=N.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||K,$),oe=d[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let ie=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=ie!==void 0?ie.length:0,Ae=0;D.morphAttributes.position!==void 0&&(Ae=1),D.morphAttributes.normal!==void 0&&(Ae=2),D.morphAttributes.color!==void 0&&(Ae=3);let Fe,Q,ye,be;if(oe){let ve=jn[oe];Fe=ve.vertexShader,Q=ve.fragmentShader}else{Fe=x.vertexShader,Q=x.fragmentShader;let ve=a.getVertexShaderStage(x),nt=a.getFragmentShaderStage(x);a.update(x,ve,nt),ye=ve.id,be=nt.id}let Pe=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Oe=N.isInstancedMesh===!0,xt=N.isBatchedMesh===!0,De=!!x.map,je=!!x.matcap,tt=!!Y,Ye=tt&&Y.isPMREMTexture===!0,yt=!!x.aoMap,vt=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,Mn=!!x.displacementMap,Mt=!!x.emissiveMap,$t=!!x.metalnessMap,on=!!x.roughnessMap,Nt=x.anisotropy>0,B=x.clearcoat>0,an=x.diffuseRoughness>0,at=x.dispersion>0,lt=x.retroreflectivity>0,_e=x.iridescence>0,U=x.sheen>0,b=x.transmission>0,O=Nt&&!!x.anisotropyMap,y=B&&!!x.clearcoatMap,g=B&&!!x.clearcoatNormalMap,P=B&&!!x.clearcoatRoughnessMap,H=an&&!!x.diffuseRoughnessMap,V=_e&&!!x.iridescenceMap,ne=_e&&!!x.iridescenceThicknessMap,ce=U&&!!x.sheenColorMap,j=U&&!!x.sheenRoughnessMap,ee=!!x.specularMap,pe=!!x.specularColorMap,L=!!x.specularIntensityMap,te=b&&!!x.transmissionMap,J=b&&!!x.thicknessMap,me=!!x.gradientMap,de=!!x.alphaMap,fe=x.alphaTest>0,Le=!!x.alphaHash,Ve=!!x.extensions,le=Zn;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ne=Ye?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ge={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:Q,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:xt,batchingColor:xt&&N._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&N.instanceColor!==null,instancingMorph:Oe&&N.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:je,envMap:tt,envMapMode:tt&&Y.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Ne.length-1:null,envMapSize:Ye?Ne[0].width:null,aoMap:yt,lightMap:vt,bumpMap:Gt,normalMap:ut,displacementMap:Mn,emissiveMap:Mt,normalMapObjectSpace:ut&&x.normalMapType===uf,normalMapTangentSpace:ut&&x.normalMapType===rr,packedNormalMap:ut&&x.normalMapType===rr&&By(x.normalMap.format),metalnessMap:$t,roughnessMap:on,anisotropy:Nt,anisotropyMap:O,clearcoat:B,clearcoatMap:y,clearcoatNormalMap:g,clearcoatRoughnessMap:P,diffuseRoughness:an,diffuseRoughnessMap:H,dispersion:at,retroreflection:lt,iridescence:_e,iridescenceMap:V,iridescenceThicknessMap:ne,sheen:U,sheenColorMap:ce,sheenRoughnessMap:j,specularMap:ee,specularColorMap:pe,specularIntensityMap:L,transmission:b,transmissionMap:te,thicknessMap:J,gradientMap:me,opaque:x.transparent===!1&&x.blending===er&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:fe,alphaHash:Le,combine:x.combine,mapUv:De&&f(x.map.channel),aoMapUv:yt&&f(x.aoMap.channel),lightMapUv:vt&&f(x.lightMap.channel),bumpMapUv:Gt&&f(x.bumpMap.channel),normalMapUv:ut&&f(x.normalMap.channel),displacementMapUv:Mn&&f(x.displacementMap.channel),emissiveMapUv:Mt&&f(x.emissiveMap.channel),metalnessMapUv:$t&&f(x.metalnessMap.channel),roughnessMapUv:on&&f(x.roughnessMap.channel),anisotropyMapUv:O&&f(x.anisotropyMap.channel),clearcoatMapUv:y&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:g&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:V&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:pe&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:de&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ut||Nt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(De||de),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:z.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&Xe.getTransfer(x.map.colorSpace)===et,decodeVideoTextureEmissive:Mt&&x.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(x.emissiveMap.colorSpace)===et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===En,flipSided:x.side===Ht,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let T=d[x.type],I;if(T){let C=jn[T];I=Sf.clone(C.uniforms)}else I=x.uniforms;return I}function R(x,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new Fy(i,T,x,s),c.push(I),u.set(T,I)),I}function w(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:E}}function ky(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,_,v,m,p){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:_,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=_,S.materialVariant=o(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=m,S.group=p),e++,S}function l(d,f,_,v,m,p,S){S.reversedDepth===!0&&(m=-m);let R=a(d,f,_,v,m,p);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):t.push(R)}function c(d,f,_,v,m,p){let S=a(d,f,_,v,m,p);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,f){t.length>1&&t.sort(d||Hy),n.length>1&&n.sort(f||Gf),s.length>1&&s.sort(f||Gf)}function h(){for(let d=e,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Gy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vf,i.set(n,[o])):s>=r.length?(o=new Vf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Re};break;case"SpotLight":t={position:new k,direction:new k,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xy=0;function qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yy(i){let e=new Vy,t=Wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new ke,o=new ke;function a(c){let u=0,h=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,_=0,v=0,m=0,p=0,S=0,R=0,w=0,A=0,E=0,x=0,T=0,I=0,C=0;c.sort(qy);for(let z=0,X=c.length;z<X;z++){let D=c[z],K=D.color,$=D.intensity,Y=D.distance,oe=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Fi?oe=D.shadow.map.texture:oe=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=K.r*$,h+=K.g*$,d+=K.b*$;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],$);C++}else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ie=D.shadow,se=t.get(D);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[_]=se,n.sunShadowMap[_]=oe;let Ae=ie.getViewportCount();for(let Fe=0;Fe<Ae;Fe++)n.sunShadowMatrix[v+Fe]=ie.getMatrix(Fe),n.sunShadowCascade[v+Fe]=ie._cascadeData[Fe];v+=Ae,_++}n.sun[f]=Z,f++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ie=D.shadow,se=t.get(D);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(K).multiplyScalar($),Z.distance=Y,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[S]=Z;let ie=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,ie.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[S]=ie.matrix,D.castShadow){let se=t.get(D);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,n.spotShadow[S]=se,n.spotShadowMap[S]=oe,x++}S++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(K).multiplyScalar($),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=Z,R++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let ie=D.shadow,se=t.get(D);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,se.shadowCameraNear=ie.camera.near,se.shadowCameraFar=ie.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=oe,n.pointShadowMatrix[p]=D.shadow.matrix,E++}n.point[p]=Z,p++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar($),Z.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[w]=Z,w++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==S||N.rectAreaLength!==R||N.hemiLength!==w||N.numSunShadows!==_||N.numDirectionalShadows!==A||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==T||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=R,n.point.length=p,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=S,N.rectAreaLength=R,N.hemiLength=w,N.numSunShadows=_,N.numDirectionalShadows=A,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=T,N.numLightProbes=C,n.version=Xy++)}function l(c,u){let h=0,d=0,f=0,_=0,v=0,m=0,p=u.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let w=c[S];if(w.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),h++}else if(w.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(w.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(w.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Wf(i){let e=new Yy(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ky(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wf(i),e.set(s,[a])):r>=o.length?(a=new Wf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`,$y=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],jy=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Xf=new ke,Mo=new k,bu=new k;function Qy(i,e,t){let n=new Ni,s=new He,r=new He,o=new it,a=new Ea,l=new Aa,c={},u=t.maxTextureSize,h={[Kn]:Ht,[Ht]:Kn,[En]:En},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new kt;_.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let p=this.type;this.render=function(E,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Fa&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(as),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let X=p!==this.type;X&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(K=>K.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,K=E.length;D<K;D++){let $=E[D],Y=$.shadow;if(Y===void 0){Ie("WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let oe=Y.getFrameExtents();s.multiply(oe),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,Y.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Z,Y.map===null||X===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Qs){if($.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new gn(s.x,s.y,{format:Fi,type:kn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),Y.map.texture.name=$.name+".shadowMap",Y.map.depthTexture=new di(s.x,s.y,xn),Y.map.depthTexture.name=$.name+".shadowMapDepth",Y.map.depthTexture.format=ui,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=St,Y.map.depthTexture.magFilter=St}else $.isPointLight?(Y.map=new bo(s.x),Y.map.depthTexture=new Jr(s.x,zn)):(Y.map=new gn(s.x,s.y),Y.map.depthTexture=new di(s.x,s.y,zn)),Y.map.depthTexture.name=$.name+".shadowMap",Y.map.depthTexture.format=ui,this.type===ho?(Y.map.depthTexture.compareFunction=Z?uu:cu,Y.map.depthTexture.minFilter=Rt,Y.map.depthTexture.magFilter=Rt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=St,Y.map.depthTexture.magFilter=St);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ie=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();$.isPointLight!==!0&&Y.updateMatrices($,T);let se=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let Ae=0;Ae<ie;Ae++){let Fe=Y.getCamera(Ae);if($.isPointLight){let Q=Y.camera,ye=Y.matrix,be=$.distance||Q.far;be!==Q.far&&(Q.far=be,Q.updateProjectionMatrix()),Mo.setFromMatrixPosition($.matrixWorld),Q.position.copy(Mo),bu.copy(Q.position),bu.add($y[Ae]),Q.up.copy(jy[Ae]),Q.lookAt(bu),Q.updateMatrixWorld(),ye.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Xf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Xf,Q.coordinateSystem,Q.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(Y.map),i.clear());let Q=Y.getViewport(Ae);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),z.viewport(o)}n=Y.getFrustum(Ae),w(x,T,Fe,$,se,this.type)}Y.isPointLightShadow!==!0&&this.type===Qs&&S(Y,T),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,N)};function S(E,x){let T=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new gn(s.x,s.y,{format:Fi,type:kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,T,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,T,f,v,null)}function R(E,x,T,I){let C=null,N=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=C.uuid,X=x.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let K=D[X];K===void 0&&(K=C.clone(),D[X]=K,x.addEventListener("dispose",A)),C=K}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Qs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=T}return C}function w(E,x,T,I,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Qs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=e.update(E),K=E.material;if(Array.isArray(K)){let $=D.groups;for(let Y=0,oe=$.length;Y<oe;Y++){let Z=$[Y],ie=K[Z.materialIndex];if(ie&&ie.visible){let se=R(E,ie,I,N);E.onBeforeShadow(i,E,x,T,D,se,Z),i.renderBufferDirect(T,null,D,se,E,Z),E.onAfterShadow(i,E,x,T,D,se,Z)}}}else if(K.visible){let $=R(E,K,I,N);E.onBeforeShadow(i,E,x,T,D,$,null),i.renderBufferDirect(T,null,D,$,E,null),E.onAfterShadow(i,E,x,T,D,$,null)}}let X=E.children;for(let D=0,K=X.length;D<K;D++)w(X[D],x,T,I,C,N)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],C=E.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function ev(i,e){function t(){let L=!1,te=new it,J=null,me=new it(0,0,0,0);return{setMask:function(de){J!==de&&!L&&(i.colorMask(de,de,de,de),J=de)},setLocked:function(de){L=de},setClear:function(de,fe,Le,Ve,le){le===!0&&(de*=Ve,fe*=Ve,Le*=Ve),te.set(de,fe,Le,Ve),me.equals(te)===!1&&(i.clearColor(de,fe,Le,Ve),me.copy(te))},reset:function(){L=!1,J=null,me.set(-1,0,0,0)}}}function n(){let L=!1,te=!1,J=null,me=null,de=null;return{setReversed:function(fe){if(te!==fe){let Le=e.get("EXT_clip_control");fe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),te=fe;let Ve=de;de=null,this.setClear(Ve)}},getReversed:function(){return te},setTest:function(fe){fe?he(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(fe){J!==fe&&!L&&(i.depthMask(fe),J=fe)},setFunc:function(fe){if(te&&(fe=vf[fe]),me!==fe){switch(fe){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=fe}},setLocked:function(fe){L=fe},setClear:function(fe){de!==fe&&(de=fe,te&&(fe=1-fe),i.clearDepth(fe))},reset:function(){L=!1,J=null,me=null,de=null,te=!1}}}function s(){let L=!1,te=null,J=null,me=null,de=null,fe=null,Le=null,Ve=null,le=null;return{setTest:function(Ne){L||(Ne?he(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ne){te!==Ne&&!L&&(i.stencilMask(Ne),te=Ne)},setFunc:function(Ne,Ge,ve){(J!==Ne||me!==Ge||de!==ve)&&(i.stencilFunc(Ne,Ge,ve),J=Ne,me=Ge,de=ve)},setOp:function(Ne,Ge,ve){(fe!==Ne||Le!==Ge||Ve!==ve)&&(i.stencilOp(Ne,Ge,ve),fe=Ne,Le=Ge,Ve=ve)},setLocked:function(Ne){L=Ne},setClear:function(Ne){le!==Ne&&(i.clearStencil(Ne),le=Ne)},reset:function(){L=!1,te=null,J=null,me=null,de=null,fe=null,Le=null,Ve=null,le=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,_=[],v=null,m=!1,p=null,S=null,R=null,w=null,A=null,E=null,x=null,T=new Re(0,0,0),I=0,C=!1,N=null,z=null,X=null,D=null,K=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=oe>=2);let ie=null,se={},Ae=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Q=new it().fromArray(Ae),ye=new it().fromArray(Fe);function be(L,te,J,me){let de=new Uint8Array(4),fe=i.createTexture();i.bindTexture(L,fe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<J;Le++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(te+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return fe}let Pe={};Pe[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Us),Gt(!1),ut(Gc),he(i.CULL_FACE),yt(as);function he(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Oe(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function xt(L,te){return d[L]!==te?(i.bindFramebuffer(L,te),d[L]=te,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function De(L,te){let J=_,me=!1;if(L){J=f.get(te),J===void 0&&(J=[],f.set(te,J));let de=L.textures;if(J.length!==de.length||J[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Le=de.length;fe<Le;fe++)J[fe]=i.COLOR_ATTACHMENT0+fe;J.length=de.length,me=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,me=!0);me&&i.drawBuffers(J)}function je(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let tt={[ls]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};tt[Vd]=i.MIN,tt[Wd]=i.MAX;let Ye={[Xd]:i.ZERO,[qd]:i.ONE,[Yd]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[jd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(L,te,J,me,de,fe,Le,Ve,le,Ne){if(L===as){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),L!==kd){if(L!==p||Ne!==C){if((S!==ls||A!==ls)&&(i.blendEquation(i.FUNC_ADD),S=ls,A=ls),Ne)switch(L){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",L);break}else switch(L){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",L);break}R=null,w=null,E=null,x=null,T.set(0,0,0),I=0,p=L,C=Ne}return}de=de||te,fe=fe||J,Le=Le||me,(te!==S||de!==A)&&(i.blendEquationSeparate(tt[te],tt[de]),S=te,A=de),(J!==R||me!==w||fe!==E||Le!==x)&&(i.blendFuncSeparate(Ye[J],Ye[me],Ye[fe],Ye[Le]),R=J,w=me,E=fe,x=Le),(Ve.equals(T)===!1||le!==I)&&(i.blendColor(Ve.r,Ve.g,Ve.b,le),T.copy(Ve),I=le),p=L,C=!1}function vt(L,te){L.side===En?Oe(i.CULL_FACE):he(i.CULL_FACE);let J=L.side===Ht;te&&(J=!J),Gt(J),L.blending===er&&L.transparent===!1?yt(as):yt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let me=L.stencilWrite;a.setTest(me),me&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Mt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function ut(L){L!==Bd?(he(i.CULL_FACE),L!==z&&(L===Gc?i.cullFace(i.BACK):L===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),z=L}function Mn(L){L!==X&&(Y&&i.lineWidth(L),X=L)}function Mt(L,te,J){L?(he(i.POLYGON_OFFSET_FILL),(D!==te||K!==J)&&(D=te,K=J,o.getReversed()&&(te=-te,J=-J),i.polygonOffset(te,J))):Oe(i.POLYGON_OFFSET_FILL)}function $t(L){L?he(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function on(L){L===void 0&&(L=i.TEXTURE0+$-1),ie!==L&&(i.activeTexture(L),ie=L)}function Nt(L,te,J){J===void 0&&(ie===null?J=i.TEXTURE0+$-1:J=ie);let me=se[J];me===void 0&&(me={type:void 0,texture:void 0},se[J]=me),(me.type!==L||me.texture!==te)&&(ie!==J&&(i.activeTexture(J),ie=J),i.bindTexture(L,te||Pe[L]),me.type=L,me.texture=te)}function B(){let L=se[ie];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function lt(){try{i.texSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function _e(){try{i.texSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function U(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function b(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function O(){try{i.texStorage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function g(){try{i.texImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function P(){try{i.texImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function H(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function V(L,te){h[L]!==te&&(i.pixelStorei(L,te),h[L]=te)}function ne(L){Q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Q.copy(L))}function ce(L){ye.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function j(L,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let me=J.get(L);me===void 0&&(me=i.getUniformBlockIndex(te,L.name),i.uniformBlockBinding(te,me,me),J.set(L,me))}function ee(L,te,J){let de=c.get(te).get(L);l[de]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,J),l[de]=J)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ie=null,se={},d={},l={},f=new WeakMap,_=[],v=null,m=!1,p=null,S=null,R=null,w=null,A=null,E=null,x=null,T=new Re(0,0,0),I=0,C=!1,N=null,z=null,X=null,D=null,K=null,Q.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Oe,bindFramebuffer:xt,drawBuffers:De,useProgram:je,setBlending:yt,setMaterial:vt,setFlipSided:Gt,setCullFace:ut,setLineWidth:Mn,setPolygonOffset:Mt,setScissorTest:$t,activeTexture:on,bindTexture:Nt,unbindTexture:B,compressedTexImage2D:an,compressedTexImage3D:at,texImage2D:g,texImage3D:P,pixelStorei:V,getParameter:H,updateUBOMapping:j,uniformBlockBinding:ee,texStorage2D:O,texStorage3D:y,texSubImage2D:lt,texSubImage3D:_e,compressedTexSubImage2D:U,compressedTexSubImage3D:b,scissor:ne,viewport:ce,reset:pe}}function tv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,h=new Set,d,f=new WeakMap,_=new Set,v=new FinalizationRegistry(y=>_.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(y,g){return m?new OffscreenCanvas(y,g):Bs("canvas")}function S(y,g,P){let H=1,V=O(y);if((V.width>P||V.height>P)&&(H=P/Math.max(V.width,V.height)),H<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ne=Math.floor(H*V.width),ce=Math.floor(H*V.height);d===void 0&&(d=p(ne,ce));let j=g?p(ne,ce):d;return j.width=ne,j.height=ce,j.getContext("2d").drawImage(y,0,0,ne,ce),Ie("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+ne+"x"+ce+")."),j}else return"data"in y&&Ie("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),y;return y}function R(y){return y.generateMipmaps}function w(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(y,g,P,H,V,ne=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ce;H&&(ce=e.get("EXT_texture_norm16"),ce||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=g;if(g===i.RED&&(P===i.FLOAT&&(j=i.R32F),P===i.HALF_FLOAT&&(j=i.R16F),P===i.UNSIGNED_BYTE&&(j=i.R8),P===i.UNSIGNED_SHORT&&ce&&(j=ce.R16_EXT),P===i.SHORT&&ce&&(j=ce.R16_SNORM_EXT)),g===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(j=i.R8UI),P===i.UNSIGNED_SHORT&&(j=i.R16UI),P===i.UNSIGNED_INT&&(j=i.R32UI),P===i.BYTE&&(j=i.R8I),P===i.SHORT&&(j=i.R16I),P===i.INT&&(j=i.R32I)),g===i.RG&&(P===i.FLOAT&&(j=i.RG32F),P===i.HALF_FLOAT&&(j=i.RG16F),P===i.UNSIGNED_BYTE&&(j=i.RG8),P===i.UNSIGNED_SHORT&&ce&&(j=ce.RG16_EXT),P===i.SHORT&&ce&&(j=ce.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(j=i.RG8UI),P===i.UNSIGNED_SHORT&&(j=i.RG16UI),P===i.UNSIGNED_INT&&(j=i.RG32UI),P===i.BYTE&&(j=i.RG8I),P===i.SHORT&&(j=i.RG16I),P===i.INT&&(j=i.RG32I)),g===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(j=i.RGB8UI),P===i.UNSIGNED_SHORT&&(j=i.RGB16UI),P===i.UNSIGNED_INT&&(j=i.RGB32UI),P===i.BYTE&&(j=i.RGB8I),P===i.SHORT&&(j=i.RGB16I),P===i.INT&&(j=i.RGB32I)),g===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),P===i.UNSIGNED_INT&&(j=i.RGBA32UI),P===i.BYTE&&(j=i.RGBA8I),P===i.SHORT&&(j=i.RGBA16I),P===i.INT&&(j=i.RGBA32I)),g===i.RGB&&(P===i.UNSIGNED_SHORT&&ce&&(j=ce.RGB16_EXT),P===i.SHORT&&ce&&(j=ce.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),g===i.RGBA){let ee=ne?Ur:Xe.getTransfer(V);P===i.FLOAT&&(j=i.RGBA32F),P===i.HALF_FLOAT&&(j=i.RGBA16F),P===i.UNSIGNED_BYTE&&(j=ee===et?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&ce&&(j=ce.RGBA16_EXT),P===i.SHORT&&ce&&(j=ce.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(y,g){let P;return y?g===null||g===zn||g===hs?P=i.DEPTH24_STENCIL8:g===xn?P=i.DEPTH32F_STENCIL8:g===ir&&(P=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===zn||g===hs?P=i.DEPTH_COMPONENT24:g===xn?P=i.DEPTH_COMPONENT32F:g===ir&&(P=i.DEPTH_COMPONENT16),P}function T(y,g){return R(y)===!0||y.isFramebufferTexture&&y.minFilter!==St&&y.minFilter!==Rt?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function I(y){let g=new WeakRef(y);n.get(y).__ref=g,_.add(g),v.register(y,g,g)}function C(y){let g=n.get(y).__ref;g!==void 0&&(_.delete(g),v.unregister(g))}function N(y){X(y.target)}function z(y){D(y.target)}function X(y){y.removeEventListener("dispose",N),C(y),$(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&h.delete(y)}function D(y){y.removeEventListener("dispose",z),C(y),oe(y)}function K(){for(let y of _){let g=y.deref();g!==void 0&&(g.isRenderTarget===!0?D(g):X(g))}_.clear(),h.clear()}function $(y){let g=n.get(y);if(g.__webglInit===void 0)return;let P=y.source,H=f.get(P);if(H){let V=H[g.__cacheKey];V.usedTimes--,V.usedTimes===0&&Y(y),Object.keys(H).length===0&&f.delete(P)}n.remove(y)}function Y(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let P=y.source,H=f.get(P);delete H[g.__cacheKey],o.memory.textures--}function oe(y){let g=n.get(y);g.__depthDisposeCallback&&g.__depthDisposeCallback();let P=y.depthTexture;if(P&&P.renderTarget===y&&X(P),y.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(g.__webglFramebuffer[V]))for(let ne=0;ne<g.__webglFramebuffer[V].length;ne++)i.deleteFramebuffer(g.__webglFramebuffer[V][ne]);else i.deleteFramebuffer(g.__webglFramebuffer[V]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[V])}else{if(Array.isArray(g.__webglFramebuffer))for(let V=0;V<g.__webglFramebuffer.length;V++)i.deleteFramebuffer(g.__webglFramebuffer[V]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let V=0;V<g.__webglColorRenderbuffer.length;V++)g.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[V]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let H=y.textures;for(let V=0,ne=H.length;V<ne;V++){let ce=n.get(H[V]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(H[V])}n.remove(y)}let Z=0;function ie(){Z=0}function se(){return Z}function Ae(y){Z=y}function Fe(){let y=Z;return y>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,y}function Q(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.mipmapsAutoUpdate),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function ye(y,g){let P=n.get(y);if(y.isVideoTexture&&U(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&P.__version!==y.version){let H=y.image;if(H===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(P,y,g);return}}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+g)}function be(y,g){let P=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){vt(P,y,g);return}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+g)}function Pe(y,g){let P=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){vt(P,y,g);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+g)}function he(y,g){let P=n.get(y);if(y.version>0&&P.__version!==y.version){Gt(P,y,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+g)}let Oe={[Vn]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Fs]:i.MIRRORED_REPEAT},xt={[St]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[us]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[nr]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},De={[df]:i.NEVER,[hu]:i.ALWAYS,[ff]:i.LESS,[cu]:i.LEQUAL,[pf]:i.EQUAL,[uu]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function je(y,g){if(g.type===xn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Rt||g.magFilter===nr||g.magFilter===us||g.magFilter===An||g.minFilter===Rt||g.minFilter===nr||g.minFilter===us||g.minFilter===An)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Oe[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Oe[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Oe[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,xt[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,xt[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,De[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===St||g.minFilter!==us&&g.minFilter!==An||g.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function tt(y,g){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",N),I(g));let H=g.source,V=f.get(H);V===void 0&&(V={},f.set(H,V));let ne=Q(g);if(ne!==y.__cacheKey){V[ne]===void 0&&(V[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),V[ne].usedTimes++;let ce=V[y.__cacheKey];ce!==void 0&&(V[y.__cacheKey].usedTimes--,ce.usedTimes===0&&Y(g)),y.__cacheKey=ne,y.__webglTexture=V[ne].texture}return P}function Ye(y,g,P){return Math.floor(Math.floor(y/P)/g)}function yt(y,g,P,H){let ne=y.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,P,H,g.data);else{ne.sort((L,te)=>L.start-te.start);let ce=0;for(let L=1;L<ne.length;L++){let te=ne[ce],J=ne[L],me=te.start+te.count,de=Ye(J.start,g.width,4),fe=Ye(te.start,g.width,4);J.start<=me+1&&de===fe&&Ye(J.start+J.count-1,g.width,4)===de?te.count=Math.max(te.count,J.start+J.count-te.start):(++ce,ne[ce]=J)}ne.length=ce+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let L=0,te=ne.length;L<te;L++){let J=ne[L],me=Math.floor(J.start/4),de=Math.ceil(J.count/4),fe=me%g.width,Le=Math.floor(me/g.width),Ve=de,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,fe,Le,Ve,le,P,H,g.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function vt(y,g,P){let H=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(H=i.TEXTURE_3D);let V=tt(y,g),ne=g.source;t.bindTexture(H,y.__webglTexture,i.TEXTURE0+P);let ce=n.get(ne);if(ne.version!==ce.__version||V===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let le=Xe.getPrimaries(Xe.workingColorSpace),Ne=g.colorSpace===yi?null:Xe.getPrimaries(g.colorSpace),Ge=g.colorSpace===yi||le===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let ee=S(g.image,!1,s.maxTextureSize);ee=b(g,ee);let pe=r.convert(g.format,g.colorSpace),L=r.convert(g.type),te=E(g.internalFormat,pe,L,g.normalized,g.colorSpace,g.isVideoTexture);je(H,g);let J,me=g.mipmaps,de=g.isVideoTexture!==!0,fe=ce.__version===void 0||V===!0,Le=ne.dataReady,Ve=T(g,ee);if(g.isDepthTexture)te=x(g.format===xi,g.type),fe&&(de?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,pe,L,null));else if(g.isDataTexture)if(me.length>0){de&&fe&&t.texStorage2D(i.TEXTURE_2D,Ve,te,me[0].width,me[0].height);for(let le=0,Ne=me.length;le<Ne;le++)J=me[le],de?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,pe,L,J.data):t.texImage2D(i.TEXTURE_2D,le,te,J.width,J.height,0,pe,L,J.data);g.generateMipmaps=!1}else de?(fe&&t.texStorage2D(i.TEXTURE_2D,Ve,te,ee.width,ee.height),Le&&yt(g,ee,pe,L)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,pe,L,ee.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){de&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,te,me[0].width,me[0].height,ee.depth);for(let le=0,Ne=me.length;le<Ne;le++)if(J=me[le],g.format!==Rn)if(pe!==null)if(de){if(Le)if(g.layerUpdates.size>0){let Ge=Mu(J.width,J.height,g.format,g.type);for(let ve of g.layerUpdates){let nt=J.data.subarray(ve*Ge/J.data.BYTES_PER_ELEMENT,(ve+1)*Ge/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ve,J.width,J.height,1,pe,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,ee.depth,pe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,te,J.width,J.height,ee.depth,0,J.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,ee.depth,pe,L,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,te,J.width,J.height,ee.depth,0,pe,L,J.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{de&&fe&&t.texStorage2D(i.TEXTURE_2D,Ve,te,me[0].width,me[0].height);for(let le=0,Ne=me.length;le<Ne;le++)J=me[le],g.format!==Rn?pe!==null?de?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,pe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,le,te,J.width,J.height,0,J.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,pe,L,J.data):t.texImage2D(i.TEXTURE_2D,le,te,J.width,J.height,0,pe,L,J.data)}else if(g.isDataArrayTexture)if(de){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,te,ee.width,ee.height,ee.depth),Le)if(g.layerUpdates.size>0){let le=Mu(ee.width,ee.height,g.format,g.type);for(let Ne of g.layerUpdates){let Ge=ee.data.subarray(Ne*le/ee.data.BYTES_PER_ELEMENT,(Ne+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,ee.width,ee.height,1,pe,L,Ge)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,L,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,pe,L,ee.data);else if(g.isData3DTexture)de?(fe&&t.texStorage3D(i.TEXTURE_3D,Ve,te,ee.width,ee.height,ee.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,L,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,pe,L,ee.data);else if(g.isFramebufferTexture){if(fe)if(de)t.texStorage2D(i.TEXTURE_2D,Ve,te,ee.width,ee.height);else{let le=ee.width,Ne=ee.height;for(let Ge=0;Ge<Ve;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,te,le,Ne,0,pe,L,null),le>>=1,Ne>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ee.parentNode!==le){le.appendChild(ee),h.add(g),le.onpaint=Ne=>{let Ge=Ne.changedElements;for(let ve of h)Ge.includes(ve.image)&&(ve.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let Ge=i.RGBA,ve=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ge,ve,nt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(de&&fe){let le=O(me[0]);t.texStorage2D(i.TEXTURE_2D,Ve,te,le.width,le.height)}for(let le=0,Ne=me.length;le<Ne;le++)J=me[le],de?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,pe,L,J):t.texImage2D(i.TEXTURE_2D,le,te,pe,L,J);g.generateMipmaps=!1}else if(de){if(fe){let le=O(ee);t.texStorage2D(i.TEXTURE_2D,Ve,te,le.width,le.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,L,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,pe,L,ee);R(g)&&g.mipmapsAutoUpdate===!0&&w(H),ce.__version=ne.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Gt(y,g,P){if(g.image.length!==6)return;let H=tt(y,g),V=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+P);let ne=n.get(V);if(V.version!==ne.__version||H===!0){t.activeTexture(i.TEXTURE0+P);let ce=Xe.getPrimaries(Xe.workingColorSpace),j=g.colorSpace===yi?null:Xe.getPrimaries(g.colorSpace),ee=g.colorSpace===yi||ce===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let pe=g.isCompressedTexture||g.image[0].isCompressedTexture,L=g.image[0]&&g.image[0].isDataTexture,te=[];for(let ve=0;ve<6;ve++)!pe&&!L?te[ve]=S(g.image[ve],!0,s.maxCubemapSize):te[ve]=L?g.image[ve].image:g.image[ve],te[ve]=b(g,te[ve]);let J=te[0],me=r.convert(g.format,g.colorSpace),de=r.convert(g.type),fe=E(g.internalFormat,me,de,g.normalized,g.colorSpace),Le=g.isVideoTexture!==!0,Ve=ne.__version===void 0||H===!0,le=V.dataReady,Ne=T(g,J);je(i.TEXTURE_CUBE_MAP,g);let Ge;if(g.isDepthTexture){if(fe=x(g.format===xi,g.type),Ve)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,J.width,J.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,J.width,J.height,0,me,de,null)}else if(pe){Le&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,fe,J.width,J.height);for(let ve=0;ve<6;ve++){Ge=te[ve].mipmaps;for(let nt=0;nt<Ge.length;nt++){let Dt=Ge[nt];g.format!==Rn?me!==null?Le?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,0,0,Dt.width,Dt.height,me,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,fe,Dt.width,Dt.height,0,Dt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,0,0,Dt.width,Dt.height,me,de,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,fe,Dt.width,Dt.height,0,me,de,Dt.data)}}}else{if(Ge=g.mipmaps,Le&&Ve){Ge.length>0&&Ne++;let ve=O(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,fe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(L){Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te[ve].width,te[ve].height,me,de,te[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,te[ve].width,te[ve].height,0,me,de,te[ve].data);for(let nt=0;nt<Ge.length;nt++){let bi=Ge[nt].image[ve].image;Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,0,0,bi.width,bi.height,me,de,bi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,fe,bi.width,bi.height,0,me,de,bi.data)}}else{Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,me,de,te[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,me,de,te[ve]);for(let nt=0;nt<Ge.length;nt++){let Dt=Ge[nt];Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,0,0,me,de,Dt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,fe,me,de,Dt.image[ve])}}}R(g)&&g.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ne.__version=V.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function ut(y,g,P,H,V,ne){let ce=r.convert(P.format,P.colorSpace),j=r.convert(P.type),ee=E(P.internalFormat,ce,j,P.normalized,P.colorSpace),pe=n.get(g),L=n.get(P);if(L.__renderTarget=g,!pe.__hasExternalTextures){let te=Math.max(1,g.width>>ne),J=Math.max(1,g.height>>ne);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,ne,ee,te,J,g.depth,0,ce,j,null):t.texImage2D(V,ne,ee,te,J,0,ce,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),_e(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,V,L.__webglTexture,0,lt(g)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,V,L.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(y,g,P){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let H=g.depthTexture,V=H&&H.isDepthTexture?H.type:null,ne=x(g.stencilBuffer,V),ce=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(g),ne,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(g),ne,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ne,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,y)}else{let H=g.textures;for(let V=0;V<H.length;V++){let ne=H[V],ce=r.convert(ne.format,ne.colorSpace),j=r.convert(ne.type),ee=E(ne.internalFormat,ce,j,ne.normalized,ne.colorSpace);_e(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(g),ee,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(g),ee,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ee,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(y,g,P){let H=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=n.get(g.depthTexture);V.__renderTarget=g;let ne=H?g.depthTexture.image[0]:g.depthTexture.image;(!V.__webglTexture||ne.width!==g.width||ne.height!==g.height)&&(ne.width=g.width,ne.height=g.height,g.depthTexture.needsUpdate=!0),H?he(g.depthTexture,0):ye(g.depthTexture,0);let ce=V.__webglTexture,j=lt(g),ee=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,pe=g.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===ui)_e(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,ce,0);else if(g.depthTexture.format===xi)_e(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(y){let g=n.get(y),P=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let H=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),H){let V=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,H.removeEventListener("dispose",V)};H.addEventListener("dispose",V),g.__depthDisposeCallback=V}g.__boundDepthTexture=H}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(P)for(let H=0;H<6;H++)Mt(g.__webglFramebuffer[H],y,H);else y.texture.mipmaps.length>0?Mt(g.__webglFramebuffer[0],y,0):Mt(g.__webglFramebuffer,y,0);else if(P){g.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[H]),g.__webglDepthbuffer[H]===void 0)g.__webglDepthbuffer[H]=i.createRenderbuffer(),Mn(g.__webglDepthbuffer[H],y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=g.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,ne)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Mn(g.__webglDepthbuffer,y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(y,g,P){let H=n.get(y);g!==void 0&&ut(H.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&$t(y)}function Nt(y){let g=y.texture,P=n.get(y),H=n.get(g);y.addEventListener("dispose",z),I(y);let V=y.textures,ne=y.isWebGLCubeRenderTarget===!0,ce=V.length>1;if(ce||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=g.version,o.memory.textures++),ne){P.__webglFramebuffer=[];for(let j=0;j<6;j++)if(g.mipmaps.length>0){P.__webglFramebuffer[j]=[];for(let ee=0;ee<g.mipmaps.length;ee++)P.__webglFramebuffer[j][ee]=i.createFramebuffer()}else P.__webglFramebuffer[j]=i.createFramebuffer()}else{if(g.mipmaps.length>0){P.__webglFramebuffer=[];for(let j=0;j<g.mipmaps.length;j++)P.__webglFramebuffer[j]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(ce)for(let j=0,ee=V.length;j<ee;j++){let pe=n.get(V[j]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&_e(y)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let j=0;j<V.length;j++){let ee=V[j];P.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[j]);let pe=r.convert(ee.format,ee.colorSpace),L=r.convert(ee.type),te=E(ee.internalFormat,pe,L,ee.normalized,ee.colorSpace,y.isXRRenderTarget===!0),J=lt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,te,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,P.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Mn(P.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),je(i.TEXTURE_CUBE_MAP,g);for(let j=0;j<6;j++)if(g.mipmaps.length>0)for(let ee=0;ee<g.mipmaps.length;ee++)ut(P.__webglFramebuffer[j][ee],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else ut(P.__webglFramebuffer[j],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);R(g)?w(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let j=0,ee=V.length;j<ee;j++){let pe=V[j],L=n.get(pe),te=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(te=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,L.__webglTexture),je(te,pe),ut(P.__webglFramebuffer,y,pe,i.COLOR_ATTACHMENT0+j,te,0),R(pe)&&w(te)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(j=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,H.__webglTexture),je(j,g),g.mipmaps.length>0)for(let ee=0;ee<g.mipmaps.length;ee++)ut(P.__webglFramebuffer[ee],y,g,i.COLOR_ATTACHMENT0,j,ee);else ut(P.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,j,0);R(g)?w(j):g.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&$t(y)}function B(y){let g=y.textures;for(let P=0,H=g.length;P<H;P++){let V=g[P];if(R(V)&&V.mipmapsAutoUpdate===!0){let ne=A(y),ce=n.get(V).__webglTexture;t.bindTexture(ne,ce),w(ne),t.unbindTexture()}}}let an=[];function at(y){if(y.samples>0){if(_e(y)===!1){let g=y.textures,P=y.width,H=y.height,V=i.COLOR_BUFFER_BIT,ne=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(y),j=g.length>1;if(j)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[pe]);let L=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,P,H,0,0,P,H,V,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+pe),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&an.push(ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[pe]);let L=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function lt(y){return Math.min(s.maxSamples,y.samples)}function _e(y){let g=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function U(y){let g=o.render.frame;u.get(y)!==g&&(u.set(y,g),y.update())}function b(y,g){let P=y.colorSpace,H=y.format,V=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==en&&P!==yi&&(Xe.getTransfer(P)===et?(H!==Rn||V!==hn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",P)),g}function O(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=ie,this.getTextureUnits=se,this.setTextureUnits=Ae,this.setTexture2D=ye,this.setTexture2DArray=be,this.setTexture3D=Pe,this.setTextureCube=he,this.rebindTextures=on,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=_e,this.dispose=K}function nv(i,e){function t(n,s=yi){let r,o=Xe.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===au)return i.RGB;if(n===Rn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Va)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===_o)if(o===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Ka||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===ja||n===Qa||n===el||n===tl||n===xo||n===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===ja)return o===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===el)return r.COMPRESSED_R11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===ul||n===hl||n===dl||n===fl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===xl||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===Ml||n===yo||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null,v=typeof XRWebGLBinding<"u",m=new Iu,p={},S=t.getContextAttributes(),R=null,w=null,A=[],E=[],x=new He,T=null,I=null,C=new At;C.viewport=new it;let N=new At;N.viewport=new it;let z=[C,N],X=new Ua,D=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ye=A[Q];return ye===void 0&&(ye=new Gs,A[Q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Q){let ye=A[Q];return ye===void 0&&(ye=new Gs,A[Q]=ye),ye.getGripSpace()},this.getHand=function(Q){let ye=A[Q];return ye===void 0&&(ye=new Gs,A[Q]=ye),ye.getHandSpace()};function $(Q){let ye=E.indexOf(Q.inputSource);if(ye===-1)return;let be=A[ye];be!==void 0&&(be.update(Q.inputSource,Q.frame,c||o),be.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",oe);for(let Q=0;Q<A.length;Q++){let ye=E[Q];ye!==null&&(E[Q]=null,A[Q].disconnect(ye))}D=null,K=null,m.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(R),f=null,d=null,h=null,s=null,w=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Pe=null,he=null;S.depth&&(he=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?xi:ui,Pe=S.stencil?hs:zn);let Oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new gn(d.textureWidth,d.textureHeight,{format:Rn,type:hn,depthTexture:new di(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new gn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(Q){for(let ye=0;ye<Q.removed.length;ye++){let be=Q.removed[ye],Pe=E.indexOf(be);Pe>=0&&(E[Pe]=null,A[Pe].disconnect(be))}for(let ye=0;ye<Q.added.length;ye++){let be=Q.added[ye],Pe=E.indexOf(be);if(Pe===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=E.length){E.push(be),Pe=Oe;break}else if(E[Oe]===null){E[Oe]=be,Pe=Oe;break}if(Pe===-1)break}let he=A[Pe];he&&he.connect(be)}}function Z(Q,ye){ye===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ye.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ye=Q.near,be=Q.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(be=m.depthFar)),X.near=N.near=C.near=ye,X.far=N.far=C.far=be,(D!==X.near||K!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,K=X.far),X.layers.mask=Q.layers.mask|6,C.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let Pe=Q.parent,he=X.cameras;Z(X,Pe);for(let Oe=0;Oe<he.length;Oe++)Z(he[Oe],Pe);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),ie(Q,X,Pe)};function ie(Q,ye,be){be===null?Q.matrix.copy(ye.matrixWorld):(Q.matrix.copy(be.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ye.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ye.projectionMatrix),Q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ns*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(Q){return p[Q]};let se=null;function Ae(Q,ye){if(u=ye.getViewerPose(c||o),_=ye,u!==null){let be=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Pe=!1;be.length!==X.cameras.length&&(X.cameras.length=0,Pe=!0);for(let De=0;De<be.length;De++){let je=be[De],tt=null;if(f!==null)tt=f.getViewport(je);else{let yt=h.getViewSubImage(d,je);tt=yt.viewport,De===0&&(e.setRenderTargetTextures(w,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(w))}let Ye=z[De];Ye===void 0&&(Ye=new At,Ye.layers.enable(De),Ye.viewport=new it,z[De]=Ye),Ye.matrix.fromArray(je.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(je.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(tt.x,tt.y,tt.width,tt.height),De===0&&(X.matrix.copy(Ye.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Pe===!0&&X.cameras.push(Ye)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let De=h.getDepthInformation(be[0]);De&&De.isValid&&De.texture&&m.init(De,s.renderState)}if(he&&he.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let De=0;De<be.length;De++){let je=be[De].camera;if(je){let tt=p[je];tt||(tt=new $r,p[je]=tt);let Ye=h.getCameraImage(je);tt.sourceTexture=Ye}}}}for(let be=0;be<A.length;be++){let Pe=E[be],he=A[be];Pe!==null&&he!==void 0&&he.update(Pe,ye,c||o)}se&&se(Q,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),_=null}let Fe=new qf;Fe.setAnimationLoop(Ae),this.setAnimationLoop=function(Q){se=Q},this.dispose=function(){}}},rv=new ke,np=new Be;np.set(-1,0,0,0,1,0,0,0,1);function ov(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,R,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,R):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),R=S.envMap,w=S.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(np),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=R*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function av(i,e,t,n){let s={},r={};function o(S,R){let w=R.program;n.uniformBlockBinding(S,w,s[S.id])}function a(S,R){let w=s[S.id];w===void 0&&(_(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",m));let A=R.program;n.updateUBOMapping(S,A);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let R=i.createBuffer(),w=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],w=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,x=w.length;E<x;E++){let T=w[E];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)u(T[I],E,I,A);else u(T,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,R,w,A){if(d(S,R,w,A)===!0){let E=S.__offset,x=S.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let C=x[I],N=v(C,!0);h(C,S.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function h(S,R,w){typeof S=="number"||typeof S=="boolean"?R[w]=S:S.isMatrix3?(R[w]=S.elements[0],R[w+1]=S.elements[1],R[w+2]=S.elements[2],R[w+3]=0,R[w+4]=S.elements[3],R[w+5]=S.elements[4],R[w+6]=S.elements[5],R[w+7]=0,R[w+8]=S.elements[6],R[w+9]=S.elements[7],R[w+10]=S.elements[8],R[w+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-w),w):S.toArray(R,w)}function d(S,R,w,A){let E=S.value,x=R+"_"+w;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let T=A[x],I=!1;for(let C=0;C<E.length;C++)f(E[C],T,C)===!0&&(I=!0);return I}return f(E,A,x)}function f(S,R,w){if(R[w]===void 0)return typeof S=="number"||typeof S=="boolean"?R[w]=S:ArrayBuffer.isView(S)?R[w]=S.slice():R[w]=S.clone(),!0;{let A=R[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return R[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){let R=S.uniforms,w=0,A=16;for(let x=0,T=R.length;x<T;x++){let I=Array.isArray(R[x])?R[x]:[R[x]];for(let C=0,N=I.length;C<N;C++){let z=I[C],X=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(R[x])||Array.isArray(z.value),K=w;for(let Y=0,oe=X.length;Y<oe;Y++){let Z=X[Y],ie=v(Z,D),se=w%A,Ae=se%ie.boundary,Fe=se+Ae;w+=Ae,Fe!==0&&A-Fe<ie.storage&&(w+=A-Fe),Y===0&&(K=w),w+=ie.storage}let $=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new $((w-K)/Float32Array.BYTES_PER_ELEMENT),z.__offset=K}}let E=w%A;return E>0&&(w+=A-E),S.__size=w,S.__cache={},this}function v(S,R){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){let R=S.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:p}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function cv(){return $n===null&&($n=new qs(lv,16,16,Fi,kn),$n.name="DFG_LUT",$n.minFilter=Rt,$n.magFilter=Rt,$n.wrapS=bn,$n.wrapT=bn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Rl=class{constructor(e={}){let{canvas:t=_f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=hn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let v=f,m=new Set([qa,Xa,Wa]),p=new Set([hn,zn,ir,hs,Ha,Ga]),S=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,z=null,X=null,D=null,K=null;this._outputColorSpace=Et;let $=0,Y=0,oe=null,Z=-1,ie=null,se=new it,Ae=new it,Fe=null,Q=new Re(0),ye=0,be=t.width,Pe=t.height,he=1,Oe=null,xt=null,De=new it(0,0,be,Pe),je=new it(0,0,be,Pe),tt=!1,Ye=new Ni,yt=new Sa,vt=!1,Gt=!1,ut=new ke,Mn=new k,Mt=new it,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function Nt(){return oe===null?he:1}let B=n;function an(M,F){return t.getContext(M,F)}let at,lt,_e,U,b,O,y,g,P,H,V,ne,ce,j,ee,pe,L,te,J,me,de,fe,Le;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",ve,!1),B===null){let F="webgl2";if(B=an(F,M),B===null)throw an(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(M){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ue("WebGLRenderer: "+M.message),M}function Ve(){at=new vx(B),at.init(),de=new nv(B,at),lt=new cx(B,at,e,de),_e=new ev(B,at),lt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),X=B.createFramebuffer(),D=B.createFramebuffer(),K=B.createFramebuffer(),U=new bx(B),b=new ky,O=new tv(B,at,_e,b,lt,de,U),y=new yx(C),g=new Tg(B),fe=new ax(B,g),P=new Mx(B,g,U,fe),H=new Tx(B,P,g,fe,U),te=new wx(B,lt,O),ee=new ux(b),V=new zy(C,y,at,lt,fe,ee),ne=new ov(C,b),ce=new Gy,j=new Ky(at),L=new ox(C,y,_e,H,_,l),pe=new Qy(C,H,lt),Le=new av(B,U,lt,_e),J=new lx(B,at,U),me=new Sx(B,at,U),U.programs=V.programs,C.capabilities=lt,C.extensions=at,C.properties=b,C.renderLists=ce,C.shadowMap=pe,C.state=_e,C.info=U}v!==hn&&(I=new Ax(v,t.width,t.height,a,s,r));let le=new Pu(C,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let M=at.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=at.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(M){M!==void 0&&(he=M,this.setSize(be,Pe,!1))},this.getSize=function(M){return M.set(be,Pe)},this.setSize=function(M,F,q=!0){if(le.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}be=M,Pe=F,t.width=Math.floor(M*he),t.height=Math.floor(F*he),q===!0&&(t.style.width=M+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(be*he,Pe*he).floor()},this.setDrawingBufferSize=function(M,F,q){be=M,Pe=F,he=q,t.width=Math.floor(M*q),t.height=Math.floor(F*q),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(v===hn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(se)},this.getViewport=function(M){return M.copy(De)},this.setViewport=function(M,F,q,G){M.isVector4?De.set(M.x,M.y,M.z,M.w):De.set(M,F,q,G),_e.viewport(se.copy(De).multiplyScalar(Nt()).round())},this.getScissor=function(M){return M.copy(je)},this.setScissor=function(M,F,q,G){M.isVector4?je.set(M.x,M.y,M.z,M.w):je.set(M,F,q,G),_e.scissor(Ae.copy(je).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){_e.setScissorTest(tt=M)},this.setOpaqueSort=function(M){Oe=M},this.setTransparentSort=function(M){xt=M},this.getClearColor=function(M){return M.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,q=!0){let G=0;if(M){let W=!1;if(oe!==null){let xe=oe.texture.format;W=m.has(xe)}if(W){let xe=oe.texture.type,we=p.has(xe),ge=L.getClearColor(),Se=L.getClearAlpha(),Ce=ge.r,ze=ge.g,Ze=ge.b;we?(S[0]=Ce,S[1]=ze,S[2]=Ze,S[3]=Se,B.clearBufferuiv(B.COLOR,0,S)):(R[0]=Ce,R[1]=ze,R[2]=Ze,R[3]=Se,B.clearBufferiv(B.COLOR,0,R))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),L.dispose(),ce.dispose(),j.dispose(),O.dispose(),b.dispose(),y.dispose(),H.dispose(),P.dispose(),fe.dispose(),Le.dispose(),V.dispose(),le.dispose(),le.removeEventListener("sessionstart",kh),le.removeEventListener("sessionend",Hh),qi.stop()};function Ne(M){M.preventDefault(),Fr("WebGLRenderer: Context Lost."),N=!0}function Ge(){Fr("WebGLRenderer: Context Restored."),N=!1;let M=U.autoReset,F=pe.enabled,q=pe.autoUpdate,G=pe.needsUpdate,W=pe.type;Ve(),U.autoReset=M,pe.enabled=F,pe.autoUpdate=q,pe.needsUpdate=G,pe.type=W}function ve(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function nt(M){let F=M.target;F.removeEventListener("dispose",nt),Dt(F)}function Dt(M){bi(M),b.remove(M)}function bi(M){let F=b.get(M).programs;F!==void 0&&(F.forEach(function(q){V.releaseProgram(q)}),M.isShaderMaterial&&V.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,q,G,W,xe){F===null&&(F=$t);let we=W.isMesh&&W.matrixWorld.determinantAffine()<0,ge=_m(M,F,q,G,W);_e.setMaterial(G,we);let Se=q.index,Ce=1;if(G.wireframe===!0){if(Se=P.getWireframeAttribute(q),Se===void 0)return;Ce=2}let ze=q.drawRange,Ze=q.attributes.position,Te=ze.start*Ce,Je=(ze.start+ze.count)*Ce;xe!==null&&(Te=Math.max(Te,xe.start*Ce),Je=Math.min(Je,(xe.start+xe.count)*Ce)),Se!==null?(Te=Math.max(Te,0),Je=Math.min(Je,Se.count)):Ze!=null&&(Te=Math.max(Te,0),Je=Math.min(Je,Ze.count));let bt=Je-Te;if(bt<0||bt===1/0)return;fe.setup(W,G,ge,q,Se);let ct,st=J;if(Se!==null&&(ct=g.get(Se),st=me,st.setIndex(ct)),W.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*Nt()),st.setMode(B.LINES)):st.setMode(B.TRIANGLES);else if(W.isLine){let Vt=G.linewidth;Vt===void 0&&(Vt=1),_e.setLineWidth(Vt*Nt()),W.isLineSegments?st.setMode(B.LINES):W.isLineLoop?st.setMode(B.LINE_LOOP):st.setMode(B.LINE_STRIP)}else W.isPoints?st.setMode(B.POINTS):W.isSprite&&st.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(at.get("WEBGL_multi_draw"))st.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Vt=W._multiDrawStarts,Ee=W._multiDrawCounts,jt=W._multiDrawCount,Qe=Se?g.get(Se).bytesPerElement:1,Yi=b.get(G).currentProgram.getUniforms();for(let Wt=0;Wt<jt;Wt++)Yi.setValue(B,"_gl_DrawID",Wt),st.render(Vt[Wt]/Qe,Ee[Wt])}else if(W.isInstancedMesh)st.renderInstances(Te,bt,W.count);else if(q.isInstancedBufferGeometry){let Vt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,Vt);st.renderInstances(Te,bt,Ee)}else st.render(Te,bt)};function zh(M,F,q,G){z!==null&&M.isNodeMaterial&&z.setObject(G,M),vt===!0&&ee.setState(M,q,!1),M.transparent===!0&&M.side===En&&M.forceSinglePass===!1?(M.side=Ht,M.needsUpdate=!0,br(M,F,G),M.side=Kn,M.needsUpdate=!0,br(M,F,G),M.side=En):br(M,F,G)}this.compile=function(M,F,q=null){q===null&&(q=M),z!==null&&z.renderStart(M,F,q),E=j.get(q),E.init(F),T.push(E),q.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),M!==q&&M.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),Gt=this.localClippingEnabled,vt=ee.init(this.clippingPlanes,Gt),vt===!0&&ee.setGlobalState(this.clippingPlanes,F),z!==null&&pe.render(E.state.shadowsArray,q,F);let G=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let we=0;we<xe.length;we++){let ge=xe[we];zh(ge,q,F,W),G.add(ge)}else zh(xe,q,F,W),G.add(xe)}),E=T.pop(),z!==null&&z.renderEnd(),G},this.compileAsync=function(M,F,q=null){let G=this.compile(M,F,q);return new Promise(W=>{function xe(){if(G.forEach(function(we){let Se=b.get(we).currentProgram;(Se===void 0||Se.isReady())&&G.delete(we)}),G.size===0){W(M);return}setTimeout(xe,10)}at.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ic=null;function mm(M){ic&&ic(M)}function kh(){qi.stop()}function Hh(){qi.start()}let qi=new qf;qi.setAnimationLoop(mm),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(M){ic=M,le.setAnimationLoop(M),M===null?qi.stop():qi.start()},le.addEventListener("sessionstart",kh),le.addEventListener("sessionend",Hh),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(M,F);let q=le.enabled===!0&&le.isPresenting===!0,G=I!==null&&(oe===null||q)&&I.begin(C,oe);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,F,oe),E=j.get(M,T.length),E.init(F),E.state.textureUnits=O.getTextureUnits(),T.push(E),ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?yt.setFromArrayCamera(F):Ye.setFromProjectionMatrix(ut,wn,F.reversedDepth),Gt=this.localClippingEnabled,vt=ee.init(this.clippingPlanes,Gt),A=ce.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let we=C.xr.getDepthSensingMesh();we!==null&&sc(we,F,-1/0,C.sortObjects)}sc(M,F,0,C.sortObjects),A.finish(),z!==null&&z.updateLights(E.state.lightsArray),C.sortObjects===!0&&A.sort(Oe,xt),on=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,on&&L.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ee.beginShadows();let W=E.state.shadowsArray;if(pe.render(W,M,F),vt===!0&&ee.endShadows(),(G&&I.hasRenderPass())===!1){let we=A.opaque,ge=A.transmissive;if(E.setupLights(),F.isArrayCamera){let Se=F.cameras;if(ge.length>0)for(let Ce=0,ze=Se.length;Ce<ze;Ce++){let Ze=Se[Ce];Vh(we,ge,M,Ze)}on&&L.render(M);for(let Ce=0,ze=Se.length;Ce<ze;Ce++){let Ze=Se[Ce];Gh(A,M,Ze,Ze.viewport)}}else ge.length>0&&Vh(we,ge,M,F),on&&L.render(M),Gh(A,M,F)}oe!==null&&Y===0&&(O.updateMultisampleRenderTarget(oe),O.updateRenderTargetMipmap(oe)),G&&I.end(C),M.isScene===!0&&M.onAfterRender(C,M,F),fe.resetDefaultState(),Z=-1,ie=null,T.pop(),T.length>0?(E=T[T.length-1],O.setTextureUnits(E.state.textureUnits),vt===!0&&ee.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,z!==null&&z.renderEnd()};function sc(M,F,q,G){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let we=F.isArrayCamera?yt:Ye;if(!M.frustumCulled||M.intersectsFrustum(we)){G&&Mt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ut);let ge=H.update(M),Se=M.material;Se.visible&&A.push(M,ge,Se,q,Mt.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let we=F.isArrayCamera?yt:Ye;if(!M.frustumCulled||M.intersectsFrustum(we)){let ge=H.update(M),Se=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Mt.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Mt.copy(ge.boundingSphere.center)),Mt.applyMatrix4(M.matrixWorld).applyMatrix4(ut)),Array.isArray(Se)){let Ce=ge.groups;for(let ze=0,Ze=Ce.length;ze<Ze;ze++){let Te=Ce[ze],Je=Se[Te.materialIndex];Je&&Je.visible&&A.push(M,ge,Je,q,Mt.z,Te,F)}}else Se.visible&&A.push(M,ge,Se,q,Mt.z,null,F)}}}let xe=M.children;for(let we=0,ge=xe.length;we<ge;we++)sc(xe[we],F,q,G)}function Gh(M,F,q,G){let{opaque:W,transmissive:xe,transparent:we}=M;E.setupLightsView(q),vt===!0&&ee.setGlobalState(C.clippingPlanes,q),G&&_e.viewport(se.copy(G)),W.length>0&&Oo(W,F,q),xe.length>0&&Oo(xe,F,q),we.length>0&&Oo(we,F,q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Vh(M,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Te=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new gn(1,1,{generateMipmaps:!0,type:Te?kn:hn,minFilter:An,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let xe=E.state.transmissionRenderTarget[G.id],we=G.viewport||se;xe.setSize(we.z*C.transmissionResolutionScale,we.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(Q),ye=C.getClearAlpha(),ye<1&&C.setClearColor(16777215,.5),C.clear(),on&&L.render(q);let ze=C.toneMapping;C.toneMapping=Zn;let Ze=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),vt===!0&&ee.setGlobalState(C.clippingPlanes,G),Oo(M,q,G),O.updateMultisampleRenderTarget(xe),O.updateRenderTargetMipmap(xe),at.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Je=0,bt=F.length;Je<bt;Je++){let ct=F[Je],{object:st,geometry:Vt,material:Ee,group:jt}=ct;if(Ee.side===En&&st.layers.test(G.layers)){let Qe=Ee.side;Ee.side=Ht,Ee.needsUpdate=!0,Wh(st,q,G,Vt,Ee,jt),Ee.side=Qe,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(O.updateMultisampleRenderTarget(xe),O.updateRenderTargetMipmap(xe))}C.setRenderTarget(ge,Se,Ce),C.setClearColor(Q,ye),Ze!==void 0&&(G.viewport=Ze),C.toneMapping=ze}function Oo(M,F,q){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,xe=M.length;W<xe;W++){let we=M[W],{object:ge,geometry:Se,group:Ce}=we,ze=we.material;ze.allowOverride===!0&&G!==null&&(ze=G),ge.layers.test(q.layers)&&Wh(ge,F,q,Se,ze,Ce)}}function Wh(M,F,q,G,W,xe){z!==null&&W.isNodeMaterial&&z.setObject(M,W),M.onBeforeRender(C,F,q,G,W,xe),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(C,F,q,G,M,xe),W.transparent===!0&&W.side===En&&W.forceSinglePass===!1?(W.side=Ht,W.needsUpdate=!0,C.renderBufferDirect(q,F,G,W,M,xe),W.side=Kn,W.needsUpdate=!0,C.renderBufferDirect(q,F,G,W,M,xe),W.side=En):C.renderBufferDirect(q,F,G,W,M,xe),M.onAfterRender(C,F,q,G,W,xe)}function Xh(M){let F=0;for(let q of M)q.texture!==null&&F++;return F}function br(M,F,q){F.isScene!==!0&&(F=$t);let G=b.get(M),W=E.state.lights,xe=E.state.shadowsArray,we=W.state.version,ge=V.getParameters(M,W.state,xe,F,q,E.state.lightProbeGridArray),Se=V.getProgramCacheKey(ge),Ce=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let ze=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=y.get(M.envMap||G.environment,ze),G.envMapRotation=G.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ce===void 0&&(M.addEventListener("dispose",nt),Ce=new Map,G.programs=Ce,G.programVariants=new Map);let Ze=Ce.get(Se);if(Ze!==void 0){if(G.currentProgram===Ze&&G.lightsStateVersion===we)return Yh(M,ge),Ze}else ge.uniforms=V.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,q,ge),M.onBeforeCompile(ge,C),Ze=V.acquireProgram(ge,Se),Ce.set(Se,Ze),G.uniforms=ge.uniforms;let Te=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=ee.uniform),Yh(M,ge),G.needsLights=ym(M),G.lightsStateVersion=we,G.needsLights&&(Te.ambientLightColor.value=W.state.ambient,Te.lightProbe.value=W.state.probe,Te.sunLights.value=W.state.sun,Te.sunLightShadows.value=W.state.sunShadow,Te.directionalLights.value=W.state.directional,Te.directionalLightShadows.value=W.state.directionalShadow,Te.spotLights.value=W.state.spot,Te.spotLightShadows.value=W.state.spotShadow,Te.rectAreaLights.value=W.state.rectArea,Te.ltc_1.value=W.state.rectAreaLTC1,Te.ltc_2.value=W.state.rectAreaLTC2,Te.pointLights.value=W.state.point,Te.pointLightShadows.value=W.state.pointShadow,Te.hemisphereLights.value=W.state.hemi,Te.sunShadowMatrix.value=W.state.sunShadowMatrix,Te.sunShadowCascade.value=W.state.sunShadowCascade,Te.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Te.spotLightMatrix.value=W.state.spotLightMatrix,Te.spotLightMap.value=W.state.spotLightMap,Te.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Xh(E.state.lightProbeGridArray),G.currentProgram=Ze,G.uniformsList=null,Ze}function gm(M,F,q,G,W){let xe=b.get(M),we=xe.currentProgram.id+","+G+","+W,ge=xe.programVariants.get(we);return ge===void 0?(ge=br(M,F,q),xe.programVariants.set(we,ge)):(xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=G,xe.toneMapping=W),ge}function qh(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=or.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Yh(M,F){let q=b.get(M);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function _m(M,F,q,G,W){F.isScene!==!0&&(F=$t),O.resetTextureUnits();let xe=F.fog,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,ge=oe===null?C.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Xe.workingColorSpace,Se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ce=y.get(G.envMap||we,Se),ze=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,bt=!!q.morphAttributes.color,ct=Zn;G.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ct=C.toneMapping);let st=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Vt=st!==void 0?st.length:0,Ee=b.get(G),jt=E.state.lights;if(vt===!0&&(Gt===!0||M!==ie)){let mt=M===ie&&G.id===Z;ee.setState(G,M,mt)}let Qe=!1,Yi=!1;G.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==jt.state.version||W.isBatchedMesh&&Ee.batching===!1||!W.isBatchedMesh&&Ee.batching===!0||W.isBatchedMesh&&Ee.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ee.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ee.instancing===!1||!W.isInstancedMesh&&Ee.instancing===!0||W.isSkinnedMesh&&Ee.skinning===!1||!W.isSkinnedMesh&&Ee.skinning===!0||W.isInstancedMesh&&Ee.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ee.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ee.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ee.instancingMorph===!1&&W.morphTexture!==null||Ee.envMap!==Ce||G.fog===!0&&Ee.fog!==xe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ee.numPlanes||Ee.numIntersection!==ee.numIntersection)||Ee.vertexAlphas!==ze||Ee.vertexTangents!==Ze||Ee.morphTargets!==Te||Ee.morphNormals!==Je||Ee.morphColors!==bt||Ee.morphTargetsCount!==Vt||Ee.numLightProbeGrids!==Xh(E.state.lightProbeGridArray)?Qe=!0:(Ee.outputColorSpace!==ge||Ee.toneMapping!==ct)&&(Yi=!0):(Qe=!0,Ee.__version=G.version);let Wt=Ee.currentProgram;(Qe===!0||Yi===!0)&&(Wt=Yi===!0?gm(G,F,W,ge,ct):br(G,F,W),z&&G.isNodeMaterial&&z.onUpdateProgram(G,Wt,Ee));let Bo=!1,wi=!1,Ki=!1,$e=Wt.getUniforms(),Bt=Ee.uniforms;if(_e.useProgram(Wt.program)&&(Bo=!0,wi=!0,Ki=!0),G.id!==Z&&(Z=G.id,wi=!0),Bo||ie!==M){_e.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),$e.setValue(B,"projectionMatrix",M.projectionMatrix),$e.setValue(B,"viewMatrix",M.matrixWorldInverse);let Ut=$e.map.cameraPosition;Ut!==void 0&&Ut.setValue(B,Mn.setFromMatrixPosition(M.matrixWorld)),lt.logarithmicDepthBuffer&&$e.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&$e.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),ie!==M&&(ie=M,wi=!0,Ki=!0)}if(Ee.needsLights&&(jt.state.sunShadowMap.length>0&&$e.setValue(B,"sunShadowMap",jt.state.sunShadowMap,O),jt.state.directionalShadowMap.length>0&&$e.setValue(B,"directionalShadowMap",jt.state.directionalShadowMap,O),jt.state.spotShadowMap.length>0&&$e.setValue(B,"spotShadowMap",jt.state.spotShadowMap,O),jt.state.pointShadowMap.length>0&&$e.setValue(B,"pointShadowMap",jt.state.pointShadowMap,O)),W.isSkinnedMesh){$e.setOptional(B,W,"bindMatrix"),$e.setOptional(B,W,"bindMatrixInverse");let mt=W.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),$e.setValue(B,"boneTexture",mt.boneTexture,O))}W.isBatchedMesh&&($e.setOptional(B,W,"batchingTexture"),$e.setValue(B,"batchingTexture",W._matricesTexture,O),$e.setOptional(B,W,"batchingIdTexture"),$e.setValue(B,"batchingIdTexture",W._indirectTexture,O),$e.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&$e.setValue(B,"batchingColorTexture",W._colorsTexture,O));let Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&te.update(W,q,Wt),(wi||Ee.receiveShadow!==W.receiveShadow)&&(Ee.receiveShadow=W.receiveShadow,$e.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Bt.envMapIntensity.value=F.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=cv()),wi){if($e.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&xm(Bt,Ki),xe&&G.fog===!0&&ne.refreshFogUniforms(Bt,xe),ne.refreshMaterialUniforms(Bt,G,he,Pe,E.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let mt=w,Ut=0;for(let ni of E.state.lightProbeGridArray)ni.texture!==null&&(mt.textures[Ut]=ni.texture,mt.min[Ut]=ni.boundingBox.min,mt.max[Ut]=ni.boundingBox.max,mt.resolution[Ut]=ni.resolution,Ut++);for(let ni in mt)mt[ni].length=Ut;Bt.probesSH.value=mt.textures,Bt.probesMin.value=mt.min,Bt.probesMax.value=mt.max,Bt.probesResolution.value=mt.resolution}or.upload(B,qh(Ee),Bt,O)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(or.upload(B,qh(Ee),Bt,O),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&$e.setValue(B,"center",W.center),$e.setValue(B,"modelViewMatrix",W.modelViewMatrix),$e.setValue(B,"normalMatrix",W.normalMatrix),$e.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let mt=G.uniformsGroups;for(let Ut=0,ni=mt.length;Ut<ni;Ut++){let Zh=mt[Ut];Le.update(Zh,Wt),Le.bind(Zh,Wt)}}return Wt}function xm(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function ym(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(M,F,q){let G=b.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),b.get(M.texture).__webglTexture=F,b.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let q=b.get(M);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,q=0){oe=M,$=F,Y=q;let G=null,W=!1,xe=!1;if(M){let ge=b.get(M);if(ge.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,ge.__webglFramebuffer),se.copy(M.viewport),Ae.copy(M.scissor),Fe=M.scissorTest,_e.viewport(se),_e.scissor(Ae),_e.setScissorTest(Fe),Z=-1;return}else if(ge.__webglFramebuffer===void 0)O.setupRenderTarget(M);else if(ge.__hasExternalTextures)O.rebindTextures(M,b.get(M.texture).__webglTexture,b.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ze=M.depthTexture;if(ge.__boundDepthTexture!==ze){if(ze!==null&&b.has(ze)&&(M.width!==ze.image.width||M.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(M)}}let Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(xe=!0);let Ce=b.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ce[F])?G=Ce[F][q]:G=Ce[F],W=!0):M.samples>0&&O.useMultisampledRTT(M)===!1?G=b.get(M).__webglMultisampledFramebuffer:Array.isArray(Ce)?G=Ce[q]:G=Ce,se.copy(M.viewport),Ae.copy(M.scissor),Fe=M.scissorTest}else se.copy(De).multiplyScalar(he).floor(),Ae.copy(je).multiplyScalar(he).floor(),Fe=tt;if(q!==0&&(G=X),_e.bindFramebuffer(B.FRAMEBUFFER,G)&&_e.drawBuffers(M,G),_e.viewport(se),_e.scissor(Ae),_e.setScissorTest(Fe),W){let ge=b.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,q)}else if(xe){let ge=F;for(let Se=0;Se<M.textures.length;Se++){let Ce=b.get(M.textures[Se]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,q,ge)}}else if(M!==null&&q!==0){let ge=b.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,q)}Z=-1};function Kh(M){let F=b.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=lt.textureFormatReadable(M.format),F.__typeReadable=lt.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,q,G,W,xe,we,ge=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=b.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se){_e.bindFramebuffer(B.FRAMEBUFFER,Se);try{let Ce=M.textures[ge],ze=Ce.format,Ze=Ce.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Te=Kh(Ce);if(Te.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-G&&q>=0&&q<=M.height-W&&B.readPixels(F,q,G,W,de.convert(ze),de.convert(Ze),xe)}finally{let Ce=oe!==null?b.get(oe).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(M,F,q,G,W,xe,we,ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=b.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se)if(F>=0&&F<=M.width-G&&q>=0&&q<=M.height-W){_e.bindFramebuffer(B.FRAMEBUFFER,Se);let Ce=M.textures[ge],ze=Ce.format,Ze=Ce.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Te=Kh(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(F,q,G,W,de.convert(ze),de.convert(Ze),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let bt=oe!==null?b.get(oe).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,bt);let ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await yf(B,ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Je),B.deleteSync(ct),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,q=0){let G=Math.pow(2,-q),W=Math.floor(M.image.width*G),xe=Math.floor(M.image.height*G),we=F!==null?F.x:0,ge=F!==null?F.y:0;O.setTexture2D(M,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,we,ge,W,xe),_e.unbindTexture()},this.copyTextureToTexture=function(M,F,q=null,G=null,W=0,xe=0){let we,ge,Se,Ce,ze,Ze,Te,Je,bt,ct=M.isCompressedTexture?M.mipmaps[xe]:M.image;if(q!==null)we=q.max.x-q.min.x,ge=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Ce=q.min.x,ze=q.min.y,Ze=q.isBox3?q.min.z:0;else{let $e=Math.pow(2,-W);we=Math.floor(ct.width*$e),ge=Math.floor(ct.height*$e),M.isDataArrayTexture?Se=ct.depth:M.isData3DTexture?Se=Math.floor(ct.depth*$e):Se=1,Ce=0,ze=0,Ze=0}G!==null?(Te=G.x,Je=G.y,bt=G.z):(Te=0,Je=0,bt=0);let st=de.convert(F.format),Vt=de.convert(F.type),Ee;F.isData3DTexture?(O.setTexture3D(F,0),Ee=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(O.setTexture2DArray(F,0),Ee=B.TEXTURE_2D_ARRAY):(O.setTexture2D(F,0),Ee=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let jt=_e.getParameter(B.UNPACK_ROW_LENGTH),Qe=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),Yi=_e.getParameter(B.UNPACK_SKIP_PIXELS),Wt=_e.getParameter(B.UNPACK_SKIP_ROWS),Bo=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,ct.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),_e.pixelStorei(B.UNPACK_SKIP_ROWS,ze),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze);let wi=M.isDataArrayTexture||M.isData3DTexture,Ki=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let $e=b.get(M),Bt=b.get(F),Ln=b.get($e.__renderTarget),mt=b.get(Bt.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ln.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Ut=0;Ut<Se;Ut++)wi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,b.get(M).__webglTexture,W,Ze+Ut),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,b.get(F).__webglTexture,xe,bt+Ut)),B.blitFramebuffer(Ce,ze,Ce+we,ze+ge,Te,Je,Te+we,Je+ge,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||b.has(M)){let $e=b.get(M),Bt=b.get(F);_e.bindFramebuffer(B.READ_FRAMEBUFFER,D),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,K);for(let Ln=0;Ln<Se;Ln++)wi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.__webglTexture,W,Ze+Ln):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$e.__webglTexture,W),Ki?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.__webglTexture,xe,bt+Ln):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bt.__webglTexture,xe),W!==0?B.blitFramebuffer(Ce,ze,Ce+we,ze+ge,Te,Je,Te+we,Je+ge,B.COLOR_BUFFER_BIT,B.NEAREST):Ki?B.copyTexSubImage3D(Ee,xe,Te,Je,bt+Ln,Ce,ze,we,ge):B.copyTexSubImage2D(Ee,xe,Te,Je,Ce,ze,we,ge);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ki?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(Ee,xe,Te,Je,bt,we,ge,Se,st,Vt,ct.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ee,xe,Te,Je,bt,we,ge,Se,st,ct.data):B.texSubImage3D(Ee,xe,Te,Je,bt,we,ge,Se,st,Vt,ct):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,Te,Je,we,ge,st,Vt,ct.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,Te,Je,ct.width,ct.height,st,ct.data):B.texSubImage2D(B.TEXTURE_2D,xe,Te,Je,we,ge,st,Vt,ct);_e.pixelStorei(B.UNPACK_ROW_LENGTH,jt),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qe),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Yi),_e.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Bo),xe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ee),_e.unbindTexture()},this.initRenderTarget=function(M){b.get(M).__webglFramebuffer===void 0&&O.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?O.setTextureCube(M,0):M.isData3DTexture?O.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?O.setTexture2DArray(M,0):O.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){$=0,Y=0,oe=null,_e.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};function Lu(i,e){if(e===lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===sr||e===vo){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===sr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ip(i){let e=new Map,t=new Map,n=i.clone();return sp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function sp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)sp(i.children[n],e.children[n],t)}var cr=class extends Yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Pl(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pl(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=_i.extractUrlBase(e);o=_i.resolveURL(c,this.path)}else o=_i.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Js(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cp){try{o[qe.KHR_BINARY_GLTF]=new eh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ah(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:o[h]=new Ou;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new th(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[h]=new nh;break;case qe.KHR_MESH_QUANTIZATION:o[h]=new ih;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function hv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function gt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fu=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Re(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],en);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ui(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new lo(u),c.distance=h;break;case"spot":c=new ao(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Qn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ou=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Xn}extendParams(e,t,n){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},zu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(r,r)}return Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],en)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Et)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(r[0],r[1],r[2],en),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(r[0],r[1],r[2],en),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Et)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},$u=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ju=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Pl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Qu=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Cn.TRIANGLES&&c.mode!==Cn.TRIANGLE_STRIP&&c.mode!==Cn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let _ of h){let v=new ke,m=new k,p=new tn,S=new k(1,1,1),R=new Wr(_.geometry,_.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,A),l.SCALE&&S.fromBufferAttribute(l.SCALE,A),R.setMatrixAt(A,v.compose(m,p,S));let w=null;for(let A in l)if(A==="_COLOR_0"){let E=l[A];R.instanceColor=new hi(E.array,E.itemSize,E.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(w===null){let x=R.geometry;w=new kt,w.name=x.name;for(let T in x.attributes)w.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)w.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)w.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),R.geometry=w}let E=l[A];w.setAttribute(A,new hi(E.array,E.itemSize,E.normalized))}ft.prototype.copy.call(R,_),this.parser.assignFinalMaterial(R),f.push(R)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},cp="glTF",To=12,rp={JSON:1313821514,BIN:5130562},eh=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,To),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-To,r=new DataView(e,To),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===rp.JSON){let c=new Uint8Array(e,To+o,a);this.content=n.decode(c)}else if(l===rp.BIN){let c=To+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},th=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=rh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=rh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=lr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let _ in f.attributes){let v=f.attributes[_],m=l[_];m!==void 0&&(v.normalized=m)}h(f)},a,c,en,d)})})}},nh=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ih=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},Ll=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,_=e*c,v=_-c,m=-2*f+3*d,p=f-d,S=1-m,R=p-d+h;for(let w=0;w!==a;w++){let A=o[v+w+a],E=o[v+w+l]*u,x=o[_+w+a],T=o[_+w]*u;r[w]=S*A+R*E+m*x+p*T}return r}},dv=new tn,sh=class extends Ll{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return dv.fromArray(r).normalize().toArray(r),r}},Cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},op={9728:St,9729:Rt,9984:za,9985:nr,9986:us,9987:An},ap={33071:bn,33648:Fs,10497:Vn},Nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fv={CUBICSPLINE:void 0,LINEAR:ts,STEP:es},Du={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ss({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),i.DefaultMaterial}function fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function gv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _v(i){let e,t=i.extensions&&i.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uu(t.attributes):e=i.indices+":"+Uu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Uu(i.targets[n]);return e}function Uu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function oh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yv=new ke,ah=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new so(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new co(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Js(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return fs(r,a,s),Qn(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(_i.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Nu[s.type],a=lr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new zt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Nu[s.type],c=lr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,v,m;if(f&&f!==h){let p=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,R=t.cache.get(S);R||(v=new c(a,p*f,s.count*f/u),R=new Vs(v,f/u),t.cache.add(S,R)),m=new Ws(R,l,d%f/u,_)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),m=new zt(v,l,_);if(s.sparse!==void 0){let p=Nu.SCALAR,S=lr[s.sparse.indices.componentType],R=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,A=new S(o[1],R,s.sparse.count*p),E=new c(o[2],w,s.sparse.count*l);a!==null&&(m=new zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,T=A.length;x<T;x++){let I=A[x];if(m.setX(I,E[x*l]),l>=2&&m.setY(I,E[x*l+1]),l>=3&&m.setZ(I,E[x*l+2]),l>=4&&m.setW(I,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=op[d.magFilter]||Rt,u.minFilter=op[d.minFilter]||An,u.wrapS=ap[d.wrapS]||Vn,u.wrapT=ap[d.wrapT]||Vn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==St&&u.minFilter!==Rt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,_){t.parse(d,f,_)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,_){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new Ct(m);p.needsUpdate=!0,f(p)}),t.load(_i.resolveURL(d,r.path),v,void 0,_)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),Qn(d,o),d.userData.mimeType=o.mimeType||xv(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ks,Yt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ys,Yt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ss}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[qe.KHR_MATERIALS_UNLIT]){let h=s[qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],en),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Et)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=En);let u=r.alphaMode||Du.OPAQUE;if(u===Du.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Du.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Xn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xn){let h=r.emissiveFactor;a.emissive=new Re().setRGB(h[0],h[1],h[2],en)}return r.emissiveTexture!==void 0&&o!==Xn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Qn(h,r),t.associations.set(h,{materials:e}),r.extensions&&fs(s,h,r),h})}createUniqueName(e){let t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return lp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=_v(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=lp(new kt,c,t),c.mode===Cn.TRIANGLE_STRIP?d=d.then(f=>Lu(f,vo)):c.mode===Cn.TRIANGLE_FAN&&(d=d.then(f=>Lu(f,sr))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?pv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,_=u.length;f<_;f++){let v=u[f],m=o[f],p,S=c[f];if(m.mode===Cn.TRIANGLES||m.mode===Cn.TRIANGLE_STRIP||m.mode===Cn.TRIANGLE_FAN||m.mode===void 0){let R=r.isSkinnedMesh===!0,w=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");R&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=R&&w?new Gr(v,S):new pt(v,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Cn.LINES)p=new Xr(v,S);else if(m.mode===Cn.LINE_STRIP)p=new is(v,S);else if(m.mode===Cn.LINE_LOOP)p=new qr(v,S);else if(m.mode===Cn.POINTS)p=new Yr(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&gv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Qn(p,r),m.extensions&&fs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,_=h.length;f<_;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&fs(s,h[0],r),h[0];let d=new ln;r.extensions&&fs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,_=h.length;f<_;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(wl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Vr(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],_=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[_.input]:_.input,S=s.parameters!==void 0?s.parameters[_.output]:_.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(_),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],_=h[2],v=h[3],m=h[4],p=[];for(let R=0,w=d.length;R<w;R++){let A=d[R],E=f[R],x=_[R],T=v[R],I=m[R];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=n._createAnimationTracks(A,E,x,T,I);if(C)for(let N=0;N<C.length;N++)p.push(C[N])}let S=new io(r,void 0,p);return Qn(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yv)});for(let f=0,_=h.length;f<_;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,_=h[0];u.pivot=new k().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Xs:c.length>1?u=new ln:c.length===1?u=c[0]:u=new ft,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Qn(u,r),r.extensions&&fs(n,u,r),r.matrix!==void 0){let h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ln;n.name&&(r.name=s.createUniqueName(n.name)),Qn(r,n),n.extensions&&fs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(ip(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Yt||d instanceof Ct)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Oi[r.path]===Oi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Oi[r.path]){case Oi.weights:u=pi;break;case Oi.rotation:u=mi;break;case Oi.translation:case Oi.scale:u=Di;break;default:n.itemSize===1?u=pi:u=Di;break}let h=s.interpolation!==void 0?fv[s.interpolation]:ts,d=this._getArrayFromAccessor(n);for(let f=0,_=l.length;f<_;f++){let v=new u(l[f]+"."+Oi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=oh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof mi?sh:Ll;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vv(i,e,t){let n=e.attributes,s=new _n;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),a.normalized){let u=oh(lr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,l=new k;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){let v=oh(lr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new cn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function lp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=rh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Xe.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Qn(i,e),vv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?mv(i,e.targets,t):i})}var hp="maydan_btns_v1",Mv=[{id:"fire",t:"\u0646\u0627\u0631",x:.88,y:.8,s:.21,act:"fire"},{id:"fire2",t:"\u0646\u0627\u0631",x:.34,y:.86,s:.15,act:"fire"},{id:"ads",t:"\u062A\u0635\u0648\u064A\u0628",x:.72,y:.9,s:.15,act:"ads"},{id:"reload",t:"\u062A\u0639\u0645\u064A\u0631",x:.92,y:.6,s:.12,act:"reload"},{id:"swap",t:"\u062A\u0628\u062F\u064A\u0644",x:.78,y:.64,s:.12,act:"swap"},{id:"cam",t:"\u0646\u0638\u0631",x:.5,y:.62,s:.14,act:"cam"}];function Sv(){let i={};try{i=JSON.parse(localStorage.getItem(hp)||"{}")}catch{i={}}return Mv.map(e=>Object.assign({},e,i[e.id]||{}))}function up(i){let e={};for(let t of i)e[t.id]={x:t.x,y:t.y,s:t.s};try{localStorage.setItem(hp,JSON.stringify(e))}catch{}}function dp(i,e,t,n,s){if(!("ontouchstart"in window)&&!/Android|iPhone/i.test(navigator.userAgent)&&!location.search.includes("touch"))return;let r=document.createElement("div");r.id="tc",r.style.cssText="position:fixed;inset:0;touch-action:none;z-index:5",document.body.appendChild(r);let o=Sv(),a=!1,l=document.createElement("div"),c=document.createElement("div");l.style.cssText="position:absolute;left:4vmin;bottom:6vmin;width:26vmin;height:26vmin;border-radius:50%;background:#ffffff18;border:2px solid #ffffff40",c.style.cssText="position:absolute;left:9vmin;bottom:11vmin;width:16vmin;height:16vmin;border-radius:50%;background:#ffffff30;border:2px solid #ffffff55",r.appendChild(l),r.appendChild(c);let u={},h=(I,C)=>{let N=Math.min(innerWidth,innerHeight);C.style.width=C.style.height=I.s*N+"px",C.style.left=I.x*innerWidth-I.s*N/2+"px",C.style.top=I.y*innerHeight-I.s*N/2+"px"};for(let I of o){let C=document.createElement("div");C.textContent=I.t,C.dataset.id=I.id,C.style.cssText="position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font:bold 4vmin sans-serif;user-select:none;text-shadow:0 1px 2px #0008;background:"+(I.act==="fire"?"#d9402088":"#ffffff20")+";border:2px solid "+(I.act==="fire"?"#ff6a4a99":"#ffffff55"),r.appendChild(C),u[I.id]=C,h(I,C)}let d=document.createElement("div");d.textContent="\u2699",d.style.cssText="position:absolute;right:2vmin;top:2vmin;width:9vmin;height:9vmin;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#00000055;border:2px solid #ffffff44;color:#fff;font:bold 5vmin sans-serif",r.appendChild(d);let f=I=>o.find(C=>C.id===I),_=I=>{for(let C of o){let N=u[C.id],z=N.getBoundingClientRect();if(I.clientX>=z.left&&I.clientX<=z.right&&I.clientY>=z.top&&I.clientY<=z.bottom)return C}return null},v=I=>{I.act==="fire"?(i.firing=1,t()):I.act==="ads"?i.ads=i.ads?0:1:I.act==="reload"?n():I.act==="swap"&&s&&s()},m=null,p=null,S,R,w=null,A=null,E=null,x=null;r.addEventListener("touchstart",I=>{I.preventDefault();for(let C of I.changedTouches){if(a){let z=_(C);if(z){A={b:z,t0:{x:C.clientX,y:C.clientY},orig:{x:z.x,y:z.y}};continue}}let N=_(C);if(N&&N.act==="cam"){E=C.identifier,x={x:C.clientX,y:C.clientY};continue}if(N){N.act==="fire"?(w=C.identifier,i.firing=1,t(),u[N.id].style.background="#ff4a2acc"):v(N);continue}C.clientX<innerWidth*.42&&m===null?(m=C.identifier,S={x:C.clientX,y:C.clientY}):p===null&&(p=C.identifier,R={x:C.clientX,y:C.clientY})}},{passive:!1}),r.addEventListener("touchmove",I=>{I.preventDefault();for(let C of I.changedTouches){if(A){let N=A.b;N.x=A.orig.x+(C.clientX-A.t0.x)/innerWidth,N.y=A.orig.y+(C.clientY-A.t0.y)/innerHeight,N.x=Math.max(.05,Math.min(.95,N.x)),N.y=Math.max(.05,Math.min(.95,N.y)),h(N,u[N.id]);continue}if(C.identifier===m){let N=(C.clientX-S.x)/50,z=(C.clientY-S.y)/50;e.KeyD=N>.3,e.KeyA=N<-.3,e.KeyS=z>.3,e.KeyW=z<-.3;let X=Math.min(1,Math.hypot(N,z)),D=Math.atan2(z,N);c.style.transform=`translate(${Math.cos(D)*X*30}px,${Math.sin(D)*X*30}px)`}else if(C.identifier===E){let N=i.ads?.0025:.005;i.yaw-=(C.clientX-x.x)*N,i.pitch=Math.max(-1.4,Math.min(1.4,i.pitch-(C.clientY-x.y)*N)),x={x:C.clientX,y:C.clientY}}else if(C.identifier===p){let N=i.ads?.0025:.005;i.yaw-=(C.clientX-R.x)*N,i.pitch=Math.max(-1.4,Math.min(1.4,i.pitch-(C.clientY-R.y)*N)),R={x:C.clientX,y:C.clientY}}}},{passive:!1});let T=I=>{for(let C of I.changedTouches)if(A&&(up(o),A=null),C.identifier===m&&(m=null,e.KeyW=e.KeyA=e.KeyS=e.KeyD=0,c.style.transform=""),C.identifier===p&&(p=null),C.identifier===E&&(E=null,x=null),C.identifier===w){w=null,i.firing=0;for(let N of o)N.act==="fire"&&(u[N.id].style.background="#d9402088")}};r.addEventListener("touchend",T),r.addEventListener("touchcancel",T),d.addEventListener("touchstart",I=>{I.preventDefault(),I.stopPropagation(),a=!a,r.style.background=a?"#00000022":"",d.style.background=a?"#0a84ffcc":"#00000055";for(let C of o)u[C.id].style.opacity=a?".85":"1";a||up(o)},{passive:!1}),addEventListener("resize",()=>{for(let I of o)h(I,u[I.id])}),window.__BTN=()=>({editing:a,layout:o.map(I=>({id:I.id,x:+I.x.toFixed(3),y:+I.y.toFixed(3),s:I.s}))})}var bv="assets/audio/",Ot=null,Dl=null,fp=!1,lh=new Map;function ch(){if(Ot)return Ot;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;try{Ot=new i}catch{return null}return Dl=Ot.createGain(),Dl.gain.value=.85,Dl.connect(Ot.destination),Ot}function pp(){Ot&&Ot.state==="suspended"&&Ot.resume().catch(()=>{})}function mp(i){if(!Ot)return Promise.resolve(null);if(lh.has(i))return lh.get(i);let e=fetch(bv+i).then(t=>t.ok?t.arrayBuffer():Promise.reject(0)).then(t=>new Promise((n,s)=>Ot.decodeAudioData(t,n,s))).catch(()=>null);return lh.set(i,e),e}function gp(i){if(ch())for(let e of i)mp(e)}function yn(i,{vol:e=1,rate:t=1,pan:n=0,delay:s=0}={}){!Ot||fp||mp(i).then(r=>{if(!r||fp||!Ot)return;let o=Ot.createBufferSource();o.buffer=r,o.playbackRate.value=t;let a=Ot.createGain();a.gain.value=e;let l=a;if(Ot.createStereoPanner){let c=Ot.createStereoPanner();c.pan.value=n,a.connect(c),l=c}o.connect(a),l.connect(Dl),o.start(Ot.currentTime+s)})}var wv={rifle:"m16a4",smg:"mp5k",shotgun:"s686",sniper:"m24",pistol:"p92",lmg:"m249",knife:"machete",m762:"beryl",scar_l:"scarl",kar98k:"kar98",pp19:"bizon",r1895:"r45",sawed_off:"s1897",qbz:"qbu"},Tv={rifle:"rifle",m416:"rifle",m16a4:"rifle",scar_l:"rifle",qbz:"rifle",aug:"rifle",m762:"rifle",groza:"rifle",smg:"smg",ump45:"smg",uzi:"smg",vector:"smg",pp19:"smg",tommy:"smg",lmg:"lmg",m249:"lmg",dp28:"lmg",sniper:"sniper",sks:"sniper",mini14:"sniper",mk14:"sniper",kar98k:"sniper",m24:"sniper",awm:"sniper",shotgun:"shotgun",s686:"shotgun",sawed_off:"shotgun",pistol:"pistol",p92:"pistol",p1911:"pistol",deagle:"pistol",r1895:"pistol",knife:"pistol",grenade:"pistol"};function Nl(i){return Tv[i]||"rifle"}var dn={fire(i,e,t){let n=wv[i]||i,s=Nl(i),r=(Math.random()-.5)*.12;if(e){yn("suppressed/suppressed_shot_1.ogg",{vol:.8,pan:r});return}yn(t||"weapons/"+n+".ogg",{vol:s==="pistol"?.75:.95,rate:.97+Math.random()*.06,pan:r})},dryFire(){yn("handling/rifle_bolt_release.ogg",{vol:.5})},reload(i,e,t){yn(t||"handling/"+Nl(i)+"_reload_"+(e?"quick":"full")+".ogg",{vol:.85})},swap(i){yn("handling/"+Nl(i)+"_swap.ogg",{vol:.7})},ads(i,e){yn("handling/"+Nl(i)+"_ads_"+(e?"in":"out")+".ogg",{vol:.55})},step(i,e){let t=Ev[i]||"concrete",n=["concrete","metal","asphalt","gravel"].includes(t),s=1+Math.floor(Math.random()*3);yn("footsteps/"+(n?"step_"+t+"_"+s:t+(e?"_run":"_walk"))+".ogg",{vol:e?.55:.35,rate:.95+Math.random()*.12})},hit(i){yn("hitmarkers/"+(i?"hit_headshot":"hit_body")+".ogg",{vol:.8})},kill(){yn("hitmarkers/kill_confirm.ogg",{vol:.8})},bullet(i){let e={sand:"sand",dirt:"dirt",wood:"wood",metal:"metal",rock:"concrete"}[i]||"concrete";yn("impacts/bullet_"+e+".ogg",{vol:.5})},ui(i){yn("ui/ui_"+(i||"click")+".ogg",{vol:.5})},loot(i){yn("loot/crate_"+(i?"open":"close")+".ogg",{vol:.7})},death(){yn("ui/death_cue.ogg",{vol:.8})}},Ev={sand:"sand",dirt:"dirt",mud_brick:"concrete",concrete:"concrete",stone:"gravel",rock:"gravel",metal:"metal",wood:"wood",paving:"asphalt",asphalt:"asphalt"},_p=["ui/ui_click.ogg","ui/ui_confirm.ogg","hitmarkers/hit_body.ogg","hitmarkers/hit_headshot.ogg","hitmarkers/kill_confirm.ogg","footsteps/step_concrete_1.ogg","footsteps/step_concrete_2.ogg","footsteps/step_concrete_3.ogg","footsteps/sand_walk.ogg","footsteps/sand_run.ogg","footsteps/step_metal_1.ogg","footsteps/step_gravel_1.ogg","footsteps/step_asphalt_1.ogg","footsteps/step_wood_walk_1.ogg","impacts/bullet_concrete.ogg","impacts/bullet_sand.ogg","loot/crate_open.ogg","loot/crate_close.ogg","ui/death_cue.ogg","handling/rifle_reload_full.ogg","handling/rifle_swap.ogg","handling/rifle_ads_in.ogg","handling/rifle_ads_out.ogg","handling/smg_reload_full.ogg","handling/pistol_reload_full.ogg","handling/sniper_reload_full.ogg","handling/shotgun_reload_full.ogg","handling/lmg_reload_full.ogg","weapons/m416.ogg","weapons/mp5k.ogg","weapons/s686.ogg","weapons/p92.ogg","weapons/m24.ogg","weapons/m249.ogg"];var uh={schema_version:1,game:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",source:"wpn_manifest.json (branch assets-weapons) \u2014 34 weapons",units:{damage:"per bullet at the body, 0-100 health scale (100 = full health)",rpm:"rounds per minute",reload_time:"seconds, tactical reload (round left in chamber)",reload_empty_time:"seconds, empty reload (bolt/charging handle released)",range_m:"metres where damage starts to fall off",falloff:"damage multiplier at max range (1.0 = no loss)",recoil_vertical:"degrees of muzzle climb per shot",recoil_horizontal:"degrees of horizontal kick per shot (magnitude, random sign)",spread_hip:"cone half-angle in degrees, hip fire",spread_ads:"cone half-angle in degrees, aimed",ads_time:"seconds from hip to fully aimed",move_speed_mult:"multiplier on base run speed while held",weight:"kg, counts against the backpack capacity"},categories:{"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629":"assault rifle",\u0642\u0646\u0627\u0635\u0629:"sniper / DMR",\u0631\u0634\u0627\u0634:"submachine gun",\u0645\u0633\u062F\u0633:"pistol",\u0634\u0648\u0632\u0646:"shotgun","\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641":"light machine gun",\u0633\u0643\u064A\u0646:"melee",\u0642\u0646\u0628\u0644\u0629:"throwable"},mount_rail_values:{picatinny:"flat top rail, takes any optic",ak_side:"AK side mount (dovetail), AK-pattern optics only",bolt_scope:"bolt-action scope bases, sniper scopes only",integrated:"fixed optic, no swap",none:"no optic socket"},weapons:[{id:"rifle",name_ar:"AKM",name_en:"AKM",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_rifle.glb",damage:47,headshot_mult:2,rpm:600,auto:!0,mag_size:30,reload_time:2.5,reload_empty_time:3.4,range_m:350,falloff:.75,recoil_vertical:2.2,recoil_horizontal:1.4,spread_hip:4,spread_ads:.8,ads_time:.32,move_speed_mult:.95,sound_fire:"weapons/akm.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"ak_side",weight:3.6,loot_tier:2},{id:"m416",name_ar:"\u0625\u0645 \u0664\u0661\u0666",name_en:"M416",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m416.glb",damage:41,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.1,reload_empty_time:3,range_m:380,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.9,spread_hip:3.5,spread_ads:.6,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/m416.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.4,loot_tier:2},{id:"m762",name_ar:"\u0625\u0645 \u0667\u0666\u0662",name_en:"Beryl M762",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m762.glb",damage:46,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.4,reload_empty_time:3.3,range_m:340,falloff:.75,recoil_vertical:2.4,recoil_horizontal:1.6,spread_hip:4.2,spread_ads:.85,ads_time:.32,move_speed_mult:.94,sound_fire:"weapons/beryl.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"ak_side",weight:3.8,loot_tier:2},{id:"scar_l",name_ar:"\u0633\u0643\u0627\u0631-\u0625\u0644",name_en:"SCAR-L",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_scar_l.glb",damage:41,headshot_mult:2,rpm:625,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:380,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.95,spread_hip:3.6,spread_ads:.62,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/scarl.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.3,loot_tier:2},{id:"qbz",name_ar:"\u0643\u064A\u0648 \u0628\u064A \u0632\u062F",name_en:"QBZ-95",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_qbz.glb",damage:41,headshot_mult:2,rpm:650,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:370,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.9,spread_hip:3.5,spread_ads:.6,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/qbu.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.3,loot_tier:2},{id:"m16a4",name_ar:"\u0625\u0645 \u0661\u0666 \u0625\u064A\u0647 \u0664",name_en:"M16A4",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m16a4.glb",damage:41,headshot_mult:2,rpm:750,auto:!1,mag_size:30,reload_time:2,reload_empty_time:2.9,range_m:400,falloff:.82,recoil_vertical:1.3,recoil_horizontal:.8,spread_hip:3.3,spread_ads:.55,ads_time:.29,move_speed_mult:.96,sound_fire:"weapons/m16a4.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.2,loot_tier:2,note_ar:"\u0636\u0631\u0628 \u062B\u0644\u0627\u062B\u064A (burst) \u0645\u0634 \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643 \u0643\u0627\u0645\u0644."},{id:"groza",name_ar:"\u062C\u0631\u0648\u0632\u0627",name_en:"Groza",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_groza.glb",damage:47,headshot_mult:2,rpm:750,auto:!0,mag_size:30,reload_time:2.6,reload_empty_time:3.5,range_m:300,falloff:.72,recoil_vertical:1.9,recoil_horizontal:1.2,spread_hip:3.8,spread_ads:.75,ads_time:.33,move_speed_mult:.94,sound_fire:"weapons/groza.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.5,loot_tier:3},{id:"aug",name_ar:"\u0623\u0648\u062C",name_en:"AUG A3",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_aug.glb",damage:41,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:390,falloff:.82,recoil_vertical:1.2,recoil_horizontal:.7,spread_hip:3.2,spread_ads:.5,ads_time:.28,move_speed_mult:.95,sound_fire:"weapons/aug.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"integrated",weight:3.6,loot_tier:3,note_ar:"\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0641\u064A\u0647 \u0633\u0643\u0648\u0628 \u0645\u062F\u0645\u062C\u061B \u0644\u0648 \u0627\u0644\u0644\u0627\u0639\u0628 \u0631\u0643\u0651\u0628 \u0633\u0643\u0648\u0628 \u062A\u0627\u0646\u064A \u064A\u062A\u062D\u0633\u0628 \u0628\u062F\u0644\u0647."},{id:"smg",name_ar:"\u0631\u0634\u0627\u0634 \u0622\u0644\u064A",name_en:"SMG (base)",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_smg.glb",damage:30,headshot_mult:2,rpm:800,auto:!0,mag_size:30,reload_time:1.9,reload_empty_time:2.7,range_m:120,falloff:.6,recoil_vertical:1,recoil_horizontal:.7,spread_hip:2.5,spread_ads:.85,ads_time:.25,move_speed_mult:.98,sound_fire:"weapons/mp5k.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.6,loot_tier:1},{id:"ump45",name_ar:"\u064A\u0648 \u0625\u0645 \u0628\u064A \u0664\u0665",name_en:"UMP45",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_ump45.glb",damage:35,headshot_mult:2,rpm:650,auto:!0,mag_size:25,reload_time:2,reload_empty_time:2.8,range_m:130,falloff:.62,recoil_vertical:1,recoil_horizontal:.7,spread_hip:2.6,spread_ads:.85,ads_time:.26,move_speed_mult:.98,sound_fire:"weapons/ump45.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.5,loot_tier:2},{id:"uzi",name_ar:"\u0623\u0648\u0632\u064A",name_en:"UZI",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_uzi.glb",damage:26,headshot_mult:2,rpm:1e3,auto:!0,mag_size:25,reload_time:1.7,reload_empty_time:2.5,range_m:90,falloff:.55,recoil_vertical:.9,recoil_horizontal:.8,spread_hip:2.8,spread_ads:.95,ads_time:.22,move_speed_mult:1,sound_fire:"weapons/uzi.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:2.4,loot_tier:1},{id:"vector",name_ar:"\u0641\u064A\u0643\u062A\u0648\u0631",name_en:"Vector",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_vector.glb",damage:31,headshot_mult:2,rpm:1100,auto:!0,mag_size:19,reload_time:1.8,reload_empty_time:2.6,range_m:100,falloff:.58,recoil_vertical:.8,recoil_horizontal:.6,spread_hip:2.4,spread_ads:.8,ads_time:.24,move_speed_mult:.99,sound_fire:"weapons/vector.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.7,loot_tier:2},{id:"tommy",name_ar:"\u062A\u0648\u0645\u064A",name_en:"Tommy Gun",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_tommy.glb",damage:38,headshot_mult:2,rpm:700,auto:!0,mag_size:50,reload_time:2.6,reload_empty_time:3.6,range_m:140,falloff:.65,recoil_vertical:1.2,recoil_horizontal:.9,spread_hip:2.9,spread_ads:.9,ads_time:.28,move_speed_mult:.95,sound_fire:"weapons/tommy.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:4.5,loot_tier:1,note_ar:"\u0645\u062E\u0632\u0646 \u0637\u0628\u0644\u0629 \u0665\u0660 \u2014 \u0623\u062B\u0642\u0644 \u0645\u0646 \u0628\u0627\u0642\u064A \u0627\u0644\u0631\u0634\u0627\u0634\u0627\u062A."},{id:"pp19",name_ar:"\u0628\u064A \u0628\u064A-\u0661\u0669",name_en:"PP-19 Bizon",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_pp19.glb",damage:35,headshot_mult:2,rpm:700,auto:!0,mag_size:53,reload_time:2.4,reload_empty_time:3.2,range_m:120,falloff:.6,recoil_vertical:1,recoil_horizontal:.8,spread_hip:2.6,spread_ads:.85,ads_time:.26,move_speed_mult:.98,sound_fire:"weapons/bizon.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.9,loot_tier:2,note_ar:"\u0645\u062E\u0632\u0646 \u062D\u0644\u0632\u0648\u0646\u064A \u0665\u0663."},{id:"shotgun",name_ar:"\u0634\u0648\u0632\u0646",name_en:"Shotgun (pump)",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_shotgun.glb",damage:108,headshot_mult:1.5,rpm:90,auto:!1,mag_size:5,reload_time:4.5,reload_empty_time:4.5,range_m:35,falloff:.25,recoil_vertical:3.2,recoil_horizontal:1,spread_hip:5,spread_ads:3.5,ads_time:.35,move_speed_mult:.96,sound_fire:"weapons/s1897.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:3.6,loot_tier:1,pellets:9,damage_per_pellet:12,note_ar:"\u0669 \u062D\u0628\u064A\u0628\u0627\u062A \xD7 \u0661\u0662 \u0636\u0631\u0631. \u0627\u0644\u062A\u0644\u0642\u064A\u0645 \u062D\u0628\u0629 \u062D\u0628\u0629 \u2014 reload_time \u0645\u0646 \u0641\u0627\u0636\u064A."},{id:"s686",name_ar:"\u0625\u0633 \u0666\u0668\u0666",name_en:"S686",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_s686.glb",damage:117,headshot_mult:1.5,rpm:200,auto:!1,mag_size:2,reload_time:2.2,reload_empty_time:2.2,range_m:30,falloff:.22,recoil_vertical:3.5,recoil_horizontal:1.2,spread_hip:5.2,spread_ads:3.6,ads_time:.34,move_speed_mult:.96,sound_fire:"weapons/s686.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:3.4,loot_tier:1,pellets:9,damage_per_pellet:13,note_ar:"\u0645\u0627\u0633\u0648\u0631\u062A\u064A\u0646 \u2014 \u0637\u0644\u0642\u062A\u064A\u0646 \u0648\u0631\u0627 \u0628\u0639\u0636 \u0628\u0633\u0631\u0639\u0629."},{id:"sawed_off",name_ar:"\u0634\u0648\u0632\u0646 \u0645\u0642\u0635\u0648\u0635",name_en:"Sawed-off",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_sawed_off.glb",damage:99,headshot_mult:1.5,rpm:200,auto:!1,mag_size:2,reload_time:2,reload_empty_time:2,range_m:20,falloff:.18,recoil_vertical:3.8,recoil_horizontal:1.5,spread_hip:5.8,spread_ads:4.2,ads_time:.3,move_speed_mult:1,sound_fire:"weapons/s686.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:2.4,loot_tier:1,pellets:9,damage_per_pellet:11,note_ar:"\u0645\u062F\u0649 \u0642\u0635\u064A\u0631 \u062C\u062F\u0627\u064B\u060C \u0636\u0631\u0631 \u0639\u0627\u0644\u064A \u0641\u064A \u0627\u0644\u0648\u0634."},{id:"sniper",name_ar:"\u0642\u0646\u0627\u0635\u0629",name_en:"Bolt-action sniper",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_sniper.glb",damage:90,headshot_mult:2.5,rpm:45,auto:!1,mag_size:5,reload_time:2.8,reload_empty_time:4.2,range_m:600,falloff:.95,recoil_vertical:4.5,recoil_horizontal:.6,spread_hip:5.5,spread_ads:.15,ads_time:.45,move_speed_mult:.85,sound_fire:"weapons/mosin.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:4.1,loot_tier:3},{id:"kar98k",name_ar:"\u0643\u0627\u0631 \u0669\u0668",name_en:"Kar98k",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_kar98k.glb",damage:95,headshot_mult:2.5,rpm:45,auto:!1,mag_size:5,reload_time:3,reload_empty_time:4.4,range_m:650,falloff:.95,recoil_vertical:4.8,recoil_horizontal:.6,spread_hip:5.6,spread_ads:.12,ads_time:.46,move_speed_mult:.84,sound_fire:"weapons/kar98.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:3.9,loot_tier:2},{id:"m24",name_ar:"\u0625\u0645 \u0662\u0664",name_en:"M24",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_m24.glb",damage:88,headshot_mult:2.5,rpm:50,auto:!1,mag_size:5,reload_time:2.9,reload_empty_time:4.3,range_m:620,falloff:.95,recoil_vertical:4.5,recoil_horizontal:.55,spread_hip:5.5,spread_ads:.12,ads_time:.44,move_speed_mult:.85,sound_fire:"weapons/m24.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:4,loot_tier:2},{id:"awm",name_ar:"\u0625\u064A\u0647 \u062F\u0628\u0644\u064A\u0648 \u0625\u0645",name_en:"AWM",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_awm.glb",damage:120,headshot_mult:2.5,rpm:40,auto:!1,mag_size:5,reload_time:3.2,reload_empty_time:4.6,range_m:800,falloff:.98,recoil_vertical:5.5,recoil_horizontal:.6,spread_hip:6,spread_ads:.1,ads_time:.48,move_speed_mult:.82,sound_fire:"weapons/awm.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:6.5,loot_tier:3,note_ar:"\u0623\u0642\u0648\u0649 \u0633\u0644\u0627\u062D \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u2014 \u0636\u0631\u0628\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u064A \u0627\u0644\u0631\u0627\u0633 \u0643\u0627\u0641\u064A\u0629."},{id:"sks",name_ar:"\u0625\u0633 \u0643\u064A \u0625\u0633",name_en:"SKS",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_sks.glb",damage:55,headshot_mult:2.5,rpm:400,auto:!1,mag_size:10,reload_time:2.4,reload_empty_time:3.4,range_m:450,falloff:.88,recoil_vertical:2,recoil_horizontal:1.2,spread_hip:3,spread_ads:.35,ads_time:.38,move_speed_mult:.9,sound_fire:"weapons/sks.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.9,loot_tier:2},{id:"mini14",name_ar:"\u0645\u064A\u0646\u064A \u0661\u0664",name_en:"Mini 14",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_mini14.glb",damage:46,headshot_mult:2.5,rpm:450,auto:!1,mag_size:20,reload_time:2.2,reload_empty_time:3.1,range_m:420,falloff:.88,recoil_vertical:1.6,recoil_horizontal:.9,spread_hip:2.8,spread_ads:.3,ads_time:.36,move_speed_mult:.92,sound_fire:"weapons/mini14.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.9,loot_tier:2},{id:"mk14",name_ar:"\u0625\u0645 \u0643\u064A \u0661\u0664",name_en:"Mk14 EBR",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_mk14.glb",damage:61,headshot_mult:2.5,rpm:400,auto:!0,mag_size:10,reload_time:2.5,reload_empty_time:3.5,range_m:500,falloff:.9,recoil_vertical:2.2,recoil_horizontal:1.4,spread_hip:3.2,spread_ads:.4,ads_time:.4,move_speed_mult:.88,sound_fire:"weapons/mk14.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:5.1,loot_tier:3},{id:"lmg",name_ar:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",name_en:"LMG (base)",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_lmg.glb",damage:40,headshot_mult:2,rpm:750,auto:!0,mag_size:100,reload_time:4.5,reload_empty_time:6,range_m:400,falloff:.7,recoil_vertical:2,recoil_horizontal:1.5,spread_hip:4.5,spread_ads:.9,ads_time:.45,move_speed_mult:.8,sound_fire:"weapons/mg3.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:8,loot_tier:3},{id:"dp28",name_ar:"\u062F\u064A \u0628\u064A \u0662\u0668",name_en:"DP-28",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_dp28.glb",damage:51,headshot_mult:2,rpm:550,auto:!0,mag_size:47,reload_time:4,reload_empty_time:5.2,range_m:400,falloff:.72,recoil_vertical:1.8,recoil_horizontal:1.2,spread_hip:4.2,spread_ads:.85,ads_time:.44,move_speed_mult:.82,sound_fire:"weapons/dp28.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:9.1,loot_tier:2,note_ar:"\u0645\u062E\u0632\u0646 \u0628\u0627\u0646 \u0664\u0667 \u0641\u0648\u0642 \u2014 \u0628\u062F\u0648\u0646 \u0631\u064A\u0643\u0629 \u0633\u0643\u0648\u0628 \u0641\u064A \u0627\u0644\u0645\u0648\u062F\u064A\u0644."},{id:"m249",name_ar:"\u0625\u0645 \u0662\u0664\u0669",name_en:"M249",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_m249.glb",damage:40,headshot_mult:2,rpm:750,auto:!0,mag_size:100,reload_time:5,reload_empty_time:7,range_m:420,falloff:.7,recoil_vertical:2.2,recoil_horizontal:1.6,spread_hip:4.6,spread_ads:.92,ads_time:.46,move_speed_mult:.78,sound_fire:"weapons/m249.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:8,loot_tier:3},{id:"pistol",name_ar:"\u0645\u0633\u062F\u0633",name_en:"Pistol (base)",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_pistol.glb",damage:25,headshot_mult:2,rpm:400,auto:!1,mag_size:15,reload_time:1.4,reload_empty_time:1.9,range_m:60,falloff:.55,recoil_vertical:1.2,recoil_horizontal:.6,spread_hip:3,spread_ads:1,ads_time:.22,move_speed_mult:1,sound_fire:"weapons/p18c.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1,loot_tier:1},{id:"deagle",name_ar:"\u062F\u064A\u0632\u0631\u062A \u0625\u064A\u062C\u0644",name_en:"Desert Eagle",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_deagle.glb",damage:62,headshot_mult:2,rpm:220,auto:!1,mag_size:7,reload_time:1.7,reload_empty_time:2.2,range_m:90,falloff:.65,recoil_vertical:2.6,recoil_horizontal:1,spread_hip:3.6,spread_ads:1.2,ads_time:.28,move_speed_mult:.98,sound_fire:"weapons/deagle.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.9,loot_tier:2},{id:"p92",name_ar:"\u0628\u064A \u0669\u0662",name_en:"P92",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_p92.glb",damage:28,headshot_mult:2,rpm:450,auto:!1,mag_size:15,reload_time:1.4,reload_empty_time:1.9,range_m:65,falloff:.55,recoil_vertical:1.1,recoil_horizontal:.6,spread_hip:2.8,spread_ads:.95,ads_time:.21,move_speed_mult:1,sound_fire:"weapons/p92.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:.96,loot_tier:1},{id:"p1911",name_ar:"\u0628\u064A \u0661\u0669\u0661\u0661",name_en:"P1911",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_p1911.glb",damage:42,headshot_mult:2,rpm:380,auto:!1,mag_size:7,reload_time:1.5,reload_empty_time:2,range_m:70,falloff:.58,recoil_vertical:1.5,recoil_horizontal:.7,spread_hip:3,spread_ads:1,ads_time:.23,move_speed_mult:1,sound_fire:"weapons/p1911.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.1,loot_tier:1},{id:"r1895",name_ar:"\u0622\u0631 \u0661\u0668\u0669\u0665",name_en:"R1895",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_r1895.glb",damage:55,headshot_mult:2,rpm:150,auto:!1,mag_size:6,reload_time:2.8,reload_empty_time:4.5,range_m:80,falloff:.6,recoil_vertical:2.4,recoil_horizontal:.8,spread_hip:3.4,spread_ads:1.1,ads_time:.3,move_speed_mult:.98,sound_fire:"weapons/r45.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.2,loot_tier:1,note_ar:"\u0623\u0633\u0637\u0648\u0627\u0646\u0629 \u0666 \u2014 \u0627\u0644\u062A\u0644\u0642\u064A\u0645 \u0637\u0644\u0642\u0629 \u0637\u0644\u0642\u0629\u060C \u0628\u0637\u064A\u0621."},{id:"knife",name_ar:"\u0633\u0643\u064A\u0646 \u0642\u062A\u0627\u0644",name_en:"Combat knife",category:"\u0633\u0643\u064A\u0646",category_en:"melee",model_file:"wpn_knife.glb",damage:55,headshot_mult:1,rpm:120,auto:!1,mag_size:0,reload_time:null,reload_empty_time:null,range_m:1.5,falloff:1,recoil_vertical:0,recoil_horizontal:0,spread_hip:0,spread_ads:0,ads_time:null,move_speed_mult:1.05,sound_fire:"weapons/machete.ogg",sound_reload:null,sound_reload_empty:null,sound_empty:null,mount_rail:"none",weight:.3,loot_tier:1,note_ar:"\u0633\u0644\u0627\u062D \u0623\u0628\u064A\u0636 \u2014 \u0645\u0641\u064A\u0634 \u0637\u0644\u0642\u0627\u062A \u0648\u0644\u0627 \u0645\u062C\u0644\u0629 \u0648\u0644\u0627 \u0633\u0643\u0648\u0628."},{id:"grenade",name_ar:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",name_en:"Frag grenade",category:"\u0642\u0646\u0628\u0644\u0629",category_en:"throwable",model_file:"wpn_grenade.glb",damage:150,headshot_mult:1,rpm:null,auto:!1,mag_size:1,reload_time:null,reload_empty_time:null,range_m:30,falloff:.15,recoil_vertical:0,recoil_horizontal:0,spread_hip:0,spread_ads:0,ads_time:null,move_speed_mult:1,sound_fire:"grenade/grenade_pin_pull.ogg",sound_reload:null,sound_reload_empty:null,sound_empty:null,mount_rail:"none",weight:.4,loot_tier:2,explosion_radius_m:8,sound_explode:"explosions/explosion_frag.ogg",note_ar:"\u0636\u0631\u0631 \u0627\u0646\u0641\u062C\u0627\u0631 \u0661\u0665\u0660 \u0641\u064A \u0627\u0644\u0645\u0631\u0643\u0632 \u0639\u0644\u0649 \u0646\u0635\u0641 \u0642\u0637\u0631 \u0668 \u0645\u061B sound_fire = \u0633\u062D\u0628 \u0627\u0644\u0641\u062A\u064A\u0644\u060C \u0648\u0627\u0644\u0627\u0646\u0641\u062C\u0627\u0631 explosions/explosion_frag.ogg."}]};var ps={schema_version:1,game:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",file:"loot_tables.json",branch:"mod-loot",updated:"2026-12-06",lang:"ar",depends_on:{wpn_specs:{branch:"mod-wpnspecs",path:"wpn_specs.json",schema_version:1,used_fields:["id","category_en","weight","loot_tier","mag_size"],rule:"\u0648\u0632\u0646 \u0643\u0644 \u0633\u0644\u0627\u062D \u0648\u0646\u062F\u0631\u062A\u0647 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641 \u062F\u0647\u060C \u0645\u0634 \u0645\u0643\u0631\u0631\u064A\u0646 \u0647\u0646\u0627."},maps:{branch:"assets-maps",path:"maydan-saqr-all.zip \u2192 maps/map_*.json",used_fields:["meta.map_id","meta.mode_id","meta.name_ar","loot_points[].id","loot_points[].tier","loot_points[].kind","loot_points[].position"]},engine:{branch:"maydan-src",paths:["src/data.js","src/main.js"],used:["LOOT (\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A)","spawnMapLoot","addLoot","AMMO"]},strings:{branch:"mod-strings",path:"strings_ar.json",used:"\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"}},fairness:{rule:"\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0628\u062A\u062F\u064A \u0645\u064A\u0632\u0629 \u0642\u062A\u0627\u0644\u064A\u0629 \u0644\u062D\u062F \u0639\u0644\u0649 \u062D\u0633\u0627\u0628 \u0627\u0644\u062A\u0627\u0646\u064A. \u0627\u0644\u0646\u062F\u0631\u0629 \u0644\u0644\u0634\u0643\u0644 \u0645\u0634 \u0644\u0644\u0642\u0648\u0629.",rules:["\u0627\u0644\u0646\u062F\u0631\u0629 \u0645\u0634 \u0628\u062A\u063A\u064A\u0631 \u0623\u064A \u0631\u0642\u0645: \u0636\u0631\u0631 \u0627\u0644\u0633\u0644\u0627\u062D \u0648\u0645\u0639\u062F\u0644 \u0646\u0627\u0631\u0647 \u0648\u0645\u062C\u0644\u062A\u0647 \u0648\u0627\u0631\u062A\u062F\u0627\u062F\u0647 \u0643\u0644\u0647\u0627 \u0645\u0646 wpn_specs.json \u0632\u064A \u0645\u0627 \u0647\u064A\u060C \u0645\u0647\u0645\u0627 \u0643\u0627\u0646\u062A \u0646\u062F\u0631\u062A\u0647.","\u0627\u0644\u062C\u062F\u0648\u0644 \u0648\u0627\u062D\u062F \u0644\u0643\u0644 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646. \u0645\u0641\u064A\u0634 \u0631\u0648\u0644 \u0644\u0643\u0644 \u0644\u0627\u0639\u0628 \u0648\u0644\u0627 \u0644\u0643\u0644 \u0641\u0631\u064A\u0642\u060C \u0648\u0645\u0641\u064A\u0634 \u062A\u0631\u062C\u064A\u062D \u0644\u062D\u062F.","\u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0645\u0646 \u0623\u064A \u062E\u0631\u064A\u0637\u0629 \u0628\u0646\u0641\u0633 \u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0633\u062E\u0629 (\u0623)\u060C \u0641\u0645\u0641\u064A\u0634 \u0646\u0633\u062E\u0629 \u0623\u0633\u0647\u0644 \u0641\u064A \u0627\u0644\u0644\u0648\u062A \u0645\u0646 \u0627\u0644\u062A\u0627\u0646\u064A\u0629.","\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0645\u0643\u0627\u0641\u0622\u062A \u0634\u0643\u0644\u064A \u0628\u0633: \u0645\u0644\u0627\u0628\u0633 \u0648\u0623\u0644\u0648\u0627\u0646\u060C \u0648\u0645\u0641\u064A\u0634 \u0641\u064A\u0647 \u0641\u0644\u0648\u0633 \u0648\u0644\u0627 \u062D\u0627\u062C\u0629 \u0628\u062A\u063A\u064A\u0631 \u0627\u0644\u0623\u0631\u0642\u0627\u0645.","\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0627\u062F\u0629 \u0645\u0635\u0645\u062A\u0629: \u0645\u0641\u064A\u0634 \u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u0645\u0641\u064A\u0634 \u062F\u0645\u062C \u0645\u0639 \u0644\u0648\u0646 \u0627\u0644\u0623\u0631\u0636\u060C \u0641\u0627\u0644\u0644\u0648\u0646 \u0645\u0634 \u0628\u064A\u062E\u0641\u064A\u0643 \u0623\u0643\u062A\u0631.","\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647 \u0628\u062A\u062A\u0642\u0641\u0644: \u0643\u0644 \u0627\u0644\u0623\u0634\u0643\u0627\u0644 \u0648\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0644\u064A \u0645\u062A\u0627\u062D\u0629 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644 \u062A\u0641\u0636\u0644 \u0645\u062A\u0627\u062D\u0629."]},rarity:{tiers:[{id:"common",name_ar:"\u0639\u0627\u062F\u064A",wpn_specs_loot_tier:1,color:"#9aa7ad"},{id:"rare",name_ar:"\u0646\u0627\u062F\u0631",wpn_specs_loot_tier:2,color:"#3aa0d8"},{id:"epic",name_ar:"\u0623\u0633\u0637\u0648\u0631\u064A",wpn_specs_loot_tier:3,color:"#c9a227"}],tier_map_from_wpn_specs:{"1":"common","2":"rare","3":"epic"},stat_modifiers:"none",share_basis:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u062C\u0648\u0647 \u0627\u0644\u0641\u0626\u0629: \u0644\u0648 \u0637\u0644\u0639\u062A \u0627\u0644\u0641\u0626\u0629 \u062F\u064A\u060C \u0643\u0644 \u0645\u0633\u062A\u0648\u0649 \u0644\u064A\u0647 \u0627\u0644\u0646\u0633\u0628\u0629 \u062F\u064A. \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0644\u064A \u0641\u0626\u062A\u0647\u0627 \u0645\u0641\u064A\u0647\u0627\u0634 \u0648\u0644\u0627 \u0633\u0644\u0627\u062D = \u0635\u0641\u0631.",by_class_pct:{ar:{common:0,rare:75,epic:25},smg:{common:72,rare:28,epic:0},shotgun:{common:100,rare:0,epic:0},sniper:{common:0,rare:62,epic:38},lmg:{common:0,rare:45,epic:55},pistol:{common:85,rare:15,epic:0},melee:{common:100,rare:0,epic:0},throwable:{common:0,rare:100,epic:0}},by_class_tier_counts:{"ar|epic":2,"ar|rare":6,"lmg|epic":2,"lmg|rare":1,"melee|common":1,"pistol|common":4,"pistol|rare":1,"shotgun|common":3,"smg|common":3,"smg|rare":3,"sniper|epic":3,"sniper|rare":4,"throwable|rare":1},weapons:{rifle:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.6},m416:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.4},m762:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.8},scar_l:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.3},qbz:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.3},m16a4:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.2},groza:{class:"ar",rarity:"epic",weight_kg_from_wpn_specs:3.5},aug:{class:"ar",rarity:"epic",weight_kg_from_wpn_specs:3.6},smg:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:2.6},ump45:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.5},uzi:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:2.4},vector:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.7},tommy:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:4.5},pp19:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.9},shotgun:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:3.6},s686:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:3.4},sawed_off:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:2.4},sniper:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:4.1},kar98k:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:3.9},m24:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:4},awm:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:6.5},sks:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:3.9},mini14:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:2.9},mk14:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:5.1},lmg:{class:"lmg",rarity:"epic",weight_kg_from_wpn_specs:8},dp28:{class:"lmg",rarity:"rare",weight_kg_from_wpn_specs:9.1},m249:{class:"lmg",rarity:"epic",weight_kg_from_wpn_specs:8},pistol:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1},deagle:{class:"pistol",rarity:"rare",weight_kg_from_wpn_specs:1.9},p92:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:.96},p1911:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1.1},r1895:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1.2},knife:{class:"melee",rarity:"common",weight_kg_from_wpn_specs:.3},grenade:{class:"throwable",rarity:"rare",weight_kg_from_wpn_specs:.4}}},ammo:{weight_unit:"\u0643\u062C\u0645 \u0644\u0644\u0637\u0644\u0642\u0629 \u0627\u0644\u0648\u0627\u062D\u062F\u0629",items:[{id:"5.56",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0665.\u0665\u0666",strings_key:"ammo_556",weight_kg_per_round:.012,stack:180,classes:["ar","sniper","lmg"]},{id:"7.62",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0667.\u0666\u0662",strings_key:"ammo_762",weight_kg_per_round:.016,stack:180,classes:["ar","sniper","lmg","pistol"]},{id:"9mm",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0669 \u0645\u0644\u0645",strings_key:"ammo_9mm",weight_kg_per_round:.008,stack:180,classes:["smg","pistol"]},{id:"45",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0664\u0665",strings_key:"ammo_45acp",weight_kg_per_round:.014,stack:120,classes:["smg","pistol"]},{id:"12g",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0661\u0662",strings_key:"ammo_12g",weight_kg_per_round:.05,stack:40,classes:["shotgun"]},{id:"300",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0663\u0660\u0660 \u0645\u0627\u062C\u0646\u0645",strings_key:"ammo_300",weight_kg_per_round:.025,stack:30,classes:["sniper"]}]},ground_loot:{kinds:["weapon","ammo","heal","armor","helmet","bag","grenade"],point_kind_note:"\u0643\u0644 \u0646\u0642\u0637\u0629 \u0644\u0648\u062A \u0641\u064A \u0627\u0644\u062E\u0631\u0627\u064A\u0637 \u0646\u0648\u0639\u0647\u0627 crate \u0623\u0648 ground\u060C \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0627 \u0645\u062A\u062D\u062F\u062F \u0641\u064A \u0645\u0644\u0641 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0646\u0633\u0628\u0629 \u0627\u0644\u0646\u0627\u062F\u0631 \u0641\u064A \u0646\u0642\u0637 \u0627\u0644\u0640ground \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u0643\u0631\u0627\u062A\u064A\u0646 \u0641\u064A \u0661\u0660 \u062E\u0631\u0627\u064A\u0637 \u0645\u0646 \u0627\u0644\u0661\u0662\u060C \u0648\u0627\u0644\u0627\u0633\u062A\u062B\u0646\u0627\u0621 \u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u0648\u0646\u0633\u062E\u062A\u0647.",kind_notes:{weapon:"\u0633\u0644\u0627\u062D \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636\u060C \u0646\u062F\u0631\u062A\u0647 \u0645\u0646 \u0646\u0642\u0637\u0629 \u0627\u0644\u0644\u0648\u062A.",ammo:"\u062E\u0631\u0637\u0648\u0634 \u0644\u0644\u0646\u0648\u0639 \u0627\u0644\u0644\u064A \u0628\u064A\u0637\u0644\u0639 \u0641\u064A \u0627\u0644\u0646\u0642\u0637\u0629\u060C \u0646\u0641\u0633 \u0627\u0644\u0645\u0633\u062A\u0648\u0649.",heal:"\u0636\u0645\u0627\u062F\u0629 \u0623\u0648 \u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648 \u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641 \u0623\u0648 \u0645\u0633\u0643\u0646\u0627\u062A \u0623\u0648 \u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629 \u0623\u0648 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646.",armor:"\u062F\u0631\u0639 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",helmet:"\u062E\u0648\u0630\u0629 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",bag:"\u062D\u0642\u064A\u0628\u0629 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",grenade:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629 \u0623\u0648 \u062F\u062E\u0627\u0646 \u0623\u0648 \u0645\u064F\u0639\u0645\u064A\u0629 \u0623\u0648 \u0645\u0648\u0644\u0648\u062A\u0648\u0641."},engine_current_split:{weapon_pct:70,ammo_pct:30,source:"maydan-src/src/main.js \u2192 spawnMapLoot",note:"\u0627\u0644\u0643\u0648\u062F \u062F\u0644\u0648\u0642\u062A\u064A \u0628\u064A\u0631\u0645\u064A \u0633\u0644\u0627\u062D \u0623\u0648 \u0630\u062E\u064A\u0631\u0629 \u0628\u0633\u060C \u0648\u0627\u0644\u0647\u064A\u0644\u0633 \u0648\u0627\u0644\u0639\u062A\u0627\u062F \u0648\u0627\u0644\u0642\u0646\u0627\u0628\u0644 \u0644\u0633\u0647 \u0645\u0634 \u0639\u0646\u0627\u0635\u0631 \u0644\u0648\u062A \u0641\u064A \u0627\u0644\u0643\u0648\u062F."},per_map:{map_arena_yard:{name_ar:"\u0627\u0644\u062D\u0648\u0634",strings_key:"map_arena_yard",mode_id:"mode_arena",loot_points:38,points_by_tier:{common:30,rare:8,epic:0},point_kinds_in_map:{crate:20,ground:18},rare_rate_by_point_kind:{crate:{points:20,rare:2,rare_pct:10},ground:{points:18,rare:6,rare_pct:33.3}},mix_pct:{weapon:40,ammo:24,heal:16,armor:7,helmet:6,bag:3,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_arena_yard_b:{name_ar:"\u0627\u0644\u062D\u0648\u0634 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_arena_yard_b",mode_id:"mode_arena",loot_points:44,points_by_tier:{common:35,rare:9,epic:0},point_kinds_in_map:{crate:30,ground:14},rare_rate_by_point_kind:{crate:{points:30,rare:3,rare_pct:10},ground:{points:14,rare:6,rare_pct:42.9}},mix_pct:{weapon:40,ammo:24,heal:16,armor:7,helmet:6,bag:3,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_classic_falcon:{name_ar:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631",strings_key:"map_classic_falcon",mode_id:"mode_classic",loot_points:98,points_by_tier:{common:83,rare:15,epic:0},point_kinds_in_map:{crate:64,ground:34},rare_rate_by_point_kind:{crate:{points:64,rare:5,rare_pct:7.8},ground:{points:34,rare:10,rare_pct:29.4}},mix_pct:{weapon:34,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:2},map_classic_falcon_b:{name_ar:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_classic_falcon_b",mode_id:"mode_classic",loot_points:101,points_by_tier:{common:87,rare:14,epic:0},point_kinds_in_map:{crate:67,ground:34},rare_rate_by_point_kind:{crate:{points:67,rare:4,rare_pct:6},ground:{points:34,rare:10,rare_pct:29.4}},mix_pct:{weapon:34,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:2},map_control_fort:{name_ar:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A",strings_key:"map_control_fort",mode_id:"mode_control",loot_points:51,points_by_tier:{common:40,rare:11,epic:0},point_kinds_in_map:{crate:34,ground:17},rare_rate_by_point_kind:{crate:{points:34,rare:5,rare_pct:14.7},ground:{points:17,rare:6,rare_pct:35.3}},mix_pct:{weapon:36,ammo:21,heal:19,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_control_fort_b:{name_ar:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_control_fort_b",mode_id:"mode_control",loot_points:54,points_by_tier:{common:44,rare:10,epic:0},point_kinds_in_map:{crate:33,ground:21},rare_rate_by_point_kind:{crate:{points:33,rare:5,rare_pct:15.2},ground:{points:21,rare:5,rare_pct:23.8}},mix_pct:{weapon:36,ammo:21,heal:19,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_domination_oasis:{name_ar:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637",strings_key:"map_domination_oasis",mode_id:"mode_control",loot_points:82,points_by_tier:{common:69,rare:13,epic:0},point_kinds_in_map:{crate:49,ground:33},rare_rate_by_point_kind:{crate:{points:49,rare:3,rare_pct:6.1},ground:{points:33,rare:10,rare_pct:30.3}},mix_pct:{weapon:35,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_domination_oasis_b:{name_ar:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_domination_oasis_b",mode_id:"mode_control",loot_points:93,points_by_tier:{common:75,rare:18,epic:0},point_kinds_in_map:{crate:61,ground:32},rare_rate_by_point_kind:{crate:{points:61,rare:8,rare_pct:13.1},ground:{points:32,rare:10,rare_pct:31.2}},mix_pct:{weapon:35,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_tdm_ridge:{name_ar:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629",strings_key:"map_tdm_ridge",mode_id:"mode_team_deathmatch",loot_points:53,points_by_tier:{common:38,rare:15,epic:0},point_kinds_in_map:{crate:32,ground:21},rare_rate_by_point_kind:{crate:{points:32,rare:8,rare_pct:25},ground:{points:21,rare:7,rare_pct:33.3}},mix_pct:{weapon:38,ammo:23,heal:18,armor:8,helmet:6,bag:4,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_tdm_ridge_b:{name_ar:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_tdm_ridge_b",mode_id:"mode_team_deathmatch",loot_points:72,points_by_tier:{common:57,rare:15,epic:0},point_kinds_in_map:{crate:40,ground:32},rare_rate_by_point_kind:{crate:{points:40,rare:7,rare_pct:17.5},ground:{points:32,rare:8,rare_pct:25}},mix_pct:{weapon:38,ammo:23,heal:18,armor:8,helmet:6,bag:4,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_training_ground:{name_ar:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628",strings_key:"map_training_ground",mode_id:"mode_training",loot_points:12,points_by_tier:{common:11,rare:1,epic:0},point_kinds_in_map:{crate:6,ground:6},rare_rate_by_point_kind:{crate:{points:6,rare:1,rare_pct:16.7},ground:{points:6,rare:0,rare_pct:0}},mix_pct:{weapon:25,ammo:42,heal:17,armor:4,helmet:4,bag:4,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_training_ground_b:{name_ar:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_training_ground_b",mode_id:"mode_training",loot_points:12,points_by_tier:{common:11,rare:1,epic:0},point_kinds_in_map:{crate:6,ground:6},rare_rate_by_point_kind:{crate:{points:6,rare:1,rare_pct:16.7},ground:{points:6,rare:0,rare_pct:0}},mix_pct:{weapon:25,ammo:42,heal:17,armor:4,helmet:4,bag:4,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0}},proposed_epic_note:"\u0645\u0641\u064A\u0634 \u0648\u0644\u0627 \u0646\u0642\u0637\u0629 \u0644\u0648\u062A \u0628\u0645\u0633\u062A\u0648\u0649 \u0623\u0633\u0637\u0648\u0631\u064A \u0641\u064A \u0627\u0644\u0661\u0662 \u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0641\u0648\u0642 \u062F\u0647 \u0632\u064A\u0627\u062F\u0629 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629\u060C \u0648\u0645\u0634 \u0645\u062A\u0637\u0628\u0642 \u0641\u064A \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u062E\u0631\u0627\u064A\u0637."},reward_box:{opens_when:"\u0622\u062E\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629\u060C \u0641\u0648\u0632 \u0623\u0648 \u062E\u0633\u0627\u0631\u0629",count_per_match:1,contains_money:!1,contains_currency:!1,contains_combat_items:!1,can_be_bought:!1,rarity_weights_pct:{common:70,rare:25,epic:5},pool:{outfit:[{id:"outfit_desert",name_ar:"\u0632\u064A \u0627\u0644\u0635\u062D\u0631\u0627",rarity:"common"},{id:"outfit_night",name_ar:"\u0632\u064A \u0627\u0644\u0644\u064A\u0644",rarity:"common"},{id:"outfit_olive",name_ar:"\u0632\u064A \u0627\u0644\u0632\u064A\u062A\u0648\u0646\u064A",rarity:"common"},{id:"outfit_stone",name_ar:"\u0632\u064A \u0627\u0644\u062D\u062C\u0631",rarity:"rare"},{id:"outfit_tiger",name_ar:"\u0632\u064A \u0627\u0644\u0646\u0645\u0631",rarity:"rare"},{id:"outfit_winter",name_ar:"\u0632\u064A \u0627\u0644\u0634\u062A\u0627",rarity:"rare"},{id:"outfit_falcon",name_ar:"\u0632\u064A \u0627\u0644\u0635\u0642\u0631",rarity:"epic"},{id:"outfit_gold",name_ar:"\u0632\u064A \u0627\u0644\u062F\u0647\u0628\u064A",rarity:"epic"}],color:[{id:"color_red",name_ar:"\u0623\u062D\u0645\u0631",rarity:"common"},{id:"color_blue",name_ar:"\u0623\u0632\u0631\u0642",rarity:"common"},{id:"color_green",name_ar:"\u0623\u062E\u0636\u0631",rarity:"common"},{id:"color_sand",name_ar:"\u0631\u0645\u0644\u064A",rarity:"common"},{id:"color_black",name_ar:"\u0623\u0633\u0648\u062F",rarity:"common"},{id:"color_silver",name_ar:"\u0641\u0636\u064A",rarity:"rare"},{id:"color_turquoise",name_ar:"\u0641\u064A\u0631\u0648\u0632\u064A",rarity:"rare"},{id:"color_gold",name_ar:"\u062F\u0647\u0628\u064A",rarity:"epic"}]},duplicate_policy:"\u0644\u0648 \u0627\u0644\u0639\u0646\u0635\u0631 \u0645\u0639\u0627\u0643 \u062E\u0644\u0627\u0635\u060C \u0627\u0644\u0635\u0646\u062F\u0648\u0642 \u0628\u064A\u062A\u062C\u0627\u0647\u0644\u0647. \u0645\u0641\u064A\u0634 \u062A\u062D\u0648\u064A\u0644 \u0644\u0641\u0644\u0648\u0633 \u0648\u0645\u0641\u064A\u0634 \u0639\u0645\u0644\u0629.",not_in_box:["\u0623\u0633\u0644\u062D\u0629","\u0630\u062E\u064A\u0631\u0629","\u062F\u0631\u0639","\u062E\u0648\u0630\u0629","\u062D\u0642\u064A\u0628\u0629","\u0642\u0646\u0627\u0628\u0644","\u0647\u064A\u0644\u0633","\u0628\u062F\u0644\u0629 \u062A\u0645\u0648\u064A\u0647","\u0623\u064A \u062D\u0627\u062C\u0629 \u0628\u062A\u063A\u064A\u0631 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0633\u0644\u0627\u062D \u0623\u0648 \u0627\u0644\u0636\u0631\u0631 \u0623\u0648 \u0627\u0644\u0633\u0631\u0639\u0629"]},bag:{weight_unit:"\u0643\u062C\u0645",weapon_weight_source:"wpn_specs.json \u2192 weapons[].weight (\u0645\u0634 \u0645\u0643\u0631\u0631 \u0647\u0646\u0627)",counts_bag_itself:!0,capacity_kg:{none:8,bag_1:14,bag_2:20,bag_3:26},items:{heal:{bandage:{name_ar:"\u0636\u0645\u0627\u062F\u0629",strings_key:"heal_bandage",weight_kg:.1,stack:10,rarity:"common"},first_aid:{name_ar:"\u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648\u0644\u064A\u0629",strings_key:"heal_first_aid",weight_kg:.5,stack:5,rarity:"common"},med_kit:{name_ar:"\u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641",strings_key:"heal_med_kit",weight_kg:1.5,stack:2,rarity:"rare"},painkillers:{name_ar:"\u0645\u0633\u0643\u0646\u0627\u062A",strings_key:"heal_painkillers",weight_kg:.1,stack:5,rarity:"common"},energy_drink:{name_ar:"\u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629",strings_key:"heal_energy_drink",weight_kg:.35,stack:4,rarity:"common"},adrenaline:{name_ar:"\u0625\u0628\u0631\u0629 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646",strings_key:"heal_adrenaline",weight_kg:.2,stack:2,rarity:"rare"}},armor:{vest_1:{name_ar:"\u062F\u0631\u0639 \u0661",strings_key:"gear_vest_1",weight_kg:3,stack:1,rarity:"common"},vest_2:{name_ar:"\u062F\u0631\u0639 \u0662",strings_key:"gear_vest_2",weight_kg:4,stack:1,rarity:"rare"},vest_3:{name_ar:"\u062F\u0631\u0639 \u0663",strings_key:"gear_vest_3",weight_kg:5,stack:1,rarity:"epic"}},helmet:{helmet_1:{name_ar:"\u062E\u0648\u0630\u0629 \u0661",strings_key:"gear_helmet_1",weight_kg:1.2,stack:1,rarity:"common"},helmet_2:{name_ar:"\u062E\u0648\u0630\u0629 \u0662",strings_key:"gear_helmet_2",weight_kg:1.6,stack:1,rarity:"rare"},helmet_3:{name_ar:"\u062E\u0648\u0630\u0629 \u0663",strings_key:"gear_helmet_3",weight_kg:2,stack:1,rarity:"epic"}},bag:{bag_1:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0661",strings_key:"gear_bag_1",weight_kg:1,stack:1,rarity:"common"},bag_2:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0662",strings_key:"gear_bag_2",weight_kg:1.4,stack:1,rarity:"rare"},bag_3:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0663",strings_key:"gear_bag_3",weight_kg:1.8,stack:1,rarity:"epic"}},grenade:{grenade:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",strings_key:"throw_grenade",weight_kg:.4,stack:3,rarity:"rare"},smoke:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u062F\u062E\u0627\u0646",strings_key:"throw_smoke",weight_kg:.5,stack:3,rarity:"common"},flash:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u0645\u064F\u0639\u0645\u064A\u0629",strings_key:"throw_flash",weight_kg:.3,stack:3,rarity:"common"},molotov:{name_ar:"\u0645\u0648\u0644\u0648\u062A\u0648\u0641",strings_key:"throw_molotov",weight_kg:.7,stack:2,rarity:"rare"}}},example_loadout:{note:"\u0645\u062B\u0627\u0644 \u0628\u064A\u062A\u0623\u0643\u062F \u0625\u0646 \u0627\u0644\u0633\u0639\u0627\u062A \u0645\u0639\u0642\u0648\u0644\u0629",bag_2:{items:["rifle 3.6","5.56 \xD7 90 = 1.08","med_kit 1.5","vest_2 4.0","helmet_2 1.6","bag_2 1.4"],total_kg:13.18,capacity_kg:20},bag_3:{items:["awm 6.5","dp28 9.1","vest_3 5.0","helmet_3 2.0","bag_3 1.8","300 \xD7 15 = 0.375"],total_kg:24.775,capacity_kg:26}}},integration:{engine_tier_keys:["common","rare","epic"],map_loot_point_field:"loot_points[].tier",addloot_kinds_supported_today:["weapon","ammo"],addloot_kinds_needing_code:["heal","armor","helmet","bag","grenade"],engine_gaps:{weapons_never_in_LOOT:["rifle","dp28","sawed_off","r1895","sniper","lmg","knife","grenade"],duplicated_in_LOOT:{ump45:["common","rare"],m762:["rare","epic"]},rarity_mismatch_vs_wpn_specs:{ump45:{engine:["common","rare"],wpn_specs_loot_tier:2,should_be:"rare"},m762:{engine:["rare","epic"],wpn_specs_loot_tier:3,should_be:"epic"},m24:{engine:["epic"],wpn_specs_loot_tier:2,should_be:"rare"},deagle:{engine:["epic"],wpn_specs_loot_tier:2,should_be:"rare"}},epic_loot_points_in_any_map:0,note:"\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0645\u0627\u0634\u064A \u0639\u0644\u0649 wpn_specs\u060C \u0648\u0627\u0644\u0641\u0631\u0648\u0642 \u0641\u0648\u0642 \u0645\u062D\u062A\u0627\u062C\u0629 \u062A\u062A\u0635\u0644\u062D \u0641\u064A data.js \u0639\u0646\u062F \u0627\u0644\u0645\u0647\u0646\u062F\u0633."},ammo_id_note:"\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0630\u062E\u064A\u0631\u0629 \u0641\u064A data.js: '5.56','7.62','9mm','45','12g','300'\u060C \u0648\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0628\u064A\u0633\u062A\u062E\u062F\u0645 \u0646\u0641\u0633 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D."}};var Bi={"5.56":{ar:"\u0665.\u0665\u0666",color:13214247,stack:180},"7.62":{ar:"\u0667.\u0666\u0662",color:11565866,stack:180},"9mm":{ar:"\u0669 \u0645\u0645",color:9414202,stack:180},45:{ar:".\u0664\u0665",color:11045167,stack:120},"12g":{ar:"\u0661\u0662",color:11814442,stack:40},300:{ar:".\u0663\u0660\u0660",color:7311272,stack:30}},fn={rifle:{ar:"\u0628\u0646\u062F\u0642\u064A\u0629",ammo:"5.56",dmg:31,rpm:660,mag:30,reload:2.2,auto:!0,tier:1},smg:{ar:"\u0631\u0634\u0627\u0634",ammo:"9mm",dmg:24,rpm:820,mag:30,reload:1.9,auto:!0,tier:1},shotgun:{ar:"\u0634\u0648\u0632\u0646",ammo:"12g",dmg:18,rpm:120,mag:5,reload:3.4,auto:!1,pellets:8,tier:1},sniper:{ar:"\u0642\u0646\u0627\u0635\u0629",ammo:"7.62",dmg:78,rpm:50,mag:5,reload:3.6,auto:!1,tier:2},pistol:{ar:"\u0645\u0633\u062F\u0633",ammo:"9mm",dmg:30,rpm:400,mag:15,reload:1.6,auto:!1,tier:0},lmg:{ar:"\u0645\u062F\u0641\u0639 \u0631\u0634\u0627\u0634",ammo:"5.56",dmg:36,rpm:700,mag:75,reload:4.6,auto:!0,tier:2},knife:{ar:"\u0633\u0643\u064A\u0646\u0629",ammo:null,dmg:55,rpm:120,mag:1,reload:0,auto:!1,tier:0},grenade:{ar:"\u0642\u0646\u0628\u0644\u0629",ammo:null,dmg:90,rpm:30,mag:1,reload:0,auto:!1,tier:1},m416:{ar:"M416",ammo:"5.56",dmg:32,rpm:690,mag:30,reload:2.1,auto:!0,tier:2},m16a4:{ar:"M16A4",ammo:"5.56",dmg:34,rpm:780,mag:30,reload:2,auto:!1,tier:2},scar_l:{ar:"SCAR-L",ammo:"5.56",dmg:32,rpm:620,mag:30,reload:2.2,auto:!0,tier:2},qbz:{ar:"QBZ",ammo:"5.56",dmg:33,rpm:700,mag:30,reload:2.1,auto:!0,tier:2},aug:{ar:"AUG",ammo:"5.56",dmg:34,rpm:680,mag:30,reload:2.3,auto:!0,tier:3},m762:{ar:"Beryl M762",ammo:"7.62",dmg:44,rpm:700,mag:30,reload:2.4,auto:!0,tier:3},groza:{ar:"Groza",ammo:"7.62",dmg:39,rpm:750,mag:30,reload:2.6,auto:!0,tier:3},ump45:{ar:"UMP45",ammo:"45",dmg:35,rpm:620,mag:25,reload:2.4,auto:!0,tier:1},uzi:{ar:"UZI",ammo:"9mm",dmg:23,rpm:1e3,mag:25,reload:1.9,auto:!0,tier:1},vector:{ar:"Vector",ammo:"9mm",dmg:31,rpm:1090,mag:19,reload:2.1,auto:!0,tier:2},pp19:{ar:"PP-19 Bizon",ammo:"9mm",dmg:24,rpm:750,mag:53,reload:2.8,auto:!0,tier:1},tommy:{ar:"Tommy Gun",ammo:"45",dmg:30,rpm:700,mag:30,reload:2.9,auto:!0,tier:1},m249:{ar:"M249",ammo:"5.56",dmg:40,rpm:700,mag:100,reload:5.2,auto:!0,tier:3},dp28:{ar:"DP-28",ammo:"7.62",dmg:47,rpm:600,mag:47,reload:4.4,auto:!0,tier:2},sks:{ar:"SKS",ammo:"7.62",dmg:55,rpm:600,mag:10,reload:3,auto:!1,tier:2},mini14:{ar:"Mini 14",ammo:"5.56",dmg:48,rpm:700,mag:20,reload:2.8,auto:!1,tier:2},mk14:{ar:"Mk14",ammo:"7.62",dmg:61,rpm:600,mag:10,reload:3.2,auto:!1,tier:3},kar98k:{ar:"Kar98k",ammo:"7.62",dmg:79,rpm:55,mag:5,reload:3.8,auto:!1,tier:2},m24:{ar:"M24",ammo:"7.62",dmg:84,rpm:55,mag:5,reload:3.9,auto:!1,tier:3},awm:{ar:"AWM",ammo:"300",dmg:105,rpm:40,mag:5,reload:4.4,auto:!1,tier:3},s686:{ar:"S686",ammo:"12g",dmg:24,rpm:200,mag:2,reload:2.6,auto:!1,pellets:9,tier:1},sawed_off:{ar:"Sawed-off",ammo:"12g",dmg:22,rpm:180,mag:2,reload:2.4,auto:!1,pellets:9,tier:1},p92:{ar:"P92",ammo:"9mm",dmg:35,rpm:400,mag:15,reload:1.7,auto:!1,tier:0},p1911:{ar:"P1911",ammo:"45",dmg:42,rpm:350,mag:7,reload:1.9,auto:!1,tier:0},deagle:{ar:"Deagle",ammo:"45",dmg:62,rpm:300,mag:7,reload:2.2,auto:!1,tier:1},r1895:{ar:"R1895",ammo:"7.62",dmg:60,rpm:150,mag:7,reload:3.4,auto:!1,tier:0}},hh={common:["p92","p1911","uzi","ump45","tommy","s686","smg","pistol","shotgun"],rare:["m416","scar_l","qbz","m16a4","sks","mini14","vector","pp19","ump45","m762","kar98k"],epic:["m249","awm","m24","mk14","groza","aug","m762","deagle"]},yp=i=>fn[i]&&fn[i].ammo||null,vp={};for(let i of uh&&uh.weapons||[])vp[i.id]=i;for(let i in fn){let e=vp[i];if(!e)continue;let t=fn[i];e.damage!=null&&(t.dmg=e.damage),e.rpm!=null&&(t.rpm=e.rpm),e.mag_size!=null&&(t.mag=e.mag_size),e.reload_time!=null&&(t.reload=e.reload_time),e.auto!=null&&(t.auto=!!e.auto),t.hs=e.headshot_mult||2,t.spreadHip=e.spread_hip,t.spreadAds=e.spread_ads,t.adsTime=e.ads_time,t.range=e.range_m,t.falloff=e.falloff,t.soundFire=e.sound_fire,t.soundReload=e.sound_reload,t.soundReloadEmpty=e.sound_reload_empty,t.nameEn=e.name_en}var xp=ps&&ps.rarity&&ps.rarity.weapons||{},vi={common:[],rare:[],epic:[]};for(let i in xp){let e=xp[i].rarity;vi[e]&&fn[i]&&vi[e].push(i)}for(let i in fn)vi.common.includes(i)||vi.rare.includes(i)||vi.epic.includes(i)||fn[i].ammo&&vi.common.push(i);var ms={common:[...new Set(vi.common)],rare:[...new Set(vi.rare)],epic:[...new Set(vi.epic)]};function Mp(i){let e=ps&&ps.ground_loot&&ps.ground_loot.per_map||{};return e[i]&&+e[i].proposed_epic_points||0}var Sp={app_name:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",menu_play:"\u0627\u0644\u0639\u0628",menu_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",menu_weapons:"\u0627\u0644\u0623\u0633\u0644\u062D\u0629",menu_maps:"\u0627\u0644\u062E\u0631\u0627\u0626\u0637",menu_how_to_play:"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",menu_about:"\u0639\u0646 \u0627\u0644\u0644\u0639\u0628\u0629",menu_exit:"\u062E\u0631\u0648\u062C",menu_back:"\u0631\u062C\u0648\u0639",setup_title:"\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",setup_map:"\u0627\u062E\u062A\u0631 \u0627\u0644\u062E\u0631\u064A\u0637\u0629",setup_bot_count:"\u0639\u062F\u062F \u0627\u0644\u0628\u0648\u062A\u0627\u062A",setup_difficulty:"\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0639\u0648\u0628\u0629",difficulty_easy:"\u0633\u0647\u0644",difficulty_medium:"\u0645\u062A\u0648\u0633\u0637",difficulty_hard:"\u0635\u0639\u0628",setup_mode:"\u0646\u0645\u0637 \u0627\u0644\u0644\u0639\u0628",setup_start:"\u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",settings_graphics:"\u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645",settings_sound:"\u0627\u0644\u0635\u0648\u062A",quality_low:"\u0645\u0646\u062E\u0641\u0636\u0629",quality_medium:"\u0645\u062A\u0648\u0633\u0637\u0629",quality_high:"\u0639\u0627\u0644\u064A\u0629",quality_ultra:"\u0641\u0627\u0626\u0642\u0629",settings_shadows:"\u0627\u0644\u0638\u0644\u0627\u0644",settings_view_distance:"\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u0631\u0624\u064A\u0629",settings_show_fps:"\u0639\u0631\u0636 \u0639\u062F\u062F \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A",settings_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627",settings_aim_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",settings_scope_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0638\u0627\u0631",settings_crosshair:"\u0645\u0624\u0634\u0631 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",settings_language:"\u0627\u0644\u0644\u063A\u0629",lang_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",lang_english:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",settings_controls:"\u0627\u0644\u062A\u062D\u0643\u0645",settings_sensitivity_title:"\u0627\u0644\u062D\u0633\u0627\u0633\u064A\u0629",settings_hud_layout:"\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",layout_default:"\u0627\u0641\u062A\u0631\u0627\u0636\u064A",layout_custom:"\u062A\u0639\u062F\u064A\u0644",settings_button_size:"\u062D\u062C\u0645 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",size_small:"\u0635\u063A\u064A\u0631",size_medium:"\u0645\u062A\u0648\u0633\u0637",size_large:"\u0643\u0628\u064A\u0631",settings_button_opacity:"\u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",opacity_faint:"\u062E\u0641\u064A\u0641\u0629",opacity_medium:"\u0645\u062A\u0648\u0633\u0637\u0629",opacity_solid:"\u0642\u0648\u064A\u0629",settings_dominant_hand:"\u064A\u062F \u0627\u0644\u062A\u062D\u0643\u0645",hand_right:"\u064A\u0645\u064A\u0646",hand_left:"\u0634\u0645\u0627\u0644",settings_sound_fx:"\u0627\u0644\u0645\u0624\u062B\u0631\u0627\u062A \u0627\u0644\u0635\u0648\u062A\u064A\u0629",settings_sound_footsteps:"\u0635\u0648\u062A \u0627\u0644\u0623\u0642\u062F\u0627\u0645",settings_sound_ambient:"\u0623\u0635\u0648\u0627\u062A \u0627\u0644\u0628\u064A\u0626\u0629",settings_vibration:"\u0627\u0644\u0627\u0647\u062A\u0632\u0627\u0632",vibration_on:"\u0645\u0641\u062A\u0648\u062D",vibration_off:"\u0645\u0642\u0641\u0648\u0644",toggle_on:"\u0645\u0641\u0639\u0651\u0644",toggle_off:"\u0645\u0639\u0637\u0651\u0644",settings_reset:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0636\u0628\u0637",hud_health:"\u0627\u0644\u0635\u062D\u0629",hud_ammo:"\u0627\u0644\u0630\u062E\u064A\u0631\u0629",hud_reload:"\u062A\u0644\u0642\u064A\u0645",hud_fire:"\u0625\u0637\u0644\u0627\u0642 \u0646\u0627\u0631",hud_aim:"\u062A\u0635\u0648\u064A\u0628",hud_scope:"\u0645\u0646\u0638\u0627\u0631",hud_crouch:"\u0627\u0646\u062D\u0646\u0627\u0621",hud_prone:"\u0627\u0646\u0628\u0637\u0627\u062D",hud_jump:"\u0642\u0641\u0632",hud_sprint:"\u062C\u0631\u064A",hud_kills:"\u0627\u0644\u0642\u062A\u0644\u0649",hud_players_left:"\u0627\u0644\u0645\u062A\u0628\u0642\u0648\u0646",hud_minimap:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629",hud_bag:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",hud_pickup:"\u0627\u0644\u062A\u0642\u0637",hud_use:"\u0627\u0633\u062A\u062E\u062F\u0645",hud_drop:"\u0627\u0631\u0645\u0650",hud_swap:"\u0628\u062F\u0651\u0644",hud_weapon_slot:"\u0633\u0644\u0627\u062D {n}",hud_out_of_zone:"\u062E\u0627\u0631\u062C \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",hud_return_to_zone:"\u0627\u0631\u062C\u0639 \u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",hud_vehicle_enter:"\u0627\u0631\u0643\u0628",hud_vehicle_exit:"\u0627\u0646\u0632\u0644",hud_no_ammo:"\u0627\u0644\u0630\u062E\u064A\u0631\u0629 \u062E\u0644\u0635\u062A",hud_low_health:"\u0635\u062D\u062A\u0643 \u0645\u0646\u062E\u0641\u0636\u0629",pause_title:"\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",pause_resume:"\u0627\u0633\u062A\u0626\u0646\u0627\u0641",pause_restart:"\u0627\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644",pause_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",pause_quit:"\u0645\u063A\u0627\u062F\u0631\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",class_assault_rifle:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0622\u0644\u064A\u0629",class_sniper:"\u0642\u0646\u0627\u0635\u0629",class_smg:"\u0631\u0634\u0627\u0634 \u0635\u063A\u064A\u0631",class_shotgun:"\u0634\u0648\u0632\u0646",class_pistol:"\u0645\u0633\u062F\u0633",class_dmr:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0642\u0646\u0635 \u062E\u0641\u064A\u0641\u0629",class_lmg:"\u0631\u0634\u0627\u0634 \u0645\u062A\u0648\u0633\u0637",attach_red_dot:"\u0646\u0642\u0637\u0629 \u062D\u0645\u0631\u0627\u0621",attach_scope_2x:"\u0645\u0646\u0638\u0627\u0631 \u0662\xD7",attach_scope_4x:"\u0645\u0646\u0638\u0627\u0631 \u0664\xD7",attach_scope_8x:"\u0645\u0646\u0638\u0627\u0631 \u0668\xD7",attach_suppressor:"\u0643\u0627\u062A\u0645 \u0635\u0648\u062A",attach_compensator:"\u0645\u062E\u0641\u0641 \u0627\u0631\u062A\u062F\u0627\u062F",attach_flash_hider:"\u0645\u062E\u0641\u064A \u0644\u0647\u0628",attach_ext_mag:"\u0645\u062E\u0632\u0646 \u0645\u0648\u0633\u0651\u0639",attach_quick_mag:"\u0645\u062E\u0632\u0646 \u0633\u0631\u064A\u0639",attach_grip_vertical:"\u0645\u0642\u0628\u0636 \u0639\u0645\u0648\u062F\u064A",attach_grip_angled:"\u0645\u0642\u0628\u0636 \u0645\u0627\u0626\u0644",attach_stock:"\u0645\u0633\u0646\u062F \u0643\u062A\u0641",attach_laser:"\u0644\u064A\u0632\u0631 \u062C\u0627\u0646\u0628\u064A",ammo_556:"\u062E\u0631\u0637\u0648\u0634 \u0665.\u0665\u0666",ammo_762:"\u062E\u0631\u0637\u0648\u0634 \u0667.\u0666\u0662",ammo_9mm:"\u062E\u0631\u0637\u0648\u0634 \u0669 \u0645\u0644\u0645",ammo_45acp:"\u062E\u0631\u0637\u0648\u0634 \u0664\u0665",ammo_12g:"\u062E\u0631\u0637\u0648\u0634 \u0661\u0662",heal_bandage:"\u0636\u0645\u0627\u062F\u0629",heal_first_aid:"\u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648\u0644\u064A\u0629",heal_med_kit:"\u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641",heal_energy_drink:"\u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629",heal_painkillers:"\u0645\u0633\u0643\u0646\u0627\u062A",heal_adrenaline:"\u0625\u0628\u0631\u0629 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646",gear_helmet_1:"\u062E\u0648\u0630\u0629 \u0661",gear_helmet_2:"\u062E\u0648\u0630\u0629 \u0662",gear_helmet_3:"\u062E\u0648\u0630\u0629 \u0663",gear_vest_1:"\u062F\u0631\u0639 \u0661",gear_vest_2:"\u062F\u0631\u0639 \u0662",gear_vest_3:"\u062F\u0631\u0639 \u0663",gear_bag_1:"\u062D\u0642\u064A\u0628\u0629 \u0661",gear_bag_2:"\u062D\u0642\u064A\u0628\u0629 \u0662",gear_bag_3:"\u062D\u0642\u064A\u0628\u0629 \u0663",gear_ghillie:"\u0628\u062F\u0644\u0629 \u062A\u0645\u0648\u064A\u0647",throw_grenade:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",throw_smoke:"\u0642\u0646\u0628\u0644\u0629 \u062F\u062E\u0627\u0646",throw_flash:"\u0642\u0646\u0628\u0644\u0629 \u0645\u064F\u0639\u0645\u064A\u0629",throw_molotov:"\u0645\u0648\u0644\u0648\u062A\u0648\u0641",bag_title:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",bag_capacity:"\u0627\u0644\u0633\u0639\u0629",bag_empty:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629 \u0641\u0627\u0636\u064A\u0629",bag_full:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629 \u0645\u0645\u062A\u0644\u0626\u0629",bag_equip:"\u062A\u062C\u0647\u064A\u0632",bag_item_count:"\xD7{n}",result_victory:"\u0641\u0632\u062A",result_defeat:"\u062E\u0633\u0631\u062A",result_rank:"\u062A\u0631\u062A\u064A\u0628\u0643",result_kills:"\u0627\u0644\u0642\u062A\u0644\u0649",result_damage:"\u0627\u0644\u0636\u0631\u0631",result_accuracy:"\u062F\u0642\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",result_headshots:"\u0637\u0644\u0642\u0627\u062A \u0627\u0644\u0631\u0623\u0633",result_survival_time:"\u0645\u062F\u0629 \u0627\u0644\u0628\u0642\u0627\u0621",result_best:"\u0623\u0641\u0636\u0644 \u0646\u062A\u064A\u062C\u0629",result_play_again:"\u0627\u0644\u0639\u0628 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",result_main_menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",result_share:"\u0634\u0627\u0631\u0643 \u0627\u0644\u0646\u062A\u064A\u062C\u0629",dlg_confirm:"\u062A\u0623\u0643\u064A\u062F",dlg_cancel:"\u0625\u0644\u063A\u0627\u0621",dlg_ok:"\u062D\u0633\u0646\u064B\u0627",dlg_yes:"\u0646\u0639\u0645",dlg_no:"\u0644\u0627",dlg_quit_title:"\u0627\u0644\u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629\u061F",dlg_quit_body:"\u0627\u0644\u0645\u0639\u0631\u0643\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0633\u062A\u0646\u062A\u0647\u064A",dlg_leave_title:"\u0645\u063A\u0627\u062F\u0631\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629\u061F",dlg_leave_body:"\u062A\u0642\u062F\u0645\u0643 \u0641\u064A \u0627\u0644\u062C\u0648\u0644\u0629 \u0647\u064A\u0636\u064A\u0639",dlg_reset_title:"\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A\u061F",dlg_reset_body:"\u0643\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0633\u062A\u0631\u062C\u0639 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A",err_storage:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u063A\u064A\u0631 \u0643\u0627\u0641\u064A\u0629",err_save_failed:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",err_load_failed:"\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062A\u062D\u0645\u064A\u0644",err_try_again:"\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",loading:"\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...",loading_map:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629...",countdown_ready:"\u0627\u0633\u062A\u0639\u062F...",match_start:"\u0627\u0646\u0637\u0644\u0642!",update_button:"\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0644\u0639\u0628\u0629",update_check:"\u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u062A\u062D\u062F\u064A\u062B",update_available:"\u064A\u0648\u062C\u062F \u062A\u062D\u062F\u064A\u062B \u062C\u062F\u064A\u062F",update_none:"\u0623\u0646\u062A \u0639\u0644\u0649 \u0623\u062D\u062F\u062B \u0625\u0635\u062F\u0627\u0631",report_problem:"\u0627\u0644\u0625\u0628\u0644\u0627\u063A \u0639\u0646 \u0645\u0634\u0643\u0644\u0629",contact_whatsapp:"\u062A\u0648\u0627\u0635\u0644 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",contact_email:"\u062A\u0648\u0627\u0635\u0644 \u0628\u0627\u0644\u0625\u064A\u0645\u064A\u0644",share_game:"\u0634\u0627\u0631\u0643 \u0627\u0644\u0644\u0639\u0628\u0629",share_text:"\u062C\u0631\u0651\u0628 \u0644\u0639\u0628\u0629 \u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631!",version:"\u0627\u0644\u0625\u0635\u062F\u0627\u0631",ammo_300:"\u062E\u0631\u0637\u0648\u0634 \u0663\u0660\u0660 \u0645\u0627\u062C\u0646\u0645",screen_main_menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",screen_mode_select:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0646\u0645\u0637 \u0627\u0644\u0644\u0639\u0628",screen_map_select:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062E\u0631\u064A\u0637\u0629",screen_match_setup:"\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",screen_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",screen_weapons:"\u0627\u0644\u0623\u0633\u0644\u062D\u0629",screen_how_to_play:"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",screen_about:"\u0639\u0646 \u0627\u0644\u0644\u0639\u0628\u0629",screen_loading:"\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644",screen_pause:"\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",screen_results:"\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629",screen_bag:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",button_play:"\u0627\u0644\u0639\u0628",button_start:"\u0627\u0628\u062F\u0623",button_continue:"\u062A\u0627\u0628\u0639",button_retry:"\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",button_close:"\u0625\u063A\u0644\u0627\u0642",button_save:"\u062D\u0641\u0638",button_apply:"\u062A\u0637\u0628\u064A\u0642",button_next:"\u0627\u0644\u062A\u0627\u0644\u064A",button_previous:"\u0627\u0644\u0633\u0627\u0628\u0642",button_select:"\u0627\u062E\u062A\u064A\u0627\u0631",button_details:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",mode_classic:"\u0643\u0644\u0627\u0633\u064A\u0643",mode_arena:"\u0633\u0627\u062D\u0629",mode_control:"\u0633\u064A\u0637\u0631\u0629",mode_team_deathmatch:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",mode_training:"\u062A\u062F\u0631\u064A\u0628",mode_classic_desc:"\u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u064A\u0628\u0642\u0649 \u062D\u064A\u064B\u0651\u0627 \u064A\u0641\u0648\u0632. \u062A\u0646\u0632\u0644 \u0628\u0627\u0644\u0645\u0638\u0644\u0629\u060C \u0648\u062A\u062C\u0645\u0639 \u0627\u0644\u0639\u062A\u0627\u062F\u060C \u0648\u0627\u0644\u062F\u0627\u0626\u0631\u0629 \u062A\u0636\u064A\u0642 \u062D\u062A\u0649 \u064A\u0628\u0642\u0649 \u0644\u0627\u0639\u0628 \u0648\u0627\u062D\u062F.",mode_arena_desc:"\u062E\u0631\u064A\u0637\u0629 \u0635\u063A\u064A\u0631\u0629 \u0645\u063A\u0644\u0642\u0629 \u0648\u0645\u0628\u0627\u0631\u0627\u0629 \u0633\u0631\u064A\u0639\u0629. \u0643\u0644 \u0645\u0631\u0629 \u062A\u0645\u0648\u062A \u0641\u064A\u0647\u0627 \u062A\u0639\u0648\u062F \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0631\u0643\u0629.",mode_control_desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u064A\u062A\u0646\u0627\u0641\u0633\u0627\u0646 \u0639\u0644\u0649 \u0646\u0642\u0627\u0637 \u0645\u062D\u062F\u062F\u0629. \u0643\u0644 \u0646\u0642\u0637\u0629 \u062A\u062D\u062A \u0633\u064A\u0637\u0631\u062A\u0643 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0627\u0637\u064B\u0627.",mode_team_deathmatch_desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u0648\u0648\u0642\u062A \u0645\u062D\u062F\u062F. \u0643\u0644 \u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0637\u0629.",mode_training_desc:"\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0639\u0644\u0645 \u062F\u0648\u0646 \u062E\u0633\u0627\u0631\u0629. \u062A\u062E\u062A\u0627\u0631 \u0639\u062F\u062F \u0627\u0644\u062E\u0635\u0648\u0645 \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0645.",map_classic_falcon:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631",map_classic_falcon_b:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_control_fort:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A",map_control_fort_b:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_arena_yard:"\u0627\u0644\u062D\u0648\u0634",map_arena_yard_b:"\u0627\u0644\u062D\u0648\u0634 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_tdm_ridge:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629",map_tdm_ridge_b:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_training_ground:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628",map_training_ground_b:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_domination_oasis:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637",map_domination_oasis_b:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_size_label:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629",map_size_value:"{w} \xD7 {d} \u0645\u062A\u0631",win_title:"\u0641\u0632\u062A!",win_message:"\u0623\u062F\u0627\u0621 \u0631\u0627\u0626\u0639. \u0641\u0631\u064A\u0642\u0643 \u0647\u0648 \u0627\u0644\u0641\u0627\u0626\u0632.",win_solo_message:"\u0643\u0646\u062A \u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u0641\u064A \u0627\u0644\u0645\u064A\u062F\u0627\u0646.",loss_title:"\u062E\u0633\u0631\u062A",loss_message:"\u0644\u0627 \u0628\u0623\u0633. \u062C\u0631\u0651\u0628 \u062E\u0637\u0629 \u0645\u062E\u062A\u0644\u0641\u0629 \u0641\u064A \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629.",loss_eliminated:"\u062A\u0645\u062A \u062A\u0635\u0641\u064A\u062A\u0643",draw_title:"\u062A\u0639\u0627\u062F\u0644",draw_message:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A \u0648\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0645\u062A\u0633\u0627\u0648\u064A\u0629.",team_score:"\u0646\u0642\u0627\u0637 \u0627\u0644\u0641\u0631\u064A\u0642",your_team:"\u0641\u0631\u064A\u0642\u0643",enemy_team:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062E\u0635\u0645",time_up:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A",bot_level_1:"\u0645\u0628\u062A\u062F\u0626",bot_level_2:"\u0633\u0647\u0644",bot_level_3:"\u0645\u062A\u0648\u0633\u0637",bot_level_4:"\u0635\u0639\u0628",bot_level_5:"\u062E\u0628\u064A\u0631",bot_level_1_desc:"\u064A\u062A\u062D\u0631\u0643 \u0628\u0628\u0637\u0621 \u0648\u064A\u062E\u0637\u0626 \u0627\u0644\u062A\u0635\u0648\u064A\u0628 \u0643\u062B\u064A\u0631\u064B\u0627. \u0645\u0646\u0627\u0633\u0628 \u0644\u0623\u0648\u0644 \u0645\u0631\u0629.",bot_level_2_desc:"\u064A\u0635\u0648\u0651\u0628 \u0628\u0634\u0643\u0644 \u0645\u0642\u0628\u0648\u0644 \u0648\u064A\u062A\u062D\u0631\u0643 \u062F\u0648\u0646 \u062A\u0646\u0633\u064A\u0642.",bot_level_3_desc:"\u064A\u062D\u062A\u0645\u064A \u0648\u064A\u0635\u0648\u0651\u0628 \u0628\u062F\u0642\u0629 \u0645\u0639\u0642\u0648\u0644\u0629. \u0645\u0628\u0627\u0631\u0627\u0629 \u0645\u062A\u0648\u0627\u0632\u0646\u0629.",bot_level_4_desc:"\u0633\u0631\u064A\u0639 \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0648\u064A\u0644\u062A\u0641 \u062D\u0648\u0644\u0643. \u064A\u062D\u062A\u0627\u062C \u062A\u0631\u0643\u064A\u0632\u064B\u0627.",bot_level_5_desc:"\u062F\u0642\u064A\u0642 \u0648\u0633\u0631\u064A\u0639 \u0648\u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u063A\u0637\u0627\u0621 \u0628\u0630\u0643\u0627\u0621. \u0627\u0644\u062A\u062D\u062F\u064A \u0627\u0644\u0623\u0642\u0648\u0649.",loading_generic:"\u062C\u0627\u0631\u064A \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u064A\u062F\u0627\u0646...",loading_map_named:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u062E\u0631\u064A\u0637\u0629 {name}...",loading_models:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062C\u0633\u0645\u0627\u062A...",loading_textures:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0627\u0645\u0627\u062A...",loading_bots:"\u062C\u0627\u0631\u064A \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u062E\u0635\u0648\u0645...",loading_almost_done:"\u0627\u0642\u062A\u0631\u0628\u0646\u0627 \u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629...",loading_wait:"\u0644\u062D\u0638\u0627\u062A \u0648\u064A\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628",error_generic:"\u062D\u062F\u062B \u062E\u0637\u0623 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_load_map:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_load_settings:"\u062A\u0639\u0630\u0651\u0631 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A. \u0633\u0646\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629.",error_save_settings:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",error_storage_full:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0645\u062A\u0644\u0626\u0629. \u0627\u062D\u0630\u0641 \u0628\u0639\u0636 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062B\u0645 \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_low_memory:"\u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u062C\u0647\u0627\u0632 \u0644\u0627 \u062A\u0643\u0641\u064A. \u0627\u062E\u0641\u0636 \u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645 \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",error_corrupt_data:"\u0628\u0639\u0636 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062A\u0627\u0644\u0641\u0629. \u0623\u0639\u062F \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0644\u0639\u0628\u0629.",error_update_failed:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u0627\u062A.",ui_layout_a:"\u062A\u062E\u0637\u064A\u0637 \u0623",ui_layout_b:"\u062A\u062E\u0637\u064A\u0637 \u0628",ui_side_title:"\u0627\u0644\u0641\u0631\u064A\u0642",ui_side_ally:"\u0645\u0639\u0627\u0643",ui_side_enemy:"\u0636\u062F\u0643",profile_title:"\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A",profile_name:"\u0627\u0644\u0627\u0633\u0645",profile_name_hint:"\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643",profile_avatar:"\u0627\u0644\u0635\u0648\u0631\u0629",settings_master_volume:"\u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0639\u0627\u0645",slot_empty:"\u0645\u0643\u0627\u0646 \u0641\u0627\u0636\u064A",mode_defend:"\u0627\u0644\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",mode_defend_desc:"\u0645\u0648\u062C\u0627\u062A \u0645\u062A\u062A\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0646\u0642\u0637\u0629 \u0648\u0627\u062D\u062F\u0629. \u0635\u0645\u062F \u0644\u0623\u0637\u0648\u0644 \u0648\u0642\u062A.",mode_solo_time:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",mode_solo_desc:"\u0644\u0648\u062D\u062F\u0643 \u0636\u062F \u0627\u0644\u0628\u0648\u062A\u0627\u062A\u060C \u0623\u0639\u0644\u0649 \u0639\u062F\u062F \u0642\u062A\u0644 \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0648\u0642\u062A \u064A\u062E\u0644\u0635.",mode_challenge_3:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",mode_challenge_desc:"\u0663 \u062F\u0642\u0627\u064A\u0642 \u0628\u0633. \u0627\u0642\u062A\u0644 \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u062A\u0642\u062F\u0631 \u0639\u0644\u064A\u0647."};var Iv=Sp||{},Pv=new Set;function ur(i,e){let t=Iv[i];if(t==null)return Pv.add(i),i;if(e)for(let n in e)t=t.split("{"+n+"}").join(String(e[n]));return t}var hr=new Map;function Mi(i,e){if(!i||typeof i!="string")throw new Error("register: name \u0645\u0637\u0644\u0648\u0628");return hr.has(i)&&console.warn("[shared] register: "+i+" \u0645\u0633\u062C\u0651\u0644\u0629 \u0642\u0628\u0644 \u0643\u062F\u0647\u060C \u0627\u0633\u062A\u0628\u062F\u0627\u0644"),hr.set(i,e||{}),hr.get(i)}function bp(i){let e=[...hr.keys()];for(let t of e){let n=hr.get(t);n&&typeof n.init=="function"&&n.init(i)}return e}function wp(i,e){for(let t of hr.values())t&&typeof t.update=="function"&&t.update(i,e)}var dh={scene:null,camera:null,renderer:null,sun:null,sky:null,P:null,W:null,keys:null,boxes:null,worldMeshes:null,bots:null,loot:null,ray:null,audio:null,strings:null},Ul=i=>String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]);function Tp(i){let e=i>>>0||1;return()=>(e=e*1103515245+12345&2147483647,e/2147483647)}var Lv=new Map;function zi(i,e){let t=Lv.get(i);if(t)for(let n of[...t])try{n(e)}catch(s){console.warn("[shared] listener error on "+i,s)}}var ki={SHOT:"shot",HIT:"hit",KILL:"kill",PLAYER_HIT:"player_hit",PLAYER_DEATH:"player_death",RELOAD_START:"reload_start",RELOAD_END:"reload_end",WEAPON_SWITCH:"weapon_switch",LOOT_TAKE:"loot_take",MAP_LOADED:"map_loaded",MATCH_START:"match_start",MATCH_END:"match_end"};var dr=null,fh=null,Fl=null,Eo=null,Ol=0;function Nv(){dr=document.getElementById("tip"),fh=document.getElementById("hp"),Fl=document.getElementById("ammo"),Eo=document.getElementById("wname")}function gs(i,e=1400){dr&&(dr.textContent=i,dr.style.opacity=1,Ol=performance.now()+e)}function Ep(i,e){if(!fh||!Fl||!i||!e)return;let t=e.def;if(fh.textContent="\u202D"+Ul(Math.max(0,Math.round(i.hp)))+"\u202C \u2764",!t){Fl.textContent="",Eo&&(Eo.textContent="");return}let n=t.ammo&&e.reserve[t.ammo]||0;Fl.textContent="\u202D"+Ul(e.mag)+" / "+Ul(n)+"\u202C",Eo&&(Eo.textContent=t.ar+(t.ammo?" \xB7 "+Bi[t.ammo].ar:""))}Mi("hud",{init:Nv,update(i,e){Ol&&e>Ol&&dr&&(dr.style.opacity=0,Ol=0)}});var _h={};Mm(_h,{close:()=>_r,default:()=>kv,getZoom:()=>Ip,init:()=>kl,isOpen:()=>Ro,open:()=>gr,setMask:()=>Pp,setOptic:()=>Ao,setZoom:()=>zl,toggle:()=>gh,update:()=>Hl,zeroing:()=>xr});var Dv="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669",Bl=i=>String(i).replace(/[0-9]/g,e=>Dv[+e]),Uv=i=>Math.abs(i-Math.round(i))<1e-6?Bl(Math.round(i)):Bl(Math.floor(i))+"."+Bl(Math.round(i%1*10)),Fv=i=>i*Math.PI/180,pr=(i,e,t)=>i<e?e:i>t?t:i,Ov={"5.56":880,"7.62":800,"9mm":380,45:260,"12g":400,300:900},ph=9.81,fr={red_dot:{ar:"\u0631\u064A\u062F \u062F\u0648\u062A",ret:"reticle_red_dot.png",zmin:1,zmax:1,z:1,dot:1},holo:{ar:"\u0647\u0648\u0644\u0648",ret:"reticle_holo.png",zmin:1,zmax:1,z:1,dot:1},"2x":{ar:"\u0662\xD7",ret:"reticle_2x.png",zmin:1.5,zmax:2,z:2},"3x":{ar:"\u0663\xD7",ret:"reticle_3x.png",zmin:2.25,zmax:3,z:3},"4x":{ar:"\u0664\xD7",ret:"reticle_4x.png",zmin:3,zmax:4,z:4},"6x":{ar:"\u0666\xD7",ret:"reticle_6x.png",zmin:4.5,zmax:6,z:6},"8x":{ar:"\u0668\xD7",ret:"reticle_8x.png",zmin:6,zmax:8,z:8}},Bv=[100,200,300,400,500,600,700,800],ae={ready:!1,open:!1,id:null,optic:null,z:1,zShown:1,zero:100,baseFov:60,savedFov:null,mask:.94,camera:null,weapon:null,base:"assets/",el:null,R:{}},zv=`
#sq-scope{position:fixed;inset:0;z-index:60;display:none;pointer-events:none;
  -webkit-user-select:none;user-select:none;font-family:system-ui,'Segoe UI',Tahoma,sans-serif}
#sq-scope.on{display:block}
#sq-scope .hole{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:var(--d,72vmin);height:var(--d,72vmin);border-radius:50%;overflow:hidden;
  box-shadow:0 0 0 200vmax rgba(0,0,0,var(--mask,.94)),inset 0 0 34px 14px rgba(0,0,0,.5);
  border:2px solid rgba(0,0,0,.92)}
#sq-scope .glass{position:absolute;inset:0;border-radius:50%;z-index:0;
  background:radial-gradient(circle at 50% 42%,rgba(150,200,180,.05),rgba(0,0,0,.16) 78%,rgba(0,0,0,.42) 100%)}
#sq-scope .ret{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;
  opacity:.96;z-index:1}
#sq-scope .rim{position:absolute;inset:0;border-radius:50%;pointer-events:none;z-index:2;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.10)}
#sq-scope .zoom{position:absolute;right:13%;top:50%;transform:translateY(-50%);
  height:44%;width:34px;pointer-events:auto;touch-action:none;z-index:4;
  border-radius:17px;background:rgba(0,0,0,.30);border:1px solid rgba(255,255,255,.10)}
#sq-scope .zoom.off{display:none}
#sq-scope .zoom .trk{position:absolute;left:50%;top:10px;bottom:10px;width:4px;margin-left:-2px;
  border-radius:2px;background:rgba(255,255,255,.40)}
#sq-scope .zoom .knb{position:absolute;left:50%;width:24px;height:24px;margin:-12px 0 0 -12px;
  border-radius:50%;background:#f2f2f2;border:1px solid rgba(0,0,0,.35);
  box-shadow:0 2px 6px rgba(0,0,0,.65)}
#sq-scope .zlbl{position:absolute;right:13%;top:calc(50% + 22% + 9px);width:34px;
  text-align:center;color:#f2f2f2;font-size:15px;font-weight:600;
  text-shadow:0 1px 3px #000;opacity:.95;z-index:4}
#sq-scope .zero{position:absolute;left:50%;bottom:4%;transform:translateX(-50%);z-index:4;
  display:flex;align-items:center;gap:10px;pointer-events:auto;
  background:rgba(0,0,0,.42);border:1px solid rgba(255,255,255,.16);
  border-radius:16px;padding:4px 8px}
#sq-scope .zero .b{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;
  justify-content:center;color:#eaeaea;font-size:19px;line-height:1;background:rgba(255,255,255,.09)}
#sq-scope .zero .b:active{background:rgba(255,255,255,.22)}
#sq-scope .zero .v{color:#f0f0f0;font-size:14px;min-width:74px;text-align:center;
  text-shadow:0 1px 3px #000}
#sq-scope .zero .v b{color:#ffd86b;font-weight:600}
`;function Rp(){if(ae.ready||typeof document>"u")return;let i=document.createElement("style");i.textContent=zv,(document.head||document.documentElement).appendChild(i);let e=document.createElement("div");e.id="sq-scope",e.innerHTML='<div class="hole"><div class="glass"></div><img class="ret" alt=""><div class="rim"></div><div class="zoom"><div class="trk"></div><div class="knb"></div></div><div class="zlbl"></div><div class="zero"><div class="b" data-d="-1">\u2212</div><div class="v"></div><div class="b" data-d="1">+</div></div></div>',(document.body||document.documentElement).appendChild(e);let t=a=>e.querySelector(a);ae.R={hole:t(".hole"),ret:t(".ret"),zoom:t(".zoom"),trk:t(".trk"),knb:t(".knb"),zlbl:t(".zlbl"),zero:t(".zero"),zval:t(".zero .v")},ae.el=e,ae.ready=!0;let n=ae.R.zoom,s=a=>{let l=n.getBoundingClientRect(),c=pr(1-(a.clientY-l.top)/(l.height||1),0,1),u=ae.optic||fr["4x"];zl(u.zmin+(u.zmax-u.zmin)*c)},r=!1;n.addEventListener("pointerdown",a=>{r=!0;try{n.setPointerCapture(a.pointerId)}catch{}s(a),a.preventDefault(),a.stopPropagation()}),n.addEventListener("pointermove",a=>{r&&(s(a),a.preventDefault(),a.stopPropagation())});let o=a=>{r=!1;try{n.releasePointerCapture(a.pointerId)}catch{}};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),ae.R.zero.addEventListener("pointerdown",a=>{let l=a.target.closest&&a.target.closest("[data-d]");l&&(xr.set(ae.zero+ +l.dataset.d*100),a.preventDefault(),a.stopPropagation())}),mr()}function mr(){if(!ae.ready)return;let i=ae.optic||fr["4x"];ae.R.ret.src=ae.base+"reticles/"+i.ret;let e=i.zmax>i.zmin;ae.R.zoom.classList.toggle("off",!e),ae.R.zlbl.textContent=Uv(ae.zShown)+"\xD7",ae.R.zlbl.style.display=e?"":"none";let t=e?(ae.zShown-i.zmin)/(i.zmax-i.zmin):1,n=ae.R.zoom.clientHeight||0,s=Math.max(0,n-20);ae.R.knb.style.top=10+(1-pr(t,0,1))*s+"px",ae.R.zval.innerHTML="\u062A\u0635\u0641\u064A\u0631 <b>"+Bl(ae.zero)+" \u0645</b>"}function mh(i){let e=Math.tan(Fv(ae.baseFov)/2);return 2*Math.atan(e/Math.max(.2,i))*180/Math.PI}function Cp(){if(!ae.camera)return;let i=mh(ae.zShown);Math.abs(ae.camera.fov-i)>.001&&(ae.camera.fov=i,ae.camera.updateProjectionMatrix&&ae.camera.updateProjectionMatrix())}function zl(i){let e=ae.optic||fr["4x"],t=pr(+i||e.z,e.zmin,e.zmax);return ae.z=t,ae.open||(ae.zShown=t),mr(),t}function Ip(){return ae.z}function Ao(i){let e=fr[i]||fr["4x"];return ae.id=fr[i]?i:"4x",ae.optic=e,ae.z=e.z,ae.zShown=e.z,mr(),ae.id}function gr(i){return Rp(),i?Ao(i):ae.optic||Ao("4x"),!ae.open&&ae.camera&&(ae.savedFov=ae.camera.fov),ae.open=!0,ae.zShown=ae.z,ae.el&&ae.el.classList.add("on"),mr(),Cp(),ae.id}function _r(){ae.open=!1,ae.el&&ae.el.classList.remove("on"),ae.camera&&ae.savedFov!=null&&(ae.camera.fov=ae.savedFov,ae.camera.updateProjectionMatrix&&ae.camera.updateProjectionMatrix())}function gh(i){return ae.open?_r():gr(i),ae.open}function Pp(i){return ae.mask=pr(+i>=0?+i:.94,0,1),ae.el&&ae.el.style.setProperty("--mask",ae.mask),ae.mask}function Ro(){return ae.open}var xr={get range(){return ae.zero},get steps(){return Bv.slice()},get velocity(){let i=ae.weapon||{};return+i.muzzleVelocity||Ov[i.ammo]||850},get angle(){let i=this.velocity,e=ae.zero;return Math.atan(ph*e/(2*i*i))},dropAt(i){let e=this.velocity,t=i/e;return .5*ph*t*t},hitOffset(i){let e=this.velocity,t=ae.zero,n=Math.atan(ph*t/(2*e*e));return i*Math.tan(n)-this.dropAt(i)},dir(i){if(!i)return i;let e=this.angle,t=Math.hypot(i.x,i.y,i.z)||1,n=Math.cos(e),s=Math.sin(e),r=i.x/t*n,o=i.y/t*n+s,a=i.z/t*n,l=Math.hypot(r,o,a)||1;return{x:r/l,y:o/l,z:a/l}},set(i){return ae.zero=pr(Math.round((+i||100)/100)*100,100,800),mr(),ae.zero},up(){return this.set(ae.zero+100)},down(){return this.set(ae.zero-100)}},Ap=null;function kl(i){return i=i||{},ae.camera=i.camera||null,ae.weapon=i.weapon||null,i.opticBase&&(ae.base=String(i.opticBase).replace(/\/*$/,"/")),+i.baseFov>0&&(ae.baseFov=+i.baseFov),i.mask!=null&&(ae.mask=pr(+i.mask,0,1)),Rp(),ae.el&&ae.el.style.setProperty("--mask",ae.mask),ae.optic||Ao("4x"),Ap={setZoom:zl,getZoom:Ip,setOptic:Ao,open:gr,close:_r,toggle:gh,isOpen:Ro,setMask:Pp,overlay:ae.el,zeroing:xr,state:()=>({open:ae.open,optic:ae.id,zoom:ae.z,zero:ae.zero,fov:ae.open?mh(ae.zShown):null}),fov:()=>ae.open?mh(ae.zShown):null},Ap}function Hl(i){if(!ae.open)return;let e=1-Math.exp(-14*(i||.016));Math.abs(ae.zShown-ae.z)>1e-4&&(ae.zShown+=(ae.z-ae.zShown)*e,mr()),Cp()}var kv={init:kl,update:Hl,setZoom:zl,open:gr,close:_r,toggle:gh,zeroing:xr};var Hv="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function Tt(i){return String(i).replace(/[0-9]/g,e=>Hv[+e])}function ot(i,e){let t=Number(i);return Number.isFinite(t)?t:e}function In(i,e,t){return i<e?e:i>t?t:i}function Lp(i){return(i<10?"0":"")+i}function Gv(i){let e=Math.max(0,Math.ceil(i/1e3));return Lp(Math.floor(e/60))+":"+Lp(e%60)}function xh(i){return Tt(Gv(i))}function Vv(i){return Tt(Math.round(In(i,0,1)*100))}function Gl(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function yh(i){let e=i>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var Dp="maydan_modes_v1";function Wv(){try{if(typeof localStorage>"u")return{};let i=localStorage.getItem(Dp),e=i?JSON.parse(i):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function Np(i){try{typeof localStorage<"u"&&localStorage.setItem(Dp,JSON.stringify(i))}catch{}}var yr={small:{id:"small",min:2,max:4,def:4,name:"\u0662\u2013\u0664 \u0644\u0627\u0639\u0628\u064A\u0646",map:.75},medium:{id:"medium",min:5,max:7,def:6,name:"\u0665\u2013\u0667 \u0644\u0627\u0639\u0628\u064A\u0646",map:1},large:{id:"large",min:8,max:10,def:10,name:"\u0668\u2013\u0661\u0660 \u0644\u0627\u0639\u0628\u064A\u0646",map:1.25}},Xv=[3,5,10,15],Co=40,qv=["\u0641\u0631\u064A\u0642 \u0623","\u0641\u0631\u064A\u0642 \u0628","\u0641\u0631\u064A\u0642 \u062C","\u0641\u0631\u064A\u0642 \u062F"],Sh=["\u0623","\u0628","\u062C","\u062F"],Vl=["\u0641\u0647\u062F","\u0635\u0642\u0631","\u0646\u0645\u0631","\u0630\u0626\u0628","\u0623\u0633\u062F","\u0633\u064A\u0641","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631","\u0631\u0645\u0632\u064A","\u062C\u0628\u0644","\u0634\u0627\u0647\u064A\u0646","\u0628\u0627\u0632","\u0636\u0631\u063A\u0627\u0645","\u062D\u0631","\u0633\u0646\u0627\u0646","\u0642\u0646\u0627\u0635","\u0638\u0627\u0641\u0631","\u0645\u0647\u0646\u062F","\u0631\u0627\u0634\u062F","\u0639\u062F\u0646\u0627\u0646"],Lt={classic:{id:"classic",key:"mode_classic",name:"\u0643\u0644\u0627\u0633\u064A\u0643",short:"\u0628\u0642\u0627\u0621",desc:"\u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u0623\u0648 \u0641\u0631\u064A\u0642 \u064A\u0641\u0636\u0644 \u062D\u064A \u064A\u0643\u0633\u0628. \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u0636\u064A\u0642 \u0648\u0627\u0644\u0644\u064A \u0628\u0631\u0651\u0627\u0647\u0627 \u0628\u064A\u0627\u062E\u062F \u0636\u0631\u0631.",descKey:"mode_classic_desc",teamBased:!0,teams:1,teamsAllowed:[1,2,3,4],times:[10,15],time:15,respawn:"none",tickets:0,zone:!0,zoneDps:1,scoreLimit:0,win:"survive",record:!1},arena:{id:"arena",key:"mode_arena",name:"\u0633\u0627\u062D\u0629",short:"\u0633\u0631\u064A\u0639",desc:"\u062E\u0631\u064A\u0637\u0629 \u0635\u063A\u064A\u0631\u0629 \u0645\u063A\u0644\u0642\u0629 \u0648\u0645\u0628\u0627\u0631\u0627\u0629 \u0633\u0631\u064A\u0639\u0629. \u0643\u0644 \u0645\u0631\u0629 \u062A\u0645\u0648\u062A \u0641\u064A\u0647\u0627 \u062A\u0639\u0648\u062F \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0631\u0643\u0629.",descKey:"mode_arena_desc",teamBased:!0,teams:1,teamsAllowed:[1,2,3,4],times:[3,5],time:5,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:25,win:"score",record:!1},control:{id:"control",key:"mode_control",name:"\u0633\u064A\u0637\u0631\u0629",short:"\u0646\u0642\u0637",desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u064A\u062A\u0646\u0627\u0641\u0633\u0627\u0646 \u0639\u0644\u0649 \u0646\u0642\u0627\u0637 \u0645\u062D\u062F\u062F\u0629. \u0643\u0644 \u0646\u0642\u0637\u0629 \u062A\u062D\u062A \u0633\u064A\u0637\u0631\u062A\u0643 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0627\u0637\u064B\u0627.",descKey:"mode_control_desc",teamBased:!0,teams:2,teamsAllowed:[2,3,4],times:[5,10,15],time:10,respawn:"tickets",tickets:Co,zone:!1,zoneDps:0,scoreLimit:200,pointRate:.5,captureSeconds:5,win:"score",record:!1},tdm:{id:"tdm",key:"mode_team_deathmatch",name:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",short:"\u0641\u0631\u0642",desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u0648\u0648\u0642\u062A \u0645\u062D\u062F\u062F. \u0643\u0644 \u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0637\u0629.",descKey:"mode_team_deathmatch_desc",teamBased:!0,teams:2,teamsAllowed:[2,3,4],times:[3,5,10,15],time:5,respawn:"tickets",tickets:Co,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!1},training:{id:"training",key:"mode_training",name:"\u062A\u062F\u0631\u064A\u0628",short:"\u062A\u0645\u0631\u064A\u0646",desc:"\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0639\u0644\u0645 \u062F\u0648\u0646 \u062E\u0633\u0627\u0631\u0629. \u062A\u062E\u062A\u0627\u0631 \u0639\u062F\u062F \u0627\u0644\u062E\u0635\u0648\u0645 \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0645.",descKey:"mode_training_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[],time:0,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"never",record:!1},defend:{id:"defend",key:"mode_defend",name:"\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",short:"\u062F\u0641\u0627\u0639",desc:"\u062A\u062D\u0645\u064A \u0646\u0642\u0637\u0629 \u0645\u0646 \u0645\u0648\u062C\u0627\u062A \u0623\u0639\u062F\u0627\u0621. \u0627\u0644\u0645\u0648\u062C\u0627\u062A \u0628\u062A\u0632\u064A\u062F \u0648\u062A\u0635\u0639\u0628\u060C \u0648\u0644\u0648 \u0627\u0644\u0646\u0642\u0637\u0629 \u0648\u0642\u0639\u062A \u062E\u0633\u0631\u062A.",descKey:"mode_defend_desc",teamBased:!0,coop:!0,teams:1,teamsAllowed:[1],times:[5,10,15],time:10,respawn:"tickets",tickets:Co,zone:!1,zoneDps:0,scoreLimit:0,win:"waves",record:!1,waves:6,waveDps:4,pointRadius:18,pointHp:100},solo:{id:"solo",key:"mode_solo_time",name:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",short:"\u0665 \u062F\u0642\u0627\u064A\u0642",desc:"\u062E\u0645\u0633 \u062F\u0642\u0627\u064A\u0642 \u0644\u0648\u062D\u062F\u0643. \u0623\u0639\u0644\u0649 \u0639\u062F\u062F \u0642\u062A\u0644 \u064A\u0643\u0633\u0628\u060C \u0648\u0627\u0644\u0631\u0642\u0645 \u0628\u064A\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643.",descKey:"mode_solo_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[5],time:5,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!0},challenge:{id:"challenge",key:"mode_challenge_3",name:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",short:"\u062A\u062D\u062F\u064A",desc:"\u062A\u0644\u0627\u062A \u062F\u0642\u0627\u064A\u0642 \u0628\u0633. \u0627\u0642\u062A\u0644 \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u0645\u0645\u0643\u0646 \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0648\u0642\u062A \u064A\u062E\u0644\u0635.",descKey:"mode_challenge_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[3],time:3,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!0}},Yv=["classic","control","tdm","arena","defend","solo","challenge","training"],Kv={mode_classic:"\u0643\u0644\u0627\u0633\u064A\u0643",mode_arena:"\u0633\u0627\u062D\u0629",mode_control:"\u0633\u064A\u0637\u0631\u0629",mode_team_deathmatch:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",mode_training:"\u062A\u062F\u0631\u064A\u0628",mode_defend:"\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",mode_solo_time:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",mode_challenge_3:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",win_title:"\u0641\u0648\u0632",loss_title:"\u062E\u0633\u0627\u0631\u0629",draw_title:"\u062A\u0639\u0627\u062F\u0644",time_up:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A",hud_players_left:"\u0623\u062D\u064A\u0627\u0621",team_score:"\u0627\u0644\u0646\u0642\u0627\u0637"};function vh(i){let e={half:200,spawns:{},flags:[]};if(!i||typeof i!="object")return e;let t=i.bounds||{};if(Array.isArray(t.max)){let s=Math.abs(ot(t.max[0],200)),r=Math.abs(ot(t.max[1],200));e.half=Math.max(60,Math.max(s,r))}let n=i.spawns||{};for(let s of["team_a","team_b","team_c","team_d"])Array.isArray(n[s])&&n[s].length&&(e.spawns[s]=n[s].map(r=>({x:ot(r&&r.position&&r.position[0],0),z:ot(r&&r.position&&r.position[2],0),yaw:ot(r&&r.rotation_y,0)*Math.PI/180})));return Array.isArray(i.control_flags)&&(e.flags=i.control_flags.map((s,r)=>({id:s&&s.id||"flag_"+r,label:s&&s.label||Sh[r]||String(r+1),x:ot(s&&s.position&&s.position[0],0),z:ot(s&&s.position&&s.position[2],0),r:ot(s&&s.capture_radius_m,13)}))),e}function Zv(i){return i<=yr.small.max?"small":i<=yr.medium.max?"medium":"large"}function Mh(i){i=i&&typeof i=="object"?i:{};let e=Lt[i.mode]?i.mode:"classic",t=Lt[e],n=yr[i.preset]?i.preset:Zv(In(ot(i.playerCount,yr.medium.def),2,10)),s=yr[n],r=i.playerCount!==void 0?i.playerCount:i.players!==void 0?i.players:i.bots,o=In(Math.round(ot(r,s.def)),s.min,s.max),a=Math.round(ot(i.teams,t.teams));t.coop&&(a=1),t.teamsAllowed.indexOf(a)<0&&(a=t.teamsAllowed.indexOf(t.teams)>=0?t.teams:t.teamsAllowed[0]);let l=i.timeMinutes!==void 0?i.timeMinutes:i.minutes!==void 0?i.minutes:i.time,c;t.times.length===0?c=0:t.times.indexOf(Math.round(ot(l,t.time)))>=0?c=Math.round(ot(l,t.time)):c=t.time;let u=i.respawn==="none"||i.respawn==="infinite"||i.respawn==="tickets"?i.respawn:t.respawn,h=u==="tickets"?In(Math.round(ot(i.tickets,t.tickets||Co)),1,200):0,d=Math.max(0,Math.round(ot(i.scoreLimit,t.scoreLimit||0)));return{mode:e,map:String(i.map||""),playerCount:o,preset:n,teams:a,teamCount:t.coop?1:a===1?o:a,difficulty:In(Math.round(ot(i.difficulty,1)),0,4),timeMinutes:c,respawn:u,tickets:h,scoreLimit:d,host:i.host!==!1,friendlyFire:!!i.friendlyFire,zone:i.zone===void 0?!!t.zone:!!i.zone,zoneDps:Math.max(0,ot(i.zoneDps,t.zoneDps||1)),waves:In(Math.round(ot(i.waves,t.waves||6)),1,20),countdown:In(ot(i.countdown,3),0,10),humans:In(Math.round(ot(i.humans,1)),1,4),hud:i.hud!==!1,record:!!t.record}}function Jv(i){i=i&&typeof i=="object"?i:{};let e={},t={phase:"idle",cfg:null,mode:null,map:vh(i.mapJson||i.map||null),t:0,elapsed:0,timeLeft:0,countdown:0,teams:[],players:[],order:[],humanId:"player",points:[],zone:null,waves:null,defend:null,stats:{shots:0,hits:0},result:null,records:Wv(),seed:1},n=null,s="",r=0,o=0,a=0;function l(U,b){return typeof b!="function"?()=>{}:((e[U]||(e[U]=[])).push(b),()=>c(U,b))}function c(U,b){let O=e[U];if(!O)return;let y=O.indexOf(b);y>=0&&O.splice(y,1)}function u(U,b){let O=e[U];if(O)for(let y=0;y<O.length;y++)try{O[y](b)}catch{}if(typeof i.emit=="function")try{i.emit(U,b)}catch{}}function h(U){if(typeof i.t=="function")try{let O=i.t(U);if(O&&O!==U)return O}catch{}let b=i.strings&&typeof i.strings.t=="function"?i.strings.t:null;if(b)try{let O=b(U);if(O&&O!==U)return O}catch{}return Kv[U]||U}function d(){if(n||typeof document>"u")return n;let U=document.getElementById("hud")||document.body;if(!U)return null;let b=document.createElement("div");b.id="modehud",b.style.cssText="position:absolute;left:50%;top:8px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;direction:rtl;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none;z-index:5;font-family:sans-serif";let O=document.createElement("div");O.className="mh1",O.style.cssText="font-size:19px;font-weight:700;background:#00000099;padding:3px 12px;border-radius:12px;white-space:nowrap";let y=document.createElement("div");y.className="mh2",y.style.cssText="font-size:15px;background:#00000066;padding:2px 10px;border-radius:10px;gap:8px;align-items:center";let g=document.createElement("div");return g.className="mh3",g.style.cssText="font-size:13px;opacity:.92;background:#0000004d;padding:2px 9px;border-radius:9px;white-space:nowrap",b.appendChild(O),b.appendChild(y),b.appendChild(g),U.appendChild(b),n={el:b,a:O,b:y,c:g},n}function f(){n&&n.el&&n.el.parentNode&&n.el.parentNode.removeChild(n.el),n=null,s=""}function _(){if(t.phase==="idle"||!t.cfg)return{title:"",main:"",sub:"",mainParts:[],subParts:[]};let U=Lt[t.mode],b=h(U.key)||U.name,O=t.cfg.timeMinutes>0,y=[],g=[],P=b+(O?" \xB7 "+xh(t.timeLeft):"");if(t.phase==="countdown")P=b,y.push("\u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0628\u0639\u062F "+Tt(Math.max(1,Math.ceil(t.countdown/1e3))));else if(t.mode==="tdm"||t.mode==="control"||t.mode==="arena"||t.mode==="classic"&&t.cfg.teams>1){for(let H of t.teams)y.push((t.cfg.teams===1?"":Sh[H.id]+" ")+Tt(Math.floor(H.score)));t.cfg.respawn==="tickets"&&y.push("\u0625\u062D\u064A\u0627\u0621 "+t.teams.map(H=>Tt(Math.max(0,H.tickets))).join("/"))}if(t.mode==="classic")g.push("\u0623\u062D\u064A\u0627\u0621 "+Tt(t.players.filter(H=>H.alive).length)),t.zone&&(t.zone.shrinking?g.push("\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u0636\u064A\u0642"):t.zone.nextAt>t.t?g.push("\u0628\u062A\u0636\u064A\u0642 \u0628\u0639\u062F "+xh(t.zone.nextAt-t.t)):g.push("\u0627\u0644\u062F\u0627\u064A\u0631\u0629 "+Tt(Math.round(t.zone.r))+" \u0645"));else if(t.mode==="control"){let H=[];for(let V=0;V<t.teams.length;V++)H.push(0);for(let V of t.points)V.owner>=0&&H[V.owner]!==void 0&&H[V.owner]++;g.push("\u0627\u0644\u0646\u0642\u0637");for(let V=0;V<H.length;V++)g.push((t.cfg.teams===1?"":Sh[V]+" ")+Tt(H[V]));t.points.some(V=>V.contested)&&g.push("\u062A\u0646\u0627\u0641\u0633")}else if(t.mode==="defend"){let H=t.waves;g.push("\u0627\u0644\u0645\u0648\u062C\u0629 "+Tt(Math.min(H.done+1,H.total))+"/"+Tt(H.total)),g.push("\u0627\u0644\u0646\u0642\u0637\u0629 "+Vv(t.defend.hp/t.defend.max)+"\u066A")}else if(t.mode==="solo"||t.mode==="challenge"){let H=p(t.humanId),V=Pe(t.mode);g.push("\u0642\u062A\u0644\u0627\u062A\u0643 "+Tt(H?H.kills:0)),V.bestKills&&g.push("\u0627\u0644\u0623\u0641\u0636\u0644 "+Tt(V.bestKills))}else if(t.mode==="training"){let H=p(t.humanId),V=t.stats.shots?Math.round(t.stats.hits/t.stats.shots*100):0;g.push("\u0642\u062A\u0644\u0627\u062A "+Tt(H?H.kills:0)),g.push("\u062F\u0642\u0629 "+Tt(V)+"\u066A")}else if(t.mode==="arena"){let H=p(t.humanId);g.push("\u0642\u062A\u0644\u0627\u062A\u0643 "+Tt(H?H.kills:0)),t.cfg.scoreLimit&&g.push("\u0627\u0644\u0647\u062F\u0641 "+Tt(t.cfg.scoreLimit))}if(t.phase==="over"&&t.result){let H=t.result;if(P=H.draw?h("draw_title"):H.winnerName?h("win_title")+" \u2014 "+H.winnerName:h("loss_title"),y.length=0,g.length=0,H.reasonText&&y.push(H.reasonText),H.scoreboard&&H.scoreboard.length){let V=H.scoreboard.find(ne=>ne.human)||H.scoreboard[0];g.push(V.name+": "+Tt(V.kills)+" \u0642\u062A\u0644")}}return{title:P,main:y.join(" \xB7 "),sub:g.join(" \xB7 "),mainParts:y,subParts:g}}function v(U,b){if(U){U.textContent="",U.style.display=b.length?"flex":"none";for(let O=0;O<b.length;O++){let y=document.createElement("span");y.textContent=b[O],y.style.cssText="display:inline-block;white-space:nowrap",U.appendChild(y)}}}function m(U,b){let O=_(),y=O.title+"|"+O.main+"|"+O.sub;if(!(!b&&y===s)&&!(!b&&U<r)){if(r=U+100,s=y,t.cfg&&t.cfg.hud!==!1){let g=d();g&&(g.a.textContent=O.title,v(g.b,O.mainParts||[]),v(g.c,O.subParts||[]))}if(i.hud)try{typeof i.hud.setTimer=="function"&&i.hud.setTimer(O.title),typeof i.hud.setScore=="function"&&i.hud.setScore(O.main)}catch{}}}function p(U){if(U==="P"&&(U=t.humanId),typeof U=="string"&&U.indexOf("bot")===0){let b=parseInt(U.slice(3),10);if(Number.isFinite(b)){let O=t.players.filter(y=>!y.human&&!y.wave);if(O[b])return O[b]}}for(let b=0;b<t.players.length;b++)if(t.players[b].id===U)return t.players[b];return null}function S(U){let b=p(U);return b?b.team:-1}function R(U){return t.teams[U]||null}function w(U){t.players.length=0,t.teams.length=0,t.order.length=0;let b=U.teamCount;for(let y=0;y<b;y++)t.teams.push({id:y,name:U.teams===1&&!Lt[U.mode].coop?Vl[y%Vl.length]:qv[y],score:0,kills:0,deaths:0,tickets:U.respawn==="tickets"?U.tickets:0,alive:0,eliminated:!1,frac:0});let O=yh(t.seed);for(let y=0;y<U.playerCount;y++){let g=y<U.humans,P=b===1?0:y%b,V={id:g?y===0?t.humanId:"player"+y:"bot"+(y-U.humans),team:P,name:g?y===0?"\u0623\u0646\u062A":"\u0644\u0627\u0639\u0628 "+Tt(y+1):Vl[Math.floor(O()*Vl.length)]+" "+Tt(y),human:g,kills:0,deaths:0,score:0,teamkills:0,alive:!0,respawnAt:0,x:0,z:0},ne=E(P,y);V.x=ne.x,V.z=ne.z,t.players.push(V),t.teams[P].alive++}t.order=t.players.map(y=>y.id)}function A(U){return t.map=vh(U),t.map}function E(U,b){b=b||0;let O=["team_a","team_b","team_c","team_d"],y=t.map.spawns[O[U%4]];if(y&&y.length){let H=y[b%y.length];return{x:H.x,z:H.z,yaw:H.yaw}}let g=U/4*Math.PI*2+b*.25,P=t.map.half*.72;return{x:Math.cos(g)*P,z:Math.sin(g)*P,yaw:g+Math.PI}}function x(U){t.points.length=0;let O=(t.map.flags.length?t.map.flags:[{id:"flag_a",label:"\u0623",x:-100,z:0,r:13},{id:"flag_b",label:"\u0628",x:0,z:0,r:14},{id:"flag_c",label:"\u062C",x:100,z:0,r:13}]).slice().sort((y,g)=>y.x-g.x);for(let y of O)t.points.push({id:y.id,label:y.label,x:y.x,z:y.z,r:y.r,owner:-1,progress:0,by:-1,contested:!1,inside:[]})}let T=[.7,.5,.34,.2,.09],I=[1,2,3,5,8];function C(U){let b=Math.max(60,t.map.half*.95),O=Math.max(6e4,U.timeMinutes*6e4);t.zone={cx:0,cz:0,r:b,r0:b,stage:0,stages:T.length,nextAt:O*.12,shrinking:!1,from:b,to:b,holdMs:Math.max(15e3,O*.09),shrinkMs:Math.max(12e3,O*.06),dps:0}}function N(U){let b=t.zone;if(b){if(!b.shrinking&&b.stage<b.stages&&t.t>=b.nextAt&&(b.shrinking=!0,b.from=b.r,b.to=Math.max(12,b.r0*T[b.stage]),b.shrinkT=0,u("zone_shrink",{stage:b.stage+1,stages:b.stages,from:Math.round(b.from),to:Math.round(b.to)})),b.shrinking){b.shrinkT+=U;let O=In(b.shrinkT/b.shrinkMs,0,1);if(b.r=b.from+(b.to-b.from)*O,O>=1){b.shrinking=!1,b.stage++,b.r=b.to;let y=yh(1e3+b.stage*77),g=Math.max(0,b.from-b.to),P=y()*Math.PI*2,H=y()*g*.8;b.cx+=Math.cos(P)*H,b.cz+=Math.sin(P)*H,b.dps=I[Math.min(b.stage,I.length-1)]*(t.cfg.zoneDps||1),b.nextAt=t.t+b.holdMs}}if(o+=U,o>=250){let O=o/1e3;o=0;let y=b.dps||t.cfg.zoneDps||1,g=[];for(let P of t.players){if(!P.alive||P.wave)continue;if(Math.hypot(P.x-b.cx,P.z-b.cz)>b.r&&(g.push(P.id),P.human&&i.player&&typeof i.player.damage=="function"))try{i.player.damage(y*O)}catch{}}g.length&&u("zone_damage",{ids:g,dps:y,dt:O})}}}function z(U,b){let O=t.zone;return O?Math.hypot(U-O.cx,b-O.cz)>O.r:!1}function X(U){let b=U/1e3,O=Math.max(.5,Lt.control.captureSeconds||5);for(let y of t.points){let g=new Array(t.teams.length).fill(0);for(let ne of t.players)ne.alive&&Math.hypot(ne.x-y.x,ne.z-y.z)<=y.r&&(g[ne.team]=(g[ne.team]||0)+1);let P=-1,H=0,V=!1;for(let ne=0;ne<g.length;ne++)g[ne]>0&&(H>0&&g[ne]===H&&(V=!0),g[ne]>H&&(H=g[ne],P=ne));if(y.contested=V,y.inside=g,!(V||P<0)){if(y.owner===P){y.progress=Math.max(0,y.progress-b/O);continue}y.by!==P&&(y.by=P,y.progress=0),y.progress=In(y.progress+b/O,0,1),y.progress>=1&&(y.owner=P,y.progress=0,y.by=-1,u("point_capture",{id:y.id,label:y.label,team:P,x:y.x,z:y.z}))}}t.points.some(y=>y.contested)&&u("point_contested",{ids:t.points.filter(y=>y.contested).map(y=>y.id)});for(let y of t.teams){let g=0;for(let P of t.points)P.owner===y.id&&g++;if(g){y.frac+=g*(Lt.control.pointRate||.5)*b;let P=Math.floor(y.frac);P>0&&(y.frac-=P,y.score+=P)}}}function D(U){let b={x:0,z:0,r:Lt.defend.pointRadius||18};for(let O of t.map.flags)Math.hypot(O.x,O.z)<Math.hypot(b.x,b.z)&&(b=O);t.defend={x:b.x,z:b.z,r:Lt.defend.pointRadius||18,hp:Lt.defend.pointHp||100,max:Lt.defend.pointHp||100},t.waves={total:U.waves,done:0,alive:0,nextAt:0,started:!1,level:U.difficulty}}function K(U){return Math.min(12,3+U*2)}function $(){let U=t.waves,b=K(U.done+1),O=In(t.cfg.difficulty+Math.floor(U.done/2),0,4);U.alive=b;let y=yh(4e3+U.done*31),g=[];for(let P=0;P<b;P++){let H=P/b*Math.PI*2+y()*.4,V=55+y()*30,ne=t.defend.x+Math.cos(H)*V,ce=t.defend.z+Math.sin(H)*V;g.push({x:ne,z:ce});let j="w"+(U.done+1)+"_"+P;t.players.push({id:j,team:1,wave:!0,name:"\u0645\u0647\u0627\u062C\u0645 "+Tt(P+1),human:!1,kills:0,deaths:0,score:0,teamkills:0,alive:!0,respawnAt:0,x:ne,z:ce}),t.order.push(j)}if(u("wave_spawn",{wave:U.done+1,total:U.total,count:b,level:O,points:g}),i.bots&&typeof i.bots.spawn=="function")try{i.bots.spawn(g.map((P,H)=>({id:"w"+(U.done+1)+"_"+H,team:1,x:P.x,z:P.z,level:O})))}catch{}}function Y(U){let b=U/1e3,O=t.waves,y=t.defend;O.started?O.alive===0&&O.done<O.total&&(O.nextAt?t.t>=O.nextAt&&(O.nextAt=0,$()):(O.done++,u("wave_cleared",{wave:O.done,total:O.total,next:O.done<O.total?6:0}),O.done<O.total&&(O.nextAt=t.t+6e3))):(O.started=!0,$());let g=0;for(let P of t.players)!P.alive||!P.wave||Math.hypot(P.x-y.x,P.z-y.z)<=y.r&&g++;g>0&&(y.hp=Math.max(0,y.hp-g*(Lt.defend.waveDps||4)*b),u("point_under_attack",{inside:g,hp:y.hp,max:y.max}))}function oe(U){if(!t.cfg)return!1;if(t.cfg.respawn==="infinite")return!0;if(t.cfg.respawn==="tickets"){let b=R(U);return!!b&&b.tickets>0}return!1}function Z(){for(let U of t.players){if(U.alive||U.wave||t.t<U.respawnAt||!oe(U.team))continue;let b=E(U.team,t.players.indexOf(U));U.alive=!0,U.x=b.x,U.z=b.z,U.respawnAt=0,u("respawn",{id:U.id,team:U.team,x:b.x,z:b.z,human:!!U.human})}}function ie(U,b,O){if(t.phase!=="live")return null;let y=p(b);if(!y||!y.alive)return null;let g=U&&U!==b?p(U):null;O=O||{},y.alive=!1,y.deaths++;let P=R(y.team);P&&P.deaths++,t.cfg.respawn==="tickets"&&P&&(P.tickets=Math.max(0,P.tickets-1)),t.cfg.respawn!=="none"&&(y.respawnAt=t.t+(O.respawnDelay!==void 0?O.respawnDelay:3e3)),y.wave&&t.waves&&(t.waves.alive=Math.max(0,t.waves.alive-1));let H=!1;if(g)if(g.team===y.team&&!y.wave&&g!==y)H=!t.cfg.friendlyFire,H&&(g.teamkills++,g.score-=1,P&&(P.score=Math.max(0,P.score-1)));else{g.kills++,g.score+=1,P&&y.wave;let V=R(g.team);V&&V.kills++,(t.mode==="tdm"||t.mode==="arena"||t.mode==="control")&&V&&!y.wave&&(V.score+=1)}if(H&&u("teamkill",{killer:g.id,victim:y.id}),u("kill",{killer:g?g.id:null,victim:y.id,team:y.team,wave:!!y.wave,head:!!O.head}),y.human&&i.audio&&typeof i.audio.sfx=="function")try{i.audio.sfx.kill&&i.audio.sfx.kill()}catch{}return Oe(),m(Gl(),!0),{killer:g?g.id:null,victim:y.id,teamkill:H}}function se(U,b){return ie(null,U,b)}function Ae(U){let b=p(U);if(!b||t.phase!=="live"||!oe(b.team))return!1;let O=E(b.team,t.players.indexOf(b));return b.alive=!0,b.x=O.x,b.z=O.z,b.respawnAt=0,u("respawn",{id:b.id,team:b.team,x:O.x,z:O.z,human:!!b.human}),!0}function Fe(U){t.stats.shots++,U&&t.stats.hits++}function Q(){let U=[];for(let b of t.teams)t.players.some(y=>y.team===b.id&&!y.wave&&(y.alive||oe(b.id)))&&U.push(b.id);return U}function ye(){let U=null;for(let O of t.teams)(!U||O.score>U.score||O.score===U.score&&O.kills>U.kills)&&(U=O);let b=t.teams.filter(O=>O.score===U.score&&O.kills===U.kills);return{team:U,tie:b.length>1}}function be(){let U=t.players.filter(b=>!b.wave).map(b=>({id:b.id,name:b.name,team:b.team,kills:b.kills,deaths:b.deaths,score:b.score,human:!!b.human,alive:b.alive}));return U.sort((b,O)=>O.kills-b.kills||b.deaths-O.deaths||O.score-b.score),U}function Pe(U){let b=t.records[U];return b&&typeof b=="object"?b:{bestKills:0,bestScore:0,matches:0}}function he(U,b,O){if(t.phase==="over")return t.result;t.phase="over",O=O||{};let y=U==null||U<0,g=y?null:R(U),P=be(),H=p(t.humanId),V={time:h("time_up"),score:"\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0646\u0642\u0627\u0637",tickets:"\u062E\u0644\u0635\u062A \u0646\u0642\u0627\u0637 \u0627\u0644\u0625\u062D\u064A\u0627\u0621",elimination:"\u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u0645\u064A\u062F\u0627\u0646",waves:"\u0643\u0644 \u0627\u0644\u0645\u0648\u062C\u0627\u062A \u0627\u062A\u062E\u0644\u0635\u062A",point_lost:"\u0627\u0644\u0646\u0642\u0637\u0629 \u0648\u0642\u0639\u062A",manual:"\u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0627\u062A\u0642\u0641\u0644\u062A"};if(t.result={winner:y?-1:U,winnerName:y?"":g?(t.cfg.teams===1&&!Lt[t.mode].coop,g.name):"",draw:y,reason:b||"manual",reasonText:(V[b]||"")+"",duration:Math.round(t.t/1e3),scoreboard:P,kills:H?H.kills:0,deaths:H?H.deaths:0,score:H?H.score:0,mode:t.mode},t.cfg.record){let ne=Pe(t.mode),ce=H?H.kills:0;ne.matches=(ne.matches||0)+1,ce>(ne.bestKills||0)?(ne.bestKills=ce,ne.bestScore=Math.max(ne.bestScore||0,H?H.score:0),ne.bestAt=Date.now(),t.records[t.mode]=ne,Np(t.records),u("record",{mode:t.mode,kills:ce,best:ne.bestKills})):(t.records[t.mode]=ne,Np(t.records)),t.result.best=Pe(t.mode).bestKills||0,t.result.newRecord=ce>0&&ce===t.result.best}return u("end",t.result),m(Gl(),!0),t.result}function Oe(){if(t.phase!=="live"||!t.cfg)return;let U=t.cfg,b=t.mode;if(b!=="training"){if(U.timeMinutes>0&&t.timeLeft<=0){if(b==="classic"){let y=Q();if(y.length===1)return he(y[0],"time");let g=ye();return he(g.tie?-1:g.team.id,"time")}if(b==="defend")return he(-1,"time");let O=ye();if(b==="solo"||b==="challenge"){let y=be();if(!y.length)return he(-1,"time");let g=y[0],P=y.filter(H=>H.kills===g.kills);return he(P.length>1?-1:g.team,"time")}return he(O.tie?-1:O.team.id,"time")}if(b==="classic"){let O=Q();return O.length===0?he(-1,"elimination"):O.length===1&&U.playerCount>1?he(O[0],"elimination"):void 0}if(b==="defend")return t.defend.hp<=0?he(-1,"point_lost"):t.waves.done>=t.waves.total&&t.waves.alive===0?he(0,"waves"):void 0;if(b==="tdm"||b==="arena"||b==="control"){if(U.respawn==="tickets"){let y=t.teams.filter(g=>g.tickets<=0&&!g.eliminated&&t.players.some(P=>P.team===g.id&&!P.alive&&!P.wave));if(y.length){for(let P of y)P.eliminated=!0;let g=t.teams.filter(P=>!P.eliminated);if(g.length===1)return he(g[0].id,"tickets");if(!g.length)return he(-1,"tickets")}}let O=U.scoreLimit||(b==="tdm"&&U.respawn==="tickets"?U.tickets:0);if(O>0){let y=t.teams.filter(g=>g.score>=O);if(y.length)return y.sort((g,P)=>P.score-g.score),he(y[0].id,"score")}if(b==="arena"&&U.teams===1){let y=t.players.filter(g=>g.kills>=U.scoreLimit&&!g.wave);if(y.length)return he(y[0].team,"score")}return}}}function xt(){t.t=0,t.elapsed=0,t.timeLeft=0,t.countdown=0,t.players.length=0,t.teams.length=0,t.points.length=0,t.zone=null,t.waves=null,t.defend=null,t.stats.shots=0,t.stats.hits=0,t.result=null,o=0,a=0,s=""}function De(U){(t.phase==="live"||t.phase==="countdown")&&je("restart"),U&&U.mapJson&&(t.map=vh(U.mapJson));let b=Mh(U);return t.cfg=b,t.mode=b.mode,t.seed=Date.now()&65535||7,xt(),t.timeLeft=b.timeMinutes*6e4,t.countdown=b.countdown*1e3,w(b),b.mode==="control"&&x(b),b.zone&&C(b),b.mode==="defend"&&D(b),t.phase=t.countdown>0?"countdown":"live",u("start",{mode:b.mode,cfg:b}),t.phase==="live"&&u("live",{mode:b.mode}),m(Gl(),!0),Nt()}function je(U){if(t.phase==="idle")return Nt();let b=t.phase;return t.phase="idle",u("stop",{reason:U||"manual",was:b}),f(),Nt()}function tt(){return t.cfg?De(Object.assign({},t.cfg)):Nt()}function Ye(U,b){return he(U,b||"manual")}function yt(U){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let b=Object.assign({},t.cfg,U||{}),O=Mh(b);return t.cfg=O,t.mode=O.mode,Mt()}function vt(U){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let b=Math.round(ot(U,0));return Lt[t.mode].times.indexOf(b)<0?{ok:!1,allowed:Lt[t.mode].times.slice()}:yt({timeMinutes:b})}function Gt(U){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let b=In(Math.round(ot(U,t.cfg.playerCount)),2,10);return yt({playerCount:b})}function ut(U){return!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown"?null:yt({teams:Math.round(ot(U,t.cfg.teams))})}function Mn(U){let b=Mh(U),O=Lt[b.mode];return{mode:b.mode,name:O.name,playerCount:b.playerCount,preset:b.preset,teams:b.teams,teamCount:b.teamCount,timeMinutes:b.timeMinutes,times:O.times.slice(),respawn:b.respawn,tickets:b.tickets,difficulty:b.difficulty,scoreLimit:b.scoreLimit,canEdit:!0,phase:"lobby"}}function Mt(){if(!t.cfg)return null;let U=Lt[t.mode];return{mode:t.mode,name:U.name,playerCount:t.cfg.playerCount,preset:t.cfg.preset,teams:t.cfg.teams,teamCount:t.cfg.teamCount,timeMinutes:t.cfg.timeMinutes,times:U.times.slice(),respawn:t.cfg.respawn,tickets:t.cfg.tickets,difficulty:t.cfg.difficulty,scoreLimit:t.cfg.scoreLimit,canEdit:!!t.cfg.host&&t.phase!=="live"&&t.phase!=="countdown"}}function $t(U){if(Array.isArray(U))for(let b of U){if(!b)continue;let O=p(b.id);if(O&&(O.x=ot(b.x,O.x),O.z=ot(b.z,O.z),b.alive!==void 0&&(O.alive=!!b.alive),b.team!==void 0&&t.teams[b.team]&&b.team!==O.team)){let y=R(O.team);y&&(y.alive=Math.max(0,y.alive-1)),O.team=b.team,t.teams[b.team].alive++}}}function on(){if(typeof i.entities=="function")try{let b=i.entities();if(Array.isArray(b)){$t(b);return}}catch{}let U=i.player||i.P;if(U&&typeof U.x=="number"&&typeof U.z=="number"){let b=p(t.humanId);b&&(b.x=U.x,b.z=U.z,U.dead!==void 0&&(b.alive=!U.dead))}}function Nt(){let U=t.mode?Lt[t.mode]:null;return{phase:t.phase,mode:t.mode,name:U?U.name:"",timeLeft:Math.max(0,t.timeLeft),timeText:t.cfg&&t.cfg.timeMinutes>0?xh(t.timeLeft):"",elapsed:t.t,countdown:t.countdown,teams:t.teams.map(b=>({id:b.id,name:b.name,score:Math.floor(b.score),kills:b.kills,deaths:b.deaths,tickets:b.tickets,alive:b.alive})),points:t.points.map(b=>({id:b.id,label:b.label,owner:b.owner,progress:b.progress,contested:b.contested})),zone:t.zone?{cx:t.zone.cx,cz:t.zone.cz,r:t.zone.r,stage:t.zone.stage,shrinking:t.zone.shrinking,nextIn:Math.max(0,t.zone.nextAt-t.t)}:null,waves:t.waves?{total:t.waves.total,done:t.waves.done,alive:t.waves.alive}:null,defend:t.defend?{hp:t.defend.hp,max:t.defend.max,x:t.defend.x,z:t.defend.z,r:t.defend.r}:null,players:t.players.filter(b=>!b.wave).length,alive:t.players.filter(b=>b.alive&&!b.wave).length,result:t.result}}function B(){return t.players.filter(U=>!U.wave).map(U=>({id:U.id,name:U.name,team:U.team,human:!!U.human,x:U.x,z:U.z,alive:U.alive}))}function an(){return Yv.map(U=>{let b=Lt[U];return{id:U,key:b.key,name:h(b.key)||b.name,short:b.short,desc:b.desc,descKey:b.descKey,teams:b.teamsAllowed.slice(),teamBased:b.teamBased,times:b.times.slice(),time:b.time,respawn:b.respawn,tickets:b.tickets,scoreLimit:b.scoreLimit,record:Pe(U).bestKills||0}})}function at(U,b){U=ot(U,0),U<0&&(U=0),U>.5&&(U=.5);let O=U*1e3;if(b=ot(b,Gl()),t.phase==="countdown"){t.countdown-=O,t.countdown<=0&&(t.countdown=0,t.phase="live",u("live",{mode:t.mode})),m(b);return}if(t.phase!=="live"){m(b);return}t.t+=O,t.elapsed+=O,t.cfg.timeMinutes>0&&(t.timeLeft=Math.max(0,t.timeLeft-O)),on(),t.zone&&N(O),t.mode==="control"&&X(O),t.mode==="defend"&&Y(O),Z(),Oe(),m(b)}function lt(){f();for(let U in e)delete e[U]}let _e={version:"1.0",MODES:Lt,PRESETS:yr,TIMES:Xv,TICKET_MAX:Co,start:De,stop:je,rematch:tt,finish:Ye,update:at,state:Nt,settings:Mt,preview:Mn,menu:an,hudText:_,scoreboard:be,recordOf:Pe,roster:B,reportKill:ie,reportDeath:se,reportRespawn:Ae,reportShot:Fe,setEntities:$t,setMap:A,setConfig:yt,setTime:vt,setPlayerCount:Gt,setTeams:ut,spawnPoint:E,canRespawn:oe,outside:z,zone:()=>t.zone,points:()=>t.points,waves:()=>t.waves,on:l,off:c,destroy:lt,config:()=>t.cfg?Object.assign({},t.cfg):null,phase:()=>t.phase};return _e.__state=t,_e}var Pn=null;function Up(i){if(Pn=Jv(i||{}),i&&typeof i.register=="function")try{i.register("modes",Pn)}catch{}if(typeof window<"u"&&window)try{window.__MODES=Pn}catch{}return Pn}function Fp(i){return Pn?Pn.start(i):null}function Op(){return Pn?Pn.hudText():null}function Bp(i){Pn&&Pn.setEntities(i)}function zp(i){return Pn?Pn.setMap(i):null}var re={x:0,z:0,y:1.7,yaw:0,pitch:0,ads:0,fire:0,firing:0,hp:100,dead:0,respawnAt:0},vr={};function Hp(i){vr=i||{}}var Gp=()=>vr.hud&&vr.hud(),jv=(i,e)=>vr.toast&&vr.toast(i,e);function kp(i,e,t,n){if(Math.abs(t)>e-1||Math.abs(n)>e-1)return!0;for(let s of i){let r=t-s.x,o=n-s.z,a=Math.cos(s.r),l=Math.sin(s.r),c=r*a-o*l,u=r*l+o*a;if(Math.abs(c)<s.w/2+.35&&Math.abs(u)<s.d/2+.35)return!0}return!1}function Vp(i,e){e=e||{};let t=e.keys||{},n=e.boxes||[],s=e.BND||125;if(re.dead)return 0;let r=re.x,o=re.z,a=4.5*(re.ads?.6:1),l=(t.KeyW?1:0)-(t.KeyS?1:0),c=(t.KeyD?1:0)-(t.KeyA?1:0);if(l||c){let u=re.x+(Math.sin(re.yaw)*-l+Math.cos(re.yaw)*c)*a*i,h=re.z+(Math.cos(re.yaw)*-l-Math.sin(re.yaw)*c)*a*i;kp(n,s,u,re.z)||(re.x=u),kp(n,s,re.x,h)||(re.z=h)}return Math.hypot(re.x-r,re.z-o)}function Wp(i,e){return!re.dead||i<=re.respawnAt?!1:(re.dead=0,re.hp=100,e&&(re.x=e[0],re.z=e[1]),Gp(),zi(ki.MATCH_START,{respawn:!0}),!0)}function Wl(i){re.dead||(re.hp-=i,zi(ki.PLAYER_HIT,{damage:i,hp:re.hp}),re.hp<=0&&(re.hp=0,re.dead=1,re.respawnAt=performance.now()+3e3,jv(vr.deathMsg||"",3e3),zi(ki.PLAYER_DEATH,{})),Gp())}Mi("player",{init(){},update(){}});var ue={id:null,def:null,mag:0,slots:[null,null],mags:[0,0],slot:0,reloading:0,reloadEnd:0,reloadDur:0,next:0,reserve:{},model:null,prim:null,token:0},ei={};function Xp(i){ei=i||{}}var qp=()=>ei.hud&&ei.hud(),Xl=(i,e)=>ei.toast&&ei.toast(i,e),ql=()=>ei.sfx||{};function Si(i,e){i&&(ue.reserve[i]=(ue.reserve[i]||0)+e)}function Yl(i){let e=ue.slots.indexOf(null);if(e<0){e=ue.slot;let t=ue.slots[e];t&&ei.dropWeapon&&ei.dropWeapon(t)}return ue.slots[e]=i,ue.mags[e]=(fn[i]||{mag:30}).mag,Kl(e,!0)}async function Kl(i){if(!ue.slots[i])return;i!==ue.slot&&(ue.mags[ue.slot]=ue.mag,ue.reloading=0),ue.slot=i;let e=ue.slots[i];ei.setModel&&await ei.setModel(e),ue.slots[ue.slot]===e&&(ue.mag=ue.mags[i],qp(),ql().swap&&ql().swap(e),Xl((fn[e]||{ar:e}).ar),zi(ki.WEAPON_SWITCH,{id:e,slot:i}))}function Zl(){let i=1-ue.slot;if(ue.slots[i])return Kl(i);Xl(ur("slot_empty"))}function Io(){if(!ue.def||ue.reloading)return;let i=ue.def.ammo;if(i&&!(ue.mag>=ue.def.mag)){if((ue.reserve[i]||0)<=0){Xl(ur("hud_no_ammo"));return}ql().reload&&ql().reload(ue.id,!1,ue.def.soundReload||null),ue.reloading=1,ue.reloadDur=ue.def.reload,ue.reloadEnd=performance.now()+ue.reloadDur*1e3,Xl(ur("hud_reload")),zi(ki.RELOAD_START,{id:ue.id,dur:ue.reloadDur})}}function Qv(){let i=ue.def.ammo,e=ue.def.mag-ue.mag,t=ue.reserve[i]||0,n=Math.min(e,t);ue.mag+=n,ue.reserve[i]=t-n,ue.reloading=0,qp(),zi(ki.RELOAD_END,{id:ue.id,mag:ue.mag})}function eM(i){ue.reloading&&i>=ue.reloadEnd&&Qv()}Mi("weapons",{init(){},update(i,e){eM(e)}});var $l=i=>String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),Jl=document.getElementById("c"),ti=new Rl({canvas:Jl,antialias:!1});ti.setSize(innerWidth,innerHeight);ti.shadowMap.enabled=!0;ti.shadowMap.type=Fa;var _t=new zr;_t.background=new Re(12375790);_t.fog=new Br(14083054,120,420);var tM=new Zs(500,24,16),nM=new Tn({side:Ht,depthWrite:!1,uniforms:{top:{value:new Re(6265558)},mid:{value:new Re(12375790)},bot:{value:new Re(15260864)}},vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying float h;void main(){float t=clamp(h,-1.0,1.0);vec3 c=t>0.0?mix(mid,top,pow(t,0.7)):mix(mid,bot,pow(-t,0.6));gl_FragColor=vec4(c,1.0);}"}),ec=new pt(tM,nM);ec.frustumCulled=!1;_t.add(ec);var rn=new At(70,innerWidth/innerHeight,.05,600);_t.add(rn);_t.add(new ro(13624319,11569754,1.05));var Jt=new Ui(16773846,2.2);Jt.position.set(38,70,26);_t.add(Jt);Jt.castShadow=!0;Jt.shadow.mapSize.set(1024,1024);Jt.shadow.camera.left=-60;Jt.shadow.camera.right=60;Jt.shadow.camera.top=60;Jt.shadow.camera.bottom=-60;Jt.shadow.camera.near=1;Jt.shadow.camera.far=260;Jt.shadow.bias=-9e-4;_t.add(Jt.target);var nm=new Ui(10336472,.45);nm.position.set(-40,30,-30);_t.add(nm);function Po(i,e,t,n=128){let s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,n,n);for(let o=0;o<n*n*.35;o++){let a=(Math.random()-.5)*e;r.fillStyle="rgba("+(a>0?255:0)+","+(a>0?255:0)+","+(a>0?255:0)+","+Math.abs(a)/255*t+")",r.fillRect(Math.random()*n,Math.random()*n,1+Math.random()*2,1+Math.random()*2)}return s}function iM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#8d7154",e.fillRect(0,0,128,128);let t=16,n=32;for(let s=0;s<8;s++)for(let r=-1;r<5;r++){let o=s%2*n/2,a=Math.random()*18-9;e.fillStyle="rgb("+(181+a)+","+(147+a)+","+(106+a)+")",e.fillRect(r*n+o+1,s*t+1,n-2,t-2)}return i}function sM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#7a5632",e.fillRect(0,0,128,128);for(let t=0;t<4;t++){let n=Math.random()*20-10;e.fillStyle="rgb("+(154+n)+","+(111+n)+","+(67+n)+")",e.fillRect(t*32+1,0,30,128),e.strokeStyle="rgba(60,40,20,.5)",e.lineWidth=1;for(let s=0;s<5;s++)e.beginPath(),e.moveTo(t*32+4+Math.random()*24,0),e.lineTo(t*32+4+Math.random()*24,128),e.stroke()}return i}function rM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#8f9498",e.fillRect(0,0,128,128);for(let t=0;t<220;t++){let n=Math.random()*128;e.strokeStyle="rgba(255,255,255,"+Math.random()*.12+")",e.beginPath(),e.moveTo(0,n),e.lineTo(128,n),e.stroke(),e.strokeStyle="rgba(0,0,0,"+Math.random()*.1+")",e.beginPath(),e.moveTo(0,n+1),e.lineTo(128,n+1),e.stroke()}return i}function oM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#a89a86",e.fillRect(0,0,128,128);for(let t=0;t<90;t++){let n=4+Math.random()*16,s=Math.random()*40-20;e.fillStyle="rgba("+(168+s)+","+(154+s)+","+(134+s)+",.55)",e.beginPath(),e.arc(Math.random()*128,Math.random()*128,n,0,6.3),e.fill()}return i}function aM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#8f887c",e.fillRect(0,0,128,128);for(let t=0;t<2;t++)for(let n=0;n<2;n++){let s=Math.random()*14-7;e.fillStyle="rgb("+(185+s)+","+(176+s)+","+(160+s)+")",e.fillRect(t*64+2,n*64+2,60,60)}return i}var bh={};function im(i,e){let t=i+"|"+Math.round(e);if(bh[t])return bh[t];let n;i==="mud_brick"?n=iM():i==="paving"?n=aM():i==="stone"?n=Po("#c2ad86",70,.5):i==="sand"?n=Po("#d8bd86",50,.35):i==="concrete"?n=Po("#c3c0b8",40,.3):i==="dirt_road"?n=Po("#bda072",60,.4):i==="wood"?n=sM():i==="metal"?n=rM():i==="rock"?n=oM():n=Po("#b8a27a",60,.4);let s=new Zr(n);return s.wrapS=s.wrapT=Vn,s.repeat.set(e,e),s.anisotropy=2,bh[t]=s,s}var Ih={sand:14204294,paving:12169376,stone:13218954,mud_brick:11899754,concrete:12565684,dirt_road:12626040,metal:9409688,wood:10121027,rock:11049606,default:12100218},wh=i=>Ih[i]||Ih.default,jl=125,Xi=[],Wi=[],Ph="sand";function Th(i,e,t=!0,n){let[s,r,o]=i.size,a=n||"default",l=new pt(new On(s,r,o),new Bn({color:e,map:im(a,Math.max(2,Math.max(s,o)/1.4))}));l.position.set(i.position[0],i.position[1]+r/2,i.position[2]),l.rotation.y=(i.rotation_y||0)*Math.PI/180,l.castShadow=!0,l.receiveShadow=!0,l.userData.kind=a,Wi.push(l),_t.add(l),t&&Xi.push({x:i.position[0],z:i.position[2],w:s,d:o,r:(i.rotation_y||0)*Math.PI/180,h:r,k:a})}function lM(i){let e=new pt(new Qr(.2,.3,i.height_m,6),new Bn({color:8018490}));e.position.set(i.position[0],i.height_m/2,i.position[2]),e.userData.kind="wood",Wi.push(e),_t.add(e);let t=new pt(new Zs(i.canopy_m*.6,8,6),new Bn({color:5208634}));t.position.set(i.position[0],i.height_m,i.position[2]),t.scale.y=.45,t.userData.kind="wood",Wi.push(t),_t.add(t)}var ys={},Eh=0,Hi=document.getElementById("load"),Yp=document.getElementById("mh-t"),cM=document.getElementById("mh-m"),uM=document.getElementById("mh-s"),ht=new ln,hM=new Bn({color:2830131}),Fo=(i,e,t,n,s,r)=>{let o=new pt(new On(i,e,t),hM);o.position.set(n,s,r),ht.add(o)};Fo(.05,.09,.45,0,0,-.1);Fo(.03,.03,.5,0,.02,-.55);Fo(.03,.05,.04,0,.075,-.7);Fo(.03,.04,.03,0,.075,.1);Fo(.04,.14,.06,0,-.1,.05);var Dh=new ln;for(;ht.children.length;)Dh.add(ht.children[0]);ht.add(Dh);ue.prim=Dh;var Ql=new k(0,.075,.1),Uh=new k(0,.075,-.7),Kp=new k,Ah=new tn,xs=new nn,sm=new k,Zp=.32,rm=.46,dM=new k(.23,-.185,-.4),_s=new nn(.45,.46,-.18);Hp({hud:Gi,toast:gs,deathMsg:"\u0645\u062A\u0651 \u2014 \u0625\u0639\u0627\u062F\u0629 \u0628\u0639\u062F \u0663 \u062B\u0648\u0627\u0646\u064A"});Xp({setModel:am,hud:Gi,toast:gs,sfx:dn,dropWeapon:i=>{try{Do("weapon",i,re.x,re.z,"common")}catch{}}});function om(){Kp.copy(Uh).sub(Ql).normalize(),Ah.setFromUnitVectors(Kp,new k(0,0,-1)),xs.setFromQuaternion(Ah),sm.set(0,0,-.28).sub(Ql.clone().multiplyScalar(rm).applyQuaternion(Ah)),_s=new nn(xs.x+.03,xs.y+.12,xs.z-.03)}om();rn.add(ht);var fM={wpn_grip_rubber:1842204,wpn_gunmetal:3816768,wpn_polymer_black:2237478,wpn_steel_blued:2898506,wpn_steel_polished:10133670,wpn_wood_light_worn:11108943,wpn_wood_walnut_dark:5913122},No=null,pM=new cr;async function am(i){No||(No=await(await fetch("assets/wpn/manifest.json")).json());let e=No[i],t=fn[i]||{ar:i,ammo:"5.56",dmg:30,rpm:600,mag:30,reload:2},n=++ue.token;if(!e)return ue.id=i,ue.def=t,Gi(),"nomanifest";let s=await new Promise(r=>pM.load("assets/wpn/"+e.file,o=>r(o.scene),void 0,()=>r(null)));if(n!==ue.token)return"stale";if(!s)return ue.id=i,ue.def=t,Gi(),"noglb";for(;ht.children.length;)ht.remove(ht.children[0]);return s.traverse(r=>{if(r.isMesh){let o=r.material&&r.material.name||"";r.material=new to({color:fM[o]||3816768,specular:10134443,shininess:38}),r.frustumCulled=!1}}),ht.add(s),ue.model=s,e.rear_sight_point&&(Ql=new k().fromArray(e.rear_sight_point)),e.front_sight_point&&(Uh=new k().fromArray(e.front_sight_point)),om(),ue.id=i,ue.def=t,Gi(),"ok "+i}function Gi(){Ep(re,ue)}var Vi=[0,0];async function lm(i){let e=await(await fetch("assets/maps/"+i+".json")).json();jl=e.bounds.max[0];for(let s of e.ground){let r=Ih[s.material]?s.material:"default";s.id==="ground_main"&&(Ph=s.material||"sand");let o=new pt(new On(s.size[0],s.size[1],s.size[2]),new Bn({color:wh(s.material),map:im(r,Math.max(3,s.size[0]/3))}));o.receiveShadow=!0,o.userData.kind=s.material||"sand",Wi.push(o),o.position.set(s.position[0],s.position[1]-s.size[1]/2-(s.id==="ground_main"?.02:-.01),s.position[2]),_t.add(o)}for(let s of e.buildings)Th(s,wh(s.material),!0,s.material||"default");for(let s of e.walls)Th(s,wh(s.material),!0,s.material||"stone");for(let s of e.cover)Th(s,9075290,!0,"default");for(let s of e.trees)lM(s);let t=e.spawns.team_a[0];Vi=[t.position[0],t.position[2]],re.x=Vi[0],re.z=Vi[1],re.yaw=(t.rotation_y||0)*Math.PI/180-Math.PI/2,cm(),SM(e);try{zp(e),Fp({mode:"classic",minutes:15,teams:2})}catch{}MM(i,e);let n=await mM(e);return fm(tc),{b:e.buildings.length,w:e.walls.length,c:e.cover.length,t:e.trees.length,loot:vn.length,name:e.meta.name_ar,props:n}}var Jp=["desert_batch1_plants_rocks/tree_palm.glb","desert_batch1_plants_rocks/tree_palmTall.glb","desert_batch1_plants_rocks/cactus_tall.glb","desert_batch1_plants_rocks/cactus_short.glb","desert_batch1_plants_rocks/plant_bushLarge.glb","desert_batch1_plants_rocks/rock_largeA.glb","desert_batch1_plants_rocks/rock_largeC.glb","desert_batch1_plants_rocks/rock_smallA.glb","desert_batch2_props/barrel.glb","desert_batch2_props/crate.glb","desert_batch2_props/urn-round.glb","desert_batch2_props/lightpost-single.glb","desert_batch3_ruins/stone-wall-damaged.glb","desert_batch3_ruins/column-large.glb","desert_sandbags/sandbag_wall_2m.glb","desert_C2_props/ammo_crate.glb"];async function mM(i){let e=new cr,t={},n=l=>t[l]||(t[l]=new Promise(c=>e.load("assets/env/"+l,u=>c(u.scene),void 0,()=>c(null)))),s=1337,r=()=>(s=s*1103515245+12345&2147483647,s/2147483647),o=(i.bounds.max[0]||120)*.9,a=0;for(let l=0;l<260&&a<150;l++){let c=await n(Jp[Math.floor(r()*Jp.length)]);if(!c)continue;let u=(r()*2-1)*o,h=(r()*2-1)*o;if(Xi.some(_=>{let v=u-_.x,m=h-_.z,p=Math.cos(_.r),S=Math.sin(_.r),R=v*p-m*S,w=v*S+m*p;return Math.abs(R)<_.w/2+1.3&&Math.abs(w)<_.d/2+1.3})||Math.hypot(u-Vi[0],h-Vi[1])<4)continue;let f=c.clone(!0);f.position.set(u,0,h),f.rotation.y=r()*Math.PI*2,f.scale.setScalar(.9+r()*.35),f.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0,_.userData.kind="wood",Wi.push(_))}),_t.add(f),a++}return a}var gM=[{ar:"\u0633\u0647\u0644",react:850,err:.085,dmg:8,rpm:260,spd:2.1,hp:100,range:45,burst:3,rest:950,turn:2.2},{ar:"\u0639\u0627\u062F\u064A",react:600,err:.06,dmg:11,rpm:360,spd:2.7,hp:100,range:60,burst:4,rest:750,turn:3},{ar:"\u0635\u0639\u0628",react:420,err:.042,dmg:14,rpm:470,spd:3.2,hp:110,range:75,burst:5,rest:600,turn:3.8},{ar:"\u0645\u062D\u062A\u0631\u0641",react:300,err:.026,dmg:17,rpm:560,spd:3.6,hp:120,range:90,burst:6,rest:480,turn:4.6},{ar:"\u0623\u0633\u0637\u0648\u0631\u064A",react:190,err:.014,dmg:21,rpm:650,spd:4,hp:140,range:110,burst:8,rest:360,turn:5.4}],$p=["\u0641\u0647\u062F","\u0635\u0642\u0631","\u0646\u0645\u0631","\u0630\u0626\u0628","\u0623\u0633\u062F","\u0633\u064A\u0641","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631","\u0631\u0645\u0632\u064A","\u062C\u0628\u0644","\u062D\u0631","\u0634\u0627\u0647\u064A\u0646","\u0628\u0627\u0632","\u0636\u0631\u063A\u0627\u0645"],Zt=[],Lh=1;function _M(i,e,t,n){for(let s of Xi){if(s.h<1.6)continue;let r=Math.cos(s.r),o=Math.sin(s.r),a=(w,A)=>{let E=w-s.x,x=A-s.z;return[E*r-x*o,E*o+x*r]},[l,c]=a(i,e),[u,h]=a(t,n),d=u-l,f=h-c,_=s.w/2,v=s.d/2,m=0,p=1,S=!0,R=(w,A)=>{if(Math.abs(w)<1e-9)return A>=0;let E=A/w;if(w<0){if(E>p)return!1;E>m&&(m=E)}else{if(E<m)return!1;E<p&&(p=E)}return!0};if(S=R(-d,l+_)&&R(d,_-l)&&R(-f,c+v)&&R(f,v-c),S)return!1}return!0}function jp(i,e){let t=gM[Lh],n=e?10893866:3107386,s=new pt(new jr(.3,1.1,4,8),new Bn({color:n}));return s.castShadow=!0,_t.add(s),{m:s,team:e,hp:t.hp,max:t.hp,name:$p[(i+Lh*3)%$p.length],d:t,nextThink:0,nextShot:0,burst:0,restUntil:0,lastSeen:0,seenX:0,seenZ:0,strafe:Math.random()<.5?1:-1,strafeUntil:0}}function xM(i,e,t=.7){for(let r of Zt)_t.remove(r.m);Zt.length=0,Lh=Math.max(0,Math.min(4,e|0));let n=Math.max(1,Math.round(i*t)),s=i-n;for(let r=0;r<n;r++)Zt.push(jp(r,1));for(let r=0;r<s;r++)Zt.push(jp(r+n,0));return cm(),Zt.length}function cm(){let i=Zt.filter(t=>t.team===1),e=Zt.filter(t=>t.team===0);i.forEach((t,n)=>{let s=n*1.4,r=26+n*4;t.m.position.set(re.x+Math.sin(s)*r,1,re.z-Math.cos(s)*r),t.m.visible=!0,t.hp=t.max}),e.forEach((t,n)=>{let s=n*1.1+.6,r=4+n*2.5;t.m.position.set(re.x+Math.sin(s)*r,1,re.z-Math.cos(s)*r),t.m.visible=!0,t.hp=t.max})}function Qp(i,e,t){let n=e-i.m.position.x,s=t-i.m.position.z;return Math.hypot(n,s)>i.d.range?!1:_M(i.m.position.x,i.m.position.z,e,t)}function Rh(i,e,t,n){let s=Math.hypot(e,t)||1,r=i.d.spd*n,o=i.m.position.x+e/s*r,a=i.m.position.z+t/s*r,l=(c,u)=>Math.abs(c)>jl-1||Math.abs(u)>jl-1||Xi.some(h=>{let d=c-h.x,f=u-h.z,_=Math.cos(h.r),v=Math.sin(h.r),m=d*_-f*v,p=d*v+f*_;return Math.abs(m)<h.w/2+.4&&Math.abs(p)<h.d/2+.4});l(o,i.m.position.z)||(i.m.position.x=o),l(i.m.position.x,a)||(i.m.position.z=a)}function yM(i){let e=performance.now();for(let t of Zt){if(!t.m.visible)continue;let n=t.m.position,s=null,r=null,o=1e9,a=null;if(t.team===1&&!re.dead&&Qp(t,re.x,re.z)){let u=Math.hypot(re.x-n.x,re.z-n.z);u<o&&(o=u,s=re.x,r=re.z,a="P")}for(let u of Zt){if(!u.m.visible||u.team===t.team||!Qp(t,u.m.position.x,u.m.position.z))continue;let h=Math.hypot(u.m.position.x-n.x,u.m.position.z-n.z);h<o&&(o=h,s=u.m.position.x,r=u.m.position.z,a=u)}s!==null&&(t.lastSeen=e,t.seenX=s,t.seenZ=r);let l=s!==null?s:t.seenX,c=s!==null?r:t.seenZ;if(s!==null||t.lastSeen){let u=Math.atan2(l-n.x,c-n.z);t.m.rotation.y=u}if(s!==null?o>9?Rh(t,s-n.x,r-n.z,i):(e>t.strafeUntil&&(t.strafe*=-1,t.strafeUntil=e+700+Math.random()*900),Rh(t,Math.cos(t.m.rotation.y)*t.strafe,-Math.sin(t.m.rotation.y)*t.strafe,i)):t.lastSeen&&e-t.lastSeen<6e3&&Rh(t,t.seenX-n.x,t.seenZ-n.z,i),s!==null&&e>t.nextShot&&e>t.restUntil){let u=t.d;t.burst<=0&&(t.burst=u.burst,t.restUntil=e+u.rest),t.burst--,t.nextShot=e+6e4/u.rpm;let h=u.err*(1+o/60);Math.random()>h&&(a==="P"?Wl(u.dmg):a&&a.hp!==void 0&&(a.hp-=u.dmg,a.hp<=0&&(a.m.visible=!1)))}}}var Lo=new uo,vn=[],vM=new On(.34,.34,.34);function um(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Do(i,e,t,n,s){let r=i==="ammo"?(Bi[e]||{color:13214247}).color:s==="epic"?10181072:s==="rare"?4034272:10132122,o=new pt(vM,new Bn({color:r}));return o.position.set(t,.34,n),_t.add(o),vn.push({m:o,kind:i,id:e,tier:s,spin:Math.random()*6.28}),vn[vn.length-1]}function Uo(i){_t.remove(i.m);let e=vn.indexOf(i);e>=0&&vn.splice(e,1)}function MM(i,e){let t=Mp(i);if(!t||!ms.epic.length)return 0;let n=(e.bounds&&e.bounds.max&&e.bounds.max[0]||120)*.85,s=Tp(um(i)||7),r=0;for(let o=0;o<t*12&&r<t;o++){let a=(s()*2-1)*n,l=(s()*2-1)*n;if(Xi.some(h=>{let d=a-h.x,f=l-h.z,_=Math.cos(h.r),v=Math.sin(h.r),m=d*_-f*v,p=d*v+f*_;return Math.abs(m)<h.w/2+1&&Math.abs(p)<h.d/2+1})||Math.hypot(a-Vi[0],l-Vi[1])<8)continue;let u=ms.epic[Math.floor(s()*ms.epic.length)];Do("weapon",u,a,l,"epic"),r++}return r}function SM(i){for(let e of vn.slice())Uo(e);for(let e of i.loot_points||[]){let t=e.tier||"common",n=um(e.id),s=ms[t]&&ms[t].length?ms[t]:hh[t]||hh.common;if(n%10<7)Do("weapon",s[n%s.length],e.position[0],e.position[2],t);else{let r=s[(n>>3)%s.length];Do("ammo",yp(r)||"5.56",e.position[0],e.position[2],t)}}}var Fh={common:30,rare:45,epic:60},Mr=document.getElementById("lootbox"),Nh="";function bM(i){if(i.kind==="ammo"){let e=Fh[i.tier]||30;Si(i.id,e),gs("+"+$l(e)+" "+Bi[i.id].ar),Uo(i),Gi()}else Yl(i.id),Uo(i);Nh="",hm()}function hm(){if(!Mr)return;let i=vn.map(t=>({it:t,d:Math.hypot(t.m.position.x-re.x,t.m.position.z-re.z)})).filter(t=>t.d<4.5).sort((t,n)=>t.d-n.d).slice(0,4),e=i.map(t=>t.it.m.uuid).join("|");if(e!==Nh){if(Nh=e,!i.length){Mr.style.display="none",Mr.innerHTML="";return}Mr.style.display="block",Mr.innerHTML="";for(let{it:t,d:n}of i){let s=fn[t.id]||{ar:t.id,ammo:null},r=t.kind==="weapon"?s.ar+(s.ammo?" \xB7 "+(Bi[s.ammo]||{ar:""}).ar:""):"+"+$l(Fh[t.tier]||30)+" "+(Bi[t.id]||{ar:""}).ar,o=document.createElement("div");o.className="lrow";let a=document.createElement("span");a.textContent=r;let l=document.createElement("b");l.textContent=$l(Math.round(n*10)/10)+" \u0645",o.appendChild(a),o.appendChild(l);let c=u=>{u.preventDefault(),u.stopPropagation(),bM(t)};o.addEventListener("touchstart",c,{passive:!1}),o.addEventListener("mousedown",c),Mr.appendChild(o)}}}function wM(){for(let i of vn.slice()){let e=i.m.position.x-re.x,t=i.m.position.z-re.z;if(!(e*e+t*t>1.9*1.9))if(i.kind==="ammo"){let n=Fh[i.tier]||30;Si(i.id,n),gs("+"+$l(n)+" "+Bi[i.id].ar),Uo(i),Gi()}else{if(ue.slots.indexOf(null)<0)continue;Yl(i.id),Uo(i)}}}function Oh(){let i=performance.now();if(!ue.def||ue.reloading)return;if(ue.mag<=0){dn.dryFire(),Io();return}if(i<ue.next)return;let e=ue.def;ue.next=i+6e4/e.rpm,ue.mag--,dn.fire(ue.id,!1,ue.def.soundFire);let t=e.pellets||1,n=re.ads?.0035:.018,s=rn.getWorldPosition(new k),r=rn.getWorldDirection(new k);if(Ro()){let c=xr.dir({x:r.x,y:r.y,z:r.z});r.set(c.x,c.y,c.z).normalize()}let o=Zt.filter(c=>c.m.visible).map(c=>c.m),a=1e9;for(let c=0;c<t;c++){let u=r.clone();u.x+=(Math.random()-.5)*n*2,u.y+=(Math.random()-.5)*n*2,u.normalize();let h=null,d=Math.cos(3*Math.PI/180);for(let _ of o){let m=_.position.clone().sub(s).normalize().dot(r);m>d&&(d=m,h=_)}if(h){let _=h.position.clone().sub(s).normalize();u.lerp(_,.15).normalize()}Lo.set(s,u);let f=Lo.intersectObjects(o)[0];if(f){a=Math.min(a,f.distance);let _=Zt.find(m=>m.m===f.object),v=f.point.y>_.m.position.y+1.35;_.hp-=e.dmg*(v?e.hs||2:1),dn.hit(v),_.hp<=0&&(_.m.visible=!1,dn.kill(),gs("\u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629"))}}Lo.set(s,r);let l=Lo.intersectObjects(Wi,!1)[0];l&&l.distance<a&&dn.bullet(l.object.userData&&l.object.userData.kind||"concrete"),re.pitch=Math.min(1.4,re.pitch+(re.ads?.006:.012)),re.yaw+=(Math.random()-.5)*.003,Gi()}function TM(i,e){for(let t of Xi){let n=i-t.x,s=e-t.z,r=Math.cos(t.r),o=Math.sin(t.r),a=n*r-s*o,l=n*o+s*r;if(Math.abs(a)<t.w/2&&Math.abs(l)<t.d/2)return t.k||Ph}return Ph}var Ch=0,em=0;function dm(i){let e=performance.now(),t=re.x,n=re.z;Vp(i,{keys:ys,boxes:Xi,BND:jl}),Wp(e,Vi),re.dead||(re.firing&&Oh(),hm()),yM(i),re.dead||Bp([{id:"player",team:0,x:re.x,z:re.z,alive:!0}].concat(Zt.map((a,l)=>({id:"bot"+l,team:a.team,x:a.m.position.x,z:a.m.position.z,alive:!!a.m.visible}))));for(let a of vn)a.spin+=i*1.6,a.m.rotation.y=a.spin,a.m.position.y=.34+Math.sin(a.spin)*.06;Eh+=((re.ads?1:0)-Eh)*Math.min(1,i*11);let s=Eh;if(ht.position.lerpVectors(dM,sm,s),ht.rotation.set(_s.x+(xs.x-_s.x)*s,_s.y+(xs.y-_s.y)*s,_s.z+(xs.z-_s.z)*s),ht.scale.setScalar(Zp+(rm-Zp)*s),ue.reloading){let a=1-Math.max(0,(ue.reloadEnd-e)/(ue.reloadDur*1e3||1));ht.position.y-=.09*Math.sin(a*Math.PI),ht.rotation.z+=.35*Math.sin(a*Math.PI)}let r=Ro();ht&&(ht.visible=!r),r||(rn.fov=70-s*10,rn.updateProjectionMatrix()),rn.position.set(re.x,re.y,re.z),rn.rotation.set(re.pitch,re.yaw,0,"YXZ"),ec.position.set(re.x,0,re.z),Jt.position.set(re.x+38,70,re.z+26),Jt.target.position.set(re.x,0,re.z);let o=Math.hypot(re.x-t,re.z-n);if(o>0&&!re.dead){Ch+=o;let a=!!(ys.ShiftLeft||ys.ShiftRight);Ch>(a?2.1:1.7)&&(Ch=0,dn.step(TM(re.x,re.z),a))}try{let a=Op();a&&Yp&&(Yp.textContent=a.title||"",cM.textContent=a.main||"",uM.textContent=a.sub&&a.sub!==a.main?a.sub:"")}catch{}(re.ads?1:0)!==em&&(em=re.ads?1:0,dn.ads(ue.id,!!re.ads),re.ads&&ue.def&&(ue.def.tier>=2||["sniper","kar98k","m24","awm","sks","mini14","mk14"].includes(ue.id))?gr("4x"):_r())}function Bh(){ch(),pp(),gp(_p)}addEventListener("pointerdown",Bh,{once:!0});addEventListener("touchstart",Bh,{once:!0,passive:!0});addEventListener("keydown",Bh,{once:!0});addEventListener("touchstart",i=>{i.target&&i.target.closest&&i.target.closest(".btn,.row,#gear")&&dn.ui("click")},{capture:!0,passive:!0});addEventListener("mousedown",i=>{i.target&&i.target.closest&&i.target.closest(".btn,.row,#gear")&&dn.ui("click")},{capture:!0});addEventListener("keydown",i=>{ys[i.code]=1,i.code==="KeyR"&&Io(),(i.code==="KeyQ"||i.code==="Digit1"||i.code==="Digit2")&&Zl()});addEventListener("keyup",i=>ys[i.code]=0);Jl.addEventListener("click",()=>Jl.requestPointerLock&&Jl.requestPointerLock());addEventListener("mousemove",i=>{if(document.pointerLockElement){let e=re.ads?.0016:.0022;re.yaw-=i.movementX*e,re.pitch=Math.max(-1.4,Math.min(1.4,re.pitch-i.movementY*e))}});addEventListener("mousedown",i=>{i.button==0&&(re.firing=1),i.button==2&&(re.ads=1)});addEventListener("mouseup",i=>{i.button==0&&(re.firing=0),i.button==2&&(re.ads=0)});addEventListener("contextmenu",i=>i.preventDefault());var tc=(()=>{try{return localStorage.getItem("maydan_gfx")||"mid"}catch{return"mid"}})(),EM={high:1.5,mid:1,low:.75};function fm(i){tc=i;try{localStorage.setItem("maydan_gfx",i)}catch{}ti.shadowMap.enabled=i!=="low",Jt.castShadow=i!=="low",_t.fog.near=i==="low"?70:120,_t.fog.far=i==="low"?260:420;for(let t of Wi)t.castShadow=i!=="low",t.receiveShadow=i!=="low";ti.shadowMap.needsUpdate=!0;let e=document.querySelectorAll("#set .q");for(let t of e)t.classList.toggle("on",t.dataset.q===i);nc()}window.__GFX=()=>tc;window.__SC=_h;window.__DMG=Wl;(function(){let i=document.getElementById("set"),e=document.getElementById("setbtn"),t=document.getElementById("setclose");if(!(!i||!e)){e.addEventListener("click",()=>{i.style.display="flex",dn.ui("menu_open")}),t&&t.addEventListener("click",()=>{i.style.display="none",dn.ui("menu_close")});for(let n of i.querySelectorAll(".q"))n.addEventListener("click",()=>{fm(n.dataset.q),dn.ui("tab")})}})();function nc(){let i=EM[tc]||1,e=Math.min(devicePixelRatio||1,i);ti.setPixelRatio(e),ti.setSize(innerWidth,innerHeight),rn.aspect=innerWidth/innerHeight,rn.updateProjectionMatrix()}addEventListener("resize",nc);addEventListener("orientationchange",()=>setTimeout(nc,250));nc();dp(re,ys,Oh,Io,Zl);var tm=performance.now();Mi("scopes",{init(i){kl({camera:i.camera,weapon:i.W,opticBase:"assets/"})},update(i){Hl(i)}});Object.assign(dh,{scene:_t,camera:rn,renderer:ti,sun:Jt,sky:ec,P:re,W:ue,keys:ys,boxes:Xi,worldMeshes:Wi,bots:Zt,loot:vn,ray:Lo,audio:null,strings:null});bp(dh);Up({register:(i,e)=>Mi(i,e),t:ur,player:{damage:i=>Wl(i)},hud:{setTimer(){},setScore(){},toast:i=>gs(i)},entities:()=>[{id:"player",team:0,x:re.x,z:re.z,alive:!re.dead}].concat(Zt.map((i,e)=>({id:"bot"+e,team:i.team,x:i.m.position.x,z:i.m.position.z,alive:!!i.m.visible})))});function pm(i){let e=Math.min(.05,(i-tm)/1e3);tm=i,dm(e),wp(e,i),ti.render(_t,rn),requestAnimationFrame(pm)}var Sr={map:null,wpn:null,err:null};(async()=>{try{Si("5.56",90),Si("7.62",60),Si("9mm",60),Si("45",30),Si("12g",12),Sr.map=await lm("map_arena_yard"),ue.slots[0]="m416",ue.mags[0]=fn.m416.mag,await Kl(0,!0),Sr.wpn=ue.id,document.title="ready",Hi&&(Hi.style.display="none")}catch(i){Sr.err=String(i&&i.message||i),document.title="err:"+Sr.err,Hi&&(Hi.style.display="flex",Hi.textContent=`\u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644:
`+Sr.err)}})();window.onerror=i=>{Hi&&Hi.style.display!=="none"&&(Hi.textContent="\u062E\u0637\u0623: "+i)};window.__T={loadMap:lm,setWeapon:am,P:re,W:ue,loot:vn,dbg:()=>{ht.updateMatrixWorld(!0);let i=t=>{let n=new k().fromArray(t).applyMatrix4(ht.matrixWorld).project(rn);return[+n.x.toFixed(3),+n.y.toFixed(3)]},e=No&&No[ue.id];return{id:ue.id,pos:ht.position.toArray().map(t=>+t.toFixed(2)),rot:[+ht.rotation.x.toFixed(2),+ht.rotation.y.toFixed(2),+ht.rotation.z.toFixed(2)],scale:+ht.scale.x.toFixed(2),rear:i(e.rear_sight_point),front:i(e.front_sight_point),muzzle:i(e.muzzle_point),stock:[0,0,e.bbox.max[2]]}},step:(i,e)=>{for(let t=0;t<i;t++)dm(e);ti.render(_t,rn)},proj:()=>{let i=e=>{let t=e.clone().applyMatrix4(ht.matrixWorld).project(rn);return[t.x,t.y]};return ht.updateMatrixWorld(!0),{rear:i(Ql),front:i(Uh)}},shoot:Oh,reload:Io,switchSlot:Zl,takeWeapon:Yl,giveAmmo:Si,pickup:wM,addLoot:Do,bots:Zt,setBots:(i,e)=>xM(i,e),botsState:()=>Zt.map(i=>({n:i.name,team:i.team,hp:i.hp,vis:i.m.visible,pos:[+i.m.position.x.toFixed(1),+i.m.position.z.toFixed(1)]})),state:()=>({id:ue.id,mag:ue.mag,mags:ue.mags.slice(),reserve:ue.reserve,slots:ue.slots.slice(),slot:ue.slot,loot:vn.length,pos:[+re.x.toFixed(2),+re.z.toFixed(2)],reloading:!!ue.reloading})};window.__T.loadGLB=(i,e,t)=>new Promise(n=>new cr().load(i,s=>{s.scene.position.set(e,0,t),_t.add(s.scene),n(s.scene.children.length)}));window.__BOOT=()=>Sr;requestAnimationFrame(pm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
