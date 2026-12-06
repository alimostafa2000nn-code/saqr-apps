(()=>{var b0=Object.defineProperty;var w0=(n,e)=>{for(var t in e)b0(n,t,{get:e[t],enumerable:!0})};var nm=0,Td=1,im=2;var va=1,to=2,no=3,Mi=0,Zt=1,Jn=2,rr=0,io=1,Ed=2,Ad=3,Rd=4,sm=5;var or=100,rm=101,om=102,am=103,lm=104,cm=200,um=201,dm=202,hm=203,Cd=204,Id=205,fm=206,pm=207,mm=208,gm=209,_m=210,xm=211,ym=212,vm=213,Mm=214,Ol=0,zl=1,kl=2,zr=3,Bl=4,Hl=5,Gl=6,Vl=7,Ma=0,Sm=1,bm=2,Si=0,Pd=1,Ld=2,Dd=3,Sa=4,Nd=5,Ud=6,Fd=7,hd="attached",wm="detached",Od=300,ar=301,so=302,ac=303,lc=304,Kn=1e3,qn=1001,kr=1002,Ut=1003,cc=1004;var lr=1005;var Yt=1006,ro=1007;var $n=1008;var Dn=1009,zd=1010,kd=1011,oo=1012,uc=1013,li=1014,Hn=1015,ci=1016,dc=1017,hc=1018,cr=1020,Bd=35902,Hd=35899,Gd=1021,Vd=1022,jn=1023,Wi=1026,es=1027,fc=1028,pc=1029,Es=1030,mc=1031;var gc=1033,ba=33776,wa=33777,Ta=33778,Ea=33779,_c=35840,xc=35841,yc=35842,vc=35843,Mc=36196,Sc=37492,bc=37496,wc=37488,Tc=37489,Aa=37490,Ec=37491,Ac=37808,Rc=37809,Cc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Nc=37815,Uc=37816,Fc=37817,Oc=37818,zc=37819,kc=37820,Bc=37821,Hc=36492,Gc=36494,Vc=36495,Wc=36283,Xc=36284,Ra=36285,qc=36286;var Zs=2300,Js=2301,Ul=2302,fd=2303,pd=2400,md=2401,gd=2402,Tm=2500;var Wd=0,Ca=1,ao=2,Em=3200;var lo=0,Am=1,ts="",Nt="srgb",vn="srgb-linear",Ko="linear",ct="srgb";var Fl=7680;var Rm=519,Cm=512,Im=513,Pm=514,Xd=515,Lm=516,Dm=517,qd=518,Yd=519,Kd=35044;var Zd="300 es",Yn=2e3,Br=2001;function T0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function E0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nm(){let n=Hr("canvas");return n.style.display="block",n}var hp={},Gr=null;function Zo(...n){let e="THREE."+n.shift();Gr?Gr("log",e,...n):console.log(e,...n)}function Um(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Um(n);let e="THREE."+n.shift();if(Gr)Gr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function He(...n){n=Um(n);let e="THREE."+n.shift();if(Gr)Gr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ks(...n){let e=n.join(" ");e in hp||(hp[e]=!0,Ue(...n))}function Fm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Om={[Ol]:Ol,[kl]:Gl,[Bl]:Bl,[zr]:Hl,[zl]:zl,[Gl]:kl,[Vl]:Vl,[Hl]:zr},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fp=1234567,qo=Math.PI/180,$s=180/Math.PI;function bi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Jd(n,e){return(n%e+e)%e}function A0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function R0(n,e,t){return n!==e?(t-n)/(e-n):0}function Yo(n,e,t){return(1-t)*n+t*e}function C0(n,e,t,i){return Yo(n,e,1-Math.exp(-t*i))}function I0(n,e=1){return e-Math.abs(Jd(n,e*2)-e)}function P0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function L0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function D0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function N0(n,e){return n+Math.random()*(e-n)}function U0(n){return n*(.5-Math.random())}function F0(n){n!==void 0&&(fp=n);let e=fp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O0(n){return n*qo}function z0(n){return n*$s}function k0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function B0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $d(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function H0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*u,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(n,e){if(e.constructor===Float32Array)return n;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qd(n,e){if(e.constructor===Float32Array)return n;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Kc={DEG2RAD:qo,RAD2DEG:$s,generateUUID:bi,clamp:et,euclideanModulo:Jd,mapLinear:A0,inverseLerp:R0,lerp:Yo,damp:C0,pingpong:I0,smoothstep:P0,smootherstep:L0,randInt:D0,randFloat:N0,randFloatSpread:U0,seededRandom:F0,degToRad:O0,radToDeg:z0,isPowerOfTwo:k0,ceilPowerOfTwo:B0,floorPowerOfTwo:$d,setQuaternionFromProperEuler:H0,normalize:Qd,denormalize:jd},ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*v;m<0&&(h=-h,f=-f,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let S=Math.acos(m),R=Math.sin(S);p=Math.sin(p*S)/R,a=Math.sin(a*S)/R,l=l*p+h*a,c=c*p+f*a,u=u*p+g*a,d=d*p+v*a}else{l=l*p+h*a,c=c*p+f*a,u=u*p+g*a,d=d*p+v*a;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hu=new z,pp=new Mn,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],S=s[1],R=s[4],b=s[7],A=s[2],E=s[5],x=s[8];return r[0]=o*v+a*S+l*A,r[3]=o*m+a*R+l*E,r[6]=o*p+a*b+l*x,r[1]=c*v+u*S+d*A,r[4]=c*m+u*R+d*E,r[7]=c*p+u*b+d*x,r[2]=h*v+f*S+g*A,r[5]=h*m+f*R+g*E,r[8]=h*p+f*b+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gu=new We,mp=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){let n={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vn]:{primaries:e,whitePoint:i,transfer:Ko,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var $e=G0();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yr,Wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yr===void 0&&(yr=Hr("canvas")),yr.width=e.width,yr.height=e.height;let s=yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=yr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vu(s[o].image)):r.push(Vu(s[o]))}else r=Vu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Vu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var W0=0,Wu=new z,Kt=class n extends xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qn,s=qn,r=Yt,o=$n,a=jn,l=Dn,c=n.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=bi(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Od;Kt.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,b=(f+1)/2,A=(p+1)/2,E=(u+h)/4,x=(d+v)/4,T=(g+m)/4;return R>b&&R>A?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=E/i,r=x/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=T/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-v)/S,this.z=(h-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Jo=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,d,h,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,f,g,v,m)}set(e,t,i,s,r,o,a,l,c,u,d,h,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,q0)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ps.crossVectors(i,On),ps.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ps.crossVectors(i,On)),ps.normalize(),al.crossVectors(On,ps),s[0]=ps.x,s[4]=al.x,s[8]=On.x,s[1]=ps.y,s[5]=al.y,s[9]=On.y,s[2]=ps.z,s[6]=al.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],S=i[3],R=i[7],b=i[11],A=i[15],E=s[0],x=s[4],T=s[8],I=s[12],C=s[1],D=s[5],G=s[9],Y=s[13],U=s[2],J=s[6],ee=s[10],Z=s[14],ce=s[3],$=s[7],re=s[11],le=s[15];return r[0]=o*E+a*C+l*U+c*ce,r[4]=o*x+a*D+l*J+c*$,r[8]=o*T+a*G+l*ee+c*re,r[12]=o*I+a*Y+l*Z+c*le,r[1]=u*E+d*C+h*U+f*ce,r[5]=u*x+d*D+h*J+f*$,r[9]=u*T+d*G+h*ee+f*re,r[13]=u*I+d*Y+h*Z+f*le,r[2]=g*E+v*C+m*U+p*ce,r[6]=g*x+v*D+m*J+p*$,r[10]=g*T+v*G+m*ee+p*re,r[14]=g*I+v*Y+m*Z+p*le,r[3]=S*E+R*C+b*U+A*ce,r[7]=S*x+R*D+b*J+A*$,r[11]=S*T+R*G+b*ee+A*re,r[15]=S*I+R*Y+b*Z+A*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],S=l*f-c*h,R=a*f-c*d,b=a*h-l*d,A=o*f-c*u,E=o*h-l*u,x=o*d-a*u;return t*(v*S-m*R+p*b)-i*(g*S-m*A+p*E)+s*(g*R-v*A+p*x)-r*(g*b-v*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],S=t*a-i*o,R=t*l-s*o,b=t*c-r*o,A=i*l-s*a,E=i*c-r*a,x=s*c-r*l,T=u*v-d*g,I=u*m-h*g,C=u*p-f*g,D=d*m-h*v,G=d*p-f*v,Y=h*p-f*m,U=S*Y-R*G+b*D+A*C-E*I+x*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/U;return e[0]=(a*Y-l*G+c*D)*J,e[1]=(s*G-i*Y-r*D)*J,e[2]=(v*x-m*E+p*A)*J,e[3]=(h*E-d*x-f*A)*J,e[4]=(l*C-o*Y-c*I)*J,e[5]=(t*Y-s*C+r*I)*J,e[6]=(m*b-g*x-p*R)*J,e[7]=(u*x-h*b+f*R)*J,e[8]=(o*G-a*C+c*T)*J,e[9]=(i*C-t*G-r*T)*J,e[10]=(g*E-v*b+p*S)*J,e[11]=(d*b-u*E-f*S)*J,e[12]=(a*I-o*D-l*T)*J,e[13]=(t*D-i*I+s*T)*J,e[14]=(v*R-g*A-m*S)*J,e[15]=(u*A-d*R+h*S)*J,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,v=o*u,m=o*d,p=a*d,S=l*c,R=l*u,b=l*d,A=i.x,E=i.y,x=i.z;return s[0]=(1-(v+p))*A,s[1]=(f+b)*A,s[2]=(g-R)*A,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(h+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+R)*x,s[9]=(m-S)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,u=1/a,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,t.setFromRotationMatrix(ii),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Yn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Br)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Yn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Yn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Br)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vr=new z,ii=new Xe,X0=new z(0,0,0),q0=new z(1,1,1),ps=new z,al=new z,On=new z,_p=new Xe,xp=new Mn,Sn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _p.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_p,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xp.setFromEuler(this),this.setFromQuaternion(xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y0=0,yp=new z,Mr=new Mn,Fi=new Xe,ll=new z,No=new z,K0=new z,Z0=new Mn,vp=new z(1,0,0),Mp=new z(0,1,0),Sp=new z(0,0,1),bp={type:"added"},J0={type:"removed"},Sr={type:"childadded",child:null},Xu={type:"childremoved",child:null},St=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Sn,i=new Mn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new We}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(vp,e)}rotateY(e){return this.rotateOnAxis(Mp,e)}rotateZ(e){return this.rotateOnAxis(Sp,e)}translateOnAxis(e,t){return yp.copy(e).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vp,e)}translateY(e){return this.translateOnAxis(Mp,e)}translateZ(e){return this.translateOnAxis(Sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ll.copy(e):ll.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(No,ll,this.up):Fi.lookAt(ll,No,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Fi),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bp),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bp),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,K0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new z(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},cl={h:0,s:0,l:0};function qu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=Jd(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=qu(o,r,e+1/3),this.g=qu(o,r,e),this.b=qu(o,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=zm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return $e.workingToColorSpace(pn.copy(this),e),Math.round(et(pn.r*255,0,255))*65536+Math.round(et(pn.g*255,0,255))*256+Math.round(et(pn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(pn.copy(this),t);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Nt){$e.workingToColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,s=pn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(cl);let i=Yo(ms.h,cl.h,t),s=Yo(ms.s,cl.s,t),r=Yo(ms.l,cl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ee;Ee.NAMES=zm;var qr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},$o=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},jo=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new z,Oi=new z,Yu=new z,zi=new z,br=new z,wr=new z,wp=new z,Ku=new z,Zu=new z,Ju=new z,$u=new ht,ju=new ht,Qu=new ht,Gi=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){si.subVectors(s,t),Oi.subVectors(i,t),Yu.subVectors(e,t);let o=si.dot(si),a=si.dot(Oi),l=si.dot(Yu),c=Oi.dot(Oi),u=Oi.dot(Yu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return $u.setScalar(0),ju.setScalar(0),Qu.setScalar(0),$u.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,i),Qu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($u,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(e,t,i,s){return si.subVectors(i,t),Oi.subVectors(e,t),si.cross(Oi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),si.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,i),wr.subVectors(r,i),Ku.subVectors(e,i);let l=br.dot(Ku),c=wr.dot(Ku);if(l<=0&&c<=0)return t.copy(i);Zu.subVectors(e,s);let u=br.dot(Zu),d=wr.dot(Zu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(br,o);Ju.subVectors(e,r);let f=br.dot(Ju),g=wr.dot(Ju);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(wr,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return wp.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(wp,a);let p=1/(m+v+h);return o=v*p,a=h*p,t.copy(i).addScaledVector(br,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ul.copy(i.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uo),dl.subVectors(this.max,Uo),Tr.subVectors(e.a,Uo),Er.subVectors(e.b,Uo),Ar.subVectors(e.c,Uo),gs.subVectors(Er,Tr),_s.subVectors(Ar,Er),Ws.subVectors(Tr,Ar);let t=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Ws.z,Ws.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Ws.z,0,-Ws.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Ws.y,Ws.x,0];return!ed(t,Tr,Er,Ar,dl)||(t=[1,0,0,0,1,0,0,0,1],!ed(t,Tr,Er,Ar,dl))?!1:(hl.crossVectors(gs,_s),t=[hl.x,hl.y,hl.z],ed(t,Tr,Er,Ar,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new z,new z,new z,new z,new z,new z,new z,new z],ri=new z,ul=new Bn,Tr=new z,Er=new z,Ar=new z,gs=new z,_s=new z,Ws=new z,Uo=new z,dl=new z,hl=new z,Xs=new z;function ed(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xs.fromArray(n,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=e.dot(Xs),c=t.dot(Xs),u=i.dot(Xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ht=new z,fl=new ke,j0=0,qt=class extends xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}};var Qo=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ea=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Q0=new Bn,Fo=new z,td=new z,In=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Q0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);let t=Fo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Fo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(td)),this.expandByPoint(Fo.copy(e.center).sub(td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ex=0,Xn=new Xe,nd=new St,Rr=new z,zn=new Bn,Oo=new Bn,sn=new z,Ft=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(T0(e)?ea:Qo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(zn.min,Oo.min),zn.expandByPoint(sn),sn.addVectors(zn.max,Oo.max),zn.expandByPoint(sn)):(zn.expandByPoint(Oo.min),zn.expandByPoint(Oo.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),sn.add(Rr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;let u=new z,d=new z,h=new z,f=new ke,g=new ke,v=new ke,m=new z,p=new z;function S(I,C,D){c[I]=c[C]=c[D]=1,u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let G=1/(g.x*v.y-v.x*g.y);isFinite(G)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(G),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(G),a[I].add(m),a[C].add(m),a[D].add(m),l[I].add(p),l[C].add(p),l[D].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let I=0,C=R.length;I<C;++I){let D=R[I],G=D.start,Y=D.count;for(let U=G,J=G+Y;U<J;U+=3)S(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new z,A=new z,E=new z,x=new z;function T(I){E.fromBufferAttribute(s,I),x.copy(E);let C=a[I];b.copy(C),b.sub(E.multiplyScalar(E.dot(C))).normalize(),A.crossVectors(x,C);let G=A.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,G)}for(let I=0,C=i.count;I<C;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new qt(h,u,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kd,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Tp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=bi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var yn=new z,vs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Yc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.data.array)}},id=new z,tx=new z,nx=new We,oi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=id.subVectors(i,t).cross(tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||nx.getNormalMatrix(e),s=this.coplanarPoint(id).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ix=0,ln=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=io,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=Id,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yr=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cr,zo=new z,Ir=new z,Pr=new z,Lr=new ke,ko=new ke,km=new Xe,pl=new z,Bo=new z,ml=new z,Ep=new ke,sd=new ke,Ap=new ke,ta=class extends St{constructor(e=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new js(t,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new vs(i,3,0,!1)),Cr.setAttribute("uv",new vs(i,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),km.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;gl(pl.set(-.5,-.5,0),Pr,o,Ir,s,r),gl(Bo.set(.5,-.5,0),Pr,o,Ir,s,r),gl(ml.set(.5,.5,0),Pr,o,Ir,s,r),Ep.set(0,0),sd.set(1,0),Ap.set(1,1);let a=e.ray.intersectTriangle(pl,Bo,ml,!1,zo);if(a===null&&(gl(Bo.set(-.5,.5,0),Pr,o,Ir,s,r),sd.set(0,1),a=e.ray.intersectTriangle(pl,ml,Bo,!1,zo),a===null))return;let l=e.ray.origin.distanceTo(zo);l<e.near||l>e.far||t.push({distance:l,point:zo.clone(),uv:Gi.getInterpolation(zo,pl,Bo,ml,Ep,sd,Ap,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function gl(n,e,t,i,s,r){Lr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ko.x=r*Lr.x-s*Lr.y,ko.y=s*Lr.x+r*Lr.y):ko.copy(Lr),n.copy(e),n.x+=ko.x,n.y+=ko.y,n.applyMatrix4(km)}var Bi=new z,rd=new z,_l=new z,xl=new z,Ms=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rd.copy(e).add(t).multiplyScalar(.5),_l.copy(t).sub(e).normalize(),xl.copy(this.origin).sub(rd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_l),a=xl.dot(this.direction),l=-xl.dot(_l),c=xl.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rd).addScaledVector(_l,h),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=i.x-o.x,S=i.y-o.y,R=i.z-o.z,b=Math.abs(l),A=Math.abs(c),E=Math.abs(u),x,T,I,C,D,G,Y,U,J,ee,Z,ce;if(b>=A&&b>=E?(I=l,G=d,J=g,ce=p,l>=0?(x=c,T=u,C=h,D=f,Y=v,U=m,ee=S,Z=R):(x=u,T=c,C=f,D=h,Y=m,U=v,ee=R,Z=S)):A>=E?(I=c,G=h,J=v,ce=S,c>=0?(x=u,T=l,C=f,D=d,Y=m,U=g,ee=R,Z=p):(x=l,T=u,C=d,D=f,Y=g,U=m,ee=p,Z=R)):(I=u,G=f,J=m,ce=R,u>=0?(x=l,T=c,C=d,D=h,Y=g,U=v,ee=p,Z=S):(x=c,T=l,C=h,D=d,Y=v,U=g,ee=S,Z=p)),I===0)return null;let $=x/I,re=T/I,le=1/I,De=C-$*G,Ge=D-re*G,te=Y-$*J,Se=U-re*J,Re=ee-$*ce,Fe=Z-re*ce,pe=Re*Se-Fe*te,Ve=De*Fe-Ge*Re,It=te*Ge-Se*De;if(s){if(pe<0||Ve<0||It<0)return null}else if((pe<0||Ve<0||It<0)&&(pe>0||Ve>0||It>0))return null;let Be=pe+Ve+It;if(Be===0)return null;let at=le*(pe*G+Ve*J+It*ce);return(Be>0?at<0:at>0)?null:this.at(at/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rp=new Xe,qs=new Ms,yl=new In,Cp=new z,vl=new z,Ml=new z,Sl=new z,od=new z,bl=new z,Ip=new z,wl=new z,st=class extends St{constructor(e=new Ft,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(od.fromBufferAttribute(d,e),o?bl.addScaledVector(od,u):bl.addScaledVector(od.sub(t),u))}t.add(bl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(yl.containsPoint(qs.origin)===!1&&(qs.intersectSphere(yl,Cp)===null||qs.origin.distanceToSquared(Cp)>(e.far-e.near)**2))&&(Rp.copy(r).invert(),qs.copy(e.ray).applyMatrix4(Rp),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),R=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,A=R;b<A;b+=3){let E=a.getX(b),x=a.getX(b+1),T=a.getX(b+2);s=Tl(this,p,e,i,c,u,d,E,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let S=a.getX(m),R=a.getX(m+1),b=a.getX(m+2);s=Tl(this,o,e,i,c,u,d,S,R,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),R=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,A=R;b<A;b+=3){let E=b,x=b+1,T=b+2;s=Tl(this,p,e,i,c,u,d,E,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let S=m,R=m+1,b=m+2;s=Tl(this,o,e,i,c,u,d,S,R,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sx(n,e,t,i,s,r,o,a){let l;if(e.side===Zt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Mi,a),l===null)return null;wl.copy(a),wl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:n}}function Tl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,vl),n.getVertexPosition(l,Ml),n.getVertexPosition(c,Sl);let u=sx(n,e,t,i,vl,Ml,Sl,Ip);if(u){let d=new z;Gi.getBarycoord(Ip,vl,Ml,Sl,d),s&&(u.uv=Gi.getInterpolatedAttribute(s,a,l,c,d,new ke)),r&&(u.uv1=Gi.getInterpolatedAttribute(r,a,l,c,d,new ke)),o&&(u.normal=Gi.getInterpolatedAttribute(o,a,l,c,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new z,materialIndex:0};Gi.getNormal(vl,Ml,Sl,h.normal),u.face=h,u.barycoord=d}return u}var Ho=new ht,Pp=new ht,Lp=new ht,rx=new ht,Dp=new Xe,El=new z,ad=new In,Np=new Xe,ld=new Ms,na=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hd,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,El),this.boundingBox.expandByPoint(El)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,El),this.boundingSphere.expandByPoint(El)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ad.copy(this.boundingSphere),ad.applyMatrix4(s),e.ray.intersectsSphere(ad)!==!1&&(Np.copy(s).invert(),ld.copy(e.ray).applyMatrix4(Np),!(this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ld)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Pp.fromBufferAttribute(s.attributes.skinIndex,e),Lp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ho.copy(t),t.set(0,0,0,0)):(Ho.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ho.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Lp.getComponent(r);if(o!==0){let a=Pp.getComponent(r);Dp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(rx.copy(Ho).applyMatrix4(Dp),o)}}return t.isVector4&&(t.w=Ho.w),t.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends Kt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ut,u=Ut,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Up=new Xe,ox=new Xe,ia=class n{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Xe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ox;Up.multiplyMatrices(a,t[r]),Up.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Zr(t,e,e,jn,Hn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ue("Skeleton: No bone found with UUID:",r),o=new Kr),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Xi=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new Xe,Fp=new Xe,Al=[],Op=new Bn,ax=new Xe,Go=new st,Vo=new In,sa=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ax)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Op.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Vo.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(i),e.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Fp.multiplyMatrices(i,Dr),Go.matrixWorld=Fp,Go.raycast(e,Al);for(let o=0,a=Al.length;o<a;o++){let l=Al[o];l.instanceId=r,l.object=this,t.push(l)}Al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,fc,Hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ys=new In,lx=new ke(.5,.5),Rl=new z,Ss=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],S=r[12],R=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,p-g,A-S).normalize(),s[1].setComponents(c+o,f+u,p+g,A+S).normalize(),s[2].setComponents(c+a,f+d,p+v,A+R).normalize(),s[3].setComponents(c-a,f-d,p-v,A-R).normalize(),i)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,f-h,p-m,A-b).normalize();else if(s[4].setComponents(c-l,f-h,p-m,A-b).normalize(),t===Yn)s[5].setComponents(c+l,f+h,p+m,A+b).normalize();else if(t===Br)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=lx.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Rl.x=s.normal.x>0?e.max.x:e.min.x,Rl.y=s.normal.y>0?e.max.y:e.min.y,Rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zp=new Xe,Yl=class n{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ss),i[s].setFromProjectionMatrix(zp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ss),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Jr=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new z,Zl=new z,kp=new Xe,Wo=new Ms,Cl=new In,cd=new z,Bp=new z,Qs=class extends St{constructor(e=new Ft,t=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),Zl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Kl.distanceTo(Zl);e.setAttribute("lineDistance",new yt(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;kp.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(kp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=u.getX(v),S=u.getX(v+1),R=Il(this,e,Wo,l,p,S,v);R&&t.push(R)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(f),p=Il(this,e,Wo,l,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=Il(this,e,Wo,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Il(this,e,Wo,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Il(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Kl.fromBufferAttribute(a,s),Zl.fromBufferAttribute(a,r),t.distanceSqToSegment(Kl,Zl,cd,Bp)>i)return;cd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(cd);if(!(c<e.near||c>e.far))return{distance:c,point:Bp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Hp=new z,Gp=new z,ra=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Hp.fromBufferAttribute(t,s),Gp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hp.distanceTo(Gp);e.setAttribute("lineDistance",new yt(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oa=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bs=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vp=new Xe,_d=new Ms,Pl=new In,Ll=new z,er=class extends St{constructor(e=new Ft,t=new bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;Vp.copy(s).invert(),_d.copy(e.ray).applyMatrix4(Vp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,v=f;g<v;g++){let m=c.getX(g);Ll.fromBufferAttribute(d,m),Wp(Ll,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,v=f;g<v;g++)Ll.fromBufferAttribute(d,g),Wp(Ll,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wp(n,e,t,i,s,r,o){let a=_d.distanceSqToPoint(n);if(a<t){let l=new z;_d.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var aa=class extends Kt{constructor(e=[],t=ar,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends Kt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Kt{constructor(e,t,i=li,s,r,o,a=Ut,l=Ut,c,u=Wi,d=1){if(u!==Wi&&u!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends Yi{constructor(e,t=li,i=ar,s,r,o=Ut,a=Ut,l,c=Wi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bn=class n extends Ft{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function g(v,m,p,S,R,b,A,E,x,T,I){let C=b/x,D=A/T,G=b/2,Y=A/2,U=E/2,J=x+1,ee=T+1,Z=0,ce=0,$=new z;for(let re=0;re<ee;re++){let le=re*D-Y;for(let De=0;De<J;De++){let Ge=De*C-G;$[v]=Ge*S,$[m]=le*R,$[p]=U,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[p]=E>0?1:-1,u.push($.x,$.y,$.z),d.push(De/x),d.push(1-re/T),Z+=1}}for(let re=0;re<T;re++)for(let le=0;le<x;le++){let De=h+le+J*re,Ge=h+le+J*(re+1),te=h+(le+1)+J*(re+1),Se=h+(le+1)+J*re;l.push(De,Ge,Se),l.push(Ge,te,Se),ce+=6}a.addGroup(f,ce,I),f+=ce,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$r=class n extends Ft{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=i*2+r,v=s+1,m=new z,p=new z;for(let S=0;S<=g;S++){let R=0,b=0,A=0,E=0;if(S<=i){let I=S/i,C=I*Math.PI/2;b=-u-e*Math.cos(C),A=e*Math.sin(C),E=-e*Math.cos(C),R=I*d}else if(S<=i+r){let I=(S-i)/r;b=-u+I*t,A=e,E=0,R=d+I*h}else{let I=(S-i-r)/i,C=I*Math.PI/2;b=u+e*Math.sin(C),A=e*Math.cos(C),E=e*Math.sin(C),R=d+h+I*d}let x=Math.max(0,Math.min(1,R/f)),T=0;S===0?T=.5/s:S===g&&(T=-.5/s);for(let I=0;I<=s;I++){let C=I/s,D=C*Math.PI*2,G=Math.sin(D),Y=Math.cos(D);p.x=-A*Y,p.y=b,p.z=A*G,a.push(p.x,p.y,p.z),m.set(-A*Y,E,A*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+T,x)}if(S>0){let I=(S-1)*v;for(let C=0;C<s;C++){let D=I+C,G=I+C+1,Y=S*v+C,U=S*v+C+1;o.push(D,G,Y),o.push(G,U,Y)}}}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var tr=class n extends Ft{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],m=i/2,p=0;S(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function S(){let b=new z,A=new z,E=0,x=(t-e)/i;for(let T=0;T<=r;T++){let I=[],C=T/r,D=C*(t-e)+e;for(let G=0;G<=s;G++){let Y=G/s,U=Y*l+a,J=Math.sin(U),ee=Math.cos(U);A.x=D*J,A.y=-C*i+m,A.z=D*ee,d.push(A.x,A.y,A.z),b.set(J,x,ee).normalize(),h.push(b.x,b.y,b.z),f.push(Y,1-C),I.push(g++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let C=v[I][T],D=v[I+1][T],G=v[I+1][T+1],Y=v[I][T+1];(e>0||I!==0)&&(u.push(C,D,Y),E+=3),(t>0||I!==r-1)&&(u.push(D,G,Y),E+=3)}c.addGroup(p,E,0),p+=E}function R(b){let A=g,E=new ke,x=new z,T=0,I=b===!0?e:t,C=b===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),g++;let D=g;for(let G=0;G<=s;G++){let U=G/s*l+a,J=Math.cos(U),ee=Math.sin(U);x.x=I*ee,x.y=m*C,x.z=I*J,d.push(x.x,x.y,x.z),h.push(0,C,0),E.x=J*.5+.5,E.y=ee*.5*C+.5,f.push(E.x,E.y),g++}for(let G=0;G<s;G++){let Y=A+G,U=D+G;b===!0?u.push(U,U+1,Y):u.push(U+1,U,Y),T+=3}c.addGroup(p,T,b===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nr=class n extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let S=p*h-o;for(let R=0;R<c;R++){let b=R*d-r;g.push(b,-S,0),v.push(0,0,1),m.push(R/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let R=S+c*p,b=S+c*(p+1),A=S+1+c*(p+1),E=S+1+c*p;f.push(R,b,E),f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ki=class n extends Ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new z,h=new z,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let S=[],R=p/i,b=o+R*a,A=e*Math.cos(b),E=Math.sqrt(e*e-A*A),x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,C=s+I*r;d.x=-E*Math.cos(C),d.y=A,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(I+x,1-R),S.push(c++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let R=u[p][S+1],b=u[p][S],A=u[p+1][S],E=u[p+1][S+1];(p!==0||o>0)&&f.push(R,b,E),(p!==i-1||l<Math.PI)&&f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Xp(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Xp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function Xp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function eh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Bm={clone:ur,merge:mn},ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=cx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jl=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ua=class extends ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ee(16777215),this.specular=new Ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gt=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$l=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function hx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function qp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function fx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var yi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends yi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case md:r=e,a=2*t-i;break;case gd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case md:o=e,l=2*i-t;break;case gd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-h*m+2*h*v-h*g,S=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,R=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+S*o[c+A]+R*o[l+A]+b*o[d+A];return r}},ec=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},tc=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends yi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],p=f*h+g*2,S=d[p],R=d[p+1],b=e*h+g*2,A=u[b],E=u[b+1],x=mx(i,t,S,A,s);r[g]=Hm(x,v,R,E,m)}return r}};function Hm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function px(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function mx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Hm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=px(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xo(e.settings)&&(i.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case Ul:t=this.InterpolantFactoryMethodSmooth;break;case fd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return Ul;case this.InterpolantFactoryMethodBezier:return fd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xo(this.settings)&&(Yp(this.settings.inTangents,e),Yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xo(this.settings)&&(Kp(this.settings.inTangents,e),Kp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){He("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&E0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ul,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Kp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Js;var Zi=class extends Ln{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Zs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};da.prototype.ValueTypeName="color";var Ji=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Ji.prototype.ValueTypeName="number";var ic=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},$i=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Ln{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Zs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};ws.prototype.ValueTypeName="vector";var ha=class{constructor(e="",t=-1,i=[],s=Tm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(_x(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Ln.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=hx(l);l=qp(l,1,u),c=qp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ji(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function gx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return da;case"quaternion":return $i;case"bool":case"boolean":return Zi;case"string":return ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function _x(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gx(n.type);if(n.times===void 0){let i=[],s=[];fx(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Xo(n.settings)&&(t.settings={inTangents:ys(n.settings.inTangents,Float32Array),outTangents:ys(n.settings.outTangents,Float32Array)}),t}var _i={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Zp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Zp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Zp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gm=new sc,vi=class{constructor(e){this.manager=e!==void 0?e:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},xd=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:i,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Hi[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,v=0,m=new ReadableStream({start(p){S();function S(){d.read().then(({done:R,value:b})=>{if(R)p.close();else{v+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let E=0,x=u.length;E<x;E++){let T=u[E];T.onProgress&&T.onProgress(A)}p.enqueue(b),S()}},R=>{p.error(R)})}}});return new Response(m)}else throw new xd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{_i.add(`file:${e}`,c);let u=Hi[e];delete Hi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Hi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nr=new WeakMap,rc=class extends vi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Nr.get(o);d===void 0&&(d=[],Nr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Hr("img");function l(){u(),t&&t(this);let d=Nr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Nr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),_i.remove(`image:${e}`);let h=Nr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var fa=class extends vi{constructor(e){super(e)}load(e,t,i,s){let r=new Kt,o=new rc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ir=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pa=class extends ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ud=new Xe,Jp=new z,$p=new z,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),$p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($p),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ud.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ud,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dl=new z,Nl=new Mn,gi=new z,ma=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Nl,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Dl,Nl,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new z,jp=new ke,Qp=new ke,Xt=class extends ma{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,jp,Qp),t.subVectors(Qp,jp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yd=class extends Qr{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=$s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ga=class extends ir{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vd=class extends Qr{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},_a=class extends ir{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sr=class extends ma{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Md=class extends Qr{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Md}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var dd=new WeakMap,xa=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{dd.has(o)===!0?(s&&s(dd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),dd.set(l,c),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=-90,Fr=1,eo=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let o=new Xt(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let a=new Xt(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let l=new Xt(Ur,Fr,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oc=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var th="\\[\\]\\.:\\/",xx=new RegExp("["+th+"]","g"),nh="[^"+th+"]",yx="[^"+th.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",nh),Mx=/(WCOD+)?/.source.replace("WCOD",yx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),wx=new RegExp("^"+vx+Mx+Sx+bx+"$"),Tx=["material","materials","bones","map"],Sd=class{constructor(e,t,i){let s=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(e){let t=wx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Sd;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ET=new Float32Array(1);var em=new Xe,ya=class{constructor(e,t,i=0,s=1/0){this.ray=new Ms(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(em),this}intersectObject(e,t=!0,i=[]){return bd(e,this,i,t),i.sort(tm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bd(e[s],this,i,t);return i.sort(tm),i}};function tm(n,e){return n.distance-e.distance}function bd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)bd(r[o],e,t,!0)}}var wd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ih(n,e,t,i){let s=Ex(i);switch(t){case Gd:return n*e;case fc:return n*e/s.components*s.byteLength;case pc:return n*e/s.components*s.byteLength;case Es:return n*e*2/s.components*s.byteLength;case mc:return n*e*2/s.components*s.byteLength;case Vd:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case gc:return n*e*4/s.components*s.byteLength;case ba:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:case vc:return Math.max(n,16)*Math.max(e,8)/4;case _c:case yc:return Math.max(n,8)*Math.max(e,8)/2;case Mc:case Sc:case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bc:case Aa:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Gc:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ra:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(n){switch(n){case Dn:case zd:return{byteLength:1,components:1};case oo:case kd:case ci:return{byteLength:2,components:1};case dc:case hc:return{byteLength:2,components:4};case li:case uc:case Hn:return{byteLength:4,components:1};case Bd:case Hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ug(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rx(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Qx=`vec3 transformedNormal = objectNormal;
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
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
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
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vy=`#ifdef USE_ENVMAP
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
#endif`,My=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,by=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#endif`,Ey=`uniform sampler2D dfgLUT;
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
}`,Ay=`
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,By=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$y=`#ifdef USE_NORMALMAP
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
#endif`,jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform float backgroundBlurriness;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,Ov=`#define DISTANCE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,jv=`#define STANDARD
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
}`,Qv=`#define STANDARD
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
}`,eM=`#define TOON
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
}`,tM=`#define TOON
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
}`,nM=`uniform float size;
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
}`,iM=`uniform vec3 diffuse;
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
}`,sM=`#include <common>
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
}`,rM=`uniform vec3 color;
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
}`,oM=`uniform float rotation;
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
}`,aM=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Cx,alphahash_pars_fragment:Ix,alphamap_fragment:Px,alphamap_pars_fragment:Lx,alphatest_fragment:Dx,alphatest_pars_fragment:Nx,aomap_fragment:Ux,aomap_pars_fragment:Fx,batching_pars_vertex:Ox,batching_vertex:zx,begin_vertex:kx,beginnormal_vertex:Bx,bsdfs:Hx,iridescence_fragment:Gx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:Xx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Yx,color_fragment:Kx,color_pars_fragment:Zx,color_pars_vertex:Jx,color_vertex:$x,common:jx,defaultnormal_vertex:Qx,displacementmap_pars_vertex:ey,displacementmap_vertex:ty,emissivemap_fragment:ny,emissivemap_pars_fragment:iy,colorspace_fragment:sy,colorspace_pars_fragment:ry,envmap_fragment:oy,envmap_common_pars_fragment:ay,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:vy,envmap_vertex:uy,fog_vertex:dy,fog_pars_vertex:hy,fog_fragment:fy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:_y,lights_lambert_pars_fragment:xy,lights_pars_begin:yy,lights_toon_fragment:My,lights_toon_pars_fragment:Sy,lights_phong_fragment:by,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ey,lights_fragment_begin:Ay,lights_fragment_maps:Ry,lights_fragment_end:Cy,lightprobes_pars_fragment:Iy,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Dy,logdepthbuf_vertex:Ny,map_fragment:Uy,map_pars_fragment:Fy,map_particle_fragment:Oy,map_particle_pars_fragment:zy,metalnessmap_fragment:ky,metalnessmap_pars_fragment:By,morphinstance_vertex:Hy,morphcolor_vertex:Gy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Wy,morphtarget_vertex:Xy,normal_fragment_begin:qy,normal_fragment_maps:Yy,normal_pars_fragment:Ky,normal_pars_vertex:Zy,normal_vertex:Jy,normalmap_pars_fragment:$y,clearcoat_normal_fragment_begin:jy,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:ev,iridescence_pars_fragment:tv,opaque_fragment:nv,packing:iv,premultiplied_alpha_fragment:sv,project_vertex:rv,dithering_fragment:ov,dithering_pars_fragment:av,roughnessmap_fragment:lv,roughnessmap_pars_fragment:cv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:dv,shadowmap_vertex:hv,shadowmask_pars_fragment:fv,skinbase_vertex:pv,skinning_pars_vertex:mv,skinning_vertex:gv,skinnormal_vertex:_v,specularmap_fragment:xv,specularmap_pars_fragment:yv,tonemapping_fragment:vv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:bv,uv_pars_fragment:wv,uv_pars_vertex:Tv,uv_vertex:Ev,worldpos_vertex:Av,background_vert:Rv,background_frag:Cv,backgroundCube_vert:Iv,backgroundCube_frag:Pv,cube_vert:Lv,cube_frag:Dv,depth_vert:Nv,depth_frag:Uv,distance_vert:Fv,distance_frag:Ov,equirect_vert:zv,equirect_frag:kv,linedashed_vert:Bv,linedashed_frag:Hv,meshbasic_vert:Gv,meshbasic_frag:Vv,meshlambert_vert:Wv,meshlambert_frag:Xv,meshmatcap_vert:qv,meshmatcap_frag:Yv,meshnormal_vert:Kv,meshnormal_frag:Zv,meshphong_vert:Jv,meshphong_frag:$v,meshphysical_vert:jv,meshphysical_frag:Qv,meshtoon_vert:eM,meshtoon_frag:tM,points_vert:nM,points_frag:iM,shadow_vert:sM,shadow_frag:rM,sprite_vert:oM,sprite_frag:aM},we={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ti={basic:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:mn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:mn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:mn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:mn([we.points,we.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:mn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:mn([we.common,we.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:mn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:mn([we.sprite,we.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:mn([we.common,we.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:mn([we.lights,we.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ti.physical={uniforms:mn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Zc={r:0,b:0,g:0},lM=new Xe,dg=new We;dg.set(-1,0,0,0,1,0,0,0,1);function cM(n,e,t,i,s,r){let o=new Ee(0),a=s===!0?0:1,l,c,u=null,d=0,h=null;function f(S){let R=S.isScene===!0?S.background:null;if(R&&R.isTexture){let b=S.backgroundBlurriness>0;R=e.get(R,b)}return R}function g(S){let R=!1,b=f(S);b===null?m(o,a):b&&b.isColor&&(m(b,1),R=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,R){let b=f(R);b&&b.isCubeTexture?(c===void 0&&(c=new st(new bn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:ur(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lM.makeRotationFromEuler(R.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dg),c.material.toneMapped=$e.getTransfer(b.colorSpace)!==ct,(u!==b||d!==b.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new st(new nr(2,2),new Pn({name:"BackgroundMaterial",uniforms:ur(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=$e.getTransfer(b.colorSpace)!==ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,R){S.getRGB(Zc,eh(n)),t.buffers.color.setClear(Zc.r,Zc.g,Zc.b,R,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,R=1){o.set(S),a=R,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:g,addToRenderList:v,dispose:p}}function uM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(D,G,Y,U,J){let ee=!1,Z=d(D,U,Y,G);r!==Z&&(r=Z,c(r.object)),ee=f(D,U,Y,J),ee&&g(D,U,Y,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,b(D,G,Y,U),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,G,Y,U){let J=U.wireframe===!0,ee=i[G.id];ee===void 0&&(ee={},i[G.id]=ee);let Z=D.isInstancedMesh===!0?D.id:0,ce=ee[Z];ce===void 0&&(ce={},ee[Z]=ce);let $=ce[Y.id];$===void 0&&($={},ce[Y.id]=$);let re=$[J];return re===void 0&&(re=h(l()),$[J]=re),re}function h(D){let G=[],Y=[],U=[];for(let J=0;J<t;J++)G[J]=0,Y[J]=0,U[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Y,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,G,Y,U){let J=r.attributes,ee=G.attributes,Z=0,ce=Y.getAttributes();for(let $ in ce)if(ce[$].location>=0){let le=J[$],De=ee[$];if(De===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(De=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(De=D.instanceColor)),le===void 0||le.attribute!==De||De&&le.data!==De.data)return!0;Z++}return r.attributesNum!==Z||r.index!==U}function g(D,G,Y,U){let J={},ee=G.attributes,Z=0,ce=Y.getAttributes();for(let $ in ce)if(ce[$].location>=0){let le=ee[$];le===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(le=D.instanceColor));let De={};De.attribute=le,le&&le.data&&(De.data=le.data),J[$]=De,Z++}r.attributes=J,r.attributesNum=Z,r.index=U}function v(){let D=r.newAttributes;for(let G=0,Y=D.length;G<Y;G++)D[G]=0}function m(D){p(D,0)}function p(D,G){let Y=r.newAttributes,U=r.enabledAttributes,J=r.attributeDivisors;Y[D]=1,U[D]===0&&(n.enableVertexAttribArray(D),U[D]=1),J[D]!==G&&(n.vertexAttribDivisor(D,G),J[D]=G)}function S(){let D=r.newAttributes,G=r.enabledAttributes;for(let Y=0,U=G.length;Y<U;Y++)G[Y]!==D[Y]&&(n.disableVertexAttribArray(Y),G[Y]=0)}function R(D,G,Y,U,J,ee,Z){Z===!0?n.vertexAttribIPointer(D,G,Y,J,ee):n.vertexAttribPointer(D,G,Y,U,J,ee)}function b(D,G,Y,U){v();let J=U.attributes,ee=Y.getAttributes(),Z=G.defaultAttributeValues;for(let ce in ee){let $=ee[ce];if($.location>=0){let re=J[ce];if(re===void 0&&(ce==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),ce==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),re!==void 0){let le=re.normalized,De=re.itemSize,Ge=e.get(re);if(Ge===void 0)continue;let te=Ge.buffer,Se=Ge.type,Re=Ge.bytesPerElement,Fe=Se===n.INT||Se===n.UNSIGNED_INT||re.gpuType===uc;if(re.isInterleavedBufferAttribute){let pe=re.data,Ve=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,It=re.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Be=0;Be<$.locationSize;Be++)p($.location+Be,pe.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Be=0;Be<$.locationSize;Be++)m($.location+Be);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Be=0;Be<$.locationSize;Be++)R($.location+Be,De/$.locationSize,Se,le,Ve*Re,(It+De/$.locationSize*Be)*Re,Fe)}else{if(re.isInstancedBufferAttribute){for(let pe=0;pe<$.locationSize;pe++)p($.location+pe,re.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let pe=0;pe<$.locationSize;pe++)m($.location+pe);n.bindBuffer(n.ARRAY_BUFFER,te);for(let pe=0;pe<$.locationSize;pe++)R($.location+pe,De/$.locationSize,Se,le,De*Re,De/$.locationSize*pe*Re,Fe)}}else if(Z!==void 0){let le=Z[ce];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv($.location,le);break;case 3:n.vertexAttrib3fv($.location,le);break;case 4:n.vertexAttrib4fv($.location,le);break;default:n.vertexAttrib1fv($.location,le)}}}}S()}function A(){I();for(let D in i){let G=i[D];for(let Y in G){let U=G[Y];for(let J in U){let ee=U[J];for(let Z in ee)u(ee[Z].object),delete ee[Z];delete U[J]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let G=i[D.id];for(let Y in G){let U=G[Y];for(let J in U){let ee=U[J];for(let Z in ee)u(ee[Z].object),delete ee[Z];delete U[J]}}delete i[D.id]}function x(D){for(let G in i){let Y=i[G];for(let U in Y){let J=Y[U];if(J[D.id]===void 0)continue;let ee=J[D.id];for(let Z in ee)u(ee[Z].object),delete ee[Z];delete J[D.id]}}}function T(D){for(let G in i){let Y=i[G],U=D.isInstancedMesh===!0?D.id:0,J=Y[U];if(J!==void 0){for(let ee in J){let Z=J[ee];for(let ce in Z)u(Z[ce].object),delete Z[ce];delete J[ee]}delete Y[U],Object.keys(Y).length===0&&delete i[G]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function dM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==jn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==Hn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:b,maxSamples:A,samples:E}}function fM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new oi,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:i,R=S*4,b=p.clippingState||null;l.value=b,b=u(g,h,R,f);for(let A=0;A!==R;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,b=f;R!==v;++R,b+=4)o.copy(d[R]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var La=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:rr});r.uniforms.tEquirect.value=t;let o=new st(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Yt),new eo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Vm=256,pM=3,mM=20,hg=256,fg=16,gM=3,_M=new z,xM=new Ee,$c=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new st(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=_M}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(xM));let m=new eo(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vm,$d(e))}_fromTexture(e,t){e.mapping===ar||e.mapping===so?this._setSize(e.image.length===0?Vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Wm(e,!1,!1),i=Math.log2(e)-pM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ar||e.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yM(),this._integrationMaterial=vM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-gM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(hg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=MM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Wm(n,e,t){return new La(n,{minFilter:$n,generateMipmaps:e,type:ci,colorSpace:vn,depthBuffer:t})}function Da(n,e,t){return new Pn({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Zt,blending:rr,depthTest:!1,depthWrite:!1})}function yM(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hg}u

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
	`)}function vM(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fg}},`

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
	`)}function MM(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mM}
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
	`)}function Xm(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qm(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function SM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ac||f===lc)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new La(g.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===ac||f===lc,v=f===ar||f===so;if(g||v){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new $c(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return g&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new $c(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===ac?h.mapping=ar:f===lc&&(h.mapping=so),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function bM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ks("WebGLRenderer: "+i+" extension not supported."),s}}}function wM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let S=v!==null?v.array.length:m.array.length/3-1,R=m.count>=65535?ea:Qo,b=new R(Math.ceil(S/3)*6,1),A=b.array;if(v!==null){let x=v.array;p=v.version;for(let T=0,I=0;T<S;T+=3){let C=x[T+0],D=x[T+1],G=x[T+2];A[I++]=C,A[I++]=D,A[I++]=D,A[I++]=G,A[I++]=G,A[I++]=C}}else{p=m.version;for(let x=0,T=0;x<S;x+=3){let I=x+0,C=x+1,D=x+2;A[T++]=I,A[T++]=C,A[T++]=C,A[T++]=D,A[T++]=D,A[T++]=I}}b.version=p;let E=r.get(g);E&&e.remove(E),r.set(g,b)}function h(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function TM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function EM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function AM(n,e,t){let i=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let I=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;f===!0&&(R=1),g===!0&&(R=2),v===!0&&(R=3);let b=a.attributes.position.count*R,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*A*4*d),x=new Jo(E,b,A,d);x.type=Hn,x.needsUpdate=!0;let T=R*4;for(let C=0;C<d;C++){let D=m[C],G=p[C],Y=S[C],U=b*A*4*C;for(let J=0;J<D.count;J++){let ee=J*T;f===!0&&(s.fromBufferAttribute(D,J),E[U+ee+0]=s.x,E[U+ee+1]=s.y,E[U+ee+2]=s.z,E[U+ee+3]=0),g===!0&&(s.fromBufferAttribute(G,J),E[U+ee+4]=s.x,E[U+ee+5]=s.y,E[U+ee+6]=s.z,E[U+ee+7]=0),v===!0&&(s.fromBufferAttribute(Y,J),E[U+ee+8]=s.x,E[U+ee+9]=s.y,E[U+ee+10]=s.z,E[U+ee+11]=Y.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new ke(b,A)},i.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function RM(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var CM={[Pd]:"LINEAR_TONE_MAPPING",[Ld]:"REINHARD_TONE_MAPPING",[Dd]:"CINEON_TONE_MAPPING",[Sa]:"ACES_FILMIC_TONE_MAPPING",[Ud]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[Nd]:"CUSTOM_TONE_MAPPING"};function IM(n,e,t,i,s,r){let o=new kn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ft;u.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yt([0,2,0,0,2,0],2));let d=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new st(u,d),f=new sr(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,S=null,R=[],b=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let x=0;x<R.length;x++){let T=R[x];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){R=A,b=R.length>0&&R[0].isRenderPass===!0;let E=o.width,x=o.height;R.length>0&&a===null&&(a=new kn(E,x,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new kn(E,x,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&R.some(I=>I.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Yi(E,x),r===!0&&(c.format=es,c.type=cr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let I=0;I<R.length;I++){let C=R[I];C.setSize&&C.setSize(E,x),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,E){if(m||A.toneMapping===Si&&R.length===0)return!1;if(S=E,E!==null){let x=E.width,T=E.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return b===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=Si,!0},this.hasRenderPass=function(){return b},this.end=function(A,E){A.toneMapping=p,m=!0;let x=o,T=a;for(let I=0;I<R.length;I++){let C=R[I];C.enabled!==!1&&(C.render(A,T,x,E),C.needsSwap!==!1&&(x=T,T=T===a?l:a))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,d.defines={},$e.getTransfer(g)===ct&&(d.defines.SRGB_TRANSFER="");let I=CM[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(S),A.render(h,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var pg=new Kt,mg=new Yi(1,1),gg=new la(1),_g=new Jo,xg=new ql,yg=new aa,Ym=[],Km=[],Zm=new Float32Array(16),Jm=new Float32Array(9),$m=new Float32Array(4);function uo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ym[s];if(r===void 0&&(r=new Float32Array(s),Ym[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qc(n,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function PM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function LM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function DM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function UM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;$m.set(i),n.uniformMatrix2fv(this.addr,!1,$m),$t(t,i)}}function FM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;Jm.set(i),n.uniformMatrix3fv(this.addr,!1,Jm),$t(t,i)}}function OM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;Zm.set(i),n.uniformMatrix4fv(this.addr,!1,Zm),$t(t,i)}}function zM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function BM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function HM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function GM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function VM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function XM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function eu(n){return n.version===0&&(n.compareFunction=Yd,n.needsUpdate=!0),n}function qM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=eu(mg):r=pg,t.setTexture2D(e||r,s)}function YM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xg,s)}function KM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=eu(gg):r=yg,t.setTextureCube(e||r,s)}function ZM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_g,s)}function JM(n){switch(n){case 5126:return PM;case 35664:return LM;case 35665:return DM;case 35666:return NM;case 35674:return UM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return zM;case 35667:case 35671:return kM;case 35668:case 35672:return BM;case 35669:case 35673:return HM;case 5125:return GM;case 36294:return VM;case 36295:return WM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return ZM}}function $M(n,e){n.uniform1fv(this.addr,e)}function jM(n,e){let t=uo(e,this.size,2);n.uniform2fv(this.addr,t)}function QM(n,e){let t=uo(e,this.size,3);n.uniform3fv(this.addr,t)}function eS(n,e){let t=uo(e,this.size,4);n.uniform4fv(this.addr,t)}function tS(n,e){let t=uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nS(n,e){let t=uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function iS(n,e){let t=uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sS(n,e){n.uniform1iv(this.addr,e)}function rS(n,e){n.uniform2iv(this.addr,e)}function oS(n,e){n.uniform3iv(this.addr,e)}function aS(n,e){n.uniform4iv(this.addr,e)}function lS(n,e){n.uniform1uiv(this.addr,e)}function cS(n,e){n.uniform2uiv(this.addr,e)}function uS(n,e){n.uniform3uiv(this.addr,e)}function dS(n,e){n.uniform4uiv(this.addr,e)}function hS(n,e,t){let i=this.cache,s=e.length,r=Qc(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=eu(mg):o=pg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function fS(n,e,t){let i=this.cache,s=e.length,r=Qc(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xg,r[o])}function pS(n,e,t){let i=this.cache,s=e.length,r=Qc(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=eu(gg):o=yg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function mS(n,e,t){let i=this.cache,s=e.length,r=Qc(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_g,r[o])}function gS(n){switch(n){case 5126:return $M;case 35664:return jM;case 35665:return QM;case 35666:return eS;case 35674:return tS;case 35675:return nS;case 35676:return iS;case 5124:case 35670:return sS;case 35667:case 35671:return rS;case 35668:case 35672:return oS;case 35669:case 35673:return aS;case 5125:return lS;case 36294:return cS;case 36295:return uS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return pS;case 36289:case 36303:case 36311:case 36292:return mS}}var oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=JM(t.type)}},ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gS(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},sh=/(\w+)(\])?(\[|\.)?/g;function jm(n,e){n.seq.push(e),n.map[e.id]=e}function _S(n,e,t){let i=n.name,s=i.length;for(sh.lastIndex=0;;){let r=sh.exec(i),o=sh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jm(t,c===void 0?new oh(a,n,e):new ah(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new lh(a),jm(t,d)),t=d}}}var co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);_S(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Qm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xS=37297,yS=0;function vS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var eg=new We;function MS(n){$e._getMatrix(eg,$e.workingColorSpace,n);let e=`mat3( ${eg.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Ko:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+vS(n.getShaderSource(e),a)}else return r}function SS(n,e){let t=MS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bS={[Pd]:"Linear",[Ld]:"Reinhard",[Dd]:"Cineon",[Sa]:"ACESFilmic",[Ud]:"AgX",[Fd]:"Neutral",[Nd]:"Custom"};function wS(n,e){let t=bS[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jc=new z;function TS(){$e.getLuminanceCoefficients(Jc);let n=Jc.x.toFixed(4),e=Jc.y.toFixed(4),t=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ES(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function AS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function RS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Pa(n){return n!==""}function ng(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ig(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(n){return n.replace(CS,IS)}function IS(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ch(t)}var PS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sg(n){return n.replace(PS,LS)}function LS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var DS={[va]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function NS(n){return DS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var US={[so]:"ENVMAP_MODE_REFRACTION"};function FS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":US[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OS={[Ma]:"ENVMAP_BLENDING_MULTIPLY",[Sm]:"ENVMAP_BLENDING_MIX",[bm]:"ENVMAP_BLENDING_ADD"};function zS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":OS[n.combine]||"ENVMAP_BLENDING_NONE"}function kS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=NS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=FS(t),d=zS(t),h=ES(t),f=AS(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(v=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?Je.tonemapping_pars_fragment:"",t.toneMapping!==Si?wS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,SS("linearToOutputTexel",t.outputColorSpace),TS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),o=ch(o),o=ng(o,t),o=ig(o,t),a=ch(a),a=ng(a,t),a=ig(a,t),o=sg(o),a=sg(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+v+o,R=p+m+a,b=Qm(s,s.VERTEX_SHADER,S),A=Qm(s,s.FRAGMENT_SHADER,R);s.attachShader(g,b),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(b)||"",Y=s.getShaderInfoLog(A)||"",U=D.trim(),J=G.trim(),ee=Y.trim(),Z=!0,ce=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,A);else{let $=tg(s,b,"vertex"),re=tg(s,A,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+$+`
`+re)}else U!==""?Ue("WebGLProgram: Program Info Log:",U):(J===""||ee==="")&&(ce=!1);ce&&(C.diagnostics={runnable:Z,programLog:U,vertexShader:{log:J,prefix:v},fragmentShader:{log:ee,prefix:m}})}s.deleteShader(b),s.deleteShader(A),x=new co(s,g),T=RS(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,xS)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var BS=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dh(e),t.set(e,i)),i}},dh=class{constructor(e){this.id=BS++,this.code=e,this.usedTimes=0}};function HS(n){return n===Es||n===Aa||n===Ra}function GS(n,e,t,i,s,r){let o=new Wr,a=new uh,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,I,C,D,G){let Y=C.fog,U=D.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||J,ee),ce=h[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let re=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,le=re!==void 0?re.length:0,De=0;U.morphAttributes.position!==void 0&&(De=1),U.morphAttributes.normal!==void 0&&(De=2),U.morphAttributes.color!==void 0&&(De=3);let Ge,te,Se,Re;if(ce){let be=Ti[ce];Ge=be.vertexShader,te=be.fragmentShader}else{Ge=x.vertexShader,te=x.fragmentShader;let be=a.getVertexShaderStage(x),dt=a.getFragmentShaderStage(x);a.update(x,be,dt),Se=be.id,Re=dt.id}let Fe=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Ve=D.isInstancedMesh===!0,It=D.isBatchedMesh===!0,Be=!!x.map,at=!!x.matcap,ut=!!Z,Qe=ut&&Z.isPMREMTexture===!0,Pt=!!x.aoMap,Lt=!!x.lightMap,un=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,Wn=!!x.displacementMap,Dt=!!x.emissiveMap,_n=!!x.metalnessMap,Rn=!!x.roughnessMap,en=x.anisotropy>0,H=x.clearcoat>0,Cn=x.diffuseRoughness>0,gt=x.dispersion>0,_t=x.retroreflectivity>0,ve=x.iridescence>0,F=x.sheen>0,w=x.transmission>0,B=en&&!!x.anisotropyMap,y=H&&!!x.clearcoatMap,_=H&&!!x.clearcoatNormalMap,P=H&&!!x.clearcoatRoughnessMap,V=Cn&&!!x.diffuseRoughnessMap,X=ve&&!!x.iridescenceMap,se=ve&&!!x.iridescenceThicknessMap,de=F&&!!x.sheenColorMap,Q=F&&!!x.sheenRoughnessMap,ne=!!x.specularMap,_e=!!x.specularColorMap,L=!!x.specularIntensityMap,ie=w&&!!x.transmissionMap,j=w&&!!x.thicknessMap,xe=!!x.gradientMap,me=!!x.alphaMap,ge=x.alphaTest>0,Oe=!!x.alphaHash,Ze=!!x.extensions,he=Si;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(he=n.toneMapping);let ze=Qe?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Ke={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:te,defines:x.defines,customVertexShaderID:Se,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:It,batchingColor:It&&D._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&D.instanceColor!==null,instancingMorph:Ve&&D.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:at,envMap:ut,envMapMode:ut&&Z.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?ze.length-1:null,envMapSize:Qe?ze[0].width:null,aoMap:Pt,lightMap:Lt,bumpMap:un,normalMap:Mt,displacementMap:Wn,emissiveMap:Dt,normalMapObjectSpace:Mt&&x.normalMapType===Am,normalMapTangentSpace:Mt&&x.normalMapType===lo,packedNormalMap:Mt&&x.normalMapType===lo&&HS(x.normalMap.format),metalnessMap:_n,roughnessMap:Rn,anisotropy:en,anisotropyMap:B,clearcoat:H,clearcoatMap:y,clearcoatNormalMap:_,clearcoatRoughnessMap:P,diffuseRoughness:Cn,diffuseRoughnessMap:V,dispersion:gt,retroreflection:_t,iridescence:ve,iridescenceMap:X,iridescenceThicknessMap:se,sheen:F,sheenColorMap:de,sheenRoughnessMap:Q,specularMap:ne,specularColorMap:_e,specularIntensityMap:L,transmission:w,transmissionMap:ie,thicknessMap:j,gradientMap:xe,opaque:x.transparent===!1&&x.blending===io&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:ge,alphaHash:Oe,combine:x.combine,mapUv:Be&&f(x.map.channel),aoMapUv:Pt&&f(x.aoMap.channel),lightMapUv:Lt&&f(x.lightMap.channel),bumpMapUv:un&&f(x.bumpMap.channel),normalMapUv:Mt&&f(x.normalMap.channel),displacementMapUv:Wn&&f(x.displacementMap.channel),emissiveMapUv:Dt&&f(x.emissiveMap.channel),metalnessMapUv:_n&&f(x.metalnessMap.channel),roughnessMapUv:Rn&&f(x.roughnessMap.channel),anisotropyMapUv:B&&f(x.anisotropyMap.channel),clearcoatMapUv:y&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:X&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ne&&f(x.specularMap.channel),specularColorMapUv:_e&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:ie&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:me&&f(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Mt||en),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Be||me),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:De,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&$e.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&$e.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let T=h[x.type],I;if(T){let C=Ti[T];I=Bm.clone(C.uniforms)}else I=x.uniforms;return I}function R(x,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new kS(n,T,x,s),c.push(I),u.set(T,I)),I}function b(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:E}}function VS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function WS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ag(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,v,m,p){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:p},n[e]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=g,S.materialVariant=o(h),S.groupOrder=v,S.renderOrder=h.renderOrder,S.z=m,S.group=p),e++,S}function l(h,f,g,v,m,p,S){S.reversedDepth===!0&&(m=-m);let R=a(h,f,g,v,m,p);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):t.push(R)}function c(h,f,g,v,m,p){let S=a(h,f,g,v,m,p);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,f){t.length>1&&t.sort(h||WS),i.length>1&&i.sort(f||og),s.length>1&&s.sort(f||og)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function XS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ag,n.set(i,[o])):s>=r.length?(o=new ag,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ee};break;case"SpotLight":t={position:new z,direction:new z,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function YS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var KS=0;function ZS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function JS(n){let e=new qS,t=YS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Xe,o=new Xe;function a(c){let u=0,d=0,h=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,S=0,R=0,b=0,A=0,E=0,x=0,T=0,I=0,C=0;c.sort(ZS);for(let G=0,Y=c.length;G<Y;G++){let U=c[G],J=U.color,ee=U.intensity,Z=U.distance,ce=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Es?ce=U.shadow.map.texture:ce=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=J.r*ee,d+=J.g*ee,h+=J.b*ee;else if(U.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(U.sh.coefficients[$],ee);C++}else if(U.isSunLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let re=U.shadow,le=t.get(U);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[g]=le,i.sunShadowMap[g]=ce;let De=re.getViewportCount();for(let Ge=0;Ge<De;Ge++)i.sunShadowMatrix[v+Ge]=re.getMatrix(Ge),i.sunShadowCascade[v+Ge]=re._cascadeData[Ge];v+=De,g++}i.sun[f]=$,f++}else if(U.isDirectionalLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let re=U.shadow,le=t.get(U);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=ce,i.directionalShadowMatrix[m]=U.shadow.matrix,A++}i.directional[m]=$,m++}else if(U.isSpotLight){let $=e.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(J).multiplyScalar(ee),$.distance=Z,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,i.spot[S]=$;let re=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,re.updateMatrices(U),U.castShadow&&I++),i.spotLightMatrix[S]=re.matrix,U.castShadow){let le=t.get(U);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,i.spotShadow[S]=le,i.spotShadowMap[S]=ce,x++}S++}else if(U.isRectAreaLight){let $=e.get(U);$.color.copy(J).multiplyScalar(ee),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),i.rectArea[R]=$,R++}else if(U.isPointLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){let re=U.shadow,le=t.get(U);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,i.pointShadow[p]=le,i.pointShadowMap[p]=ce,i.pointShadowMatrix[p]=U.shadow.matrix,E++}i.point[p]=$,p++}else if(U.isHemisphereLight){let $=e.get(U);$.skyColor.copy(U.color).multiplyScalar(ee),$.groundColor.copy(U.groundColor).multiplyScalar(ee),i.hemi[b]=$,b++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==S||D.rectAreaLength!==R||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==T||D.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=S,i.rectArea.length=R,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=S,D.rectAreaLength=R,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=T,D.numLightProbes=C,i.version=KS++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let b=c[S];if(b.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function lg(n){let e=new JS(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $S(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lg(n),e.set(s,[a])):r>=o.length?(a=new lg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var jS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QS=`uniform sampler2D shadow_pass;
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
}`,eb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],tb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],cg=new Xe,Ia=new z,rh=new z;function nb(n,e,t){let i=new Ss,s=new ke,r=new ke,o=new ht,a=new $l,l=new jl,c={},u=t.maxTextureSize,d={[Mi]:Zt,[Zt]:Mi,[Jn]:Jn},h=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:jS,fragmentShader:QS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new st(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let p=this.type;this.render=function(E,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===to&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),G=n.state;G.setBlending(rr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Y=p!==this.type;Y&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(J=>J.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,J=E.length;U<J;U++){let ee=E[U],Z=ee.shadow;if(Z===void 0){Ue("WebGLShadowMap:",ee,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ce=Z.getFrameExtents();s.multiply(ce),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,Z.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=$,Z.map===null||Y===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===no){if(ee.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new kn(s.x,s.y,{format:Es,type:ci,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),Z.map.texture.name=ee.name+".shadowMap",Z.map.depthTexture=new Yi(s.x,s.y,Hn),Z.map.depthTexture.name=ee.name+".shadowMapDepth",Z.map.depthTexture.format=Wi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ut,Z.map.depthTexture.magFilter=Ut}else ee.isPointLight?(Z.map=new La(s.x),Z.map.depthTexture=new la(s.x,li)):(Z.map=new kn(s.x,s.y),Z.map.depthTexture=new Yi(s.x,s.y,li)),Z.map.depthTexture.name=ee.name+".shadowMap",Z.map.depthTexture.format=Wi,this.type===va?(Z.map.depthTexture.compareFunction=$?qd:Xd,Z.map.depthTexture.minFilter=Yt,Z.map.depthTexture.magFilter=Yt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ut,Z.map.depthTexture.magFilter=Ut);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let re=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();ee.isPointLight!==!0&&Z.updateMatrices(ee,T);let le=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:T.layers;for(let De=0;De<re;De++){let Ge=Z.getCamera(De);if(ee.isPointLight){let te=Z.camera,Se=Z.matrix,Re=ee.distance||te.far;Re!==te.far&&(te.far=Re,te.updateProjectionMatrix()),Ia.setFromMatrixPosition(ee.matrixWorld),te.position.copy(Ia),rh.copy(te.position),rh.add(eb[De]),te.up.copy(tb[De]),te.lookAt(rh),te.updateMatrixWorld(),Se.makeTranslation(-Ia.x,-Ia.y,-Ia.z),cg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(cg,te.coordinateSystem,te.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,De),n.clear();else{De===0&&(n.setRenderTarget(Z.map),n.clear());let te=Z.getViewport(De);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),G.viewport(o)}i=Z.getFrustum(De),b(x,T,Ge,ee,le,this.type)}Z.isPointLightShadow!==!0&&this.type===no&&S(Z,T),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,D)};function S(E,x){let T=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new kn(s.x,s.y,{format:Es,type:ci}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,T,h,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,T,f,v,null)}function R(E,x,T,I){let C=null,D=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=C.uuid,Y=x.uuid,U=c[G];U===void 0&&(U={},c[G]=U);let J=U[Y];J===void 0&&(J=C.clone(),U[Y]=J,x.addEventListener("dispose",A)),C=J}if(C.visible=x.visible,C.wireframe=x.wireframe,I===no?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=n.properties.get(C);G.light=T}return C}function b(E,x,T,I,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===no)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let U=e.update(E),J=E.material;if(Array.isArray(J)){let ee=U.groups;for(let Z=0,ce=ee.length;Z<ce;Z++){let $=ee[Z],re=J[$.materialIndex];if(re&&re.visible){let le=R(E,re,I,D);E.onBeforeShadow(n,E,x,T,U,le,$),n.renderBufferDirect(T,null,U,le,E,$),E.onAfterShadow(n,E,x,T,U,le,$)}}}else if(J.visible){let ee=R(E,J,I,D);E.onBeforeShadow(n,E,x,T,U,ee,null),n.renderBufferDirect(T,null,U,ee,E,null),E.onAfterShadow(n,E,x,T,U,ee,null)}}let Y=E.children;for(let U=0,J=Y.length;U<J;U++)b(Y[U],x,T,I,C,D)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],C=E.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function ib(n,e){function t(){let L=!1,ie=new ht,j=null,xe=new ht(0,0,0,0);return{setMask:function(me){j!==me&&!L&&(n.colorMask(me,me,me,me),j=me)},setLocked:function(me){L=me},setClear:function(me,ge,Oe,Ze,he){he===!0&&(me*=Ze,ge*=Ze,Oe*=Ze),ie.set(me,ge,Oe,Ze),xe.equals(ie)===!1&&(n.clearColor(me,ge,Oe,Ze),xe.copy(ie))},reset:function(){L=!1,j=null,xe.set(-1,0,0,0)}}}function i(){let L=!1,ie=!1,j=null,xe=null,me=null;return{setReversed:function(ge){if(ie!==ge){let Oe=e.get("EXT_clip_control");ge?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ie=ge;let Ze=me;me=null,this.setClear(Ze)}},getReversed:function(){return ie},setTest:function(ge){ge?pe(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(ge){j!==ge&&!L&&(n.depthMask(ge),j=ge)},setFunc:function(ge){if(ie&&(ge=Om[ge]),xe!==ge){switch(ge){case Ol:n.depthFunc(n.NEVER);break;case zl:n.depthFunc(n.ALWAYS);break;case kl:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case Gl:n.depthFunc(n.GREATER);break;case Vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=ge}},setLocked:function(ge){L=ge},setClear:function(ge){me!==ge&&(me=ge,ie&&(ge=1-ge),n.clearDepth(ge))},reset:function(){L=!1,j=null,xe=null,me=null,ie=!1}}}function s(){let L=!1,ie=null,j=null,xe=null,me=null,ge=null,Oe=null,Ze=null,he=null;return{setTest:function(ze){L||(ze?pe(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(ze){ie!==ze&&!L&&(n.stencilMask(ze),ie=ze)},setFunc:function(ze,Ke,be){(j!==ze||xe!==Ke||me!==be)&&(n.stencilFunc(ze,Ke,be),j=ze,xe=Ke,me=be)},setOp:function(ze,Ke,be){(ge!==ze||Oe!==Ke||Ze!==be)&&(n.stencilOp(ze,Ke,be),ge=ze,Oe=Ke,Ze=be)},setLocked:function(ze){L=ze},setClear:function(ze){he!==ze&&(n.clearStencil(ze),he=ze)},reset:function(){L=!1,ie=null,j=null,xe=null,me=null,ge=null,Oe=null,Ze=null,he=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,m=!1,p=null,S=null,R=null,b=null,A=null,E=null,x=null,T=new Ee(0,0,0),I=0,C=!1,D=null,G=null,Y=null,U=null,J=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ce=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=ce>=1):$.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=ce>=2);let re=null,le={},De=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),te=new ht().fromArray(De),Se=new ht().fromArray(Ge);function Re(L,ie,j,xe){let me=new Uint8Array(4),ge=n.createTexture();n.bindTexture(L,ge),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<j;Oe++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(ie+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ge}let Fe={};Fe[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(zr),un(!1),Mt(Td),pe(n.CULL_FACE),Pt(rr);function pe(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ve(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function It(L,ie){return h[L]!==ie?(n.bindFramebuffer(L,ie),h[L]=ie,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ie),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Be(L,ie){let j=g,xe=!1;if(L){j=f.get(ie),j===void 0&&(j=[],f.set(ie,j));let me=L.textures;if(j.length!==me.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Oe=me.length;ge<Oe;ge++)j[ge]=n.COLOR_ATTACHMENT0+ge;j.length=me.length,xe=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,xe=!0);xe&&n.drawBuffers(j)}function at(L){return v!==L?(n.useProgram(L),v=L,!0):!1}let ut={[or]:n.FUNC_ADD,[rm]:n.FUNC_SUBTRACT,[om]:n.FUNC_REVERSE_SUBTRACT};ut[am]=n.MIN,ut[lm]=n.MAX;let Qe={[cm]:n.ZERO,[um]:n.ONE,[dm]:n.SRC_COLOR,[Cd]:n.SRC_ALPHA,[_m]:n.SRC_ALPHA_SATURATE,[mm]:n.DST_COLOR,[fm]:n.DST_ALPHA,[hm]:n.ONE_MINUS_SRC_COLOR,[Id]:n.ONE_MINUS_SRC_ALPHA,[gm]:n.ONE_MINUS_DST_COLOR,[pm]:n.ONE_MINUS_DST_ALPHA,[xm]:n.CONSTANT_COLOR,[ym]:n.ONE_MINUS_CONSTANT_COLOR,[vm]:n.CONSTANT_ALPHA,[Mm]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(L,ie,j,xe,me,ge,Oe,Ze,he,ze){if(L===rr){m===!0&&(Ve(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),L!==sm){if(L!==p||ze!==C){if((S!==or||A!==or)&&(n.blendEquation(n.FUNC_ADD),S=or,A=or),ze)switch(L){case io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ed:n.blendFunc(n.ONE,n.ONE);break;case Ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",L);break}else switch(L){case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ed:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ad:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rd:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",L);break}R=null,b=null,E=null,x=null,T.set(0,0,0),I=0,p=L,C=ze}return}me=me||ie,ge=ge||j,Oe=Oe||xe,(ie!==S||me!==A)&&(n.blendEquationSeparate(ut[ie],ut[me]),S=ie,A=me),(j!==R||xe!==b||ge!==E||Oe!==x)&&(n.blendFuncSeparate(Qe[j],Qe[xe],Qe[ge],Qe[Oe]),R=j,b=xe,E=ge,x=Oe),(Ze.equals(T)===!1||he!==I)&&(n.blendColor(Ze.r,Ze.g,Ze.b,he),T.copy(Ze),I=he),p=L,C=!1}function Lt(L,ie){L.side===Jn?Ve(n.CULL_FACE):pe(n.CULL_FACE);let j=L.side===Zt;ie&&(j=!j),un(j),L.blending===io&&L.transparent===!1?Pt(rr):Pt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let xe=L.stencilWrite;a.setTest(xe),xe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function un(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function Mt(L){L!==nm?(pe(n.CULL_FACE),L!==G&&(L===Td?n.cullFace(n.BACK):L===im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),G=L}function Wn(L){L!==Y&&(Z&&n.lineWidth(L),Y=L)}function Dt(L,ie,j){L?(pe(n.POLYGON_OFFSET_FILL),(U!==ie||J!==j)&&(U=ie,J=j,o.getReversed()&&(ie=-ie,j=-j),n.polygonOffset(ie,j))):Ve(n.POLYGON_OFFSET_FILL)}function _n(L){L?pe(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function Rn(L){L===void 0&&(L=n.TEXTURE0+ee-1),re!==L&&(n.activeTexture(L),re=L)}function en(L,ie,j){j===void 0&&(re===null?j=n.TEXTURE0+ee-1:j=re);let xe=le[j];xe===void 0&&(xe={type:void 0,texture:void 0},le[j]=xe),(xe.type!==L||xe.texture!==ie)&&(re!==j&&(n.activeTexture(j),re=j),n.bindTexture(L,ie||Fe[L]),xe.type=L,xe.texture=ie)}function H(){let L=le[re];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Cn(){try{n.compressedTexImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function _t(){try{n.texSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function ve(){try{n.texSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function F(){try{n.compressedTexSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function w(){try{n.compressedTexSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function B(){try{n.texStorage2D(...arguments)}catch(L){He("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){He("WebGLState:",L)}}function _(){try{n.texImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function P(){try{n.texImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function V(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function X(L,ie){d[L]!==ie&&(n.pixelStorei(L,ie),d[L]=ie)}function se(L){te.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function de(L){Se.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Se.copy(L))}function Q(L,ie){let j=c.get(ie);j===void 0&&(j=new WeakMap,c.set(ie,j));let xe=j.get(L);xe===void 0&&(xe=n.getUniformBlockIndex(ie,L.name),n.uniformBlockBinding(ie,xe,xe),j.set(L,xe))}function ne(L,ie,j){let me=c.get(ie).get(L);l[me]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,j),l[me]=j)}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,le={},h={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,S=null,R=null,b=null,A=null,E=null,x=null,T=new Ee(0,0,0),I=0,C=!1,D=null,G=null,Y=null,U=null,J=null,te.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:Ve,bindFramebuffer:It,drawBuffers:Be,useProgram:at,setBlending:Pt,setMaterial:Lt,setFlipSided:un,setCullFace:Mt,setLineWidth:Wn,setPolygonOffset:Dt,setScissorTest:_n,activeTexture:Rn,bindTexture:en,unbindTexture:H,compressedTexImage2D:Cn,compressedTexImage3D:gt,texImage2D:_,texImage3D:P,pixelStorei:X,getParameter:V,updateUBOMapping:Q,uniformBlockBinding:ne,texStorage2D:B,texStorage3D:y,texSubImage2D:_t,texSubImage3D:ve,compressedTexSubImage2D:F,compressedTexSubImage3D:w,scissor:se,viewport:de,reset:_e}}function sb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(y=>g.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(y,_){return m?new OffscreenCanvas(y,_):Hr("canvas")}function S(y,_,P){let V=1,X=B(y);if((X.width>P||X.height>P)&&(V=P/Math.max(X.width,X.height)),V<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let se=Math.floor(V*X.width),de=Math.floor(V*X.height);h===void 0&&(h=p(se,de));let Q=_?p(se,de):h;return Q.width=se,Q.height=de,Q.getContext("2d").drawImage(y,0,0,se,de),Ue("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+se+"x"+de+")."),Q}else return"data"in y&&Ue("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),y;return y}function R(y){return y.generateMipmaps}function b(y){n.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(y,_,P,V,X,se=!1){if(y!==null){if(n[y]!==void 0)return n[y];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let de;V&&(de=e.get("EXT_texture_norm16"),de||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===n.RED&&(P===n.FLOAT&&(Q=n.R32F),P===n.HALF_FLOAT&&(Q=n.R16F),P===n.UNSIGNED_BYTE&&(Q=n.R8),P===n.UNSIGNED_SHORT&&de&&(Q=de.R16_EXT),P===n.SHORT&&de&&(Q=de.R16_SNORM_EXT)),_===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(Q=n.R8UI),P===n.UNSIGNED_SHORT&&(Q=n.R16UI),P===n.UNSIGNED_INT&&(Q=n.R32UI),P===n.BYTE&&(Q=n.R8I),P===n.SHORT&&(Q=n.R16I),P===n.INT&&(Q=n.R32I)),_===n.RG&&(P===n.FLOAT&&(Q=n.RG32F),P===n.HALF_FLOAT&&(Q=n.RG16F),P===n.UNSIGNED_BYTE&&(Q=n.RG8),P===n.UNSIGNED_SHORT&&de&&(Q=de.RG16_EXT),P===n.SHORT&&de&&(Q=de.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(Q=n.RG8UI),P===n.UNSIGNED_SHORT&&(Q=n.RG16UI),P===n.UNSIGNED_INT&&(Q=n.RG32UI),P===n.BYTE&&(Q=n.RG8I),P===n.SHORT&&(Q=n.RG16I),P===n.INT&&(Q=n.RG32I)),_===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),P===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),P===n.UNSIGNED_INT&&(Q=n.RGB32UI),P===n.BYTE&&(Q=n.RGB8I),P===n.SHORT&&(Q=n.RGB16I),P===n.INT&&(Q=n.RGB32I)),_===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),P===n.UNSIGNED_INT&&(Q=n.RGBA32UI),P===n.BYTE&&(Q=n.RGBA8I),P===n.SHORT&&(Q=n.RGBA16I),P===n.INT&&(Q=n.RGBA32I)),_===n.RGB&&(P===n.UNSIGNED_SHORT&&de&&(Q=de.RGB16_EXT),P===n.SHORT&&de&&(Q=de.RGB16_SNORM_EXT),P===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),_===n.RGBA){let ne=se?Ko:$e.getTransfer(X);P===n.FLOAT&&(Q=n.RGBA32F),P===n.HALF_FLOAT&&(Q=n.RGBA16F),P===n.UNSIGNED_BYTE&&(Q=ne===ct?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT&&de&&(Q=de.RGBA16_EXT),P===n.SHORT&&de&&(Q=de.RGBA16_SNORM_EXT),P===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(y,_){let P;return y?_===null||_===li||_===cr?P=n.DEPTH24_STENCIL8:_===Hn?P=n.DEPTH32F_STENCIL8:_===oo&&(P=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===li||_===cr?P=n.DEPTH_COMPONENT24:_===Hn?P=n.DEPTH_COMPONENT32F:_===oo&&(P=n.DEPTH_COMPONENT16),P}function T(y,_){return R(y)===!0||y.isFramebufferTexture&&y.minFilter!==Ut&&y.minFilter!==Yt?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function I(y){let _=new WeakRef(y);i.get(y).__ref=_,g.add(_),v.register(y,_,_)}function C(y){let _=i.get(y).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function D(y){Y(y.target)}function G(y){U(y.target)}function Y(y){y.removeEventListener("dispose",D),C(y),ee(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function U(y){y.removeEventListener("dispose",G),C(y),ce(y)}function J(){for(let y of g){let _=y.deref();_!==void 0&&(_.isRenderTarget===!0?U(_):Y(_))}g.clear(),d.clear()}function ee(y){let _=i.get(y);if(_.__webglInit===void 0)return;let P=y.source,V=f.get(P);if(V){let X=V[_.__cacheKey];X.usedTimes--,X.usedTimes===0&&Z(y),Object.keys(V).length===0&&f.delete(P)}i.remove(y)}function Z(y){let _=i.get(y);n.deleteTexture(_.__webglTexture);let P=y.source,V=f.get(P);delete V[_.__cacheKey],o.memory.textures--}function ce(y){let _=i.get(y);_.__depthDisposeCallback&&_.__depthDisposeCallback();let P=y.depthTexture;if(P&&P.renderTarget===y&&Y(P),y.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let se=0;se<_.__webglFramebuffer[X].length;se++)n.deleteFramebuffer(_.__webglFramebuffer[X][se]);else n.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)n.deleteFramebuffer(_.__webglFramebuffer[X]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=y.textures;for(let X=0,se=V.length;X<se;X++){let de=i.get(V[X]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(V[X])}i.remove(y)}let $=0;function re(){$=0}function le(){return $}function De(y){$=y}function Ge(){let y=$;return y>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,y}function te(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.mipmapsAutoUpdate),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function Se(y,_){let P=i.get(y);if(y.isVideoTexture&&F(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&P.__version!==y.version){let V=y.image;if(V===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(P,y,_);return}}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+_)}function Re(y,_){let P=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){Lt(P,y,_);return}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+_)}function Fe(y,_){let P=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){Lt(P,y,_);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+_)}function pe(y,_){let P=i.get(y);if(y.version>0&&P.__version!==y.version){un(P,y,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+_)}let Ve={[Kn]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[kr]:n.MIRRORED_REPEAT},It={[Ut]:n.NEAREST,[cc]:n.NEAREST_MIPMAP_NEAREST,[lr]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},Be={[Cm]:n.NEVER,[Yd]:n.ALWAYS,[Im]:n.LESS,[Xd]:n.LEQUAL,[Pm]:n.EQUAL,[qd]:n.GEQUAL,[Lm]:n.GREATER,[Dm]:n.NOTEQUAL};function at(y,_){if(_.type===Hn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Yt||_.magFilter===ro||_.magFilter===lr||_.magFilter===$n||_.minFilter===Yt||_.minFilter===ro||_.minFilter===lr||_.minFilter===$n)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(y,n.TEXTURE_WRAP_S,Ve[_.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,Ve[_.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,Ve[_.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,It[_.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,It[_.minFilter]),_.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,Be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ut||_.minFilter!==lr&&_.minFilter!==$n||_.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ut(y,_){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",D),I(_));let V=_.source,X=f.get(V);X===void 0&&(X={},f.set(V,X));let se=te(_);if(se!==y.__cacheKey){X[se]===void 0&&(X[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,P=!0),X[se].usedTimes++;let de=X[y.__cacheKey];de!==void 0&&(X[y.__cacheKey].usedTimes--,de.usedTimes===0&&Z(_)),y.__cacheKey=se,y.__webglTexture=X[se].texture}return P}function Qe(y,_,P){return Math.floor(Math.floor(y/P)/_)}function Pt(y,_,P,V){let se=y.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,P,V,_.data);else{se.sort((L,ie)=>L.start-ie.start);let de=0;for(let L=1;L<se.length;L++){let ie=se[de],j=se[L],xe=ie.start+ie.count,me=Qe(j.start,_.width,4),ge=Qe(ie.start,_.width,4);j.start<=xe+1&&me===ge&&Qe(j.start+j.count-1,_.width,4)===me?ie.count=Math.max(ie.count,j.start+j.count-ie.start):(++de,se[de]=j)}se.length=de+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let L=0,ie=se.length;L<ie;L++){let j=se[L],xe=Math.floor(j.start/4),me=Math.ceil(j.count/4),ge=xe%_.width,Oe=Math.floor(xe/_.width),Ze=me,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,ge,Oe,Ze,he,P,V,_.data)}y.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function Lt(y,_,P){let V=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=n.TEXTURE_3D);let X=ut(y,_),se=_.source;t.bindTexture(V,y.__webglTexture,n.TEXTURE0+P);let de=i.get(se);if(se.version!==de.__version||X===!0){if(t.activeTexture(n.TEXTURE0+P),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let he=$e.getPrimaries($e.workingColorSpace),ze=_.colorSpace===ts?null:$e.getPrimaries(_.colorSpace),Ke=_.colorSpace===ts||he===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ne=S(_.image,!1,s.maxTextureSize);ne=w(_,ne);let _e=r.convert(_.format,_.colorSpace),L=r.convert(_.type),ie=E(_.internalFormat,_e,L,_.normalized,_.colorSpace,_.isVideoTexture);at(V,_);let j,xe=_.mipmaps,me=_.isVideoTexture!==!0,ge=de.__version===void 0||X===!0,Oe=se.dataReady,Ze=T(_,ne);if(_.isDepthTexture)ie=x(_.format===es,_.type),ge&&(me?t.texStorage2D(n.TEXTURE_2D,1,ie,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,_e,L,null));else if(_.isDataTexture)if(xe.length>0){me&&ge&&t.texStorage2D(n.TEXTURE_2D,Ze,ie,xe[0].width,xe[0].height);for(let he=0,ze=xe.length;he<ze;he++)j=xe[he],me?Oe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,_e,L,j.data):t.texImage2D(n.TEXTURE_2D,he,ie,j.width,j.height,0,_e,L,j.data);_.generateMipmaps=!1}else me?(ge&&t.texStorage2D(n.TEXTURE_2D,Ze,ie,ne.width,ne.height),Oe&&Pt(_,ne,_e,L)):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,_e,L,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){me&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,ie,xe[0].width,xe[0].height,ne.depth);for(let he=0,ze=xe.length;he<ze;he++)if(j=xe[he],_.format!==jn)if(_e!==null)if(me){if(Oe)if(_.layerUpdates.size>0){let Ke=ih(j.width,j.height,_.format,_.type);for(let be of _.layerUpdates){let dt=j.data.subarray(be*Ke/j.data.BYTES_PER_ELEMENT,(be+1)*Ke/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,be,j.width,j.height,1,_e,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ne.depth,_e,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,ie,j.width,j.height,ne.depth,0,j.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ne.depth,_e,L,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,ie,j.width,j.height,ne.depth,0,_e,L,j.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{me&&ge&&t.texStorage2D(n.TEXTURE_2D,Ze,ie,xe[0].width,xe[0].height);for(let he=0,ze=xe.length;he<ze;he++)j=xe[he],_.format!==jn?_e!==null?me?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,_e,j.data):t.compressedTexImage2D(n.TEXTURE_2D,he,ie,j.width,j.height,0,j.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Oe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,_e,L,j.data):t.texImage2D(n.TEXTURE_2D,he,ie,j.width,j.height,0,_e,L,j.data)}else if(_.isDataArrayTexture)if(me){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,ie,ne.width,ne.height,ne.depth),Oe)if(_.layerUpdates.size>0){let he=ih(ne.width,ne.height,_.format,_.type);for(let ze of _.layerUpdates){let Ke=ne.data.subarray(ze*he/ne.data.BYTES_PER_ELEMENT,(ze+1)*he/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,ne.width,ne.height,1,_e,L,Ke)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,L,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,_e,L,ne.data);else if(_.isData3DTexture)me?(ge&&t.texStorage3D(n.TEXTURE_3D,Ze,ie,ne.width,ne.height,ne.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,L,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,_e,L,ne.data);else if(_.isFramebufferTexture){if(ge)if(me)t.texStorage2D(n.TEXTURE_2D,Ze,ie,ne.width,ne.height);else{let he=ne.width,ze=ne.height;for(let Ke=0;Ke<Ze;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,ie,he,ze,0,_e,L,null),he>>=1,ze>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let he=n.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ne.parentNode!==he){he.appendChild(ne),d.add(_),he.onpaint=ze=>{let Ke=ze.changedElements;for(let be of d)Ke.includes(be.image)&&(be.needsUpdate=!0)},he.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let Ke=n.RGBA,be=n.RGBA,dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ke,be,dt,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(me&&ge){let he=B(xe[0]);t.texStorage2D(n.TEXTURE_2D,Ze,ie,he.width,he.height)}for(let he=0,ze=xe.length;he<ze;he++)j=xe[he],me?Oe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,_e,L,j):t.texImage2D(n.TEXTURE_2D,he,ie,_e,L,j);_.generateMipmaps=!1}else if(me){if(ge){let he=B(ne);t.texStorage2D(n.TEXTURE_2D,Ze,ie,he.width,he.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,L,ne)}else t.texImage2D(n.TEXTURE_2D,0,ie,_e,L,ne);R(_)&&_.mipmapsAutoUpdate===!0&&b(V),de.__version=se.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function un(y,_,P){if(_.image.length!==6)return;let V=ut(y,_),X=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+P);let se=i.get(X);if(X.version!==se.__version||V===!0){t.activeTexture(n.TEXTURE0+P);let de=$e.getPrimaries($e.workingColorSpace),Q=_.colorSpace===ts?null:$e.getPrimaries(_.colorSpace),ne=_.colorSpace===ts||de===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let _e=_.isCompressedTexture||_.image[0].isCompressedTexture,L=_.image[0]&&_.image[0].isDataTexture,ie=[];for(let be=0;be<6;be++)!_e&&!L?ie[be]=S(_.image[be],!0,s.maxCubemapSize):ie[be]=L?_.image[be].image:_.image[be],ie[be]=w(_,ie[be]);let j=ie[0],xe=r.convert(_.format,_.colorSpace),me=r.convert(_.type),ge=E(_.internalFormat,xe,me,_.normalized,_.colorSpace),Oe=_.isVideoTexture!==!0,Ze=se.__version===void 0||V===!0,he=X.dataReady,ze=T(_,j);at(n.TEXTURE_CUBE_MAP,_);let Ke;if(_.isDepthTexture){if(ge=x(_.format===es,_.type),Ze)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,j.width,j.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,j.width,j.height,0,xe,me,null)}else if(_e){Oe&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,ge,j.width,j.height);for(let be=0;be<6;be++){Ke=ie[be].mipmaps;for(let dt=0;dt<Ke.length;dt++){let tn=Ke[dt];_.format!==jn?xe!==null?Oe?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,dt,0,0,tn.width,tn.height,xe,tn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,dt,ge,tn.width,tn.height,0,tn.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,dt,0,0,tn.width,tn.height,xe,me,tn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,dt,ge,tn.width,tn.height,0,xe,me,tn.data)}}}else{if(Ke=_.mipmaps,Oe&&Ze){Ke.length>0&&ze++;let be=B(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,ge,be.width,be.height)}for(let be=0;be<6;be++)if(L){Oe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie[be].width,ie[be].height,xe,me,ie[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,ie[be].width,ie[be].height,0,xe,me,ie[be].data);for(let dt=0;dt<Ke.length;dt++){let hs=Ke[dt].image[be].image;Oe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,dt+1,0,0,hs.width,hs.height,xe,me,hs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,dt+1,ge,hs.width,hs.height,0,xe,me,hs.data)}}else{Oe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,xe,me,ie[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,xe,me,ie[be]);for(let dt=0;dt<Ke.length;dt++){let tn=Ke[dt];Oe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,dt+1,0,0,xe,me,tn.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,dt+1,ge,xe,me,tn.image[be])}}}R(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),se.__version=X.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function Mt(y,_,P,V,X,se){let de=r.convert(P.format,P.colorSpace),Q=r.convert(P.type),ne=E(P.internalFormat,de,Q,P.normalized,P.colorSpace),_e=i.get(_),L=i.get(P);if(L.__renderTarget=_,!_e.__hasExternalTextures){let ie=Math.max(1,_.width>>se),j=Math.max(1,_.height>>se);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,se,ne,ie,j,_.depth,0,de,Q,null):t.texImage2D(X,se,ne,ie,j,0,de,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,y),ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,X,L.__webglTexture,0,_t(_)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,X,L.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wn(y,_,P){if(n.bindRenderbuffer(n.RENDERBUFFER,y),_.depthBuffer){let V=_.depthTexture,X=V&&V.isDepthTexture?V.type:null,se=x(_.stencilBuffer,X),de=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(_),se,_.width,_.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(_),se,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,se,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,y)}else{let V=_.textures;for(let X=0;X<V.length;X++){let se=V[X],de=r.convert(se.format,se.colorSpace),Q=r.convert(se.type),ne=E(se.internalFormat,de,Q,se.normalized,se.colorSpace);ve(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(_),ne,_.width,_.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(_),ne,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ne,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(y,_,P){let V=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=i.get(_.depthTexture);X.__renderTarget=_;let se=V?_.depthTexture.image[0]:_.depthTexture.image;(!X.__webglTexture||se.width!==_.width||se.height!==_.height)&&(se.width=_.width,se.height=_.height,_.depthTexture.needsUpdate=!0),V?pe(_.depthTexture,0):Se(_.depthTexture,0);let de=X.__webglTexture,Q=_t(_),ne=V?n.TEXTURE_CUBE_MAP_POSITIVE_X+P:n.TEXTURE_2D,_e=_.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Wi)ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ne,de,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ne,de,0);else if(_.depthTexture.format===es)ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ne,de,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ne,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(y){let _=i.get(y),P=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let V=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let X=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",X)};V.addEventListener("dispose",X),_.__depthDisposeCallback=X}_.__boundDepthTexture=V}if(y.depthTexture&&!_.__autoAllocateDepthBuffer)if(P)for(let V=0;V<6;V++)Dt(_.__webglFramebuffer[V],y,V);else y.texture.mipmaps.length>0?Dt(_.__webglFramebuffer[0],y,0):Dt(_.__webglFramebuffer,y,0);else if(P){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=n.createRenderbuffer(),Wn(_.__webglDepthbuffer[V],y,!1);else{let X=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,se)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Wn(_.__webglDepthbuffer,y,!1);else{let X=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rn(y,_,P){let V=i.get(y);_!==void 0&&Mt(V.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&_n(y)}function en(y){let _=y.texture,P=i.get(y),V=i.get(_);y.addEventListener("dispose",G),I(y);let X=y.textures,se=y.isWebGLCubeRenderTarget===!0,de=X.length>1;if(de||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=_.version,o.memory.textures++),se){P.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){P.__webglFramebuffer[Q]=[];for(let ne=0;ne<_.mipmaps.length;ne++)P.__webglFramebuffer[Q][ne]=n.createFramebuffer()}else P.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(_.mipmaps.length>0){P.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)P.__webglFramebuffer[Q]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(de)for(let Q=0,ne=X.length;Q<ne;Q++){let _e=i.get(X[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),o.memory.textures++)}if(y.samples>0&&ve(y)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Q=0;Q<X.length;Q++){let ne=X[Q];P.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[Q]);let _e=r.convert(ne.format,ne.colorSpace),L=r.convert(ne.type),ie=E(ne.internalFormat,_e,L,ne.normalized,ne.colorSpace,y.isXRRenderTarget===!0),j=_t(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,ie,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,P.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),Wn(P.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),at(n.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)Mt(P.__webglFramebuffer[Q][ne],y,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ne);else Mt(P.__webglFramebuffer[Q],y,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);R(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Q=0,ne=X.length;Q<ne;Q++){let _e=X[Q],L=i.get(_e),ie=n.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ie=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,L.__webglTexture),at(ie,_e),Mt(P.__webglFramebuffer,y,_e,n.COLOR_ATTACHMENT0+Q,ie,0),R(_e)&&b(ie)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(Q=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,V.__webglTexture),at(Q,_),_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)Mt(P.__webglFramebuffer[ne],y,_,n.COLOR_ATTACHMENT0,Q,ne);else Mt(P.__webglFramebuffer,y,_,n.COLOR_ATTACHMENT0,Q,0);R(_)?b(Q):_.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&_n(y)}function H(y){let _=y.textures;for(let P=0,V=_.length;P<V;P++){let X=_[P];if(R(X)&&X.mipmapsAutoUpdate===!0){let se=A(y),de=i.get(X).__webglTexture;t.bindTexture(se,de),b(se),t.unbindTexture()}}}let Cn=[];function gt(y){if(y.samples>0){if(ve(y)===!1){let _=y.textures,P=y.width,V=y.height,X=n.COLOR_BUFFER_BIT,se=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(y),Q=_.length>1;if(Q)for(let _e=0;_e<_.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let _e=0;_e<_.length;_e++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[_e]);let L=i.get(_[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,P,V,0,0,P,V,X,n.NEAREST),l===!0&&(Cn.length=0,Cn.push(n.COLOR_ATTACHMENT0+_e),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Cn.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Cn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<_.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,de.__webglColorRenderbuffer[_e]);let L=i.get(_[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let _=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function _t(y){return Math.min(s.maxSamples,y.samples)}function ve(y){let _=i.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function F(y){let _=o.render.frame;u.get(y)!==_&&(u.set(y,_),y.update())}function w(y,_){let P=y.colorSpace,V=y.format,X=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==vn&&P!==ts&&($e.getTransfer(P)===ct?(V!==jn||X!==Dn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",P)),_}function B(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=De,this.setTexture2D=Se,this.setTexture2DArray=Re,this.setTexture3D=Fe,this.setTextureCube=pe,this.rebindTextures=Rn,this.setupRenderTarget=en,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ve,this.dispose=J}function rb(n,e){function t(i,s=ts){let r,o=$e.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zd)return n.BYTE;if(i===kd)return n.SHORT;if(i===oo)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===Gd)return n.ALPHA;if(i===Vd)return n.RGB;if(i===jn)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===fc)return n.RED;if(i===pc)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===mc)return n.RG_INTEGER;if(i===gc)return n.RGBA_INTEGER;if(i===ba||i===wa||i===Ta||i===Ea)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===xc||i===yc||i===vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===Sc||i===bc||i===wc||i===Tc||i===Aa||i===Ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===Sc)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wc)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Aa)return r.COMPRESSED_RG11_EAC;if(i===Ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===zc||i===kc||i===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===Gc||i===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Hc)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===Xc||i===Ra||i===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pn({vertexShader:ob,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new nr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends xi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new hh,p={},S=t.getContextAttributes(),R=null,b=null,A=[],E=[],x=new ke,T=null,I=null,C=new Xt;C.viewport=new ht;let D=new Xt;D.viewport=new ht;let G=[C,D],Y=new oc,U=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Se=A[te];return Se===void 0&&(Se=new Xr,A[te]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(te){let Se=A[te];return Se===void 0&&(Se=new Xr,A[te]=Se),Se.getGripSpace()},this.getHand=function(te){let Se=A[te];return Se===void 0&&(Se=new Xr,A[te]=Se),Se.getHandSpace()};function ee(te){let Se=E.indexOf(te.inputSource);if(Se===-1)return;let Re=A[Se];Re!==void 0&&(Re.update(te.inputSource,te.frame,c||o),Re.dispatchEvent({type:te.type,data:te.inputSource}))}function Z(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ce);for(let te=0;te<A.length;te++){let Se=E[te];Se!==null&&(E[te]=null,A[te].disconnect(Se))}U=null,J=null,m.reset();for(let te in p)delete p[te];if(e.setRenderTarget(R),f=null,h=null,d=null,s=null,b=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let te=I.camera;te.fov=I.fov,te.zoom=I.zoom,te.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ce),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Fe=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=S.stencil?es:Wi,Fe=S.stencil?cr:li);let Ve={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new kn(h.textureWidth,h.textureHeight,{format:jn,type:Dn,depthTexture:new Yi(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new kn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(te){for(let Se=0;Se<te.removed.length;Se++){let Re=te.removed[Se],Fe=E.indexOf(Re);Fe>=0&&(E[Fe]=null,A[Fe].disconnect(Re))}for(let Se=0;Se<te.added.length;Se++){let Re=te.added[Se],Fe=E.indexOf(Re);if(Fe===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=E.length){E.push(Re),Fe=Ve;break}else if(E[Ve]===null){E[Ve]=Re,Fe=Ve;break}if(Fe===-1)break}let pe=A[Fe];pe&&pe.connect(Re)}}function $(te,Se){Se===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Se.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Se=te.near,Re=te.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),Y.near=D.near=C.near=Se,Y.far=D.far=C.far=Re,(U!==Y.near||J!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),U=Y.near,J=Y.far),Y.layers.mask=te.layers.mask|6,C.layers.mask=Y.layers.mask&-5,D.layers.mask=Y.layers.mask&-3;let Fe=te.parent,pe=Y.cameras;$(Y,Fe);for(let Ve=0;Ve<pe.length;Ve++)$(pe[Ve],Fe);Y.projectionMatrix.copy(C.projectionMatrix),Y.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&te.isPerspectiveCamera&&(I={camera:te,fov:te.fov,zoom:te.zoom}),re(te,Y,Fe)};function re(te,Se,Re){Re===null?te.matrix.copy(Se.matrixWorld):(te.matrix.copy(Re.matrixWorld),te.matrix.invert(),te.matrix.multiply(Se.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Se.projectionMatrix),te.projectionMatrixInverse.copy(Se.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=$s*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(te){return p[te]};let le=null;function De(te,Se){if(u=Se.getViewerPose(c||o),g=Se,u!==null){let Re=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Fe=!1;Re.length!==Y.cameras.length&&(Y.cameras.length=0,Fe=!0);for(let Be=0;Be<Re.length;Be++){let at=Re[Be],ut=null;if(f!==null)ut=f.getViewport(at);else{let Pt=d.getViewSubImage(h,at);ut=Pt.viewport,Be===0&&(e.setRenderTargetTextures(b,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(b))}let Qe=G[Be];Qe===void 0&&(Qe=new Xt,Qe.layers.enable(Be),Qe.viewport=new ht,G[Be]=Qe),Qe.matrix.fromArray(at.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(at.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(ut.x,ut.y,ut.width,ut.height),Be===0&&(Y.matrix.copy(Qe.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Fe===!0&&Y.cameras.push(Qe)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Be=d.getDepthInformation(Re[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Be=0;Be<Re.length;Be++){let at=Re[Be].camera;if(at){let ut=p[at];ut||(ut=new ca,p[at]=ut);let Qe=d.getCameraImage(at);ut.sourceTexture=Qe}}}}for(let Re=0;Re<A.length;Re++){let Fe=E[Re],pe=A[Re];Fe!==null&&pe!==void 0&&pe.update(Fe,Se,c||o)}le&&le(te,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),g=null}let Ge=new ug;Ge.setAnimationLoop(De),this.setAnimationLoop=function(te){le=te},this.dispose=function(){}}},lb=new Xe,vg=new We;vg.set(-1,0,0,0,1,0,0,0,1);function cb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,eh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,R,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,R):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),R=S.envMap,b=S.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=R*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ub(n,e,t,i){let s={},r={};function o(S,R){let b=R.program;i.uniformBlockBinding(S,b,s[S.id])}function a(S,R){let b=s[S.id];b===void 0&&(g(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",m));let A=R.program;i.updateUBOMapping(S,A);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let R=n.createBuffer(),b=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],b=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let E=0,x=b.length;E<x;E++){let T=b[E];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)u(T[I],E,I,A);else u(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,R,b,A){if(h(S,R,b,A)===!0){let E=S.__offset,x=S.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let C=x[I],D=v(C,!0);d(C,S.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function d(S,R,b){typeof S=="number"||typeof S=="boolean"?R[b]=S:S.isMatrix3?(R[b]=S.elements[0],R[b+1]=S.elements[1],R[b+2]=S.elements[2],R[b+3]=0,R[b+4]=S.elements[3],R[b+5]=S.elements[4],R[b+6]=S.elements[5],R[b+7]=0,R[b+8]=S.elements[6],R[b+9]=S.elements[7],R[b+10]=S.elements[8],R[b+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-b),b):S.toArray(R,b)}function h(S,R,b,A){let E=S.value,x=R+"_"+b;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let T=A[x],I=!1;for(let C=0;C<E.length;C++)f(E[C],T,C)===!0&&(I=!0);return I}return f(E,A,x)}function f(S,R,b){if(R[b]===void 0)return typeof S=="number"||typeof S=="boolean"?R[b]=S:ArrayBuffer.isView(S)?R[b]=S.slice():R[b]=S.clone(),!0;{let A=R[b];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return R[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function g(S){let R=S.uniforms,b=0,A=16;for(let x=0,T=R.length;x<T;x++){let I=Array.isArray(R[x])?R[x]:[R[x]];for(let C=0,D=I.length;C<D;C++){let G=I[C],Y=Array.isArray(G.value)?G.value:[G.value],U=Array.isArray(R[x])||Array.isArray(G.value),J=b;for(let Z=0,ce=Y.length;Z<ce;Z++){let $=Y[Z],re=v($,U),le=b%A,De=le%re.boundary,Ge=le+De;b+=De,Ge!==0&&A-Ge<re.storage&&(b+=A-Ge),Z===0&&(J=b),b+=re.storage}let ee=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ee((b-J)/Float32Array.BYTES_PER_ELEMENT),G.__offset=J}}let E=b%A;return E>0&&(b+=A-E),S.__size=b,S.__cache={},this}function v(S,R){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let R=S.target;R.removeEventListener("dispose",m),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:p}}var db=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function hb(){return wi===null&&(wi=new Zr(db,16,16,Es,ci),wi.name="DFG_LUT",wi.minFilter=Yt,wi.magFilter=Yt,wi.wrapS=qn,wi.wrapT=qn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var jc=class{constructor(e={}){let{canvas:t=Nm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Dn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=f,m=new Set([gc,mc,pc]),p=new Set([Dn,li,oo,cr,dc,hc]),S=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,G=null,Y=null,U=null,J=null;this._outputColorSpace=Nt;let ee=0,Z=0,ce=null,$=-1,re=null,le=new ht,De=new ht,Ge=null,te=new Ee(0),Se=0,Re=t.width,Fe=t.height,pe=1,Ve=null,It=null,Be=new ht(0,0,Re,Fe),at=new ht(0,0,Re,Fe),ut=!1,Qe=new Ss,Pt=new Yl,Lt=!1,un=!1,Mt=new Xe,Wn=new z,Dt=new ht,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function en(){return ce===null?pe:1}let H=i;function Cn(M,O){return t.getContext(M,O)}let gt,_t,ve,F,w,B,y,_,P,V,X,se,de,Q,ne,_e,L,ie,j,xe,me,ge,Oe;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",be,!1),H===null){let O="webgl2";if(H=Cn(O,M),H===null)throw Cn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(M){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),He("WebGLRenderer: "+M.message),M}function Ze(){gt=new bM(H),gt.init(),me=new rb(H,gt),_t=new hM(H,gt,e,me),ve=new ib(H,gt),_t.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),Y=H.createFramebuffer(),U=H.createFramebuffer(),J=H.createFramebuffer(),F=new EM(H),w=new VS,B=new sb(H,gt,ve,w,_t,me,F),y=new SM(C),_=new Rx(H),ge=new uM(H,_),P=new wM(H,_,F,ge),V=new RM(H,P,_,ge,F),ie=new AM(H,_t,B),ne=new fM(w),X=new GS(C,y,gt,_t,ge,ne),se=new cb(C,w),de=new XS,Q=new $S(gt),L=new cM(C,y,ve,V,g,l),_e=new nb(C,V,_t),Oe=new ub(H,F,_t,ve),j=new dM(H,gt,F),xe=new TM(H,gt,F),F.programs=X.programs,C.capabilities=_t,C.extensions=gt,C.properties=w,C.renderLists=de,C.shadowMap=_e,C.state=ve,C.info=F}v!==Dn&&(I=new IM(v,t.width,t.height,a,s,r));let he=new fh(C,H);this.xr=he,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(M){M!==void 0&&(pe=M,this.setSize(Re,Fe,!1))},this.getSize=function(M){return M.set(Re,Fe)},this.setSize=function(M,O,K=!0){if(he.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=M,Fe=O,t.width=Math.floor(M*pe),t.height=Math.floor(O*pe),K===!0&&(t.style.width=M+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(Re*pe,Fe*pe).floor()},this.setDrawingBufferSize=function(M,O,K){Re=M,Fe=O,pe=K,t.width=Math.floor(M*K),t.height=Math.floor(O*K),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(v===Dn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(le)},this.getViewport=function(M){return M.copy(Be)},this.setViewport=function(M,O,K,W){M.isVector4?Be.set(M.x,M.y,M.z,M.w):Be.set(M,O,K,W),ve.viewport(le.copy(Be).multiplyScalar(en()).round())},this.getScissor=function(M){return M.copy(at)},this.setScissor=function(M,O,K,W){M.isVector4?at.set(M.x,M.y,M.z,M.w):at.set(M,O,K,W),ve.scissor(De.copy(at).multiplyScalar(en()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(M){ve.setScissorTest(ut=M)},this.setOpaqueSort=function(M){Ve=M},this.setTransparentSort=function(M){It=M},this.getClearColor=function(M){return M.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,K=!0){let W=0;if(M){let q=!1;if(ce!==null){let Me=ce.texture.format;q=m.has(Me)}if(q){let Me=ce.texture.type,Ie=p.has(Me),ye=L.getClearColor(),Te=L.getClearAlpha(),Ne=ye.r,qe=ye.g,tt=ye.b;Ie?(S[0]=Ne,S[1]=qe,S[2]=tt,S[3]=Te,H.clearBufferuiv(H.COLOR,0,S)):(R[0]=Ne,R[1]=qe,R[2]=tt,R[3]=Te,H.clearBufferiv(H.COLOR,0,R))}else W|=H.COLOR_BUFFER_BIT}O&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L.dispose(),de.dispose(),Q.dispose(),B.dispose(),w.dispose(),y.dispose(),V.dispose(),P.dispose(),ge.dispose(),Oe.dispose(),X.dispose(),he.dispose(),he.removeEventListener("sessionstart",np),he.removeEventListener("sessionend",ip),Hs.stop()};function ze(M){M.preventDefault(),Zo("WebGLRenderer: Context Lost."),D=!0}function Ke(){Zo("WebGLRenderer: Context Restored."),D=!1;let M=F.autoReset,O=_e.enabled,K=_e.autoUpdate,W=_e.needsUpdate,q=_e.type;Ze(),F.autoReset=M,_e.enabled=O,_e.autoUpdate=K,_e.needsUpdate=W,_e.type=q}function be(M){He("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function dt(M){let O=M.target;O.removeEventListener("dispose",dt),tn(O)}function tn(M){hs(M),w.remove(M)}function hs(M){let O=w.get(M).programs;O!==void 0&&(O.forEach(function(K){X.releaseProgram(K)}),M.isShaderMaterial&&X.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,K,W,q,Me){O===null&&(O=_n);let Ie=q.isMesh&&q.matrixWorld.determinantAffine()<0,ye=v0(M,O,K,W,q);ve.setMaterial(W,Ie);let Te=K.index,Ne=1;if(W.wireframe===!0){if(Te=P.getWireframeAttribute(K),Te===void 0)return;Ne=2}let qe=K.drawRange,tt=K.attributes.position,Pe=qe.start*Ne,nt=(qe.start+qe.count)*Ne;Me!==null&&(Pe=Math.max(Pe,Me.start*Ne),nt=Math.min(nt,(Me.start+Me.count)*Ne)),Te!==null?(Pe=Math.max(Pe,0),nt=Math.min(nt,Te.count)):tt!=null&&(Pe=Math.max(Pe,0),nt=Math.min(nt,tt.count));let Bt=nt-Pe;if(Bt<0||Bt===1/0)return;ge.setup(q,W,ye,K,Te);let xt,ft=j;if(Te!==null&&(xt=_.get(Te),ft=xe,ft.setIndex(xt)),q.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*en()),ft.setMode(H.LINES)):ft.setMode(H.TRIANGLES);else if(q.isLine){let dn=W.linewidth;dn===void 0&&(dn=1),ve.setLineWidth(dn*en()),q.isLineSegments?ft.setMode(H.LINES):q.isLineLoop?ft.setMode(H.LINE_LOOP):ft.setMode(H.LINE_STRIP)}else q.isPoints?ft.setMode(H.POINTS):q.isSprite&&ft.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let dn=q._multiDrawStarts,Le=q._multiDrawCounts,xn=q._multiDrawCount,lt=Te?_.get(Te).bytesPerElement:1,Gs=w.get(W).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)Gs.setValue(H,"_gl_DrawID",hn),ft.render(dn[hn]/lt,Le[hn])}else if(q.isInstancedMesh)ft.renderInstances(Pe,Bt,q.count);else if(K.isInstancedBufferGeometry){let dn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Le=Math.min(K.instanceCount,dn);ft.renderInstances(Pe,Bt,Le)}else ft.render(Pe,Bt)};function tp(M,O,K,W){G!==null&&M.isNodeMaterial&&G.setObject(W,M),Lt===!0&&ne.setState(M,K,!1),M.transparent===!0&&M.side===Jn&&M.forceSinglePass===!1?(M.side=Zt,M.needsUpdate=!0,Do(M,O,W),M.side=Mi,M.needsUpdate=!0,Do(M,O,W),M.side=Jn):Do(M,O,W)}this.compile=function(M,O,K=null){K===null&&(K=M),G!==null&&G.renderStart(M,O,K),E=Q.get(K),E.init(O),T.push(E),K.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),M!==K&&M.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),un=this.localClippingEnabled,Lt=ne.init(this.clippingPlanes,un),Lt===!0&&ne.setGlobalState(this.clippingPlanes,O),G!==null&&_e.render(E.state.shadowsArray,K,O);let W=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let ye=Me[Ie];tp(ye,K,O,q),W.add(ye)}else tp(Me,K,O,q),W.add(Me)}),E=T.pop(),G!==null&&G.renderEnd(),W},this.compileAsync=function(M,O,K=null){let W=this.compile(M,O,K);return new Promise(q=>{function Me(){if(W.forEach(function(Ie){let Te=w.get(Ie).currentProgram;(Te===void 0||Te.isReady())&&W.delete(Ie)}),W.size===0){q(M);return}setTimeout(Me,10)}gt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ku=null;function x0(M){ku&&ku(M)}function np(){Hs.stop()}function ip(){Hs.start()}let Hs=new ug;Hs.setAnimationLoop(x0),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(M){ku=M,he.setAnimationLoop(M),M===null?Hs.stop():Hs.start()},he.addEventListener("sessionstart",np),he.addEventListener("sessionend",ip),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;G!==null&&G.renderStart(M,O);let K=he.enabled===!0&&he.isPresenting===!0,W=I!==null&&(ce===null||K)&&I.begin(C,ce);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,O,ce),E=Q.get(M,T.length),E.init(O),E.state.textureUnits=B.getTextureUnits(),T.push(E),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Pt.setFromArrayCamera(O):Qe.setFromProjectionMatrix(Mt,Yn,O.reversedDepth),un=this.localClippingEnabled,Lt=ne.init(this.clippingPlanes,un),A=de.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ie=C.xr.getDepthSensingMesh();Ie!==null&&Bu(Ie,O,-1/0,C.sortObjects)}Bu(M,O,0,C.sortObjects),A.finish(),G!==null&&G.updateLights(E.state.lightsArray),C.sortObjects===!0&&A.sort(Ve,It),Rn=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Rn&&L.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&ne.beginShadows();let q=E.state.shadowsArray;if(_e.render(q,M,O),Lt===!0&&ne.endShadows(),(W&&I.hasRenderPass())===!1){let Ie=A.opaque,ye=A.transmissive;if(E.setupLights(),O.isArrayCamera){let Te=O.cameras;if(ye.length>0)for(let Ne=0,qe=Te.length;Ne<qe;Ne++){let tt=Te[Ne];rp(Ie,ye,M,tt)}Rn&&L.render(M);for(let Ne=0,qe=Te.length;Ne<qe;Ne++){let tt=Te[Ne];sp(A,M,tt,tt.viewport)}}else ye.length>0&&rp(Ie,ye,M,O),Rn&&L.render(M),sp(A,M,O)}ce!==null&&Z===0&&(B.updateMultisampleRenderTarget(ce),B.updateRenderTargetMipmap(ce)),W&&I.end(C),M.isScene===!0&&M.onAfterRender(C,M,O),ge.resetDefaultState(),$=-1,re=null,T.pop(),T.length>0?(E=T[T.length-1],B.setTextureUnits(E.state.textureUnits),Lt===!0&&ne.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,G!==null&&G.renderEnd()};function Bu(M,O,K,W){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Ie=O.isArrayCamera?Pt:Qe;if(!M.frustumCulled||M.intersectsFrustum(Ie)){W&&Dt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Mt);let ye=V.update(M),Te=M.material;Te.visible&&A.push(M,ye,Te,K,Dt.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let Ie=O.isArrayCamera?Pt:Qe;if(!M.frustumCulled||M.intersectsFrustum(Ie)){let ye=V.update(M),Te=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Dt.copy(M.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Dt.copy(ye.boundingSphere.center)),Dt.applyMatrix4(M.matrixWorld).applyMatrix4(Mt)),Array.isArray(Te)){let Ne=ye.groups;for(let qe=0,tt=Ne.length;qe<tt;qe++){let Pe=Ne[qe],nt=Te[Pe.materialIndex];nt&&nt.visible&&A.push(M,ye,nt,K,Dt.z,Pe,O)}}else Te.visible&&A.push(M,ye,Te,K,Dt.z,null,O)}}}let Me=M.children;for(let Ie=0,ye=Me.length;Ie<ye;Ie++)Bu(Me[Ie],O,K,W)}function sp(M,O,K,W){let{opaque:q,transmissive:Me,transparent:Ie}=M;E.setupLightsView(K),Lt===!0&&ne.setGlobalState(C.clippingPlanes,K),W&&ve.viewport(le.copy(W)),q.length>0&&rl(q,O,K),Me.length>0&&rl(Me,O,K),Ie.length>0&&rl(Ie,O,K),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function rp(M,O,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Pe=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new kn(1,1,{generateMipmaps:!0,type:Pe?ci:Dn,minFilter:$n,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let Me=E.state.transmissionRenderTarget[W.id],Ie=W.viewport||le;Me.setSize(Ie.z*C.transmissionResolutionScale,Ie.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Te=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(te),Se=C.getClearAlpha(),Se<1&&C.setClearColor(16777215,.5),C.clear(),Rn&&L.render(K);let qe=C.toneMapping;C.toneMapping=Si;let tt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Lt===!0&&ne.setGlobalState(C.clippingPlanes,W),rl(M,K,W),B.updateMultisampleRenderTarget(Me),B.updateRenderTargetMipmap(Me),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let nt=0,Bt=O.length;nt<Bt;nt++){let xt=O[nt],{object:ft,geometry:dn,material:Le,group:xn}=xt;if(Le.side===Jn&&ft.layers.test(W.layers)){let lt=Le.side;Le.side=Zt,Le.needsUpdate=!0,op(ft,K,W,dn,Le,xn),Le.side=lt,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(B.updateMultisampleRenderTarget(Me),B.updateRenderTargetMipmap(Me))}C.setRenderTarget(ye,Te,Ne),C.setClearColor(te,Se),tt!==void 0&&(W.viewport=tt),C.toneMapping=qe}function rl(M,O,K){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Me=M.length;q<Me;q++){let Ie=M[q],{object:ye,geometry:Te,group:Ne}=Ie,qe=Ie.material;qe.allowOverride===!0&&W!==null&&(qe=W),ye.layers.test(K.layers)&&op(ye,O,K,Te,qe,Ne)}}function op(M,O,K,W,q,Me){G!==null&&q.isNodeMaterial&&G.setObject(M,q),M.onBeforeRender(C,O,K,W,q,Me),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(C,O,K,W,M,Me),q.transparent===!0&&q.side===Jn&&q.forceSinglePass===!1?(q.side=Zt,q.needsUpdate=!0,C.renderBufferDirect(K,O,W,q,M,Me),q.side=Mi,q.needsUpdate=!0,C.renderBufferDirect(K,O,W,q,M,Me),q.side=Jn):C.renderBufferDirect(K,O,W,q,M,Me),M.onAfterRender(C,O,K,W,q,Me)}function ap(M){let O=0;for(let K of M)K.texture!==null&&O++;return O}function Do(M,O,K){O.isScene!==!0&&(O=_n);let W=w.get(M),q=E.state.lights,Me=E.state.shadowsArray,Ie=q.state.version,ye=X.getParameters(M,q.state,Me,O,K,E.state.lightProbeGridArray),Te=X.getProgramCacheKey(ye),Ne=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=y.get(M.envMap||W.environment,qe),W.envMapRotation=W.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,Ne===void 0&&(M.addEventListener("dispose",dt),Ne=new Map,W.programs=Ne,W.programVariants=new Map);let tt=Ne.get(Te);if(tt!==void 0){if(W.currentProgram===tt&&W.lightsStateVersion===Ie)return cp(M,ye),tt}else ye.uniforms=X.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,K,ye),M.onBeforeCompile(ye,C),tt=X.acquireProgram(ye,Te),Ne.set(Te,tt),W.uniforms=ye.uniforms;let Pe=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=ne.uniform),cp(M,ye),W.needsLights=S0(M),W.lightsStateVersion=Ie,W.needsLights&&(Pe.ambientLightColor.value=q.state.ambient,Pe.lightProbe.value=q.state.probe,Pe.sunLights.value=q.state.sun,Pe.sunLightShadows.value=q.state.sunShadow,Pe.directionalLights.value=q.state.directional,Pe.directionalLightShadows.value=q.state.directionalShadow,Pe.spotLights.value=q.state.spot,Pe.spotLightShadows.value=q.state.spotShadow,Pe.rectAreaLights.value=q.state.rectArea,Pe.ltc_1.value=q.state.rectAreaLTC1,Pe.ltc_2.value=q.state.rectAreaLTC2,Pe.pointLights.value=q.state.point,Pe.pointLightShadows.value=q.state.pointShadow,Pe.hemisphereLights.value=q.state.hemi,Pe.sunShadowMatrix.value=q.state.sunShadowMatrix,Pe.sunShadowCascade.value=q.state.sunShadowCascade,Pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pe.spotLightMatrix.value=q.state.spotLightMatrix,Pe.spotLightMap.value=q.state.spotLightMap,Pe.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=ap(E.state.lightProbeGridArray),W.currentProgram=tt,W.uniformsList=null,tt}function y0(M,O,K,W,q){let Me=w.get(M),Ie=Me.currentProgram.id+","+W+","+q,ye=Me.programVariants.get(Ie);return ye===void 0?(ye=Do(M,O,K),Me.programVariants.set(Ie,ye)):(Me.currentProgram=ye,Me.uniformsList=null,Me.outputColorSpace=W,Me.toneMapping=q),ye}function lp(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=co.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function cp(M,O){let K=w.get(M);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function v0(M,O,K,W,q){O.isScene!==!0&&(O=_n),B.resetTextureUnits();let Me=O.fog,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,ye=ce===null?C.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:$e.workingColorSpace,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ne=y.get(W.envMap||Ie,Te),qe=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,tt=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!K.morphAttributes.position,nt=!!K.morphAttributes.normal,Bt=!!K.morphAttributes.color,xt=Si;W.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(xt=C.toneMapping);let ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dn=ft!==void 0?ft.length:0,Le=w.get(W),xn=E.state.lights;if(Lt===!0&&(un===!0||M!==re)){let At=M===re&&W.id===$;ne.setState(W,M,At)}let lt=!1,Gs=!1;W.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==xn.state.version||q.isBatchedMesh&&Le.batching===!1||!q.isBatchedMesh&&Le.batching===!0||q.isBatchedMesh&&Le.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Le.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Le.instancing===!1||!q.isInstancedMesh&&Le.instancing===!0||q.isSkinnedMesh&&Le.skinning===!1||!q.isSkinnedMesh&&Le.skinning===!0||q.isInstancedMesh&&Le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Le.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Le.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Le.instancingMorph===!1&&q.morphTexture!==null||Le.envMap!==Ne||W.fog===!0&&Le.fog!==Me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ne.numPlanes||Le.numIntersection!==ne.numIntersection)||Le.vertexAlphas!==qe||Le.vertexTangents!==tt||Le.morphTargets!==Pe||Le.morphNormals!==nt||Le.morphColors!==Bt||Le.morphTargetsCount!==dn||Le.numLightProbeGrids!==ap(E.state.lightProbeGridArray)?lt=!0:(Le.outputColorSpace!==ye||Le.toneMapping!==xt)&&(Gs=!0):(lt=!0,Le.__version=W.version);let hn=Le.currentProgram;(lt===!0||Gs===!0)&&(hn=Gs===!0?y0(W,O,q,ye,xt):Do(W,O,q),G&&W.isNodeMaterial&&G.onUpdateProgram(W,hn,Le));let ol=!1,fs=!1,Vs=!1,rt=hn.getUniforms(),on=Le.uniforms;if(ve.useProgram(hn.program)&&(ol=!0,fs=!0,Vs=!0),W.id!==$&&($=W.id,fs=!0),ol||re!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),rt.setValue(H,"projectionMatrix",M.projectionMatrix),rt.setValue(H,"viewMatrix",M.matrixWorldInverse);let nn=rt.map.cameraPosition;nn!==void 0&&nn.setValue(H,Wn.setFromMatrixPosition(M.matrixWorld)),_t.logarithmicDepthBuffer&&rt.setValue(H,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&rt.setValue(H,"isOrthographic",M.isOrthographicCamera===!0),re!==M&&(re=M,fs=!0,Vs=!0)}if(Le.needsLights&&(xn.state.sunShadowMap.length>0&&rt.setValue(H,"sunShadowMap",xn.state.sunShadowMap,B),xn.state.directionalShadowMap.length>0&&rt.setValue(H,"directionalShadowMap",xn.state.directionalShadowMap,B),xn.state.spotShadowMap.length>0&&rt.setValue(H,"spotShadowMap",xn.state.spotShadowMap,B),xn.state.pointShadowMap.length>0&&rt.setValue(H,"pointShadowMap",xn.state.pointShadowMap,B)),q.isSkinnedMesh){rt.setOptional(H,q,"bindMatrix"),rt.setOptional(H,q,"bindMatrixInverse");let At=q.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),rt.setValue(H,"boneTexture",At.boneTexture,B))}q.isBatchedMesh&&(rt.setOptional(H,q,"batchingTexture"),rt.setValue(H,"batchingTexture",q._matricesTexture,B),rt.setOptional(H,q,"batchingIdTexture"),rt.setValue(H,"batchingIdTexture",q._indirectTexture,B),rt.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&rt.setValue(H,"batchingColorTexture",q._colorsTexture,B));let ni=K.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ie.update(q,K,hn),(fs||Le.receiveShadow!==q.receiveShadow)&&(Le.receiveShadow=q.receiveShadow,rt.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=hb()),fs){if(rt.setValue(H,"toneMappingExposure",C.toneMappingExposure),Le.needsLights&&M0(on,Vs),Me&&W.fog===!0&&se.refreshFogUniforms(on,Me),se.refreshMaterialUniforms(on,W,pe,Fe,E.state.transmissionRenderTarget[M.id]),Le.needsLights&&Le.numLightProbeGrids>0){let At=b,nn=0;for(let Ui of E.state.lightProbeGridArray)Ui.texture!==null&&(At.textures[nn]=Ui.texture,At.min[nn]=Ui.boundingBox.min,At.max[nn]=Ui.boundingBox.max,At.resolution[nn]=Ui.resolution,nn++);for(let Ui in At)At[Ui].length=nn;on.probesSH.value=At.textures,on.probesMin.value=At.min,on.probesMax.value=At.max,on.probesResolution.value=At.resolution}co.upload(H,lp(Le),on,B)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(co.upload(H,lp(Le),on,B),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&rt.setValue(H,"center",q.center),rt.setValue(H,"modelViewMatrix",q.modelViewMatrix),rt.setValue(H,"normalMatrix",q.normalMatrix),rt.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let At=W.uniformsGroups;for(let nn=0,Ui=At.length;nn<Ui;nn++){let dp=At[nn];Oe.update(dp,hn),Oe.bind(dp,hn)}}return hn}function M0(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function S0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(M,O,K){let W=w.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),w.get(M.texture).__webglTexture=O,w.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let K=w.get(M);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,K=0){ce=M,ee=O,Z=K;let W=null,q=!1,Me=!1;if(M){let ye=w.get(M);if(ye.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(H.FRAMEBUFFER,ye.__webglFramebuffer),le.copy(M.viewport),De.copy(M.scissor),Ge=M.scissorTest,ve.viewport(le),ve.scissor(De),ve.setScissorTest(Ge),$=-1;return}else if(ye.__webglFramebuffer===void 0)B.setupRenderTarget(M);else if(ye.__hasExternalTextures)B.rebindTextures(M,w.get(M.texture).__webglTexture,w.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qe=M.depthTexture;if(ye.__boundDepthTexture!==qe){if(qe!==null&&w.has(qe)&&(M.width!==qe.image.width||M.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(M)}}let Te=M.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Me=!0);let Ne=w.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?W=Ne[O][K]:W=Ne[O],q=!0):M.samples>0&&B.useMultisampledRTT(M)===!1?W=w.get(M).__webglMultisampledFramebuffer:Array.isArray(Ne)?W=Ne[K]:W=Ne,le.copy(M.viewport),De.copy(M.scissor),Ge=M.scissorTest}else le.copy(Be).multiplyScalar(pe).floor(),De.copy(at).multiplyScalar(pe).floor(),Ge=ut;if(K!==0&&(W=Y),ve.bindFramebuffer(H.FRAMEBUFFER,W)&&ve.drawBuffers(M,W),ve.viewport(le),ve.scissor(De),ve.setScissorTest(Ge),q){let ye=w.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,ye.__webglTexture,K)}else if(Me){let ye=O;for(let Te=0;Te<M.textures.length;Te++){let Ne=w.get(M.textures[Te]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Te,Ne.__webglTexture,K,ye)}}else if(M!==null&&K!==0){let ye=w.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,K)}$=-1};function up(M){let O=w.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=_t.textureFormatReadable(M.format),O.__typeReadable=_t.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,K,W,q,Me,Ie,ye=0){if(!(M&&M.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=w.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ie!==void 0&&(Te=Te[Ie],Array.isArray(Te)&&(Te=Te[0])),Te){ve.bindFramebuffer(H.FRAMEBUFFER,Te);try{let Ne=M.textures[ye],qe=Ne.format,tt=Ne.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ye);let Pe=up(Ne);if(Pe.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-W&&K>=0&&K<=M.height-q&&H.readPixels(O,K,W,q,me.convert(qe),me.convert(tt),Me)}finally{let Ne=ce!==null?w.get(ce).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(M,O,K,W,q,Me,Ie,ye=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=w.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ie!==void 0&&(Te=Te[Ie],Array.isArray(Te)&&(Te=Te[0])),Te)if(O>=0&&O<=M.width-W&&K>=0&&K<=M.height-q){ve.bindFramebuffer(H.FRAMEBUFFER,Te);let Ne=M.textures[ye],qe=Ne.format,tt=Ne.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ye);let Pe=up(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.bufferData(H.PIXEL_PACK_BUFFER,Me.byteLength,H.STREAM_READ),H.readPixels(O,K,W,q,me.convert(qe),me.convert(tt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Bt=ce!==null?w.get(ce).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Bt);let xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Fm(H,xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(nt),H.deleteSync(xt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,K=0){let W=Math.pow(2,-K),q=Math.floor(M.image.width*W),Me=Math.floor(M.image.height*W),Ie=O!==null?O.x:0,ye=O!==null?O.y:0;B.setTexture2D(M,0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Ie,ye,q,Me),ve.unbindTexture()},this.copyTextureToTexture=function(M,O,K=null,W=null,q=0,Me=0){let Ie,ye,Te,Ne,qe,tt,Pe,nt,Bt,xt=M.isCompressedTexture?M.mipmaps[Me]:M.image;if(K!==null)Ie=K.max.x-K.min.x,ye=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,Ne=K.min.x,qe=K.min.y,tt=K.isBox3?K.min.z:0;else{let rt=Math.pow(2,-q);Ie=Math.floor(xt.width*rt),ye=Math.floor(xt.height*rt),M.isDataArrayTexture?Te=xt.depth:M.isData3DTexture?Te=Math.floor(xt.depth*rt):Te=1,Ne=0,qe=0,tt=0}W!==null?(Pe=W.x,nt=W.y,Bt=W.z):(Pe=0,nt=0,Bt=0);let ft=me.convert(O.format),dn=me.convert(O.type),Le;O.isData3DTexture?(B.setTexture3D(O,0),Le=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(B.setTexture2DArray(O,0),Le=H.TEXTURE_2D_ARRAY):(B.setTexture2D(O,0),Le=H.TEXTURE_2D),ve.activeTexture(H.TEXTURE0),ve.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let xn=ve.getParameter(H.UNPACK_ROW_LENGTH),lt=ve.getParameter(H.UNPACK_IMAGE_HEIGHT),Gs=ve.getParameter(H.UNPACK_SKIP_PIXELS),hn=ve.getParameter(H.UNPACK_SKIP_ROWS),ol=ve.getParameter(H.UNPACK_SKIP_IMAGES);ve.pixelStorei(H.UNPACK_ROW_LENGTH,xt.width),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt.height),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,Ne),ve.pixelStorei(H.UNPACK_SKIP_ROWS,qe),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,tt);let fs=M.isDataArrayTexture||M.isData3DTexture,Vs=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let rt=w.get(M),on=w.get(O),ni=w.get(rt.__renderTarget),At=w.get(on.__renderTarget);ve.bindFramebuffer(H.READ_FRAMEBUFFER,ni.__webglFramebuffer),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let nn=0;nn<Te;nn++)fs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,w.get(M).__webglTexture,q,tt+nn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,w.get(O).__webglTexture,Me,Bt+nn)),H.blitFramebuffer(Ne,qe,Ne+Ie,qe+ye,Pe,nt,Pe+Ie,nt+ye,H.DEPTH_BUFFER_BIT,H.NEAREST);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||w.has(M)){let rt=w.get(M),on=w.get(O);ve.bindFramebuffer(H.READ_FRAMEBUFFER,U),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,J);for(let ni=0;ni<Te;ni++)fs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,rt.__webglTexture,q,tt+ni):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,rt.__webglTexture,q),Vs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,Me,Bt+ni):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,Me),q!==0?H.blitFramebuffer(Ne,qe,Ne+Ie,qe+ye,Pe,nt,Pe+Ie,nt+ye,H.COLOR_BUFFER_BIT,H.NEAREST):Vs?H.copyTexSubImage3D(Le,Me,Pe,nt,Bt+ni,Ne,qe,Ie,ye):H.copyTexSubImage2D(Le,Me,Pe,nt,Ne,qe,Ie,ye);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Vs?M.isDataTexture||M.isData3DTexture?H.texSubImage3D(Le,Me,Pe,nt,Bt,Ie,ye,Te,ft,dn,xt.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Le,Me,Pe,nt,Bt,Ie,ye,Te,ft,xt.data):H.texSubImage3D(Le,Me,Pe,nt,Bt,Ie,ye,Te,ft,dn,xt):M.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Me,Pe,nt,Ie,ye,ft,dn,xt.data):M.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Me,Pe,nt,xt.width,xt.height,ft,xt.data):H.texSubImage2D(H.TEXTURE_2D,Me,Pe,nt,Ie,ye,ft,dn,xt);ve.pixelStorei(H.UNPACK_ROW_LENGTH,xn),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,lt),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,Gs),ve.pixelStorei(H.UNPACK_SKIP_ROWS,hn),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,ol),Me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Le),ve.unbindTexture()},this.initRenderTarget=function(M){w.get(M).__webglFramebuffer===void 0&&B.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?B.setTextureCube(M,0):M.isData3DTexture?B.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?B.setTexture2DArray(M,0):B.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){ee=0,Z=0,ce=null,ve.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};function mh(n,e){if(e===Wd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ao||e===Ca){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===ao)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Mg(n){let e=new Map,t=new Map,i=n.clone();return Sg(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Sg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Sg(n.children[i],e.children[i],t)}var fo=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new tu(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new tu(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fh(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Qi.extractUrlBase(e);o=Qi.resolveURL(c,this.path)}else o=Qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ag){try{o[je.KHR_BINARY_GLTF]=new Oh(e)}catch(d){s&&s(d);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Wh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:o[d]=new vh;break;case je.KHR_DRACO_MESH_COMPRESSION:o[d]=new zh(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[d]=new kh;break;case je.KHR_MESH_QUANTIZATION:o[d]=new Bh;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function fb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Rt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yh=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ee(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],vn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ts(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new _a(u),c.distance=d;break;case"spot":c=new ga(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ei(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},vh=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return Zn}extendParams(e,t,i){let s=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},Mh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Sh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(r,r)}return Promise.all(s)}},bh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},wh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Th=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Eh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Nt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Ah=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Rh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(r[0],r[1],r[2],vn),Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ih=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(r[0],r[1],r[2],vn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Nt)),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Nh=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Uh=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},tu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},Fh=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let g of d){let v=new Xe,m=new z,p=new Mn,S=new z(1,1,1),R=new sa(g.geometry,g.material,h);for(let A=0;A<h;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,A),l.SCALE&&S.fromBufferAttribute(l.SCALE,A),R.setMatrixAt(A,v.compose(m,p,S));let b=null;for(let A in l)if(A==="_COLOR_0"){let E=l[A];R.instanceColor=new Xi(E.array,E.itemSize,E.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let x=R.geometry;b=new Ft,b.name=x.name;for(let T in x.attributes)b.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)b.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&b.setIndex(x.index),b.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)b.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(b.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(b.boundingSphere=x.boundingSphere.clone()),b.drawRange.start=x.drawRange.start,b.drawRange.count=x.drawRange.count,b.userData=Object.assign({},x.userData),R.geometry=b}let E=l[A];b.setAttribute(A,new Xi(E.array,E.itemSize,E.normalized))}St.prototype.copy.call(R,g),this.parser.assignFinalMaterial(R),f.push(R)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Ag="glTF",Na=12,bg={JSON:1313821514,BIN:5130562},Oh=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Na),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ag)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Na,r=new DataView(e,Na),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===bg.JSON){let c=new Uint8Array(e,Na+o,a);this.content=i.decode(c)}else if(l===bg.BIN){let c=Na+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let d=Gh[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=Gh[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],f=ho[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}d(f)},a,c,vn,h)})})}},kh=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Bh=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},nu=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,d=(i-t)/u,h=d*d,f=h*d,g=e*c,v=g-c,m=-2*f+3*h,p=f-h,S=1-m,R=p-h+d;for(let b=0;b!==a;b++){let A=o[v+b+a],E=o[v+b+l]*u,x=o[g+b+a],T=o[g+b]*u;r[b]=S*A+R*E+m*x+p*T}return r}},pb=new Mn,Hh=class extends nu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return pb.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ho={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wg={9728:Ut,9729:Yt,9984:cc,9985:ro,9986:lr,9987:$n},Tg={33071:qn,33648:kr,10497:Kn},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mb={CUBICSPLINE:void 0,LINEAR:Js,STEP:Zs},_h={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),n.DefaultMaterial}function dr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ei(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _b(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(i){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function xb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yb(n){let e,t=n.extensions&&n.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xh(t.attributes):e=n.indices+":"+xh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+xh(n.targets[i]);return e}function xh(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Vh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Mb=new Xe,Wh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new fa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return dr(r,a,s),Ei(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=gh[s.type],a=ho[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new qt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=gh[s.type],c=ho[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==d){let p=Math.floor(h/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,R=t.cache.get(S);R||(v=new c(a,p*f,s.count*f/u),R=new js(v,f/u),t.cache.add(S,R)),m=new vs(R,l,h%f/u,g)}else a===null?v=new c(s.count*l):v=new c(a,h,s.count*l),m=new qt(v,l,g);if(s.sparse!==void 0){let p=gh.SCALAR,S=ho[s.sparse.indices.componentType],R=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new S(o[1],R,s.sparse.count*p),E=new c(o[2],b,s.sparse.count*l);a!==null&&(m=new qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,T=A.length;x<T;x++){let I=A[x];if(m.setX(I,E[x*l]),l>=2&&m.setY(I,E[x*l+1]),l>=3&&m.setZ(I,E[x*l+2]),l>=4&&m.setW(I,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=wg[h.magFilter]||Yt,u.minFilter=wg[h.minFilter]||$n,u.wrapS=Tg[h.wrapS]||Kn,u.wrapT=Tg[h.wrapT]||Kn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,g){t.parse(h,f,g)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new Kt(m);p.needsUpdate=!0,f(p)}),t.load(Qi.resolveURL(h,r.path),v,void 0,g)})})}let d=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Ei(h,o),h.userData.mimeType=o.mimeType||vb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new bs,ln.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Jr,ln.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ai}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){let d=s[je.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],vn),a.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Nt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Jn);let u=r.alphaMode||_h.OPAQUE;if(u===_h.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===_h.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Zn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Zn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Zn){let d=r.emissiveFactor;a.emissive=new Ee().setRGB(d[0],d[1],d[2],vn)}return r.emissiveTexture!==void 0&&o!==Zn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Ei(d,r),t.associations.set(d,{materials:e}),r.extensions&&dr(s,d,r),d})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Eg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=yb(c),d=s[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Eg(new Ft,c,t),c.mode===Qn.TRIANGLE_STRIP?h=h.then(f=>mh(f,Ca)):c.mode===Qn.TRIANGLE_FAN&&(h=h.then(f=>mh(f,ao))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?gb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let v=u[f],m=o[f],p,S=c[f];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0){let R=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");R&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=R&&b?new na(v,S):new st(v,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Qn.LINES)p=new ra(v,S);else if(m.mode===Qn.LINE_STRIP)p=new Qs(v,S);else if(m.mode===Qn.LINE_LOOP)p=new oa(v,S);else if(m.mode===Qn.POINTS)p=new er(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&xb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ei(p,r),m.extensions&&dr(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&dr(s,d[0],r),d[0];let h=new an;r.extensions&&dr(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Xt(Kc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new sr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ei(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){a.push(d);let h=new Xe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ia(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],v=d[3],m=d[4],p=[];for(let R=0,b=h.length;R<b;R++){let A=h[R],E=f[R],x=g[R],T=v[R],I=m[R];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=i._createAnimationTracks(A,E,x,T,I);if(C)for(let D=0;D<C.length;D++)p.push(C[D])}let S=new ha(r,void 0,p);return Ei(S,s),S})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Mb)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new z().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Kr:c.length>1?u=new an:c.length===1?u=c[0]:u=new St,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Ei(u,r),r.extensions&&dr(i,u,r),r.matrix!==void 0){let d=new Xe;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new an;i.name&&(r.name=s.createUniqueName(i.name)),Ei(r,i),i.extensions&&dr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){let h=l[u];h.parent!==null?r.add(Mg(h)):r.add(h)}let c=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof ln||h instanceof Kt)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}As[r.path]===As.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(As[r.path]){case As.weights:u=Ji;break;case As.rotation:u=$i;break;case As.translation:case As.scale:u=ws;break;default:i.itemSize===1?u=Ji:u=ws;break}let d=s.interpolation!==void 0?mb[s.interpolation]:Js,h=this._getArrayFromAccessor(i);for(let f=0,g=l.length;f<g;f++){let v=new u(l[f]+"."+As[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Vh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof $i?Hh:nu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Sb(n,e,t){let i=e.attributes,s=new Bn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let u=Vh(ho[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,l=new z;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let v=Vh(ho[h.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new In;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Eg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Gh[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return $e.workingColorSpace!==vn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Ei(n,e),Sb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_b(n,e.targets,t):n})}var Cg="maydan_btns_v1",bb=[{id:"fire",t:"\u0646\u0627\u0631",x:.88,y:.8,s:.21,act:"fire"},{id:"fire2",t:"\u0646\u0627\u0631",x:.34,y:.86,s:.15,act:"fire"},{id:"ads",t:"\u062A\u0635\u0648\u064A\u0628",x:.72,y:.9,s:.15,act:"ads"},{id:"reload",t:"\u062A\u0639\u0645\u064A\u0631",x:.92,y:.6,s:.12,act:"reload"},{id:"swap",t:"\u062A\u0628\u062F\u064A\u0644",x:.78,y:.64,s:.12,act:"swap"},{id:"cam",t:"\u0646\u0638\u0631",x:.5,y:.62,s:.14,act:"cam"}];function wb(){let n={};try{n=JSON.parse(localStorage.getItem(Cg)||"{}")}catch{n={}}return bb.map(e=>Object.assign({},e,n[e.id]||{}))}function Rg(n){let e={};for(let t of n)e[t.id]={x:t.x,y:t.y,s:t.s};try{localStorage.setItem(Cg,JSON.stringify(e))}catch{}}function Ig(n,e,t,i,s){if(!("ontouchstart"in window)&&!/Android|iPhone/i.test(navigator.userAgent)&&!location.search.includes("touch"))return;let r=document.createElement("div");r.id="tc",r.style.cssText="position:fixed;inset:0;touch-action:none;z-index:5",document.body.appendChild(r);let o=wb(),a=!1,l=document.createElement("div"),c=document.createElement("div");l.style.cssText="position:absolute;left:4vmin;bottom:6vmin;width:26vmin;height:26vmin;border-radius:50%;background:#ffffff18;border:2px solid #ffffff40",c.style.cssText="position:absolute;left:9vmin;bottom:11vmin;width:16vmin;height:16vmin;border-radius:50%;background:#ffffff30;border:2px solid #ffffff55",r.appendChild(l),r.appendChild(c);let u={},d=(I,C)=>{let D=Math.min(innerWidth,innerHeight);C.style.width=C.style.height=I.s*D+"px",C.style.left=I.x*innerWidth-I.s*D/2+"px",C.style.top=I.y*innerHeight-I.s*D/2+"px"};for(let I of o){let C=document.createElement("div");C.textContent=I.t,C.dataset.id=I.id,C.style.cssText="position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font:bold 4vmin sans-serif;user-select:none;text-shadow:0 1px 2px #0008;background:"+(I.act==="fire"?"#d9402088":"#ffffff20")+";border:2px solid "+(I.act==="fire"?"#ff6a4a99":"#ffffff55"),r.appendChild(C),u[I.id]=C,d(I,C)}let h=document.createElement("div");h.textContent="\u2699",h.style.cssText="position:absolute;right:2vmin;top:2vmin;width:9vmin;height:9vmin;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#00000055;border:2px solid #ffffff44;color:#fff;font:bold 5vmin sans-serif",r.appendChild(h);let f=I=>o.find(C=>C.id===I),g=I=>{for(let C of o){let D=u[C.id],G=D.getBoundingClientRect();if(I.clientX>=G.left&&I.clientX<=G.right&&I.clientY>=G.top&&I.clientY<=G.bottom)return C}return null},v=I=>{I.act==="fire"?(n.firing=1,t()):I.act==="ads"?n.ads=n.ads?0:1:I.act==="reload"?i():I.act==="swap"&&s&&s()},m=null,p=null,S,R,b=null,A=null,E=null,x=null;r.addEventListener("touchstart",I=>{I.preventDefault();for(let C of I.changedTouches){if(a){let G=g(C);if(G){A={b:G,t0:{x:C.clientX,y:C.clientY},orig:{x:G.x,y:G.y}};continue}}let D=g(C);if(D&&D.act==="cam"){E=C.identifier,x={x:C.clientX,y:C.clientY};continue}if(D){D.act==="fire"?(b=C.identifier,n.firing=1,t(),u[D.id].style.background="#ff4a2acc"):v(D);continue}C.clientX<innerWidth*.42&&m===null?(m=C.identifier,S={x:C.clientX,y:C.clientY}):p===null&&(p=C.identifier,R={x:C.clientX,y:C.clientY})}},{passive:!1}),r.addEventListener("touchmove",I=>{I.preventDefault();for(let C of I.changedTouches){if(A){let D=A.b;D.x=A.orig.x+(C.clientX-A.t0.x)/innerWidth,D.y=A.orig.y+(C.clientY-A.t0.y)/innerHeight,D.x=Math.max(.05,Math.min(.95,D.x)),D.y=Math.max(.05,Math.min(.95,D.y)),d(D,u[D.id]);continue}if(C.identifier===m){let D=(C.clientX-S.x)/50,G=(C.clientY-S.y)/50;e.KeyD=D>.3,e.KeyA=D<-.3,e.KeyS=G>.3,e.KeyW=G<-.3;let Y=Math.min(1,Math.hypot(D,G)),U=Math.atan2(G,D);c.style.transform=`translate(${Math.cos(U)*Y*30}px,${Math.sin(U)*Y*30}px)`}else if(C.identifier===E){let D=n.ads?.0025:.005;n.yaw-=(C.clientX-x.x)*D,n.pitch=Math.max(-1.4,Math.min(1.4,n.pitch-(C.clientY-x.y)*D)),x={x:C.clientX,y:C.clientY}}else if(C.identifier===p){let D=n.ads?.0025:.005;n.yaw-=(C.clientX-R.x)*D,n.pitch=Math.max(-1.4,Math.min(1.4,n.pitch-(C.clientY-R.y)*D)),R={x:C.clientX,y:C.clientY}}}},{passive:!1});let T=I=>{for(let C of I.changedTouches)if(A&&(Rg(o),A=null),C.identifier===m&&(m=null,e.KeyW=e.KeyA=e.KeyS=e.KeyD=0,c.style.transform=""),C.identifier===p&&(p=null),C.identifier===E&&(E=null,x=null),C.identifier===b){b=null,n.firing=0;for(let D of o)D.act==="fire"&&(u[D.id].style.background="#d9402088")}};r.addEventListener("touchend",T),r.addEventListener("touchcancel",T),h.addEventListener("touchstart",I=>{I.preventDefault(),I.stopPropagation(),a=!a,r.style.background=a?"#00000022":"",h.style.background=a?"#0a84ffcc":"#00000055";for(let C of o)u[C.id].style.opacity=a?".85":"1";a||Rg(o)},{passive:!1}),addEventListener("resize",()=>{for(let I of o)d(I,u[I.id])}),window.__BTN=()=>({editing:a,layout:o.map(I=>({id:I.id,x:+I.x.toFixed(3),y:+I.y.toFixed(3),s:I.s}))})}var Tb="assets/audio/",rn=null,po=null,qh=!1,Xh=new Map;function Yh(){if(rn)return rn;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{rn=new n}catch{return null}return po=rn.createGain(),po.gain.value=.85,po.connect(rn.destination),rn}function Pg(){rn&&rn.state==="suspended"&&rn.resume().catch(()=>{})}function Lg(n){qh=!!n,po&&(po.gain.value=n?0:.85)}function Dg(n){if(!rn)return Promise.resolve(null);if(Xh.has(n))return Xh.get(n);let e=fetch(Tb+n).then(t=>t.ok?t.arrayBuffer():Promise.reject(0)).then(t=>new Promise((i,s)=>rn.decodeAudioData(t,i,s))).catch(()=>null);return Xh.set(n,e),e}function Ng(n){if(Yh())for(let e of n)Dg(e)}function Gn(n,{vol:e=1,rate:t=1,pan:i=0,delay:s=0}={}){!rn||qh||Dg(n).then(r=>{if(!r||qh||!rn)return;let o=rn.createBufferSource();o.buffer=r,o.playbackRate.value=t;let a=rn.createGain();a.gain.value=e;let l=a;if(rn.createStereoPanner){let c=rn.createStereoPanner();c.pan.value=i,a.connect(c),l=c}o.connect(a),l.connect(po),o.start(rn.currentTime+s)})}var Eb={rifle:"m16a4",smg:"mp5k",shotgun:"s686",sniper:"m24",pistol:"p92",lmg:"m249",knife:"machete",m762:"beryl",scar_l:"scarl",kar98k:"kar98",pp19:"bizon",r1895:"r45",sawed_off:"s1897",qbz:"qbu"},Ab={rifle:"rifle",m416:"rifle",m16a4:"rifle",scar_l:"rifle",qbz:"rifle",aug:"rifle",m762:"rifle",groza:"rifle",smg:"smg",ump45:"smg",uzi:"smg",vector:"smg",pp19:"smg",tommy:"smg",lmg:"lmg",m249:"lmg",dp28:"lmg",sniper:"sniper",sks:"sniper",mini14:"sniper",mk14:"sniper",kar98k:"sniper",m24:"sniper",awm:"sniper",shotgun:"shotgun",s686:"shotgun",sawed_off:"shotgun",pistol:"pistol",p92:"pistol",p1911:"pistol",deagle:"pistol",r1895:"pistol",knife:"pistol",grenade:"pistol"};function iu(n){return Ab[n]||"rifle"}var vt={fire(n,e,t){let i=Eb[n]||n,s=iu(n),r=(Math.random()-.5)*.12;if(e){Gn("suppressed/suppressed_shot_1.ogg",{vol:.8,pan:r});return}Gn(t||"weapons/"+i+".ogg",{vol:s==="pistol"?.75:.95,rate:.97+Math.random()*.06,pan:r})},dryFire(){Gn("handling/rifle_bolt_release.ogg",{vol:.5})},reload(n,e,t){Gn(t||"handling/"+iu(n)+"_reload_"+(e?"quick":"full")+".ogg",{vol:.85})},swap(n){Gn("handling/"+iu(n)+"_swap.ogg",{vol:.7})},ads(n,e){Gn("handling/"+iu(n)+"_ads_"+(e?"in":"out")+".ogg",{vol:.55})},step(n,e){let t=Rb[n]||"concrete",i=["concrete","metal","asphalt","gravel"].includes(t),s=1+Math.floor(Math.random()*3);Gn("footsteps/"+(i?"step_"+t+"_"+s:t+(e?"_run":"_walk"))+".ogg",{vol:e?.55:.35,rate:.95+Math.random()*.12})},hit(n){Gn("hitmarkers/"+(n?"hit_headshot":"hit_body")+".ogg",{vol:.8})},kill(){Gn("hitmarkers/kill_confirm.ogg",{vol:.8})},bullet(n){let e={sand:"sand",dirt:"dirt",wood:"wood",metal:"metal",rock:"concrete"}[n]||"concrete";Gn("impacts/bullet_"+e+".ogg",{vol:.5})},ui(n){Gn("ui/ui_"+(n||"click")+".ogg",{vol:.5})},loot(n){Gn("loot/crate_"+(n?"open":"close")+".ogg",{vol:.7})},death(){Gn("ui/death_cue.ogg",{vol:.8})}},Rb={sand:"sand",dirt:"dirt",mud_brick:"concrete",concrete:"concrete",stone:"gravel",rock:"gravel",metal:"metal",wood:"wood",paving:"asphalt",asphalt:"asphalt"},Ug=["ui/ui_click.ogg","ui/ui_confirm.ogg","hitmarkers/hit_body.ogg","hitmarkers/hit_headshot.ogg","hitmarkers/kill_confirm.ogg","footsteps/step_concrete_1.ogg","footsteps/step_concrete_2.ogg","footsteps/step_concrete_3.ogg","footsteps/sand_walk.ogg","footsteps/sand_run.ogg","footsteps/step_metal_1.ogg","footsteps/step_gravel_1.ogg","footsteps/step_asphalt_1.ogg","footsteps/step_wood_walk_1.ogg","impacts/bullet_concrete.ogg","impacts/bullet_sand.ogg","loot/crate_open.ogg","loot/crate_close.ogg","ui/death_cue.ogg","handling/rifle_reload_full.ogg","handling/rifle_swap.ogg","handling/rifle_ads_in.ogg","handling/rifle_ads_out.ogg","handling/smg_reload_full.ogg","handling/pistol_reload_full.ogg","handling/sniper_reload_full.ogg","handling/shotgun_reload_full.ogg","handling/lmg_reload_full.ogg","weapons/m416.ogg","weapons/mp5k.ogg","weapons/s686.ogg","weapons/p92.ogg","weapons/m24.ogg","weapons/m249.ogg"];var Kh={schema_version:1,game:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",source:"wpn_manifest.json (branch assets-weapons) \u2014 34 weapons",units:{damage:"per bullet at the body, 0-100 health scale (100 = full health)",rpm:"rounds per minute",reload_time:"seconds, tactical reload (round left in chamber)",reload_empty_time:"seconds, empty reload (bolt/charging handle released)",range_m:"metres where damage starts to fall off",falloff:"damage multiplier at max range (1.0 = no loss)",recoil_vertical:"degrees of muzzle climb per shot",recoil_horizontal:"degrees of horizontal kick per shot (magnitude, random sign)",spread_hip:"cone half-angle in degrees, hip fire",spread_ads:"cone half-angle in degrees, aimed",ads_time:"seconds from hip to fully aimed",move_speed_mult:"multiplier on base run speed while held",weight:"kg, counts against the backpack capacity"},categories:{"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629":"assault rifle",\u0642\u0646\u0627\u0635\u0629:"sniper / DMR",\u0631\u0634\u0627\u0634:"submachine gun",\u0645\u0633\u062F\u0633:"pistol",\u0634\u0648\u0632\u0646:"shotgun","\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641":"light machine gun",\u0633\u0643\u064A\u0646:"melee",\u0642\u0646\u0628\u0644\u0629:"throwable"},mount_rail_values:{picatinny:"flat top rail, takes any optic",ak_side:"AK side mount (dovetail), AK-pattern optics only",bolt_scope:"bolt-action scope bases, sniper scopes only",integrated:"fixed optic, no swap",none:"no optic socket"},weapons:[{id:"rifle",name_ar:"AKM",name_en:"AKM",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_rifle.glb",damage:47,headshot_mult:2,rpm:600,auto:!0,mag_size:30,reload_time:2.5,reload_empty_time:3.4,range_m:350,falloff:.75,recoil_vertical:2.2,recoil_horizontal:1.4,spread_hip:4,spread_ads:.8,ads_time:.32,move_speed_mult:.95,sound_fire:"weapons/akm.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"ak_side",weight:3.6,loot_tier:2},{id:"m416",name_ar:"\u0625\u0645 \u0664\u0661\u0666",name_en:"M416",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m416.glb",damage:41,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.1,reload_empty_time:3,range_m:380,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.9,spread_hip:3.5,spread_ads:.6,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/m416.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.4,loot_tier:2},{id:"m762",name_ar:"\u0625\u0645 \u0667\u0666\u0662",name_en:"Beryl M762",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m762.glb",damage:46,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.4,reload_empty_time:3.3,range_m:340,falloff:.75,recoil_vertical:2.4,recoil_horizontal:1.6,spread_hip:4.2,spread_ads:.85,ads_time:.32,move_speed_mult:.94,sound_fire:"weapons/beryl.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"ak_side",weight:3.8,loot_tier:2},{id:"scar_l",name_ar:"\u0633\u0643\u0627\u0631-\u0625\u0644",name_en:"SCAR-L",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_scar_l.glb",damage:41,headshot_mult:2,rpm:625,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:380,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.95,spread_hip:3.6,spread_ads:.62,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/scarl.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.3,loot_tier:2},{id:"qbz",name_ar:"\u0643\u064A\u0648 \u0628\u064A \u0632\u062F",name_en:"QBZ-95",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_qbz.glb",damage:41,headshot_mult:2,rpm:650,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:370,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.9,spread_hip:3.5,spread_ads:.6,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/qbu.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.3,loot_tier:2},{id:"m16a4",name_ar:"\u0625\u0645 \u0661\u0666 \u0625\u064A\u0647 \u0664",name_en:"M16A4",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m16a4.glb",damage:41,headshot_mult:2,rpm:750,auto:!1,mag_size:30,reload_time:2,reload_empty_time:2.9,range_m:400,falloff:.82,recoil_vertical:1.3,recoil_horizontal:.8,spread_hip:3.3,spread_ads:.55,ads_time:.29,move_speed_mult:.96,sound_fire:"weapons/m16a4.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.2,loot_tier:2,note_ar:"\u0636\u0631\u0628 \u062B\u0644\u0627\u062B\u064A (burst) \u0645\u0634 \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643 \u0643\u0627\u0645\u0644."},{id:"groza",name_ar:"\u062C\u0631\u0648\u0632\u0627",name_en:"Groza",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_groza.glb",damage:47,headshot_mult:2,rpm:750,auto:!0,mag_size:30,reload_time:2.6,reload_empty_time:3.5,range_m:300,falloff:.72,recoil_vertical:1.9,recoil_horizontal:1.2,spread_hip:3.8,spread_ads:.75,ads_time:.33,move_speed_mult:.94,sound_fire:"weapons/groza.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.5,loot_tier:3},{id:"aug",name_ar:"\u0623\u0648\u062C",name_en:"AUG A3",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_aug.glb",damage:41,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:390,falloff:.82,recoil_vertical:1.2,recoil_horizontal:.7,spread_hip:3.2,spread_ads:.5,ads_time:.28,move_speed_mult:.95,sound_fire:"weapons/aug.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"integrated",weight:3.6,loot_tier:3,note_ar:"\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0641\u064A\u0647 \u0633\u0643\u0648\u0628 \u0645\u062F\u0645\u062C\u061B \u0644\u0648 \u0627\u0644\u0644\u0627\u0639\u0628 \u0631\u0643\u0651\u0628 \u0633\u0643\u0648\u0628 \u062A\u0627\u0646\u064A \u064A\u062A\u062D\u0633\u0628 \u0628\u062F\u0644\u0647."},{id:"smg",name_ar:"\u0631\u0634\u0627\u0634 \u0622\u0644\u064A",name_en:"SMG (base)",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_smg.glb",damage:30,headshot_mult:2,rpm:800,auto:!0,mag_size:30,reload_time:1.9,reload_empty_time:2.7,range_m:120,falloff:.6,recoil_vertical:1,recoil_horizontal:.7,spread_hip:2.5,spread_ads:.85,ads_time:.25,move_speed_mult:.98,sound_fire:"weapons/mp5k.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.6,loot_tier:1},{id:"ump45",name_ar:"\u064A\u0648 \u0625\u0645 \u0628\u064A \u0664\u0665",name_en:"UMP45",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_ump45.glb",damage:35,headshot_mult:2,rpm:650,auto:!0,mag_size:25,reload_time:2,reload_empty_time:2.8,range_m:130,falloff:.62,recoil_vertical:1,recoil_horizontal:.7,spread_hip:2.6,spread_ads:.85,ads_time:.26,move_speed_mult:.98,sound_fire:"weapons/ump45.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.5,loot_tier:2},{id:"uzi",name_ar:"\u0623\u0648\u0632\u064A",name_en:"UZI",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_uzi.glb",damage:26,headshot_mult:2,rpm:1e3,auto:!0,mag_size:25,reload_time:1.7,reload_empty_time:2.5,range_m:90,falloff:.55,recoil_vertical:.9,recoil_horizontal:.8,spread_hip:2.8,spread_ads:.95,ads_time:.22,move_speed_mult:1,sound_fire:"weapons/uzi.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:2.4,loot_tier:1},{id:"vector",name_ar:"\u0641\u064A\u0643\u062A\u0648\u0631",name_en:"Vector",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_vector.glb",damage:31,headshot_mult:2,rpm:1100,auto:!0,mag_size:19,reload_time:1.8,reload_empty_time:2.6,range_m:100,falloff:.58,recoil_vertical:.8,recoil_horizontal:.6,spread_hip:2.4,spread_ads:.8,ads_time:.24,move_speed_mult:.99,sound_fire:"weapons/vector.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.7,loot_tier:2},{id:"tommy",name_ar:"\u062A\u0648\u0645\u064A",name_en:"Tommy Gun",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_tommy.glb",damage:38,headshot_mult:2,rpm:700,auto:!0,mag_size:50,reload_time:2.6,reload_empty_time:3.6,range_m:140,falloff:.65,recoil_vertical:1.2,recoil_horizontal:.9,spread_hip:2.9,spread_ads:.9,ads_time:.28,move_speed_mult:.95,sound_fire:"weapons/tommy.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:4.5,loot_tier:1,note_ar:"\u0645\u062E\u0632\u0646 \u0637\u0628\u0644\u0629 \u0665\u0660 \u2014 \u0623\u062B\u0642\u0644 \u0645\u0646 \u0628\u0627\u0642\u064A \u0627\u0644\u0631\u0634\u0627\u0634\u0627\u062A."},{id:"pp19",name_ar:"\u0628\u064A \u0628\u064A-\u0661\u0669",name_en:"PP-19 Bizon",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_pp19.glb",damage:35,headshot_mult:2,rpm:700,auto:!0,mag_size:53,reload_time:2.4,reload_empty_time:3.2,range_m:120,falloff:.6,recoil_vertical:1,recoil_horizontal:.8,spread_hip:2.6,spread_ads:.85,ads_time:.26,move_speed_mult:.98,sound_fire:"weapons/bizon.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.9,loot_tier:2,note_ar:"\u0645\u062E\u0632\u0646 \u062D\u0644\u0632\u0648\u0646\u064A \u0665\u0663."},{id:"shotgun",name_ar:"\u0634\u0648\u0632\u0646",name_en:"Shotgun (pump)",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_shotgun.glb",damage:108,headshot_mult:1.5,rpm:90,auto:!1,mag_size:5,reload_time:4.5,reload_empty_time:4.5,range_m:35,falloff:.25,recoil_vertical:3.2,recoil_horizontal:1,spread_hip:5,spread_ads:3.5,ads_time:.35,move_speed_mult:.96,sound_fire:"weapons/s1897.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:3.6,loot_tier:1,pellets:9,damage_per_pellet:12,note_ar:"\u0669 \u062D\u0628\u064A\u0628\u0627\u062A \xD7 \u0661\u0662 \u0636\u0631\u0631. \u0627\u0644\u062A\u0644\u0642\u064A\u0645 \u062D\u0628\u0629 \u062D\u0628\u0629 \u2014 reload_time \u0645\u0646 \u0641\u0627\u0636\u064A."},{id:"s686",name_ar:"\u0625\u0633 \u0666\u0668\u0666",name_en:"S686",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_s686.glb",damage:117,headshot_mult:1.5,rpm:200,auto:!1,mag_size:2,reload_time:2.2,reload_empty_time:2.2,range_m:30,falloff:.22,recoil_vertical:3.5,recoil_horizontal:1.2,spread_hip:5.2,spread_ads:3.6,ads_time:.34,move_speed_mult:.96,sound_fire:"weapons/s686.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:3.4,loot_tier:1,pellets:9,damage_per_pellet:13,note_ar:"\u0645\u0627\u0633\u0648\u0631\u062A\u064A\u0646 \u2014 \u0637\u0644\u0642\u062A\u064A\u0646 \u0648\u0631\u0627 \u0628\u0639\u0636 \u0628\u0633\u0631\u0639\u0629."},{id:"sawed_off",name_ar:"\u0634\u0648\u0632\u0646 \u0645\u0642\u0635\u0648\u0635",name_en:"Sawed-off",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_sawed_off.glb",damage:99,headshot_mult:1.5,rpm:200,auto:!1,mag_size:2,reload_time:2,reload_empty_time:2,range_m:20,falloff:.18,recoil_vertical:3.8,recoil_horizontal:1.5,spread_hip:5.8,spread_ads:4.2,ads_time:.3,move_speed_mult:1,sound_fire:"weapons/s686.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:2.4,loot_tier:1,pellets:9,damage_per_pellet:11,note_ar:"\u0645\u062F\u0649 \u0642\u0635\u064A\u0631 \u062C\u062F\u0627\u064B\u060C \u0636\u0631\u0631 \u0639\u0627\u0644\u064A \u0641\u064A \u0627\u0644\u0648\u0634."},{id:"sniper",name_ar:"\u0642\u0646\u0627\u0635\u0629",name_en:"Bolt-action sniper",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_sniper.glb",damage:90,headshot_mult:2.5,rpm:45,auto:!1,mag_size:5,reload_time:2.8,reload_empty_time:4.2,range_m:600,falloff:.95,recoil_vertical:4.5,recoil_horizontal:.6,spread_hip:5.5,spread_ads:.15,ads_time:.45,move_speed_mult:.85,sound_fire:"weapons/mosin.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:4.1,loot_tier:3},{id:"kar98k",name_ar:"\u0643\u0627\u0631 \u0669\u0668",name_en:"Kar98k",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_kar98k.glb",damage:95,headshot_mult:2.5,rpm:45,auto:!1,mag_size:5,reload_time:3,reload_empty_time:4.4,range_m:650,falloff:.95,recoil_vertical:4.8,recoil_horizontal:.6,spread_hip:5.6,spread_ads:.12,ads_time:.46,move_speed_mult:.84,sound_fire:"weapons/kar98.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:3.9,loot_tier:2},{id:"m24",name_ar:"\u0625\u0645 \u0662\u0664",name_en:"M24",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_m24.glb",damage:88,headshot_mult:2.5,rpm:50,auto:!1,mag_size:5,reload_time:2.9,reload_empty_time:4.3,range_m:620,falloff:.95,recoil_vertical:4.5,recoil_horizontal:.55,spread_hip:5.5,spread_ads:.12,ads_time:.44,move_speed_mult:.85,sound_fire:"weapons/m24.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:4,loot_tier:2},{id:"awm",name_ar:"\u0625\u064A\u0647 \u062F\u0628\u0644\u064A\u0648 \u0625\u0645",name_en:"AWM",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_awm.glb",damage:120,headshot_mult:2.5,rpm:40,auto:!1,mag_size:5,reload_time:3.2,reload_empty_time:4.6,range_m:800,falloff:.98,recoil_vertical:5.5,recoil_horizontal:.6,spread_hip:6,spread_ads:.1,ads_time:.48,move_speed_mult:.82,sound_fire:"weapons/awm.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:6.5,loot_tier:3,note_ar:"\u0623\u0642\u0648\u0649 \u0633\u0644\u0627\u062D \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u2014 \u0636\u0631\u0628\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u064A \u0627\u0644\u0631\u0627\u0633 \u0643\u0627\u0641\u064A\u0629."},{id:"sks",name_ar:"\u0625\u0633 \u0643\u064A \u0625\u0633",name_en:"SKS",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_sks.glb",damage:55,headshot_mult:2.5,rpm:400,auto:!1,mag_size:10,reload_time:2.4,reload_empty_time:3.4,range_m:450,falloff:.88,recoil_vertical:2,recoil_horizontal:1.2,spread_hip:3,spread_ads:.35,ads_time:.38,move_speed_mult:.9,sound_fire:"weapons/sks.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.9,loot_tier:2},{id:"mini14",name_ar:"\u0645\u064A\u0646\u064A \u0661\u0664",name_en:"Mini 14",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_mini14.glb",damage:46,headshot_mult:2.5,rpm:450,auto:!1,mag_size:20,reload_time:2.2,reload_empty_time:3.1,range_m:420,falloff:.88,recoil_vertical:1.6,recoil_horizontal:.9,spread_hip:2.8,spread_ads:.3,ads_time:.36,move_speed_mult:.92,sound_fire:"weapons/mini14.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.9,loot_tier:2},{id:"mk14",name_ar:"\u0625\u0645 \u0643\u064A \u0661\u0664",name_en:"Mk14 EBR",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_mk14.glb",damage:61,headshot_mult:2.5,rpm:400,auto:!0,mag_size:10,reload_time:2.5,reload_empty_time:3.5,range_m:500,falloff:.9,recoil_vertical:2.2,recoil_horizontal:1.4,spread_hip:3.2,spread_ads:.4,ads_time:.4,move_speed_mult:.88,sound_fire:"weapons/mk14.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:5.1,loot_tier:3},{id:"lmg",name_ar:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",name_en:"LMG (base)",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_lmg.glb",damage:40,headshot_mult:2,rpm:750,auto:!0,mag_size:100,reload_time:4.5,reload_empty_time:6,range_m:400,falloff:.7,recoil_vertical:2,recoil_horizontal:1.5,spread_hip:4.5,spread_ads:.9,ads_time:.45,move_speed_mult:.8,sound_fire:"weapons/mg3.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:8,loot_tier:3},{id:"dp28",name_ar:"\u062F\u064A \u0628\u064A \u0662\u0668",name_en:"DP-28",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_dp28.glb",damage:51,headshot_mult:2,rpm:550,auto:!0,mag_size:47,reload_time:4,reload_empty_time:5.2,range_m:400,falloff:.72,recoil_vertical:1.8,recoil_horizontal:1.2,spread_hip:4.2,spread_ads:.85,ads_time:.44,move_speed_mult:.82,sound_fire:"weapons/dp28.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:9.1,loot_tier:2,note_ar:"\u0645\u062E\u0632\u0646 \u0628\u0627\u0646 \u0664\u0667 \u0641\u0648\u0642 \u2014 \u0628\u062F\u0648\u0646 \u0631\u064A\u0643\u0629 \u0633\u0643\u0648\u0628 \u0641\u064A \u0627\u0644\u0645\u0648\u062F\u064A\u0644."},{id:"m249",name_ar:"\u0625\u0645 \u0662\u0664\u0669",name_en:"M249",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_m249.glb",damage:40,headshot_mult:2,rpm:750,auto:!0,mag_size:100,reload_time:5,reload_empty_time:7,range_m:420,falloff:.7,recoil_vertical:2.2,recoil_horizontal:1.6,spread_hip:4.6,spread_ads:.92,ads_time:.46,move_speed_mult:.78,sound_fire:"weapons/m249.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:8,loot_tier:3},{id:"pistol",name_ar:"\u0645\u0633\u062F\u0633",name_en:"Pistol (base)",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_pistol.glb",damage:25,headshot_mult:2,rpm:400,auto:!1,mag_size:15,reload_time:1.4,reload_empty_time:1.9,range_m:60,falloff:.55,recoil_vertical:1.2,recoil_horizontal:.6,spread_hip:3,spread_ads:1,ads_time:.22,move_speed_mult:1,sound_fire:"weapons/p18c.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1,loot_tier:1},{id:"deagle",name_ar:"\u062F\u064A\u0632\u0631\u062A \u0625\u064A\u062C\u0644",name_en:"Desert Eagle",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_deagle.glb",damage:62,headshot_mult:2,rpm:220,auto:!1,mag_size:7,reload_time:1.7,reload_empty_time:2.2,range_m:90,falloff:.65,recoil_vertical:2.6,recoil_horizontal:1,spread_hip:3.6,spread_ads:1.2,ads_time:.28,move_speed_mult:.98,sound_fire:"weapons/deagle.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.9,loot_tier:2},{id:"p92",name_ar:"\u0628\u064A \u0669\u0662",name_en:"P92",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_p92.glb",damage:28,headshot_mult:2,rpm:450,auto:!1,mag_size:15,reload_time:1.4,reload_empty_time:1.9,range_m:65,falloff:.55,recoil_vertical:1.1,recoil_horizontal:.6,spread_hip:2.8,spread_ads:.95,ads_time:.21,move_speed_mult:1,sound_fire:"weapons/p92.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:.96,loot_tier:1},{id:"p1911",name_ar:"\u0628\u064A \u0661\u0669\u0661\u0661",name_en:"P1911",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_p1911.glb",damage:42,headshot_mult:2,rpm:380,auto:!1,mag_size:7,reload_time:1.5,reload_empty_time:2,range_m:70,falloff:.58,recoil_vertical:1.5,recoil_horizontal:.7,spread_hip:3,spread_ads:1,ads_time:.23,move_speed_mult:1,sound_fire:"weapons/p1911.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.1,loot_tier:1},{id:"r1895",name_ar:"\u0622\u0631 \u0661\u0668\u0669\u0665",name_en:"R1895",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_r1895.glb",damage:55,headshot_mult:2,rpm:150,auto:!1,mag_size:6,reload_time:2.8,reload_empty_time:4.5,range_m:80,falloff:.6,recoil_vertical:2.4,recoil_horizontal:.8,spread_hip:3.4,spread_ads:1.1,ads_time:.3,move_speed_mult:.98,sound_fire:"weapons/r45.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.2,loot_tier:1,note_ar:"\u0623\u0633\u0637\u0648\u0627\u0646\u0629 \u0666 \u2014 \u0627\u0644\u062A\u0644\u0642\u064A\u0645 \u0637\u0644\u0642\u0629 \u0637\u0644\u0642\u0629\u060C \u0628\u0637\u064A\u0621."},{id:"knife",name_ar:"\u0633\u0643\u064A\u0646 \u0642\u062A\u0627\u0644",name_en:"Combat knife",category:"\u0633\u0643\u064A\u0646",category_en:"melee",model_file:"wpn_knife.glb",damage:55,headshot_mult:1,rpm:120,auto:!1,mag_size:0,reload_time:null,reload_empty_time:null,range_m:1.5,falloff:1,recoil_vertical:0,recoil_horizontal:0,spread_hip:0,spread_ads:0,ads_time:null,move_speed_mult:1.05,sound_fire:"weapons/machete.ogg",sound_reload:null,sound_reload_empty:null,sound_empty:null,mount_rail:"none",weight:.3,loot_tier:1,note_ar:"\u0633\u0644\u0627\u062D \u0623\u0628\u064A\u0636 \u2014 \u0645\u0641\u064A\u0634 \u0637\u0644\u0642\u0627\u062A \u0648\u0644\u0627 \u0645\u062C\u0644\u0629 \u0648\u0644\u0627 \u0633\u0643\u0648\u0628."},{id:"grenade",name_ar:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",name_en:"Frag grenade",category:"\u0642\u0646\u0628\u0644\u0629",category_en:"throwable",model_file:"wpn_grenade.glb",damage:150,headshot_mult:1,rpm:null,auto:!1,mag_size:1,reload_time:null,reload_empty_time:null,range_m:30,falloff:.15,recoil_vertical:0,recoil_horizontal:0,spread_hip:0,spread_ads:0,ads_time:null,move_speed_mult:1,sound_fire:"grenade/grenade_pin_pull.ogg",sound_reload:null,sound_reload_empty:null,sound_empty:null,mount_rail:"none",weight:.4,loot_tier:2,explosion_radius_m:8,sound_explode:"explosions/explosion_frag.ogg",note_ar:"\u0636\u0631\u0631 \u0627\u0646\u0641\u062C\u0627\u0631 \u0661\u0665\u0660 \u0641\u064A \u0627\u0644\u0645\u0631\u0643\u0632 \u0639\u0644\u0649 \u0646\u0635\u0641 \u0642\u0637\u0631 \u0668 \u0645\u061B sound_fire = \u0633\u062D\u0628 \u0627\u0644\u0641\u062A\u064A\u0644\u060C \u0648\u0627\u0644\u0627\u0646\u0641\u062C\u0627\u0631 explosions/explosion_frag.ogg."}]};var hr={schema_version:1,game:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",file:"loot_tables.json",branch:"mod-loot",updated:"2026-12-06",lang:"ar",depends_on:{wpn_specs:{branch:"mod-wpnspecs",path:"wpn_specs.json",schema_version:1,used_fields:["id","category_en","weight","loot_tier","mag_size"],rule:"\u0648\u0632\u0646 \u0643\u0644 \u0633\u0644\u0627\u062D \u0648\u0646\u062F\u0631\u062A\u0647 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641 \u062F\u0647\u060C \u0645\u0634 \u0645\u0643\u0631\u0631\u064A\u0646 \u0647\u0646\u0627."},maps:{branch:"assets-maps",path:"maydan-saqr-all.zip \u2192 maps/map_*.json",used_fields:["meta.map_id","meta.mode_id","meta.name_ar","loot_points[].id","loot_points[].tier","loot_points[].kind","loot_points[].position"]},engine:{branch:"maydan-src",paths:["src/data.js","src/main.js"],used:["LOOT (\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A)","spawnMapLoot","addLoot","AMMO"]},strings:{branch:"mod-strings",path:"strings_ar.json",used:"\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"}},fairness:{rule:"\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0628\u062A\u062F\u064A \u0645\u064A\u0632\u0629 \u0642\u062A\u0627\u0644\u064A\u0629 \u0644\u062D\u062F \u0639\u0644\u0649 \u062D\u0633\u0627\u0628 \u0627\u0644\u062A\u0627\u0646\u064A. \u0627\u0644\u0646\u062F\u0631\u0629 \u0644\u0644\u0634\u0643\u0644 \u0645\u0634 \u0644\u0644\u0642\u0648\u0629.",rules:["\u0627\u0644\u0646\u062F\u0631\u0629 \u0645\u0634 \u0628\u062A\u063A\u064A\u0631 \u0623\u064A \u0631\u0642\u0645: \u0636\u0631\u0631 \u0627\u0644\u0633\u0644\u0627\u062D \u0648\u0645\u0639\u062F\u0644 \u0646\u0627\u0631\u0647 \u0648\u0645\u062C\u0644\u062A\u0647 \u0648\u0627\u0631\u062A\u062F\u0627\u062F\u0647 \u0643\u0644\u0647\u0627 \u0645\u0646 wpn_specs.json \u0632\u064A \u0645\u0627 \u0647\u064A\u060C \u0645\u0647\u0645\u0627 \u0643\u0627\u0646\u062A \u0646\u062F\u0631\u062A\u0647.","\u0627\u0644\u062C\u062F\u0648\u0644 \u0648\u0627\u062D\u062F \u0644\u0643\u0644 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646. \u0645\u0641\u064A\u0634 \u0631\u0648\u0644 \u0644\u0643\u0644 \u0644\u0627\u0639\u0628 \u0648\u0644\u0627 \u0644\u0643\u0644 \u0641\u0631\u064A\u0642\u060C \u0648\u0645\u0641\u064A\u0634 \u062A\u0631\u062C\u064A\u062D \u0644\u062D\u062F.","\u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0645\u0646 \u0623\u064A \u062E\u0631\u064A\u0637\u0629 \u0628\u0646\u0641\u0633 \u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0633\u062E\u0629 (\u0623)\u060C \u0641\u0645\u0641\u064A\u0634 \u0646\u0633\u062E\u0629 \u0623\u0633\u0647\u0644 \u0641\u064A \u0627\u0644\u0644\u0648\u062A \u0645\u0646 \u0627\u0644\u062A\u0627\u0646\u064A\u0629.","\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0645\u0643\u0627\u0641\u0622\u062A \u0634\u0643\u0644\u064A \u0628\u0633: \u0645\u0644\u0627\u0628\u0633 \u0648\u0623\u0644\u0648\u0627\u0646\u060C \u0648\u0645\u0641\u064A\u0634 \u0641\u064A\u0647 \u0641\u0644\u0648\u0633 \u0648\u0644\u0627 \u062D\u0627\u062C\u0629 \u0628\u062A\u063A\u064A\u0631 \u0627\u0644\u0623\u0631\u0642\u0627\u0645.","\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0627\u062F\u0629 \u0645\u0635\u0645\u062A\u0629: \u0645\u0641\u064A\u0634 \u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u0645\u0641\u064A\u0634 \u062F\u0645\u062C \u0645\u0639 \u0644\u0648\u0646 \u0627\u0644\u0623\u0631\u0636\u060C \u0641\u0627\u0644\u0644\u0648\u0646 \u0645\u0634 \u0628\u064A\u062E\u0641\u064A\u0643 \u0623\u0643\u062A\u0631.","\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647 \u0628\u062A\u062A\u0642\u0641\u0644: \u0643\u0644 \u0627\u0644\u0623\u0634\u0643\u0627\u0644 \u0648\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0644\u064A \u0645\u062A\u0627\u062D\u0629 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644 \u062A\u0641\u0636\u0644 \u0645\u062A\u0627\u062D\u0629."]},rarity:{tiers:[{id:"common",name_ar:"\u0639\u0627\u062F\u064A",wpn_specs_loot_tier:1,color:"#9aa7ad"},{id:"rare",name_ar:"\u0646\u0627\u062F\u0631",wpn_specs_loot_tier:2,color:"#3aa0d8"},{id:"epic",name_ar:"\u0623\u0633\u0637\u0648\u0631\u064A",wpn_specs_loot_tier:3,color:"#c9a227"}],tier_map_from_wpn_specs:{"1":"common","2":"rare","3":"epic"},stat_modifiers:"none",share_basis:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u062C\u0648\u0647 \u0627\u0644\u0641\u0626\u0629: \u0644\u0648 \u0637\u0644\u0639\u062A \u0627\u0644\u0641\u0626\u0629 \u062F\u064A\u060C \u0643\u0644 \u0645\u0633\u062A\u0648\u0649 \u0644\u064A\u0647 \u0627\u0644\u0646\u0633\u0628\u0629 \u062F\u064A. \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0644\u064A \u0641\u0626\u062A\u0647\u0627 \u0645\u0641\u064A\u0647\u0627\u0634 \u0648\u0644\u0627 \u0633\u0644\u0627\u062D = \u0635\u0641\u0631.",by_class_pct:{ar:{common:0,rare:75,epic:25},smg:{common:72,rare:28,epic:0},shotgun:{common:100,rare:0,epic:0},sniper:{common:0,rare:62,epic:38},lmg:{common:0,rare:45,epic:55},pistol:{common:85,rare:15,epic:0},melee:{common:100,rare:0,epic:0},throwable:{common:0,rare:100,epic:0}},by_class_tier_counts:{"ar|epic":2,"ar|rare":6,"lmg|epic":2,"lmg|rare":1,"melee|common":1,"pistol|common":4,"pistol|rare":1,"shotgun|common":3,"smg|common":3,"smg|rare":3,"sniper|epic":3,"sniper|rare":4,"throwable|rare":1},weapons:{rifle:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.6},m416:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.4},m762:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.8},scar_l:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.3},qbz:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.3},m16a4:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.2},groza:{class:"ar",rarity:"epic",weight_kg_from_wpn_specs:3.5},aug:{class:"ar",rarity:"epic",weight_kg_from_wpn_specs:3.6},smg:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:2.6},ump45:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.5},uzi:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:2.4},vector:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.7},tommy:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:4.5},pp19:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.9},shotgun:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:3.6},s686:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:3.4},sawed_off:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:2.4},sniper:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:4.1},kar98k:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:3.9},m24:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:4},awm:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:6.5},sks:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:3.9},mini14:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:2.9},mk14:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:5.1},lmg:{class:"lmg",rarity:"epic",weight_kg_from_wpn_specs:8},dp28:{class:"lmg",rarity:"rare",weight_kg_from_wpn_specs:9.1},m249:{class:"lmg",rarity:"epic",weight_kg_from_wpn_specs:8},pistol:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1},deagle:{class:"pistol",rarity:"rare",weight_kg_from_wpn_specs:1.9},p92:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:.96},p1911:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1.1},r1895:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1.2},knife:{class:"melee",rarity:"common",weight_kg_from_wpn_specs:.3},grenade:{class:"throwable",rarity:"rare",weight_kg_from_wpn_specs:.4}}},ammo:{weight_unit:"\u0643\u062C\u0645 \u0644\u0644\u0637\u0644\u0642\u0629 \u0627\u0644\u0648\u0627\u062D\u062F\u0629",items:[{id:"5.56",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0665.\u0665\u0666",strings_key:"ammo_556",weight_kg_per_round:.012,stack:180,classes:["ar","sniper","lmg"]},{id:"7.62",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0667.\u0666\u0662",strings_key:"ammo_762",weight_kg_per_round:.016,stack:180,classes:["ar","sniper","lmg","pistol"]},{id:"9mm",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0669 \u0645\u0644\u0645",strings_key:"ammo_9mm",weight_kg_per_round:.008,stack:180,classes:["smg","pistol"]},{id:"45",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0664\u0665",strings_key:"ammo_45acp",weight_kg_per_round:.014,stack:120,classes:["smg","pistol"]},{id:"12g",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0661\u0662",strings_key:"ammo_12g",weight_kg_per_round:.05,stack:40,classes:["shotgun"]},{id:"300",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0663\u0660\u0660 \u0645\u0627\u062C\u0646\u0645",strings_key:"ammo_300",weight_kg_per_round:.025,stack:30,classes:["sniper"]}]},ground_loot:{kinds:["weapon","ammo","heal","armor","helmet","bag","grenade"],point_kind_note:"\u0643\u0644 \u0646\u0642\u0637\u0629 \u0644\u0648\u062A \u0641\u064A \u0627\u0644\u062E\u0631\u0627\u064A\u0637 \u0646\u0648\u0639\u0647\u0627 crate \u0623\u0648 ground\u060C \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0627 \u0645\u062A\u062D\u062F\u062F \u0641\u064A \u0645\u0644\u0641 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0646\u0633\u0628\u0629 \u0627\u0644\u0646\u0627\u062F\u0631 \u0641\u064A \u0646\u0642\u0637 \u0627\u0644\u0640ground \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u0643\u0631\u0627\u062A\u064A\u0646 \u0641\u064A \u0661\u0660 \u062E\u0631\u0627\u064A\u0637 \u0645\u0646 \u0627\u0644\u0661\u0662\u060C \u0648\u0627\u0644\u0627\u0633\u062A\u062B\u0646\u0627\u0621 \u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u0648\u0646\u0633\u062E\u062A\u0647.",kind_notes:{weapon:"\u0633\u0644\u0627\u062D \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636\u060C \u0646\u062F\u0631\u062A\u0647 \u0645\u0646 \u0646\u0642\u0637\u0629 \u0627\u0644\u0644\u0648\u062A.",ammo:"\u062E\u0631\u0637\u0648\u0634 \u0644\u0644\u0646\u0648\u0639 \u0627\u0644\u0644\u064A \u0628\u064A\u0637\u0644\u0639 \u0641\u064A \u0627\u0644\u0646\u0642\u0637\u0629\u060C \u0646\u0641\u0633 \u0627\u0644\u0645\u0633\u062A\u0648\u0649.",heal:"\u0636\u0645\u0627\u062F\u0629 \u0623\u0648 \u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648 \u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641 \u0623\u0648 \u0645\u0633\u0643\u0646\u0627\u062A \u0623\u0648 \u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629 \u0623\u0648 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646.",armor:"\u062F\u0631\u0639 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",helmet:"\u062E\u0648\u0630\u0629 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",bag:"\u062D\u0642\u064A\u0628\u0629 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",grenade:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629 \u0623\u0648 \u062F\u062E\u0627\u0646 \u0623\u0648 \u0645\u064F\u0639\u0645\u064A\u0629 \u0623\u0648 \u0645\u0648\u0644\u0648\u062A\u0648\u0641."},engine_current_split:{weapon_pct:70,ammo_pct:30,source:"maydan-src/src/main.js \u2192 spawnMapLoot",note:"\u0627\u0644\u0643\u0648\u062F \u062F\u0644\u0648\u0642\u062A\u064A \u0628\u064A\u0631\u0645\u064A \u0633\u0644\u0627\u062D \u0623\u0648 \u0630\u062E\u064A\u0631\u0629 \u0628\u0633\u060C \u0648\u0627\u0644\u0647\u064A\u0644\u0633 \u0648\u0627\u0644\u0639\u062A\u0627\u062F \u0648\u0627\u0644\u0642\u0646\u0627\u0628\u0644 \u0644\u0633\u0647 \u0645\u0634 \u0639\u0646\u0627\u0635\u0631 \u0644\u0648\u062A \u0641\u064A \u0627\u0644\u0643\u0648\u062F."},per_map:{map_arena_yard:{name_ar:"\u0627\u0644\u062D\u0648\u0634",strings_key:"map_arena_yard",mode_id:"mode_arena",loot_points:38,points_by_tier:{common:30,rare:8,epic:0},point_kinds_in_map:{crate:20,ground:18},rare_rate_by_point_kind:{crate:{points:20,rare:2,rare_pct:10},ground:{points:18,rare:6,rare_pct:33.3}},mix_pct:{weapon:40,ammo:24,heal:16,armor:7,helmet:6,bag:3,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_arena_yard_b:{name_ar:"\u0627\u0644\u062D\u0648\u0634 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_arena_yard_b",mode_id:"mode_arena",loot_points:44,points_by_tier:{common:35,rare:9,epic:0},point_kinds_in_map:{crate:30,ground:14},rare_rate_by_point_kind:{crate:{points:30,rare:3,rare_pct:10},ground:{points:14,rare:6,rare_pct:42.9}},mix_pct:{weapon:40,ammo:24,heal:16,armor:7,helmet:6,bag:3,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_classic_falcon:{name_ar:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631",strings_key:"map_classic_falcon",mode_id:"mode_classic",loot_points:98,points_by_tier:{common:83,rare:15,epic:0},point_kinds_in_map:{crate:64,ground:34},rare_rate_by_point_kind:{crate:{points:64,rare:5,rare_pct:7.8},ground:{points:34,rare:10,rare_pct:29.4}},mix_pct:{weapon:34,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:2},map_classic_falcon_b:{name_ar:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_classic_falcon_b",mode_id:"mode_classic",loot_points:101,points_by_tier:{common:87,rare:14,epic:0},point_kinds_in_map:{crate:67,ground:34},rare_rate_by_point_kind:{crate:{points:67,rare:4,rare_pct:6},ground:{points:34,rare:10,rare_pct:29.4}},mix_pct:{weapon:34,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:2},map_control_fort:{name_ar:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A",strings_key:"map_control_fort",mode_id:"mode_control",loot_points:51,points_by_tier:{common:40,rare:11,epic:0},point_kinds_in_map:{crate:34,ground:17},rare_rate_by_point_kind:{crate:{points:34,rare:5,rare_pct:14.7},ground:{points:17,rare:6,rare_pct:35.3}},mix_pct:{weapon:36,ammo:21,heal:19,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_control_fort_b:{name_ar:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_control_fort_b",mode_id:"mode_control",loot_points:54,points_by_tier:{common:44,rare:10,epic:0},point_kinds_in_map:{crate:33,ground:21},rare_rate_by_point_kind:{crate:{points:33,rare:5,rare_pct:15.2},ground:{points:21,rare:5,rare_pct:23.8}},mix_pct:{weapon:36,ammo:21,heal:19,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_domination_oasis:{name_ar:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637",strings_key:"map_domination_oasis",mode_id:"mode_control",loot_points:82,points_by_tier:{common:69,rare:13,epic:0},point_kinds_in_map:{crate:49,ground:33},rare_rate_by_point_kind:{crate:{points:49,rare:3,rare_pct:6.1},ground:{points:33,rare:10,rare_pct:30.3}},mix_pct:{weapon:35,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_domination_oasis_b:{name_ar:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_domination_oasis_b",mode_id:"mode_control",loot_points:93,points_by_tier:{common:75,rare:18,epic:0},point_kinds_in_map:{crate:61,ground:32},rare_rate_by_point_kind:{crate:{points:61,rare:8,rare_pct:13.1},ground:{points:32,rare:10,rare_pct:31.2}},mix_pct:{weapon:35,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_tdm_ridge:{name_ar:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629",strings_key:"map_tdm_ridge",mode_id:"mode_team_deathmatch",loot_points:53,points_by_tier:{common:38,rare:15,epic:0},point_kinds_in_map:{crate:32,ground:21},rare_rate_by_point_kind:{crate:{points:32,rare:8,rare_pct:25},ground:{points:21,rare:7,rare_pct:33.3}},mix_pct:{weapon:38,ammo:23,heal:18,armor:8,helmet:6,bag:4,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_tdm_ridge_b:{name_ar:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_tdm_ridge_b",mode_id:"mode_team_deathmatch",loot_points:72,points_by_tier:{common:57,rare:15,epic:0},point_kinds_in_map:{crate:40,ground:32},rare_rate_by_point_kind:{crate:{points:40,rare:7,rare_pct:17.5},ground:{points:32,rare:8,rare_pct:25}},mix_pct:{weapon:38,ammo:23,heal:18,armor:8,helmet:6,bag:4,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_training_ground:{name_ar:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628",strings_key:"map_training_ground",mode_id:"mode_training",loot_points:12,points_by_tier:{common:11,rare:1,epic:0},point_kinds_in_map:{crate:6,ground:6},rare_rate_by_point_kind:{crate:{points:6,rare:1,rare_pct:16.7},ground:{points:6,rare:0,rare_pct:0}},mix_pct:{weapon:25,ammo:42,heal:17,armor:4,helmet:4,bag:4,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_training_ground_b:{name_ar:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_training_ground_b",mode_id:"mode_training",loot_points:12,points_by_tier:{common:11,rare:1,epic:0},point_kinds_in_map:{crate:6,ground:6},rare_rate_by_point_kind:{crate:{points:6,rare:1,rare_pct:16.7},ground:{points:6,rare:0,rare_pct:0}},mix_pct:{weapon:25,ammo:42,heal:17,armor:4,helmet:4,bag:4,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0}},proposed_epic_note:"\u0645\u0641\u064A\u0634 \u0648\u0644\u0627 \u0646\u0642\u0637\u0629 \u0644\u0648\u062A \u0628\u0645\u0633\u062A\u0648\u0649 \u0623\u0633\u0637\u0648\u0631\u064A \u0641\u064A \u0627\u0644\u0661\u0662 \u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0641\u0648\u0642 \u062F\u0647 \u0632\u064A\u0627\u062F\u0629 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629\u060C \u0648\u0645\u0634 \u0645\u062A\u0637\u0628\u0642 \u0641\u064A \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u062E\u0631\u0627\u064A\u0637."},reward_box:{opens_when:"\u0622\u062E\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629\u060C \u0641\u0648\u0632 \u0623\u0648 \u062E\u0633\u0627\u0631\u0629",count_per_match:1,contains_money:!1,contains_currency:!1,contains_combat_items:!1,can_be_bought:!1,rarity_weights_pct:{common:70,rare:25,epic:5},pool:{outfit:[{id:"outfit_desert",name_ar:"\u0632\u064A \u0627\u0644\u0635\u062D\u0631\u0627",rarity:"common"},{id:"outfit_night",name_ar:"\u0632\u064A \u0627\u0644\u0644\u064A\u0644",rarity:"common"},{id:"outfit_olive",name_ar:"\u0632\u064A \u0627\u0644\u0632\u064A\u062A\u0648\u0646\u064A",rarity:"common"},{id:"outfit_stone",name_ar:"\u0632\u064A \u0627\u0644\u062D\u062C\u0631",rarity:"rare"},{id:"outfit_tiger",name_ar:"\u0632\u064A \u0627\u0644\u0646\u0645\u0631",rarity:"rare"},{id:"outfit_winter",name_ar:"\u0632\u064A \u0627\u0644\u0634\u062A\u0627",rarity:"rare"},{id:"outfit_falcon",name_ar:"\u0632\u064A \u0627\u0644\u0635\u0642\u0631",rarity:"epic"},{id:"outfit_gold",name_ar:"\u0632\u064A \u0627\u0644\u062F\u0647\u0628\u064A",rarity:"epic"}],color:[{id:"color_red",name_ar:"\u0623\u062D\u0645\u0631",rarity:"common"},{id:"color_blue",name_ar:"\u0623\u0632\u0631\u0642",rarity:"common"},{id:"color_green",name_ar:"\u0623\u062E\u0636\u0631",rarity:"common"},{id:"color_sand",name_ar:"\u0631\u0645\u0644\u064A",rarity:"common"},{id:"color_black",name_ar:"\u0623\u0633\u0648\u062F",rarity:"common"},{id:"color_silver",name_ar:"\u0641\u0636\u064A",rarity:"rare"},{id:"color_turquoise",name_ar:"\u0641\u064A\u0631\u0648\u0632\u064A",rarity:"rare"},{id:"color_gold",name_ar:"\u062F\u0647\u0628\u064A",rarity:"epic"}]},duplicate_policy:"\u0644\u0648 \u0627\u0644\u0639\u0646\u0635\u0631 \u0645\u0639\u0627\u0643 \u062E\u0644\u0627\u0635\u060C \u0627\u0644\u0635\u0646\u062F\u0648\u0642 \u0628\u064A\u062A\u062C\u0627\u0647\u0644\u0647. \u0645\u0641\u064A\u0634 \u062A\u062D\u0648\u064A\u0644 \u0644\u0641\u0644\u0648\u0633 \u0648\u0645\u0641\u064A\u0634 \u0639\u0645\u0644\u0629.",not_in_box:["\u0623\u0633\u0644\u062D\u0629","\u0630\u062E\u064A\u0631\u0629","\u062F\u0631\u0639","\u062E\u0648\u0630\u0629","\u062D\u0642\u064A\u0628\u0629","\u0642\u0646\u0627\u0628\u0644","\u0647\u064A\u0644\u0633","\u0628\u062F\u0644\u0629 \u062A\u0645\u0648\u064A\u0647","\u0623\u064A \u062D\u0627\u062C\u0629 \u0628\u062A\u063A\u064A\u0631 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0633\u0644\u0627\u062D \u0623\u0648 \u0627\u0644\u0636\u0631\u0631 \u0623\u0648 \u0627\u0644\u0633\u0631\u0639\u0629"]},bag:{weight_unit:"\u0643\u062C\u0645",weapon_weight_source:"wpn_specs.json \u2192 weapons[].weight (\u0645\u0634 \u0645\u0643\u0631\u0631 \u0647\u0646\u0627)",counts_bag_itself:!0,capacity_kg:{none:8,bag_1:14,bag_2:20,bag_3:26},items:{heal:{bandage:{name_ar:"\u0636\u0645\u0627\u062F\u0629",strings_key:"heal_bandage",weight_kg:.1,stack:10,rarity:"common"},first_aid:{name_ar:"\u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648\u0644\u064A\u0629",strings_key:"heal_first_aid",weight_kg:.5,stack:5,rarity:"common"},med_kit:{name_ar:"\u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641",strings_key:"heal_med_kit",weight_kg:1.5,stack:2,rarity:"rare"},painkillers:{name_ar:"\u0645\u0633\u0643\u0646\u0627\u062A",strings_key:"heal_painkillers",weight_kg:.1,stack:5,rarity:"common"},energy_drink:{name_ar:"\u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629",strings_key:"heal_energy_drink",weight_kg:.35,stack:4,rarity:"common"},adrenaline:{name_ar:"\u0625\u0628\u0631\u0629 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646",strings_key:"heal_adrenaline",weight_kg:.2,stack:2,rarity:"rare"}},armor:{vest_1:{name_ar:"\u062F\u0631\u0639 \u0661",strings_key:"gear_vest_1",weight_kg:3,stack:1,rarity:"common"},vest_2:{name_ar:"\u062F\u0631\u0639 \u0662",strings_key:"gear_vest_2",weight_kg:4,stack:1,rarity:"rare"},vest_3:{name_ar:"\u062F\u0631\u0639 \u0663",strings_key:"gear_vest_3",weight_kg:5,stack:1,rarity:"epic"}},helmet:{helmet_1:{name_ar:"\u062E\u0648\u0630\u0629 \u0661",strings_key:"gear_helmet_1",weight_kg:1.2,stack:1,rarity:"common"},helmet_2:{name_ar:"\u062E\u0648\u0630\u0629 \u0662",strings_key:"gear_helmet_2",weight_kg:1.6,stack:1,rarity:"rare"},helmet_3:{name_ar:"\u062E\u0648\u0630\u0629 \u0663",strings_key:"gear_helmet_3",weight_kg:2,stack:1,rarity:"epic"}},bag:{bag_1:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0661",strings_key:"gear_bag_1",weight_kg:1,stack:1,rarity:"common"},bag_2:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0662",strings_key:"gear_bag_2",weight_kg:1.4,stack:1,rarity:"rare"},bag_3:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0663",strings_key:"gear_bag_3",weight_kg:1.8,stack:1,rarity:"epic"}},grenade:{grenade:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",strings_key:"throw_grenade",weight_kg:.4,stack:3,rarity:"rare"},smoke:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u062F\u062E\u0627\u0646",strings_key:"throw_smoke",weight_kg:.5,stack:3,rarity:"common"},flash:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u0645\u064F\u0639\u0645\u064A\u0629",strings_key:"throw_flash",weight_kg:.3,stack:3,rarity:"common"},molotov:{name_ar:"\u0645\u0648\u0644\u0648\u062A\u0648\u0641",strings_key:"throw_molotov",weight_kg:.7,stack:2,rarity:"rare"}}},example_loadout:{note:"\u0645\u062B\u0627\u0644 \u0628\u064A\u062A\u0623\u0643\u062F \u0625\u0646 \u0627\u0644\u0633\u0639\u0627\u062A \u0645\u0639\u0642\u0648\u0644\u0629",bag_2:{items:["rifle 3.6","5.56 \xD7 90 = 1.08","med_kit 1.5","vest_2 4.0","helmet_2 1.6","bag_2 1.4"],total_kg:13.18,capacity_kg:20},bag_3:{items:["awm 6.5","dp28 9.1","vest_3 5.0","helmet_3 2.0","bag_3 1.8","300 \xD7 15 = 0.375"],total_kg:24.775,capacity_kg:26}}},integration:{engine_tier_keys:["common","rare","epic"],map_loot_point_field:"loot_points[].tier",addloot_kinds_supported_today:["weapon","ammo"],addloot_kinds_needing_code:["heal","armor","helmet","bag","grenade"],engine_gaps:{weapons_never_in_LOOT:["rifle","dp28","sawed_off","r1895","sniper","lmg","knife","grenade"],duplicated_in_LOOT:{ump45:["common","rare"],m762:["rare","epic"]},rarity_mismatch_vs_wpn_specs:{ump45:{engine:["common","rare"],wpn_specs_loot_tier:2,should_be:"rare"},m762:{engine:["rare","epic"],wpn_specs_loot_tier:3,should_be:"epic"},m24:{engine:["epic"],wpn_specs_loot_tier:2,should_be:"rare"},deagle:{engine:["epic"],wpn_specs_loot_tier:2,should_be:"rare"}},epic_loot_points_in_any_map:0,note:"\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0645\u0627\u0634\u064A \u0639\u0644\u0649 wpn_specs\u060C \u0648\u0627\u0644\u0641\u0631\u0648\u0642 \u0641\u0648\u0642 \u0645\u062D\u062A\u0627\u062C\u0629 \u062A\u062A\u0635\u0644\u062D \u0641\u064A data.js \u0639\u0646\u062F \u0627\u0644\u0645\u0647\u0646\u062F\u0633."},ammo_id_note:"\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0630\u062E\u064A\u0631\u0629 \u0641\u064A data.js: '5.56','7.62','9mm','45','12g','300'\u060C \u0648\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0628\u064A\u0633\u062A\u062E\u062F\u0645 \u0646\u0641\u0633 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D."}};var Rs={"5.56":{ar:"\u0665.\u0665\u0666",color:13214247,stack:180},"7.62":{ar:"\u0667.\u0666\u0662",color:11565866,stack:180},"9mm":{ar:"\u0669 \u0645\u0645",color:9414202,stack:180},45:{ar:".\u0664\u0665",color:11045167,stack:120},"12g":{ar:"\u0661\u0662",color:11814442,stack:40},300:{ar:".\u0663\u0660\u0660",color:7311272,stack:30}},Nn={rifle:{ar:"\u0628\u0646\u062F\u0642\u064A\u0629",ammo:"5.56",dmg:31,rpm:660,mag:30,reload:2.2,auto:!0,tier:1},smg:{ar:"\u0631\u0634\u0627\u0634",ammo:"9mm",dmg:24,rpm:820,mag:30,reload:1.9,auto:!0,tier:1},shotgun:{ar:"\u0634\u0648\u0632\u0646",ammo:"12g",dmg:18,rpm:120,mag:5,reload:3.4,auto:!1,pellets:8,tier:1},sniper:{ar:"\u0642\u0646\u0627\u0635\u0629",ammo:"7.62",dmg:78,rpm:50,mag:5,reload:3.6,auto:!1,tier:2},pistol:{ar:"\u0645\u0633\u062F\u0633",ammo:"9mm",dmg:30,rpm:400,mag:15,reload:1.6,auto:!1,tier:0},lmg:{ar:"\u0645\u062F\u0641\u0639 \u0631\u0634\u0627\u0634",ammo:"5.56",dmg:36,rpm:700,mag:75,reload:4.6,auto:!0,tier:2},knife:{ar:"\u0633\u0643\u064A\u0646\u0629",ammo:null,dmg:55,rpm:120,mag:1,reload:0,auto:!1,tier:0},grenade:{ar:"\u0642\u0646\u0628\u0644\u0629",ammo:null,dmg:90,rpm:30,mag:1,reload:0,auto:!1,tier:1},m416:{ar:"M416",ammo:"5.56",dmg:32,rpm:690,mag:30,reload:2.1,auto:!0,tier:2},m16a4:{ar:"M16A4",ammo:"5.56",dmg:34,rpm:780,mag:30,reload:2,auto:!1,tier:2},scar_l:{ar:"SCAR-L",ammo:"5.56",dmg:32,rpm:620,mag:30,reload:2.2,auto:!0,tier:2},qbz:{ar:"QBZ",ammo:"5.56",dmg:33,rpm:700,mag:30,reload:2.1,auto:!0,tier:2},aug:{ar:"AUG",ammo:"5.56",dmg:34,rpm:680,mag:30,reload:2.3,auto:!0,tier:3},m762:{ar:"Beryl M762",ammo:"7.62",dmg:44,rpm:700,mag:30,reload:2.4,auto:!0,tier:3},groza:{ar:"Groza",ammo:"7.62",dmg:39,rpm:750,mag:30,reload:2.6,auto:!0,tier:3},ump45:{ar:"UMP45",ammo:"45",dmg:35,rpm:620,mag:25,reload:2.4,auto:!0,tier:1},uzi:{ar:"UZI",ammo:"9mm",dmg:23,rpm:1e3,mag:25,reload:1.9,auto:!0,tier:1},vector:{ar:"Vector",ammo:"9mm",dmg:31,rpm:1090,mag:19,reload:2.1,auto:!0,tier:2},pp19:{ar:"PP-19 Bizon",ammo:"9mm",dmg:24,rpm:750,mag:53,reload:2.8,auto:!0,tier:1},tommy:{ar:"Tommy Gun",ammo:"45",dmg:30,rpm:700,mag:30,reload:2.9,auto:!0,tier:1},m249:{ar:"M249",ammo:"5.56",dmg:40,rpm:700,mag:100,reload:5.2,auto:!0,tier:3},dp28:{ar:"DP-28",ammo:"7.62",dmg:47,rpm:600,mag:47,reload:4.4,auto:!0,tier:2},sks:{ar:"SKS",ammo:"7.62",dmg:55,rpm:600,mag:10,reload:3,auto:!1,tier:2},mini14:{ar:"Mini 14",ammo:"5.56",dmg:48,rpm:700,mag:20,reload:2.8,auto:!1,tier:2},mk14:{ar:"Mk14",ammo:"7.62",dmg:61,rpm:600,mag:10,reload:3.2,auto:!1,tier:3},kar98k:{ar:"Kar98k",ammo:"7.62",dmg:79,rpm:55,mag:5,reload:3.8,auto:!1,tier:2},m24:{ar:"M24",ammo:"7.62",dmg:84,rpm:55,mag:5,reload:3.9,auto:!1,tier:3},awm:{ar:"AWM",ammo:"300",dmg:105,rpm:40,mag:5,reload:4.4,auto:!1,tier:3},s686:{ar:"S686",ammo:"12g",dmg:24,rpm:200,mag:2,reload:2.6,auto:!1,pellets:9,tier:1},sawed_off:{ar:"Sawed-off",ammo:"12g",dmg:22,rpm:180,mag:2,reload:2.4,auto:!1,pellets:9,tier:1},p92:{ar:"P92",ammo:"9mm",dmg:35,rpm:400,mag:15,reload:1.7,auto:!1,tier:0},p1911:{ar:"P1911",ammo:"45",dmg:42,rpm:350,mag:7,reload:1.9,auto:!1,tier:0},deagle:{ar:"Deagle",ammo:"45",dmg:62,rpm:300,mag:7,reload:2.2,auto:!1,tier:1},r1895:{ar:"R1895",ammo:"7.62",dmg:60,rpm:150,mag:7,reload:3.4,auto:!1,tier:0}},Zh={common:["p92","p1911","uzi","ump45","tommy","s686","smg","pistol","shotgun"],rare:["m416","scar_l","qbz","m16a4","sks","mini14","vector","pp19","ump45","m762","kar98k"],epic:["m249","awm","m24","mk14","groza","aug","m762","deagle"]},Og=n=>Nn[n]&&Nn[n].ammo||null,zg={};for(let n of Kh&&Kh.weapons||[])zg[n.id]=n;for(let n in Nn){let e=zg[n];if(!e)continue;let t=Nn[n];e.damage!=null&&(t.dmg=e.damage),e.rpm!=null&&(t.rpm=e.rpm),e.mag_size!=null&&(t.mag=e.mag_size),e.reload_time!=null&&(t.reload=e.reload_time),e.auto!=null&&(t.auto=!!e.auto),t.hs=e.headshot_mult||2,t.spreadHip=e.spread_hip,t.spreadAds=e.spread_ads,t.adsTime=e.ads_time,t.range=e.range_m,t.falloff=e.falloff,t.soundFire=e.sound_fire,t.soundReload=e.sound_reload,t.soundReloadEmpty=e.sound_reload_empty,t.nameEn=e.name_en}var Fg=hr&&hr.rarity&&hr.rarity.weapons||{},ns={common:[],rare:[],epic:[]};for(let n in Fg){let e=Fg[n].rarity;ns[e]&&Nn[n]&&ns[e].push(n)}for(let n in Nn)ns.common.includes(n)||ns.rare.includes(n)||ns.epic.includes(n)||Nn[n].ammo&&ns.common.push(n);var fr={common:[...new Set(ns.common)],rare:[...new Set(ns.rare)],epic:[...new Set(ns.epic)]};function kg(n){let e=hr&&hr.ground_loot&&hr.ground_loot.per_map||{};return e[n]&&+e[n].proposed_epic_points||0}var Bg={app_name:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",menu_play:"\u0627\u0644\u0639\u0628",menu_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",menu_weapons:"\u0627\u0644\u0623\u0633\u0644\u062D\u0629",menu_maps:"\u0627\u0644\u062E\u0631\u0627\u0626\u0637",menu_how_to_play:"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",menu_about:"\u0639\u0646 \u0627\u0644\u0644\u0639\u0628\u0629",menu_exit:"\u062E\u0631\u0648\u062C",menu_back:"\u0631\u062C\u0648\u0639",setup_title:"\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",setup_map:"\u0627\u062E\u062A\u0631 \u0627\u0644\u062E\u0631\u064A\u0637\u0629",setup_bot_count:"\u0639\u062F\u062F \u0627\u0644\u0628\u0648\u062A\u0627\u062A",setup_difficulty:"\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0639\u0648\u0628\u0629",difficulty_easy:"\u0633\u0647\u0644",difficulty_medium:"\u0645\u062A\u0648\u0633\u0637",difficulty_hard:"\u0635\u0639\u0628",setup_mode:"\u0646\u0645\u0637 \u0627\u0644\u0644\u0639\u0628",setup_start:"\u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",settings_graphics:"\u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645",settings_sound:"\u0627\u0644\u0635\u0648\u062A",quality_low:"\u0645\u0646\u062E\u0641\u0636\u0629",quality_medium:"\u0645\u062A\u0648\u0633\u0637\u0629",quality_high:"\u0639\u0627\u0644\u064A\u0629",quality_ultra:"\u0641\u0627\u0626\u0642\u0629",settings_shadows:"\u0627\u0644\u0638\u0644\u0627\u0644",settings_view_distance:"\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u0631\u0624\u064A\u0629",settings_show_fps:"\u0639\u0631\u0636 \u0639\u062F\u062F \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A",settings_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627",settings_aim_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",settings_scope_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0638\u0627\u0631",settings_crosshair:"\u0645\u0624\u0634\u0631 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",settings_language:"\u0627\u0644\u0644\u063A\u0629",lang_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",lang_english:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",settings_controls:"\u0627\u0644\u062A\u062D\u0643\u0645",settings_sensitivity_title:"\u0627\u0644\u062D\u0633\u0627\u0633\u064A\u0629",settings_hud_layout:"\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",layout_default:"\u0627\u0641\u062A\u0631\u0627\u0636\u064A",layout_custom:"\u062A\u0639\u062F\u064A\u0644",settings_button_size:"\u062D\u062C\u0645 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",size_small:"\u0635\u063A\u064A\u0631",size_medium:"\u0645\u062A\u0648\u0633\u0637",size_large:"\u0643\u0628\u064A\u0631",settings_button_opacity:"\u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",opacity_faint:"\u062E\u0641\u064A\u0641\u0629",opacity_medium:"\u0645\u062A\u0648\u0633\u0637\u0629",opacity_solid:"\u0642\u0648\u064A\u0629",settings_dominant_hand:"\u064A\u062F \u0627\u0644\u062A\u062D\u0643\u0645",hand_right:"\u064A\u0645\u064A\u0646",hand_left:"\u0634\u0645\u0627\u0644",settings_sound_fx:"\u0627\u0644\u0645\u0624\u062B\u0631\u0627\u062A \u0627\u0644\u0635\u0648\u062A\u064A\u0629",settings_sound_footsteps:"\u0635\u0648\u062A \u0627\u0644\u0623\u0642\u062F\u0627\u0645",settings_sound_ambient:"\u0623\u0635\u0648\u0627\u062A \u0627\u0644\u0628\u064A\u0626\u0629",settings_vibration:"\u0627\u0644\u0627\u0647\u062A\u0632\u0627\u0632",vibration_on:"\u0645\u0641\u062A\u0648\u062D",vibration_off:"\u0645\u0642\u0641\u0648\u0644",toggle_on:"\u0645\u0641\u0639\u0651\u0644",toggle_off:"\u0645\u0639\u0637\u0651\u0644",settings_reset:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0636\u0628\u0637",hud_health:"\u0627\u0644\u0635\u062D\u0629",hud_ammo:"\u0627\u0644\u0630\u062E\u064A\u0631\u0629",hud_reload:"\u062A\u0644\u0642\u064A\u0645",hud_fire:"\u0625\u0637\u0644\u0627\u0642 \u0646\u0627\u0631",hud_aim:"\u062A\u0635\u0648\u064A\u0628",hud_scope:"\u0645\u0646\u0638\u0627\u0631",hud_crouch:"\u0627\u0646\u062D\u0646\u0627\u0621",hud_prone:"\u0627\u0646\u0628\u0637\u0627\u062D",hud_jump:"\u0642\u0641\u0632",hud_sprint:"\u062C\u0631\u064A",hud_kills:"\u0627\u0644\u0642\u062A\u0644\u0649",hud_players_left:"\u0627\u0644\u0645\u062A\u0628\u0642\u0648\u0646",hud_minimap:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629",hud_bag:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",hud_pickup:"\u0627\u0644\u062A\u0642\u0637",hud_use:"\u0627\u0633\u062A\u062E\u062F\u0645",hud_drop:"\u0627\u0631\u0645\u0650",hud_swap:"\u0628\u062F\u0651\u0644",hud_weapon_slot:"\u0633\u0644\u0627\u062D {n}",hud_out_of_zone:"\u062E\u0627\u0631\u062C \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",hud_return_to_zone:"\u0627\u0631\u062C\u0639 \u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",hud_vehicle_enter:"\u0627\u0631\u0643\u0628",hud_vehicle_exit:"\u0627\u0646\u0632\u0644",hud_no_ammo:"\u0627\u0644\u0630\u062E\u064A\u0631\u0629 \u062E\u0644\u0635\u062A",hud_low_health:"\u0635\u062D\u062A\u0643 \u0645\u0646\u062E\u0641\u0636\u0629",pause_title:"\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",pause_resume:"\u0627\u0633\u062A\u0626\u0646\u0627\u0641",pause_restart:"\u0627\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644",pause_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",pause_quit:"\u0645\u063A\u0627\u062F\u0631\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",class_assault_rifle:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0622\u0644\u064A\u0629",class_sniper:"\u0642\u0646\u0627\u0635\u0629",class_smg:"\u0631\u0634\u0627\u0634 \u0635\u063A\u064A\u0631",class_shotgun:"\u0634\u0648\u0632\u0646",class_pistol:"\u0645\u0633\u062F\u0633",class_dmr:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0642\u0646\u0635 \u062E\u0641\u064A\u0641\u0629",class_lmg:"\u0631\u0634\u0627\u0634 \u0645\u062A\u0648\u0633\u0637",attach_red_dot:"\u0646\u0642\u0637\u0629 \u062D\u0645\u0631\u0627\u0621",attach_scope_2x:"\u0645\u0646\u0638\u0627\u0631 \u0662\xD7",attach_scope_4x:"\u0645\u0646\u0638\u0627\u0631 \u0664\xD7",attach_scope_8x:"\u0645\u0646\u0638\u0627\u0631 \u0668\xD7",attach_suppressor:"\u0643\u0627\u062A\u0645 \u0635\u0648\u062A",attach_compensator:"\u0645\u062E\u0641\u0641 \u0627\u0631\u062A\u062F\u0627\u062F",attach_flash_hider:"\u0645\u062E\u0641\u064A \u0644\u0647\u0628",attach_ext_mag:"\u0645\u062E\u0632\u0646 \u0645\u0648\u0633\u0651\u0639",attach_quick_mag:"\u0645\u062E\u0632\u0646 \u0633\u0631\u064A\u0639",attach_grip_vertical:"\u0645\u0642\u0628\u0636 \u0639\u0645\u0648\u062F\u064A",attach_grip_angled:"\u0645\u0642\u0628\u0636 \u0645\u0627\u0626\u0644",attach_stock:"\u0645\u0633\u0646\u062F \u0643\u062A\u0641",attach_laser:"\u0644\u064A\u0632\u0631 \u062C\u0627\u0646\u0628\u064A",ammo_556:"\u062E\u0631\u0637\u0648\u0634 \u0665.\u0665\u0666",ammo_762:"\u062E\u0631\u0637\u0648\u0634 \u0667.\u0666\u0662",ammo_9mm:"\u062E\u0631\u0637\u0648\u0634 \u0669 \u0645\u0644\u0645",ammo_45acp:"\u062E\u0631\u0637\u0648\u0634 \u0664\u0665",ammo_12g:"\u062E\u0631\u0637\u0648\u0634 \u0661\u0662",heal_bandage:"\u0636\u0645\u0627\u062F\u0629",heal_first_aid:"\u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648\u0644\u064A\u0629",heal_med_kit:"\u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641",heal_energy_drink:"\u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629",heal_painkillers:"\u0645\u0633\u0643\u0646\u0627\u062A",heal_adrenaline:"\u0625\u0628\u0631\u0629 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646",gear_helmet_1:"\u062E\u0648\u0630\u0629 \u0661",gear_helmet_2:"\u062E\u0648\u0630\u0629 \u0662",gear_helmet_3:"\u062E\u0648\u0630\u0629 \u0663",gear_vest_1:"\u062F\u0631\u0639 \u0661",gear_vest_2:"\u062F\u0631\u0639 \u0662",gear_vest_3:"\u062F\u0631\u0639 \u0663",gear_bag_1:"\u062D\u0642\u064A\u0628\u0629 \u0661",gear_bag_2:"\u062D\u0642\u064A\u0628\u0629 \u0662",gear_bag_3:"\u062D\u0642\u064A\u0628\u0629 \u0663",gear_ghillie:"\u0628\u062F\u0644\u0629 \u062A\u0645\u0648\u064A\u0647",throw_grenade:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",throw_smoke:"\u0642\u0646\u0628\u0644\u0629 \u062F\u062E\u0627\u0646",throw_flash:"\u0642\u0646\u0628\u0644\u0629 \u0645\u064F\u0639\u0645\u064A\u0629",throw_molotov:"\u0645\u0648\u0644\u0648\u062A\u0648\u0641",bag_title:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",bag_capacity:"\u0627\u0644\u0633\u0639\u0629",bag_empty:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629 \u0641\u0627\u0636\u064A\u0629",bag_full:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629 \u0645\u0645\u062A\u0644\u0626\u0629",bag_equip:"\u062A\u062C\u0647\u064A\u0632",bag_item_count:"\xD7{n}",result_victory:"\u0641\u0632\u062A",result_defeat:"\u062E\u0633\u0631\u062A",result_rank:"\u062A\u0631\u062A\u064A\u0628\u0643",result_kills:"\u0627\u0644\u0642\u062A\u0644\u0649",result_damage:"\u0627\u0644\u0636\u0631\u0631",result_accuracy:"\u062F\u0642\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",result_headshots:"\u0637\u0644\u0642\u0627\u062A \u0627\u0644\u0631\u0623\u0633",result_survival_time:"\u0645\u062F\u0629 \u0627\u0644\u0628\u0642\u0627\u0621",result_best:"\u0623\u0641\u0636\u0644 \u0646\u062A\u064A\u062C\u0629",result_play_again:"\u0627\u0644\u0639\u0628 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",result_main_menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",result_share:"\u0634\u0627\u0631\u0643 \u0627\u0644\u0646\u062A\u064A\u062C\u0629",dlg_confirm:"\u062A\u0623\u0643\u064A\u062F",dlg_cancel:"\u0625\u0644\u063A\u0627\u0621",dlg_ok:"\u062D\u0633\u0646\u064B\u0627",dlg_yes:"\u0646\u0639\u0645",dlg_no:"\u0644\u0627",dlg_quit_title:"\u0627\u0644\u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629\u061F",dlg_quit_body:"\u0627\u0644\u0645\u0639\u0631\u0643\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0633\u062A\u0646\u062A\u0647\u064A",dlg_leave_title:"\u0645\u063A\u0627\u062F\u0631\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629\u061F",dlg_leave_body:"\u062A\u0642\u062F\u0645\u0643 \u0641\u064A \u0627\u0644\u062C\u0648\u0644\u0629 \u0647\u064A\u0636\u064A\u0639",dlg_reset_title:"\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A\u061F",dlg_reset_body:"\u0643\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0633\u062A\u0631\u062C\u0639 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A",err_storage:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u063A\u064A\u0631 \u0643\u0627\u0641\u064A\u0629",err_save_failed:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",err_load_failed:"\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062A\u062D\u0645\u064A\u0644",err_try_again:"\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",loading:"\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...",loading_map:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629...",countdown_ready:"\u0627\u0633\u062A\u0639\u062F...",match_start:"\u0627\u0646\u0637\u0644\u0642!",update_button:"\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0644\u0639\u0628\u0629",update_check:"\u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u062A\u062D\u062F\u064A\u062B",update_available:"\u064A\u0648\u062C\u062F \u062A\u062D\u062F\u064A\u062B \u062C\u062F\u064A\u062F",update_none:"\u0623\u0646\u062A \u0639\u0644\u0649 \u0623\u062D\u062F\u062B \u0625\u0635\u062F\u0627\u0631",report_problem:"\u0627\u0644\u0625\u0628\u0644\u0627\u063A \u0639\u0646 \u0645\u0634\u0643\u0644\u0629",contact_whatsapp:"\u062A\u0648\u0627\u0635\u0644 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",contact_email:"\u062A\u0648\u0627\u0635\u0644 \u0628\u0627\u0644\u0625\u064A\u0645\u064A\u0644",share_game:"\u0634\u0627\u0631\u0643 \u0627\u0644\u0644\u0639\u0628\u0629",share_text:"\u062C\u0631\u0651\u0628 \u0644\u0639\u0628\u0629 \u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631!",version:"\u0627\u0644\u0625\u0635\u062F\u0627\u0631",ammo_300:"\u062E\u0631\u0637\u0648\u0634 \u0663\u0660\u0660 \u0645\u0627\u062C\u0646\u0645",screen_main_menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",screen_mode_select:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0646\u0645\u0637 \u0627\u0644\u0644\u0639\u0628",screen_map_select:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062E\u0631\u064A\u0637\u0629",screen_match_setup:"\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",screen_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",screen_weapons:"\u0627\u0644\u0623\u0633\u0644\u062D\u0629",screen_how_to_play:"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",screen_about:"\u0639\u0646 \u0627\u0644\u0644\u0639\u0628\u0629",screen_loading:"\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644",screen_pause:"\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",screen_results:"\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629",screen_bag:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",button_play:"\u0627\u0644\u0639\u0628",button_start:"\u0627\u0628\u062F\u0623",button_continue:"\u062A\u0627\u0628\u0639",button_retry:"\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",button_close:"\u0625\u063A\u0644\u0627\u0642",button_save:"\u062D\u0641\u0638",button_apply:"\u062A\u0637\u0628\u064A\u0642",button_next:"\u0627\u0644\u062A\u0627\u0644\u064A",button_previous:"\u0627\u0644\u0633\u0627\u0628\u0642",button_select:"\u0627\u062E\u062A\u064A\u0627\u0631",button_details:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",mode_classic:"\u0643\u0644\u0627\u0633\u064A\u0643",mode_arena:"\u0633\u0627\u062D\u0629",mode_control:"\u0633\u064A\u0637\u0631\u0629",mode_team_deathmatch:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",mode_training:"\u062A\u062F\u0631\u064A\u0628",mode_classic_desc:"\u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u064A\u0628\u0642\u0649 \u062D\u064A\u064B\u0651\u0627 \u064A\u0641\u0648\u0632. \u062A\u0646\u0632\u0644 \u0628\u0627\u0644\u0645\u0638\u0644\u0629\u060C \u0648\u062A\u062C\u0645\u0639 \u0627\u0644\u0639\u062A\u0627\u062F\u060C \u0648\u0627\u0644\u062F\u0627\u0626\u0631\u0629 \u062A\u0636\u064A\u0642 \u062D\u062A\u0649 \u064A\u0628\u0642\u0649 \u0644\u0627\u0639\u0628 \u0648\u0627\u062D\u062F.",mode_arena_desc:"\u062E\u0631\u064A\u0637\u0629 \u0635\u063A\u064A\u0631\u0629 \u0645\u063A\u0644\u0642\u0629 \u0648\u0645\u0628\u0627\u0631\u0627\u0629 \u0633\u0631\u064A\u0639\u0629. \u0643\u0644 \u0645\u0631\u0629 \u062A\u0645\u0648\u062A \u0641\u064A\u0647\u0627 \u062A\u0639\u0648\u062F \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0631\u0643\u0629.",mode_control_desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u064A\u062A\u0646\u0627\u0641\u0633\u0627\u0646 \u0639\u0644\u0649 \u0646\u0642\u0627\u0637 \u0645\u062D\u062F\u062F\u0629. \u0643\u0644 \u0646\u0642\u0637\u0629 \u062A\u062D\u062A \u0633\u064A\u0637\u0631\u062A\u0643 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0627\u0637\u064B\u0627.",mode_team_deathmatch_desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u0648\u0648\u0642\u062A \u0645\u062D\u062F\u062F. \u0643\u0644 \u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0637\u0629.",mode_training_desc:"\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0639\u0644\u0645 \u062F\u0648\u0646 \u062E\u0633\u0627\u0631\u0629. \u062A\u062E\u062A\u0627\u0631 \u0639\u062F\u062F \u0627\u0644\u062E\u0635\u0648\u0645 \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0645.",map_classic_falcon:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631",map_classic_falcon_b:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_control_fort:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A",map_control_fort_b:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_arena_yard:"\u0627\u0644\u062D\u0648\u0634",map_arena_yard_b:"\u0627\u0644\u062D\u0648\u0634 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_tdm_ridge:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629",map_tdm_ridge_b:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_training_ground:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628",map_training_ground_b:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_domination_oasis:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637",map_domination_oasis_b:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_size_label:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629",map_size_value:"{w} \xD7 {d} \u0645\u062A\u0631",win_title:"\u0641\u0632\u062A!",win_message:"\u0623\u062F\u0627\u0621 \u0631\u0627\u0626\u0639. \u0641\u0631\u064A\u0642\u0643 \u0647\u0648 \u0627\u0644\u0641\u0627\u0626\u0632.",win_solo_message:"\u0643\u0646\u062A \u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u0641\u064A \u0627\u0644\u0645\u064A\u062F\u0627\u0646.",loss_title:"\u062E\u0633\u0631\u062A",loss_message:"\u0644\u0627 \u0628\u0623\u0633. \u062C\u0631\u0651\u0628 \u062E\u0637\u0629 \u0645\u062E\u062A\u0644\u0641\u0629 \u0641\u064A \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629.",loss_eliminated:"\u062A\u0645\u062A \u062A\u0635\u0641\u064A\u062A\u0643",draw_title:"\u062A\u0639\u0627\u062F\u0644",draw_message:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A \u0648\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0645\u062A\u0633\u0627\u0648\u064A\u0629.",team_score:"\u0646\u0642\u0627\u0637 \u0627\u0644\u0641\u0631\u064A\u0642",your_team:"\u0641\u0631\u064A\u0642\u0643",enemy_team:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062E\u0635\u0645",time_up:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A",bot_level_1:"\u0645\u0628\u062A\u062F\u0626",bot_level_2:"\u0633\u0647\u0644",bot_level_3:"\u0645\u062A\u0648\u0633\u0637",bot_level_4:"\u0635\u0639\u0628",bot_level_5:"\u062E\u0628\u064A\u0631",bot_level_1_desc:"\u064A\u062A\u062D\u0631\u0643 \u0628\u0628\u0637\u0621 \u0648\u064A\u062E\u0637\u0626 \u0627\u0644\u062A\u0635\u0648\u064A\u0628 \u0643\u062B\u064A\u0631\u064B\u0627. \u0645\u0646\u0627\u0633\u0628 \u0644\u0623\u0648\u0644 \u0645\u0631\u0629.",bot_level_2_desc:"\u064A\u0635\u0648\u0651\u0628 \u0628\u0634\u0643\u0644 \u0645\u0642\u0628\u0648\u0644 \u0648\u064A\u062A\u062D\u0631\u0643 \u062F\u0648\u0646 \u062A\u0646\u0633\u064A\u0642.",bot_level_3_desc:"\u064A\u062D\u062A\u0645\u064A \u0648\u064A\u0635\u0648\u0651\u0628 \u0628\u062F\u0642\u0629 \u0645\u0639\u0642\u0648\u0644\u0629. \u0645\u0628\u0627\u0631\u0627\u0629 \u0645\u062A\u0648\u0627\u0632\u0646\u0629.",bot_level_4_desc:"\u0633\u0631\u064A\u0639 \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0648\u064A\u0644\u062A\u0641 \u062D\u0648\u0644\u0643. \u064A\u062D\u062A\u0627\u062C \u062A\u0631\u0643\u064A\u0632\u064B\u0627.",bot_level_5_desc:"\u062F\u0642\u064A\u0642 \u0648\u0633\u0631\u064A\u0639 \u0648\u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u063A\u0637\u0627\u0621 \u0628\u0630\u0643\u0627\u0621. \u0627\u0644\u062A\u062D\u062F\u064A \u0627\u0644\u0623\u0642\u0648\u0649.",loading_generic:"\u062C\u0627\u0631\u064A \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u064A\u062F\u0627\u0646...",loading_map_named:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u062E\u0631\u064A\u0637\u0629 {name}...",loading_models:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062C\u0633\u0645\u0627\u062A...",loading_textures:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0627\u0645\u0627\u062A...",loading_bots:"\u062C\u0627\u0631\u064A \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u062E\u0635\u0648\u0645...",loading_almost_done:"\u0627\u0642\u062A\u0631\u0628\u0646\u0627 \u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629...",loading_wait:"\u0644\u062D\u0638\u0627\u062A \u0648\u064A\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628",error_generic:"\u062D\u062F\u062B \u062E\u0637\u0623 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_load_map:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_load_settings:"\u062A\u0639\u0630\u0651\u0631 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A. \u0633\u0646\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629.",error_save_settings:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",error_storage_full:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0645\u062A\u0644\u0626\u0629. \u0627\u062D\u0630\u0641 \u0628\u0639\u0636 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062B\u0645 \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_low_memory:"\u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u062C\u0647\u0627\u0632 \u0644\u0627 \u062A\u0643\u0641\u064A. \u0627\u062E\u0641\u0636 \u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645 \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",error_corrupt_data:"\u0628\u0639\u0636 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062A\u0627\u0644\u0641\u0629. \u0623\u0639\u062F \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0644\u0639\u0628\u0629.",error_update_failed:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u0627\u062A.",ui_layout_a:"\u062A\u062E\u0637\u064A\u0637 \u0623",ui_layout_b:"\u062A\u062E\u0637\u064A\u0637 \u0628",ui_side_title:"\u0627\u0644\u0641\u0631\u064A\u0642",ui_side_ally:"\u0645\u0639\u0627\u0643",ui_side_enemy:"\u0636\u062F\u0643",profile_title:"\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A",profile_name:"\u0627\u0633\u0645 \u0627\u0644\u0644\u0627\u0639\u0628",profile_name_hint:"\u0645\u0646 \u0663 \u0644\u0640 \u0661\u0666 \u062D\u0631\u0641\u060C \u0648\u0627\u0644\u0627\u0633\u0645 \u0628\u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0639\u0631\u0643\u0629.",profile_avatar:"\u0627\u0644\u0635\u0648\u0631\u0629",settings_master_volume:"\u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0639\u0627\u0645",slot_empty:"\u0645\u0643\u0627\u0646 \u0641\u0627\u0636\u064A",mode_defend:"\u0627\u0644\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",mode_defend_desc:"\u0645\u0648\u062C\u0627\u062A \u0645\u062A\u062A\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0646\u0642\u0637\u0629 \u0648\u0627\u062D\u062F\u0629. \u0635\u0645\u062F \u0644\u0623\u0637\u0648\u0644 \u0648\u0642\u062A.",mode_solo_time:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",mode_solo_desc:"\u0644\u0648\u062D\u062F\u0643 \u0636\u062F \u0627\u0644\u0628\u0648\u062A\u0627\u062A\u060C \u0623\u0639\u0644\u0649 \u0639\u062F\u062F \u0642\u062A\u0644 \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0648\u0642\u062A \u064A\u062E\u0644\u0635.",mode_challenge_3:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",mode_challenge_desc:"\u0663 \u062F\u0642\u0627\u064A\u0642 \u0628\u0633. \u0627\u0642\u062A\u0644 \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u062A\u0642\u062F\u0631 \u0639\u0644\u064A\u0647."};var Lb=Bg||{},Db=new Set;function Ai(n,e){let t=Lb[n];if(t==null)return Db.add(n),n;if(e)for(let i in e)t=t.split("{"+i+"}").join(String(e[i]));return t}var pr=new Map;function Tn(n,e){if(!n||typeof n!="string")throw new Error("register: name \u0645\u0637\u0644\u0648\u0628");return pr.has(n)&&console.warn("[shared] register: "+n+" \u0645\u0633\u062C\u0651\u0644\u0629 \u0642\u0628\u0644 \u0643\u062F\u0647\u060C \u0627\u0633\u062A\u0628\u062F\u0627\u0644"),pr.set(n,e||{}),pr.get(n)}function Cs(n){return pr.get(n)}function Hg(n){let e=[...pr.keys()];for(let t of e){let i=pr.get(t);i&&typeof i.init=="function"&&i.init(n)}return e}function Gg(n,e){for(let t of pr.values())t&&typeof t.update=="function"&&t.update(n,e)}var Jh={scene:null,camera:null,renderer:null,sun:null,sky:null,P:null,W:null,keys:null,boxes:null,worldMeshes:null,bots:null,loot:null,ray:null,audio:null,strings:null},Ot=n=>String(n).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),is=(n,e,t)=>n<e?e:n>t?t:n,su=(n,e,t)=>n+(e-n)*t;function Vg(n){let e=n>>>0||1;return()=>(e=e*1103515245+12345&2147483647,e/2147483647)}var Ua=new Map;function Is(n,e){return Ua.has(n)||Ua.set(n,new Set),Ua.get(n).add(e),()=>Ua.get(n).delete(e)}function Ct(n,e){let t=Ua.get(n);if(t)for(let i of[...t])try{i(e)}catch(s){console.warn("[shared] listener error on "+n,s)}}var ui={SHOT:"shot",HIT:"hit",KILL:"kill",PLAYER_HIT:"player_hit",PLAYER_DEATH:"player_death",RELOAD_START:"reload_start",RELOAD_END:"reload_end",WEAPON_SWITCH:"weapon_switch",LOOT_TAKE:"loot_take",MAP_LOADED:"map_loaded",MATCH_START:"match_start",MATCH_END:"match_end"};var mo=null,$h=null,ru=null,Fa=null,ou=0;function Nb(){mo=document.getElementById("tip"),$h=document.getElementById("hp"),ru=document.getElementById("ammo"),Fa=document.getElementById("wname")}function Ps(n,e=1400){mo&&(mo.textContent=n,mo.style.opacity=1,ou=performance.now()+e)}function Wg(n,e){if(!$h||!ru||!n||!e)return;let t=e.def;if($h.textContent="\u202D"+Ot(Math.max(0,Math.round(n.hp)))+"\u202C \u2764",!t){ru.textContent="",Fa&&(Fa.textContent="");return}let i=t.ammo&&e.reserve[t.ammo]||0;ru.textContent="\u202D"+Ot(e.mag)+" / "+Ot(i)+"\u202C",Fa&&(Fa.textContent=t.ar+(t.ammo?" \xB7 "+Rs[t.ammo].ar:""))}Tn("hud",{init:Nb,update(n,e){ou&&e>ou&&mo&&(mo.style.opacity=0,ou=0)}});var tf={};w0(tf,{close:()=>vo,default:()=>Hb,getZoom:()=>Kg,init:()=>cu,isOpen:()=>za,open:()=>yo,setMask:()=>Zg,setOptic:()=>Oa,setZoom:()=>lu,toggle:()=>ef,update:()=>uu,zeroing:()=>Mo});var Ub="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669",au=n=>String(n).replace(/[0-9]/g,e=>Ub[+e]),Fb=n=>Math.abs(n-Math.round(n))<1e-6?au(Math.round(n)):au(Math.floor(n))+"."+au(Math.round(n%1*10)),Ob=n=>n*Math.PI/180,_o=(n,e,t)=>n<e?e:n>t?t:n,zb={"5.56":880,"7.62":800,"9mm":380,45:260,"12g":400,300:900},jh=9.81,go={red_dot:{ar:"\u0631\u064A\u062F \u062F\u0648\u062A",ret:"reticle_red_dot.png",zmin:1,zmax:1,z:1,dot:1},holo:{ar:"\u0647\u0648\u0644\u0648",ret:"reticle_holo.png",zmin:1,zmax:1,z:1,dot:1},"2x":{ar:"\u0662\xD7",ret:"reticle_2x.png",zmin:1.5,zmax:2,z:2},"3x":{ar:"\u0663\xD7",ret:"reticle_3x.png",zmin:2.25,zmax:3,z:3},"4x":{ar:"\u0664\xD7",ret:"reticle_4x.png",zmin:3,zmax:4,z:4},"6x":{ar:"\u0666\xD7",ret:"reticle_6x.png",zmin:4.5,zmax:6,z:6},"8x":{ar:"\u0668\xD7",ret:"reticle_8x.png",zmin:6,zmax:8,z:8}},kb=[100,200,300,400,500,600,700,800],ue={ready:!1,open:!1,id:null,optic:null,z:1,zShown:1,zero:100,baseFov:60,savedFov:null,mask:.94,camera:null,weapon:null,base:"assets/",el:null,R:{}},Bb=`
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
`;function qg(){if(ue.ready||typeof document>"u")return;let n=document.createElement("style");n.textContent=Bb,(document.head||document.documentElement).appendChild(n);let e=document.createElement("div");e.id="sq-scope",e.innerHTML='<div class="hole"><div class="glass"></div><img class="ret" alt=""><div class="rim"></div><div class="zoom"><div class="trk"></div><div class="knb"></div></div><div class="zlbl"></div><div class="zero"><div class="b" data-d="-1">\u2212</div><div class="v"></div><div class="b" data-d="1">+</div></div></div>',(document.body||document.documentElement).appendChild(e);let t=a=>e.querySelector(a);ue.R={hole:t(".hole"),ret:t(".ret"),zoom:t(".zoom"),trk:t(".trk"),knb:t(".knb"),zlbl:t(".zlbl"),zero:t(".zero"),zval:t(".zero .v")},ue.el=e,ue.ready=!0;let i=ue.R.zoom,s=a=>{let l=i.getBoundingClientRect(),c=_o(1-(a.clientY-l.top)/(l.height||1),0,1),u=ue.optic||go["4x"];lu(u.zmin+(u.zmax-u.zmin)*c)},r=!1;i.addEventListener("pointerdown",a=>{r=!0;try{i.setPointerCapture(a.pointerId)}catch{}s(a),a.preventDefault(),a.stopPropagation()}),i.addEventListener("pointermove",a=>{r&&(s(a),a.preventDefault(),a.stopPropagation())});let o=a=>{r=!1;try{i.releasePointerCapture(a.pointerId)}catch{}};i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),ue.R.zero.addEventListener("pointerdown",a=>{let l=a.target.closest&&a.target.closest("[data-d]");l&&(Mo.set(ue.zero+ +l.dataset.d*100),a.preventDefault(),a.stopPropagation())}),xo()}function xo(){if(!ue.ready)return;let n=ue.optic||go["4x"];ue.R.ret.src=ue.base+"reticles/"+n.ret;let e=n.zmax>n.zmin;ue.R.zoom.classList.toggle("off",!e),ue.R.zlbl.textContent=Fb(ue.zShown)+"\xD7",ue.R.zlbl.style.display=e?"":"none";let t=e?(ue.zShown-n.zmin)/(n.zmax-n.zmin):1,i=ue.R.zoom.clientHeight||0,s=Math.max(0,i-20);ue.R.knb.style.top=10+(1-_o(t,0,1))*s+"px",ue.R.zval.innerHTML="\u062A\u0635\u0641\u064A\u0631 <b>"+au(ue.zero)+" \u0645</b>"}function Qh(n){let e=Math.tan(Ob(ue.baseFov)/2);return 2*Math.atan(e/Math.max(.2,n))*180/Math.PI}function Yg(){if(!ue.camera)return;let n=Qh(ue.zShown);Math.abs(ue.camera.fov-n)>.001&&(ue.camera.fov=n,ue.camera.updateProjectionMatrix&&ue.camera.updateProjectionMatrix())}function lu(n){let e=ue.optic||go["4x"],t=_o(+n||e.z,e.zmin,e.zmax);return ue.z=t,ue.open||(ue.zShown=t),xo(),t}function Kg(){return ue.z}function Oa(n){let e=go[n]||go["4x"];return ue.id=go[n]?n:"4x",ue.optic=e,ue.z=e.z,ue.zShown=e.z,xo(),ue.id}function yo(n){return qg(),n?Oa(n):ue.optic||Oa("4x"),!ue.open&&ue.camera&&(ue.savedFov=ue.camera.fov),ue.open=!0,ue.zShown=ue.z,ue.el&&ue.el.classList.add("on"),xo(),Yg(),ue.id}function vo(){ue.open=!1,ue.el&&ue.el.classList.remove("on"),ue.camera&&ue.savedFov!=null&&(ue.camera.fov=ue.savedFov,ue.camera.updateProjectionMatrix&&ue.camera.updateProjectionMatrix())}function ef(n){return ue.open?vo():yo(n),ue.open}function Zg(n){return ue.mask=_o(+n>=0?+n:.94,0,1),ue.el&&ue.el.style.setProperty("--mask",ue.mask),ue.mask}function za(){return ue.open}var Mo={get range(){return ue.zero},get steps(){return kb.slice()},get velocity(){let n=ue.weapon||{};return+n.muzzleVelocity||zb[n.ammo]||850},get angle(){let n=this.velocity,e=ue.zero;return Math.atan(jh*e/(2*n*n))},dropAt(n){let e=this.velocity,t=n/e;return .5*jh*t*t},hitOffset(n){let e=this.velocity,t=ue.zero,i=Math.atan(jh*t/(2*e*e));return n*Math.tan(i)-this.dropAt(n)},dir(n){if(!n)return n;let e=this.angle,t=Math.hypot(n.x,n.y,n.z)||1,i=Math.cos(e),s=Math.sin(e),r=n.x/t*i,o=n.y/t*i+s,a=n.z/t*i,l=Math.hypot(r,o,a)||1;return{x:r/l,y:o/l,z:a/l}},set(n){return ue.zero=_o(Math.round((+n||100)/100)*100,100,800),xo(),ue.zero},up(){return this.set(ue.zero+100)},down(){return this.set(ue.zero-100)}},Xg=null;function cu(n){return n=n||{},ue.camera=n.camera||null,ue.weapon=n.weapon||null,n.opticBase&&(ue.base=String(n.opticBase).replace(/\/*$/,"/")),+n.baseFov>0&&(ue.baseFov=+n.baseFov),n.mask!=null&&(ue.mask=_o(+n.mask,0,1)),qg(),ue.el&&ue.el.style.setProperty("--mask",ue.mask),ue.optic||Oa("4x"),Xg={setZoom:lu,getZoom:Kg,setOptic:Oa,open:yo,close:vo,toggle:ef,isOpen:za,setMask:Zg,overlay:ue.el,zeroing:Mo,state:()=>({open:ue.open,optic:ue.id,zoom:ue.z,zero:ue.zero,fov:ue.open?Qh(ue.zShown):null}),fov:()=>ue.open?Qh(ue.zShown):null},Xg}function uu(n){if(!ue.open)return;let e=1-Math.exp(-14*(n||.016));Math.abs(ue.zShown-ue.z)>1e-4&&(ue.zShown+=(ue.z-ue.zShown)*e,xo()),Yg()}var Hb={init:cu,update:uu,setZoom:lu,open:yo,close:vo,toggle:ef,zeroing:Mo};var Gb="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function Vt(n){return String(n).replace(/[0-9]/g,e=>Gb[+e])}function mt(n,e){let t=Number(n);return Number.isFinite(t)?t:e}function ei(n,e,t){return n<e?e:n>t?t:n}function Jg(n){return(n<10?"0":"")+n}function Vb(n){let e=Math.max(0,Math.ceil(n/1e3));return Jg(Math.floor(e/60))+":"+Jg(e%60)}function nf(n){return Vt(Vb(n))}function Wb(n){return Vt(Math.round(ei(n,0,1)*100))}function du(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function sf(n){let e=n>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var jg="maydan_modes_v1";function Xb(){try{if(typeof localStorage>"u")return{};let n=localStorage.getItem(jg),e=n?JSON.parse(n):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function $g(n){try{typeof localStorage<"u"&&localStorage.setItem(jg,JSON.stringify(n))}catch{}}var So={small:{id:"small",min:2,max:4,def:4,name:"\u0662\u2013\u0664 \u0644\u0627\u0639\u0628\u064A\u0646",map:.75},medium:{id:"medium",min:5,max:7,def:6,name:"\u0665\u2013\u0667 \u0644\u0627\u0639\u0628\u064A\u0646",map:1},large:{id:"large",min:8,max:10,def:10,name:"\u0668\u2013\u0661\u0660 \u0644\u0627\u0639\u0628\u064A\u0646",map:1.25}},qb=[3,5,10,15],ka=40,Yb=["\u0641\u0631\u064A\u0642 \u0623","\u0641\u0631\u064A\u0642 \u0628","\u0641\u0631\u064A\u0642 \u062C","\u0641\u0631\u064A\u0642 \u062F"],af=["\u0623","\u0628","\u062C","\u062F"],hu=["\u0641\u0647\u062F","\u0635\u0642\u0631","\u0646\u0645\u0631","\u0630\u0626\u0628","\u0623\u0633\u062F","\u0633\u064A\u0641","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631","\u0631\u0645\u0632\u064A","\u062C\u0628\u0644","\u0634\u0627\u0647\u064A\u0646","\u0628\u0627\u0632","\u0636\u0631\u063A\u0627\u0645","\u062D\u0631","\u0633\u0646\u0627\u0646","\u0642\u0646\u0627\u0635","\u0638\u0627\u0641\u0631","\u0645\u0647\u0646\u062F","\u0631\u0627\u0634\u062F","\u0639\u062F\u0646\u0627\u0646"],jt={classic:{id:"classic",key:"mode_classic",name:"\u0643\u0644\u0627\u0633\u064A\u0643",short:"\u0628\u0642\u0627\u0621",desc:"\u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u0623\u0648 \u0641\u0631\u064A\u0642 \u064A\u0641\u0636\u0644 \u062D\u064A \u064A\u0643\u0633\u0628. \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u0636\u064A\u0642 \u0648\u0627\u0644\u0644\u064A \u0628\u0631\u0651\u0627\u0647\u0627 \u0628\u064A\u0627\u062E\u062F \u0636\u0631\u0631.",descKey:"mode_classic_desc",teamBased:!0,teams:1,teamsAllowed:[1,2,3,4],times:[10,15],time:15,respawn:"none",tickets:0,zone:!0,zoneDps:1,scoreLimit:0,win:"survive",record:!1},arena:{id:"arena",key:"mode_arena",name:"\u0633\u0627\u062D\u0629",short:"\u0633\u0631\u064A\u0639",desc:"\u062E\u0631\u064A\u0637\u0629 \u0635\u063A\u064A\u0631\u0629 \u0645\u063A\u0644\u0642\u0629 \u0648\u0645\u0628\u0627\u0631\u0627\u0629 \u0633\u0631\u064A\u0639\u0629. \u0643\u0644 \u0645\u0631\u0629 \u062A\u0645\u0648\u062A \u0641\u064A\u0647\u0627 \u062A\u0639\u0648\u062F \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0631\u0643\u0629.",descKey:"mode_arena_desc",teamBased:!0,teams:1,teamsAllowed:[1,2,3,4],times:[3,5],time:5,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:25,win:"score",record:!1},control:{id:"control",key:"mode_control",name:"\u0633\u064A\u0637\u0631\u0629",short:"\u0646\u0642\u0637",desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u064A\u062A\u0646\u0627\u0641\u0633\u0627\u0646 \u0639\u0644\u0649 \u0646\u0642\u0627\u0637 \u0645\u062D\u062F\u062F\u0629. \u0643\u0644 \u0646\u0642\u0637\u0629 \u062A\u062D\u062A \u0633\u064A\u0637\u0631\u062A\u0643 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0627\u0637\u064B\u0627.",descKey:"mode_control_desc",teamBased:!0,teams:2,teamsAllowed:[2,3,4],times:[5,10,15],time:10,respawn:"tickets",tickets:ka,zone:!1,zoneDps:0,scoreLimit:200,pointRate:.5,captureSeconds:5,win:"score",record:!1},tdm:{id:"tdm",key:"mode_team_deathmatch",name:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",short:"\u0641\u0631\u0642",desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u0648\u0648\u0642\u062A \u0645\u062D\u062F\u062F. \u0643\u0644 \u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0637\u0629.",descKey:"mode_team_deathmatch_desc",teamBased:!0,teams:2,teamsAllowed:[2,3,4],times:[3,5,10,15],time:5,respawn:"tickets",tickets:ka,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!1},training:{id:"training",key:"mode_training",name:"\u062A\u062F\u0631\u064A\u0628",short:"\u062A\u0645\u0631\u064A\u0646",desc:"\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0639\u0644\u0645 \u062F\u0648\u0646 \u062E\u0633\u0627\u0631\u0629. \u062A\u062E\u062A\u0627\u0631 \u0639\u062F\u062F \u0627\u0644\u062E\u0635\u0648\u0645 \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0645.",descKey:"mode_training_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[],time:0,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"never",record:!1},defend:{id:"defend",key:"mode_defend",name:"\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",short:"\u062F\u0641\u0627\u0639",desc:"\u062A\u062D\u0645\u064A \u0646\u0642\u0637\u0629 \u0645\u0646 \u0645\u0648\u062C\u0627\u062A \u0623\u0639\u062F\u0627\u0621. \u0627\u0644\u0645\u0648\u062C\u0627\u062A \u0628\u062A\u0632\u064A\u062F \u0648\u062A\u0635\u0639\u0628\u060C \u0648\u0644\u0648 \u0627\u0644\u0646\u0642\u0637\u0629 \u0648\u0642\u0639\u062A \u062E\u0633\u0631\u062A.",descKey:"mode_defend_desc",teamBased:!0,coop:!0,teams:1,teamsAllowed:[1],times:[5,10,15],time:10,respawn:"tickets",tickets:ka,zone:!1,zoneDps:0,scoreLimit:0,win:"waves",record:!1,waves:6,waveDps:4,pointRadius:18,pointHp:100},solo:{id:"solo",key:"mode_solo_time",name:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",short:"\u0665 \u062F\u0642\u0627\u064A\u0642",desc:"\u062E\u0645\u0633 \u062F\u0642\u0627\u064A\u0642 \u0644\u0648\u062D\u062F\u0643. \u0623\u0639\u0644\u0649 \u0639\u062F\u062F \u0642\u062A\u0644 \u064A\u0643\u0633\u0628\u060C \u0648\u0627\u0644\u0631\u0642\u0645 \u0628\u064A\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643.",descKey:"mode_solo_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[5],time:5,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!0},challenge:{id:"challenge",key:"mode_challenge_3",name:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",short:"\u062A\u062D\u062F\u064A",desc:"\u062A\u0644\u0627\u062A \u062F\u0642\u0627\u064A\u0642 \u0628\u0633. \u0627\u0642\u062A\u0644 \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u0645\u0645\u0643\u0646 \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0648\u0642\u062A \u064A\u062E\u0644\u0635.",descKey:"mode_challenge_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[3],time:3,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!0}},Kb=["classic","control","tdm","arena","defend","solo","challenge","training"],Zb={mode_classic:"\u0643\u0644\u0627\u0633\u064A\u0643",mode_arena:"\u0633\u0627\u062D\u0629",mode_control:"\u0633\u064A\u0637\u0631\u0629",mode_team_deathmatch:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",mode_training:"\u062A\u062F\u0631\u064A\u0628",mode_defend:"\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",mode_solo_time:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",mode_challenge_3:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",win_title:"\u0641\u0648\u0632",loss_title:"\u062E\u0633\u0627\u0631\u0629",draw_title:"\u062A\u0639\u0627\u062F\u0644",time_up:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A",hud_players_left:"\u0623\u062D\u064A\u0627\u0621",team_score:"\u0627\u0644\u0646\u0642\u0627\u0637"};function rf(n){let e={half:200,spawns:{},flags:[]};if(!n||typeof n!="object")return e;let t=n.bounds||{};if(Array.isArray(t.max)){let s=Math.abs(mt(t.max[0],200)),r=Math.abs(mt(t.max[1],200));e.half=Math.max(60,Math.max(s,r))}let i=n.spawns||{};for(let s of["team_a","team_b","team_c","team_d"])Array.isArray(i[s])&&i[s].length&&(e.spawns[s]=i[s].map(r=>({x:mt(r&&r.position&&r.position[0],0),z:mt(r&&r.position&&r.position[2],0),yaw:mt(r&&r.rotation_y,0)*Math.PI/180})));return Array.isArray(n.control_flags)&&(e.flags=n.control_flags.map((s,r)=>({id:s&&s.id||"flag_"+r,label:s&&s.label||af[r]||String(r+1),x:mt(s&&s.position&&s.position[0],0),z:mt(s&&s.position&&s.position[2],0),r:mt(s&&s.capture_radius_m,13)}))),e}function Jb(n){return n<=So.small.max?"small":n<=So.medium.max?"medium":"large"}function of(n){n=n&&typeof n=="object"?n:{};let e=jt[n.mode]?n.mode:"classic",t=jt[e],i=So[n.preset]?n.preset:Jb(ei(mt(n.playerCount,So.medium.def),2,10)),s=So[i],r=n.playerCount!==void 0?n.playerCount:n.players!==void 0?n.players:n.bots,o=ei(Math.round(mt(r,s.def)),s.min,s.max),a=Math.round(mt(n.teams,t.teams));t.coop&&(a=1),t.teamsAllowed.indexOf(a)<0&&(a=t.teamsAllowed.indexOf(t.teams)>=0?t.teams:t.teamsAllowed[0]);let l=n.timeMinutes!==void 0?n.timeMinutes:n.minutes!==void 0?n.minutes:n.time,c;t.times.length===0?c=0:t.times.indexOf(Math.round(mt(l,t.time)))>=0?c=Math.round(mt(l,t.time)):c=t.time;let u=n.respawn==="none"||n.respawn==="infinite"||n.respawn==="tickets"?n.respawn:t.respawn,d=u==="tickets"?ei(Math.round(mt(n.tickets,t.tickets||ka)),1,200):0,h=Math.max(0,Math.round(mt(n.scoreLimit,t.scoreLimit||0)));return{mode:e,map:String(n.map||""),playerCount:o,preset:i,teams:a,teamCount:t.coop?1:a===1?o:a,difficulty:ei(Math.round(mt(n.difficulty,1)),0,4),timeMinutes:c,respawn:u,tickets:d,scoreLimit:h,host:n.host!==!1,friendlyFire:!!n.friendlyFire,zone:n.zone===void 0?!!t.zone:!!n.zone,zoneDps:Math.max(0,mt(n.zoneDps,t.zoneDps||1)),waves:ei(Math.round(mt(n.waves,t.waves||6)),1,20),countdown:ei(mt(n.countdown,3),0,10),humans:ei(Math.round(mt(n.humans,1)),1,4),hud:n.hud!==!1,record:!!t.record}}function $b(n){n=n&&typeof n=="object"?n:{};let e={},t={phase:"idle",cfg:null,mode:null,map:rf(n.mapJson||n.map||null),t:0,elapsed:0,timeLeft:0,countdown:0,teams:[],players:[],order:[],humanId:"player",points:[],zone:null,waves:null,defend:null,stats:{shots:0,hits:0},result:null,records:Xb(),seed:1},i=null,s="",r=0,o=0,a=0;function l(F,w){return typeof w!="function"?()=>{}:((e[F]||(e[F]=[])).push(w),()=>c(F,w))}function c(F,w){let B=e[F];if(!B)return;let y=B.indexOf(w);y>=0&&B.splice(y,1)}function u(F,w){let B=e[F];if(B)for(let y=0;y<B.length;y++)try{B[y](w)}catch{}if(typeof n.emit=="function")try{n.emit(F,w)}catch{}}function d(F){if(typeof n.t=="function")try{let B=n.t(F);if(B&&B!==F)return B}catch{}let w=n.strings&&typeof n.strings.t=="function"?n.strings.t:null;if(w)try{let B=w(F);if(B&&B!==F)return B}catch{}return Zb[F]||F}function h(){if(i||typeof document>"u")return i;let F=document.getElementById("hud")||document.body;if(!F)return null;let w=document.createElement("div");w.id="modehud",w.style.cssText="position:absolute;left:50%;top:8px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;direction:rtl;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none;z-index:5;font-family:sans-serif";let B=document.createElement("div");B.className="mh1",B.style.cssText="font-size:19px;font-weight:700;background:#00000099;padding:3px 12px;border-radius:12px;white-space:nowrap";let y=document.createElement("div");y.className="mh2",y.style.cssText="font-size:15px;background:#00000066;padding:2px 10px;border-radius:10px;gap:8px;align-items:center";let _=document.createElement("div");return _.className="mh3",_.style.cssText="font-size:13px;opacity:.92;background:#0000004d;padding:2px 9px;border-radius:9px;white-space:nowrap",w.appendChild(B),w.appendChild(y),w.appendChild(_),F.appendChild(w),i={el:w,a:B,b:y,c:_},i}function f(){i&&i.el&&i.el.parentNode&&i.el.parentNode.removeChild(i.el),i=null,s=""}function g(){if(t.phase==="idle"||!t.cfg)return{title:"",main:"",sub:"",mainParts:[],subParts:[]};let F=jt[t.mode],w=d(F.key)||F.name,B=t.cfg.timeMinutes>0,y=[],_=[],P=w+(B?" \xB7 "+nf(t.timeLeft):"");if(t.phase==="countdown")P=w,y.push("\u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0628\u0639\u062F "+Vt(Math.max(1,Math.ceil(t.countdown/1e3))));else if(t.mode==="tdm"||t.mode==="control"||t.mode==="arena"||t.mode==="classic"&&t.cfg.teams>1){for(let V of t.teams)y.push((t.cfg.teams===1?"":af[V.id]+" ")+Vt(Math.floor(V.score)));t.cfg.respawn==="tickets"&&y.push("\u0625\u062D\u064A\u0627\u0621 "+t.teams.map(V=>Vt(Math.max(0,V.tickets))).join("/"))}if(t.mode==="classic")_.push("\u0623\u062D\u064A\u0627\u0621 "+Vt(t.players.filter(V=>V.alive).length)),t.zone&&(t.zone.shrinking?_.push("\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u0636\u064A\u0642"):t.zone.nextAt>t.t?_.push("\u0628\u062A\u0636\u064A\u0642 \u0628\u0639\u062F "+nf(t.zone.nextAt-t.t)):_.push("\u0627\u0644\u062F\u0627\u064A\u0631\u0629 "+Vt(Math.round(t.zone.r))+" \u0645"));else if(t.mode==="control"){let V=[];for(let X=0;X<t.teams.length;X++)V.push(0);for(let X of t.points)X.owner>=0&&V[X.owner]!==void 0&&V[X.owner]++;_.push("\u0627\u0644\u0646\u0642\u0637");for(let X=0;X<V.length;X++)_.push((t.cfg.teams===1?"":af[X]+" ")+Vt(V[X]));t.points.some(X=>X.contested)&&_.push("\u062A\u0646\u0627\u0641\u0633")}else if(t.mode==="defend"){let V=t.waves;_.push("\u0627\u0644\u0645\u0648\u062C\u0629 "+Vt(Math.min(V.done+1,V.total))+"/"+Vt(V.total)),_.push("\u0627\u0644\u0646\u0642\u0637\u0629 "+Wb(t.defend.hp/t.defend.max)+"\u066A")}else if(t.mode==="solo"||t.mode==="challenge"){let V=p(t.humanId),X=Fe(t.mode);_.push("\u0642\u062A\u0644\u0627\u062A\u0643 "+Vt(V?V.kills:0)),X.bestKills&&_.push("\u0627\u0644\u0623\u0641\u0636\u0644 "+Vt(X.bestKills))}else if(t.mode==="training"){let V=p(t.humanId),X=t.stats.shots?Math.round(t.stats.hits/t.stats.shots*100):0;_.push("\u0642\u062A\u0644\u0627\u062A "+Vt(V?V.kills:0)),_.push("\u062F\u0642\u0629 "+Vt(X)+"\u066A")}else if(t.mode==="arena"){let V=p(t.humanId);_.push("\u0642\u062A\u0644\u0627\u062A\u0643 "+Vt(V?V.kills:0)),t.cfg.scoreLimit&&_.push("\u0627\u0644\u0647\u062F\u0641 "+Vt(t.cfg.scoreLimit))}if(t.phase==="over"&&t.result){let V=t.result,X=(V.scoreboard||[]).find(de=>de.human),se=!V.draw&&!!X&&V.winner===X.team;if(P=V.draw?d("draw_title"):se?V.winnerName?d("win_title")+" \u2014 "+V.winnerName:d("win_title"):d("loss_title"),y.length=0,_.length=0,V.reasonText&&y.push(V.reasonText),V.scoreboard&&V.scoreboard.length){let de=V.scoreboard.find(Q=>Q.human)||V.scoreboard[0];_.push(de.name+": "+Vt(de.kills)+" \u0642\u062A\u0644")}}return{title:P,main:y.join(" \xB7 "),sub:_.join(" \xB7 "),mainParts:y,subParts:_}}function v(F,w){if(F){F.textContent="",F.style.display=w.length?"flex":"none";for(let B=0;B<w.length;B++){let y=document.createElement("span");y.textContent=w[B],y.style.cssText="display:inline-block;white-space:nowrap",F.appendChild(y)}}}function m(F,w){let B=g(),y=B.title+"|"+B.main+"|"+B.sub;if(!(!w&&y===s)&&!(!w&&F<r)){if(r=F+100,s=y,t.cfg&&t.cfg.hud!==!1){let _=h();_&&(_.a.textContent=B.title,v(_.b,B.mainParts||[]),v(_.c,B.subParts||[]))}if(n.hud)try{typeof n.hud.setTimer=="function"&&n.hud.setTimer(B.title),typeof n.hud.setScore=="function"&&n.hud.setScore(B.main)}catch{}}}function p(F){if(F==="P"&&(F=t.humanId),typeof F=="string"&&F.indexOf("bot")===0){let w=parseInt(F.slice(3),10);if(Number.isFinite(w)){let B=t.players.filter(y=>!y.human&&!y.wave);if(B[w])return B[w]}}for(let w=0;w<t.players.length;w++)if(t.players[w].id===F)return t.players[w];return null}function S(F){let w=p(F);return w?w.team:-1}function R(F){return t.teams[F]||null}function b(F){t.players.length=0,t.teams.length=0,t.order.length=0;let w=F.teamCount;for(let y=0;y<w;y++)t.teams.push({id:y,name:F.teams===1&&!jt[F.mode].coop?hu[y%hu.length]:Yb[y],score:0,kills:0,deaths:0,tickets:F.respawn==="tickets"?F.tickets:0,alive:0,eliminated:!1,frac:0});let B=sf(t.seed);for(let y=0;y<F.playerCount;y++){let _=y<F.humans,P=w===1?0:y%w,X={id:_?y===0?t.humanId:"player"+y:"bot"+(y-F.humans),team:P,name:_?y===0?"\u0623\u0646\u062A":"\u0644\u0627\u0639\u0628 "+Vt(y+1):hu[Math.floor(B()*hu.length)]+" "+Vt(y),human:_,kills:0,deaths:0,score:0,teamkills:0,alive:!0,respawnAt:0,x:0,z:0},se=E(P,y);X.x=se.x,X.z=se.z,t.players.push(X),t.teams[P].alive++}t.order=t.players.map(y=>y.id)}function A(F){return t.map=rf(F),t.map}function E(F,w){w=w||0;let B=["team_a","team_b","team_c","team_d"],y=t.map.spawns[B[F%4]];if(y&&y.length){let V=y[w%y.length];return{x:V.x,z:V.z,yaw:V.yaw}}let _=F/4*Math.PI*2+w*.25,P=t.map.half*.72;return{x:Math.cos(_)*P,z:Math.sin(_)*P,yaw:_+Math.PI}}function x(F){t.points.length=0;let B=(t.map.flags.length?t.map.flags:[{id:"flag_a",label:"\u0623",x:-100,z:0,r:13},{id:"flag_b",label:"\u0628",x:0,z:0,r:14},{id:"flag_c",label:"\u062C",x:100,z:0,r:13}]).slice().sort((y,_)=>y.x-_.x);for(let y of B)t.points.push({id:y.id,label:y.label,x:y.x,z:y.z,r:y.r,owner:-1,progress:0,by:-1,contested:!1,inside:[]})}let T=[.7,.5,.34,.2,.09],I=[1,2,3,5,8];function C(F){let w=Math.max(60,t.map.half*.95),B=Math.max(6e4,F.timeMinutes*6e4);t.zone={cx:0,cz:0,r:w,r0:w,stage:0,stages:T.length,nextAt:B*.12,shrinking:!1,from:w,to:w,holdMs:Math.max(15e3,B*.09),shrinkMs:Math.max(12e3,B*.06),dps:0}}function D(F){let w=t.zone;if(w){if(!w.shrinking&&w.stage<w.stages&&t.t>=w.nextAt&&(w.shrinking=!0,w.from=w.r,w.to=Math.max(12,w.r0*T[w.stage]),w.shrinkT=0,u("zone_shrink",{stage:w.stage+1,stages:w.stages,from:Math.round(w.from),to:Math.round(w.to)})),w.shrinking){w.shrinkT+=F;let B=ei(w.shrinkT/w.shrinkMs,0,1);if(w.r=w.from+(w.to-w.from)*B,B>=1){w.shrinking=!1,w.stage++,w.r=w.to;let y=sf(1e3+w.stage*77),_=Math.max(0,w.from-w.to),P=y()*Math.PI*2,V=y()*_*.8;w.cx+=Math.cos(P)*V,w.cz+=Math.sin(P)*V,w.dps=I[Math.min(w.stage,I.length-1)]*(t.cfg.zoneDps||1),w.nextAt=t.t+w.holdMs}}if(o+=F,o>=250){let B=o/1e3;o=0;let y=w.dps||t.cfg.zoneDps||1,_=[];for(let P of t.players){if(!P.alive||P.wave)continue;if(Math.hypot(P.x-w.cx,P.z-w.cz)>w.r&&(_.push(P.id),P.human&&n.player&&typeof n.player.damage=="function"))try{n.player.damage(y*B)}catch{}}_.length&&u("zone_damage",{ids:_,dps:y,dt:B})}}}function G(F,w){let B=t.zone;return B?Math.hypot(F-B.cx,w-B.cz)>B.r:!1}function Y(F){let w=F/1e3,B=Math.max(.5,jt.control.captureSeconds||5);for(let y of t.points){let _=new Array(t.teams.length).fill(0);for(let se of t.players)se.alive&&Math.hypot(se.x-y.x,se.z-y.z)<=y.r&&(_[se.team]=(_[se.team]||0)+1);let P=-1,V=0,X=!1;for(let se=0;se<_.length;se++)_[se]>0&&(V>0&&_[se]===V&&(X=!0),_[se]>V&&(V=_[se],P=se));if(y.contested=X,y.inside=_,!(X||P<0)){if(y.owner===P){y.progress=Math.max(0,y.progress-w/B);continue}y.by!==P&&(y.by=P,y.progress=0),y.progress=ei(y.progress+w/B,0,1),y.progress>=1&&(y.owner=P,y.progress=0,y.by=-1,u("point_capture",{id:y.id,label:y.label,team:P,x:y.x,z:y.z}))}}t.points.some(y=>y.contested)&&u("point_contested",{ids:t.points.filter(y=>y.contested).map(y=>y.id)});for(let y of t.teams){let _=0;for(let P of t.points)P.owner===y.id&&_++;if(_){y.frac+=_*(jt.control.pointRate||.5)*w;let P=Math.floor(y.frac);P>0&&(y.frac-=P,y.score+=P)}}}function U(F){let w={x:0,z:0,r:jt.defend.pointRadius||18};for(let B of t.map.flags)Math.hypot(B.x,B.z)<Math.hypot(w.x,w.z)&&(w=B);t.defend={x:w.x,z:w.z,r:jt.defend.pointRadius||18,hp:jt.defend.pointHp||100,max:jt.defend.pointHp||100},t.waves={total:F.waves,done:0,alive:0,nextAt:0,started:!1,level:F.difficulty}}function J(F){return Math.min(12,3+F*2)}function ee(){let F=t.waves,w=J(F.done+1),B=ei(t.cfg.difficulty+Math.floor(F.done/2),0,4);F.alive=w;let y=sf(4e3+F.done*31),_=[];for(let P=0;P<w;P++){let V=P/w*Math.PI*2+y()*.4,X=55+y()*30,se=t.defend.x+Math.cos(V)*X,de=t.defend.z+Math.sin(V)*X;_.push({x:se,z:de});let Q="w"+(F.done+1)+"_"+P;t.players.push({id:Q,team:1,wave:!0,name:"\u0645\u0647\u0627\u062C\u0645 "+Vt(P+1),human:!1,kills:0,deaths:0,score:0,teamkills:0,alive:!0,respawnAt:0,x:se,z:de}),t.order.push(Q)}if(u("wave_spawn",{wave:F.done+1,total:F.total,count:w,level:B,points:_}),n.bots&&typeof n.bots.spawn=="function")try{n.bots.spawn(_.map((P,V)=>({id:"w"+(F.done+1)+"_"+V,team:1,x:P.x,z:P.z,level:B})))}catch{}}function Z(F){let w=F/1e3,B=t.waves,y=t.defend;B.started?B.alive===0&&B.done<B.total&&(B.nextAt?t.t>=B.nextAt&&(B.nextAt=0,ee()):(B.done++,u("wave_cleared",{wave:B.done,total:B.total,next:B.done<B.total?6:0}),B.done<B.total&&(B.nextAt=t.t+6e3))):(B.started=!0,ee());let _=0;for(let P of t.players)!P.alive||!P.wave||Math.hypot(P.x-y.x,P.z-y.z)<=y.r&&_++;_>0&&(y.hp=Math.max(0,y.hp-_*(jt.defend.waveDps||4)*w),u("point_under_attack",{inside:_,hp:y.hp,max:y.max}))}function ce(F){if(!t.cfg)return!1;if(t.cfg.respawn==="infinite")return!0;if(t.cfg.respawn==="tickets"){let w=R(F);return!!w&&w.tickets>0}return!1}function $(){for(let F of t.players){if(F.alive||F.wave||t.t<F.respawnAt||!ce(F.team))continue;let w=E(F.team,t.players.indexOf(F));F.alive=!0,F.x=w.x,F.z=w.z,F.respawnAt=0,u("respawn",{id:F.id,team:F.team,x:w.x,z:w.z,human:!!F.human})}}function re(F,w,B){if(t.phase!=="live")return null;let y=p(w);if(!y||!y.alive)return null;let _=F&&F!==w?p(F):null;B=B||{},y.alive=!1,y.deaths++;let P=R(y.team);P&&P.deaths++,t.cfg.respawn==="tickets"&&P&&(P.tickets=Math.max(0,P.tickets-1)),t.cfg.respawn!=="none"&&(y.respawnAt=t.t+(B.respawnDelay!==void 0?B.respawnDelay:3e3)),y.wave&&t.waves&&(t.waves.alive=Math.max(0,t.waves.alive-1));let V=!1;if(_)if(_.team===y.team&&!y.wave&&_!==y)V=!t.cfg.friendlyFire,V&&(_.teamkills++,_.score-=1,P&&(P.score=Math.max(0,P.score-1)));else{_.kills++,_.score+=1,P&&y.wave;let X=R(_.team);X&&X.kills++,(t.mode==="tdm"||t.mode==="arena"||t.mode==="control")&&X&&!y.wave&&(X.score+=1)}if(V&&u("teamkill",{killer:_.id,victim:y.id}),u("kill",{killer:_?_.id:null,victim:y.id,team:y.team,wave:!!y.wave,head:!!B.head}),y.human&&n.audio&&typeof n.audio.sfx=="function")try{n.audio.sfx.kill&&n.audio.sfx.kill()}catch{}return Ve(),m(du(),!0),{killer:_?_.id:null,victim:y.id,teamkill:V}}function le(F,w){return re(null,F,w)}function De(F){let w=p(F);if(!w||t.phase!=="live"||!ce(w.team))return!1;let B=E(w.team,t.players.indexOf(w));return w.alive=!0,w.x=B.x,w.z=B.z,w.respawnAt=0,u("respawn",{id:w.id,team:w.team,x:B.x,z:B.z,human:!!w.human}),!0}function Ge(F){t.stats.shots++,F&&t.stats.hits++}function te(){let F=[];for(let w of t.teams)t.players.some(y=>y.team===w.id&&!y.wave&&(y.alive||ce(w.id)))&&F.push(w.id);return F}function Se(){let F=null;for(let B of t.teams)(!F||B.score>F.score||B.score===F.score&&B.kills>F.kills)&&(F=B);let w=t.teams.filter(B=>B.score===F.score&&B.kills===F.kills);return{team:F,tie:w.length>1}}function Re(){let F=t.players.filter(w=>!w.wave).map(w=>({id:w.id,name:w.name,team:w.team,kills:w.kills,deaths:w.deaths,score:w.score,human:!!w.human,alive:w.alive}));return F.sort((w,B)=>B.kills-w.kills||w.deaths-B.deaths||B.score-w.score),F}function Fe(F){let w=t.records[F];return w&&typeof w=="object"?w:{bestKills:0,bestScore:0,matches:0}}function pe(F,w,B){if(t.phase==="over")return t.result;t.phase="over",B=B||{};let y=F==null||F<0,_=y?null:R(F),P=Re(),V=p(t.humanId),X={time:d("time_up"),score:"\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0646\u0642\u0627\u0637",tickets:"\u062E\u0644\u0635\u062A \u0646\u0642\u0627\u0637 \u0627\u0644\u0625\u062D\u064A\u0627\u0621",elimination:"\u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u0645\u064A\u062F\u0627\u0646",waves:"\u0643\u0644 \u0627\u0644\u0645\u0648\u062C\u0627\u062A \u0627\u062A\u062E\u0644\u0635\u062A",point_lost:"\u0627\u0644\u0646\u0642\u0637\u0629 \u0648\u0642\u0639\u062A",manual:"\u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0627\u062A\u0642\u0641\u0644\u062A"};if(t.result={winner:y?-1:F,winnerName:y?"":_?(t.cfg.teams===1&&!jt[t.mode].coop,_.name):"",draw:y,reason:w||"manual",reasonText:(X[w]||"")+"",duration:Math.round(t.t/1e3),scoreboard:P,kills:V?V.kills:0,deaths:V?V.deaths:0,score:V?V.score:0,mode:t.mode},t.cfg.record){let se=Fe(t.mode),de=V?V.kills:0;se.matches=(se.matches||0)+1,de>(se.bestKills||0)?(se.bestKills=de,se.bestScore=Math.max(se.bestScore||0,V?V.score:0),se.bestAt=Date.now(),t.records[t.mode]=se,$g(t.records),u("record",{mode:t.mode,kills:de,best:se.bestKills})):(t.records[t.mode]=se,$g(t.records)),t.result.best=Fe(t.mode).bestKills||0,t.result.newRecord=de>0&&de===t.result.best}return u("end",t.result),m(du(),!0),t.result}function Ve(){if(t.phase!=="live"||!t.cfg)return;let F=t.cfg,w=t.mode;if(w!=="training"){if(F.timeMinutes>0&&t.timeLeft<=0){if(w==="classic"){let y=te();if(y.length===1)return pe(y[0],"time");let _=Se();return pe(_.tie?-1:_.team.id,"time")}if(w==="defend")return pe(-1,"time");let B=Se();if(w==="solo"||w==="challenge"){let y=Re();if(!y.length)return pe(-1,"time");let _=y[0],P=y.filter(V=>V.kills===_.kills);return pe(P.length>1?-1:_.team,"time")}return pe(B.tie?-1:B.team.id,"time")}if(w==="classic"){let B=te();return B.length===0?pe(-1,"elimination"):B.length===1&&F.playerCount>1?pe(B[0],"elimination"):void 0}if(w==="defend")return t.defend.hp<=0?pe(-1,"point_lost"):t.waves.done>=t.waves.total&&t.waves.alive===0?pe(0,"waves"):void 0;if(w==="tdm"||w==="arena"||w==="control"){if(F.respawn==="tickets"){let y=t.teams.filter(_=>_.tickets<=0&&!_.eliminated&&t.players.some(P=>P.team===_.id&&!P.alive&&!P.wave));if(y.length){for(let P of y)P.eliminated=!0;let _=t.teams.filter(P=>!P.eliminated);if(_.length===1)return pe(_[0].id,"tickets");if(!_.length)return pe(-1,"tickets")}}let B=F.scoreLimit||(w==="tdm"&&F.respawn==="tickets"?F.tickets:0);if(B>0){let y=t.teams.filter(_=>_.score>=B);if(y.length)return y.sort((_,P)=>P.score-_.score),pe(y[0].id,"score")}if(w==="arena"&&F.teams===1){let y=t.players.filter(_=>_.kills>=F.scoreLimit&&!_.wave);if(y.length)return pe(y[0].team,"score")}return}}}function It(){t.t=0,t.elapsed=0,t.timeLeft=0,t.countdown=0,t.players.length=0,t.teams.length=0,t.points.length=0,t.zone=null,t.waves=null,t.defend=null,t.stats.shots=0,t.stats.hits=0,t.result=null,o=0,a=0,s=""}function Be(F){(t.phase==="live"||t.phase==="countdown")&&at("restart"),F&&F.mapJson&&(t.map=rf(F.mapJson));let w=of(F);return t.cfg=w,t.mode=w.mode,t.seed=Date.now()&65535||7,It(),t.timeLeft=w.timeMinutes*6e4,t.countdown=w.countdown*1e3,b(w),w.mode==="control"&&x(w),w.zone&&C(w),w.mode==="defend"&&U(w),t.phase=t.countdown>0?"countdown":"live",u("start",{mode:w.mode,cfg:w}),t.phase==="live"&&u("live",{mode:w.mode}),m(du(),!0),en()}function at(F){if(t.phase==="idle")return en();let w=t.phase;return t.phase="idle",u("stop",{reason:F||"manual",was:w}),f(),en()}function ut(){return t.cfg?Be(Object.assign({},t.cfg)):en()}function Qe(F,w){return pe(F,w||"manual")}function Pt(F){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let w=Object.assign({},t.cfg,F||{}),B=of(w);return t.cfg=B,t.mode=B.mode,Dt()}function Lt(F){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let w=Math.round(mt(F,0));return jt[t.mode].times.indexOf(w)<0?{ok:!1,allowed:jt[t.mode].times.slice()}:Pt({timeMinutes:w})}function un(F){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let w=ei(Math.round(mt(F,t.cfg.playerCount)),2,10);return Pt({playerCount:w})}function Mt(F){return!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown"?null:Pt({teams:Math.round(mt(F,t.cfg.teams))})}function Wn(F){let w=of(F),B=jt[w.mode];return{mode:w.mode,name:B.name,playerCount:w.playerCount,preset:w.preset,teams:w.teams,teamCount:w.teamCount,timeMinutes:w.timeMinutes,times:B.times.slice(),respawn:w.respawn,tickets:w.tickets,difficulty:w.difficulty,scoreLimit:w.scoreLimit,canEdit:!0,phase:"lobby"}}function Dt(){if(!t.cfg)return null;let F=jt[t.mode];return{mode:t.mode,name:F.name,playerCount:t.cfg.playerCount,preset:t.cfg.preset,teams:t.cfg.teams,teamCount:t.cfg.teamCount,timeMinutes:t.cfg.timeMinutes,times:F.times.slice(),respawn:t.cfg.respawn,tickets:t.cfg.tickets,difficulty:t.cfg.difficulty,scoreLimit:t.cfg.scoreLimit,canEdit:!!t.cfg.host&&t.phase!=="live"&&t.phase!=="countdown"}}function _n(F){if(Array.isArray(F))for(let w of F){if(!w)continue;let B=p(w.id);if(B&&(B.x=mt(w.x,B.x),B.z=mt(w.z,B.z),w.alive!==void 0&&(B.alive=!!w.alive),w.team!==void 0&&t.teams[w.team]&&w.team!==B.team)){let y=R(B.team);y&&(y.alive=Math.max(0,y.alive-1)),B.team=w.team,t.teams[w.team].alive++}}}function Rn(){if(typeof n.entities=="function")try{let w=n.entities();if(Array.isArray(w)){_n(w);return}}catch{}let F=n.player||n.P;if(F&&typeof F.x=="number"&&typeof F.z=="number"){let w=p(t.humanId);w&&(w.x=F.x,w.z=F.z,F.dead!==void 0&&(w.alive=!F.dead))}}function en(){let F=t.mode?jt[t.mode]:null;return{phase:t.phase,mode:t.mode,name:F?F.name:"",timeLeft:Math.max(0,t.timeLeft),timeText:t.cfg&&t.cfg.timeMinutes>0?nf(t.timeLeft):"",elapsed:t.t,countdown:t.countdown,teams:t.teams.map(w=>({id:w.id,name:w.name,score:Math.floor(w.score),kills:w.kills,deaths:w.deaths,tickets:w.tickets,alive:w.alive})),points:t.points.map(w=>({id:w.id,label:w.label,owner:w.owner,progress:w.progress,contested:w.contested})),zone:t.zone?{cx:t.zone.cx,cz:t.zone.cz,r:t.zone.r,stage:t.zone.stage,shrinking:t.zone.shrinking,nextIn:Math.max(0,t.zone.nextAt-t.t)}:null,waves:t.waves?{total:t.waves.total,done:t.waves.done,alive:t.waves.alive}:null,defend:t.defend?{hp:t.defend.hp,max:t.defend.max,x:t.defend.x,z:t.defend.z,r:t.defend.r}:null,players:t.players.filter(w=>!w.wave).length,alive:t.players.filter(w=>w.alive&&!w.wave).length,result:t.result}}function H(){return t.players.filter(F=>!F.wave).map(F=>({id:F.id,name:F.name,team:F.team,human:!!F.human,x:F.x,z:F.z,alive:F.alive}))}function Cn(){return Kb.map(F=>{let w=jt[F];return{id:F,key:w.key,name:d(w.key)||w.name,short:w.short,desc:w.desc,descKey:w.descKey,teams:w.teamsAllowed.slice(),teamBased:w.teamBased,times:w.times.slice(),time:w.time,respawn:w.respawn,tickets:w.tickets,scoreLimit:w.scoreLimit,record:Fe(F).bestKills||0}})}function gt(F,w){F=mt(F,0),F<0&&(F=0),F>.5&&(F=.5);let B=F*1e3;if(w=mt(w,du()),t.phase==="countdown"){t.countdown-=B,t.countdown<=0&&(t.countdown=0,t.phase="live",u("live",{mode:t.mode})),m(w);return}if(t.phase!=="live"){m(w);return}t.t+=B,t.elapsed+=B,t.cfg.timeMinutes>0&&(t.timeLeft=Math.max(0,t.timeLeft-B)),Rn(),t.zone&&D(B),t.mode==="control"&&Y(B),t.mode==="defend"&&Z(B),$(),Ve(),m(w)}function _t(){f();for(let F in e)delete e[F]}let ve={version:"1.0",MODES:jt,PRESETS:So,TIMES:qb,TICKET_MAX:ka,start:Be,stop:at,rematch:ut,finish:Qe,update:gt,state:en,settings:Dt,preview:Wn,menu:Cn,hudText:g,scoreboard:Re,recordOf:Fe,roster:H,reportKill:re,reportDeath:le,reportRespawn:De,reportShot:Ge,setEntities:_n,setMap:A,setConfig:Pt,setTime:Lt,setPlayerCount:un,setTeams:Mt,spawnPoint:E,canRespawn:ce,outside:G,zone:()=>t.zone,points:()=>t.points,waves:()=>t.waves,on:l,off:c,destroy:_t,config:()=>t.cfg?Object.assign({},t.cfg):null,phase:()=>t.phase};return ve.__state=t,ve}var Un=null;function Qg(n){if(Un=$b(n||{}),n&&typeof n.register=="function")try{n.register("modes",Un)}catch{}if(typeof window<"u"&&window)try{window.__MODES=Un}catch{}return Un}function e_(n,e){Un&&Un.update(n,e)}function t_(n){return Un?Un.start(n):null}function lf(){return Un?Un.state():null}function n_(n){Un&&Un.setEntities(n)}function i_(n){return Un?Un.setMap(n):null}var mf="maydan_player_v1",l_="maydan_match_cfg_v1",gf="maydan_lastmatch_v1",cf="maydan_best_v1",Qb="maydan_lang",ew="map_arena_yard",bo=[{id:"map_arena_yard",mode:"mode_arena"},{id:"map_arena_yard_b",mode:"mode_arena"},{id:"map_classic_falcon",mode:"mode_classic"},{id:"map_classic_falcon_b",mode:"mode_classic"},{id:"map_control_fort",mode:"mode_control"},{id:"map_control_fort_b",mode:"mode_control"},{id:"map_domination_oasis",mode:"mode_control"},{id:"map_domination_oasis_b",mode:"mode_control"},{id:"map_tdm_ridge",mode:"mode_team_deathmatch"},{id:"map_tdm_ridge_b",mode:"mode_team_deathmatch"},{id:"map_training_ground",mode:"mode_training"},{id:"map_training_ground_b",mode:"mode_training"}],s_={emblem:'<path d="M24 3.5 42 9.8V24c0 10-8 17-18 20.5C14 41 6 34 6 24V9.8Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 21.5 24 29l10-7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 29 24 36.5 34 29" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',target:'<circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="3" fill="currentColor"/>',flame:'<path d="M24 4c6 8 12 12 12 21a12 12 0 0 1-24 0c0-5 3-8 5-11 1 3 3 5 5 5-1-6 0-11 2-15Z" fill="currentColor"/>',bolt:'<path d="M27 3 12 27h10l-3 18 17-25H25l2-17Z" fill="currentColor"/>',shield:'<path d="M24 4 41 10v13c0 9-7 15-17 18C14 38 7 32 7 23V10Z" fill="currentColor"/>',star:'<path d="M24 3l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 18l14-2Z" fill="currentColor"/>',crosshair:'<circle cx="24" cy="24" r="13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 2v9M24 37v9M2 24h9M37 24h9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',diamond:'<path d="M24 3 45 24 24 45 3 24Z" fill="currentColor"/>'},c_=["emblem","target","flame","bolt","shield","star","crosshair","diamond"],u_=["#d8b45a","#3fae6b","#3d8ee0","#d94040","#9b59d0","#e08b2c","#20b2aa","#c0c0c0"],tw=["\u0641\u0647\u062F","\u0635\u0642\u0631","\u0646\u0645\u0631","\u0630\u0626\u0628","\u0623\u0633\u062F","\u0633\u064A\u0641","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631","\u0631\u0645\u0632\u064A","\u062C\u0628\u0644","\u062D\u0631","\u0634\u0627\u0647\u064A\u0646","\u0628\u0627\u0632","\u0636\u0631\u063A\u0627\u0645","\u0637\u0627\u0631\u0642","\u0632\u064A\u0627\u062F","\u0645\u0646\u0635\u0648\u0631","\u064A\u0648\u0633\u0641","\u0623\u0646\u0633","\u0631\u0641\u0639\u062A"],r_={map:"map_arena_yard",bots:8,level:2,relation:"against",team:"green"},o_={name:"",glyph:"emblem",color:"#d8b45a"},a_={menu_play:"Play",menu_settings:"Settings",menu_back:"Back",menu_last_match:"Last match",menu_team:"Team",setup_title:"Battle setup",setup_map:"Map",setup_bot_count:"Bots",setup_difficulty:"Difficulty",setup_relation:"Bots are",setup_start:"Start battle",setup_next:"Next",relation_with:"With me",relation_against:"Against me",relation_both:"Both",team_title:"Pick your team",team_green:"Green team",team_red:"Red team",team_you:"You",team_next:"Next",player_title:"Your name and avatar",player_name:"Name",player_avatar:"Avatar",player_save:"Save",player_name_empty:"Type a name first",lobby_title:"Lobby",lobby_my_team:"My team",lobby_enemy_team:"Enemy team",lobby_ready:"Ready",lobby_summary:"{mode} \xB7 {map} \xB7 {n} bots \xB7 level {lv}",lobby_you:"You",screen_loading:"Loading",loading_tip:"Tip",result_victory:"You won",result_defeat:"You lost",draw_title:"Draw",result_rank:"Rank",result_kills:"Kills",result_damage:"Damage",result_accuracy:"Accuracy",result_headshots:"Headshots",result_survival_time:"Time alive",result_best:"Best score",result_play_again:"Play again",result_main_menu:"Main menu",result_empty:"No match played yet",bot_level_1:"Rookie",bot_level_2:"Easy",bot_level_3:"Medium",bot_level_4:"Hard",bot_level_5:"Expert",bot_level_1_desc:"Moves slowly and misses a lot. Good for a first match.",bot_level_2_desc:"Aims okay, moves without coordination.",bot_level_3_desc:"Takes cover and shoots decently. A fair match.",bot_level_4_desc:"Reacts fast and flanks you. Needs focus.",bot_level_5_desc:"Accurate, fast and uses cover well. The hardest challenge.",tip_1:"Check your corners before you cross a street.",tip_2:"Reload behind cover, not in the open.",tip_3:"Aim for the chest and let the recoil walk up to the head.",tip_4:"Sound tells you where they are before you see them.",loading_tip:"Tip",loading_map_named:"Loading {name}...",loading_bots:"Getting the bots ready...",loading_almost_done:"Almost there",err_load_failed:"Could not load. Try again.",screen_main_menu:"Main menu",app_name:"Maydan Saqr"},fu={menu_last_match:"\u0622\u062E\u0631 \u0645\u0628\u0627\u0631\u0627\u0629",menu_team:"\u0627\u0644\u0641\u0631\u064A\u0642",setup_relation:"\u0627\u0644\u0628\u0648\u062A\u0627\u062A",setup_next:"\u0627\u0644\u062A\u0627\u0644\u064A",relation_with:"\u0645\u0639\u0627\u0643",relation_against:"\u0636\u062F\u0643",relation_both:"\u0627\u0644\u0627\u062A\u0646\u064A\u0646",team_title:"\u0627\u062E\u062A\u0627\u0631 \u0641\u0631\u064A\u0642\u0643",team_green:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u062E\u0636\u0631",team_red:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u062D\u0645\u0631",team_you:"\u0623\u0646\u062A",team_next:"\u0627\u0644\u062A\u0627\u0644\u064A",player_title:"\u0627\u0633\u0645\u0643 \u0648\u0635\u0648\u0631\u062A\u0643",player_name:"\u0627\u0644\u0627\u0633\u0645",player_avatar:"\u0627\u0644\u0635\u0648\u0631\u0629",player_save:"\u062D\u0641\u0638",player_name_empty:"\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644",lobby_title:"\u0627\u0644\u0644\u0648\u0628\u064A",lobby_my_team:"\u0641\u0631\u064A\u0642\u064A",lobby_enemy_team:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062E\u0635\u0645",lobby_ready:"\u062C\u0627\u0647\u0632",lobby_summary:"{mode} \xB7 {map} \xB7 {n} \u0628\u0648\u062A \xB7 \u0645\u0633\u062A\u0648\u0649 {lv}",lobby_you:"\u0623\u0646\u062A",tip_1:"\u0628\u0635 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0643\u0627\u0646 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0639\u062F\u0651\u064A \u0627\u0644\u0634\u0627\u0631\u0639.",tip_2:"\u0639\u0645\u0651\u0631 \u0648\u0631\u0627 \u0633\u0627\u062A\u0631\u060C \u0645\u0634 \u0641\u064A \u0627\u0644\u0646\u0635.",tip_3:"\u0635\u0648\u0651\u0628 \u0639\u0644\u0649 \u0627\u0644\u0635\u062F\u0631 \u0648\u0633\u064A\u0628 \u0627\u0644\u0627\u0631\u062A\u062F\u0627\u062F \u064A\u0637\u0644\u0639 \u0644\u0644\u0631\u0627\u0633.",tip_4:"\u0627\u0644\u0635\u0648\u062A \u0628\u064A\u0642\u0648\u0644\u0643 \u0647\u0648 \u0641\u064A\u0646 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0634\u0648\u0641\u0647.",result_empty:"\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0645\u0628\u0627\u0631\u0627\u0629",loading_tip:"\u0646\u0635\u064A\u062D\u0629"},hi="ar";function Ce(n,e){let t;if(hi==="en")t=a_[n]!=null?a_[n]:fu[n]!=null?fu[n]:n;else{let i=Ai(n);t=i&&i!==n?i:fu[n]!=null?fu[n]:n}if(e)for(let i in e)t=t.split("{"+i+"}").join(String(e[i]));return t}var zt=n=>JSON.parse(JSON.stringify(n)),nw=n=>new Promise(e=>setTimeout(e,n)),oe=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i};function rs(n,e){let t=document.createElement("span");return t.className="ic "+(e||""),t.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+(s_[n]||s_.emblem)+"</svg>",t}var Ae={screen:"splash",cfg:iw(),player:sw()},Ye={root:null,body:null,top:null,on:!1,splashT:0},uf=[],di=null,df=0,hf="",ff=0;function wo(n,e){try{let t=localStorage.getItem(n);if(!t)return zt(e);let i=JSON.parse(t);return i&&typeof i=="object"?i:zt(e)}catch{return zt(e)}}function Ga(n,e){try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}}function iw(){let n=wo(l_,r_),e=zt(r_);return bo.some(t=>t.id===n.map)&&(e.map=n.map),typeof n.bots=="number"&&(e.bots=is(Math.round(n.bots),2,20)),typeof n.level=="number"&&(e.level=is(Math.round(n.level),0,4)),["with","against","both"].indexOf(n.relation)>=0&&(e.relation=n.relation),(n.team==="green"||n.team==="red")&&(e.team=n.team),e}function sw(){let n=wo(mf,o_),e=zt(o_);return typeof n.name=="string"&&(e.name=n.name.slice(0,14)),c_.indexOf(n.glyph)>=0&&(e.glyph=n.glyph),u_.indexOf(n.color)>=0&&(e.color=n.color),e}function rw(){try{return localStorage.getItem(Qb)==="en"?"en":"ar"}catch{return"ar"}}function Va(n){let e="map_"+String(n).replace(/^map_/,""),t=Ce(e);return t===e?String(n).replace(/^map_/,"").replace(/_/g," "):t}var _f=n=>Ce(n),ow=n=>Ce("bot_level_"+(n+1));var aw=`
#mm{position:fixed;inset:0;z-index:40;display:none;color:#f2eee2;font-family:system-ui,sans-serif;
 background:radial-gradient(125% 95% at 50% 0%,#222a35 0%,#12161c 45%,#080a0d 100%);overflow:hidden}
#mm.on{display:block}
#mm .wm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
 opacity:.05;pointer-events:none;user-select:none}
#mm .wm .ic{width:78vmin;height:78vmin;color:#d8b45a}
#mm .ic{display:inline-flex;align-items:center;justify-content:center;width:100%;height:100%;color:inherit}
#mm .ic svg{width:64%;height:64%;display:block}
#mm .ic.big svg{width:100%;height:100%}
#mm .wrap{position:relative;width:100%;max-width:760px;margin:0 auto;height:100%;display:flex;flex-direction:column;
 box-sizing:border-box;padding:calc(12px + env(safe-area-inset-top)) 14px calc(12px + env(safe-area-inset-bottom));overflow-y:auto}
#mm .top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none;min-height:46px}
#mm .brand{display:flex;align-items:center;gap:9px}
#mm .logo{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 background:linear-gradient(160deg,#2b313b,#12151a);border:1px solid #d8b45a66;font-size:22px;flex:none}
#mm .nm{font-weight:800;font-size:17px;letter-spacing:.3px}
#mm .nm small{display:block;font-weight:400;font-size:11px;opacity:.55;letter-spacing:0}
#mm .av{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 font-size:20px;font-weight:800;border:2px solid #ffffff33;flex:none}
#mm .mid{flex:1 0 auto;display:flex;flex-direction:column;gap:11px;min-height:0;padding:8px 0;margin:auto 0}
#mm .hero{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px 0 10px}
#mm .hero .ic{width:92px;height:92px;color:#e2be63;filter:drop-shadow(0 0 22px #d8b45a40)}
#mm .hname{font-size:31px;font-weight:900;letter-spacing:.5px;text-align:center;
 background:linear-gradient(180deg,#ffe9a8,#c08f2c);-webkit-background-clip:text;background-clip:text;color:transparent}
#mm .ttl{font-size:22px;font-weight:800;text-align:center;letter-spacing:.2px}
#mm .sub{font-size:13px;text-align:center;opacity:.62;margin-top:-4px}
#mm .b{display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:12px 16px;
 border-radius:16px;font-size:18px;font-weight:700;background:#ffffff12;border:1px solid #ffffff26;
 color:#f2eee2;text-align:center;box-sizing:border-box}
#mm .b.p{background:linear-gradient(160deg,#e2be63,#c08f2c);border-color:#ffe9a8;color:#221a06;
 box-shadow:0 8px 22px #d8b45a33}
#mm .b.gh{background:#ffffff08;font-size:15px;min-height:46px;font-weight:600;color:#cfc9ba}
#mm .b:active{transform:scale(.985)}
#mm .row{display:flex;gap:8px}
#mm .row .b{flex:1}
#mm .card{background:#ffffff0c;border:1px solid #ffffff1c;border-radius:16px;padding:12px;
 display:flex;flex-direction:column;gap:9px}
#mm .lbl{font-size:12px;letter-spacing:.5px;color:#d8b45a;font-weight:700}
#mm .chips{display:flex;gap:7px;flex-wrap:wrap}
#mm .chip{padding:9px 13px;border-radius:12px;background:#ffffff0f;border:1px solid #ffffff22;font-size:14px}
#mm .chip.on{background:#d8b45a2e;border-color:#d8b45a;color:#ffe9b0;font-weight:700}
#mm .mapscroll{display:flex;gap:7px;overflow-x:auto;padding-bottom:3px;scrollbar-width:none}
#mm .mapscroll::-webkit-scrollbar{display:none}
#mm .mapchip{padding:9px 12px;border-radius:12px;background:#ffffff0f;border:1px solid #ffffff22;
 font-size:13px;display:flex;flex-direction:column;gap:2px;min-width:104px;flex:none}
#mm .mapchip b{font-size:14px;font-weight:700}
#mm .mapchip span{font-size:10px;opacity:.6}
#mm .mapchip.on{background:#d8b45a2e;border-color:#d8b45a}
#mm .cnt{display:flex;align-items:center;justify-content:space-between;gap:10px}
#mm .cnt .pm{width:50px;height:50px;border-radius:14px;background:#ffffff12;border:1px solid #ffffff2a;
 display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;flex:none}
#mm .cnt .v{font-size:30px;font-weight:800;min-width:64px;text-align:center}
#mm .lv{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:13px;background:#ffffff0c;
 border:1px solid #ffffff1c}
#mm .lv.on{background:#d8b45a24;border-color:#d8b45a99}
#mm .lv .d{flex:1}
#mm .lv b{font-size:15px;display:block}
#mm .lv span{font-size:11.5px;opacity:.6;line-height:1.4}
#mm .lv .n{width:26px;height:26px;border-radius:50%;background:#ffffff18;display:flex;align-items:center;
 justify-content:center;font-size:13px;font-weight:700;flex:none}
#mm .lv.on .n{background:#d8b45a;color:#221a06}
#mm .roster{display:flex;gap:10px}
#mm .roster .side{flex:1;min-width:0}
#mm .roster .side h4{margin:0 0 6px;font-size:13px;font-weight:700;opacity:.85}
#mm .pl{display:flex;align-items:center;gap:7px;padding:7px 9px;border-radius:11px;background:#ffffff0b;
 margin-bottom:5px;font-size:13px}
#mm .pl i{width:22px;height:22px;border-radius:50%;flex:none;display:flex;align-items:center;
 justify-content:center;font-size:11px;font-weight:700;color:#111;font-style:normal}
#mm .pl b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
#mm .pl em{font-style:normal;font-size:10px;opacity:.55;margin-inline-start:auto;flex:none}
#mm .pl.me{background:#d8b45a1f;border:1px solid #d8b45a55}
#mm .bar{height:8px;border-radius:5px;background:#ffffff1a;overflow:hidden}
#mm .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#c08f2c,#e9cd82);transition:width .25s}
#mm .tip{font-size:12.5px;opacity:.62;text-align:center;line-height:1.6;padding:0 12px}
#mm .grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#mm .st{background:#ffffff0c;border:1px solid #ffffff1c;border-radius:14px;padding:11px 12px}
#mm .st span{display:block;font-size:11px;opacity:.6;margin-bottom:3px}
#mm .st b{font-size:19px;font-weight:800}
#mm .st.best{background:#d8b45a1a;border-color:#d8b45a55}
#mm .out{text-align:center;font-size:30px;font-weight:900;letter-spacing:.5px}
#mm .out.win{color:#5fd68d;text-shadow:0 0 26px #2f9d5f55}
#mm .out.lose{color:#ff7b62;text-shadow:0 0 26px #b33a2255}
#mm .namein{width:100%;box-sizing:border-box;padding:14px 16px;border-radius:14px;background:#ffffff10;
 border:1px solid #ffffff2c;color:#f2eee2;font-size:17px;text-align:center;font-family:inherit}
#mm .g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
#mm .g .o{aspect-ratio:1;border-radius:14px;background:#ffffff0f;border:1px solid #ffffff22;display:flex;
 align-items:center;justify-content:center;font-size:24px}
#mm .g .o.on{border-color:#d8b45a;background:#d8b45a2e}
#mm .cg{display:grid;grid-template-columns:repeat(8,1fr);gap:6px}
#mm .cg .o{aspect-ratio:1;border-radius:50%;border:2px solid transparent}
#mm .cg .o.on{border-color:#fff}
#mm .prev{display:flex;align-items:center;justify-content:center;gap:12px;padding:4px}
#mm .prev .av{width:64px;height:64px;font-size:30px}
#mm .prev b{font-size:18px}
#mm .foot{font-size:11px;opacity:.4;text-align:center;flex:none;padding-top:6px}
`;function lw(){if(document.getElementById("mm-css"))return;let n=oe("style",null,aw);n.id="mm-css",document.head.appendChild(n)}function xf(){if(Ye.root)return;lw();let n=oe("div");n.id="mm";let e=oe("div","wm");e.appendChild(rs("emblem"));let t=oe("div","wrap"),i=oe("div","top"),s=oe("div","mid");t.appendChild(i),t.appendChild(s),n.appendChild(e),n.appendChild(t),document.body.appendChild(n),Ye.root=n,Ye.body=s,Ye.top=i}function d_(n,e){let t=oe("div","av "+(e||""));return t.style.background=n.color,t.style.color="#141414",t.appendChild(rs(n.glyph||"emblem")),t}function os(n){let e=Ye.top;e.innerHTML="";let t=oe("div","brand"),i=oe("div","logo");i.appendChild(rs("emblem")),t.appendChild(i);let s=oe("div","nm",Ce("app_name"));if(t.appendChild(s),e.appendChild(t),n){let r=d_(Ae.player);r.addEventListener("click",()=>ss("player")),e.appendChild(r)}}function fi(n,e,t){let i=oe("div","b "+(e||""),n);return i.addEventListener("click",s=>{s.stopPropagation();try{cw()}catch{}t()}),i}function cw(){let n=Cs("ui");if(n&&typeof n.click=="function"){n.click();return}let e=di&&di.audio;e&&e.sfx&&e.sfx.ui&&e.sfx.ui("click")}function uw(n,e,t){let i=oe("div","chips");return n.forEach(([s,r])=>{let o=oe("div","chip"+(s===e?" on":""),r);o.dataset.v=s,o.addEventListener("click",()=>t(s)),i.appendChild(o)}),i}var Qt={};Qt.splash=()=>{os(!1);let n=oe("div","mid");n.style.alignItems="center",n.style.flex="0 0 auto";let e=oe("div","hero"),t=rs("emblem","big");return t.style.width=t.style.height="112px",t.style.color="#e2be63",e.appendChild(t),e.appendChild(oe("div","hname",Ce("app_name"))),e.appendChild(oe("div","sub",Ce("screen_loading"))),n.appendChild(e),Ye.body.appendChild(n),Ye.splashT=performance.now()+1500,n};Qt.main=()=>{os(!1);let n=Ae.player,e=oe("div","mid"),t=oe("div","hero");t.appendChild(rs("emblem")),t.appendChild(oe("div","hname",Ce("app_name"))),e.appendChild(t),e.style.margin="0",e.style.justifyContent="flex-start";let i=oe("div","pl me");i.style.padding="9px 11px";let s=d_(n);s.style.width=s.style.height="30px",i.appendChild(s),i.appendChild(oe("b",null,n.name||Ce("player_title"))),i.appendChild(oe("em",null,hi==="en"?"edit":"\u062A\u0639\u062F\u064A\u0644")),i.addEventListener("click",()=>ss("player")),e.appendChild(i);let r=oe("div");return r.style.cssText="flex:1 1 auto;min-height:14px",e.appendChild(r),e.appendChild(fi(Ce("menu_play"),"p",()=>{if(!Ae.player.name){ss("player",!0);return}ss("team")})),e.appendChild(fi(Ce("menu_last_match"),"",()=>ss("results"))),e.appendChild(fi(Ce("menu_settings"),"gh",()=>{Cs("settings")?Ct("settings_open"):ss("settings_missing")})),Ye.body.appendChild(e),e};Qt.settings_missing=()=>{os(!1);let n=oe("div","mid");return n.appendChild(oe("div","ttl",Ce("menu_settings"))),n.appendChild(oe("div","sub",hi==="en"?"Settings module is not loaded.":"\u0648\u062D\u062F\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0645\u0634 \u0645\u062D\u0645\u0651\u0644\u0629.")),n.appendChild(fi(Ce("menu_back"),"",()=>yf())),Ye.body.appendChild(n),n};Qt.player=()=>{os(!1);let n={name:Ae.player.name,glyph:Ae.player.glyph,color:Ae.player.color},e=oe("div","mid");e.appendChild(oe("div","ttl",Ce("player_title")));let t=oe("div","prev"),i=oe("div","av");i.style.background=n.color,i.style.color="#141414",i.appendChild(rs(n.glyph));let s=oe("b",null,n.name||"\u2014");t.appendChild(i),t.appendChild(s),e.appendChild(t);let r=oe("input","namein");r.type="text",r.maxLength=14,r.value=n.name,r.placeholder=hi==="en"?"Your name":"\u0627\u0633\u0645\u0643",r.addEventListener("input",()=>{n.name=r.value.replace(/[<>&"]/g,"").slice(0,14),s.textContent=n.name||"\u2014"}),e.appendChild(r);let o=oe("div","card");o.appendChild(oe("div","lbl",Ce("player_avatar")));let a=oe("div","g");c_.forEach(u=>{let d=oe("div","o"+(u===n.glyph?" on":""));d.style.color=u===n.glyph?"#ffe9b0":"#cfc9ba",d.appendChild(rs(u)),d.addEventListener("click",()=>{n.glyph=u,i.innerHTML="",i.appendChild(rs(u)),[...a.children].forEach(h=>{h.classList.remove("on"),h.style.color="#cfc9ba"}),d.classList.add("on"),d.style.color="#ffe9b0"}),a.appendChild(d)}),o.appendChild(a);let l=oe("div","cg");u_.forEach(u=>{let d=oe("div","o"+(u===n.color?" on":""));d.style.background=u,d.addEventListener("click",()=>{n.color=u,i.style.background=u,[...l.children].forEach(h=>h.classList.remove("on")),d.classList.add("on")}),l.appendChild(d)}),o.appendChild(l),e.appendChild(o);let c=oe("div","sub","");return e.appendChild(c),e.appendChild(fi(Ce("player_save"),"p",()=>{if(!n.name.trim()){c.textContent=Ce("player_name_empty");return}Ae.player={name:n.name.trim(),glyph:n.glyph,color:n.color},Ga(mf,Ae.player),Ct("player_change",zt(Ae.player)),yf()})),Ye.body.appendChild(e),e};Qt.team=()=>{os(!1);let n=oe("div","mid");n.appendChild(oe("div","ttl",Ce("team_title"))),n.appendChild(oe("div","sub",Va(Ae.cfg.map)));let e=oe("div","row"),t=(i,s,r)=>{let o=oe("div","card");o.style.alignItems="center",o.style.borderColor=Ae.cfg.team===i?r:"#ffffff1c",o.style.background=Ae.cfg.team===i?r+"22":"#ffffff0c";let a=oe("div",null,"");return a.style.cssText="width:54px;height:54px;border-radius:50%;background:"+r,o.appendChild(a),o.appendChild(oe("div",null,s)),o.addEventListener("click",()=>{Ae.cfg.team=i,mr(),Ye.body.innerHTML="",Ye.body.appendChild(Qt.team())}),o};return e.appendChild(t("green",Ce("team_green"),"#3fae6b")),e.appendChild(t("red",Ce("team_red"),"#d94040")),n.appendChild(e),n.appendChild(fi(Ce("team_next"),"p",()=>ss("bots"))),Ye.body.appendChild(n),n};Qt.bots=()=>{os(!1);let n=oe("div","mid");n.appendChild(oe("div","ttl",Ce("setup_title")));let e=oe("div","card");e.appendChild(oe("div","lbl",Ce("setup_map")));let t=oe("div","mapscroll");bo.forEach(d=>{let h=oe("div","mapchip"+(d.id===Ae.cfg.map?" on":""));h.appendChild(oe("b",null,Va(d.id))),h.appendChild(oe("span",null,_f(d.mode))),h.addEventListener("click",()=>{Ae.cfg.map=d.id,mr(),Ye.body.innerHTML="",Ye.body.appendChild(Qt.bots())}),t.appendChild(h)}),e.appendChild(t),n.appendChild(e);let i=oe("div","card");i.appendChild(oe("div","lbl",Ce("setup_bot_count")));let s=oe("div","cnt"),r=oe("div","pm","\u2212"),o=oe("div","v",Ot(Ae.cfg.bots)),a=oe("div","pm","+"),l=d=>{Ae.cfg.bots=is(Ae.cfg.bots+d,2,20),mr(),o.textContent=Ot(Ae.cfg.bots)};r.addEventListener("click",()=>l(-1)),a.addEventListener("click",()=>l(1)),s.appendChild(r),s.appendChild(o),s.appendChild(a),i.appendChild(s),n.appendChild(i);let c=oe("div","card");c.appendChild(oe("div","lbl",Ce("setup_difficulty")));for(let d=0;d<5;d++){let h=oe("div","lv"+(d===Ae.cfg.level?" on":""));h.appendChild(oe("div","n",Ot(d+1)));let f=oe("div","d");f.appendChild(oe("b",null,ow(d))),f.appendChild(oe("span",null,Ce("bot_level_"+(d+1)+"_desc"))),h.appendChild(f),h.addEventListener("click",()=>{Ae.cfg.level=d,mr(),Ye.body.innerHTML="",Ye.body.appendChild(Qt.bots())}),c.appendChild(h)}n.appendChild(c);let u=oe("div","card");return u.appendChild(oe("div","lbl",Ce("setup_relation"))),u.appendChild(uw([["with",Ce("relation_with")],["against",Ce("relation_against")],["both",Ce("relation_both")]],Ae.cfg.relation,d=>{Ae.cfg.relation=d,mr(),Ye.body.innerHTML="",Ye.body.appendChild(Qt.bots())})),n.appendChild(u),n.appendChild(fi(Ce("setup_start"),"p",()=>ss("lobby"))),Ye.body.appendChild(n),n};var Ba={key:"",data:null};function dw(){let n=Ae.cfg.bots,e=n+"|"+Ae.cfg.relation;if(Ba.key===e&&Ba.data)return Ba.data;let t=0,i=0;Ae.cfg.relation==="against"?t=n:Ae.cfg.relation==="with"?i=n:(t=Math.ceil(n*.7),i=n-t);let s=tw.slice();for(let a=s.length-1;a>0;a--){let l=Math.floor(Math.random()*(a+1)),c=s[a];s[a]=s[l],s[l]=c}let r=0,o=a=>{let l=[];for(let c=0;c<a;c++)l.push(s[r++%s.length]);return l};return Ba={key:e,data:{mine:o(i),theirs:o(t)}},Ba.data}Qt.lobby=()=>{os(!1);let n=oe("div","mid");n.appendChild(oe("div","ttl",Ce("lobby_title"))),n.appendChild(oe("div","sub",Ce("lobby_summary",{mode:_f((bo.find(s=>s.id===Ae.cfg.map)||bo[0]).mode),map:Va(Ae.cfg.map),n:Ot(Ae.cfg.bots),lv:Ot(Ae.cfg.level+1)})));let e=dw(),t=oe("div","roster"),i=(s,r,o,a)=>{let l=oe("div","side"),c=oe("h4",null,s);if(c.style.color=o,l.appendChild(c),a){let u=oe("div","pl me"),d=oe("i",null,(Ae.player.name||"\u0623").trim().charAt(0));d.style.background=Ae.player.color,u.appendChild(d),u.appendChild(oe("b",null,Ae.player.name||Ce("lobby_you"))),Ae.player.name&&u.appendChild(oe("em",null,Ce("lobby_you"))),l.appendChild(u)}return r.forEach(u=>{let d=oe("div","pl"),h=oe("i",null,u.charAt(0));h.style.background=o+"cc",d.appendChild(h),d.appendChild(oe("b",null,u)),d.appendChild(oe("em",null,"L"+Ot(Ae.cfg.level+1))),l.appendChild(d)}),!r.length&&!a&&l.appendChild(oe("div","pl","\u2014")),l};return t.appendChild(i(Ce("lobby_my_team"),e.mine,Ae.cfg.team==="red"?"#d94040":"#3fae6b",!0)),t.appendChild(i(Ce("lobby_enemy_team"),e.theirs,Ae.cfg.team==="red"?"#3fae6b":"#d94040",!1)),n.appendChild(t),n.appendChild(fi(Ce("lobby_ready"),"p",()=>vf())),Ye.body.appendChild(n),n};Qt.loading=()=>{os(!1);let n=oe("div","mid");n.style.alignItems="stretch",n.style.flex="0 0 auto";let e=oe("div","hero"),t=rs("emblem","big");t.style.width=t.style.height="78px",t.style.color="#e2be63",e.appendChild(t),e.appendChild(oe("div","hname",Ce("app_name"))),n.appendChild(e);let i=oe("div","sub",hf||Ce("loading_generic"));i.id="mm-loadtxt",n.appendChild(i);let s=oe("div","bar"),r=oe("i");r.id="mm-loadbar",r.style.width=(df||0)+"%",s.appendChild(r),n.appendChild(s);let o=oe("div","tip",Ce("loading_tip")+": "+Ce("tip_"+(ff+1)));return n.appendChild(o),Ye.body.appendChild(n),n};Qt.results=()=>{os(!1);let n=wo(gf,null),e=wo(cf,{score:0,kills:0}),t=oe("div","mid");if(!n)return t.appendChild(oe("div","ttl",Ce("menu_last_match"))),t.appendChild(oe("div","sub",Ce("result_empty"))),t.appendChild(fi(Ce("menu_back"),"",()=>yf())),Ye.body.appendChild(t),t;let i=oe("div","out "+(n.win===!0?"win":n.win===!1?"lose":""));i.textContent=n.win===!0?Ce("result_victory"):n.win===!1?Ce("result_defeat"):Ce("draw_title"),t.appendChild(i),t.appendChild(oe("div","sub",_f(n.mode||"mode_arena")+" \xB7 "+Va(n.map||Ae.cfg.map)));let s=oe("div","grid2"),r=(l,c,u)=>{let d=oe("div","st "+(u||""));return d.appendChild(oe("span",null,l)),d.appendChild(oe("b",null,c)),d};s.appendChild(r(Ce("result_kills"),Ot(n.kills||0))),s.appendChild(r(Ce("result_damage"),Ot(Math.round(n.damage||0)))),s.appendChild(r(Ce("result_accuracy"),n.accuracy==null?"\u2014":"\u202D"+Ot(Math.round(n.accuracy*100))+"\u066A\u202C")),s.appendChild(r(Ce("result_headshots"),Ot(n.headshots||0))),s.appendChild(r(Ce("result_survival_time"),n.time==null?"\u2014":hw(n.time))),s.appendChild(r(Ce("result_rank"),n.rank?Ot(n.rank):"\u2014")),t.appendChild(s);let o=oe("div","st best");o.appendChild(oe("span",null,Ce("result_best"))),o.appendChild(oe("b",null,Ot(e.score||0)+(hi==="en"?" pts":" \u0646\u0642\u0637\u0629"))),t.appendChild(o);let a=oe("div","row");return a.appendChild(fi(Ce("result_play_again"),"p",()=>vf())),a.appendChild(fi(Ce("result_main_menu"),"gh",()=>ss("main"))),t.appendChild(a),Ye.body.appendChild(t),t};function hw(n){n=Math.max(0,Math.round(n));let e=Math.floor(n/60),t=n%60;return"\u202D"+Ot(e)+":"+Ot(String(t).padStart(2,"0"))+"\u202C"}function Ri(){xf(),Ye.body.innerHTML="",Ye.top.innerHTML="";let e=(Qt[Ae.screen]||Qt.main)()||Ye.body;fw(Ae.screen,e)}function fw(n,e){try{let t=Cs("ui")||Cs("ui_menu");if(!t)return;typeof t.decorate=="function"?t.decorate(e,{screen:n,lang:hi,t:Ce,menu:pf}):typeof t[n]=="function"&&t[n](e,{lang:hi,t:Ce,menu:pf})}catch(t){console.warn("[menu] ui skin",t)}}function To(n){return Qt[n]?(Ae.screen=n,Ri(),!0):!1}function ss(n,e){e&&(uf.length=0),uf.push(Ae.screen),To(n)}function yf(){let n=uf.pop();n&&Qt[n]?(Ae.screen=n,Ri()):To("main")}function mr(){Ga(l_,Ae.cfg),Ct("menu_cfg",zt(Ae.cfg))}function Ha(n,e){if(hf=n||Ce("loading_generic"),e!=null&&(df=is(e,0,100)),Ae.screen!=="loading")Ae.screen="loading",Ri();else{let t=document.getElementById("mm-loadtxt"),i=document.getElementById("mm-loadbar");t&&(t.textContent=hf),i&&(i.style.width=df+"%")}Wa()}function h_(){Ae.screen==="loading"&&To("main")}async function vf(n){if(n&&(Ae.cfg=Object.assign(Ae.cfg,n),mr()),!Ae.player.name)return To("player"),Wa(),!1;let e=zt(Ae.cfg);ff=(ff+1)%4,Ha(Ce("loading_map_named",{name:Va(e.map)}),10),Ct("menu_start",zt(e)),Ct(ui.MATCH_START,zt(e));let t=null,i=window.__T;try{i&&typeof i.loadMap=="function"&&e.map&&e.map!==ew&&await i.loadMap(e.map),Ha(Ce("loading_bots"),65);let s=Cs("bots");s&&typeof s.spawn=="function"?s.spawn(e.bots,e.level,{relation:e.relation,team:e.team}):i&&typeof i.setBots=="function"&&i.setBots(e.bots,e.level);let r=Cs("modes");r&&typeof r.start=="function"&&r.start(zt(e));let o=di&&di.P||i&&i.P;if(o&&(o.hp=100,o.dead=0,o.firing=0),di&&di.keys)for(let a in di.keys)di.keys[a]=0}catch(s){t=s,console.warn("[menu] startMatch",s)}return Ha(Ce(t?"err_load_failed":"loading_almost_done"),100),await nw(t?900:420),h_(),p_(),t||Ct("menu_match_started",zt(e)),!t}function Ls(n){return typeof n=="number"&&isFinite(n)?n:0}function f_(n){let e=n||{},i={win:e.win!=null?!!e.win:e.victory!=null?!!e.victory:null,kills:Ls(e.kills),damage:Ls(e.damage),accuracy:e.accuracy==null?null:Math.max(0,Math.min(1,+e.accuracy)),headshots:Ls(e.headshots),time:e.time==null?null:Ls(e.time),rank:Ls(e.rank),score:Ls(e.score),map:e.map||Ae.cfg.map,mode:e.mode||(bo.find(o=>o.id===Ae.cfg.map)||bo[0]).mode,at:Date.now()};Ga(gf,i);let s=wo(cf,{score:0,kills:0}),r={score:Math.max(Ls(s.score),i.score),kills:Math.max(Ls(s.kills),i.kills)};return Ga(cf,r),To("results"),Wa(),Ct("results_shown",zt(i)),zt(i)}function pw(){return wo(gf,null)}function mw(){return zt(Ae.cfg)}function gw(){return zt(Ae.player)}function _w(n){return Ae.cfg=Object.assign(Ae.cfg,n||{}),mr(),Ye.root&&Ri(),zt(Ae.cfg)}function xw(n){return Ae.player=Object.assign(Ae.player,n||{}),Ga(mf,Ae.player),Ct("player_change",zt(Ae.player)),Ye.root&&Ri(),zt(Ae.player)}function yw(){return!!(Ye.root&&Ye.on)}function Wa(n){xf(),n&&Qt[n]?(Ae.screen=n,Ri()):Ye.root.dataset.built||Ri(),Ye.root.classList.add("on"),Ye.on=!0;let e=di&&di.P;return e&&(e.firing=0),!0}function p_(){Ye.root&&(Ye.root.classList.remove("on"),Ye.on=!1)}var pf={open:Wa,close:p_,show:To,startMatch:vf,showLoading:Ha,hideLoading:h_,showResults:f_,lastMatch:pw,cfg:mw,player:gw,setCfg:_w,setPlayer:xw,isOpen:yw,screens:Qt};Tn("menu",{init(n){di=n||null,hi=rw(),xf();let e=Cs("settings");if(e&&typeof e.getSettings=="function"){let t=e.getSettings();t&&t.lang&&(hi=t.lang)}Is("lang_change",t=>{(t==="ar"||t==="en")&&(hi=t,Ye.root&&Ye.on&&Ri())}),Is(ui.MATCH_END,t=>{try{f_(t||{})}catch(i){console.warn("[menu] results",i)}}),Ri(),Wa("splash"),window.__MENU=Object.assign({state:()=>({screen:Ae.screen,on:Ye.on,cfg:zt(Ae.cfg),player:zt(Ae.player),lang:hi})},pf)},update(n,e){Ye.splashT&&e>Ye.splashT&&(Ye.splashT=0,Ae.screen==="splash"&&(Ae.screen="main",Ri()))}});var y_="maydan_settings_v1",wf="maydan_gfx",v_="maydan_lang",M_={gfx:"mid",fps:!1,crosshair:!0,sound:{on:!0,fx:!0,steps:!0,ambient:!0},lang:"ar"},vw={screen_settings:"Settings",settings_graphics:"Graphics quality",quality_high:"High",quality_medium:"Medium",quality_low:"Low",settings_show_fps:"Show frame rate",settings_crosshair:"Crosshair",settings_sound:"Sound",settings_sound_master:"Sound on",settings_sound_fx:"Effects",settings_sound_footsteps:"Footsteps",settings_sound_ambient:"Ambience",settings_language:"Language",lang_arabic:"Arabic",lang_english:"English",settings_reset:"Reset settings",reset_confirm:"Tap again to confirm",button_close:"Close",saved:"Saved",reset_done:"Settings reset",on:"On",off:"Off",gfx_note:"Quality changes apply right away."},m_={settings_sound_master:"\u0627\u0644\u0635\u0648\u062A",reset_confirm:"\u0627\u0636\u063A\u0637 \u062A\u0627\u0646\u064A \u0644\u0644\u062A\u0623\u0643\u064A\u062F",saved:"\u0627\u062A\u062D\u0641\u0638",reset_done:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0631\u062C\u0639\u062A \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A",on:"\u0645\u0641\u0639\u0651\u0644",off:"\u0645\u0639\u0637\u0651\u0644",gfx_note:"\u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645 \u0628\u062A\u062A\u063A\u064A\u0631 \u0639\u0644\u0649 \u0637\u0648\u0644."},it=Mw(),Xa=it.lang,ot={root:null,body:null,toast:null,fps:null,open:!1},pu=0,Mf=0,mu=0,Ci=0;function Tt(n){if(Xa==="en")return vw[n]||m_[n]||n;let e=Ai(n);return e&&e!==n?e:m_[n]||n}function Ao(n){return JSON.parse(JSON.stringify(n))}function Et(n,e,t){let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i}function Mw(){let n=Ao(M_);try{let e=localStorage.getItem(y_);if(e){let t=JSON.parse(e);if(t&&typeof t=="object"){if((t.gfx==="high"||t.gfx==="mid"||t.gfx==="low")&&(n.gfx=t.gfx),typeof t.fps=="boolean"&&(n.fps=t.fps),typeof t.crosshair=="boolean"&&(n.crosshair=t.crosshair),t.sound&&typeof t.sound=="object")for(let i in n.sound)typeof t.sound[i]=="boolean"&&(n.sound[i]=t.sound[i]);(t.lang==="ar"||t.lang==="en")&&(n.lang=t.lang)}}else{let t=localStorage.getItem(wf);(t==="high"||t==="mid"||t==="low")&&(n.gfx=t);let i=localStorage.getItem(v_);(i==="ar"||i==="en")&&(n.lang=i)}}catch{}return n}function S_(){try{localStorage.setItem(y_,JSON.stringify(it)),localStorage.setItem(wf,it.gfx),localStorage.setItem(v_,it.lang)}catch{Ef(Tt("error_save_settings"))}}function Sw(n){let e=!1;try{if(window.__GFX&&window.__GFX()===n)e=!0;else{let t=document.querySelector('#set .q[data-q="'+n+'"]');t&&(t.dispatchEvent(new MouseEvent("click",{bubbles:!0})),e=!0)}}catch{e=!1}try{localStorage.setItem(wf,n)}catch{}return e}var g_={fx:["fire","dryFire","reload","swap","ads","hit","kill","bullet","ui","loot","death"],steps:["step"],ambient:[]},Sf={},bw=function(){};function ww(){try{Lg(!it.sound.on)}catch{}if(vt)for(let n in g_)for(let e of g_[n]){if(typeof vt[e]!="function")continue;Sf[e]||(Sf[e]=vt[e]);let t=it.sound.on&&it.sound[n]!==!1;try{vt[e]=t?Sf[e]:bw}catch{}}}function Tw(){let n=document.getElementById("xh");n&&(n.style.display=it.crosshair?"":"none")}function Ew(){ot.fps||(ot.fps=Et("div",null,""),ot.fps.id="mset-fps",ot.fps.style.cssText="position:fixed;left:50%;transform:translateX(-50%);top:6px;z-index:44;font:600 13px monospace;color:#e8e2d2;background:#000000a8;padding:3px 8px;border-radius:8px;pointer-events:none;direction:ltr",document.body.appendChild(ot.fps)),ot.fps.style.display=it.fps?"block":"none"}function b_(){Xa=it.lang;try{document.documentElement.lang=Xa,document.documentElement.dir=Xa==="ar"?"rtl":"ltr"}catch{}}function Tf(){Sw(it.gfx),ww(),Tw(),Ew(),b_()}var Aw=`
#mset{position:fixed;inset:0;z-index:45;display:none;align-items:center;justify-content:center;
 background:#000000c8;backdrop-filter:blur(3px);font-family:system-ui,sans-serif;padding:10px}
#mset.on{display:flex}
#mset .sheet{width:min(94vw,520px);max-height:94vh;display:flex;flex-direction:column;
 background:linear-gradient(#14161c,#0c0e12);border:1px solid #ffffff24;border-radius:20px;color:#f2eee2;
 box-shadow:0 18px 50px #000a;overflow:hidden}
#mset .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;
 border-bottom:1px solid #ffffff1a}
#mset .hd b{font-size:19px;font-weight:700}
#mset .x{width:34px;height:34px;border-radius:50%;background:#ffffff14;border:1px solid #ffffff2e;
 display:flex;align-items:center;justify-content:center;font-size:17px;line-height:1}
#mset .body{overflow:auto;padding:6px 14px 14px;display:flex;flex-direction:column;gap:11px}
#mset .sec{display:flex;flex-direction:column;gap:8px}
#mset .lbl{font-size:13px;letter-spacing:.4px;color:#d8b45a;font-weight:700;margin-top:6px}
#mset .chips{display:flex;gap:8px}
#mset .chip{flex:1;text-align:center;padding:12px 6px;border-radius:13px;background:#ffffff0f;
 border:1px solid #ffffff26;font-size:15px}
#mset .chip.on{background:#d8b45a2e;border-color:#d8b45a;color:#ffe9b0;font-weight:700}
#mset .row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 13px;
 background:#ffffff0b;border:1px solid #ffffff1a;border-radius:13px;font-size:15px}
#mset .sw{width:52px;height:30px;border-radius:16px;background:#ffffff22;position:relative;flex:none;
 transition:background .15s}
#mset .sw i{position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;
 transition:transform .15s;display:block}
#mset .sw.on{background:#3fae6b}
#mset .sw.on i{transform:translateX(22px)}
#mset .rst{width:100%;padding:13px;border-radius:13px;background:#ff5a3c1c;border:1px solid #ff5a3c66;
 color:#ffb9a8;font-size:15px;text-align:center}
#mset .rst.arm{background:#ff5a3c44;color:#fff}
#mset .note{font-size:12px;color:#ffffff7a;line-height:1.5}
#mset .tst{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);background:#1e8f5a;
 color:#fff;font-size:14px;padding:7px 16px;border-radius:12px;opacity:0;transition:opacity .2s;pointer-events:none}
#mset .tst.on{opacity:1}
`;function Rw(){if(document.getElementById("mset-css"))return;let n=Et("style",null,Aw);n.id="mset-css",document.head.appendChild(n)}function Ef(n){ot.toast&&(ot.toast.textContent=n,ot.toast.classList.add("on"),mu=performance.now()+1500)}function __(n,e,t){let i=Et("div","chips");return n.forEach(([s,r])=>{let o=Et("div","chip"+(s===e?" on":""),r);o.dataset.v=s,o.addEventListener("click",()=>{t(s)}),i.appendChild(o)}),i}function Eo(n,e,t){let i=Et("div","row");i.appendChild(Et("span",null,n));let s=Et("div","sw"+(e?" on":""));return s.appendChild(Et("i")),i.appendChild(s),i.addEventListener("click",()=>{t(!e)}),i}function qa(){let n=ot.body;n.innerHTML="";let e=Et("div","sec");e.appendChild(Et("div","lbl",Tt("settings_graphics"))),e.appendChild(__([["high",Tt("quality_high")],["mid",Tt("quality_medium")],["low",Tt("quality_low")]],it.gfx,o=>as("gfx",o))),e.appendChild(Et("div","note",Tt("gfx_note"))),e.appendChild(Eo(Tt("settings_show_fps"),it.fps,o=>as("fps",o))),e.appendChild(Eo(Tt("settings_crosshair"),it.crosshair,o=>as("crosshair",o))),n.appendChild(e);let t=Et("div","sec");t.appendChild(Et("div","lbl",Tt("settings_sound"))),t.appendChild(Eo(Tt("settings_sound_master"),it.sound.on,o=>as("sound.on",o))),t.appendChild(Eo(Tt("settings_sound_fx"),it.sound.fx,o=>as("sound.fx",o))),t.appendChild(Eo(Tt("settings_sound_footsteps"),it.sound.steps,o=>as("sound.steps",o))),t.appendChild(Eo(Tt("settings_sound_ambient"),it.sound.ambient,o=>as("sound.ambient",o))),n.appendChild(t);let i=Et("div","sec");i.appendChild(Et("div","lbl",Tt("settings_language"))),i.appendChild(__([["ar",Tt("lang_arabic")],["en",Tt("lang_english")]],it.lang,o=>as("lang",o))),n.appendChild(i);let s=Et("div","sec"),r=Et("div","rst",Tt(Ci?"reset_confirm":"settings_reset"));Ci&&r.classList.add("arm"),r.addEventListener("click",()=>{let o=performance.now();Ci&&o<Ci?(Ci=0,w_()):(Ci=o+3500,r.classList.add("arm"),r.textContent=Tt("reset_confirm"))}),s.appendChild(r),n.appendChild(s)}function Cw(){if(ot.root)return;Rw();let n=Et("div");n.id="mset";let e=Et("div","sheet"),t=Et("div","hd");t.appendChild(Et("b",null,Tt("screen_settings")));let i=Et("div","x","\u2715");i.addEventListener("click",bf),t.appendChild(i);let s=Et("div","body"),r=Et("div","tst","");e.appendChild(t),e.appendChild(s),e.appendChild(r),n.appendChild(e),n.addEventListener("click",o=>{o.target===n&&bf()}),document.body.appendChild(n),ot.root=n,ot.body=s,ot.toast=r}function Iw(){return Ao(it)}function as(n,e){if(n==="sound.on"||n==="sound.fx"||n==="sound.steps"||n==="sound.ambient")it.sound[n.slice(6)]=!!e;else if(n==="gfx"){if(e!=="high"&&e!=="mid"&&e!=="low")return;it.gfx=e}else if(n==="lang"){if(e!=="ar"&&e!=="en")return;it.lang=e}else if(n==="fps"||n==="crosshair")it[n]=!!e;else return;return S_(),Tf(),ot.root&&(ot.body.innerHTML="",qa(),ot.root.querySelector(".hd b").textContent=Tt("screen_settings")),n==="lang"&&Ct("lang_change",it.lang),n==="gfx"&&Ct("gfx_change",it.gfx),Ct("settings_change",{key:n,val:e,settings:Ao(it)}),(n!=="lang"||Xa===it.lang)&&Ef(Tt("saved")),Ao(it)}function w_(){it=Ao(M_),S_(),Tf(),ot.root&&(ot.body.innerHTML="",qa()),Ct("lang_change",it.lang),Ct("settings_change",{key:"*",val:null,settings:Ao(it)}),Ef(Tt("reset_done"))}function x_(){Cw(),qa(),ot.root.querySelector(".hd b").textContent=Tt("screen_settings"),ot.root.classList.add("on"),ot.open=!0;try{vt&&vt.ui&&vt.ui("menu_open")}catch{}}function bf(){if(ot.root){ot.root.classList.remove("on"),ot.open=!1,Ci=0;try{vt&&vt.ui&&vt.ui("menu_close")}catch{}}}Tn("settings",{init(n){try{let e=document.getElementById("setbtn");e&&(e.style.display="none");let t=document.getElementById("set");t&&(t.style.display="none")}catch{}Tf(),Is("settings_open",()=>x_()),Is("lang_change",e=>{e&&e!==it.lang&&(it.lang=e,b_(),ot.root&&ot.open&&qa())}),window.__SET={get:Iw,set:as,open:x_,close:bf,reset:w_}},update(n,e){mu&&e>mu&&(ot.toast&&ot.toast.classList.remove("on"),mu=0),Ci&&e>Ci&&(Ci=0,ot.root&&ot.open&&qa()),!(!it.fps||!ot.fps)&&(pu+=n,Mf++,pu>=.5&&(ot.fps.textContent=Ot(Math.round(Mf/pu))+" FPS",pu=0,Mf=0))}});var _u={low:{shadow:0,shadowSize:512,tex:256,aniso:1,pbr:!1,dust:0,fogD:.0085,exposure:1,nScale:0},mid:{shadow:1,shadowSize:1024,tex:512,aniso:2,pbr:!1,dust:180,fogD:.006,exposure:1.05,nScale:1},high:{shadow:1,shadowSize:2048,tex:1024,aniso:4,pbr:!0,dust:420,fogD:.0048,exposure:1.1,nScale:1}},gu=[{h:4.4,sun:1714760,sunI:0,zen:395794,hor:1055274,gnd:526862,hemiSky:1713472,hemiGnd:724242,hemiI:.3,exp:.85},{h:6,sun:16756848,sunI:1.3,zen:2771063,hor:15115896,gnd:2760728,hemiSky:6981296,hemiGnd:4864554,hemiI:.75,exp:1},{h:8,sun:16769204,sunI:2.35,zen:4026024,hor:14076336,gnd:3812898,hemiSky:10338536,hemiGnd:6967864,hemiI:.95,exp:1.02},{h:12,sun:16774370,sunI:3.2,zen:3830456,hor:13161696,gnd:3812898,hemiSky:11061484,hemiGnd:7362106,hemiI:.78,exp:1},{h:16.6,sun:16760954,sunI:3.1,zen:4882624,hor:15257504,gnd:3812382,hemiSky:10337760,hemiGnd:8018488,hemiI:.62,exp:1.02},{h:18.3,sun:16747586,sunI:2.1,zen:3102864,hor:15771746,gnd:3417112,hemiSky:9085128,hemiGnd:6964518,hemiI:.58,exp:1.02},{h:19.4,sun:16738874,sunI:.55,zen:1846348,hor:10116164,gnd:1971728,hemiSky:4478586,hemiGnd:3418142,hemiI:.55,exp:1},{h:20.6,sun:2240586,sunI:.05,zen:527638,hor:1317930,gnd:658448,hemiSky:1845314,hemiGnd:790036,hemiI:.35,exp:.9},{h:24,sun:1714760,sunI:0,zen:395794,hor:1055274,gnd:526862,hemiSky:1713472,hemiGnd:724242,hemiI:.3,exp:.85}],Pw=new Ee,Lw=new Ee,Dw=new Ee;function A_(n){let e=(n%24+24)%24,t=0;for(;t<gu.length-2&&gu[t+1].h<=e;)t++;let i=gu[t],s=gu[t+1],r=is((e-i.h)/Math.max(1e-4,s.h-i.h),0,1),o=(a,l)=>Dw.copy(Pw.setHex(a)).lerp(Lw.setHex(l),r).clone();return{sun:o(i.sun,s.sun),sunI:su(i.sunI,s.sunI,r),zen:o(i.zen,s.zen),hor:o(i.hor,s.hor),gnd:o(i.gnd,s.gnd),hemiSky:o(i.hemiSky,s.hemiSky),hemiGnd:o(i.hemiGnd,s.hemiGnd),hemiI:su(i.hemiI,s.hemiI,r),exp:su(i.exp,s.exp,r)}}function Nw(n,e){let t=(n%24+24)%24,i=62*Math.sin(Math.PI*(t-6)/12)*Math.PI/180,s=(90+(t-6)/12*180)*Math.PI/180,r=Math.cos(i);return e.set(r*Math.sin(s),Math.sin(i),r*Math.cos(s)).normalize()}var Uw=(()=>{let n=new Uint8Array(65536),e=20261206;for(let t=0;t<n.length;t++)e=e*1664525+1013904223>>>0,n[t]=e>>>16&255;return n})();function kt(n,e,t){let i=((n|0)*73856093^(e|0)*19349663^(t|0)*83492791)&65535;return Uw[i]/255}function Fw(n,e,t,i){let s=Math.floor(n),r=Math.floor(e),o=n-s,a=e-r,l=o*o*(3-2*o),c=a*a*(3-2*a),u=Math.max(1,Math.round(t)),d=(m,p)=>kt((m%u+u)%u,(p%u+u)%u,i),h=d(s,r),f=d(s+1,r),g=d(s,r+1),v=d(s+1,r+1);return(h*(1-l)+f*l)*(1-c)+(g*(1-l)+v*l)*c}function Wt(n,e,t,i,s){let r=0,o=.5,a=1;for(let l=0;l<i;l++)r+=Fw(n*a,e*a,t*a,s+l*17)*o,o*=.5,a*=2;return r}function Ii(n){let e=document.createElement("canvas");return e.width=e.height=n,e}function Ow(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Wt(a*3,l*3,3,3,11),u=Math.sin((a*9+c*1.6)*Math.PI*2)*.5+.5,d=kt(o,r,3)-.5,h=Wt(a*26,l*26,26,1,29),f=212+(c-.5)*30+(u-.5)*8+d*10,g=182+(c-.5)*28+(u-.5)*7+d*10,v=138+(c-.5)*22+(u-.5)*6+d*9;if(h>.87){let p=Math.min(1,(h-.87)*7);f-=46*p,g-=44*p,v-=40*p}let m=(r*n+o)*4;s[m]=f,s[m+1]=g,s[m+2]=v,s[m+3]=255}return t.putImageData(i,0,0),e}function zw(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data,r=4,o=n/r;for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=l/n,u=a/n,d=Math.floor(l/o),h=Math.floor(a/o),f=l%o/o,g=a%o/o,v=kt(d,h,5),p=Math.min(f,1-f,g,1-g)<.014?1:0,S=(kt(l,a,7)-.5)*12,R=Wt(c*2,u*2,2,3,13),b=Wt(c*4+.3,u*4,4,3,17),A=176+v*26+S,E=168+v*24+S,x=150+v*22+S;A-=R*30,E-=R*30,x-=R*26;let T=Math.max(0,b-.52)*2.6;A=A*(1-T)+214*T,E=E*(1-T)+194*T,x=x*(1-T)+160*T,p&&(A=150,E=145,x=132);let I=(a*n+l)*4;s[I]=A,s[I+1]=E,s[I+2]=x,s[I+3]=255}return t.putImageData(i,0,0),e}function kw(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Wt(a*5,l*5,5,3,21),u=Math.exp(-Math.pow((a-.28)/.09,2))+Math.exp(-Math.pow((a-.72)/.09,2)),d=kt(o,r,31)-.5,h=176+(c-.5)*40-u*26+d*12,f=146+(c-.5)*36-u*24+d*11,g=106+(c-.5)*30-u*20+d*10,v=(r*n+o)*4;s[v]=h,s[v+1]=f,s[v+2]=g,s[v+3]=255}return t.putImageData(i,0,0),e}function Bw(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data,r=8,o=4,a=n/r,l=n/o;for(let c=0;c<n;c++)for(let u=0;u<n;u++){let d=Math.floor(c/a),h=d%2*l*.5,f=Math.floor((u+h)%n/l),g=(u+h)%l/l,v=c%a/a,m=g<.035||v<.09?1:0,p=kt(f,d,3)*26-13,S=(Wt(u/n*10,c/n*10,10,2,41)-.5)*18,R=176+p+S,b=146+p*.9+S,A=108+p*.8+S*.9;m&&(R=138,b=126,A=106);let E=(c*n+u)*4;s[E]=R,s[E+1]=b,s[E+2]=A,s[E+3]=255}return t.putImageData(i,0,0),e}function Hw(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Math.floor(a*4),u=a*4%1<.03?1:0,d=Math.sin((l*26+Wt(a*4,l*3,4,2,9)*6)*Math.PI)*.5+.5,h=kt(c,0,5)*18-9,f=150+h+d*26,g=108+h+d*20,v=68+h+d*14;u&&(f*=.55,g*=.55,v*=.55);let m=(r*n+o)*4;s[m]=f,s[m+1]=g,s[m+2]=v,s[m+3]=255}return t.putImageData(i,0,0),e}function T_(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Wt(a*5,l*5,5,4,51),u=Math.abs(Wt(a*3+.3,l*3,3,2,61)-.5)<.012?1:0,d=kt(o,r,71)-.5,h=186+(c-.5)*44+d*10,f=172+(c-.5)*40+d*10,g=148+(c-.5)*34+d*9;u&&(h-=46,f-=44,g-=40);let v=(r*n+o)*4;s[v]=h,s[v+1]=f,s[v+2]=g,s[v+3]=255}return t.putImageData(i,0,0),e}function Gw(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Wt(a*6,l*6,6,3,81),u=kt(o,r,91)-.5,d=Wt(a*34,l*34,34,1,93)>.88?1:0,h=182+(c-.5)*26+u*10-d*34,f=(r*n+o)*4;s[f]=h+4,s[f+1]=h+2,s[f+2]=h-4,s[f+3]=255}return t.putImageData(i,0,0),e}function Vw(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=(kt(0,r,101)-.5)*26+Math.sin(l*90)*4,u=Wt(a*7,l*7,7,3,103)>.62?1:0,d=142+c+(kt(o,r,107)-.5)*8,h=d,f=d+2,g=d+4;u&&(h=d+26,f=d-10,g=d-34);let v=(r*n+o)*4;s[v]=h,s[v+1]=f,s[v+2]=g,s[v+3]=255}return t.putImageData(i,0,0),e}function Ww(n,e,t){let i=new Float32Array(n*n);for(let c=0;c<n;c++)for(let u=0;u<n;u++)i[c*n+u]=e(u/n,c/n,u,c);let s=Ii(n),r=s.getContext("2d"),o=r.createImageData(n,n),a=o.data,l=(c,u)=>i[(u+n)%n*n+(c+n)%n];for(let c=0;c<n;c++)for(let u=0;u<n;u++){let d=(l(u+1,c)-l(u-1,c))*t,h=(l(u,c+1)-l(u,c-1))*t,f=Math.sqrt(d*d+h*h+1),g=(c*n+u)*4;a[g]=(-d/f*.5+.5)*255,a[g+1]=(h/f*.5+.5)*255,a[g+2]=(1/f*.5+.5)*255,a[g+3]=255}return r.putImageData(o,0,0),s}var Af={sand:(n,e,t,i)=>{let s=Wt(n*3,e*3,3,4,11);return Math.sin((n*15+s*2.4)*Math.PI*2)*.22+(kt(t,i,3)-.5)*.34+s*.55},paving:(n,e,t,i)=>{let r=n*4%1,o=e*4%1;return(Math.min(r,1-r,o,1-o)<.022?-1:.15)+(kt(t,i,7)-.5)*.08},dirt_road:(n,e,t,i)=>-(Math.exp(-Math.pow((n-.28)/.09,2))+Math.exp(-Math.pow((n-.72)/.09,2)))*.9+Wt(n*5,e*5,5,3,21)*.5+(kt(t,i,31)-.5)*.2,mud_brick:(n,e)=>{let r=Math.floor(e*8)%2*.5,o=(n*4+r)%1,a=e*8%1;return o<.035||a<.09?-.8:.2},stone:(n,e,t,i)=>Wt(n*5,e*5,5,4,51)*1.1+(kt(t,i,71)-.5)*.3,concrete:(n,e,t,i)=>Wt(n*6,e*6,6,3,81)*.6+(kt(t,i,91)-.5)*.15,wood:(n,e)=>{let t=n*4%1<.03?1:0,i=Math.sin((e*26+Wt(n*4,e*3,4,2,9)*6)*Math.PI)*.5+.5;return t?-1.2:i*.35},metal:(n,e,t,i)=>(kt(0,i,101)-.5)*.35+(kt(t,i,107)-.5)*.1,default:(n,e,t,i)=>Wt(n*6,e*6,6,3,111)*.8+(kt(t,i,113)-.5)*.3},Rf={sand:Ow,paving:zw,dirt_road:kw,mud_brick:Bw,stone:T_,concrete:Gw,wood:Hw,metal:Vw,default:T_},xu={sand:{r:.97,m:0,ns:.5},paving:{r:.88,m:0,ns:1},dirt_road:{r:.95,m:0,ns:.9},mud_brick:{r:.9,m:0,ns:1.2},stone:{r:.86,m:0,ns:1},concrete:{r:.9,m:0,ns:.8},wood:{r:.82,m:0,ns:.9},metal:{r:.42,m:.65,ns:.7},default:{r:.93,m:0,ns:.9}},Xw=`
varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`,qw=`
uniform vec3 uTop, uHor, uGnd, uSunCol;
uniform vec3 uSunDir;
uniform float uHaze;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  float t = pow(clamp(h, 0.0, 1.0), 0.42);
  vec3 col = mix(uHor, uTop, t);
  vec3 below = mix(uHor, uGnd, clamp(-h * 2.5, 0.0, 1.0));
  col = (h >= 0.0) ? col : below;
  float sd = max(dot(d, uSunDir), 0.0);
  float disc = smoothstep(0.99988, 0.99996, sd);
  float glow = pow(sd, 420.0) * 0.40 + pow(sd, 32.0) * 0.10 + pow(sd, 6.0) * 0.03;
  col += uSunCol * (disc * 2.4 + glow);
  float band = pow(1.0 - clamp(abs(h), 0.0, 1.0), 8.0);
  col += uSunCol * band * pow(sd, 2.0) * uHaze;
  float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (dither - 0.5) * 0.0025;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ro={uTop:{value:new Ee(4882624)},uHor:{value:new Ee(14994852)},uGnd:{value:new Ee(3812382)},uSunCol:{value:new Ee(16764814)},uSunDir:{value:new z(0,1,0)},uHaze:{value:.9}},k={ready:!1,scene:null,renderer:null,cam:null,sun:null,sky:null,hemi:null,fill:null,P:null,preset:_u.mid,quality:"mid",hour:16.6,cycleMin:0,hour0:16.6,sunDir:new z(0,1,0),queue:[],processed:new WeakSet,meshes:0,texCount:0,floor:null,dunes:null,dust:null,dustGeo:null,fps:0,frames:0,acc:0,lastSync:0,frame:0,shadowExt:72,canvThisFrame:0,lastWorldLen:-1},Ya=new Map,Ka=new Map,E_=[1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,320];function Yw(n){let e=Math.max(1,n||1),t=E_[0];for(let i of E_)Math.abs(i-e)<Math.abs(t-e)&&(t=i);return t}function Kw(n,e,t){let i=n+"|"+e+"|"+t;if(Ya.has(i))return Ya.get(i);let s;return t==="a"?s=(Rf[n]||Rf.default)(e):s=Ww(e,Af[n]||Af.default,n==="sand"?2.2:2.6),Ya.set(i,s),s}function Co(n,e,t,i,s){let r=n+"|"+e+"|"+t+"|"+i;if(Ka.has(r))return Ka.get(r);let o=new qi(Kw(n,e,t));return t==="a"&&(o.colorSpace=Nt),o.wrapS=o.wrapT=Kn,o.repeat.set(i,i),o.anisotropy=s,o.needsUpdate=!0,Ka.set(r,o),k.texCount++,o}function R_(n,e){let t=n&&xu[n]?n:"default",i=e&&e.material;if(i&&i.color&&i.color.isColor&&t==="wood"){let s=i.color.r,r=i.color.g,o=i.color.b;r>s*1.08&&r>o*1.15&&(t="foliage")}return t}function Zw(n){let e=n.material;return!!(!e||Array.isArray(e)||e.isMeshStandardMaterial&&e.map&&!e.map.isCanvasTexture)}function Jw(n){if(!n||!n.isMesh||k.processed.has(n)||(k.processed.add(n),n.castShadow=!0,n.receiveShadow=!0,Zw(n)))return;let e=R_(n.userData&&n.userData.kind,n),t=n.material,i=t&&t.map&&t.map.repeat?t.map.repeat.x:1,s=Yw(i),r=k.preset.tex,o=k.preset.aniso,a=xu[e]||xu.default,l=Co(e,r,"a",s,o),c;k.preset.pbr?c=new ai({color:16777215,map:l,roughness:a.r,metalness:a.m,normalMap:Co(e,r,"n",s,o),normalScale:new ke(a.ns*k.preset.nScale,a.ns*k.preset.nScale)}):k.preset.nScale>0?c=new Gt({color:16777215,map:l,normalMap:Co(e,r,"n",s,o),normalScale:new ke(a.ns*k.preset.nScale,a.ns*k.preset.nScale)}):c=new Gt({color:16777215,map:l}),t&&t.color&&t.color.isColor&&e==="foliage"&&(c.color=t.color.clone()),n.material=c,k.meshes++}function $w(){if(k.floor||!k.scene)return;let n=k.preset.tex,e=k.preset.aniso,t=new ai({color:16777215,map:Co("sand",n,"a",300,e),roughness:.97,metalness:0,normalMap:Co("sand",n,"n",300,e),normalScale:new ke(.5,.5)}),i=new st(new nr(2400,2400,1,1),t);i.rotation.x=-Math.PI/2,i.position.y=-.45,i.receiveShadow=!1,i.castShadow=!1,i.name="lighting_desert_floor",k.scene.add(i),k.floor=i}function jw(){if(k.dunes||!k.scene)return;let n=96,e=[230,300,390,470],t=[],i=[],s=l=>.5+(Math.sin(l*3.1)*.5+Math.sin(l*7.3+1.7)*.28+Math.sin(l*13.7+4.1)*.16)*.5;for(let l=0;l<e.length;l++)for(let c=0;c<n;c++){let u=c/n*Math.PI*2,d=l===0?0:l===1?6+s(u)*10:l===2?10+s(u+.7)*22:16+s(u+1.9)*30;t.push(Math.sin(u)*e[l],d,Math.cos(u)*e[l])}for(let l=0;l<e.length-1;l++)for(let c=0;c<n;c++){let u=l*n+c,d=l*n+(c+1)%n,h=(l+1)*n+c,f=(l+1)*n+(c+1)%n;i.push(u,h,d,d,h,f)}let r=new Ft;r.setAttribute("position",new yt(t,3)),r.setIndex(i),r.computeVertexNormals();let o=new ai({color:14204304,roughness:1,metalness:0,map:Co("sand",k.preset.tex,"a",64,k.preset.aniso)}),a=new st(r,o);a.name="lighting_dunes",a.receiveShadow=!1,a.castShadow=!1,k.scene.add(a),k.dunes=a}function Qw(){let n=k.preset.dust;if(k.dust&&(k.scene.remove(k.dust),k.dust.geometry.dispose(),k.dust.material.dispose(),k.dust=null),!n||!k.scene)return;let e=new Float32Array(n*3);for(let r=0;r<n;r++)e[r*3]=(Math.random()-.5)*70,e[r*3+1]=Math.random()*16,e[r*3+2]=(Math.random()-.5)*70;let t=new Ft;t.setAttribute("position",new qt(e,3));let i=new bs({color:16770752,size:.1,sizeAttenuation:!0,transparent:!0,opacity:.28,depthWrite:!1,fog:!0}),s=new er(t,i);s.frustumCulled=!1,s.name="lighting_dust",k.scene.add(s),k.dust=s,k.dustGeo=t}function e1(n){let e=Ii(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Wt(a*9,l*9,9,3,121),u=Math.abs(Math.sin((a*7+l*3+c)*Math.PI*3))<.12?1:0,d=(kt(o,r,123)-.5)*16,h=74+c*46+d,f=116+c*58+d,g=52+c*30+d;u&&(h*=.72,f*=.8,g*=.7);let v=(r*n+o)*4;s[v]=h,s[v+1]=f,s[v+2]=g,s[v+3]=255}return t.putImageData(i,0,0),e}Rf.foliage=e1;Af.foliage=(n,e,t,i)=>Wt(n*9,e*9,9,3,121)*1+(kt(t,i,123)-.5)*.4;xu.foliage={r:.84,m:0,ns:.85};function t1(){for(let n of Ka.values())n.dispose();Ka.clear(),Ya.clear(),k.texCount=0}function Cf(n){_u[n]||(n="mid"),k.quality=n,k.preset=_u[n];let e=k.renderer,t=k.sun,i=k.scene;e&&(e.toneMapping=Sa,e.toneMappingExposure=k.preset.exposure*(k.tod?k.tod.exp:1),e.shadowMap.enabled=!!k.preset.shadow,e.shadowMap.type=to),t&&(t.castShadow=!!k.preset.shadow,t.shadow.mapSize.x!==k.preset.shadowSize&&(t.shadow.mapSize.set(k.preset.shadowSize,k.preset.shadowSize),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)),t.shadow.camera.left=-k.shadowExt,t.shadow.camera.right=k.shadowExt,t.shadow.camera.top=k.shadowExt,t.shadow.camera.bottom=-k.shadowExt,t.shadow.camera.near=1,t.shadow.camera.far=400,t.shadow.bias=-35e-5,t.shadow.normalBias=n==="low"?.02:.035,t.shadow.camera.updateProjectionMatrix(),t.shadow.needsUpdate=!0),i&&i.fog&&(i.fog=new qr(i.fog.color?i.fog.color.clone():new Ee(14994852),k.preset.fogD)),t1(),k.processed=new WeakSet,k.meshes=0,k.queue=[],k.floor&&(k.floor.material&&k.floor.material.dispose(),k.scene.remove(k.floor),k.floor.geometry.dispose(),k.floor=null),k.dunes&&(k.dunes.material&&k.dunes.material.dispose(),k.scene.remove(k.dunes),k.dunes.geometry.dispose(),k.dunes=null),$w(),jw(),Qw(),k.tod&&yu(k.hour),vu()}function yu(n){k.hour=n;let e=A_(n);k.tod=e,Nw(n,k.sunDir),Ro.uTop.value.copy(e.zen),Ro.uHor.value.copy(e.hor),Ro.uGnd.value.copy(e.gnd),Ro.uSunCol.value.copy(e.sun),Ro.uSunDir.value.copy(k.sunDir),k.sun&&(k.sun.color.copy(e.sun),k.sun.intensity=e.sunI,k.sun.castShadow=!!k.preset.shadow&&e.sunI>.25),k.hemi&&(k.hemi.color.copy(e.hemiSky),k.hemi.groundColor.copy(e.hemiGnd),k.hemi.intensity=e.hemiI),k.fill&&(k.fill.intensity=.2+e.hemiI*.22),k.scene&&(!k.scene.fog||!k.scene.fog.isFogExp2?k.scene.fog=new qr(e.hor.clone(),k.preset.fogD):k.scene.fog.color.copy(e.hor),k.scene.fog.density=k.preset.fogD,k.scene.background&&k.scene.background.isColor?k.scene.background.copy(e.hor):k.scene.background=e.hor.clone()),k.renderer&&(k.renderer.toneMappingExposure=k.preset.exposure*e.exp)}function vu(){if(!k.ctx)return;let n=k.ctx.worldMeshes||[];for(let e of n)e&&!k.processed.has(e)&&k.queue.push(e);if(k.scene)for(let e of k.scene.children)e.isMesh&&e.userData&&e.userData.kind&&e.name!=="lighting_desert_floor"&&!k.processed.has(e)&&k.queue.push(e)}function n1(n){let e=0;for(;k.queue.length&&e<n;){let t=k.queue[0],i=R_(t&&t.userData&&t.userData.kind,t),s=!Ya.has(i+"|"+k.preset.tex+"|a");if(s&&k.canvThisFrame>=1)break;s&&k.canvThisFrame++,k.queue.shift(),Jw(t),e++}}function i1(n){if(!n||!n.scene||!n.renderer){console.warn("[lighting] ctx \u0646\u0627\u0642\u0635 \u2014 \u0627\u0644\u0648\u062D\u062F\u0629 \u0648\u0627\u0642\u0641\u0629");return}k.ctx=n,k.scene=n.scene,k.renderer=n.renderer,k.cam=n.camera||null,k.sun=n.sun||null,k.sky=n.sky||null,k.P=n.P||null,k.tod=A_(k.hour),k.scene.traverse(e=>{e.isHemisphereLight?k.hemi=e:e.isDirectionalLight&&e!==k.sun&&(k.fill=e)}),k.sky&&(k.sky.material=new Pn({uniforms:Ro,vertexShader:Xw,fragmentShader:qw,side:Zt,depthWrite:!1,fog:!1}),k.sky.material.needsUpdate=!0),Cf(k.quality),yu(k.hour),vu(),k.ready=!0,typeof window<"u"&&(window.__LIGHT={setTimeOfDay:e=>(yu(is(+e||0,0,24)),k.hour),setCycle:e=>(k.cycleMin=Math.max(0,+e||0),k.hour0=k.hour,k.cycleMin),setQuality:e=>(Cf(e),k.quality),stats:()=>({ready:k.ready,quality:k.quality,hour:+k.hour.toFixed(2),sunEl:+(Math.asin(is(k.sunDir.y,-1,1))*180/Math.PI).toFixed(1),fps:+k.fps.toFixed(1),meshes:k.meshes,textures:k.texCount,shadow:!!k.preset.shadow,shadowSize:k.preset.shadowSize,tex:k.preset.tex,fog:+k.preset.fogD.toFixed(4),dust:k.preset.dust,queued:k.queue.length}),get hour(){return k.hour},dbg:()=>{let e=k.renderer,t=k.sun,i=0,s=0;return k.scene&&k.scene.traverse(r=>{r.isMesh&&(r.castShadow&&i++,r.receiveShadow&&s++)}),{shadowEnabled:e?e.shadowMap.enabled:null,sunCast:t?t.castShadow:null,mapSize:t&&t.shadow.map?t.shadow.map.width:null,sunPos:t?t.position.toArray().map(r=>+r.toFixed(1)):null,target:t&&t.target?t.target.position.toArray().map(r=>+r.toFixed(1)):null,cast:i,recv:s,exposure:e?+e.toneMappingExposure.toFixed(2):null,tone:e?e.toneMapping:null,hemiI:k.hemi?+k.hemi.intensity.toFixed(2):null}}})}function s1(n,e){if(!k.ready)return;k.frame++,k.canvThisFrame=0,k.ctx&&k.ctx.worldMeshes&&k.ctx.worldMeshes.length!==k.lastWorldLen&&(k.lastWorldLen=k.ctx.worldMeshes.length,vu()),k.acc+=n,k.frames++,k.acc>=.5&&(k.fps=k.frames/k.acc,k.acc=0,k.frames=0),k.cycleMin>0&&(k.hour=(k.hour+n/(k.cycleMin*60)*24)%24,yu(k.hour));let t=k.P;if(k.sun&&t){let i=k.sunDir,s=150,r=Math.max(i.y,.14),o=Math.sqrt(Math.max(0,1-r*r)),a=Math.abs(i.x)+Math.abs(i.z)>1e-4?i.x/Math.hypot(i.x,i.z):0,l=Math.abs(i.x)+Math.abs(i.z)>1e-4?i.z/Math.hypot(i.x,i.z):-1;k.sun.position.set(t.x+a*o*s,r*s,t.z+l*o*s),k.sun.target&&k.sun.target.position.set(t.x,0,t.z)}if(k.dust&&k.dustGeo&&t){k.dust.position.set(t.x,0,t.z);let i=k.dustGeo.attributes.position,s=i.array;for(let r=0;r<s.length;r+=3)s[r]+=n*.35,s[r+2]+=n*.12,s[r+1]+=Math.sin(e*4e-4+r)*n*.12,s[r]>35&&(s[r]-=70),s[r+2]>35&&(s[r+2]-=70),s[r+1]>16&&(s[r+1]=0);i.needsUpdate=!0}if(k.queue.length&&n1(k.quality==="high"?18:26),k.frame%45===0&&vu(),k.frame%20===0&&typeof document<"u"){let i=document.querySelector("#set .q.on"),s=i&&i.dataset?i.dataset.q:null;s&&_u[s]&&s!==k.quality&&Cf(s)}}Tn("lighting",{init:i1,update:s1});var cs=[{key:"easy",i18nKey:"bot_level_1",ar:"\u0645\u0628\u062A\u062F\u0626",react:850,err:.085,dmg:8,rpm:260,spd:2.1,hp:90,range:45,burst:3,rest:950,turn:2.2,fov:100,hear:28,coverSkill:.15,lootGreed:8,vehSkill:.1,strafeSkill:.25,moveErr:.6},{key:"normal",i18nKey:"bot_level_2",ar:"\u0633\u0647\u0644",react:600,err:.06,dmg:10,rpm:360,spd:2.7,hp:100,range:60,burst:4,rest:750,turn:3,fov:115,hear:38,coverSkill:.35,lootGreed:12,vehSkill:.3,strafeSkill:.4,moveErr:.5},{key:"hard",i18nKey:"bot_level_3",ar:"\u0645\u062A\u0648\u0633\u0637",react:420,err:.042,dmg:12,rpm:470,spd:3.2,hp:110,range:75,burst:5,rest:600,turn:3.8,fov:130,hear:48,coverSkill:.55,lootGreed:16,vehSkill:.5,strafeSkill:.55,moveErr:.42},{key:"pro",i18nKey:"bot_level_4",ar:"\u0635\u0639\u0628",react:300,err:.026,dmg:15,rpm:560,spd:3.6,hp:120,range:90,burst:6,rest:480,turn:4.6,fov:145,hear:58,coverSkill:.75,lootGreed:20,vehSkill:.7,strafeSkill:.7,moveErr:.35},{key:"legend",i18nKey:"bot_level_5",ar:"\u062E\u0628\u064A\u0631",react:190,err:.014,dmg:17,rpm:650,spd:4,hp:140,range:110,burst:8,rest:360,turn:5.4,fov:160,hear:70,coverSkill:.9,lootGreed:24,vehSkill:.85,strafeSkill:.85,moveErr:.28}],r1=cs.map(n=>n.ar),ti={aggressive:{ar:"\u0639\u062F\u0648\u0627\u0646\u064A",pref:7,burstMul:1.3,coverMul:.55,chaseMul:1.25},cautious:{ar:"\u062D\u0630\u0631",pref:15,burstMul:1,coverMul:1.45,chaseMul:.85},sniper:{ar:"\u0642\u0646\u0627\u0635",pref:32,burstMul:.4,coverMul:1.2,chaseMul:.6}},Mu=["aggressive","cautious","sniper"],Su=["\u0641\u0647\u062F","\u0635\u0642\u0631","\u0646\u0645\u0631","\u0630\u0626\u0628","\u0623\u0633\u062F","\u0633\u064A\u0641","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631","\u0631\u0645\u0632\u064A","\u062C\u0628\u0644","\u0634\u0627\u0647\u064A\u0646","\u0628\u0627\u0632","\u0636\u0631\u063A\u0627\u0645","\u0639\u0642\u0627\u0628","\u062D\u0627\u062A\u0645","\u0637\u0627\u0631\u0642","\u0632\u064A\u062F","\u064A\u0627\u0633\u0631","\u0645\u062D\u0645\u0648\u062F","\u0633\u0644\u064A\u0645","\u063A\u064A\u062B","\u0645\u0631\u0648\u0627\u0646","\u0628\u062F\u0631","\u0646\u0627\u0635\u0631"],Ds=Math.PI*2,o1=110,bu=20261206;function a1(n){bu=n>>>0||1}function cn(){return bu=bu*1103515245+12345&2147483647,bu/2147483647}function Vn(n,e){return n+cn()*(e-n)}function Pi(n,e,t){return n<e?e:n>t?t:n}function If(n,e){let t=(e-n)%Ds;return t>Math.PI&&(t-=Ds),t<-Math.PI&&(t+=Ds),t}function Ff(n,e,t){return n+Pi(If(n,e),-t,t)}function N_(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function Ns(){return N?N.t:0}function Pf(n,e,t){let i=N&&N.ctx&&typeof N.ctx.t=="function"?N.ctx.t:null,s=e;if(i)try{let r=i(n,t);r&&r!==n&&(s=r)}catch{}if(t)for(let r in t)s=s.split("{"+r+"}").join(String(t[r]));return s}var N=null,l1={enemyShare:.5,respawnSec:0,friendlyFire:!1,nameTags:!0,cover:!0,loot:!0,vehicles:!0,ownVehicles:!0,hear:!0,ffa:!1,maxBots:40,spawnRing:[16,34],buddyRing:[3,9],useMapSpawns:!1,think:o1};function c1(n){let e=Array.isArray(n.boxes)?n.boxes:n.world&&Array.isArray(n.world.boxes)?n.world.boxes:[],t={ctx:n,scene:n.scene||null,world:n.world||null,boxes:e,ballistics:n.ballistics||null,effects:n.effects||null,lootApi:n.loot||null,vehApi:n.vehicles||null,audio:n.audio||null,player:n.player||null,bots:[],byMesh:new Map,tagRoot:null,level:1,cfg:Object.assign({},l1),map:n.mapJson||n.map||n.world&&(n.world.mapJson||n.world.map)||null,spawns:n.spawns||null,bounds:0,boxLo:[],boxHi:[],vehList:[],vehMode:"none",vehReady:!1,kills:0,deaths:0,now:0,t:0,uid:0,enabled:!0,stats:{shots:0,hits:0},api:null};return t.bounds=U_(n,t),u1(t),t.map&&(t.spawns=t.spawns||t.map.spawns||null),n.scene&&(t.tagRoot=new an,t.tagRoot.name="botTags",n.scene.add(t.tagRoot)),t}function U_(n,e){let t=r=>typeof r=="number"&&r>0?r:null;if(t(n.bounds))return n.bounds;if(n.bounds&&Array.isArray(n.bounds.max))return Math.min(Math.abs(n.bounds.max[0]),Math.abs(n.bounds.max[1]));let i=e.world||{};if(t(i.bound))return i.bound;if(t(i.bounds))return i.bounds;if(i.bounds&&Array.isArray(i.bounds.max))return Math.min(Math.abs(i.bounds.max[0]),Math.abs(i.bounds.max[1]));if(e.map&&e.map.bounds&&Array.isArray(e.map.bounds.max))return Math.min(Math.abs(e.map.bounds.max[0]),Math.abs(e.map.bounds.max[1]));let s=60;for(let r of e.boxes)s=Math.max(s,Math.abs(r.x)+r.w/2+6,Math.abs(r.z)+r.d/2+6);return s}function u1(n){n.boxLo=[],n.boxHi=[];for(let e of n.boxes){let t=e.h===void 0?3:e.h;t>=.8&&n.boxLo.push(e),t>=1.35&&n.boxHi.push(e)}}function us(n,e,t){if(Math.abs(n)>N.bounds-1||Math.abs(e)>N.bounds-1)return!0;let i=N.boxes,s=t===void 0?.42:t;for(let r=0;r<i.length;r++){let o=i[r],a=n-o.x,l=e-o.z,c=Math.cos(o.r),u=Math.sin(o.r),d=a*c-l*u,h=a*u+l*c;if(Math.abs(d)<o.w/2+s&&Math.abs(h)<o.d/2+s)return!0}return!1}function Us(n,e,t,i,s){if(!N)return!0;let r=s===void 0||s>=1.3?N.boxHi:N.boxLo;for(let o=0;o<r.length;o++){let a=r[o],l=Math.cos(a.r),c=Math.sin(a.r),u=(n-a.x)*l-(e-a.z)*c,d=(n-a.x)*c+(e-a.z)*l,h=(t-a.x)*l-(i-a.z)*c,f=(t-a.x)*c+(i-a.z)*l,g=h-u,v=f-d,m=a.w/2,p=a.d/2,S=0,R=1,b=!0;if(Math.abs(g)<1e-9)(u<-m||u>m)&&(b=!1);else{let A=(-m-u)/g,E=(m-u)/g;if(A>E){let x=A;A=E,E=x}A>S&&(S=A),E<R&&(R=E),S>R&&(b=!1)}if(b)if(Math.abs(v)<1e-9)(d<-p||d>p)&&(b=!1);else{let A=(-p-d)/v,E=(p-d)/v;if(A>E){let x=A;A=E,E=x}A>S&&(S=A),E<R&&(R=E),S>R&&(b=!1)}if(b)return!1}return!0}var d1=new $r(.3,1.1,4,8),h1=new Ki(.19,10,8),f1=new bn(.07,.09,.62),p1=new Ki(.09,6,5);function m1(n){return N.cfg.ffa?n%2?11547686:9067040:n===1?11547686:3111487}function g1(n){return N.cfg.ffa?13684944:n===1?16738890:6738042}function _1(n,e){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=256,t.height=72;let i=t.getContext("2d"),s=new qi(t),r=new ta(new Yr({map:s,transparent:!0,depthWrite:!1}));r.scale.set(2.2,.62,1);let o={canvas:t,g:i,tex:s,sprite:r,pct:-1,name:n,team:e};return F_(o,1),N.tagRoot?N.tagRoot.add(r):N.scene&&N.scene.add(r),o}function F_(n,e){if(!n)return;let t=n.g;t.clearRect(0,0,256,72),t.direction="rtl",t.textAlign="center",t.textBaseline="alphabetic",t.font="bold 32px sans-serif",t.lineWidth=6,t.strokeStyle="rgba(0,0,0,.85)",t.strokeText(n.name,128,33),t.fillStyle="#fff",t.fillText(n.name,128,33),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(38,46,180,12),t.fillStyle="#"+g1(n.team).toString(16).padStart(6,"0"),t.fillRect(38,46,Math.max(0,Math.min(1,e))*180,12),n.pct=e,n.tex.needsUpdate=!0}function C_(n,e,t,i){let s=Pi(e===void 0?N.level:e,0,cs.length-1),r=cs[s],o=m1(n),a=new st(d1,new Gt({color:o}));a.castShadow=!0,a.receiveShadow=!0,a.userData.kind="flesh";let l=new st(h1,new Gt({color:2763306}));l.position.set(0,.62,0),l.castShadow=!0,a.add(l);let c=new st(f1,new Gt({color:2368543}));c.position.set(.24,.06,.44),c.rotation.x=-.08,a.add(c);let u=new st(p1,new Zn({color:16765562}));u.position.set(.24,.08,.8),u.visible=!1,a.add(u);let d={id:++N.uid,name:i||"\u0628\u0648\u062A",team:n,level:s,d:r,style:t,m:a,head:l,gun:c,flash:u,tag:N.cfg.nameTags?_1(i,n):null,hp:r.hp,max:r.hp,alive:!0,x:0,z:0,yaw:0,r:.42,state:"patrol",stateT:0,wp:null,wpT:0,target:null,targetKind:null,visNow:!1,visDist:0,lastSeen:-1e9,seenX:0,seenZ:0,reactUntil:0,nextShot:0,burstLeft:r.burst,restUntil:0,strafeDir:cn()<.5?1:-1,strafeUntil:0,crouch:!1,coverX:0,coverZ:0,coverUntil:0,peekUntil:0,snd:null,invX:0,invZ:0,suppressUntil:0,suppressX:0,suppressZ:0,loot:null,lootX:0,lootZ:0,lootCool:0,veh:null,vehT:0,vehCool:0,thinkAt:0,moving:!1,stuckAcc:0,stuckWin:0,stuckN:0,lastX:0,lastZ:0,kills:0,deaths:0,dmgDone:0,shots:0,hits:0,deadAt:0,flashUntil:0};return a.userData.bot=d,d.x=d.lastX=0,d.z=d.lastZ=0,N.scene&&N.scene.add(a),N.bots.push(d),N.byMesh.set(a,d),d}var Lf=.85;function Fn(n){let e=n.m;e.position.set(n.x,n.crouch?Lf*.72:Lf,n.z),e.rotation.y=n.yaw,e.scale.set(1,n.crouch?.72:1,1)}function x1(n){N.scene&&n.m&&N.scene.remove(n.m),n.tag&&n.tag.sprite&&(N.tagRoot?N.tagRoot.remove(n.tag.sprite):N.scene&&N.scene.remove(n.tag.sprite),n.tag.tex&&n.tag.tex.dispose&&n.tag.tex.dispose(),n.tag.sprite.material&&n.tag.sprite.material.dispose&&n.tag.sprite.material.dispose()),N.byMesh.delete(n.m)}function O_(n){let e=n;for(let t=0;e&&t<6;t++){if(e.userData&&e.userData.bot)return e.userData.bot;e=e.parent}return null}function wu(){let n=N.player;if(n&&typeof n.x=="number")return{x:n.x,z:n.z};if(N.spawns&&N.spawns.team_a&&N.spawns.team_a[0]){let e=N.spawns.team_a[0];return{x:e.position[0],z:e.position[2]}}return{x:0,z:0}}function Df(n,e){let t=N.spawns;if(!t)return null;let i=n===1?t.team_b||t.team_a:t.team_a||t.team_b;if(!i||!i.length)return null;let s=i[e%i.length];return!s||!s.position?null:{x:s.position[0],z:s.position[2]}}function Za(n,e,t,i,s,r){let o=r||26;for(let a=0;a<o;a++){let l=cn()*Ds,c=Vn(i,s),u=e+Math.sin(l)*c,d=t+Math.cos(l)*c;if(Math.abs(u)>N.bounds-2||Math.abs(d)>N.bounds-2||us(u,d,.8))continue;let h=!0;for(let f of N.bots)if(!(f===n||!f.alive)&&Math.hypot(f.x-u,f.z-d)<1.8){h=!1;break}if(h)return n.x=n.lastX=u,n.z=n.lastZ=d,Fn(n),!0}for(let a=0;a<40;a++){let l=Vn(-N.bounds*.85,N.bounds*.85),c=Vn(-N.bounds*.85,N.bounds*.85);if(!us(l,c,.8))return n.x=n.lastX=l,n.z=n.lastZ=c,Fn(n),!0}return n.x=n.lastX=e,n.z=n.lastZ=t,Fn(n),!1}function I_(n){if(typeof n=="string"){let e=n.trim(),t=cs.findIndex(s=>s.key===e||s.ar===e||s.i18nKey===e||s.key.toLowerCase()===e.toLowerCase());if(t>=0)return t;let i=parseInt(e,10);return isNaN(i)?1:Pi(i,0,cs.length-1)}return Pi(n|0,0,cs.length-1)}function Nf(){if(N){for(let n of N.bots.slice())x1(n);N.bots.length=0,N.byMesh.clear();for(let n of N.vehList)n.mesh&&N.scene&&N.scene.remove(n.mesh);N.vehList.length=0,N.vehReady=!1}}function y1(n,e,t){if(!N)return 0;let i=t||{};i.level!==void 0&&(N.level=I_(i.level)),e!=null&&(N.level=I_(e)),i.ffa!==void 0&&(N.cfg.ffa=!!i.ffa),i.nameTags!==void 0&&(N.cfg.nameTags=!!i.nameTags),i.respawnSec!==void 0&&(N.cfg.respawnSec=+i.respawnSec||0),i.enemyShare!==void 0&&(N.cfg.enemyShare=Pi(+i.enemyShare,0,1)),i.useMapSpawns!==void 0&&(N.cfg.useMapSpawns=!!i.useMapSpawns),Nf();let s=Pi(n|0,0,N.cfg.maxBots);if(!s)return 0;let r=Math.max(0,Math.round(s*N.cfg.enemyShare));N.cfg.enemyShare>0&&r===0&&s>0&&(r=1);let o=Math.max(0,s-r),a=new Set,l=()=>{let h=Su.filter(g=>!a.has(g)),f=h.length?h[Math.floor(cn()*h.length)]:Su[Math.floor(cn()*Su.length)];return a.add(f),f},c=wu(),u=N.cfg.spawnRing,d=N.cfg.buddyRing;for(let h=0;h<r;h++){let f=C_(1,N.level,Mu[Math.floor(cn()*Mu.length)],l()),g=N.cfg.useMapSpawns?Df(1,h):null;g?(f.x=f.lastX=g.x,f.z=f.lastZ=g.z,Fn(f),Za(f,g.x,g.z,0,6)):Za(f,c.x,c.z,u[0],u[1]),f.yaw=Math.atan2(c.x-f.x,c.z-f.z),Fn(f),f.thinkAt=Ns()+h%3*37}for(let h=0;h<o;h++){let f=N.cfg.ffa?10+h:0,g=C_(f,N.level,Mu[Math.floor(cn()*Mu.length)],l()),v=N.cfg.useMapSpawns?Df(0,h):null;v?(g.x=g.lastX=v.x,g.z=g.lastZ=v.z,Fn(g),Za(g,v.x,v.z,0,6)):Za(g,c.x,c.z,d[0],d[1]),g.yaw=Math.atan2(c.x-g.x,c.z-g.z),Fn(g),g.thinkAt=Ns()+h%3*37}return Uf(),N.bots.length}function v1(){let n=N.map,e=n&&(n.vehicle_spawns||n.vehicles);if(!Array.isArray(e))return[];let t=[];for(let i of e)!i||!i.position||t.push({id:i.id||"veh_"+t.length,type:i.type||"pickup",x:i.position[0],z:i.position[2],yaw:(i.rotation_y||0)*Math.PI/180});return t}function M1(n){let e=new an,t=n==="buggy"?6978130:10123850,i=new st(new bn(1.9,.72,3.6),new Gt({color:t}));i.position.y=.78,i.castShadow=!0,i.receiveShadow=!0,i.userData.kind="metal",e.add(i);let s=new st(new bn(1.6,.66,1.5),new Gt({color:6246192}));s.position.set(0,1.4,-.15),s.castShadow=!0,s.userData.kind="metal",e.add(s);let r=new tr(.42,.42,.32,10),o=new Gt({color:2039580});for(let a of[[-.96,1.2],[.96,1.2],[-.96,-1.2],[.96,-1.2]]){let l=new st(r,o);l.rotation.z=Math.PI/2,l.position.set(a[0],.42,a[1]),l.castShadow=!0,e.add(l)}return e}function Uf(){if(!N||N.vehReady)return;if(N.vehReady=!0,N.vehApi&&typeof N.vehApi.nearest=="function"){N.vehMode="api";return}if(!N.cfg.vehicles||!N.cfg.ownVehicles){N.vehMode="none";return}let n=v1();for(let e of n){let t=M1(e.type);t.position.set(e.x,0,e.z),t.rotation.y=e.yaw,N.scene&&N.scene.add(t),N.vehList.push({id:e.id,type:e.type,mesh:t,x:e.x,z:e.z,yaw:e.yaw,speed:0,driver:null,stuck:0})}N.vehMode=N.vehList.length?"own":"none"}function Ja(n){return n?typeof n.x=="number"?{x:n.x,z:n.z}:n.position?{x:n.position.x,z:n.position.z}:n.mesh&&n.mesh.position?{x:n.mesh.position.x,z:n.mesh.position.z}:null:null}function S1(n){if(N.vehMode==="none")return null;if(N.vehMode==="api")try{let i=N.vehApi.nearest(n.x,n.z,30);return!i||i.driver?null:i}catch{return null}let e=null,t=30;for(let i of N.vehList){if(i.driver)continue;let s=Math.hypot(i.x-n.x,i.z-n.z);s<t&&(t=s,e=i)}return e}function b1(n,e){return e?N.cfg.ffa?!0:e.team!==n.team:!1}function w1(n,e){let t=n.d.fov*Math.PI/360,i=Math.cos(t),s=Math.sin(n.yaw),r=Math.cos(n.yaw),o=null,a=null,l=(u,d,h,f)=>{let g=h-n.x,v=f-n.z,m=Math.hypot(g,v);if(m>n.d.range||m<.4||!(e-n.lastSeen<2500||e<n.suppressUntil||m<7)&&(g*s+v*r)/(m||1)<i||!Us(n.x,n.z,h,f,1.35))return;let S={obj:u,kind:d,x:h,z:f,dist:m};u===n.target&&(a=S),(!o||m<o.dist)&&(o=S)},c=N.player;c&&!c.dead&&n.team===1&&l(c,"player",c.x,c.z);for(let u of N.bots)u===n||!u.alive||!b1(n,u)||l(u,"bot",u.x,u.z);return a&&o&&a.dist<=o.dist*1.3?a:o}function Tu(n,e,t,i){if(!N||!N.cfg.hear)return;let s=N_(),r=t===void 0?1:t;for(let o of N.bots){if(!o.alive||o===i)continue;let a=Math.hypot(n-o.x,e-o.z),l=o.d.hear*r;a>l||a>l*.5&&!Us(o.x,o.z,n,e,1.2)||(o.snd={x:n,z:e,t:s},(o.state==="patrol"||o.state==="loot")&&(o.state="investigate",o.stateT=s,o.invX=n,o.invZ=e))}}function T1(n,e,t){if(!N)return;let i=Ns();for(let s of N.bots)!s.alive||Math.hypot(n-s.x,e-s.z)>(t||14)||(s.snd={x:n,z:e,t:i},s.state==="patrol"&&(s.state="investigate",s.stateT=i,s.invX=n,s.invZ=e))}function $a(n){let e=n.x,t=n.z;for(let i=0;i<14;i++){let s=cn()*Ds,r=Vn(18,45),o=e+Math.sin(s)*r,a=t+Math.cos(s)*r;if(!(Math.abs(o)>N.bounds-3||Math.abs(a)>N.bounds-3)&&!us(o,a,.9)&&Us(e,t,o,a,1.4))return{x:o,z:a,far:Math.hypot(o-e,a-t)>40}}return{x:e+Vn(-12,12),z:t+Vn(-12,12),far:!1}}function E1(n){return(ti[n.style]||ti.cautious).pref+n.level*1.6}function A1(n){if(!N.cfg.loot)return null;let e=N.lootApi,t=null;if(e&&typeof e.nearest=="function")try{t=e.nearest({x:n.x,z:n.z,team:n.team,radius:n.d.lootGreed})}catch{t=null}else if(e&&Array.isArray(e.items)){let r=n.d.lootGreed;for(let o of e.items){let a=P_(o);if(!a)continue;let l=Math.hypot(a.x-n.x,a.z-n.z);l<r&&(r=l,t=o)}}if(!t)return null;let i=P_(t);if(!i)return null;let s=Math.hypot(i.x-n.x,i.z-n.z);return s>n.d.lootGreed?null:{item:t,x:i.x,z:i.z,dist:s}}function P_(n){return n?typeof n.x=="number"&&typeof n.z=="number"?{x:n.x,z:n.z}:n.m&&n.m.position?{x:n.m.position.x,z:n.m.position.z}:n.position&&typeof n.position.x=="number"?{x:n.position.x,z:n.position.z}:Array.isArray(n.position)?{x:n.position[0],z:n.position[2]}:null:null}function R1(n,e,t){let i=null,s=-1e9;for(let r=0;r<16;r++){let o=cn()*Ds,a=Vn(3.5,11),l=n.x+Math.sin(o)*a,c=n.z+Math.cos(o)*a;if(Math.abs(l)>N.bounds-3||Math.abs(c)>N.bounds-3||us(l,c,.75))continue;let u=Math.hypot(l-e,c-t);if(u<5||u>n.d.range)continue;let d=Us(e,t,l,c,.8),h=Us(l,c,e,t,1.35),f=(d?0:60)+(h?5:0)-a*1.1-Math.abs(u-16)*.4;f>s&&(s=f,i={x:l,z:c})}return i}function pi(n,e,t){n.state!==e&&(n.state=e,n.stateT=t)}function C1(n,e){let t=w1(n,e);if(n.visNow=!!t,t){let r=n.targetKind!==t.kind||t.kind==="bot"&&n.target!==t.obj;n.target=t.obj,n.targetKind=t.kind,n.visDist=t.dist,n.seenX=t.x,n.seenZ=t.z,n.lastSeen=e,r&&(n.reactUntil=e+n.d.react,n.burstLeft=n.d.burst,n.restUntil=0,n.nextShot=Math.max(n.nextShot,e+n.d.react))}else if(n.target){let r=n.target;(n.targetKind==="player"&&(!N.player||N.player.dead)||n.targetKind==="bot"&&!r.alive)&&(n.target=null,n.targetKind=null)}let i=n.hp/n.max,s=ti[n.style]||ti.cautious;if(n.veh){pi(n,"vehicle",e);let r=!n.visNow||n.visDist>18,o=n.wp,a=o?Math.hypot(o.x-n.x,o.z-n.z)<12:!0;(!r||a||e-n.vehT>16e3||(n.vehStuck||0)>6)&&(Of(n),pi(n,n.visNow?"engage":"patrol",e));return}if(n.visNow){if(N.cfg.cover&&!n.crouch&&(i<.55||e<n.suppressUntil)&&cn()<n.d.coverSkill*s.coverMul){let o=R1(n,n.seenX,n.seenZ);if(o){n.coverX=o.x,n.coverZ=o.z,n.coverUntil=e+Vn(1400,2800)*(1.2-n.d.coverSkill*.4),pi(n,"cover",e);return}}pi(n,"engage",e);return}if(!(n.state==="cover"&&e<n.coverUntil)){if(n.state==="cover"&&e>=n.coverUntil){if(n.crouch=!1,Fn(n),n.target&&e-n.lastSeen<4e3){pi(n,"engage",e);return}pi(n,"patrol",e)}if(n.target&&e-n.lastSeen<7e3){pi(n,"investigate",e),n.invX=n.seenX,n.invZ=n.seenZ;return}if(n.snd&&e-n.snd.t<6e3){pi(n,"investigate",e),n.invX=n.snd.x,n.invZ=n.snd.z;return}if(N.cfg.vehicles&&e>n.vehCool&&cn()<n.d.vehSkill*.5){let r=n.wp;if(!r||Math.hypot(r.x-n.x,r.z-n.z)>34){let a=S1(n);if(a){let l=Ja(a);if(l&&Math.hypot(l.x-n.x,l.z-n.z)<30){n.veh=a,n.wp||(n.wp=$a(n)),pi(n,"vehicle",e),n.vehT=e,n.vehStuck=0;return}}}}if(e-n.lastSeen>4e3&&e>n.lootCool){let r=A1(n);if(r){n.loot=r.item,n.lootX=r.x,n.lootZ=r.z,pi(n,"loot",e);return}}n.state!=="patrol"&&pi(n,"patrol",e),(!n.wp||Math.hypot(n.wp.x-n.x,n.wp.z-n.z)<2.2||e>n.wpT)&&(n.wp=$a(n),n.wpT=e+Vn(6e3,12e3))}}function ls(n,e,t,i,s){let r=e-n.x,o=t-n.z,a=Math.hypot(r,o);if(a<.06)return n.moving=!1,0;let l=r/a,c=o/a;for(let p of N.bots){if(p===n||!p.alive)continue;let S=n.x-p.x,R=n.z-p.z,b=Math.hypot(S,R);if(b>.001&&b<1.6){let A=(1.6-b)/1.6;l+=S/b*A*.9,c+=R/b*A*.9}}let u=Math.hypot(l,c)||1;l/=u,c/=u;let d=n.d.spd*(s===void 0?1:s)*i,h=n.x,f=n.z,g=!us(n.x+l*d,n.z,n.r),v=!us(n.x,n.z+c*d,n.r);g&&v?(n.x+=l*d,n.z+=c*d):g?n.x+=l*d:v?n.z+=c*d:n.stuckAcc+=i*3,n.x=Pi(n.x,-N.bounds+1,N.bounds-1),n.z=Pi(n.z,-N.bounds+1,N.bounds-1);let m=Math.hypot(n.x-h,n.z-f);return n.moving=m>1e-4,n.state!=="engage"&&n.state!=="cover"&&n.moving&&(n.yaw=Ff(n.yaw,Math.atan2(l,c),n.d.turn*i*.8)),Fn(n),m}function z_(n,e,t,i){let s=Math.atan2(e-n.x,t-n.z);n.yaw=Ff(n.yaw,s,n.d.turn*i),n.m.rotation.y=n.yaw}function I1(n,e){let t=Math.hypot(n.x-n.lastX,n.z-n.lastZ);if(n.lastX=n.x,n.lastZ=n.z,n.stuckWin+=e,n.stuckAcc+=t,n.stuckWin>=.9){let i=n.d.spd*n.stuckWin*.22;n.stuckAcc<i?(n.stuckN++,n.wp=null,n.wpT=0,n.yaw+=(cn()<.5?1:-1)*1.1,n.strafeDir*=-1):n.stuckN=0,n.stuckAcc=0,n.stuckWin=0}}function P1(n){n.flashUntil=Ns()+55,n.flash&&(n.flash.visible=!0);let e=new z(n.x+Math.sin(n.yaw)*.6,n.crouch?1.05:1.35,n.z+Math.cos(n.yaw)*.6),t=new z(Math.sin(n.yaw),0,Math.cos(n.yaw));if(N.effects&&typeof N.effects.muzzle=="function")try{N.effects.muzzle(e,t)}catch{}}function k_(n,e){return e==="player"?N.player?N.player.x:0:n.x}function B_(n,e){return e==="player"?N.player?N.player.z:0:n.z}function L1(){let n=Math.max(1e-6,cn()),e=cn();return Math.sqrt(-2*Math.log(n))*Math.cos(Ds*e)}function H_(n,e,t,i,s){if(s<n.reactUntil||s<n.nextShot)return;if(n.burstLeft<=0){if(s<n.restUntil)return;n.burstLeft=Math.max(1,Math.round(n.d.burst*(ti[n.style]||ti.cautious).burstMul))}n.nextShot=s+6e4/n.d.rpm,n.burstLeft--,n.burstLeft<=0&&(n.restUntil=s+n.d.rest),n.shots++,N.stats.shots++,P1(n),Tu(n.x,n.z,.55,n);let r=ti[n.style]||ti.cautious,o=n.d.err*(1+i/120);n.moving&&(o*=1+n.d.moveErr),n.crouch&&(o*=.85),r===ti.sniper&&(o*=.6),n.targetKind==="bot"&&n.target&&n.target.moving&&(o*=1.2);let a=n.targetKind==="player",l=n.target,c=n.crouch?1.05:1.55,u=a?1.4:l&&l.crouch?.9:1.45,d=new z(n.x,c,n.z),h=new z(e-n.x,u-c,t-n.z),f=h.length()||1;h.normalize();let g=Math.abs(h.y)<.9?new z(0,1,0):new z(1,0,0),v=new z().crossVectors(h,g).normalize(),m=new z().crossVectors(h,v).normalize(),p=L1()*o,S=cn()*Ds,R=h.clone().addScaledVector(v,Math.tan(p)*Math.cos(S)).addScaledVector(m,Math.tan(p)*Math.sin(S)).normalize();if(N.effects&&typeof N.effects.tracer=="function")try{N.effects.tracer(d,d.clone().addScaledVector(R,f*1.15))}catch{}if(N.ballistics&&typeof N.ballistics.castShot=="function"&&!a){let A=null;try{A=N.ballistics.castShot(d,R,{maxDist:i*2+12,ignore:[n.m]})}catch{A=null}if(Array.isArray(A)&&A.length){let E=A[0],x=O_(E.obj);if(x&&x===l){D_(n,l,"bot",i);return}if(E.kind==="world"||x){L_(E.point);return}}}let b=Math.atan(.45/Math.max(1,f));Math.abs(p)<=b?D_(n,l,n.targetKind,i):L_(null)}function L_(n){if(n&&N.effects&&typeof N.effects.impact=="function")try{N.effects.impact(n,new z(0,1,0),"concrete")}catch{}}function D_(n,e,t,i){n.hits++,N.stats.hits++;let s=i>40?.85:1,r=Math.round(n.d.dmg*s);n.dmgDone+=r,t==="player"?D1(r,n):G_(e,r,n)}function D1(n,e){let t=N.player;if(!(!t||t.dead)){if(typeof N.ctx.onPlayerHit=="function")try{N.ctx.onPlayerHit(n,e);return}catch{}if(t.hp=(t.hp||0)-n,t.hp<=0){t.hp=0,t.dead=1,t.respawnAt=N_()+3e3;let i=Pf("bot_player_down","\u0642\u062A\u0644\u062A \u2014 \u0625\u0639\u0627\u062F\u0629 \u0628\u0639\u062F \u0663 \u062B\u0648\u0627\u0646\u064A");if(typeof N.ctx.toast=="function")try{N.ctx.toast(i)}catch{}}}}function N1(n,e,t){!N||!n||!n.alive||G_(n,e,t)}function G_(n,e,t){if(!n||!n.alive)return;n.hp-=e;let i=Ns();n.suppressUntil=i+1800,t&&t!==n&&(n.suppressX=t.x||0,n.suppressZ=t.z||0,t.x!==void 0&&(n.snd={x:t.x,z:t.z,t:i}),!n.visNow&&n.state!=="vehicle"&&!n.veh&&(n.invX=n.suppressX,n.invZ=n.suppressZ,n.state="investigate",n.stateT=i)),n.hp<=0&&V_(n,t)}function V_(n,e){if(!n.alive)return;n.alive=!1,n.hp=0,n.deadAt=Ns(),n.deaths++,n.m.visible=!1,n.crouch=!1,n.tag&&n.tag.sprite&&(n.tag.sprite.visible=!1),n.veh&&Of(n),n.state="dead",N.deaths++,e&&e!=="player"&&e!==n&&e.kills++,(e==="player"||e)&&N.kills++;let t=e==="player"?Pf("bot_you","\u0627\u0646\u062A"):e&&e.name||"\u061F",i=Pf("bot_kill_feed","{a} \u0635\u0641\u0651\u0649 {b}",{a:t,b:n.name});if(typeof N.ctx.toast=="function")try{N.ctx.toast(i)}catch{}if(typeof N.ctx.onKill=="function")try{N.ctx.onKill(e==="player"?"player":e,n)}catch{}}function U1(n,e){if(!N.cfg.respawnSec||e-n.deadAt<N.cfg.respawnSec*1e3)return;n.alive=!0,n.hp=n.max,n.target=null,n.targetKind=null,n.visNow=!1,n.lastSeen=-1e9,n.snd=null,n.crouch=!1,n.state="patrol",n.stateT=e,n.wp=null,n.wpT=0,n.m.visible=!0,n.tag&&n.tag.sprite&&(n.tag.sprite.visible=!0);let t=Df(n.team===1?1:0,n.id)||wu();Za(n,t.x,t.z,4,14),n.yaw=Math.atan2(wu().x-n.x,wu().z-n.z),Fn(n)}function F1(n,e){if(!e)return!1;if(N.vehMode==="api")try{N.vehApi.enter&&N.vehApi.enter(e,n.id),e.driver=n}catch{return!1}else{if(e.driver)return!1;e.driver=n,e.speed=0}return n.veh=e,n.vehT=Ns(),n.vehStuck=0,!0}function Of(n){let e=n.veh;if(!e)return;let t=Ja(e)||{x:n.x,z:n.z};if(N.vehMode==="api"){try{N.vehApi.exit&&N.vehApi.exit(e)}catch{}e.driver=null}else{e.driver=null,e.speed=0;let i=Math.cos(n.yaw)*1.9,s=-Math.sin(n.yaw)*1.9;us(t.x+i,t.z+s,.5)?us(t.x-i,t.z-s,.5)?(n.x=t.x,n.z=t.z):(n.x=t.x-i,n.z=t.z-s):(n.x=t.x+i,n.z=t.z+s)}n.veh=null,n.vehDriving=!1,n.vehCool=Ns()+12e3,Fn(n)}function O1(n,e,t){let i=n.veh;if(!i)return;let s=n.wp||{x:n.x+Math.sin(n.yaw)*30,z:n.z+Math.cos(n.yaw)*30},r=s.x,o=s.z;if(N.vehMode==="api"){let f=null;try{f=N.vehApi.pos?N.vehApi.pos(i):Ja(i)}catch{f=Ja(i)}f&&(n.x=f.x,n.z=f.z,typeof f.yaw=="number"&&(n.yaw=f.yaw));let g=Pi(If(n.yaw,Math.atan2(r-n.x,o-n.z)),-1,1);try{N.vehApi.drive&&N.vehApi.drive(i,{throttle:1,steer:g,dt:e})}catch{Of(n)}Fn(n);return}let a=Math.atan2(r-i.x,o-i.z),l=1.9;i.yaw=Ff(i.yaw,a,l*e);let u=Math.abs(If(i.yaw,a))>.9?4:13;i.speed+=(u-i.speed)*Math.min(1,e*2.2);let d=i.x+Math.sin(i.yaw)*i.speed*e,h=i.z+Math.cos(i.yaw)*i.speed*e;us(d,h,1.5)||Math.abs(d)>N.bounds-2||Math.abs(h)>N.bounds-2?(i.speed=0,n.vehStuck=(n.vehStuck||0)+e):(i.x=d,i.z=h,n.vehStuck=Math.max(0,(n.vehStuck||0)-e*.5)),i.mesh&&(i.mesh.position.set(i.x,0,i.z),i.mesh.rotation.y=i.yaw),n.x=i.x,n.z=i.z,n.yaw=i.yaw,n.m.position.set(i.x,Lf+.25,i.z),n.m.rotation.y=i.yaw}function z1(n,e,t){if(n.wp||(n.wp=$a(n),n.wpT=t+Vn(6e3,12e3)),Math.hypot(n.wp.x-n.x,n.wp.z-n.z)<2.2){n.yaw+=(cn()<.5?1:-1)*.9*e*3,n.m.rotation.y=n.yaw,n.moving=!1,t>n.wpT-4e3&&(n.wp=$a(n),n.wpT=t+Vn(6e3,12e3));return}ls(n,n.wp.x,n.wp.z,e,.8)}function k1(n,e,t){let i=n.invX,s=n.invZ;if(Math.hypot(i-n.x,s-n.z)<2.5){n.yaw+=(cn()<.5?1:-1)*1.6*e,n.m.rotation.y=n.yaw,n.moving=!1,t-n.stateT>2200&&(n.snd=null,n.state="patrol",n.stateT=t,n.wp=null);return}ls(n,i,s,e,1.05)}function B1(n,e,t){let i=n.target;if(!i){n.state="patrol",n.stateT=t;return}let s=k_(i,n.targetKind),r=B_(i,n.targetKind),o=Math.hypot(s-n.x,r-n.z);z_(n,s,r,e);let a=ti[n.style]||ti.cautious,l=E1(n);if(n.visNow)if(o>l+4)ls(n,s,r,e,a.chaseMul);else if(o<l-5)ls(n,n.x-(s-n.x),n.z-(r-n.z),e,.85);else{t>n.strafeUntil&&(n.strafeDir*=-1,n.strafeUntil=t+Vn(450,1300)*(1.25-n.d.strafeSkill*.5));let c=Math.cos(n.yaw)*n.strafeDir,u=-Math.sin(n.yaw)*n.strafeDir;ls(n,n.x+c*6,n.z+u*6,e,.55+n.d.strafeSkill*.55)}else t-n.lastSeen<5e3&&ls(n,n.seenX,n.seenZ,e,.9);n.visNow&&o<=n.d.range&&Us(n.x,n.z,s,r,1.3)&&H_(n,s,r,o,t)}function H1(n,e,t){let i=n.target,s=i?k_(i,n.targetKind):n.seenX,r=i?B_(i,n.targetKind):n.seenZ;if(Math.hypot(n.coverX-n.x,n.coverZ-n.z)>.9){n.crouch=!1,ls(n,n.coverX,n.coverZ,e,1.15);return}if(n.crouch||(n.crouch=!0,Fn(n)),z_(n,s,r,e),t>n.coverUntil)if(n.crouch=!1,Fn(n),i&&t-n.lastSeen<3e3){let a=Math.hypot(s-n.x,r-n.z);a<=n.d.range&&Us(n.x,n.z,s,r,1.3)&&H_(n,s,r,a,t),n.state="engage",n.stateT=t}else n.state="patrol",n.stateT=t}function G1(n,e,t){if(Math.hypot(n.lootX-n.x,n.lootZ-n.z)>1.6){ls(n,n.lootX,n.lootZ,e,1);return}let s=N.lootApi,r=n.loot&&(n.loot.id!==void 0?n.loot.id:n.loot);if(s&&typeof s.take=="function"&&r!==void 0&&r!==null)try{s.take(r)}catch{}if(typeof N.ctx.onBotLoot=="function")try{N.ctx.onBotLoot(n,n.loot)}catch{}n.loot=null,n.lootCool=t+Vn(7e3,14e3),n.state="patrol",n.stateT=t,n.wp=null}function V1(n,e,t){if(!n.veh){n.state="patrol",n.stateT=t;return}n.wp||(n.wp=$a(n));let i=Ja(n.veh)||{x:n.x,z:n.z};if(Math.hypot(i.x-n.x,i.z-n.z)<3.2&&!n.vehDriving){if(!F1(n,n.veh)){n.veh=null,n.vehCool=t+8e3,n.state="patrol";return}n.vehDriving=!0;return}if(!n.vehDriving){ls(n,i.x,i.z,e,1.15);return}O1(n,e,t)}function W1(){if(N)for(let n of N.bots){let e=n.tag;if(!e||!e.sprite||(e.sprite.visible=n.alive&&N.cfg.nameTags,!e.sprite.visible))continue;e.sprite.position.set(n.x,n.crouch?1.9:2.45,n.z);let t=Math.max(0,Math.min(1,n.hp/n.max));Math.abs(t-e.pct)>.04&&F_(e,t)}}function X1(n,e){if(!N||!N.enabled)return;e&&(N.player=e);let t=Math.min(.05,Math.max(0,n||0));N.t+=t*1e3;let i=N.t;N.now=i;for(let s of N.bots){if(!s.alive){U1(s,i);continue}if(s.hp<=0){V_(s,"player");continue}switch(i>=s.thinkAt&&(s.thinkAt=i+N.cfg.think+s.id%3*17,C1(s,i)),s.state){case"engage":B1(s,t,i);break;case"cover":H1(s,t,i);break;case"investigate":k1(s,t,i);break;case"loot":G1(s,t,i);break;case"vehicle":V1(s,t,i);break;default:z1(s,t,i);break}s.flash&&s.flash.visible&&i>s.flashUntil&&(s.flash.visible=!1),I1(s,t)}W1()}function W_(n){N&&(Nf(),N.tagRoot&&N.scene&&N.scene.remove(N.tagRoot));let e=n||{};a1(e.seed!==void 0?e.seed:(Date.now()^Math.random()*2147483647)>>>0),N=c1(e);let t={spawn:y1,update:(i,s)=>X1(i,s),list:()=>N.bots,clear:Nf,stats:q1,setLevel:i=>(N.level=Pi(i|0,0,cs.length-1),N.level),getLevel:()=>N.level,diff:()=>cs,setConfig:i=>(Object.assign(N.cfg,i||{}),N.cfg),config:()=>N.cfg,setPlayer:i=>{N.player=i||null},setEnabled:i=>(N.enabled=!!i,N.enabled),hearShot:(i,s,r,o)=>Tu(i,s,r,o),hearNoise:(i,s,r)=>T1(i,s,r),damageBot:(i,s,r)=>N1(i,s,r),vehicles:()=>N.vehList,vehicleMode:()=>N.vehMode,loadMap:i=>{N.map=i||null,i&&i.spawns&&(N.spawns=i.spawns),N.bounds=U_(N.ctx,N);for(let s of N.vehList)s.mesh&&N.scene&&N.scene.remove(s.mesh);return N.vehList.length=0,N.vehReady=!1,Uf(),N.vehList.length},losClear:(i,s,r,o,a)=>Us(i,s,r,o,a),botOf:O_,names:Su,DIFF:cs,LEVELS:r1,STYLES:ti,state:()=>N};return N.api=t,Uf(),t}function X_(){return N?N.bots:[]}function q1(){if(!N)return{total:0,alive:0,kills:0,deaths:0,byState:{},byTeam:{},vehicles:0,vehMode:"none",level:0,shots:0,hits:0};let n={},e={},t=0;for(let i of N.bots)i.alive&&t++,n[i.state]=(n[i.state]||0)+1,e[i.team]=(e[i.team]||0)+1;return{total:N.bots.length,alive:t,kills:N.kills,deaths:N.deaths,byState:n,byTeam:e,vehicles:N.vehList.length,vehMode:N.vehMode,level:N.level,shots:N.stats.shots,hits:N.stats.hits,accuracy:N.stats.shots?+(N.stats.hits/N.stats.shots).toFixed(2):0}}var ae={x:0,z:0,y:1.7,yaw:0,pitch:0,ads:0,fire:0,firing:0,hp:100,dead:0,respawnAt:0},Io={};function Y_(n){Io=n||{}}var K_=()=>Io.hud&&Io.hud(),K1=(n,e)=>Io.toast&&Io.toast(n,e);function q_(n,e,t,i){if(Math.abs(t)>e-1||Math.abs(i)>e-1)return!0;for(let s of n){let r=t-s.x,o=i-s.z,a=Math.cos(s.r),l=Math.sin(s.r),c=r*a-o*l,u=r*l+o*a;if(Math.abs(c)<s.w/2+.35&&Math.abs(u)<s.d/2+.35)return!0}return!1}function Z_(n,e){e=e||{};let t=e.keys||{},i=e.boxes||[],s=e.BND||125;if(ae.dead)return 0;let r=ae.x,o=ae.z,a=4.5*(ae.ads?.6:1),l=(t.KeyW?1:0)-(t.KeyS?1:0),c=(t.KeyD?1:0)-(t.KeyA?1:0);if(l||c){let u=ae.x+(Math.sin(ae.yaw)*-l+Math.cos(ae.yaw)*c)*a*n,d=ae.z+(Math.cos(ae.yaw)*-l-Math.sin(ae.yaw)*c)*a*n;q_(i,s,u,ae.z)||(ae.x=u),q_(i,s,ae.x,d)||(ae.z=d)}return Math.hypot(ae.x-r,ae.z-o)}function J_(n,e){return!ae.dead||n<=ae.respawnAt?!1:(ae.dead=0,ae.hp=100,e&&(ae.x=e[0],ae.z=e[1]),K_(),Ct(ui.MATCH_START,{respawn:!0}),!0)}function Eu(n){ae.dead||(ae.hp-=n,Ct(ui.PLAYER_HIT,{damage:n,hp:ae.hp}),ae.hp<=0&&(ae.hp=0,ae.dead=1,ae.respawnAt=performance.now()+3e3,K1(Io.deathMsg||"",3e3),Ct(ui.PLAYER_DEATH,{})),K_())}Tn("player",{init(){},update(){}});var fe={id:null,def:null,mag:0,slots:[null,null],mags:[0,0],slot:0,reloading:0,reloadEnd:0,reloadDur:0,next:0,reserve:{},model:null,prim:null,token:0},Li={};function $_(n){Li=n||{}}var j_=()=>Li.hud&&Li.hud(),Au=(n,e)=>Li.toast&&Li.toast(n,e),Ru=()=>Li.sfx||{};function ds(n,e){n&&(fe.reserve[n]=(fe.reserve[n]||0)+e)}function Cu(n){let e=fe.slots.indexOf(null);if(e<0){e=fe.slot;let t=fe.slots[e];t&&Li.dropWeapon&&Li.dropWeapon(t)}return fe.slots[e]=n,fe.mags[e]=(Nn[n]||{mag:30}).mag,Iu(e,!0)}async function Iu(n){if(!fe.slots[n])return;n!==fe.slot&&(fe.mags[fe.slot]=fe.mag,fe.reloading=0),fe.slot=n;let e=fe.slots[n];Li.setModel&&await Li.setModel(e),fe.slots[fe.slot]===e&&(fe.mag=fe.mags[n],j_(),Ru().swap&&Ru().swap(e),Au((Nn[e]||{ar:e}).ar),Ct(ui.WEAPON_SWITCH,{id:e,slot:n}))}function Pu(){let n=1-fe.slot;if(fe.slots[n])return Iu(n);Au(Ai("slot_empty"))}function ja(){if(!fe.def||fe.reloading)return;let n=fe.def.ammo;if(n&&!(fe.mag>=fe.def.mag)){if((fe.reserve[n]||0)<=0){Au(Ai("hud_no_ammo"));return}Ru().reload&&Ru().reload(fe.id,!1,fe.def.soundReload||null),fe.reloading=1,fe.reloadDur=fe.def.reload,fe.reloadEnd=performance.now()+fe.reloadDur*1e3,Au(Ai("hud_reload")),Ct(ui.RELOAD_START,{id:fe.id,dur:fe.reloadDur})}}function Z1(){let n=fe.def.ammo,e=fe.def.mag-fe.mag,t=fe.reserve[n]||0,i=Math.min(e,t);fe.mag+=i,fe.reserve[n]=t-i,fe.reloading=0,j_(),Ct(ui.RELOAD_END,{id:fe.id,mag:fe.mag})}function J1(n){fe.reloading&&n>=fe.reloadEnd&&Z1()}Tn("weapons",{init(){},update(n,e){J1(e)}});var Du=n=>String(n).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),Lu=document.getElementById("c"),Ni=new jc({canvas:Lu,antialias:!1});Ni.setSize(innerWidth,innerHeight);Ni.shadowMap.enabled=!0;Ni.shadowMap.type=to;var wt=new jo;wt.background=new Ee(12375790);wt.fog=new $o(14083054,120,420);var $1=new Ki(500,24,16),j1=new Pn({side:Zt,depthWrite:!1,uniforms:{top:{value:new Ee(6265558)},mid:{value:new Ee(12375790)},bot:{value:new Ee(15260864)}},vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying float h;void main(){float t=clamp(h,-1.0,1.0);vec3 c=t>0.0?mix(mid,top,pow(t,0.7)):mix(mid,bot,pow(-t,0.6));gl_FragColor=vec4(c,1.0);}"}),Fu=new st($1,j1);Fu.frustumCulled=!1;wt.add(Fu);var En=new Xt(70,innerWidth/innerHeight,.05,600);wt.add(En);wt.add(new pa(13624319,11569754,1.05));var gn=new Ts(16773846,2.2);gn.position.set(38,70,26);wt.add(gn);gn.castShadow=!0;gn.shadow.mapSize.set(1024,1024);gn.shadow.camera.left=-60;gn.shadow.camera.right=60;gn.shadow.camera.top=60;gn.shadow.camera.bottom=-60;gn.shadow.camera.near=1;gn.shadow.camera.far=260;gn.shadow.bias=-9e-4;wt.add(gn.target);var r0=new Ts(10336472,.45);r0.position.set(-40,30,-30);wt.add(r0);function Qa(n,e,t,i=128){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,i,i);for(let o=0;o<i*i*.35;o++){let a=(Math.random()-.5)*e;r.fillStyle="rgba("+(a>0?255:0)+","+(a>0?255:0)+","+(a>0?255:0)+","+Math.abs(a)/255*t+")",r.fillRect(Math.random()*i,Math.random()*i,1+Math.random()*2,1+Math.random()*2)}return s}function Q1(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#8d7154",e.fillRect(0,0,128,128);let t=16,i=32;for(let s=0;s<8;s++)for(let r=-1;r<5;r++){let o=s%2*i/2,a=Math.random()*18-9;e.fillStyle="rgb("+(181+a)+","+(147+a)+","+(106+a)+")",e.fillRect(r*i+o+1,s*t+1,i-2,t-2)}return n}function eT(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#7a5632",e.fillRect(0,0,128,128);for(let t=0;t<4;t++){let i=Math.random()*20-10;e.fillStyle="rgb("+(154+i)+","+(111+i)+","+(67+i)+")",e.fillRect(t*32+1,0,30,128),e.strokeStyle="rgba(60,40,20,.5)",e.lineWidth=1;for(let s=0;s<5;s++)e.beginPath(),e.moveTo(t*32+4+Math.random()*24,0),e.lineTo(t*32+4+Math.random()*24,128),e.stroke()}return n}function tT(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#8f9498",e.fillRect(0,0,128,128);for(let t=0;t<220;t++){let i=Math.random()*128;e.strokeStyle="rgba(255,255,255,"+Math.random()*.12+")",e.beginPath(),e.moveTo(0,i),e.lineTo(128,i),e.stroke(),e.strokeStyle="rgba(0,0,0,"+Math.random()*.1+")",e.beginPath(),e.moveTo(0,i+1),e.lineTo(128,i+1),e.stroke()}return n}function nT(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#a89a86",e.fillRect(0,0,128,128);for(let t=0;t<90;t++){let i=4+Math.random()*16,s=Math.random()*40-20;e.fillStyle="rgba("+(168+s)+","+(154+s)+","+(134+s)+",.55)",e.beginPath(),e.arc(Math.random()*128,Math.random()*128,i,0,6.3),e.fill()}return n}function iT(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#8f887c",e.fillRect(0,0,128,128);for(let t=0;t<2;t++)for(let i=0;i<2;i++){let s=Math.random()*14-7;e.fillStyle="rgb("+(185+s)+","+(176+s)+","+(160+s)+")",e.fillRect(t*64+2,i*64+2,60,60)}return n}var zf={};function o0(n,e){let t=n+"|"+Math.round(e);if(zf[t])return zf[t];let i;n==="mud_brick"?i=Q1():n==="paving"?i=iT():n==="stone"?i=Qa("#c2ad86",70,.5):n==="sand"?i=Qa("#d8bd86",50,.35):n==="concrete"?i=Qa("#c3c0b8",40,.3):n==="dirt_road"?i=Qa("#bda072",60,.4):n==="wood"?i=eT():n==="metal"?i=tT():n==="rock"?i=nT():i=Qa("#b8a27a",60,.4);let s=new qi(i);return s.wrapS=s.wrapT=Kn,s.repeat.set(e,e),s.anisotropy=2,zf[t]=s,s}var Wf={sand:14204294,paving:12169376,stone:13218954,mud_brick:11899754,concrete:12565684,dirt_road:12626040,metal:9409688,wood:10121027,rock:11049606,default:12100218},kf=n=>Wf[n]||Wf.default,Yf=125,Bs=[],Di=[],Xf="sand";function Bf(n,e,t=!0,i){let[s,r,o]=n.size,a=i||"default",l=new st(new bn(s,r,o),new Gt({color:e,map:o0(a,Math.max(2,Math.max(s,o)/1.4))}));l.position.set(n.position[0],n.position[1]+r/2,n.position[2]),l.rotation.y=(n.rotation_y||0)*Math.PI/180,l.castShadow=!0,l.receiveShadow=!0,l.userData.kind=a,Di.push(l),wt.add(l),t&&Bs.push({x:n.position[0],z:n.position[2],w:s,d:o,r:(n.rotation_y||0)*Math.PI/180,h:r,k:a})}function sT(n){let e=new st(new tr(.2,.3,n.height_m,6),new Gt({color:8018490}));e.position.set(n.position[0],n.height_m/2,n.position[2]),e.userData.kind="wood",Di.push(e),wt.add(e);let t=new st(new Ki(n.canopy_m*.6,8,6),new Gt({color:5208634}));t.position.set(n.position[0],n.height_m,n.position[2]),t.scale.y=.45,t.userData.kind="wood",Di.push(t),wt.add(t)}var xr={},Hf=0,Fs=document.getElementById("load"),rT=document.getElementById("mh-t"),oT=document.getElementById("mh-m"),aT=document.getElementById("mh-s");[rT,oT,aT].forEach(n=>{n&&n.parentElement&&(n.parentElement.style.display="none")});var bt=new an,lT=new Gt({color:2830131}),sl=(n,e,t,i,s,r)=>{let o=new st(new bn(n,e,t),lT);o.position.set(i,s,r),bt.add(o)};sl(.05,.09,.45,0,0,-.1);sl(.03,.03,.5,0,.02,-.55);sl(.03,.05,.04,0,.075,-.7);sl(.03,.04,.03,0,.075,.1);sl(.04,.14,.06,0,-.1,.05);var Kf=new an;for(;bt.children.length;)Kf.add(bt.children[0]);bt.add(Kf);fe.prim=Kf;var Nu=new z(0,.075,.1),Zf=new z(0,.075,-.7),Q_=new z,Gf=new Mn,_r=new Sn,a0=new z,e0=.32,l0=.46,cT=new z(.23,-.185,-.4),gr=new Sn(.45,.46,-.18);Y_({hud:Os,toast:Ps,deathMsg:"\u0645\u062A\u0651"});$_({setModel:u0,hud:Os,toast:Ps,sfx:vt,dropWeapon:n=>{try{nl("weapon",n,ae.x,ae.z,"common")}catch{}}});function c0(){Q_.copy(Zf).sub(Nu).normalize(),Gf.setFromUnitVectors(Q_,new z(0,0,-1)),_r.setFromQuaternion(Gf),a0.set(0,0,-.28).sub(Nu.clone().multiplyScalar(l0).applyQuaternion(Gf)),gr=new Sn(_r.x+.03,_r.y+.12,_r.z-.03)}c0();En.add(bt);var uT={wpn_grip_rubber:1842204,wpn_gunmetal:3816768,wpn_polymer_black:2237478,wpn_steel_blued:2898506,wpn_steel_polished:10133670,wpn_wood_light_worn:11108943,wpn_wood_walnut_dark:5913122},tl=null,dT=new fo;async function u0(n){tl||(tl=await(await fetch("assets/wpn/manifest.json")).json());let e=tl[n],t=Nn[n]||{ar:n,ammo:"5.56",dmg:30,rpm:600,mag:30,reload:2},i=++fe.token;if(!e)return fe.id=n,fe.def=t,Os(),"nomanifest";let s=await new Promise(r=>dT.load("assets/wpn/"+e.file,o=>r(o.scene),void 0,()=>r(null)));if(i!==fe.token)return"stale";if(!s)return fe.id=n,fe.def=t,Os(),"noglb";for(;bt.children.length;)bt.remove(bt.children[0]);return s.traverse(r=>{if(r.isMesh){let o=r.material&&r.material.name||"";r.material=new ua({color:uT[o]||3816768,specular:10134443,shininess:38}),r.frustumCulled=!1}}),bt.add(s),fe.model=s,e.rear_sight_point&&(Nu=new z().fromArray(e.rear_sight_point)),e.front_sight_point&&(Zf=new z().fromArray(e.front_sight_point)),c0(),fe.id=n,fe.def=t,Os(),"ok "+n}function Os(){Wg(ae,fe)}var zs=[0,0],Uu=0,hT=0,t0=null;function d0(){try{return(lf()||{}).phase}catch{return null}}function fT(){return d0()==="live"}function pT(n){performance.now()<Uu||fT()&&Eu(n)}var mT={mode_classic:"classic",mode_arena:"arena",mode_control:"control",mode_team_deathmatch:"tdm",mode_training:"training"};Is("menu_start",n=>{(async()=>{try{let e=n&&n.map||"map_arena_yard",t=await Jf(e),i=mT[n&&n.mode||"mode_classic"]||"classic";t&&(i_(t),t_({mode:i,minutes:15,teams:n&&n.team?2:1}),hT=0,Uu=performance.now()+3e3,h0(n&&n.bots||8,(n&&n.level||1)-1))}catch(e){console.warn("menu_start",e)}})()});async function Jf(n){for(let s of Di)wt.remove(s),s.geometry&&s.geometry.dispose();Di.length=0,Bs.length=0;for(let s of An)wt.remove(s.m);An.length=0;for(let s of mi)wt.remove(s.m);mi.length=0;let e=await(await fetch("assets/maps/"+n+".json")).json();Yf=e.bounds.max[0];for(let s of e.ground){let r=Wf[s.material]?s.material:"default";s.id==="ground_main"&&(Xf=s.material||"sand");let o=new st(new bn(s.size[0],s.size[1],s.size[2]),new Gt({color:kf(s.material),map:o0(r,Math.max(3,s.size[0]/3))}));o.receiveShadow=!0,o.userData.kind=s.material||"sand",Di.push(o),o.position.set(s.position[0],s.position[1]-s.size[1]/2-(s.id==="ground_main"?.02:-.01),s.position[2]),wt.add(o)}for(let s of e.buildings)Bf(s,kf(s.material),!0,s.material||"default");for(let s of e.walls)Bf(s,kf(s.material),!0,s.material||"stone");for(let s of e.cover)Bf(s,9075290,!0,"default");for(let s of e.trees)sT(s);let t=e.spawns.team_a[0];zs=[t.position[0],t.position[2]],ae.x=zs[0],ae.z=zs[1],ae.yaw=(t.rotation_y||0)*Math.PI/180-Math.PI/2,_T(e),vT(e),yT(n,e);let i=await gT(e);return g0(Ou),{b:e.buildings.length,w:e.walls.length,c:e.cover.length,t:e.trees.length,loot:An.length,name:e.meta.name_ar,props:i}}var n0=["desert_batch1_plants_rocks/tree_palm.glb","desert_batch1_plants_rocks/tree_palmTall.glb","desert_batch1_plants_rocks/cactus_tall.glb","desert_batch1_plants_rocks/cactus_short.glb","desert_batch1_plants_rocks/plant_bushLarge.glb","desert_batch1_plants_rocks/rock_largeA.glb","desert_batch1_plants_rocks/rock_largeC.glb","desert_batch1_plants_rocks/rock_smallA.glb","desert_batch2_props/barrel.glb","desert_batch2_props/crate.glb","desert_batch2_props/urn-round.glb","desert_batch2_props/lightpost-single.glb","desert_batch3_ruins/stone-wall-damaged.glb","desert_batch3_ruins/column-large.glb","desert_sandbags/sandbag_wall_2m.glb","desert_C2_props/ammo_crate.glb"];async function gT(n){let e=new fo,t={},i=l=>t[l]||(t[l]=new Promise(c=>e.load("assets/env/"+l,u=>c(u.scene),void 0,()=>c(null)))),s=1337,r=()=>(s=s*1103515245+12345&2147483647,s/2147483647),o=(n.bounds.max[0]||120)*.9,a=0;for(let l=0;l<260&&a<150;l++){let c=await i(n0[Math.floor(r()*n0.length)]);if(!c)continue;let u=(r()*2-1)*o,d=(r()*2-1)*o;if(Bs.some(g=>{let v=u-g.x,m=d-g.z,p=Math.cos(g.r),S=Math.sin(g.r),R=v*p-m*S,b=v*S+m*p;return Math.abs(R)<g.w/2+1.3&&Math.abs(b)<g.d/2+1.3})||Math.hypot(u-zs[0],d-zs[1])<4)continue;let f=c.clone(!0);f.position.set(u,0,d),f.rotation.y=r()*Math.PI*2,f.scale.setScalar(.9+r()*.35),f.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0,g.userData.kind="wood",Di.push(g))}),wt.add(f),a++}return a}var mi=[],ks=null;function _T(n){try{ks=W_({scene:wt,boxes:Bs,mapJson:n||null,spawns:n&&n.spawns||null,bounds:Yf,onPlayerHit:e=>pT(e),onKill:(e,t)=>{try{vt.kill()}catch{}(e===ae||e&&e.isPlayer)&&Ps("\u0642\u062A\u0644\u062A "+(t&&t.name||"\u0628\u0648\u062A"))},player:{x:ae.x,z:ae.z,y:ae.y,hp:ae.hp,dead:!!ae.dead,team:0,isPlayer:!0}}),ks.setConfig({spawnRing:[26,40],buddyRing:[26,36],nameTags:!0,enemyShare:.7})}catch(e){console.warn("bots init",e),ks=null}$f()}function $f(){if(mi.length=0,ks)for(let n of X_())mi.push(n)}function h0(n,e){if(!ks)return 0;let t=ks.spawn(n|0,Math.max(0,Math.min(4,e|0)),{enemyShare:.7,nameTags:!0});return $f(),t}var el=new ya,An=[],xT=new bn(.34,.34,.34);function f0(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function nl(n,e,t,i,s){let r=n==="ammo"?(Rs[e]||{color:13214247}).color:s==="epic"?10181072:s==="rare"?4034272:10132122,o=new st(xT,new Gt({color:r}));return o.position.set(t,.34,i),wt.add(o),An.push({m:o,kind:n,id:e,tier:s,spin:Math.random()*6.28}),An[An.length-1]}function il(n){wt.remove(n.m);let e=An.indexOf(n);e>=0&&An.splice(e,1)}function yT(n,e){let t=kg(n);if(!t||!fr.epic.length)return 0;let i=(e.bounds&&e.bounds.max&&e.bounds.max[0]||120)*.85,s=Vg(f0(n)||7),r=0;for(let o=0;o<t*12&&r<t;o++){let a=(s()*2-1)*i,l=(s()*2-1)*i;if(Bs.some(d=>{let h=a-d.x,f=l-d.z,g=Math.cos(d.r),v=Math.sin(d.r),m=h*g-f*v,p=h*v+f*g;return Math.abs(m)<d.w/2+1&&Math.abs(p)<d.d/2+1})||Math.hypot(a-zs[0],l-zs[1])<8)continue;let u=fr.epic[Math.floor(s()*fr.epic.length)];nl("weapon",u,a,l,"epic"),r++}return r}function vT(n){for(let e of An.slice())il(e);for(let e of n.loot_points||[]){let t=e.tier||"common",i=f0(e.id),s=fr[t]&&fr[t].length?fr[t]:Zh[t]||Zh.common;if(i%10<7)nl("weapon",s[i%s.length],e.position[0],e.position[2],t);else{let r=s[(i>>3)%s.length];nl("ammo",Og(r)||"5.56",e.position[0],e.position[2],t)}}}var jf={common:30,rare:45,epic:60},Po=document.getElementById("lootbox"),qf="";function MT(n){if(n.kind==="ammo"){let e=jf[n.tier]||30;ds(n.id,e),Ps("+"+Du(e)+" "+Rs[n.id].ar),il(n),Os()}else Cu(n.id),il(n);qf="",p0()}function p0(){if(!Po)return;let n=An.map(t=>({it:t,d:Math.hypot(t.m.position.x-ae.x,t.m.position.z-ae.z)})).filter(t=>t.d<4.5).sort((t,i)=>t.d-i.d).slice(0,4),e=n.map(t=>t.it.m.uuid).join("|");if(e!==qf){if(qf=e,!n.length){Po.style.display="none",Po.innerHTML="";return}Po.style.display="block",Po.innerHTML="";for(let{it:t,d:i}of n){let s=Nn[t.id]||{ar:t.id,ammo:null},r=t.kind==="weapon"?s.ar+(s.ammo?" \xB7 "+(Rs[s.ammo]||{ar:""}).ar:""):"+"+Du(jf[t.tier]||30)+" "+(Rs[t.id]||{ar:""}).ar,o=document.createElement("div");o.className="lrow";let a=document.createElement("span");a.textContent=r;let l=document.createElement("b");l.textContent=Du(Math.round(i*10)/10)+" \u0645",o.appendChild(a),o.appendChild(l);let c=u=>{u.preventDefault(),u.stopPropagation(),MT(t)};o.addEventListener("touchstart",c,{passive:!1}),o.addEventListener("mousedown",c),Po.appendChild(o)}}}function ST(){for(let n of An.slice()){let e=n.m.position.x-ae.x,t=n.m.position.z-ae.z;if(!(e*e+t*t>1.9*1.9))if(n.kind==="ammo"){let i=jf[n.tier]||30;ds(n.id,i),Ps("+"+Du(i)+" "+Rs[n.id].ar),il(n),Os()}else{if(fe.slots.indexOf(null)<0)continue;Cu(n.id),il(n)}}}function Qf(){let n=performance.now();if(!fe.def||fe.reloading)return;if(fe.mag<=0){vt.dryFire(),ja();return}if(n<fe.next)return;let e=fe.def;fe.next=n+6e4/e.rpm,fe.mag--,vt.fire(fe.id,!1,fe.def.soundFire);try{Tu(ae.x,ae.z,1)}catch{}let t=e.pellets||1,i=ae.ads?.0035:.018,s=En.getWorldPosition(new z),r=En.getWorldDirection(new z);if(za()){let c=Mo.dir({x:r.x,y:r.y,z:r.z});r.set(c.x,c.y,c.z).normalize()}let o=mi.filter(c=>c.m.visible).map(c=>c.m),a=1e9;for(let c=0;c<t;c++){let u=r.clone();u.x+=(Math.random()-.5)*i*2,u.y+=(Math.random()-.5)*i*2,u.normalize();let d=null,h=Math.cos(3*Math.PI/180);for(let g of o){let m=g.position.clone().sub(s).normalize().dot(r);m>h&&(h=m,d=g)}if(d){let g=d.position.clone().sub(s).normalize();u.lerp(g,.15).normalize()}el.set(s,u);let f=el.intersectObjects(o)[0];if(f){a=Math.min(a,f.distance);let g=mi.find(m=>m.m===f.object);if(performance.now()<(g.grace||0))continue;let v=f.point.y>g.m.position.y+1.35;g.hp-=e.dmg*(v?e.hs||2:1),vt.hit(v),g.hp<=0&&(g.m.visible=!1,vt.kill(),Ps("\u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629"))}}el.set(s,r);let l=el.intersectObjects(Di,!1)[0];l&&l.distance<a&&vt.bullet(l.object.userData&&l.object.userData.kind||"concrete"),ae.pitch=Math.min(1.4,ae.pitch+(ae.ads?.006:.012)),ae.yaw+=(Math.random()-.5)*.003,Os()}function bT(n,e){for(let t of Bs){let i=n-t.x,s=e-t.z,r=Math.cos(t.r),o=Math.sin(t.r),a=i*r-s*o,l=i*o+s*r;if(Math.abs(a)<t.w/2&&Math.abs(l)<t.d/2)return t.k||Xf}return Xf}var Vf=0,i0=0;function m0(n){let e=performance.now(),t=ae.x,i=ae.z;Z_(n,{keys:xr,boxes:Bs,BND:Yf});let s=(()=>{try{return lf()||{}}catch{return{}}})();if(ae.dead&&s.mode==="classic"||J_(e,zs)&&(Uu=e+3e3),ae.dead||(ae.firing&&Qf(),p0()),ks){try{ks.update(n,{x:ae.x,z:ae.z,y:ae.y,hp:ae.hp,dead:!!ae.dead,team:0,isPlayer:!0})}catch{}$f()}try{e_(n,e)}catch{}let r=d0();r!==t0&&(r==="live"&&(Uu=e+3e3),t0=r),n_([{id:"player",team:0,x:ae.x,z:ae.z,alive:!ae.dead}].concat(mi.map((c,u)=>({id:"bot"+u,team:c.team,x:c.m.position.x,z:c.m.position.z,alive:!!c.m.visible}))));for(let c of An)c.spin+=n*1.6,c.m.rotation.y=c.spin,c.m.position.y=.34+Math.sin(c.spin)*.06;Hf+=((ae.ads?1:0)-Hf)*Math.min(1,n*11);let o=Hf;if(bt.position.lerpVectors(cT,a0,o),bt.rotation.set(gr.x+(_r.x-gr.x)*o,gr.y+(_r.y-gr.y)*o,gr.z+(_r.z-gr.z)*o),bt.scale.setScalar(e0+(l0-e0)*o),fe.reloading){let c=1-Math.max(0,(fe.reloadEnd-e)/(fe.reloadDur*1e3||1));bt.position.y-=.09*Math.sin(c*Math.PI),bt.rotation.z+=.35*Math.sin(c*Math.PI)}let a=za();bt&&(bt.visible=!a),a||(En.fov=70-o*10,En.updateProjectionMatrix()),En.position.set(ae.x,ae.y,ae.z),En.rotation.set(ae.pitch,ae.yaw,0,"YXZ"),Fu.position.set(ae.x,0,ae.z),gn.position.set(ae.x+38,70,ae.z+26),gn.target.position.set(ae.x,0,ae.z);let l=Math.hypot(ae.x-t,ae.z-i);if(l>0&&!ae.dead){Vf+=l;let c=!!(xr.ShiftLeft||xr.ShiftRight);Vf>(c?2.1:1.7)&&(Vf=0,vt.step(bT(ae.x,ae.z),c))}(ae.ads?1:0)!==i0&&(i0=ae.ads?1:0,vt.ads(fe.id,!!ae.ads),ae.ads&&fe.def&&(fe.def.tier>=2||["sniper","kar98k","m24","awm","sks","mini14","mk14"].includes(fe.id))?yo("4x"):vo())}function ep(){Yh(),Pg(),Ng(Ug)}addEventListener("pointerdown",ep,{once:!0});addEventListener("touchstart",ep,{once:!0,passive:!0});addEventListener("keydown",ep,{once:!0});addEventListener("touchstart",n=>{n.target&&n.target.closest&&n.target.closest(".btn,.row,#gear")&&vt.ui("click")},{capture:!0,passive:!0});addEventListener("mousedown",n=>{n.target&&n.target.closest&&n.target.closest(".btn,.row,#gear")&&vt.ui("click")},{capture:!0});addEventListener("keydown",n=>{xr[n.code]=1,n.code==="KeyR"&&ja(),(n.code==="KeyQ"||n.code==="Digit1"||n.code==="Digit2")&&Pu()});addEventListener("keyup",n=>xr[n.code]=0);Lu.addEventListener("click",()=>Lu.requestPointerLock&&Lu.requestPointerLock());addEventListener("mousemove",n=>{if(document.pointerLockElement){let e=ae.ads?.0016:.0022;ae.yaw-=n.movementX*e,ae.pitch=Math.max(-1.4,Math.min(1.4,ae.pitch-n.movementY*e))}});addEventListener("mousedown",n=>{n.button==0&&(ae.firing=1),n.button==2&&(ae.ads=1)});addEventListener("mouseup",n=>{n.button==0&&(ae.firing=0),n.button==2&&(ae.ads=0)});addEventListener("contextmenu",n=>n.preventDefault());var Ou=(()=>{try{return localStorage.getItem("maydan_gfx")||"mid"}catch{return"mid"}})(),wT={high:1.5,mid:1,low:.75};function g0(n){Ou=n;try{localStorage.setItem("maydan_gfx",n)}catch{}Ni.shadowMap.enabled=n!=="low",gn.castShadow=n!=="low",wt.fog.near=n==="low"?70:120,wt.fog.far=n==="low"?260:420;for(let t of Di)t.castShadow=n!=="low",t.receiveShadow=n!=="low";Ni.shadowMap.needsUpdate=!0;let e=document.querySelectorAll("#set .q");for(let t of e)t.classList.toggle("on",t.dataset.q===n);zu()}window.__GFX=()=>Ou;window.__SC=tf;window.__DMG=Eu;(function(){let n=document.getElementById("set"),e=document.getElementById("setbtn"),t=document.getElementById("setclose");if(!(!n||!e)){e.addEventListener("click",()=>{n.style.display="flex",vt.ui("menu_open")}),t&&t.addEventListener("click",()=>{n.style.display="none",vt.ui("menu_close")});for(let i of n.querySelectorAll(".q"))i.addEventListener("click",()=>{g0(i.dataset.q),vt.ui("tab")})}})();function zu(){let n=wT[Ou]||1,e=Math.min(devicePixelRatio||1,n);Ni.setPixelRatio(e),Ni.setSize(innerWidth,innerHeight),En.aspect=innerWidth/innerHeight,En.updateProjectionMatrix()}addEventListener("resize",zu);addEventListener("orientationchange",()=>setTimeout(zu,250));zu();Ig(ae,xr,Qf,ja,Pu);var s0=performance.now();Tn("scopes",{init(n){cu({camera:n.camera,weapon:n.W,opticBase:"assets/"})},update(n){uu(n)}});Object.assign(Jh,{scene:wt,camera:En,renderer:Ni,sun:gn,sky:Fu,P:ae,W:fe,keys:xr,boxes:Bs,worldMeshes:Di,bots:mi,loot:An,ray:el,audio:null,strings:null});Hg(Jh);Qg({register:(n,e)=>Tn(n,e),t:Ai,player:{damage:n=>Eu(n)},hud:{setTimer(){},setScore(){},toast:n=>Ps(n)},entities:()=>[{id:"player",team:0,x:ae.x,z:ae.z,alive:!ae.dead}].concat(mi.map((n,e)=>({id:"bot"+e,team:n.team,x:n.m.position.x,z:n.m.position.z,alive:!!n.m.visible})))});function _0(n){let e=Math.min(.05,(n-s0)/1e3);s0=n,m0(e),Gg(e,n),Ni.render(wt,En),requestAnimationFrame(_0)}var Lo={map:null,wpn:null,err:null};(async()=>{try{ds("5.56",90),ds("7.62",60),ds("9mm",60),ds("45",30),ds("12g",12),Lo.map=await Jf("map_arena_yard"),fe.slots[0]="m416",fe.mags[0]=Nn.m416.mag,await Iu(0,!0),Lo.wpn=fe.id,document.title="ready",Fs&&(Fs.style.display="none")}catch(n){Lo.err=String(n&&n.message||n),document.title="err:"+Lo.err,Fs&&(Fs.style.display="flex",Fs.textContent=`\u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644:
`+Lo.err)}})();window.onerror=n=>{Fs&&Fs.style.display!=="none"&&(Fs.textContent="\u062E\u0637\u0623: "+n)};window.__T={loadMap:Jf,setWeapon:u0,P:ae,W:fe,loot:An,dbg:()=>{bt.updateMatrixWorld(!0);let n=t=>{let i=new z().fromArray(t).applyMatrix4(bt.matrixWorld).project(En);return[+i.x.toFixed(3),+i.y.toFixed(3)]},e=tl&&tl[fe.id];return{id:fe.id,pos:bt.position.toArray().map(t=>+t.toFixed(2)),rot:[+bt.rotation.x.toFixed(2),+bt.rotation.y.toFixed(2),+bt.rotation.z.toFixed(2)],scale:+bt.scale.x.toFixed(2),rear:n(e.rear_sight_point),front:n(e.front_sight_point),muzzle:n(e.muzzle_point),stock:[0,0,e.bbox.max[2]]}},step:(n,e)=>{for(let t=0;t<n;t++)m0(e);Ni.render(wt,En)},proj:()=>{let n=e=>{let t=e.clone().applyMatrix4(bt.matrixWorld).project(En);return[t.x,t.y]};return bt.updateMatrixWorld(!0),{rear:n(Nu),front:n(Zf)}},shoot:Qf,reload:ja,switchSlot:Pu,takeWeapon:Cu,giveAmmo:ds,pickup:ST,addLoot:nl,bots:mi,setBots:(n,e)=>h0(n,e),botsState:()=>mi.map(n=>({n:n.name,team:n.team,hp:n.hp,vis:n.m.visible,pos:[+n.m.position.x.toFixed(1),+n.m.position.z.toFixed(1)]})),state:()=>({id:fe.id,mag:fe.mag,mags:fe.mags.slice(),reserve:fe.reserve,slots:fe.slots.slice(),slot:fe.slot,loot:An.length,pos:[+ae.x.toFixed(2),+ae.z.toFixed(2)],reloading:!!fe.reloading})};window.__T.loadGLB=(n,e,t)=>new Promise(i=>new fo().load(n,s=>{s.scene.position.set(e,0,t),wt.add(s.scene),i(s.scene.children.length)}));window.__BOOT=()=>Lo;requestAnimationFrame(_0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
