(()=>{var y_=Object.defineProperty;var v_=(n,e)=>{for(var t in e)y_(n,t,{get:e[t],enumerable:!0})};var dp=0,Xu=1,hp=2;var jo=1,Nr=2,Ur=3,mi=0,Yt=1,Xn=2,zs=0,Fr=1,qu=2,Yu=3,Ku=4,fp=5;var Hs=100,pp=101,mp=102,gp=103,_p=104,xp=200,yp=201,vp=202,Mp=203,Zu=204,Ju=205,bp=206,Sp=207,wp=208,Tp=209,Ep=210,Ap=211,Rp=212,Cp=213,Ip=214,cl=0,ul=1,dl=2,gr=3,hl=4,fl=5,pl=6,ml=7,Qo=0,Pp=1,Lp=2,gi=0,$u=1,ju=2,Qu=3,ea=4,ed=5,td=6,nd=7,Lu="attached",Dp="detached",id=300,Gs=301,Or=302,Dl=303,Nl=304,Wn=1e3,Gn=1001,_r=1002,Nt=1003,Ul=1004;var Vs=1005;var Xt=1006,Br=1007;var qn=1008;var Pn=1009,sd=1010,rd=1011,kr=1012,Fl=1013,ii=1014,Bn=1015,si=1016,Ol=1017,Bl=1018,Ws=1020,od=35902,ad=35899,ld=1021,cd=1022,Yn=1023,Fi=1026,Wi=1027,kl=1028,zl=1029,ps=1030,Hl=1031;var Gl=1033,ta=33776,na=33777,ia=33778,sa=33779,Vl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Kl=37492,Zl=37496,Jl=37488,$l=37489,ra=37490,jl=37491,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,uc=37819,dc=37820,hc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,oa=36285,xc=36286;var Ps=2300,Ls=2301,al=2302,Du=2303,Nu=2400,Uu=2401,Fu=2402,Np=2500;var ud=0,aa=1,zr=2,Up=3200;var Hr=0,Fp=1,Xi="",Dt="srgb",_n="srgb-linear",To="linear",at="srgb";var ll=7680;var Op=519,Bp=512,kp=513,zp=514,dd=515,Hp=516,Gp=517,hd=518,fd=519,pd=35044;var md="300 es",Vn=2e3,xr=2001;function M_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function b_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vp(){let n=yr("canvas");return n.style.display="block",n}var Sf={},vr=null;function Eo(...n){let e="THREE."+n.shift();vr?vr("log",e,...n):console.log(e,...n)}function Wp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=Wp(n);let e="THREE."+n.shift();if(vr)vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=Wp(n);let e="THREE."+n.shift();if(vr)vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Is(...n){let e=n.join(" ");e in Sf||(Sf[e]=!0,Ne(...n))}function Xp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var qp={[cl]:cl,[dl]:pl,[hl]:hl,[gr]:fl,[ul]:ul,[pl]:dl,[ml]:ml,[fl]:gr},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,So=Math.PI/180,Ds=180/Math.PI;function _i(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function gd(n,e){return(n%e+e)%e}function S_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function w_(n,e,t){return n!==e?(t-n)/(e-n):0}function wo(n,e,t){return(1-t)*n+t*e}function T_(n,e,t,i){return wo(n,e,1-Math.exp(-t*i))}function E_(n,e=1){return e-Math.abs(gd(n,e*2)-e)}function A_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function R_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function C_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function I_(n,e){return n+Math.random()*(e-n)}function P_(n){return n*(.5-Math.random())}function L_(n){n!==void 0&&(wf=n);let e=wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function D_(n){return n*So}function N_(n){return n*Ds}function U_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function F_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _d(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function O_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*u,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(n,e){if(e.constructor===Float32Array)return n;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function yd(n,e){if(e.constructor===Float32Array)return n;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var vc={DEG2RAD:So,RAD2DEG:Ds,generateUUID:_i,clamp:Qe,euclideanModulo:gd,mapLinear:S_,inverseLerp:w_,lerp:wo,damp:T_,pingpong:E_,smoothstep:A_,smootherstep:R_,randInt:C_,randFloat:I_,randFloatSpread:P_,seededRandom:L_,degToRad:D_,radToDeg:N_,isPowerOfTwo:U_,ceilPowerOfTwo:F_,floorPowerOfTwo:_d,setQuaternionFromProperEuler:O_,normalize:yd,denormalize:xd},Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*v;m<0&&(h=-h,f=-f,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),R=Math.sin(b);p=Math.sin(p*b)/R,a=Math.sin(a*b)/R,l=l*p+h*a,c=c*p+f*a,u=u*p+g*a,d=d*p+v*a}else{l=l*p+h*a,c=c*p+f*a,u=u*p+g*a,d=d*p+v*a;let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new z,Tf=new xn,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],b=s[1],R=s[4],w=s[7],A=s[2],E=s[5],x=s[8];return r[0]=o*v+a*b+l*A,r[3]=o*m+a*R+l*E,r[6]=o*p+a*w+l*x,r[1]=c*v+u*b+d*A,r[4]=c*m+u*R+d*E,r[7]=c*p+u*w+d*x,r[2]=h*v+f*b+g*A,r[5]=h*m+f*R+g*E,r[8]=h*p+f*w+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cu.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cu.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cu=new Ve,Ef=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B_(){let n={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_n]:{primaries:e,whitePoint:i,transfer:To,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),n}var Je=B_();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var tr,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=yr("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k_=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uu(s[o].image)):r.push(uu(s[o]))}else r=uu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var z_=0,du=new z,qt=class n extends di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gn,s=Gn,r=Xt,o=qn,a=Yn,l=Pn,c=n.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=_i(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(du).x}get height(){return this.source.getSize(du).y}get depth(){return this.source.getSize(du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case _r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case _r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=id;qt.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,w=(f+1)/2,A=(p+1)/2,E=(u+h)/4,x=(d+v)/4,T=(g+m)/4;return R>w&&R>A?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=E/i,r=x/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=E/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=T/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends _l{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ao=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,d,h,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,f,g,v,m)}set(e,t,i,s,r,o,a,l,c,u,d,h,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H_,e,G_)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ns.crossVectors(i,Nn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ns.crossVectors(i,Nn)),ns.normalize(),Fa.crossVectors(Nn,ns),s[0]=ns.x,s[4]=Fa.x,s[8]=Nn.x,s[1]=ns.y,s[5]=Fa.y,s[9]=Nn.y,s[2]=ns.z,s[6]=Fa.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],R=i[7],w=i[11],A=i[15],E=s[0],x=s[4],T=s[8],I=s[12],C=s[1],D=s[5],H=s[9],q=s[13],N=s[2],Z=s[6],Q=s[10],K=s[14],le=s[3],J=s[7],se=s[11],oe=s[15];return r[0]=o*E+a*C+l*N+c*le,r[4]=o*x+a*D+l*Z+c*J,r[8]=o*T+a*H+l*Q+c*se,r[12]=o*I+a*q+l*K+c*oe,r[1]=u*E+d*C+h*N+f*le,r[5]=u*x+d*D+h*Z+f*J,r[9]=u*T+d*H+h*Q+f*se,r[13]=u*I+d*q+h*K+f*oe,r[2]=g*E+v*C+m*N+p*le,r[6]=g*x+v*D+m*Z+p*J,r[10]=g*T+v*H+m*Q+p*se,r[14]=g*I+v*q+m*K+p*oe,r[3]=b*E+R*C+w*N+A*le,r[7]=b*x+R*D+w*Z+A*J,r[11]=b*T+R*H+w*Q+A*se,r[15]=b*I+R*q+w*K+A*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],b=l*f-c*h,R=a*f-c*d,w=a*h-l*d,A=o*f-c*u,E=o*h-l*u,x=o*d-a*u;return t*(v*b-m*R+p*w)-i*(g*b-m*A+p*E)+s*(g*R-v*A+p*x)-r*(g*w-v*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=t*a-i*o,R=t*l-s*o,w=t*c-r*o,A=i*l-s*a,E=i*c-r*a,x=s*c-r*l,T=u*v-d*g,I=u*m-h*g,C=u*p-f*g,D=d*m-h*v,H=d*p-f*v,q=h*p-f*m,N=b*q-R*H+w*D+A*C-E*I+x*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/N;return e[0]=(a*q-l*H+c*D)*Z,e[1]=(s*H-i*q-r*D)*Z,e[2]=(v*x-m*E+p*A)*Z,e[3]=(h*E-d*x-f*A)*Z,e[4]=(l*C-o*q-c*I)*Z,e[5]=(t*q-s*C+r*I)*Z,e[6]=(m*w-g*x-p*R)*Z,e[7]=(u*x-h*w+f*R)*Z,e[8]=(o*H-a*C+c*T)*Z,e[9]=(i*C-t*H-r*T)*Z,e[10]=(g*E-v*w+p*b)*Z,e[11]=(d*w-u*E-f*b)*Z,e[12]=(a*I-o*D-l*T)*Z,e[13]=(t*D-i*I+s*T)*Z,e[14]=(v*R-g*A-m*b)*Z,e[15]=(u*A-d*R+h*b)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,v=o*u,m=o*d,p=a*d,b=l*c,R=l*u,w=l*d,A=i.x,E=i.y,x=i.z;return s[0]=(1-(v+p))*A,s[1]=(f+w)*A,s[2]=(g-R)*A,s[3]=0,s[4]=(f-w)*E,s[5]=(1-(h+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+R)*x,s[9]=(m-b)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=nr.set(s[0],s[1],s[2]).length(),a=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let c=1/o,u=1/a,d=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Vn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===xr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Vn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Vn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===xr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},nr=new z,$n=new Xe,H_=new z(0,0,0),G_=new z(1,1,1),ns=new z,Fa=new z,Nn=new z,Rf=new Xe,Cf=new xn,yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V_=0,If=new z,ir=new xn,Ci=new Xe,Oa=new z,po=new z,W_=new z,X_=new xn,Pf=new z(1,0,0),Lf=new z(0,1,0),Df=new z(0,0,1),Nf={type:"added"},q_={type:"removed"},sr={type:"childadded",child:null},hu={type:"childremoved",child:null},St=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new yn,i=new xn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ve}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(Df,e)}translateOnAxis(e,t){return If.copy(e).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(Df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(po,Oa,this.up):Ci.lookAt(Oa,po,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ci),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nf),sr.child=e,this.dispatchEvent(sr),sr.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q_),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nf),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,W_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,X_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new z(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y_={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new En;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function fu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=gd(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=fu(o,r,e+1/3),this.g=fu(o,r,e),this.b=fu(o,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let i=Yp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Je.workingToColorSpace(un.copy(this),e),Math.round(Qe(un.r*255,0,255))*65536+Math.round(Qe(un.g*255,0,255))*256+Math.round(Qe(un.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Dt){Je.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Ba);let i=wo(is.h,Ba.h,t),s=wo(is.s,Ba.s,t),r=wo(is.l,Ba.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Te;Te.NAMES=Yp;var wr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ro=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Co=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new z,Ii=new z,pu=new z,Pi=new z,rr=new z,or=new z,Uf=new z,mu=new z,gu=new z,_u=new z,xu=new ut,yu=new ut,vu=new ut,ls=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),Ii.subVectors(i,t),pu.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Ii),l=jn.dot(pu),c=Ii.dot(Ii),u=Ii.dot(pu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return xu.setScalar(0),yu.setScalar(0),vu.setScalar(0),xu.fromBufferAttribute(e,t),yu.fromBufferAttribute(e,i),vu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xu,r.x),o.addScaledVector(yu,r.y),o.addScaledVector(vu,r.z),o}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Ii.subVectors(e,t),jn.cross(Ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),jn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,i),or.subVectors(r,i),mu.subVectors(e,i);let l=rr.dot(mu),c=or.dot(mu);if(l<=0&&c<=0)return t.copy(i);gu.subVectors(e,s);let u=rr.dot(gu),d=or.dot(gu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(rr,o);_u.subVectors(e,r);let f=rr.dot(_u),g=or.dot(_u);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(or,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Uf.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Uf,a);let p=1/(m+v+h);return o=v*p,a=h*p,t.copy(i).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),za.subVectors(this.max,mo),ar.subVectors(e.a,mo),lr.subVectors(e.b,mo),cr.subVectors(e.c,mo),ss.subVectors(lr,ar),rs.subVectors(cr,lr),Es.subVectors(ar,cr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Es.z,Es.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Es.z,0,-Es.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Es.y,Es.x,0];return!Mu(t,ar,lr,cr,za)||(t=[1,0,0,0,1,0,0,0,1],!Mu(t,ar,lr,cr,za))?!1:(Ha.crossVectors(ss,rs),t=[Ha.x,Ha.y,Ha.z],Mu(t,ar,lr,cr,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new z,new z,new z,new z,new z,new z,new z,new z],Qn=new z,ka=new On,ar=new z,lr=new z,cr=new z,ss=new z,rs=new z,Es=new z,mo=new z,za=new z,Ha=new z,As=new z;function Mu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){As.fromArray(n,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),u=i.dot(As);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var kt=new z,Ga=new Ge,K_=0,Wt=class extends di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pd,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.array)}};var Io=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Po=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Z_=new On,go=new z,bu=new z,An=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Z_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(bu)),this.expandByPoint(go.copy(e.center).sub(bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},J_=0,Hn=new Xe,Su=new St,ur=new z,Un=new On,_o=new On,tn=new z,zt=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M_(e)?Po:Io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Un.min,_o.min),Un.expandByPoint(tn),tn.addVectors(Un.max,_o.max),Un.expandByPoint(tn)):(Un.expandByPoint(_o.min),Un.expandByPoint(_o.max))}Un.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(e,c),tn.add(ur)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;let u=new z,d=new z,h=new z,f=new Ge,g=new Ge,v=new Ge,m=new z,p=new z;function b(I,C,D){c[I]=c[C]=c[D]=1,u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let H=1/(g.x*v.y-v.x*g.y);isFinite(H)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(H),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(H),a[I].add(m),a[C].add(m),a[D].add(m),l[I].add(p),l[C].add(p),l[D].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let I=0,C=R.length;I<C;++I){let D=R[I],H=D.start,q=D.count;for(let N=H,Z=H+q;N<Z;N+=3)b(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new z,A=new z,E=new z,x=new z;function T(I){E.fromBufferAttribute(s,I),x.copy(E);let C=a[I];w.copy(C),w.sub(E.multiplyScalar(E.dot(C))).normalize(),A.crossVectors(x,C);let H=A.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,H)}for(let I=0,C=i.count;I<C;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Wt(h,u,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pd,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ff(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=_i()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var gn=new z,Er=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?yc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.data.array)}},wu=new z,$_=new z,j_=new Ve,ei=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wu.subVectors(i,t).cross($_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j_.getNormalMatrix(e),s=this.coplanarPoint(wu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Q_=0,dn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Fr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=Ju,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new z,Tu=new z,Va=new z,Wa=new z,cs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tu.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Wa.copy(this.origin).sub(Tu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=Wa.dot(this.direction),l=-Wa.dot(Va),c=Wa.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tu).addScaledVector(Va,h),f}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=i.x-o.x,b=i.y-o.y,R=i.z-o.z,w=Math.abs(l),A=Math.abs(c),E=Math.abs(u),x,T,I,C,D,H,q,N,Z,Q,K,le;if(w>=A&&w>=E?(I=l,H=d,Z=g,le=p,l>=0?(x=c,T=u,C=h,D=f,q=v,N=m,Q=b,K=R):(x=u,T=c,C=f,D=h,q=m,N=v,Q=R,K=b)):A>=E?(I=c,H=h,Z=v,le=b,c>=0?(x=u,T=l,C=f,D=d,q=m,N=g,Q=R,K=p):(x=l,T=u,C=d,D=f,q=g,N=m,Q=p,K=R)):(I=u,H=f,Z=m,le=R,u>=0?(x=l,T=c,C=d,D=h,q=g,N=v,Q=p,K=b):(x=c,T=l,C=h,D=d,q=v,N=g,Q=b,K=p)),I===0)return null;let J=x/I,se=T/I,oe=1/I,Le=C-J*H,ze=D-se*H,ee=q-J*Z,Me=N-se*Z,Ae=Q-J*le,Ue=K-se*le,fe=Ae*Me-Ue*ee,He=Le*Ue-ze*Ae,Ct=ee*ze-Me*Le;if(s){if(fe<0||He<0||Ct<0)return null}else if((fe<0||He<0||Ct<0)&&(fe>0||He>0||Ct>0))return null;let Be=fe+He+Ct;if(Be===0)return null;let rt=oe*(fe*H+He*Z+Ct*le);return(Be>0?rt<0:rt>0)?null:this.at(rt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new Xe,Rs=new cs,Xa=new An,Bf=new z,qa=new z,Ya=new z,Ka=new z,Eu=new z,Za=new z,kf=new z,Ja=new z,ft=class extends St{constructor(e=new zt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Eu.fromBufferAttribute(d,e),o?Za.addScaledVector(Eu,u):Za.addScaledVector(Eu.sub(t),u))}t.add(Za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Xa.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Xa,Bf)===null||Rs.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Of.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(Of),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),R=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,A=R;w<A;w+=3){let E=a.getX(w),x=a.getX(w+1),T=a.getX(w+2);s=$a(this,p,e,i,c,u,d,E,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=a.getX(m),R=a.getX(m+1),w=a.getX(m+2);s=$a(this,o,e,i,c,u,d,b,R,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),R=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,A=R;w<A;w+=3){let E=w,x=w+1,T=w+2;s=$a(this,p,e,i,c,u,d,E,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=m,R=m+1,w=m+2;s=$a(this,o,e,i,c,u,d,b,R,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e0(n,e,t,i,s,r,o,a){let l;if(e.side===Yt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===mi,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:n}}function $a(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,qa),n.getVertexPosition(l,Ya),n.getVertexPosition(c,Ka);let u=e0(n,e,t,i,qa,Ya,Ka,kf);if(u){let d=new z;ls.getBarycoord(kf,qa,Ya,Ka,d),s&&(u.uv=ls.getInterpolatedAttribute(s,a,l,c,d,new Ge)),r&&(u.uv1=ls.getInterpolatedAttribute(r,a,l,c,d,new Ge)),o&&(u.normal=ls.getInterpolatedAttribute(o,a,l,c,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new z,materialIndex:0};ls.getNormal(qa,Ya,Ka,h.normal),u.face=h,u.barycoord=d}return u}var xo=new ut,zf=new ut,Hf=new ut,t0=new ut,Gf=new Xe,ja=new z,Au=new An,Vf=new Xe,Ru=new cs,Lo=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ja),this.boundingSphere.expandByPoint(ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Au.copy(this.boundingSphere),Au.applyMatrix4(s),e.ray.intersectsSphere(Au)!==!1&&(Vf.copy(s).invert(),Ru.copy(e.ray).applyMatrix4(Vf),!(this.boundingBox!==null&&Ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;zf.fromBufferAttribute(s.attributes.skinIndex,e),Hf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(xo.copy(t),t.set(0,0,0,0)):(xo.set(t.x,t.y,t.z,1),t.set(0,0,0)),xo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Hf.getComponent(r);if(o!==0){let a=zf.getComponent(r);Gf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(t0.copy(xo).applyMatrix4(Gf),o)}}return t.isVector4&&(t.w=xo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rr=class extends qt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Nt,u=Nt,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wf=new Xe,n0=new Xe,Do=class n{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Xe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:n0;Wf.multiplyMatrices(a,t[r]),Wf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Rr(t,e,e,Yn,Bn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ne("Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Oi=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new Xe,Xf=new Xe,Qa=[],qf=new On,i0=new Xe,yo=new ft,vo=new An,No=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),qf.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),vo.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(i),e.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Xf.multiplyMatrices(i,dr),yo.matrixWorld=Xf,yo.raycast(e,Qa);for(let o=0,a=Qa.length;o<a;o++){let l=Qa[o];l.instanceId=r,l.object=this,t.push(l)}Qa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,kl,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new An,s0=new Ge(.5,.5),el=new z,us=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],b=r[12],R=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,p-g,A-b).normalize(),s[1].setComponents(c+o,f+u,p+g,A+b).normalize(),s[2].setComponents(c+a,f+d,p+v,A+R).normalize(),s[3].setComponents(c-a,f-d,p-v,A-R).normalize(),i)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,f-h,p-m,A-w).normalize();else if(s[4].setComponents(c-l,f-h,p-m,A-w).normalize(),t===Vn)s[5].setComponents(c+l,f+h,p+m,A+w).normalize();else if(t===xr)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=s0.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yf=new Xe,yl=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Yf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Cr=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vl=new z,Ml=new z,Kf=new Xe,Mo=new cs,tl=new An,Cu=new z,Zf=new z,Ns=class extends St{constructor(e=new zt,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vl.fromBufferAttribute(t,s-1),Ml.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vl.distanceTo(Ml);e.setAttribute("lineDistance",new xt(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;Kf.copy(s).invert(),Mo.copy(e.ray).applyMatrix4(Kf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=u.getX(v),b=u.getX(v+1),R=nl(this,e,Mo,l,p,b,v);R&&t.push(R)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(f),p=nl(this,e,Mo,l,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=nl(this,e,Mo,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=nl(this,e,Mo,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(vl.fromBufferAttribute(a,s),Ml.fromBufferAttribute(a,r),t.distanceSqToSegment(vl,Ml,Cu,Zf)>i)return;Cu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cu);if(!(c<e.near||c>e.far))return{distance:c,point:Zf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Jf=new z,$f=new z,Uo=class extends Ns{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Jf.fromBufferAttribute(t,s),$f.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jf.distanceTo($f);e.setAttribute("lineDistance",new xt(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fo=class extends Ns{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ds=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jf=new Xe,Ou=new cs,il=new An,sl=new z,Us=class extends St{constructor(e=new zt,t=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;jf.copy(s).invert(),Ou.copy(e.ray).applyMatrix4(jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,v=f;g<v;g++){let m=c.getX(g);sl.fromBufferAttribute(d,m),Qf(sl,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,v=f;g<v;g++)sl.fromBufferAttribute(d,g),Qf(sl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qf(n,e,t,i,s,r,o){let a=Ou.distanceSqToPoint(n);if(a<t){let l=new z;Ou.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends qt{constructor(e=[],t=Gs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fs=class extends qt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends qt{constructor(e,t,i=ii,s,r,o,a=Nt,l=Nt,c,u=Fi,d=1){if(u!==Fi&&u!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bo=class extends Bi{constructor(e,t=ii,i=Gs,s,r,o=Nt,a=Nt,l,c=Fi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ko=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class n extends zt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function g(v,m,p,b,R,w,A,E,x,T,I){let C=w/x,D=A/T,H=w/2,q=A/2,N=E/2,Z=x+1,Q=T+1,K=0,le=0,J=new z;for(let se=0;se<Q;se++){let oe=se*D-q;for(let Le=0;Le<Z;Le++){let ze=Le*C-H;J[v]=ze*b,J[m]=oe*R,J[p]=N,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[p]=E>0?1:-1,u.push(J.x,J.y,J.z),d.push(Le/x),d.push(1-se/T),K+=1}}for(let se=0;se<T;se++)for(let oe=0;oe<x;oe++){let Le=h+oe+Z*se,ze=h+oe+Z*(se+1),ee=h+(oe+1)+Z*(se+1),Me=h+(oe+1)+Z*se;l.push(Le,ze,Me),l.push(ze,ee,Me),le+=6}a.addGroup(f,le,I),f+=le,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},zo=class n extends zt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=i*2+r,v=s+1,m=new z,p=new z;for(let b=0;b<=g;b++){let R=0,w=0,A=0,E=0;if(b<=i){let I=b/i,C=I*Math.PI/2;w=-u-e*Math.cos(C),A=e*Math.sin(C),E=-e*Math.cos(C),R=I*d}else if(b<=i+r){let I=(b-i)/r;w=-u+I*t,A=e,E=0,R=d+I*h}else{let I=(b-i-r)/i,C=I*Math.PI/2;w=u+e*Math.sin(C),A=e*Math.cos(C),E=e*Math.sin(C),R=d+h+I*d}let x=Math.max(0,Math.min(1,R/f)),T=0;b===0?T=.5/s:b===g&&(T=-.5/s);for(let I=0;I<=s;I++){let C=I/s,D=C*Math.PI*2,H=Math.sin(D),q=Math.cos(D);p.x=-A*q,p.y=w,p.z=A*H,a.push(p.x,p.y,p.z),m.set(-A*q,E,A*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+T,x)}if(b>0){let I=(b-1)*v;for(let C=0;C<s;C++){let D=I+C,H=I+C+1,q=b*v+C,N=b*v+C+1;o.push(D,H,q),o.push(H,N,q)}}}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ho=class n extends zt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],m=i/2,p=0;b(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function b(){let w=new z,A=new z,E=0,x=(t-e)/i;for(let T=0;T<=r;T++){let I=[],C=T/r,D=C*(t-e)+e;for(let H=0;H<=s;H++){let q=H/s,N=q*l+a,Z=Math.sin(N),Q=Math.cos(N);A.x=D*Z,A.y=-C*i+m,A.z=D*Q,d.push(A.x,A.y,A.z),w.set(Z,x,Q).normalize(),h.push(w.x,w.y,w.z),f.push(q,1-C),I.push(g++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let C=v[I][T],D=v[I+1][T],H=v[I+1][T+1],q=v[I][T+1];(e>0||I!==0)&&(u.push(C,D,q),E+=3),(t>0||I!==r-1)&&(u.push(D,H,q),E+=3)}c.addGroup(p,E,0),p+=E}function R(w){let A=g,E=new Ge,x=new z,T=0,I=w===!0?e:t,C=w===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),g++;let D=g;for(let H=0;H<=s;H++){let N=H/s*l+a,Z=Math.cos(N),Q=Math.sin(N);x.x=I*Q,x.y=m*C,x.z=I*Z,d.push(x.x,x.y,x.z),h.push(0,C,0),E.x=Z*.5+.5,E.y=Q*.5*C+.5,f.push(E.x,E.y),g++}for(let H=0;H<s;H++){let q=A+H,N=D+H;w===!0?u.push(N,N+1,q):u.push(N+1,N,q),T+=3}c.addGroup(p,T,w===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Os=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let b=p*h-o;for(let R=0;R<c;R++){let w=R*d-r;g.push(w,-b,0),v.push(0,0,1),m.push(R/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let R=b+c*p,w=b+c*(p+1),A=b+1+c*(p+1),E=b+1+c*p;f.push(R,w,E),f.push(w,A,E)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ir=class n extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new z,h=new z,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let b=[],R=p/i,w=o+R*a,A=e*Math.cos(w),E=Math.sqrt(e*e-A*A),x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,C=s+I*r;d.x=-E*Math.cos(C),d.y=A,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(I+x,1-R),b.push(c++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let R=u[p][b+1],w=u[p][b],A=u[p+1][b],E=u[p+1][b+1];(p!==0||o>0)&&f.push(R,w,E),(p!==i-1||l<Math.PI)&&f.push(w,A,E)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ep(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ep(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let s in i)e[s]=i[s]}return e}function ep(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function r0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Kp={clone:Xs,merge:hn},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bl=class extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ni=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends ni{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Go=class extends dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cn=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sl=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function as(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function l0(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function tp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function c0(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var fi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends fi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uu:r=e,a=2*t-i;break;case Fu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uu:o=e,l=2*i-t;break;case Fu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-h*m+2*h*v-h*g,b=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,R=(-1-f)*m+(1.5+f)*v+.5*g,w=f*m-f*v;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+b*o[c+A]+R*o[l+A]+w*o[d+A];return r}},El=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Al=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends fi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],p=f*h+g*2,b=d[p],R=d[p+1],w=e*h+g*2,A=u[w],E=u[w+1],x=d0(i,t,b,A,s);r[g]=Zp(x,v,R,E,m)}return r}};function Zp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function u0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function d0(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Zp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=u0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),bo(e.settings)&&(i.settings={inTangents:as(e.settings.inTangents,Array),outTangents:as(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break;case Du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return al;case this.InterpolantFactoryMethodBezier:return Du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;bo(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;bo(this.settings)&&(ip(this.settings.inTangents,e),ip(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&b_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===al,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function np(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ip(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ls;var ki=class extends In{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ps;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};Vo.prototype.ValueTypeName="color";var zi=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};zi.prototype.ValueTypeName="number";var Cl=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hi=class extends In{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends In{constructor(e,t,i){super(e,t,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ps;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};hs.prototype.ValueTypeName="vector";var Wo=class{constructor(e="",t=-1,i=[],s=Np){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=_i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(f0(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(In.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=l0(l);l=tp(l,1,u),c=tp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function h0(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zi;case"vector":case"vector2":case"vector3":case"vector4":return hs;case"color":return Vo;case"quaternion":return Hi;case"bool":case"boolean":return ki;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function f0(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=h0(n.type);if(n.times===void 0){let i=[],s=[];c0(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),bo(n.settings)&&(t.settings={inTangents:as(n.settings.inTangents,Float32Array),outTangents:as(n.settings.outTangents,Float32Array)}),t}var ui={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(sp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!sp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function sp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Il=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new Il,pi=class{constructor(e){this.manager=e!==void 0?e:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},Bu=class extends Error{constructor(e,t){super(e),this.response=t}},Pr=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:i,onError:s});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ni[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,v=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:R,value:w})=>{if(R)p.close();else{v+=w.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let E=0,x=u.length;E<x;E++){let T=u[E];T.onProgress&&T.onProgress(A)}p.enqueue(w),b()}},R=>{p.error(R)})}}});return new Response(m)}else throw new Bu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ui.add(`file:${e}`,c);let u=Ni[e];delete Ni[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ni[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ni[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,Pl=class extends pi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ui.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=hr.get(o);d===void 0&&(d=[],hr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=yr("img");function l(){u(),t&&t(this);let d=hr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),ui.remove(`image:${e}`);let h=hr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ui.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Xo=class extends pi{constructor(e){super(e)}load(e,t,i,s){let r=new qt,o=new Pl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Bs=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qo=class extends Bs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Iu=new Xe,rp=new z,op=new z,Lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(rp),op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(op),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Iu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rl=new z,ol=new xn,ci=new z,Yo=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rl,ol,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,ol,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(rl,ol,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,ol,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new z,ap=new Ge,lp=new Ge,Vt=class extends Yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,ap,lp),t.subVectors(lp,ap)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ku=class extends Lr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ko=class extends Bs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ku}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zu=class extends Lr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},Zo=class extends Bs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ks=class extends Yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hu=class extends Lr{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pu=new WeakMap,Jo=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ui.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Pu.has(o)===!0?(s&&s(Pu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ui.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Pu.set(l,c),ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ui.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=-90,pr=1,Dr=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(fr,pr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(fr,pr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(fr,pr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(fr,pr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(fr,pr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(fr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ll=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Md="\\[\\]\\.:\\/",p0=new RegExp("["+Md+"]","g"),bd="[^"+Md+"]",m0="[^"+Md.replace("\\.","")+"]",g0=/((?:WC+[\/:])*)/.source.replace("WC",bd),_0=/(WCOD+)?/.source.replace("WCOD",m0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bd),y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bd),v0=new RegExp("^"+g0+_0+x0+y0+"$"),M0=["material","materials","bones","map"],Gu=class{constructor(e,t,i){let s=i||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p0,"")}static parseTrackName(e){let t=v0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);M0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Gu;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uw=new Float32Array(1);var cp=new Xe,$o=class{constructor(e,t,i=0,s=1/0){this.ray=new cs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(e,t=!0,i=[]){return Vu(e,this,i,t),i.sort(up),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Vu(e[s],this,i,t);return i.sort(up),i}};function up(n,e){return n.distance-e.distance}function Vu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Vu(r[o],e,t,!0)}}var Wu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Sd(n,e,t,i){let s=b0(i);switch(t){case ld:return n*e;case kl:return n*e/s.components*s.byteLength;case zl:return n*e/s.components*s.byteLength;case ps:return n*e*2/s.components*s.byteLength;case Hl:return n*e*2/s.components*s.byteLength;case cd:return n*e*3/s.components*s.byteLength;case Yn:return n*e*4/s.components*s.byteLength;case Gl:return n*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(n,16)*Math.max(e,8)/4;case Vl:case Xl:return Math.max(n,8)*Math.max(e,8)/2;case Yl:case Kl:case Jl:case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zl:case ra:case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oa:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b0(n){switch(n){case Pn:case sd:return{byteLength:1,components:1};case kr:case rd:case si:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case ii:case Fl:case Bn:return{byteLength:4,components:1};case od:case ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function w0(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gx=`#ifdef USE_ENVMAP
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
#endif`,_x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,bx=`uniform sampler2D dfgLUT;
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
}`,Sx=`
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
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
#endif`,Kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cy=`float getShadowMask() {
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
}`,uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,my=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ty=`uniform sampler2D t2D;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform float backgroundBlurriness;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Py=`#if DEPTH_PACKING == 3200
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`#define DISTANCE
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`uniform float scale;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,ky=`uniform vec3 diffuse;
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
}`,zy=`#define LAMBERT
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
}`,Hy=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Vy=`#define MATCAP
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,Ky=`#define STANDARD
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
}`,Zy=`#define STANDARD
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
}`,Jy=`#define TOON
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
}`,$y=`#define TOON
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
}`,jy=`uniform float size;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:T0,alphahash_pars_fragment:E0,alphamap_fragment:A0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:I0,aomap_fragment:P0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:N0,begin_vertex:U0,beginnormal_vertex:F0,bsdfs:O0,iridescence_fragment:B0,bumpmap_pars_fragment:k0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:V0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:q0,color_vertex:Y0,common:K0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:$0,emissivemap_fragment:j0,emissivemap_pars_fragment:Q0,colorspace_fragment:ex,colorspace_pars_fragment:tx,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ox,fog_vertex:ax,fog_pars_vertex:lx,fog_fragment:cx,fog_pars_fragment:ux,gradientmap_pars_fragment:dx,lightmap_pars_fragment:hx,lights_lambert_fragment:fx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:_x,lights_toon_pars_fragment:xx,lights_phong_fragment:yx,lights_phong_pars_fragment:vx,lights_physical_fragment:Mx,lights_physical_pars_fragment:bx,lights_fragment_begin:Sx,lights_fragment_maps:wx,lights_fragment_end:Tx,lightprobes_pars_fragment:Ex,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Ix,map_fragment:Px,map_pars_fragment:Lx,map_particle_fragment:Dx,map_particle_pars_fragment:Nx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:kx,morphtarget_pars_vertex:zx,morphtarget_vertex:Hx,normal_fragment_begin:Gx,normal_fragment_maps:Vx,normal_pars_fragment:Wx,normal_pars_vertex:Xx,normal_vertex:qx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:Kx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:$x,opaque_fragment:jx,packing:Qx,premultiplied_alpha_fragment:ey,project_vertex:ty,dithering_fragment:ny,dithering_pars_fragment:iy,roughnessmap_fragment:sy,roughnessmap_pars_fragment:ry,shadowmap_pars_fragment:oy,shadowmap_pars_vertex:ay,shadowmap_vertex:ly,shadowmask_pars_fragment:cy,skinbase_vertex:uy,skinning_pars_vertex:dy,skinning_vertex:hy,skinnormal_vertex:fy,specularmap_fragment:py,specularmap_pars_fragment:my,tonemapping_fragment:gy,tonemapping_pars_fragment:_y,transmission_fragment:xy,transmission_pars_fragment:yy,uv_pars_fragment:vy,uv_pars_vertex:My,uv_vertex:by,worldpos_vertex:Sy,background_vert:wy,background_frag:Ty,backgroundCube_vert:Ey,backgroundCube_frag:Ay,cube_vert:Ry,cube_frag:Cy,depth_vert:Iy,depth_frag:Py,distance_vert:Ly,distance_frag:Dy,equirect_vert:Ny,equirect_frag:Uy,linedashed_vert:Fy,linedashed_frag:Oy,meshbasic_vert:By,meshbasic_frag:ky,meshlambert_vert:zy,meshlambert_frag:Hy,meshmatcap_vert:Gy,meshmatcap_frag:Vy,meshnormal_vert:Wy,meshnormal_frag:Xy,meshphong_vert:qy,meshphong_frag:Yy,meshphysical_vert:Ky,meshphysical_frag:Zy,meshtoon_vert:Jy,meshtoon_frag:$y,points_vert:jy,points_frag:Qy,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},Se={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},yi={basic:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:hn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:hn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:hn([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:hn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:hn([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:hn([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:hn([Se.common,Se.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:hn([Se.lights,Se.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};yi.physical={uniforms:hn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Mc={r:0,b:0,g:0},sv=new Xe,ym=new Ve;ym.set(-1,0,0,0,1,0,0,0,1);function rv(n,e,t,i,s,r){let o=new Te(0),a=s===!0?0:1,l,c,u=null,d=0,h=null;function f(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){let w=b.backgroundBlurriness>0;R=e.get(R,w)}return R}function g(b){let R=!1,w=f(b);w===null?m(o,a):w&&w.isColor&&(m(w,1),R=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,R){let w=f(R);w&&w.isCubeTexture?(c===void 0&&(c=new ft(new ti(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Xs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(R.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ym),c.material.toneMapped=Je.getTransfer(w.colorSpace)!==at,(u!==w||d!==w.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ft(new Os(2,2),new Rn({name:"BackgroundMaterial",uniforms:Xs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Je.getTransfer(w.colorSpace)!==at,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,R){b.getRGB(Mc,vd(n)),t.buffers.color.setClear(Mc.r,Mc.g,Mc.b,R,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,R=1){o.set(b),a=R,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:g,addToRenderList:v,dispose:p}}function ov(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(D,H,q,N,Z){let Q=!1,K=d(D,N,q,H);r!==K&&(r=K,c(r.object)),Q=f(D,N,q,Z),Q&&g(D,N,q,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,w(D,H,q,N),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,H,q,N){let Z=N.wireframe===!0,Q=i[H.id];Q===void 0&&(Q={},i[H.id]=Q);let K=D.isInstancedMesh===!0?D.id:0,le=Q[K];le===void 0&&(le={},Q[K]=le);let J=le[q.id];J===void 0&&(J={},le[q.id]=J);let se=J[Z];return se===void 0&&(se=h(l()),J[Z]=se),se}function h(D){let H=[],q=[],N=[];for(let Z=0;Z<t;Z++)H[Z]=0,q[Z]=0,N[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:q,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,H,q,N){let Z=r.attributes,Q=H.attributes,K=0,le=q.getAttributes();for(let J in le)if(le[J].location>=0){let oe=Z[J],Le=Q[J];if(Le===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Le=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Le=D.instanceColor)),oe===void 0||oe.attribute!==Le||Le&&oe.data!==Le.data)return!0;K++}return r.attributesNum!==K||r.index!==N}function g(D,H,q,N){let Z={},Q=H.attributes,K=0,le=q.getAttributes();for(let J in le)if(le[J].location>=0){let oe=Q[J];oe===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let Le={};Le.attribute=oe,oe&&oe.data&&(Le.data=oe.data),Z[J]=Le,K++}r.attributes=Z,r.attributesNum=K,r.index=N}function v(){let D=r.newAttributes;for(let H=0,q=D.length;H<q;H++)D[H]=0}function m(D){p(D,0)}function p(D,H){let q=r.newAttributes,N=r.enabledAttributes,Z=r.attributeDivisors;q[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),Z[D]!==H&&(n.vertexAttribDivisor(D,H),Z[D]=H)}function b(){let D=r.newAttributes,H=r.enabledAttributes;for(let q=0,N=H.length;q<N;q++)H[q]!==D[q]&&(n.disableVertexAttribArray(q),H[q]=0)}function R(D,H,q,N,Z,Q,K){K===!0?n.vertexAttribIPointer(D,H,q,Z,Q):n.vertexAttribPointer(D,H,q,N,Z,Q)}function w(D,H,q,N){v();let Z=N.attributes,Q=q.getAttributes(),K=H.defaultAttributeValues;for(let le in Q){let J=Q[le];if(J.location>=0){let se=Z[le];if(se===void 0&&(le==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),le==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),se!==void 0){let oe=se.normalized,Le=se.itemSize,ze=e.get(se);if(ze===void 0)continue;let ee=ze.buffer,Me=ze.type,Ae=ze.bytesPerElement,Ue=Me===n.INT||Me===n.UNSIGNED_INT||se.gpuType===Fl;if(se.isInterleavedBufferAttribute){let fe=se.data,He=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ct=se.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Be=0;Be<J.locationSize;Be++)p(J.location+Be,fe.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Be=0;Be<J.locationSize;Be++)m(J.location+Be);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Be=0;Be<J.locationSize;Be++)R(J.location+Be,Le/J.locationSize,Me,oe,He*Ae,(Ct+Le/J.locationSize*Be)*Ae,Ue)}else{if(se.isInstancedBufferAttribute){for(let fe=0;fe<J.locationSize;fe++)p(J.location+fe,se.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let fe=0;fe<J.locationSize;fe++)m(J.location+fe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let fe=0;fe<J.locationSize;fe++)R(J.location+fe,Le/J.locationSize,Me,oe,Le*Ae,Le/J.locationSize*fe*Ae,Ue)}}else if(K!==void 0){let oe=K[le];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(J.location,oe);break;case 3:n.vertexAttrib3fv(J.location,oe);break;case 4:n.vertexAttrib4fv(J.location,oe);break;default:n.vertexAttrib1fv(J.location,oe)}}}}b()}function A(){I();for(let D in i){let H=i[D];for(let q in H){let N=H[q];for(let Z in N){let Q=N[Z];for(let K in Q)u(Q[K].object),delete Q[K];delete N[Z]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let H=i[D.id];for(let q in H){let N=H[q];for(let Z in N){let Q=N[Z];for(let K in Q)u(Q[K].object),delete Q[K];delete N[Z]}}delete i[D.id]}function x(D){for(let H in i){let q=i[H];for(let N in q){let Z=q[N];if(Z[D.id]===void 0)continue;let Q=Z[D.id];for(let K in Q)u(Q[K].object),delete Q[K];delete Z[D.id]}}}function T(D){for(let H in i){let q=i[H],N=D.isInstancedMesh===!0?D.id:0,Z=q[N];if(Z!==void 0){for(let Q in Z){let K=Z[Q];for(let le in K)u(K[le].object),delete K[le];delete Z[Q]}delete q[N],Object.keys(q).length===0&&delete i[H]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function av(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Yn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==Bn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:w,maxSamples:A,samples:E}}function cv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ei,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let b=r?0:i,R=b*4,w=p.clippingState||null;l.value=w,w=u(g,h,R,f);for(let A=0;A!==R;++A)w[A]=t[A];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,w=f;R!==v;++R,w+=4)o.copy(d[R]).applyMatrix4(b,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var ua=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:zs});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=Xt),new Dr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},$p=256,uv=3,dv=20,vm=256,Mm=16,hv=3,fv=new z,pv=new Te,Sc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new ft(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=fv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(pv));let m=new Dr(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($p,_d(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===Or?this._setSize(e.image.length===0?$p:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=jp(e,!1,!1),i=Math.log2(e)-uv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gs||e.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=em()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-hv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(vm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_v());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function jp(n,e,t){return new ua(n,{minFilter:qn,generateMipmaps:e,type:si,colorSpace:_n,depthBuffer:t})}function da(n,e,t){return new Rn({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Yt,blending:zs,depthTest:!1,depthWrite:!1})}function mv(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vm}u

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
	`)}function gv(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mm}},`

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
	`)}function _v(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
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
	`)}function Qp(){return da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function em(){return da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Dl||f===Nl)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new ua(g.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Dl||f===Nl,v=f===Gs||f===Or;if(g||v){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Sc(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return g&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new Sc(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Dl?h.mapping=Gs:f===Nl&&(h.mapping=Or),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function yv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Is("WebGLRenderer: "+i+" extension not supported."),s}}}function vv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=v!==null?v.array.length:m.array.length/3-1,R=m.count>=65535?Po:Io,w=new R(Math.ceil(b/3)*6,1),A=w.array;if(v!==null){let x=v.array;p=v.version;for(let T=0,I=0;T<b;T+=3){let C=x[T+0],D=x[T+1],H=x[T+2];A[I++]=C,A[I++]=D,A[I++]=D,A[I++]=H,A[I++]=H,A[I++]=C}}else{p=m.version;for(let x=0,T=0;x<b;x+=3){let I=x+0,C=x+1,D=x+2;A[T++]=I,A[T++]=C,A[T++]=C,A[T++]=D,A[T++]=D,A[T++]=I}}w.version=p;let E=r.get(g);E&&e.remove(E),r.set(g,w)}function h(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Mv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sv(n,e,t){let i=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let I=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],R=0;f===!0&&(R=1),g===!0&&(R=2),v===!0&&(R=3);let w=a.attributes.position.count*R,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let E=new Float32Array(w*A*4*d),x=new Ao(E,w,A,d);x.type=Bn,x.needsUpdate=!0;let T=R*4;for(let C=0;C<d;C++){let D=m[C],H=p[C],q=b[C],N=w*A*4*C;for(let Z=0;Z<D.count;Z++){let Q=Z*T;f===!0&&(s.fromBufferAttribute(D,Z),E[N+Q+0]=s.x,E[N+Q+1]=s.y,E[N+Q+2]=s.z,E[N+Q+3]=0),g===!0&&(s.fromBufferAttribute(H,Z),E[N+Q+4]=s.x,E[N+Q+5]=s.y,E[N+Q+6]=s.z,E[N+Q+7]=0),v===!0&&(s.fromBufferAttribute(q,Z),E[N+Q+8]=s.x,E[N+Q+9]=s.y,E[N+Q+10]=s.z,E[N+Q+11]=q.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new Ge(w,A)},i.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function wv(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Tv={[$u]:"LINEAR_TONE_MAPPING",[ju]:"REINHARD_TONE_MAPPING",[Qu]:"CINEON_TONE_MAPPING",[ea]:"ACES_FILMIC_TONE_MAPPING",[td]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[ed]:"CUSTOM_TONE_MAPPING"};function Ev(n,e,t,i,s,r){let o=new Fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new zt;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let d=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(u,d),f=new ks(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,b=null,R=[],w=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let x=0;x<R.length;x++){let T=R[x];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){R=A,w=R.length>0&&R[0].isRenderPass===!0;let E=o.width,x=o.height;R.length>0&&a===null&&(a=new Fn(E,x,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(E,x,{type:si,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&R.some(I=>I.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Bi(E,x),r===!0&&(c.format=Wi,c.type=Ws)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let I=0;I<R.length;I++){let C=R[I];C.setSize&&C.setSize(E,x),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,E){if(m||A.toneMapping===gi&&R.length===0)return!1;if(b=E,E!==null){let x=E.width,T=E.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return w===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=gi,!0},this.hasRenderPass=function(){return w},this.end=function(A,E){A.toneMapping=p,m=!0;let x=o,T=a;for(let I=0;I<R.length;I++){let C=R[I];C.enabled!==!1&&(C.render(A,T,x,E),C.needsSwap!==!1&&(x=T,T=T===a?l:a))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,d.defines={},Je.getTransfer(g)===at&&(d.defines.SRGB_TRANSFER="");let I=Tv[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(b),A.render(h,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bm=new qt,Sm=new Bi(1,1),wm=new Bo(1),Tm=new Ao,Em=new xl,Am=new Oo,tm=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function Vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tc(n,e){let t=nm[e];t===void 0&&(t=new Int32Array(e),nm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Av(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function Pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;rm.set(i),n.uniformMatrix2fv(this.addr,!1,rm),Zt(t,i)}}function Lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;sm.set(i),n.uniformMatrix3fv(this.addr,!1,sm),Zt(t,i)}}function Dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;im.set(i),n.uniformMatrix4fv(this.addr,!1,im),Zt(t,i)}}function Nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function Bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function Ec(n){return n.version===0&&(n.compareFunction=fd,n.needsUpdate=!0),n}function Gv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ec(Sm):r=bm,t.setTexture2D(e||r,s)}function Vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Em,s)}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ec(wm):r=Am,t.setTextureCube(e||r,s)}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Tm,s)}function qv(n){switch(n){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Iv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return kv;case 36295:return zv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Yv(n,e){n.uniform1fv(this.addr,e)}function Kv(n,e){let t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Zv(n,e){let t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function Jv(n,e){let t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function $v(n,e){let t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jv(n,e){let t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qv(n,e){let t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function eM(n,e){n.uniform1iv(this.addr,e)}function tM(n,e){n.uniform2iv(this.addr,e)}function nM(n,e){n.uniform3iv(this.addr,e)}function iM(n,e){n.uniform4iv(this.addr,e)}function sM(n,e){n.uniform1uiv(this.addr,e)}function rM(n,e){n.uniform2uiv(this.addr,e)}function oM(n,e){n.uniform3uiv(this.addr,e)}function aM(n,e){n.uniform4uiv(this.addr,e)}function lM(n,e,t){let i=this.cache,s=e.length,r=Tc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ec(Sm):o=bm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function cM(n,e,t){let i=this.cache,s=e.length,r=Tc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Em,r[o])}function uM(n,e,t){let i=this.cache,s=e.length,r=Tc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ec(wm):o=Am;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function dM(n,e,t){let i=this.cache,s=e.length,r=Tc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Tm,r[o])}function hM(n){switch(n){case 5126:return Yv;case 35664:return Kv;case 35665:return Zv;case 35666:return Jv;case 35674:return $v;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return dM}}var Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qv(t.type)}},Ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hM(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},wd=/(\w+)(\])?(\[|\.)?/g;function om(n,e){n.seq.push(e),n.map[e.id]=e}function fM(n,e,t){let i=n.name,s=i.length;for(wd.lastIndex=0;;){let r=wd.exec(i),o=wd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){om(t,c===void 0?new Ed(a,n,e):new Ad(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Rd(a),om(t,d)),t=d}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);fM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function am(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var pM=37297,mM=0;function gM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var lm=new Ve;function _M(n){Je._getMatrix(lm,Je.workingColorSpace,n);let e=`mat3( ${lm.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case To:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+gM(n.getShaderSource(e),a)}else return r}function xM(n,e){let t=_M(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yM={[$u]:"Linear",[ju]:"Reinhard",[Qu]:"Cineon",[ea]:"ACESFilmic",[td]:"AgX",[nd]:"Neutral",[ed]:"Custom"};function vM(n,e){let t=yM[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new z;function MM(){Je.getLuminanceCoefficients(bc);let n=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function SM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ca(n){return n!==""}function um(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(n){return n.replace(TM,EM)}function EM(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cd(t)}var AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(n){return n.replace(AM,RM)}function RM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var CM={[jo]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function IM(n){return CM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[Or]:"ENVMAP_MODE_REFRACTION"};function LM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DM={[Qo]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Lp]:"ENVMAP_BLENDING_ADD"};function NM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":DM[n.combine]||"ENVMAP_BLENDING_NONE"}function UM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=IM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=LM(t),d=NM(t),h=bM(t),f=SM(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ca).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ca).join(`
`),m.length>0&&(m+=`
`)):(v=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),m=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==gi?vM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,xM("linearToOutputTexel",t.outputColorSpace),MM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=Cd(o),o=um(o,t),o=dm(o,t),a=Cd(a),a=um(a,t),a=dm(a,t),o=hm(o),a=hm(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+v+o,R=p+m+a,w=am(s,s.VERTEX_SHADER,b),A=am(s,s.FRAGMENT_SHADER,R);s.attachShader(g,w),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(w)||"",q=s.getShaderInfoLog(A)||"",N=D.trim(),Z=H.trim(),Q=q.trim(),K=!0,le=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,A);else{let J=cm(s,w,"vertex"),se=cm(s,A,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+J+`
`+se)}else N!==""?Ne("WebGLProgram: Program Info Log:",N):(Z===""||Q==="")&&(le=!1);le&&(C.diagnostics={runnable:K,programLog:N,vertexShader:{log:Z,prefix:v},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(w),s.deleteShader(A),x=new Gr(s,g),T=wM(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,pM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}var FM=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pd(e),t.set(e,i)),i}},Pd=class{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}};function OM(n){return n===ps||n===ra||n===oa}function BM(n,e,t,i,s,r){let o=new br,a=new Id,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,I,C,D,H){let q=C.fog,N=D.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=e.get(x.envMap||Z,Q),le=h[x.type],J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let se=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,oe=se!==void 0?se.length:0,Le=0;N.morphAttributes.position!==void 0&&(Le=1),N.morphAttributes.normal!==void 0&&(Le=2),N.morphAttributes.color!==void 0&&(Le=3);let ze,ee,Me,Ae;if(le){let be=yi[le];ze=be.vertexShader,ee=be.fragmentShader}else{ze=x.vertexShader,ee=x.fragmentShader;let be=a.getVertexShaderStage(x),ct=a.getFragmentShaderStage(x);a.update(x,be,ct),Me=be.id,Ae=ct.id}let Ue=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,Be=!!x.map,rt=!!x.matcap,lt=!!K,je=lt&&K.isPMREMTexture===!0,It=!!x.aoMap,Pt=!!x.lightMap,on=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,zn=!!x.displacementMap,Lt=!!x.emissiveMap,pn=!!x.metalnessMap,wn=!!x.roughnessMap,jt=x.anisotropy>0,k=x.clearcoat>0,Tn=x.diffuseRoughness>0,mt=x.dispersion>0,gt=x.retroreflectivity>0,ye=x.iridescence>0,U=x.sheen>0,S=x.transmission>0,B=jt&&!!x.anisotropyMap,y=k&&!!x.clearcoatMap,_=k&&!!x.clearcoatNormalMap,P=k&&!!x.clearcoatRoughnessMap,G=Tn&&!!x.diffuseRoughnessMap,W=ye&&!!x.iridescenceMap,ie=ye&&!!x.iridescenceThicknessMap,ue=U&&!!x.sheenColorMap,j=U&&!!x.sheenRoughnessMap,te=!!x.specularMap,ge=!!x.specularColorMap,L=!!x.specularIntensityMap,ne=S&&!!x.transmissionMap,$=S&&!!x.thicknessMap,_e=!!x.gradientMap,pe=!!x.alphaMap,me=x.alphaTest>0,Fe=!!x.alphaHash,Ke=!!x.extensions,de=gi;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(de=n.toneMapping);let Oe=je?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Ye={shaderID:le,shaderType:x.type,shaderName:x.name,vertexShader:ze,fragmentShader:ee,defines:x.defines,customVertexShaderID:Me,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:rt,envMap:lt,envMapMode:lt&&K.mapping,envMapPMREM:je,envMapMaxLod:je?Oe.length-1:null,envMapSize:je?Oe[0].width:null,aoMap:It,lightMap:Pt,bumpMap:on,normalMap:vt,displacementMap:zn,emissiveMap:Lt,normalMapObjectSpace:vt&&x.normalMapType===Fp,normalMapTangentSpace:vt&&x.normalMapType===Hr,packedNormalMap:vt&&x.normalMapType===Hr&&OM(x.normalMap.format),metalnessMap:pn,roughnessMap:wn,anisotropy:jt,anisotropyMap:B,clearcoat:k,clearcoatMap:y,clearcoatNormalMap:_,clearcoatRoughnessMap:P,diffuseRoughness:Tn,diffuseRoughnessMap:G,dispersion:mt,retroreflection:gt,iridescence:ye,iridescenceMap:W,iridescenceThicknessMap:ie,sheen:U,sheenColorMap:ue,sheenRoughnessMap:j,specularMap:te,specularColorMap:ge,specularIntensityMap:L,transmission:S,transmissionMap:ne,thicknessMap:$,gradientMap:_e,opaque:x.transparent===!1&&x.blending===Fr&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:me,alphaHash:Fe,combine:x.combine,mapUv:Be&&f(x.map.channel),aoMapUv:It&&f(x.aoMap.channel),lightMapUv:Pt&&f(x.lightMap.channel),bumpMapUv:on&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:zn&&f(x.displacementMap.channel),emissiveMapUv:Lt&&f(x.emissiveMap.channel),metalnessMapUv:pn&&f(x.metalnessMap.channel),roughnessMapUv:wn&&f(x.roughnessMap.channel),anisotropyMapUv:B&&f(x.anisotropyMap.channel),clearcoatMapUv:y&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:W&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:ne&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:pe&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(vt||jt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Be||pe),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Le,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:H.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&Je.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&Je.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xn,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let T=h[x.type],I;if(T){let C=yi[T];I=Kp.clone(C.uniforms)}else I=x.uniforms;return I}function R(x,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new UM(n,T,x,s),c.push(I),u.set(T,I)),I}function w(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:E}}function kM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,v,m,p){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:p},n[e]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=g,b.materialVariant=o(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=m,b.group=p),e++,b}function l(h,f,g,v,m,p,b){b.reversedDepth===!0&&(m=-m);let R=a(h,f,g,v,m,p);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):t.push(R)}function c(h,f,g,v,m,p){let b=a(h,f,g,v,m,p);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function u(h,f){t.length>1&&t.sort(h||zM),i.length>1&&i.sort(f||pm),s.length>1&&s.sort(f||pm)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function HM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new mm,n.set(i,[o])):s>=r.length?(o=new mm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function GM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Te};break;case"SpotLight":t={position:new z,direction:new z,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function VM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var WM=0;function XM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qM(n){let e=new GM,t=VM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Xe,o=new Xe;function a(c){let u=0,d=0,h=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,R=0,w=0,A=0,E=0,x=0,T=0,I=0,C=0;c.sort(XM);for(let H=0,q=c.length;H<q;H++){let N=c[H],Z=N.color,Q=N.intensity,K=N.distance,le=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ps?le=N.shadow.map.texture:le=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=Z.r*Q,d+=Z.g*Q,h+=Z.b*Q;else if(N.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(N.sh.coefficients[J],Q);C++}else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let se=N.shadow,oe=t.get(N);oe.shadowIntensity=se.intensity,oe.shadowBias=se.bias,oe.shadowNormalBias=se.normalBias,oe.shadowRadius=se.radius,oe.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[g]=oe,i.sunShadowMap[g]=le;let Le=se.getViewportCount();for(let ze=0;ze<Le;ze++)i.sunShadowMatrix[v+ze]=se.getMatrix(ze),i.sunShadowCascade[v+ze]=se._cascadeData[ze];v+=Le,g++}i.sun[f]=J,f++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let se=N.shadow,oe=t.get(N);oe.shadowIntensity=se.intensity,oe.shadowBias=se.bias,oe.shadowNormalBias=se.normalBias,oe.shadowRadius=se.radius,oe.shadowMapSize=se.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=le,i.directionalShadowMatrix[m]=N.shadow.matrix,A++}i.directional[m]=J,m++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(Z).multiplyScalar(Q),J.distance=K,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[b]=J;let se=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,se.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[b]=se.matrix,N.castShadow){let oe=t.get(N);oe.shadowIntensity=se.intensity,oe.shadowBias=se.bias,oe.shadowNormalBias=se.normalBias,oe.shadowRadius=se.radius,oe.shadowMapSize=se.mapSize,i.spotShadow[b]=oe,i.spotShadowMap[b]=le,x++}b++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(Z).multiplyScalar(Q),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),i.rectArea[R]=J,R++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let se=N.shadow,oe=t.get(N);oe.shadowIntensity=se.intensity,oe.shadowBias=se.bias,oe.shadowNormalBias=se.normalBias,oe.shadowRadius=se.radius,oe.shadowMapSize=se.mapSize,oe.shadowCameraNear=se.camera.near,oe.shadowCameraFar=se.camera.far,i.pointShadow[p]=oe,i.pointShadowMap[p]=le,i.pointShadowMatrix[p]=N.shadow.matrix,E++}i.point[p]=J,p++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(Q),J.groundColor.copy(N.groundColor).multiplyScalar(Q),i.hemi[w]=J,w++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==b||D.rectAreaLength!==R||D.hemiLength!==w||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==T||D.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=R,i.point.length=p,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=b,D.rectAreaLength=R,D.hemiLength=w,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=T,D.numLightProbes=C,i.version=WM++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let w=c[b];if(w.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),d++}else if(w.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(w.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function gm(n){let e=new qM(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function YM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gm(n),e.set(s,[a])):r>=o.length?(a=new gm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`,JM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],$M=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],_m=new Xe,la=new z,Td=new z;function jM(n,e,t){let i=new us,s=new Ge,r=new Ge,o=new ut,a=new Sl,l=new wl,c={},u=t.maxTextureSize,d={[mi]:Yt,[Yt]:mi,[Xn]:Xn},h=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:KM,fragmentShader:ZM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new zt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ft(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let p=this.type;this.render=function(E,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Nr&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(zs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let q=p!==this.type;q&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(Z=>Z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,Z=E.length;N<Z;N++){let Q=E[N],K=Q.shadow;if(K===void 0){Ne("WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let le=K.getFrameExtents();s.multiply(le),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,K.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=J,K.map===null||q===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ur){if(Q.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Fn(s.x,s.y,{format:ps,type:si,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),K.map.texture.name=Q.name+".shadowMap",K.map.depthTexture=new Bi(s.x,s.y,Bn),K.map.depthTexture.name=Q.name+".shadowMapDepth",K.map.depthTexture.format=Fi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Nt,K.map.depthTexture.magFilter=Nt}else Q.isPointLight?(K.map=new ua(s.x),K.map.depthTexture=new Bo(s.x,ii)):(K.map=new Fn(s.x,s.y),K.map.depthTexture=new Bi(s.x,s.y,ii)),K.map.depthTexture.name=Q.name+".shadowMap",K.map.depthTexture.format=Fi,this.type===jo?(K.map.depthTexture.compareFunction=J?hd:dd,K.map.depthTexture.minFilter=Xt,K.map.depthTexture.magFilter=Xt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Nt,K.map.depthTexture.magFilter=Nt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let se=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();Q.isPointLight!==!0&&K.updateMatrices(Q,T);let oe=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:T.layers;for(let Le=0;Le<se;Le++){let ze=K.getCamera(Le);if(Q.isPointLight){let ee=K.camera,Me=K.matrix,Ae=Q.distance||ee.far;Ae!==ee.far&&(ee.far=Ae,ee.updateProjectionMatrix()),la.setFromMatrixPosition(Q.matrixWorld),ee.position.copy(la),Td.copy(ee.position),Td.add(JM[Le]),ee.up.copy($M[Le]),ee.lookAt(Td),ee.updateMatrixWorld(),Me.makeTranslation(-la.x,-la.y,-la.z),_m.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),K._frustum.setFromProjectionMatrix(_m,ee.coordinateSystem,ee.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(K.map),n.clear());let ee=K.getViewport(Le);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),H.viewport(o)}i=K.getFrustum(Le),w(x,T,ze,Q,oe,this.type)}K.isPointLightShadow!==!0&&this.type===Ur&&b(K,T),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,D)};function b(E,x){let T=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Fn(s.x,s.y,{format:ps,type:si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,T,h,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,T,f,v,null)}function R(E,x,T,I){let C=null,D=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=C.uuid,q=x.uuid,N=c[H];N===void 0&&(N={},c[H]=N);let Z=N[q];Z===void 0&&(Z=C.clone(),N[q]=Z,x.addEventListener("dispose",A)),C=Z}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Ur?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=n.properties.get(C);H.light=T}return C}function w(E,x,T,I,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Ur)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let N=e.update(E),Z=E.material;if(Array.isArray(Z)){let Q=N.groups;for(let K=0,le=Q.length;K<le;K++){let J=Q[K],se=Z[J.materialIndex];if(se&&se.visible){let oe=R(E,se,I,D);E.onBeforeShadow(n,E,x,T,N,oe,J),n.renderBufferDirect(T,null,N,oe,E,J),E.onAfterShadow(n,E,x,T,N,oe,J)}}}else if(Z.visible){let Q=R(E,Z,I,D);E.onBeforeShadow(n,E,x,T,N,Q,null),n.renderBufferDirect(T,null,N,Q,E,null),E.onAfterShadow(n,E,x,T,N,Q,null)}}let q=E.children;for(let N=0,Z=q.length;N<Z;N++)w(q[N],x,T,I,C,D)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],C=E.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function QM(n,e){function t(){let L=!1,ne=new ut,$=null,_e=new ut(0,0,0,0);return{setMask:function(pe){$!==pe&&!L&&(n.colorMask(pe,pe,pe,pe),$=pe)},setLocked:function(pe){L=pe},setClear:function(pe,me,Fe,Ke,de){de===!0&&(pe*=Ke,me*=Ke,Fe*=Ke),ne.set(pe,me,Fe,Ke),_e.equals(ne)===!1&&(n.clearColor(pe,me,Fe,Ke),_e.copy(ne))},reset:function(){L=!1,$=null,_e.set(-1,0,0,0)}}}function i(){let L=!1,ne=!1,$=null,_e=null,pe=null;return{setReversed:function(me){if(ne!==me){let Fe=e.get("EXT_clip_control");me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ne=me;let Ke=pe;pe=null,this.setClear(Ke)}},getReversed:function(){return ne},setTest:function(me){me?fe(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(me){$!==me&&!L&&(n.depthMask(me),$=me)},setFunc:function(me){if(ne&&(me=qp[me]),_e!==me){switch(me){case cl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=me}},setLocked:function(me){L=me},setClear:function(me){pe!==me&&(pe=me,ne&&(me=1-me),n.clearDepth(me))},reset:function(){L=!1,$=null,_e=null,pe=null,ne=!1}}}function s(){let L=!1,ne=null,$=null,_e=null,pe=null,me=null,Fe=null,Ke=null,de=null;return{setTest:function(Oe){L||(Oe?fe(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Oe){ne!==Oe&&!L&&(n.stencilMask(Oe),ne=Oe)},setFunc:function(Oe,Ye,be){($!==Oe||_e!==Ye||pe!==be)&&(n.stencilFunc(Oe,Ye,be),$=Oe,_e=Ye,pe=be)},setOp:function(Oe,Ye,be){(me!==Oe||Fe!==Ye||Ke!==be)&&(n.stencilOp(Oe,Ye,be),me=Oe,Fe=Ye,Ke=be)},setLocked:function(Oe){L=Oe},setClear:function(Oe){de!==Oe&&(n.clearStencil(Oe),de=Oe)},reset:function(){L=!1,ne=null,$=null,_e=null,pe=null,me=null,Fe=null,Ke=null,de=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,m=!1,p=null,b=null,R=null,w=null,A=null,E=null,x=null,T=new Te(0,0,0),I=0,C=!1,D=null,H=null,q=null,N=null,Z=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,le=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=le>=2);let se=null,oe={},Le=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),ee=new ut().fromArray(Le),Me=new ut().fromArray(ze);function Ae(L,ne,$,_e){let pe=new Uint8Array(4),me=n.createTexture();n.bindTexture(L,me),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<$;Fe++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ne+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return me}let Ue={};Ue[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(gr),on(!1),vt(Xu),fe(n.CULL_FACE),It(zs);function fe(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function He(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Ct(L,ne){return h[L]!==ne?(n.bindFramebuffer(L,ne),h[L]=ne,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Be(L,ne){let $=g,_e=!1;if(L){$=f.get(ne),$===void 0&&($=[],f.set(ne,$));let pe=L.textures;if($.length!==pe.length||$[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Fe=pe.length;me<Fe;me++)$[me]=n.COLOR_ATTACHMENT0+me;$.length=pe.length,_e=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,_e=!0);_e&&n.drawBuffers($)}function rt(L){return v!==L?(n.useProgram(L),v=L,!0):!1}let lt={[Hs]:n.FUNC_ADD,[pp]:n.FUNC_SUBTRACT,[mp]:n.FUNC_REVERSE_SUBTRACT};lt[gp]=n.MIN,lt[_p]=n.MAX;let je={[xp]:n.ZERO,[yp]:n.ONE,[vp]:n.SRC_COLOR,[Zu]:n.SRC_ALPHA,[Ep]:n.SRC_ALPHA_SATURATE,[wp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[Mp]:n.ONE_MINUS_SRC_COLOR,[Ju]:n.ONE_MINUS_SRC_ALPHA,[Tp]:n.ONE_MINUS_DST_COLOR,[Sp]:n.ONE_MINUS_DST_ALPHA,[Ap]:n.CONSTANT_COLOR,[Rp]:n.ONE_MINUS_CONSTANT_COLOR,[Cp]:n.CONSTANT_ALPHA,[Ip]:n.ONE_MINUS_CONSTANT_ALPHA};function It(L,ne,$,_e,pe,me,Fe,Ke,de,Oe){if(L===zs){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(fe(n.BLEND),m=!0),L!==fp){if(L!==p||Oe!==C){if((b!==Hs||A!==Hs)&&(n.blendEquation(n.FUNC_ADD),b=Hs,A=Hs),Oe)switch(L){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFunc(n.ONE,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ku:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",L);break}else switch(L){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yu:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",L);break}R=null,w=null,E=null,x=null,T.set(0,0,0),I=0,p=L,C=Oe}return}pe=pe||ne,me=me||$,Fe=Fe||_e,(ne!==b||pe!==A)&&(n.blendEquationSeparate(lt[ne],lt[pe]),b=ne,A=pe),($!==R||_e!==w||me!==E||Fe!==x)&&(n.blendFuncSeparate(je[$],je[_e],je[me],je[Fe]),R=$,w=_e,E=me,x=Fe),(Ke.equals(T)===!1||de!==I)&&(n.blendColor(Ke.r,Ke.g,Ke.b,de),T.copy(Ke),I=de),p=L,C=!1}function Pt(L,ne){L.side===Xn?He(n.CULL_FACE):fe(n.CULL_FACE);let $=L.side===Yt;ne&&($=!$),on($),L.blending===Fr&&L.transparent===!1?It(zs):It(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let _e=L.stencilWrite;a.setTest(_e),_e&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Lt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function on(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function vt(L){L!==dp?(fe(n.CULL_FACE),L!==H&&(L===Xu?n.cullFace(n.BACK):L===hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),H=L}function zn(L){L!==q&&(K&&n.lineWidth(L),q=L)}function Lt(L,ne,$){L?(fe(n.POLYGON_OFFSET_FILL),(N!==ne||Z!==$)&&(N=ne,Z=$,o.getReversed()&&(ne=-ne,$=-$),n.polygonOffset(ne,$))):He(n.POLYGON_OFFSET_FILL)}function pn(L){L?fe(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function wn(L){L===void 0&&(L=n.TEXTURE0+Q-1),se!==L&&(n.activeTexture(L),se=L)}function jt(L,ne,$){$===void 0&&(se===null?$=n.TEXTURE0+Q-1:$=se);let _e=oe[$];_e===void 0&&(_e={type:void 0,texture:void 0},oe[$]=_e),(_e.type!==L||_e.texture!==ne)&&(se!==$&&(n.activeTexture($),se=$),n.bindTexture(L,ne||Ue[L]),_e.type=L,_e.texture=ne)}function k(){let L=oe[se];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Tn(){try{n.compressedTexImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function mt(){try{n.compressedTexImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function gt(){try{n.texSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function ye(){try{n.texSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function U(){try{n.compressedTexSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function S(){try{n.compressedTexSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function B(){try{n.texStorage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function _(){try{n.texImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function P(){try{n.texImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function G(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function W(L,ne){d[L]!==ne&&(n.pixelStorei(L,ne),d[L]=ne)}function ie(L){ee.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function ue(L){Me.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Me.copy(L))}function j(L,ne){let $=c.get(ne);$===void 0&&($=new WeakMap,c.set(ne,$));let _e=$.get(L);_e===void 0&&(_e=n.getUniformBlockIndex(ne,L.name),n.uniformBlockBinding(ne,_e,_e),$.set(L,_e))}function te(L,ne,$){let pe=c.get(ne).get(L);l[pe]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,$),l[pe]=$)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},se=null,oe={},h={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,b=null,R=null,w=null,A=null,E=null,x=null,T=new Te(0,0,0),I=0,C=!1,D=null,H=null,q=null,N=null,Z=null,ee.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:He,bindFramebuffer:Ct,drawBuffers:Be,useProgram:rt,setBlending:It,setMaterial:Pt,setFlipSided:on,setCullFace:vt,setLineWidth:zn,setPolygonOffset:Lt,setScissorTest:pn,activeTexture:wn,bindTexture:jt,unbindTexture:k,compressedTexImage2D:Tn,compressedTexImage3D:mt,texImage2D:_,texImage3D:P,pixelStorei:W,getParameter:G,updateUBOMapping:j,uniformBlockBinding:te,texStorage2D:B,texStorage3D:y,texSubImage2D:gt,texSubImage3D:ye,compressedTexSubImage2D:U,compressedTexSubImage3D:S,scissor:ie,viewport:ue,reset:ge}}function eb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(y=>g.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(y,_){return m?new OffscreenCanvas(y,_):yr("canvas")}function b(y,_,P){let G=1,W=B(y);if((W.width>P||W.height>P)&&(G=P/Math.max(W.width,W.height)),G<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ie=Math.floor(G*W.width),ue=Math.floor(G*W.height);h===void 0&&(h=p(ie,ue));let j=_?p(ie,ue):h;return j.width=ie,j.height=ue,j.getContext("2d").drawImage(y,0,0,ie,ue),Ne("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+ie+"x"+ue+")."),j}else return"data"in y&&Ne("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),y;return y}function R(y){return y.generateMipmaps}function w(y){n.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(y,_,P,G,W,ie=!1){if(y!==null){if(n[y]!==void 0)return n[y];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ue;G&&(ue=e.get("EXT_texture_norm16"),ue||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===n.RED&&(P===n.FLOAT&&(j=n.R32F),P===n.HALF_FLOAT&&(j=n.R16F),P===n.UNSIGNED_BYTE&&(j=n.R8),P===n.UNSIGNED_SHORT&&ue&&(j=ue.R16_EXT),P===n.SHORT&&ue&&(j=ue.R16_SNORM_EXT)),_===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(j=n.R8UI),P===n.UNSIGNED_SHORT&&(j=n.R16UI),P===n.UNSIGNED_INT&&(j=n.R32UI),P===n.BYTE&&(j=n.R8I),P===n.SHORT&&(j=n.R16I),P===n.INT&&(j=n.R32I)),_===n.RG&&(P===n.FLOAT&&(j=n.RG32F),P===n.HALF_FLOAT&&(j=n.RG16F),P===n.UNSIGNED_BYTE&&(j=n.RG8),P===n.UNSIGNED_SHORT&&ue&&(j=ue.RG16_EXT),P===n.SHORT&&ue&&(j=ue.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(j=n.RG8UI),P===n.UNSIGNED_SHORT&&(j=n.RG16UI),P===n.UNSIGNED_INT&&(j=n.RG32UI),P===n.BYTE&&(j=n.RG8I),P===n.SHORT&&(j=n.RG16I),P===n.INT&&(j=n.RG32I)),_===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(j=n.RGB8UI),P===n.UNSIGNED_SHORT&&(j=n.RGB16UI),P===n.UNSIGNED_INT&&(j=n.RGB32UI),P===n.BYTE&&(j=n.RGB8I),P===n.SHORT&&(j=n.RGB16I),P===n.INT&&(j=n.RGB32I)),_===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),P===n.UNSIGNED_INT&&(j=n.RGBA32UI),P===n.BYTE&&(j=n.RGBA8I),P===n.SHORT&&(j=n.RGBA16I),P===n.INT&&(j=n.RGBA32I)),_===n.RGB&&(P===n.UNSIGNED_SHORT&&ue&&(j=ue.RGB16_EXT),P===n.SHORT&&ue&&(j=ue.RGB16_SNORM_EXT),P===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),_===n.RGBA){let te=ie?To:Je.getTransfer(W);P===n.FLOAT&&(j=n.RGBA32F),P===n.HALF_FLOAT&&(j=n.RGBA16F),P===n.UNSIGNED_BYTE&&(j=te===at?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT&&ue&&(j=ue.RGBA16_EXT),P===n.SHORT&&ue&&(j=ue.RGBA16_SNORM_EXT),P===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(y,_){let P;return y?_===null||_===ii||_===Ws?P=n.DEPTH24_STENCIL8:_===Bn?P=n.DEPTH32F_STENCIL8:_===kr&&(P=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ii||_===Ws?P=n.DEPTH_COMPONENT24:_===Bn?P=n.DEPTH_COMPONENT32F:_===kr&&(P=n.DEPTH_COMPONENT16),P}function T(y,_){return R(y)===!0||y.isFramebufferTexture&&y.minFilter!==Nt&&y.minFilter!==Xt?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function I(y){let _=new WeakRef(y);i.get(y).__ref=_,g.add(_),v.register(y,_,_)}function C(y){let _=i.get(y).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function D(y){q(y.target)}function H(y){N(y.target)}function q(y){y.removeEventListener("dispose",D),C(y),Q(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function N(y){y.removeEventListener("dispose",H),C(y),le(y)}function Z(){for(let y of g){let _=y.deref();_!==void 0&&(_.isRenderTarget===!0?N(_):q(_))}g.clear(),d.clear()}function Q(y){let _=i.get(y);if(_.__webglInit===void 0)return;let P=y.source,G=f.get(P);if(G){let W=G[_.__cacheKey];W.usedTimes--,W.usedTimes===0&&K(y),Object.keys(G).length===0&&f.delete(P)}i.remove(y)}function K(y){let _=i.get(y);n.deleteTexture(_.__webglTexture);let P=y.source,G=f.get(P);delete G[_.__cacheKey],o.memory.textures--}function le(y){let _=i.get(y);_.__depthDisposeCallback&&_.__depthDisposeCallback();let P=y.depthTexture;if(P&&P.renderTarget===y&&q(P),y.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let ie=0;ie<_.__webglFramebuffer[W].length;ie++)n.deleteFramebuffer(_.__webglFramebuffer[W][ie]);else n.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)n.deleteFramebuffer(_.__webglFramebuffer[W]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=y.textures;for(let W=0,ie=G.length;W<ie;W++){let ue=i.get(G[W]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(G[W])}i.remove(y)}let J=0;function se(){J=0}function oe(){return J}function Le(y){J=y}function ze(){let y=J;return y>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,y}function ee(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.mipmapsAutoUpdate),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function Me(y,_){let P=i.get(y);if(y.isVideoTexture&&U(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&P.__version!==y.version){let G=y.image;if(G===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(P,y,_);return}}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+_)}function Ae(y,_){let P=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){Pt(P,y,_);return}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+_)}function Ue(y,_){let P=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){Pt(P,y,_);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+_)}function fe(y,_){let P=i.get(y);if(y.version>0&&P.__version!==y.version){on(P,y,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+_)}let He={[Wn]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[_r]:n.MIRRORED_REPEAT},Ct={[Nt]:n.NEAREST,[Ul]:n.NEAREST_MIPMAP_NEAREST,[Vs]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[Br]:n.LINEAR_MIPMAP_NEAREST,[qn]:n.LINEAR_MIPMAP_LINEAR},Be={[Bp]:n.NEVER,[fd]:n.ALWAYS,[kp]:n.LESS,[dd]:n.LEQUAL,[zp]:n.EQUAL,[hd]:n.GEQUAL,[Hp]:n.GREATER,[Gp]:n.NOTEQUAL};function rt(y,_){if(_.type===Bn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Xt||_.magFilter===Br||_.magFilter===Vs||_.magFilter===qn||_.minFilter===Xt||_.minFilter===Br||_.minFilter===Vs||_.minFilter===qn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(y,n.TEXTURE_WRAP_S,He[_.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,He[_.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,He[_.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,Ct[_.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,Ct[_.minFilter]),_.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,Be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Nt||_.minFilter!==Vs&&_.minFilter!==qn||_.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function lt(y,_){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",D),I(_));let G=_.source,W=f.get(G);W===void 0&&(W={},f.set(G,W));let ie=ee(_);if(ie!==y.__cacheKey){W[ie]===void 0&&(W[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,P=!0),W[ie].usedTimes++;let ue=W[y.__cacheKey];ue!==void 0&&(W[y.__cacheKey].usedTimes--,ue.usedTimes===0&&K(_)),y.__cacheKey=ie,y.__webglTexture=W[ie].texture}return P}function je(y,_,P){return Math.floor(Math.floor(y/P)/_)}function It(y,_,P,G){let ie=y.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,P,G,_.data);else{ie.sort((L,ne)=>L.start-ne.start);let ue=0;for(let L=1;L<ie.length;L++){let ne=ie[ue],$=ie[L],_e=ne.start+ne.count,pe=je($.start,_.width,4),me=je(ne.start,_.width,4);$.start<=_e+1&&pe===me&&je($.start+$.count-1,_.width,4)===pe?ne.count=Math.max(ne.count,$.start+$.count-ne.start):(++ue,ie[ue]=$)}ie.length=ue+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let L=0,ne=ie.length;L<ne;L++){let $=ie[L],_e=Math.floor($.start/4),pe=Math.ceil($.count/4),me=_e%_.width,Fe=Math.floor(_e/_.width),Ke=pe,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(n.TEXTURE_2D,0,me,Fe,Ke,de,P,G,_.data)}y.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Pt(y,_,P){let G=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=n.TEXTURE_3D);let W=lt(y,_),ie=_.source;t.bindTexture(G,y.__webglTexture,n.TEXTURE0+P);let ue=i.get(ie);if(ie.version!==ue.__version||W===!0){if(t.activeTexture(n.TEXTURE0+P),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let de=Je.getPrimaries(Je.workingColorSpace),Oe=_.colorSpace===Xi?null:Je.getPrimaries(_.colorSpace),Ye=_.colorSpace===Xi||de===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let te=b(_.image,!1,s.maxTextureSize);te=S(_,te);let ge=r.convert(_.format,_.colorSpace),L=r.convert(_.type),ne=E(_.internalFormat,ge,L,_.normalized,_.colorSpace,_.isVideoTexture);rt(G,_);let $,_e=_.mipmaps,pe=_.isVideoTexture!==!0,me=ue.__version===void 0||W===!0,Fe=ie.dataReady,Ke=T(_,te);if(_.isDepthTexture)ne=x(_.format===Wi,_.type),me&&(pe?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,ge,L,null));else if(_.isDataTexture)if(_e.length>0){pe&&me&&t.texStorage2D(n.TEXTURE_2D,Ke,ne,_e[0].width,_e[0].height);for(let de=0,Oe=_e.length;de<Oe;de++)$=_e[de],pe?Fe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,$.width,$.height,ge,L,$.data):t.texImage2D(n.TEXTURE_2D,de,ne,$.width,$.height,0,ge,L,$.data);_.generateMipmaps=!1}else pe?(me&&t.texStorage2D(n.TEXTURE_2D,Ke,ne,te.width,te.height),Fe&&It(_,te,ge,L)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,ge,L,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){pe&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,ne,_e[0].width,_e[0].height,te.depth);for(let de=0,Oe=_e.length;de<Oe;de++)if($=_e[de],_.format!==Yn)if(ge!==null)if(pe){if(Fe)if(_.layerUpdates.size>0){let Ye=Sd($.width,$.height,_.format,_.type);for(let be of _.layerUpdates){let ct=$.data.subarray(be*Ye/$.data.BYTES_PER_ELEMENT,(be+1)*Ye/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,be,$.width,$.height,1,ge,ct)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,$.width,$.height,te.depth,ge,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,ne,$.width,$.height,te.depth,0,$.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,$.width,$.height,te.depth,ge,L,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,ne,$.width,$.height,te.depth,0,ge,L,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{pe&&me&&t.texStorage2D(n.TEXTURE_2D,Ke,ne,_e[0].width,_e[0].height);for(let de=0,Oe=_e.length;de<Oe;de++)$=_e[de],_.format!==Yn?ge!==null?pe?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,$.width,$.height,ge,$.data):t.compressedTexImage2D(n.TEXTURE_2D,de,ne,$.width,$.height,0,$.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Fe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,$.width,$.height,ge,L,$.data):t.texImage2D(n.TEXTURE_2D,de,ne,$.width,$.height,0,ge,L,$.data)}else if(_.isDataArrayTexture)if(pe){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,ne,te.width,te.height,te.depth),Fe)if(_.layerUpdates.size>0){let de=Sd(te.width,te.height,_.format,_.type);for(let Oe of _.layerUpdates){let Ye=te.data.subarray(Oe*de/te.data.BYTES_PER_ELEMENT,(Oe+1)*de/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Oe,te.width,te.height,1,ge,L,Ye)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,L,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,ge,L,te.data);else if(_.isData3DTexture)pe?(me&&t.texStorage3D(n.TEXTURE_3D,Ke,ne,te.width,te.height,te.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,L,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,ge,L,te.data);else if(_.isFramebufferTexture){if(me)if(pe)t.texStorage2D(n.TEXTURE_2D,Ke,ne,te.width,te.height);else{let de=te.width,Oe=te.height;for(let Ye=0;Ye<Ke;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,ne,de,Oe,0,ge,L,null),de>>=1,Oe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),te.parentNode!==de){de.appendChild(te),d.add(_),de.onpaint=Oe=>{let Ye=Oe.changedElements;for(let be of d)Ye.includes(be.image)&&(be.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let Ye=n.RGBA,be=n.RGBA,ct=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,be,ct,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(pe&&me){let de=B(_e[0]);t.texStorage2D(n.TEXTURE_2D,Ke,ne,de.width,de.height)}for(let de=0,Oe=_e.length;de<Oe;de++)$=_e[de],pe?Fe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ge,L,$):t.texImage2D(n.TEXTURE_2D,de,ne,ge,L,$);_.generateMipmaps=!1}else if(pe){if(me){let de=B(te);t.texStorage2D(n.TEXTURE_2D,Ke,ne,de.width,de.height)}Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,L,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,ge,L,te);R(_)&&_.mipmapsAutoUpdate===!0&&w(G),ue.__version=ie.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function on(y,_,P){if(_.image.length!==6)return;let G=lt(y,_),W=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+P);let ie=i.get(W);if(W.version!==ie.__version||G===!0){t.activeTexture(n.TEXTURE0+P);let ue=Je.getPrimaries(Je.workingColorSpace),j=_.colorSpace===Xi?null:Je.getPrimaries(_.colorSpace),te=_.colorSpace===Xi||ue===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=_.isCompressedTexture||_.image[0].isCompressedTexture,L=_.image[0]&&_.image[0].isDataTexture,ne=[];for(let be=0;be<6;be++)!ge&&!L?ne[be]=b(_.image[be],!0,s.maxCubemapSize):ne[be]=L?_.image[be].image:_.image[be],ne[be]=S(_,ne[be]);let $=ne[0],_e=r.convert(_.format,_.colorSpace),pe=r.convert(_.type),me=E(_.internalFormat,_e,pe,_.normalized,_.colorSpace),Fe=_.isVideoTexture!==!0,Ke=ie.__version===void 0||G===!0,de=W.dataReady,Oe=T(_,$);rt(n.TEXTURE_CUBE_MAP,_);let Ye;if(_.isDepthTexture){if(me=x(_.format===Wi,_.type),Ke)if(Fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,$.width,$.height,0,_e,pe,null)}else if(ge){Fe&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,me,$.width,$.height);for(let be=0;be<6;be++){Ye=ne[be].mipmaps;for(let ct=0;ct<Ye.length;ct++){let Qt=Ye[ct];_.format!==Yn?_e!==null?Fe?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,0,0,Qt.width,Qt.height,_e,Qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,me,Qt.width,Qt.height,0,Qt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,0,0,Qt.width,Qt.height,_e,pe,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,me,Qt.width,Qt.height,0,_e,pe,Qt.data)}}}else{if(Ye=_.mipmaps,Fe&&Ke){Ye.length>0&&Oe++;let be=B(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,me,be.width,be.height)}for(let be=0;be<6;be++)if(L){Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ne[be].width,ne[be].height,_e,pe,ne[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,ne[be].width,ne[be].height,0,_e,pe,ne[be].data);for(let ct=0;ct<Ye.length;ct++){let es=Ye[ct].image[be].image;Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,0,0,es.width,es.height,_e,pe,es.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,me,es.width,es.height,0,_e,pe,es.data)}}else{Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,_e,pe,ne[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,_e,pe,ne[be]);for(let ct=0;ct<Ye.length;ct++){let Qt=Ye[ct];Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,0,0,_e,pe,Qt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,me,_e,pe,Qt.image[be])}}}R(_)&&_.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ie.__version=W.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function vt(y,_,P,G,W,ie){let ue=r.convert(P.format,P.colorSpace),j=r.convert(P.type),te=E(P.internalFormat,ue,j,P.normalized,P.colorSpace),ge=i.get(_),L=i.get(P);if(L.__renderTarget=_,!ge.__hasExternalTextures){let ne=Math.max(1,_.width>>ie),$=Math.max(1,_.height>>ie);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?t.texImage3D(W,ie,te,ne,$,_.depth,0,ue,j,null):t.texImage2D(W,ie,te,ne,$,0,ue,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,y),ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,W,L.__webglTexture,0,gt(_)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,W,L.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function zn(y,_,P){if(n.bindRenderbuffer(n.RENDERBUFFER,y),_.depthBuffer){let G=_.depthTexture,W=G&&G.isDepthTexture?G.type:null,ie=x(_.stencilBuffer,W),ue=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(_),ie,_.width,_.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(_),ie,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ie,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,y)}else{let G=_.textures;for(let W=0;W<G.length;W++){let ie=G[W],ue=r.convert(ie.format,ie.colorSpace),j=r.convert(ie.type),te=E(ie.internalFormat,ue,j,ie.normalized,ie.colorSpace);ye(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(_),te,_.width,_.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(_),te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(y,_,P){let G=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=i.get(_.depthTexture);W.__renderTarget=_;let ie=G?_.depthTexture.image[0]:_.depthTexture.image;(!W.__webglTexture||ie.width!==_.width||ie.height!==_.height)&&(ie.width=_.width,ie.height=_.height,_.depthTexture.needsUpdate=!0),G?fe(_.depthTexture,0):Me(_.depthTexture,0);let ue=W.__webglTexture,j=gt(_),te=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+P:n.TEXTURE_2D,ge=_.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Fi)ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,ue,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,ue,0);else if(_.depthTexture.format===Wi)ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,ue,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(y){let _=i.get(y),P=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let G=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),G){let W=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,G.removeEventListener("dispose",W)};G.addEventListener("dispose",W),_.__depthDisposeCallback=W}_.__boundDepthTexture=G}if(y.depthTexture&&!_.__autoAllocateDepthBuffer)if(P)for(let G=0;G<6;G++)Lt(_.__webglFramebuffer[G],y,G);else y.texture.mipmaps.length>0?Lt(_.__webglFramebuffer[0],y,0):Lt(_.__webglFramebuffer,y,0);else if(P){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]===void 0)_.__webglDepthbuffer[G]=n.createRenderbuffer(),zn(_.__webglDepthbuffer[G],y,!1);else{let W=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,ie)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),zn(_.__webglDepthbuffer,y,!1);else{let W=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wn(y,_,P){let G=i.get(y);_!==void 0&&vt(G.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&pn(y)}function jt(y){let _=y.texture,P=i.get(y),G=i.get(_);y.addEventListener("dispose",H),I(y);let W=y.textures,ie=y.isWebGLCubeRenderTarget===!0,ue=W.length>1;if(ue||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=_.version,o.memory.textures++),ie){P.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps.length>0){P.__webglFramebuffer[j]=[];for(let te=0;te<_.mipmaps.length;te++)P.__webglFramebuffer[j][te]=n.createFramebuffer()}else P.__webglFramebuffer[j]=n.createFramebuffer()}else{if(_.mipmaps.length>0){P.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)P.__webglFramebuffer[j]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(ue)for(let j=0,te=W.length;j<te;j++){let ge=i.get(W[j]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(y.samples>0&&ye(y)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let j=0;j<W.length;j++){let te=W[j];P.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[j]);let ge=r.convert(te.format,te.colorSpace),L=r.convert(te.type),ne=E(te.internalFormat,ge,L,te.normalized,te.colorSpace,y.isXRRenderTarget===!0),$=gt(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,ne,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,P.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),zn(P.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),rt(n.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)vt(P.__webglFramebuffer[j][te],y,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else vt(P.__webglFramebuffer[j],y,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);R(_)?w(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let j=0,te=W.length;j<te;j++){let ge=W[j],L=i.get(ge),ne=n.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ne=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,L.__webglTexture),rt(ne,ge),vt(P.__webglFramebuffer,y,ge,n.COLOR_ATTACHMENT0+j,ne,0),R(ge)&&w(ne)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(j=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,G.__webglTexture),rt(j,_),_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)vt(P.__webglFramebuffer[te],y,_,n.COLOR_ATTACHMENT0,j,te);else vt(P.__webglFramebuffer,y,_,n.COLOR_ATTACHMENT0,j,0);R(_)?w(j):_.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&pn(y)}function k(y){let _=y.textures;for(let P=0,G=_.length;P<G;P++){let W=_[P];if(R(W)&&W.mipmapsAutoUpdate===!0){let ie=A(y),ue=i.get(W).__webglTexture;t.bindTexture(ie,ue),w(ie),t.unbindTexture()}}}let Tn=[];function mt(y){if(y.samples>0){if(ye(y)===!1){let _=y.textures,P=y.width,G=y.height,W=n.COLOR_BUFFER_BIT,ie=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(y),j=_.length>1;if(j)for(let ge=0;ge<_.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ge=0;ge<_.length;ge++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ge]);let L=i.get(_[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,P,G,0,0,P,G,W,n.NEAREST),l===!0&&(Tn.length=0,Tn.push(n.COLOR_ATTACHMENT0+ge),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Tn.push(ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ge=0;ge<_.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ge]);let L=i.get(_[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let _=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function gt(y){return Math.min(s.maxSamples,y.samples)}function ye(y){let _=i.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function U(y){let _=o.render.frame;u.get(y)!==_&&(u.set(y,_),y.update())}function S(y,_){let P=y.colorSpace,G=y.format,W=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==_n&&P!==Xi&&(Je.getTransfer(P)===at?(G!==Yn||W!==Pn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",P)),_}function B(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=se,this.getTextureUnits=oe,this.setTextureUnits=Le,this.setTexture2D=Me,this.setTexture2DArray=Ae,this.setTexture3D=Ue,this.setTextureCube=fe,this.rebindTextures=wn,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ye,this.dispose=Z}function tb(n,e){function t(i,s=Xi){let r,o=Je.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sd)return n.BYTE;if(i===rd)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===ld)return n.ALPHA;if(i===cd)return n.RGB;if(i===Yn)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===kl)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===sa)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Wl||i===Xl||i===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Kl||i===Zl||i===Jl||i===$l||i===ra||i===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Kl)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jl)return r.COMPRESSED_R11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ra)return r.COMPRESSED_RG11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===dc||i===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===pc||i===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fc)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===_c||i===oa||i===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ib=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rn({vertexShader:nb,fragmentShader:ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends di{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Ld,p={},b=t.getContextAttributes(),R=null,w=null,A=[],E=[],x=new Ge,T=null,I=null,C=new Vt;C.viewport=new ut;let D=new Vt;D.viewport=new ut;let H=[C,D],q=new Ll,N=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Me=A[ee];return Me===void 0&&(Me=new Sr,A[ee]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ee){let Me=A[ee];return Me===void 0&&(Me=new Sr,A[ee]=Me),Me.getGripSpace()},this.getHand=function(ee){let Me=A[ee];return Me===void 0&&(Me=new Sr,A[ee]=Me),Me.getHandSpace()};function Q(ee){let Me=E.indexOf(ee.inputSource);if(Me===-1)return;let Ae=A[Me];Ae!==void 0&&(Ae.update(ee.inputSource,ee.frame,c||o),Ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function K(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",le);for(let ee=0;ee<A.length;ee++){let Me=E[ee];Me!==null&&(E[ee]=null,A[ee].disconnect(Me))}N=null,Z=null,m.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(R),f=null,h=null,d=null,s=null,w=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",K),s.addEventListener("inputsourceschange",le),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ue=null,fe=null;b.depth&&(fe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=b.stencil?Wi:Fi,Ue=b.stencil?Ws:ii);let He={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Fn(h.textureWidth,h.textureHeight,{format:Yn,type:Pn,depthTexture:new Bi(h.textureWidth,h.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Fn(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(ee){for(let Me=0;Me<ee.removed.length;Me++){let Ae=ee.removed[Me],Ue=E.indexOf(Ae);Ue>=0&&(E[Ue]=null,A[Ue].disconnect(Ae))}for(let Me=0;Me<ee.added.length;Me++){let Ae=ee.added[Me],Ue=E.indexOf(Ae);if(Ue===-1){for(let He=0;He<A.length;He++)if(He>=E.length){E.push(Ae),Ue=He;break}else if(E[He]===null){E[He]=Ae,Ue=He;break}if(Ue===-1)break}let fe=A[Ue];fe&&fe.connect(Ae)}}function J(ee,Me){Me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Me=ee.near,Ae=ee.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),q.near=D.near=C.near=Me,q.far=D.far=C.far=Ae,(N!==q.near||Z!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),N=q.near,Z=q.far),q.layers.mask=ee.layers.mask|6,C.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let Ue=ee.parent,fe=q.cameras;J(q,Ue);for(let He=0;He<fe.length;He++)J(fe[He],Ue);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),se(ee,q,Ue)};function se(ee,Me,Ae){Ae===null?ee.matrix.copy(Me.matrixWorld):(ee.matrix.copy(Ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Me.projectionMatrix),ee.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ds*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(ee){return p[ee]};let oe=null;function Le(ee,Me){if(u=Me.getViewerPose(c||o),g=Me,u!==null){let Ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ue=!1;Ae.length!==q.cameras.length&&(q.cameras.length=0,Ue=!0);for(let Be=0;Be<Ae.length;Be++){let rt=Ae[Be],lt=null;if(f!==null)lt=f.getViewport(rt);else{let It=d.getViewSubImage(h,rt);lt=It.viewport,Be===0&&(e.setRenderTargetTextures(w,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(w))}let je=H[Be];je===void 0&&(je=new Vt,je.layers.enable(Be),je.viewport=new ut,H[Be]=je),je.matrix.fromArray(rt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(rt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(lt.x,lt.y,lt.width,lt.height),Be===0&&(q.matrix.copy(je.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ue===!0&&q.cameras.push(je)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Be=d.getDepthInformation(Ae[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Be=0;Be<Ae.length;Be++){let rt=Ae[Be].camera;if(rt){let lt=p[rt];lt||(lt=new ko,p[rt]=lt);let je=d.getCameraImage(rt);lt.sourceTexture=je}}}}for(let Ae=0;Ae<A.length;Ae++){let Ue=E[Ae],fe=A[Ae];Ue!==null&&fe!==void 0&&fe.update(Ue,Me,c||o)}oe&&oe(ee,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),g=null}let ze=new xm;ze.setAnimationLoop(Le),this.setAnimationLoop=function(ee){oe=ee},this.dispose=function(){}}},sb=new Xe,Rm=new Ve;Rm.set(-1,0,0,0,1,0,0,0,1);function rb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,vd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,R,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,R):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),R=b.envMap,w=b.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=R*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ob(n,e,t,i){let s={},r={};function o(b,R){let w=R.program;i.uniformBlockBinding(b,w,s[b.id])}function a(b,R){let w=s[b.id];w===void 0&&(g(b),w=l(b),s[b.id]=w,b.addEventListener("dispose",m));let A=R.program;i.updateUBOMapping(b,A);let E=e.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let R=n.createBuffer(),w=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(b){let R=s[b.id],w=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let E=0,x=w.length;E<x;E++){let T=w[E];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)u(T[I],E,I,A);else u(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,R,w,A){if(h(b,R,w,A)===!0){let E=b.__offset,x=b.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let C=x[I],D=v(C,!0);d(C,b.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,b.__data)}}function d(b,R,w){typeof b=="number"||typeof b=="boolean"?R[w]=b:b.isMatrix3?(R[w]=b.elements[0],R[w+1]=b.elements[1],R[w+2]=b.elements[2],R[w+3]=0,R[w+4]=b.elements[3],R[w+5]=b.elements[4],R[w+6]=b.elements[5],R[w+7]=0,R[w+8]=b.elements[6],R[w+9]=b.elements[7],R[w+10]=b.elements[8],R[w+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-w),w):b.toArray(R,w)}function h(b,R,w,A){let E=b.value,x=R+"_"+w;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let T=A[x],I=!1;for(let C=0;C<E.length;C++)f(E[C],T,C)===!0&&(I=!0);return I}return f(E,A,x)}function f(b,R,w){if(R[w]===void 0)return typeof b=="number"||typeof b=="boolean"?R[w]=b:ArrayBuffer.isView(b)?R[w]=b.slice():R[w]=b.clone(),!0;{let A=R[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return R[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function g(b){let R=b.uniforms,w=0,A=16;for(let x=0,T=R.length;x<T;x++){let I=Array.isArray(R[x])?R[x]:[R[x]];for(let C=0,D=I.length;C<D;C++){let H=I[C],q=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(R[x])||Array.isArray(H.value),Z=w;for(let K=0,le=q.length;K<le;K++){let J=q[K],se=v(J,N),oe=w%A,Le=oe%se.boundary,ze=oe+Le;w+=Le,ze!==0&&A-ze<se.storage&&(w+=A-ze),K===0&&(Z=w),w+=se.storage}let Q=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Q((w-Z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Z}}let E=w%A;return E>0&&(w+=A-E),b.__size=w,b.__cache={},this}function v(b,R){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(b){let R=b.target;R.removeEventListener("dispose",m),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:p}}var ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function lb(){return xi===null&&(xi=new Rr(ab,16,16,ps,si),xi.name="DFG_LUT",xi.minFilter=Xt,xi.magFilter=Xt,xi.wrapS=Gn,xi.wrapT=Gn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var wc=class{constructor(e={}){let{canvas:t=Vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=f,m=new Set([Gl,Hl,zl]),p=new Set([Pn,ii,kr,Ws,Ol,Bl]),b=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,H=null,q=null,N=null,Z=null;this._outputColorSpace=Dt;let Q=0,K=0,le=null,J=-1,se=null,oe=new ut,Le=new ut,ze=null,ee=new Te(0),Me=0,Ae=t.width,Ue=t.height,fe=1,He=null,Ct=null,Be=new ut(0,0,Ae,Ue),rt=new ut(0,0,Ae,Ue),lt=!1,je=new us,It=new yl,Pt=!1,on=!1,vt=new Xe,zn=new z,Lt=new ut,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wn=!1;function jt(){return le===null?fe:1}let k=i;function Tn(M,F){return t.getContext(M,F)}let mt,gt,ye,U,S,B,y,_,P,G,W,ie,ue,j,te,ge,L,ne,$,_e,pe,me,Fe;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){let F="webgl2";if(k=Tn(F,M),k===null)throw Tn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(M){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ke("WebGLRenderer: "+M.message),M}function Ke(){mt=new yv(k),mt.init(),pe=new tb(k,mt),gt=new lv(k,mt,e,pe),ye=new QM(k,mt),gt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),q=k.createFramebuffer(),N=k.createFramebuffer(),Z=k.createFramebuffer(),U=new bv(k),S=new kM,B=new eb(k,mt,ye,S,gt,pe,U),y=new xv(C),_=new w0(k),me=new ov(k,_),P=new vv(k,_,U,me),G=new wv(k,P,_,me,U),ne=new Sv(k,gt,B),te=new cv(S),W=new BM(C,y,mt,gt,me,te),ie=new rb(C,S),ue=new HM,j=new YM(mt),L=new rv(C,y,ye,G,g,l),ge=new jM(C,G,gt),Fe=new ob(k,U,gt,ye),$=new av(k,mt,U),_e=new Mv(k,mt,U),U.programs=W.programs,C.capabilities=gt,C.extensions=mt,C.properties=S,C.renderLists=ue,C.shadowMap=ge,C.state=ye,C.info=U}v!==Pn&&(I=new Ev(v,t.width,t.height,a,s,r));let de=new Dd(C,k);this.xr=de,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=mt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=mt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(M){M!==void 0&&(fe=M,this.setSize(Ae,Ue,!1))},this.getSize=function(M){return M.set(Ae,Ue)},this.setSize=function(M,F,Y=!0){if(de.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=M,Ue=F,t.width=Math.floor(M*fe),t.height=Math.floor(F*fe),Y===!0&&(t.style.width=M+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(Ae*fe,Ue*fe).floor()},this.setDrawingBufferSize=function(M,F,Y){Ae=M,Ue=F,fe=Y,t.width=Math.floor(M*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(v===Pn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(oe)},this.getViewport=function(M){return M.copy(Be)},this.setViewport=function(M,F,Y,V){M.isVector4?Be.set(M.x,M.y,M.z,M.w):Be.set(M,F,Y,V),ye.viewport(oe.copy(Be).multiplyScalar(jt()).round())},this.getScissor=function(M){return M.copy(rt)},this.setScissor=function(M,F,Y,V){M.isVector4?rt.set(M.x,M.y,M.z,M.w):rt.set(M,F,Y,V),ye.scissor(Le.copy(rt).multiplyScalar(jt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(M){ye.setScissorTest(lt=M)},this.setOpaqueSort=function(M){He=M},this.setTransparentSort=function(M){Ct=M},this.getClearColor=function(M){return M.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Y=!0){let V=0;if(M){let X=!1;if(le!==null){let ve=le.texture.format;X=m.has(ve)}if(X){let ve=le.texture.type,Ce=p.has(ve),xe=L.getClearColor(),we=L.getClearAlpha(),De=xe.r,We=xe.g,et=xe.b;Ce?(b[0]=De,b[1]=We,b[2]=et,b[3]=we,k.clearBufferuiv(k.COLOR,0,b)):(R[0]=De,R[1]=We,R[2]=et,R[3]=we,k.clearBufferiv(k.COLOR,0,R))}else V|=k.COLOR_BUFFER_BIT}F&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),H=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L.dispose(),ue.dispose(),j.dispose(),B.dispose(),S.dispose(),y.dispose(),G.dispose(),P.dispose(),me.dispose(),Fe.dispose(),W.dispose(),de.dispose(),de.removeEventListener("sessionstart",ff),de.removeEventListener("sessionend",pf),Ss.stop()};function Oe(M){M.preventDefault(),Eo("WebGLRenderer: Context Lost."),D=!0}function Ye(){Eo("WebGLRenderer: Context Restored."),D=!1;let M=U.autoReset,F=ge.enabled,Y=ge.autoUpdate,V=ge.needsUpdate,X=ge.type;Ke(),U.autoReset=M,ge.enabled=F,ge.autoUpdate=Y,ge.needsUpdate=V,ge.type=X}function be(M){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ct(M){let F=M.target;F.removeEventListener("dispose",ct),Qt(F)}function Qt(M){es(M),S.remove(M)}function es(M){let F=S.get(M).programs;F!==void 0&&(F.forEach(function(Y){W.releaseProgram(Y)}),M.isShaderMaterial&&W.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Y,V,X,ve){F===null&&(F=pn);let Ce=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=g_(M,F,Y,V,X);ye.setMaterial(V,Ce);let we=Y.index,De=1;if(V.wireframe===!0){if(we=P.getWireframeAttribute(Y),we===void 0)return;De=2}let We=Y.drawRange,et=Y.attributes.position,Ie=We.start*De,tt=(We.start+We.count)*De;ve!==null&&(Ie=Math.max(Ie,ve.start*De),tt=Math.min(tt,(ve.start+ve.count)*De)),we!==null?(Ie=Math.max(Ie,0),tt=Math.min(tt,we.count)):et!=null&&(Ie=Math.max(Ie,0),tt=Math.min(tt,et.count));let Bt=tt-Ie;if(Bt<0||Bt===1/0)return;me.setup(X,V,xe,Y,we);let _t,dt=$;if(we!==null&&(_t=_.get(we),dt=_e,dt.setIndex(_t)),X.isMesh)V.wireframe===!0?(ye.setLineWidth(V.wireframeLinewidth*jt()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(X.isLine){let an=V.linewidth;an===void 0&&(an=1),ye.setLineWidth(an*jt()),X.isLineSegments?dt.setMode(k.LINES):X.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else X.isPoints?dt.setMode(k.POINTS):X.isSprite&&dt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let an=X._multiDrawStarts,Pe=X._multiDrawCounts,mn=X._multiDrawCount,ot=we?_.get(we).bytesPerElement:1,ws=S.get(V).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)ws.setValue(k,"_gl_DrawID",ln),dt.render(an[ln]/ot,Pe[ln])}else if(X.isInstancedMesh)dt.renderInstances(Ie,Bt,X.count);else if(Y.isInstancedBufferGeometry){let an=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,an);dt.renderInstances(Ie,Bt,Pe)}else dt.render(Ie,Bt)};function hf(M,F,Y,V){H!==null&&M.isNodeMaterial&&H.setObject(V,M),Pt===!0&&te.setState(M,Y,!1),M.transparent===!0&&M.side===Xn&&M.forceSinglePass===!1?(M.side=Yt,M.needsUpdate=!0,fo(M,F,V),M.side=mi,M.needsUpdate=!0,fo(M,F,V),M.side=Xn):fo(M,F,V)}this.compile=function(M,F,Y=null){Y===null&&(Y=M),H!==null&&H.renderStart(M,F,Y),E=j.get(Y),E.init(F),T.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),M!==Y&&M.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),on=this.localClippingEnabled,Pt=te.init(this.clippingPlanes,on),Pt===!0&&te.setGlobalState(this.clippingPlanes,F),H!==null&&ge.render(E.state.shadowsArray,Y,F);let V=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let xe=ve[Ce];hf(xe,Y,F,X),V.add(xe)}else hf(ve,Y,F,X),V.add(ve)}),E=T.pop(),H!==null&&H.renderEnd(),V},this.compileAsync=function(M,F,Y=null){let V=this.compile(M,F,Y);return new Promise(X=>{function ve(){if(V.forEach(function(Ce){let we=S.get(Ce).currentProgram;(we===void 0||we.isReady())&&V.delete(Ce)}),V.size===0){X(M);return}setTimeout(ve,10)}mt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ou=null;function p_(M){ou&&ou(M)}function ff(){Ss.stop()}function pf(){Ss.start()}let Ss=new xm;Ss.setAnimationLoop(p_),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(M){ou=M,de.setAnimationLoop(M),M===null?Ss.stop():Ss.start()},de.addEventListener("sessionstart",ff),de.addEventListener("sessionend",pf),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(M,F);let Y=de.enabled===!0&&de.isPresenting===!0,V=I!==null&&(le===null||Y)&&I.begin(C,le);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(F),F=de.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,F,le),E=j.get(M,T.length),E.init(F),E.state.textureUnits=B.getTextureUnits(),T.push(E),vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?It.setFromArrayCamera(F):je.setFromProjectionMatrix(vt,Vn,F.reversedDepth),on=this.localClippingEnabled,Pt=te.init(this.clippingPlanes,on),A=ue.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&au(Ce,F,-1/0,C.sortObjects)}au(M,F,0,C.sortObjects),A.finish(),H!==null&&H.updateLights(E.state.lightsArray),C.sortObjects===!0&&A.sort(He,Ct),wn=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,wn&&L.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&te.beginShadows();let X=E.state.shadowsArray;if(ge.render(X,M,F),Pt===!0&&te.endShadows(),(V&&I.hasRenderPass())===!1){let Ce=A.opaque,xe=A.transmissive;if(E.setupLights(),F.isArrayCamera){let we=F.cameras;if(xe.length>0)for(let De=0,We=we.length;De<We;De++){let et=we[De];gf(Ce,xe,M,et)}wn&&L.render(M);for(let De=0,We=we.length;De<We;De++){let et=we[De];mf(A,M,et,et.viewport)}}else xe.length>0&&gf(Ce,xe,M,F),wn&&L.render(M),mf(A,M,F)}le!==null&&K===0&&(B.updateMultisampleRenderTarget(le),B.updateRenderTargetMipmap(le)),V&&I.end(C),M.isScene===!0&&M.onAfterRender(C,M,F),me.resetDefaultState(),J=-1,se=null,T.pop(),T.length>0?(E=T[T.length-1],B.setTextureUnits(E.state.textureUnits),Pt===!0&&te.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,H!==null&&H.renderEnd()};function au(M,F,Y,V){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Ce=F.isArrayCamera?It:je;if(!M.frustumCulled||M.intersectsFrustum(Ce)){V&&Lt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(vt);let xe=G.update(M),we=M.material;we.visible&&A.push(M,xe,we,Y,Lt.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Ce=F.isArrayCamera?It:je;if(!M.frustumCulled||M.intersectsFrustum(Ce)){let xe=G.update(M),we=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Lt.copy(M.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Lt.copy(xe.boundingSphere.center)),Lt.applyMatrix4(M.matrixWorld).applyMatrix4(vt)),Array.isArray(we)){let De=xe.groups;for(let We=0,et=De.length;We<et;We++){let Ie=De[We],tt=we[Ie.materialIndex];tt&&tt.visible&&A.push(M,xe,tt,Y,Lt.z,Ie,F)}}else we.visible&&A.push(M,xe,we,Y,Lt.z,null,F)}}}let ve=M.children;for(let Ce=0,xe=ve.length;Ce<xe;Ce++)au(ve[Ce],F,Y,V)}function mf(M,F,Y,V){let{opaque:X,transmissive:ve,transparent:Ce}=M;E.setupLightsView(Y),Pt===!0&&te.setGlobalState(C.clippingPlanes,Y),V&&ye.viewport(oe.copy(V)),X.length>0&&Na(X,F,Y),ve.length>0&&Na(ve,F,Y),Ce.length>0&&Na(Ce,F,Y),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function gf(M,F,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Ie=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Fn(1,1,{generateMipmaps:!0,type:Ie?si:Pn,minFilter:qn,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let ve=E.state.transmissionRenderTarget[V.id],Ce=V.viewport||oe;ve.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),we=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(ee),Me=C.getClearAlpha(),Me<1&&C.setClearColor(16777215,.5),C.clear(),wn&&L.render(Y);let We=C.toneMapping;C.toneMapping=gi;let et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),Pt===!0&&te.setGlobalState(C.clippingPlanes,V),Na(M,Y,V),B.updateMultisampleRenderTarget(ve),B.updateRenderTargetMipmap(ve),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let tt=0,Bt=F.length;tt<Bt;tt++){let _t=F[tt],{object:dt,geometry:an,material:Pe,group:mn}=_t;if(Pe.side===Xn&&dt.layers.test(V.layers)){let ot=Pe.side;Pe.side=Yt,Pe.needsUpdate=!0,_f(dt,Y,V,an,Pe,mn),Pe.side=ot,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(B.updateMultisampleRenderTarget(ve),B.updateRenderTargetMipmap(ve))}C.setRenderTarget(xe,we,De),C.setClearColor(ee,Me),et!==void 0&&(V.viewport=et),C.toneMapping=We}function Na(M,F,Y){let V=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ve=M.length;X<ve;X++){let Ce=M[X],{object:xe,geometry:we,group:De}=Ce,We=Ce.material;We.allowOverride===!0&&V!==null&&(We=V),xe.layers.test(Y.layers)&&_f(xe,F,Y,we,We,De)}}function _f(M,F,Y,V,X,ve){H!==null&&X.isNodeMaterial&&H.setObject(M,X),M.onBeforeRender(C,F,Y,V,X,ve),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(C,F,Y,V,M,ve),X.transparent===!0&&X.side===Xn&&X.forceSinglePass===!1?(X.side=Yt,X.needsUpdate=!0,C.renderBufferDirect(Y,F,V,X,M,ve),X.side=mi,X.needsUpdate=!0,C.renderBufferDirect(Y,F,V,X,M,ve),X.side=Xn):C.renderBufferDirect(Y,F,V,X,M,ve),M.onAfterRender(C,F,Y,V,X,ve)}function xf(M){let F=0;for(let Y of M)Y.texture!==null&&F++;return F}function fo(M,F,Y){F.isScene!==!0&&(F=pn);let V=S.get(M),X=E.state.lights,ve=E.state.shadowsArray,Ce=X.state.version,xe=W.getParameters(M,X.state,ve,F,Y,E.state.lightProbeGridArray),we=W.getProgramCacheKey(xe),De=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let We=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=y.get(M.envMap||V.environment,We),V.envMapRotation=V.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",ct),De=new Map,V.programs=De,V.programVariants=new Map);let et=De.get(we);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===Ce)return vf(M,xe),et}else xe.uniforms=W.getUniforms(M),H!==null&&M.isNodeMaterial&&H.build(M,Y,xe),M.onBeforeCompile(xe,C),et=W.acquireProgram(xe,we),De.set(we,et),V.uniforms=xe.uniforms;let Ie=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ie.clippingPlanes=te.uniform),vf(M,xe),V.needsLights=x_(M),V.lightsStateVersion=Ce,V.needsLights&&(Ie.ambientLightColor.value=X.state.ambient,Ie.lightProbe.value=X.state.probe,Ie.sunLights.value=X.state.sun,Ie.sunLightShadows.value=X.state.sunShadow,Ie.directionalLights.value=X.state.directional,Ie.directionalLightShadows.value=X.state.directionalShadow,Ie.spotLights.value=X.state.spot,Ie.spotLightShadows.value=X.state.spotShadow,Ie.rectAreaLights.value=X.state.rectArea,Ie.ltc_1.value=X.state.rectAreaLTC1,Ie.ltc_2.value=X.state.rectAreaLTC2,Ie.pointLights.value=X.state.point,Ie.pointLightShadows.value=X.state.pointShadow,Ie.hemisphereLights.value=X.state.hemi,Ie.sunShadowMatrix.value=X.state.sunShadowMatrix,Ie.sunShadowCascade.value=X.state.sunShadowCascade,Ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ie.spotLightMatrix.value=X.state.spotLightMatrix,Ie.spotLightMap.value=X.state.spotLightMap,Ie.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=xf(E.state.lightProbeGridArray),V.currentProgram=et,V.uniformsList=null,et}function m_(M,F,Y,V,X){let ve=S.get(M),Ce=ve.currentProgram.id+","+V+","+X,xe=ve.programVariants.get(Ce);return xe===void 0?(xe=fo(M,F,Y),ve.programVariants.set(Ce,xe)):(ve.currentProgram=xe,ve.uniformsList=null,ve.outputColorSpace=V,ve.toneMapping=X),xe}function yf(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Gr.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function vf(M,F){let Y=S.get(M);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function g_(M,F,Y,V,X){F.isScene!==!0&&(F=pn),B.resetTextureUnits();let ve=F.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,xe=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Je.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=y.get(V.envMap||Ce,we),We=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!Y.morphAttributes.position,tt=!!Y.morphAttributes.normal,Bt=!!Y.morphAttributes.color,_t=gi;V.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_t=C.toneMapping);let dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,an=dt!==void 0?dt.length:0,Pe=S.get(V),mn=E.state.lights;if(Pt===!0&&(on===!0||M!==se)){let Et=M===se&&V.id===J;te.setState(V,M,Et)}let ot=!1,ws=!1;V.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==mn.state.version||X.isBatchedMesh&&Pe.batching===!1||!X.isBatchedMesh&&Pe.batching===!0||X.isBatchedMesh&&Pe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pe.instancing===!1||!X.isInstancedMesh&&Pe.instancing===!0||X.isSkinnedMesh&&Pe.skinning===!1||!X.isSkinnedMesh&&Pe.skinning===!0||X.isInstancedMesh&&Pe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pe.instancingMorph===!1&&X.morphTexture!==null||Pe.envMap!==De||V.fog===!0&&Pe.fog!==ve||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==te.numPlanes||Pe.numIntersection!==te.numIntersection)||Pe.vertexAlphas!==We||Pe.vertexTangents!==et||Pe.morphTargets!==Ie||Pe.morphNormals!==tt||Pe.morphColors!==Bt||Pe.morphTargetsCount!==an||Pe.numLightProbeGrids!==xf(E.state.lightProbeGridArray)?ot=!0:(Pe.outputColorSpace!==xe||Pe.toneMapping!==_t)&&(ws=!0):(ot=!0,Pe.__version=V.version);let ln=Pe.currentProgram;(ot===!0||ws===!0)&&(ln=ws===!0?m_(V,F,X,xe,_t):fo(V,F,X),H&&V.isNodeMaterial&&H.onUpdateProgram(V,ln,Pe));let Ua=!1,ts=!1,Ts=!1,it=ln.getUniforms(),rn=Pe.uniforms;if(ye.useProgram(ln.program)&&(Ua=!0,ts=!0,Ts=!0),V.id!==J&&(J=V.id,ts=!0),Ua||se!==M){ye.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),it.setValue(k,"projectionMatrix",M.projectionMatrix),it.setValue(k,"viewMatrix",M.matrixWorldInverse);let en=it.map.cameraPosition;en!==void 0&&en.setValue(k,zn.setFromMatrixPosition(M.matrixWorld)),gt.logarithmicDepthBuffer&&it.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&it.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),se!==M&&(se=M,ts=!0,Ts=!0)}if(Pe.needsLights&&(mn.state.sunShadowMap.length>0&&it.setValue(k,"sunShadowMap",mn.state.sunShadowMap,B),mn.state.directionalShadowMap.length>0&&it.setValue(k,"directionalShadowMap",mn.state.directionalShadowMap,B),mn.state.spotShadowMap.length>0&&it.setValue(k,"spotShadowMap",mn.state.spotShadowMap,B),mn.state.pointShadowMap.length>0&&it.setValue(k,"pointShadowMap",mn.state.pointShadowMap,B)),X.isSkinnedMesh){it.setOptional(k,X,"bindMatrix"),it.setOptional(k,X,"bindMatrixInverse");let Et=X.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),it.setValue(k,"boneTexture",Et.boneTexture,B))}X.isBatchedMesh&&(it.setOptional(k,X,"batchingTexture"),it.setValue(k,"batchingTexture",X._matricesTexture,B),it.setOptional(k,X,"batchingIdTexture"),it.setValue(k,"batchingIdTexture",X._indirectTexture,B),it.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&it.setValue(k,"batchingColorTexture",X._colorsTexture,B));let Jn=Y.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&ne.update(X,Y,ln),(ts||Pe.receiveShadow!==X.receiveShadow)&&(Pe.receiveShadow=X.receiveShadow,it.setValue(k,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=lb()),ts){if(it.setValue(k,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&__(rn,Ts),ve&&V.fog===!0&&ie.refreshFogUniforms(rn,ve),ie.refreshMaterialUniforms(rn,V,fe,Ue,E.state.transmissionRenderTarget[M.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Et=w,en=0;for(let Ri of E.state.lightProbeGridArray)Ri.texture!==null&&(Et.textures[en]=Ri.texture,Et.min[en]=Ri.boundingBox.min,Et.max[en]=Ri.boundingBox.max,Et.resolution[en]=Ri.resolution,en++);for(let Ri in Et)Et[Ri].length=en;rn.probesSH.value=Et.textures,rn.probesMin.value=Et.min,rn.probesMax.value=Et.max,rn.probesResolution.value=Et.resolution}Gr.upload(k,yf(Pe),rn,B)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Gr.upload(k,yf(Pe),rn,B),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&it.setValue(k,"center",X.center),it.setValue(k,"modelViewMatrix",X.modelViewMatrix),it.setValue(k,"normalMatrix",X.normalMatrix),it.setValue(k,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Et=V.uniformsGroups;for(let en=0,Ri=Et.length;en<Ri;en++){let bf=Et[en];Fe.update(bf,ln),Fe.bind(bf,ln)}}return ln}function __(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function x_(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(M,F,Y){let V=S.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),S.get(M.texture).__webglTexture=F,S.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let Y=S.get(M);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,Y=0){le=M,Q=F,K=Y;let V=null,X=!1,ve=!1;if(M){let xe=S.get(M);if(xe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(k.FRAMEBUFFER,xe.__webglFramebuffer),oe.copy(M.viewport),Le.copy(M.scissor),ze=M.scissorTest,ye.viewport(oe),ye.scissor(Le),ye.setScissorTest(ze),J=-1;return}else if(xe.__webglFramebuffer===void 0)B.setupRenderTarget(M);else if(xe.__hasExternalTextures)B.rebindTextures(M,S.get(M.texture).__webglTexture,S.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let We=M.depthTexture;if(xe.__boundDepthTexture!==We){if(We!==null&&S.has(We)&&(M.width!==We.image.width||M.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(M)}}let we=M.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let De=S.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[F])?V=De[F][Y]:V=De[F],X=!0):M.samples>0&&B.useMultisampledRTT(M)===!1?V=S.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[Y]:V=De,oe.copy(M.viewport),Le.copy(M.scissor),ze=M.scissorTest}else oe.copy(Be).multiplyScalar(fe).floor(),Le.copy(rt).multiplyScalar(fe).floor(),ze=lt;if(Y!==0&&(V=q),ye.bindFramebuffer(k.FRAMEBUFFER,V)&&ye.drawBuffers(M,V),ye.viewport(oe),ye.scissor(Le),ye.setScissorTest(ze),X){let xe=S.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,Y)}else if(ve){let xe=F;for(let we=0;we<M.textures.length;we++){let De=S.get(M.textures[we]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+we,De.__webglTexture,Y,xe)}}else if(M!==null&&Y!==0){let xe=S.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xe.__webglTexture,Y)}J=-1};function Mf(M){let F=S.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=gt.textureFormatReadable(M.format),F.__typeReadable=gt.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,Y,V,X,ve,Ce,xe=0){if(!(M&&M.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=S.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we){ye.bindFramebuffer(k.FRAMEBUFFER,we);try{let De=M.textures[xe],We=De.format,et=De.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xe);let Ie=Mf(De);if(Ie.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-V&&Y>=0&&Y<=M.height-X&&k.readPixels(F,Y,V,X,pe.convert(We),pe.convert(et),ve)}finally{let De=le!==null?S.get(le).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,F,Y,V,X,ve,Ce,xe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=S.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we)if(F>=0&&F<=M.width-V&&Y>=0&&Y<=M.height-X){ye.bindFramebuffer(k.FRAMEBUFFER,we);let De=M.textures[xe],We=De.format,et=De.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xe);let Ie=Mf(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,tt),k.bufferData(k.PIXEL_PACK_BUFFER,ve.byteLength,k.STREAM_READ),k.readPixels(F,Y,V,X,pe.convert(We),pe.convert(et),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Bt=le!==null?S.get(le).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Bt);let _t=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Xp(k,_t,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,tt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ve),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(tt),k.deleteSync(_t),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(M.image.width*V),ve=Math.floor(M.image.height*V),Ce=F!==null?F.x:0,xe=F!==null?F.y:0;B.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Ce,xe,X,ve),ye.unbindTexture()},this.copyTextureToTexture=function(M,F,Y=null,V=null,X=0,ve=0){let Ce,xe,we,De,We,et,Ie,tt,Bt,_t=M.isCompressedTexture?M.mipmaps[ve]:M.image;if(Y!==null)Ce=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,De=Y.min.x,We=Y.min.y,et=Y.isBox3?Y.min.z:0;else{let it=Math.pow(2,-X);Ce=Math.floor(_t.width*it),xe=Math.floor(_t.height*it),M.isDataArrayTexture?we=_t.depth:M.isData3DTexture?we=Math.floor(_t.depth*it):we=1,De=0,We=0,et=0}V!==null?(Ie=V.x,tt=V.y,Bt=V.z):(Ie=0,tt=0,Bt=0);let dt=pe.convert(F.format),an=pe.convert(F.type),Pe;F.isData3DTexture?(B.setTexture3D(F,0),Pe=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(B.setTexture2DArray(F,0),Pe=k.TEXTURE_2D_ARRAY):(B.setTexture2D(F,0),Pe=k.TEXTURE_2D),ye.activeTexture(k.TEXTURE0),ye.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),ye.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ye.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let mn=ye.getParameter(k.UNPACK_ROW_LENGTH),ot=ye.getParameter(k.UNPACK_IMAGE_HEIGHT),ws=ye.getParameter(k.UNPACK_SKIP_PIXELS),ln=ye.getParameter(k.UNPACK_SKIP_ROWS),Ua=ye.getParameter(k.UNPACK_SKIP_IMAGES);ye.pixelStorei(k.UNPACK_ROW_LENGTH,_t.width),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_t.height),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,De),ye.pixelStorei(k.UNPACK_SKIP_ROWS,We),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,et);let ts=M.isDataArrayTexture||M.isData3DTexture,Ts=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let it=S.get(M),rn=S.get(F),Jn=S.get(it.__renderTarget),Et=S.get(rn.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let en=0;en<we;en++)ts&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,S.get(M).__webglTexture,X,et+en),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,S.get(F).__webglTexture,ve,Bt+en)),k.blitFramebuffer(De,We,De+Ce,We+xe,Ie,tt,Ie+Ce,tt+xe,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||S.has(M)){let it=S.get(M),rn=S.get(F);ye.bindFramebuffer(k.READ_FRAMEBUFFER,N),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Z);for(let Jn=0;Jn<we;Jn++)ts?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,it.__webglTexture,X,et+Jn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,it.__webglTexture,X),Ts?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,ve,Bt+Jn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,ve),X!==0?k.blitFramebuffer(De,We,De+Ce,We+xe,Ie,tt,Ie+Ce,tt+xe,k.COLOR_BUFFER_BIT,k.NEAREST):Ts?k.copyTexSubImage3D(Pe,ve,Ie,tt,Bt+Jn,De,We,Ce,xe):k.copyTexSubImage2D(Pe,ve,Ie,tt,De,We,Ce,xe);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ts?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Pe,ve,Ie,tt,Bt,Ce,xe,we,dt,an,_t.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Pe,ve,Ie,tt,Bt,Ce,xe,we,dt,_t.data):k.texSubImage3D(Pe,ve,Ie,tt,Bt,Ce,xe,we,dt,an,_t):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ve,Ie,tt,Ce,xe,dt,an,_t.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ve,Ie,tt,_t.width,_t.height,dt,_t.data):k.texSubImage2D(k.TEXTURE_2D,ve,Ie,tt,Ce,xe,dt,an,_t);ye.pixelStorei(k.UNPACK_ROW_LENGTH,mn),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,ws),ye.pixelStorei(k.UNPACK_SKIP_ROWS,ln),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Ua),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Pe),ye.unbindTexture()},this.initRenderTarget=function(M){S.get(M).__webglFramebuffer===void 0&&B.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?B.setTextureCube(M,0):M.isData3DTexture?B.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?B.setTexture2DArray(M,0):B.setTexture2D(M,0),ye.unbindTexture()},this.resetState=function(){Q=0,K=0,le=null,ye.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};function Nd(n,e){if(e===ud)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===zr||e===aa){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===zr)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Im(n){let e=new Map,t=new Map,i=n.clone();return Pm(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Pm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Pm(n.children[i],e.children[i],t)}var Xr=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Ac(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ac(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new th(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Vi.extractUrlBase(e);o=Vi.resolveURL(c,this.path)}else o=Vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Pr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Fm){try{o[$e.KHR_BINARY_GLTF]=new nh(e)}catch(d){s&&s(d);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ch(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case $e.KHR_MATERIALS_UNLIT:o[d]=new kd;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[d]=new ih(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[d]=new sh;break;case $e.KHR_MESH_QUANTIZATION:o[d]=new rh;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function cb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function At(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bd=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Te(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],_n);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new fs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zo(u),c.distance=d;break;case"spot":c=new Ko(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},kd=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return hi}extendParams(e,t,i){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(r,r)}return Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_n)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Dt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],_n),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],_n),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Dt)),Promise.all(s)}},Jd=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return At(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Qd=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},eh=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Ac=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},th=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let g of d){let v=new Xe,m=new z,p=new xn,b=new z(1,1,1),R=new No(g.geometry,g.material,h);for(let A=0;A<h;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,A),l.SCALE&&b.fromBufferAttribute(l.SCALE,A),R.setMatrixAt(A,v.compose(m,p,b));let w=null;for(let A in l)if(A==="_COLOR_0"){let E=l[A];R.instanceColor=new Oi(E.array,E.itemSize,E.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(w===null){let x=R.geometry;w=new zt,w.name=x.name;for(let T in x.attributes)w.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)w.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)w.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),R.geometry=w}let E=l[A];w.setAttribute(A,new Oi(E.array,E.itemSize,E.normalized))}St.prototype.copy.call(R,g),this.parser.assignFinalMaterial(R),f.push(R)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Fm="glTF",ha=12,Lm={JSON:1313821514,BIN:5130562},nh=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ha),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ha,r=new DataView(e,ha),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Lm.JSON){let c=new Uint8Array(e,ha+o,a);this.content=i.decode(c)}else if(l===Lm.BIN){let c=ha+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ih=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let d=ah[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=ah[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],f=Wr[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}d(f)},a,c,_n,h)})})}},sh=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},rh=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Rc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,d=(i-t)/u,h=d*d,f=h*d,g=e*c,v=g-c,m=-2*f+3*h,p=f-h,b=1-m,R=p-h+d;for(let w=0;w!==a;w++){let A=o[v+w+a],E=o[v+w+l]*u,x=o[g+w+a],T=o[g+w]*u;r[w]=b*A+R*E+m*x+p*T}return r}},ub=new xn,oh=class extends Rc{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return ub.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dm={9728:Nt,9729:Xt,9984:Ul,9985:Br,9986:Vs,9987:qn},Nm={33071:Gn,33648:_r,10497:Wn},Ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},db={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Ps},Fd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ni({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),n.DefaultMaterial}function qs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function vi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fb(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(i){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function pb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mb(n){let e,t=n.extensions&&n.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Od(t.attributes):e=n.indices+":"+Od(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Od(n.targets[i]);return e}function Od(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function lh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _b=new Xe,ch=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new Xo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return qs(r,a,s),vi(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Vi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ud[s.type],a=Wr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Wt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ud[s.type],c=Wr[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==d){let p=Math.floor(h/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,R=t.cache.get(b);R||(v=new c(a,p*f,s.count*f/u),R=new Tr(v,f/u),t.cache.add(b,R)),m=new Er(R,l,h%f/u,g)}else a===null?v=new c(s.count*l):v=new c(a,h,s.count*l),m=new Wt(v,l,g);if(s.sparse!==void 0){let p=Ud.SCALAR,b=Wr[s.sparse.indices.componentType],R=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,A=new b(o[1],R,s.sparse.count*p),E=new c(o[2],w,s.sparse.count*l);a!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,T=A.length;x<T;x++){let I=A[x];if(m.setX(I,E[x*l]),l>=2&&m.setY(I,E[x*l+1]),l>=3&&m.setZ(I,E[x*l+2]),l>=4&&m.setW(I,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Dm[h.magFilter]||Xt,u.minFilter=Dm[h.minFilter]||qn,u.wrapS=Nm[h.wrapS]||Wn,u.wrapT=Nm[h.wrapT]||Wn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Nt&&u.minFilter!==Xt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,g){t.parse(h,f,g)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new qt(m);p.needsUpdate=!0,f(p)}),t.load(Vi.resolveURL(h,r.path),v,void 0,g)})})}let d=u.then(function(h){return c===!0&&a.revokeObjectURL(l),vi(h,o),h.userData.mimeType=o.mimeType||gb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ds,dn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Cr,dn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ni}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){let d=s[$e.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],_n),a.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Dt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Xn);let u=r.alphaMode||Fd.OPAQUE;if(u===Fd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Fd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==hi&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==hi&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==hi){let d=r.emissiveFactor;a.emissive=new Te().setRGB(d[0],d[1],d[2],_n)}return r.emissiveTexture!==void 0&&o!==hi&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),vi(d,r),t.associations.set(d,{materials:e}),r.extensions&&qs(s,d,r),d})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Um(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=mb(c),d=s[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Um(new zt,c,t),c.mode===Kn.TRIANGLE_STRIP?h=h.then(f=>Nd(f,aa)):c.mode===Kn.TRIANGLE_FAN&&(h=h.then(f=>Nd(f,zr))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?hb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let v=u[f],m=o[f],p,b=c[f];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0){let R=r.isSkinnedMesh===!0,w=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");R&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=R&&w?new Lo(v,b):new ft(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Kn.LINES)p=new Uo(v,b);else if(m.mode===Kn.LINE_STRIP)p=new Ns(v,b);else if(m.mode===Kn.LINE_LOOP)p=new Fo(v,b);else if(m.mode===Kn.POINTS)p=new Us(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&pb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vi(p,r),m.extensions&&qs(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&qs(s,d[0],r),d[0];let h=new En;r.extensions&&qs(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Vt(vc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),vi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){a.push(d);let h=new Xe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Do(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],v=d[3],m=d[4],p=[];for(let R=0,w=h.length;R<w;R++){let A=h[R],E=f[R],x=g[R],T=v[R],I=m[R];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=i._createAnimationTracks(A,E,x,T,I);if(C)for(let D=0;D<C.length;D++)p.push(C[D])}let b=new Wo(r,void 0,p);return vi(b,s),b})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,_b)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new z().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ar:c.length>1?u=new En:c.length===1?u=c[0]:u=new St,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=o),vi(u,r),r.extensions&&qs(i,u,r),r.matrix!==void 0){let d=new Xe;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new En;i.name&&(r.name=s.createUniqueName(i.name)),vi(r,i),i.extensions&&qs(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){let h=l[u];h.parent!==null?r.add(Im(h)):r.add(h)}let c=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof dn||h instanceof qt)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ms[r.path]===ms.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ms[r.path]){case ms.weights:u=zi;break;case ms.rotation:u=Hi;break;case ms.translation:case ms.scale:u=hs;break;default:i.itemSize===1?u=zi:u=hs;break}let d=s.interpolation!==void 0?db[s.interpolation]:Ls,h=this._getArrayFromAccessor(i);for(let f=0,g=l.length;f<g;f++){let v=new u(l[f]+"."+ms[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=lh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Hi?oh:Rc;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xb(n,e,t){let i=e.attributes,s=new On;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let u=lh(Wr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,l=new z;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let v=lh(Wr[h.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Um(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=ah[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return Je.workingColorSpace!==_n&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),vi(n,e),xb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fb(n,e.targets,t):n})}var Bm="maydan_btns_v1",yb=[{id:"fire",t:"\u0646\u0627\u0631",x:.88,y:.8,s:.21,act:"fire"},{id:"fire2",t:"\u0646\u0627\u0631",x:.34,y:.86,s:.15,act:"fire"},{id:"ads",t:"\u062A\u0635\u0648\u064A\u0628",x:.72,y:.9,s:.15,act:"ads"},{id:"reload",t:"\u062A\u0639\u0645\u064A\u0631",x:.92,y:.6,s:.12,act:"reload"},{id:"swap",t:"\u062A\u0628\u062F\u064A\u0644",x:.78,y:.64,s:.12,act:"swap"},{id:"cam",t:"\u0646\u0638\u0631",x:.5,y:.62,s:.14,act:"cam"}];function vb(){let n={};try{n=JSON.parse(localStorage.getItem(Bm)||"{}")}catch{n={}}return yb.map(e=>Object.assign({},e,n[e.id]||{}))}function Om(n){let e={};for(let t of n)e[t.id]={x:t.x,y:t.y,s:t.s};try{localStorage.setItem(Bm,JSON.stringify(e))}catch{}}function km(n,e,t,i,s){if(!("ontouchstart"in window)&&!/Android|iPhone/i.test(navigator.userAgent)&&!location.search.includes("touch"))return;let r=document.createElement("div");r.id="tc",r.style.cssText="position:fixed;inset:0;touch-action:none;z-index:5",document.body.appendChild(r);let o=vb(),a=!1,l=document.createElement("div"),c=document.createElement("div");l.style.cssText="position:absolute;left:4vmin;bottom:6vmin;width:26vmin;height:26vmin;border-radius:50%;background:#ffffff18;border:2px solid #ffffff40",c.style.cssText="position:absolute;left:9vmin;bottom:11vmin;width:16vmin;height:16vmin;border-radius:50%;background:#ffffff30;border:2px solid #ffffff55",r.appendChild(l),r.appendChild(c);let u={},d=(I,C)=>{let D=Math.min(innerWidth,innerHeight);C.style.width=C.style.height=I.s*D+"px",C.style.left=I.x*innerWidth-I.s*D/2+"px",C.style.top=I.y*innerHeight-I.s*D/2+"px"};for(let I of o){let C=document.createElement("div");C.textContent=I.t,C.dataset.id=I.id,C.style.cssText="position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font:bold 4vmin sans-serif;user-select:none;text-shadow:0 1px 2px #0008;background:"+(I.act==="fire"?"#d9402088":"#ffffff20")+";border:2px solid "+(I.act==="fire"?"#ff6a4a99":"#ffffff55"),r.appendChild(C),u[I.id]=C,d(I,C)}let h=document.createElement("div");h.textContent="\u2699",h.style.cssText="position:absolute;right:2vmin;top:2vmin;width:9vmin;height:9vmin;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#00000055;border:2px solid #ffffff44;color:#fff;font:bold 5vmin sans-serif",r.appendChild(h);let f=I=>o.find(C=>C.id===I),g=I=>{for(let C of o){let D=u[C.id],H=D.getBoundingClientRect();if(I.clientX>=H.left&&I.clientX<=H.right&&I.clientY>=H.top&&I.clientY<=H.bottom)return C}return null},v=I=>{I.act==="fire"?(n.firing=1,t()):I.act==="ads"?n.ads=n.ads?0:1:I.act==="reload"?i():I.act==="swap"&&s&&s()},m=null,p=null,b,R,w=null,A=null,E=null,x=null;r.addEventListener("touchstart",I=>{I.preventDefault();for(let C of I.changedTouches){if(a){let H=g(C);if(H){A={b:H,t0:{x:C.clientX,y:C.clientY},orig:{x:H.x,y:H.y}};continue}}let D=g(C);if(D&&D.act==="cam"){E=C.identifier,x={x:C.clientX,y:C.clientY};continue}if(D){D.act==="fire"?(w=C.identifier,n.firing=1,t(),u[D.id].style.background="#ff4a2acc"):v(D);continue}C.clientX<innerWidth*.42&&m===null?(m=C.identifier,b={x:C.clientX,y:C.clientY}):p===null&&(p=C.identifier,R={x:C.clientX,y:C.clientY})}},{passive:!1}),r.addEventListener("touchmove",I=>{I.preventDefault();for(let C of I.changedTouches){if(A){let D=A.b;D.x=A.orig.x+(C.clientX-A.t0.x)/innerWidth,D.y=A.orig.y+(C.clientY-A.t0.y)/innerHeight,D.x=Math.max(.05,Math.min(.95,D.x)),D.y=Math.max(.05,Math.min(.95,D.y)),d(D,u[D.id]);continue}if(C.identifier===m){let D=(C.clientX-b.x)/50,H=(C.clientY-b.y)/50;e.KeyD=D>.3,e.KeyA=D<-.3,e.KeyS=H>.3,e.KeyW=H<-.3;let q=Math.min(1,Math.hypot(D,H)),N=Math.atan2(H,D);c.style.transform=`translate(${Math.cos(N)*q*30}px,${Math.sin(N)*q*30}px)`}else if(C.identifier===E){let D=n.ads?.0025:.005;n.yaw-=(C.clientX-x.x)*D,n.pitch=Math.max(-1.4,Math.min(1.4,n.pitch-(C.clientY-x.y)*D)),x={x:C.clientX,y:C.clientY}}else if(C.identifier===p){let D=n.ads?.0025:.005;n.yaw-=(C.clientX-R.x)*D,n.pitch=Math.max(-1.4,Math.min(1.4,n.pitch-(C.clientY-R.y)*D)),R={x:C.clientX,y:C.clientY}}}},{passive:!1});let T=I=>{for(let C of I.changedTouches)if(A&&(Om(o),A=null),C.identifier===m&&(m=null,e.KeyW=e.KeyA=e.KeyS=e.KeyD=0,c.style.transform=""),C.identifier===p&&(p=null),C.identifier===E&&(E=null,x=null),C.identifier===w){w=null,n.firing=0;for(let D of o)D.act==="fire"&&(u[D.id].style.background="#d9402088")}};r.addEventListener("touchend",T),r.addEventListener("touchcancel",T),h.addEventListener("touchstart",I=>{I.preventDefault(),I.stopPropagation(),a=!a,r.style.background=a?"#00000022":"",h.style.background=a?"#0a84ffcc":"#00000055";for(let C of o)u[C.id].style.opacity=a?".85":"1";a||Om(o)},{passive:!1}),addEventListener("resize",()=>{for(let I of o)d(I,u[I.id])}),window.__BTN=()=>({editing:a,layout:o.map(I=>({id:I.id,x:+I.x.toFixed(3),y:+I.y.toFixed(3),s:I.s}))})}var Mb="assets/audio/",nn=null,qr=null,dh=!1,uh=new Map;function hh(){if(nn)return nn;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{nn=new n}catch{return null}return qr=nn.createGain(),qr.gain.value=.85,qr.connect(nn.destination),nn}function zm(){nn&&nn.state==="suspended"&&nn.resume().catch(()=>{})}function Hm(n){dh=!!n,qr&&(qr.gain.value=n?0:.85)}function Gm(n){if(!nn)return Promise.resolve(null);if(uh.has(n))return uh.get(n);let e=fetch(Mb+n).then(t=>t.ok?t.arrayBuffer():Promise.reject(0)).then(t=>new Promise((i,s)=>nn.decodeAudioData(t,i,s))).catch(()=>null);return uh.set(n,e),e}function Vm(n){if(hh())for(let e of n)Gm(e)}function kn(n,{vol:e=1,rate:t=1,pan:i=0,delay:s=0}={}){!nn||dh||Gm(n).then(r=>{if(!r||dh||!nn)return;let o=nn.createBufferSource();o.buffer=r,o.playbackRate.value=t;let a=nn.createGain();a.gain.value=e;let l=a;if(nn.createStereoPanner){let c=nn.createStereoPanner();c.pan.value=i,a.connect(c),l=c}o.connect(a),l.connect(qr),o.start(nn.currentTime+s)})}var bb={rifle:"m16a4",smg:"mp5k",shotgun:"s686",sniper:"m24",pistol:"p92",lmg:"m249",knife:"machete",m762:"beryl",scar_l:"scarl",kar98k:"kar98",pp19:"bizon",r1895:"r45",sawed_off:"s1897",qbz:"qbu"},Sb={rifle:"rifle",m416:"rifle",m16a4:"rifle",scar_l:"rifle",qbz:"rifle",aug:"rifle",m762:"rifle",groza:"rifle",smg:"smg",ump45:"smg",uzi:"smg",vector:"smg",pp19:"smg",tommy:"smg",lmg:"lmg",m249:"lmg",dp28:"lmg",sniper:"sniper",sks:"sniper",mini14:"sniper",mk14:"sniper",kar98k:"sniper",m24:"sniper",awm:"sniper",shotgun:"shotgun",s686:"shotgun",sawed_off:"shotgun",pistol:"pistol",p92:"pistol",p1911:"pistol",deagle:"pistol",r1895:"pistol",knife:"pistol",grenade:"pistol"};function Cc(n){return Sb[n]||"rifle"}var Mt={fire(n,e,t){let i=bb[n]||n,s=Cc(n),r=(Math.random()-.5)*.12;if(e){kn("suppressed/suppressed_shot_1.ogg",{vol:.8,pan:r});return}kn(t||"weapons/"+i+".ogg",{vol:s==="pistol"?.75:.95,rate:.97+Math.random()*.06,pan:r})},dryFire(){kn("handling/rifle_bolt_release.ogg",{vol:.5})},reload(n,e,t){kn(t||"handling/"+Cc(n)+"_reload_"+(e?"quick":"full")+".ogg",{vol:.85})},swap(n){kn("handling/"+Cc(n)+"_swap.ogg",{vol:.7})},ads(n,e){kn("handling/"+Cc(n)+"_ads_"+(e?"in":"out")+".ogg",{vol:.55})},step(n,e){let t=wb[n]||"concrete",i=["concrete","metal","asphalt","gravel"].includes(t),s=1+Math.floor(Math.random()*3);kn("footsteps/"+(i?"step_"+t+"_"+s:t+(e?"_run":"_walk"))+".ogg",{vol:e?.55:.35,rate:.95+Math.random()*.12})},hit(n){kn("hitmarkers/"+(n?"hit_headshot":"hit_body")+".ogg",{vol:.8})},kill(){kn("hitmarkers/kill_confirm.ogg",{vol:.8})},bullet(n){let e={sand:"sand",dirt:"dirt",wood:"wood",metal:"metal",rock:"concrete"}[n]||"concrete";kn("impacts/bullet_"+e+".ogg",{vol:.5})},ui(n){kn("ui/ui_"+(n||"click")+".ogg",{vol:.5})},loot(n){kn("loot/crate_"+(n?"open":"close")+".ogg",{vol:.7})},death(){kn("ui/death_cue.ogg",{vol:.8})}},wb={sand:"sand",dirt:"dirt",mud_brick:"concrete",concrete:"concrete",stone:"gravel",rock:"gravel",metal:"metal",wood:"wood",paving:"asphalt",asphalt:"asphalt"},Wm=["ui/ui_click.ogg","ui/ui_confirm.ogg","hitmarkers/hit_body.ogg","hitmarkers/hit_headshot.ogg","hitmarkers/kill_confirm.ogg","footsteps/step_concrete_1.ogg","footsteps/step_concrete_2.ogg","footsteps/step_concrete_3.ogg","footsteps/sand_walk.ogg","footsteps/sand_run.ogg","footsteps/step_metal_1.ogg","footsteps/step_gravel_1.ogg","footsteps/step_asphalt_1.ogg","footsteps/step_wood_walk_1.ogg","impacts/bullet_concrete.ogg","impacts/bullet_sand.ogg","loot/crate_open.ogg","loot/crate_close.ogg","ui/death_cue.ogg","handling/rifle_reload_full.ogg","handling/rifle_swap.ogg","handling/rifle_ads_in.ogg","handling/rifle_ads_out.ogg","handling/smg_reload_full.ogg","handling/pistol_reload_full.ogg","handling/sniper_reload_full.ogg","handling/shotgun_reload_full.ogg","handling/lmg_reload_full.ogg","weapons/m416.ogg","weapons/mp5k.ogg","weapons/s686.ogg","weapons/p92.ogg","weapons/m24.ogg","weapons/m249.ogg"];var fh={schema_version:1,game:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",source:"wpn_manifest.json (branch assets-weapons) \u2014 34 weapons",units:{damage:"per bullet at the body, 0-100 health scale (100 = full health)",rpm:"rounds per minute",reload_time:"seconds, tactical reload (round left in chamber)",reload_empty_time:"seconds, empty reload (bolt/charging handle released)",range_m:"metres where damage starts to fall off",falloff:"damage multiplier at max range (1.0 = no loss)",recoil_vertical:"degrees of muzzle climb per shot",recoil_horizontal:"degrees of horizontal kick per shot (magnitude, random sign)",spread_hip:"cone half-angle in degrees, hip fire",spread_ads:"cone half-angle in degrees, aimed",ads_time:"seconds from hip to fully aimed",move_speed_mult:"multiplier on base run speed while held",weight:"kg, counts against the backpack capacity"},categories:{"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629":"assault rifle",\u0642\u0646\u0627\u0635\u0629:"sniper / DMR",\u0631\u0634\u0627\u0634:"submachine gun",\u0645\u0633\u062F\u0633:"pistol",\u0634\u0648\u0632\u0646:"shotgun","\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641":"light machine gun",\u0633\u0643\u064A\u0646:"melee",\u0642\u0646\u0628\u0644\u0629:"throwable"},mount_rail_values:{picatinny:"flat top rail, takes any optic",ak_side:"AK side mount (dovetail), AK-pattern optics only",bolt_scope:"bolt-action scope bases, sniper scopes only",integrated:"fixed optic, no swap",none:"no optic socket"},weapons:[{id:"rifle",name_ar:"AKM",name_en:"AKM",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_rifle.glb",damage:47,headshot_mult:2,rpm:600,auto:!0,mag_size:30,reload_time:2.5,reload_empty_time:3.4,range_m:350,falloff:.75,recoil_vertical:2.2,recoil_horizontal:1.4,spread_hip:4,spread_ads:.8,ads_time:.32,move_speed_mult:.95,sound_fire:"weapons/akm.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"ak_side",weight:3.6,loot_tier:2},{id:"m416",name_ar:"\u0625\u0645 \u0664\u0661\u0666",name_en:"M416",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m416.glb",damage:41,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.1,reload_empty_time:3,range_m:380,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.9,spread_hip:3.5,spread_ads:.6,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/m416.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.4,loot_tier:2},{id:"m762",name_ar:"\u0625\u0645 \u0667\u0666\u0662",name_en:"Beryl M762",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m762.glb",damage:46,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.4,reload_empty_time:3.3,range_m:340,falloff:.75,recoil_vertical:2.4,recoil_horizontal:1.6,spread_hip:4.2,spread_ads:.85,ads_time:.32,move_speed_mult:.94,sound_fire:"weapons/beryl.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"ak_side",weight:3.8,loot_tier:2},{id:"scar_l",name_ar:"\u0633\u0643\u0627\u0631-\u0625\u0644",name_en:"SCAR-L",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_scar_l.glb",damage:41,headshot_mult:2,rpm:625,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:380,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.95,spread_hip:3.6,spread_ads:.62,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/scarl.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.3,loot_tier:2},{id:"qbz",name_ar:"\u0643\u064A\u0648 \u0628\u064A \u0632\u062F",name_en:"QBZ-95",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_qbz.glb",damage:41,headshot_mult:2,rpm:650,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:370,falloff:.8,recoil_vertical:1.5,recoil_horizontal:.9,spread_hip:3.5,spread_ads:.6,ads_time:.3,move_speed_mult:.95,sound_fire:"weapons/qbu.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.3,loot_tier:2},{id:"m16a4",name_ar:"\u0625\u0645 \u0661\u0666 \u0625\u064A\u0647 \u0664",name_en:"M16A4",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_m16a4.glb",damage:41,headshot_mult:2,rpm:750,auto:!1,mag_size:30,reload_time:2,reload_empty_time:2.9,range_m:400,falloff:.82,recoil_vertical:1.3,recoil_horizontal:.8,spread_hip:3.3,spread_ads:.55,ads_time:.29,move_speed_mult:.96,sound_fire:"weapons/m16a4.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.2,loot_tier:2,note_ar:"\u0636\u0631\u0628 \u062B\u0644\u0627\u062B\u064A (burst) \u0645\u0634 \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643 \u0643\u0627\u0645\u0644."},{id:"groza",name_ar:"\u062C\u0631\u0648\u0632\u0627",name_en:"Groza",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_groza.glb",damage:47,headshot_mult:2,rpm:750,auto:!0,mag_size:30,reload_time:2.6,reload_empty_time:3.5,range_m:300,falloff:.72,recoil_vertical:1.9,recoil_horizontal:1.2,spread_hip:3.8,spread_ads:.75,ads_time:.33,move_speed_mult:.94,sound_fire:"weapons/groza.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.5,loot_tier:3},{id:"aug",name_ar:"\u0623\u0648\u062C",name_en:"AUG A3",category:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629",category_en:"ar",model_file:"wpn_aug.glb",damage:41,headshot_mult:2,rpm:700,auto:!0,mag_size:30,reload_time:2.2,reload_empty_time:3.1,range_m:390,falloff:.82,recoil_vertical:1.2,recoil_horizontal:.7,spread_hip:3.2,spread_ads:.5,ads_time:.28,move_speed_mult:.95,sound_fire:"weapons/aug.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"integrated",weight:3.6,loot_tier:3,note_ar:"\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0641\u064A\u0647 \u0633\u0643\u0648\u0628 \u0645\u062F\u0645\u062C\u061B \u0644\u0648 \u0627\u0644\u0644\u0627\u0639\u0628 \u0631\u0643\u0651\u0628 \u0633\u0643\u0648\u0628 \u062A\u0627\u0646\u064A \u064A\u062A\u062D\u0633\u0628 \u0628\u062F\u0644\u0647."},{id:"smg",name_ar:"\u0631\u0634\u0627\u0634 \u0622\u0644\u064A",name_en:"SMG (base)",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_smg.glb",damage:30,headshot_mult:2,rpm:800,auto:!0,mag_size:30,reload_time:1.9,reload_empty_time:2.7,range_m:120,falloff:.6,recoil_vertical:1,recoil_horizontal:.7,spread_hip:2.5,spread_ads:.85,ads_time:.25,move_speed_mult:.98,sound_fire:"weapons/mp5k.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.6,loot_tier:1},{id:"ump45",name_ar:"\u064A\u0648 \u0625\u0645 \u0628\u064A \u0664\u0665",name_en:"UMP45",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_ump45.glb",damage:35,headshot_mult:2,rpm:650,auto:!0,mag_size:25,reload_time:2,reload_empty_time:2.8,range_m:130,falloff:.62,recoil_vertical:1,recoil_horizontal:.7,spread_hip:2.6,spread_ads:.85,ads_time:.26,move_speed_mult:.98,sound_fire:"weapons/ump45.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.5,loot_tier:2},{id:"uzi",name_ar:"\u0623\u0648\u0632\u064A",name_en:"UZI",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_uzi.glb",damage:26,headshot_mult:2,rpm:1e3,auto:!0,mag_size:25,reload_time:1.7,reload_empty_time:2.5,range_m:90,falloff:.55,recoil_vertical:.9,recoil_horizontal:.8,spread_hip:2.8,spread_ads:.95,ads_time:.22,move_speed_mult:1,sound_fire:"weapons/uzi.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:2.4,loot_tier:1},{id:"vector",name_ar:"\u0641\u064A\u0643\u062A\u0648\u0631",name_en:"Vector",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_vector.glb",damage:31,headshot_mult:2,rpm:1100,auto:!0,mag_size:19,reload_time:1.8,reload_empty_time:2.6,range_m:100,falloff:.58,recoil_vertical:.8,recoil_horizontal:.6,spread_hip:2.4,spread_ads:.8,ads_time:.24,move_speed_mult:.99,sound_fire:"weapons/vector.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.7,loot_tier:2},{id:"tommy",name_ar:"\u062A\u0648\u0645\u064A",name_en:"Tommy Gun",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_tommy.glb",damage:38,headshot_mult:2,rpm:700,auto:!0,mag_size:50,reload_time:2.6,reload_empty_time:3.6,range_m:140,falloff:.65,recoil_vertical:1.2,recoil_horizontal:.9,spread_hip:2.9,spread_ads:.9,ads_time:.28,move_speed_mult:.95,sound_fire:"weapons/tommy.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:4.5,loot_tier:1,note_ar:"\u0645\u062E\u0632\u0646 \u0637\u0628\u0644\u0629 \u0665\u0660 \u2014 \u0623\u062B\u0642\u0644 \u0645\u0646 \u0628\u0627\u0642\u064A \u0627\u0644\u0631\u0634\u0627\u0634\u0627\u062A."},{id:"pp19",name_ar:"\u0628\u064A \u0628\u064A-\u0661\u0669",name_en:"PP-19 Bizon",category:"\u0631\u0634\u0627\u0634",category_en:"smg",model_file:"wpn_pp19.glb",damage:35,headshot_mult:2,rpm:700,auto:!0,mag_size:53,reload_time:2.4,reload_empty_time:3.2,range_m:120,falloff:.6,recoil_vertical:1,recoil_horizontal:.8,spread_hip:2.6,spread_ads:.85,ads_time:.26,move_speed_mult:.98,sound_fire:"weapons/bizon.ogg",sound_reload:"handling/smg_reload_quick.ogg",sound_reload_empty:"handling/smg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.9,loot_tier:2,note_ar:"\u0645\u062E\u0632\u0646 \u062D\u0644\u0632\u0648\u0646\u064A \u0665\u0663."},{id:"shotgun",name_ar:"\u0634\u0648\u0632\u0646",name_en:"Shotgun (pump)",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_shotgun.glb",damage:108,headshot_mult:1.5,rpm:90,auto:!1,mag_size:5,reload_time:4.5,reload_empty_time:4.5,range_m:35,falloff:.25,recoil_vertical:3.2,recoil_horizontal:1,spread_hip:5,spread_ads:3.5,ads_time:.35,move_speed_mult:.96,sound_fire:"weapons/s1897.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:3.6,loot_tier:1,pellets:9,damage_per_pellet:12,note_ar:"\u0669 \u062D\u0628\u064A\u0628\u0627\u062A \xD7 \u0661\u0662 \u0636\u0631\u0631. \u0627\u0644\u062A\u0644\u0642\u064A\u0645 \u062D\u0628\u0629 \u062D\u0628\u0629 \u2014 reload_time \u0645\u0646 \u0641\u0627\u0636\u064A."},{id:"s686",name_ar:"\u0625\u0633 \u0666\u0668\u0666",name_en:"S686",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_s686.glb",damage:117,headshot_mult:1.5,rpm:200,auto:!1,mag_size:2,reload_time:2.2,reload_empty_time:2.2,range_m:30,falloff:.22,recoil_vertical:3.5,recoil_horizontal:1.2,spread_hip:5.2,spread_ads:3.6,ads_time:.34,move_speed_mult:.96,sound_fire:"weapons/s686.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:3.4,loot_tier:1,pellets:9,damage_per_pellet:13,note_ar:"\u0645\u0627\u0633\u0648\u0631\u062A\u064A\u0646 \u2014 \u0637\u0644\u0642\u062A\u064A\u0646 \u0648\u0631\u0627 \u0628\u0639\u0636 \u0628\u0633\u0631\u0639\u0629."},{id:"sawed_off",name_ar:"\u0634\u0648\u0632\u0646 \u0645\u0642\u0635\u0648\u0635",name_en:"Sawed-off",category:"\u0634\u0648\u0632\u0646",category_en:"shotgun",model_file:"wpn_sawed_off.glb",damage:99,headshot_mult:1.5,rpm:200,auto:!1,mag_size:2,reload_time:2,reload_empty_time:2,range_m:20,falloff:.18,recoil_vertical:3.8,recoil_horizontal:1.5,spread_hip:5.8,spread_ads:4.2,ads_time:.3,move_speed_mult:1,sound_fire:"weapons/s686.ogg",sound_reload:"handling/shotgun_reload_quick.ogg",sound_reload_empty:"handling/shotgun_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:2.4,loot_tier:1,pellets:9,damage_per_pellet:11,note_ar:"\u0645\u062F\u0649 \u0642\u0635\u064A\u0631 \u062C\u062F\u0627\u064B\u060C \u0636\u0631\u0631 \u0639\u0627\u0644\u064A \u0641\u064A \u0627\u0644\u0648\u0634."},{id:"sniper",name_ar:"\u0642\u0646\u0627\u0635\u0629",name_en:"Bolt-action sniper",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_sniper.glb",damage:90,headshot_mult:2.5,rpm:45,auto:!1,mag_size:5,reload_time:2.8,reload_empty_time:4.2,range_m:600,falloff:.95,recoil_vertical:4.5,recoil_horizontal:.6,spread_hip:5.5,spread_ads:.15,ads_time:.45,move_speed_mult:.85,sound_fire:"weapons/mosin.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:4.1,loot_tier:3},{id:"kar98k",name_ar:"\u0643\u0627\u0631 \u0669\u0668",name_en:"Kar98k",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_kar98k.glb",damage:95,headshot_mult:2.5,rpm:45,auto:!1,mag_size:5,reload_time:3,reload_empty_time:4.4,range_m:650,falloff:.95,recoil_vertical:4.8,recoil_horizontal:.6,spread_hip:5.6,spread_ads:.12,ads_time:.46,move_speed_mult:.84,sound_fire:"weapons/kar98.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:3.9,loot_tier:2},{id:"m24",name_ar:"\u0625\u0645 \u0662\u0664",name_en:"M24",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_m24.glb",damage:88,headshot_mult:2.5,rpm:50,auto:!1,mag_size:5,reload_time:2.9,reload_empty_time:4.3,range_m:620,falloff:.95,recoil_vertical:4.5,recoil_horizontal:.55,spread_hip:5.5,spread_ads:.12,ads_time:.44,move_speed_mult:.85,sound_fire:"weapons/m24.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:4,loot_tier:2},{id:"awm",name_ar:"\u0625\u064A\u0647 \u062F\u0628\u0644\u064A\u0648 \u0625\u0645",name_en:"AWM",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_awm.glb",damage:120,headshot_mult:2.5,rpm:40,auto:!1,mag_size:5,reload_time:3.2,reload_empty_time:4.6,range_m:800,falloff:.98,recoil_vertical:5.5,recoil_horizontal:.6,spread_hip:6,spread_ads:.1,ads_time:.48,move_speed_mult:.82,sound_fire:"weapons/awm.ogg",sound_reload:"handling/sniper_reload_quick.ogg",sound_reload_empty:"handling/sniper_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"bolt_scope",weight:6.5,loot_tier:3,note_ar:"\u0623\u0642\u0648\u0649 \u0633\u0644\u0627\u062D \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u2014 \u0636\u0631\u0628\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u064A \u0627\u0644\u0631\u0627\u0633 \u0643\u0627\u0641\u064A\u0629."},{id:"sks",name_ar:"\u0625\u0633 \u0643\u064A \u0625\u0633",name_en:"SKS",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_sks.glb",damage:55,headshot_mult:2.5,rpm:400,auto:!1,mag_size:10,reload_time:2.4,reload_empty_time:3.4,range_m:450,falloff:.88,recoil_vertical:2,recoil_horizontal:1.2,spread_hip:3,spread_ads:.35,ads_time:.38,move_speed_mult:.9,sound_fire:"weapons/sks.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:3.9,loot_tier:2},{id:"mini14",name_ar:"\u0645\u064A\u0646\u064A \u0661\u0664",name_en:"Mini 14",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_mini14.glb",damage:46,headshot_mult:2.5,rpm:450,auto:!1,mag_size:20,reload_time:2.2,reload_empty_time:3.1,range_m:420,falloff:.88,recoil_vertical:1.6,recoil_horizontal:.9,spread_hip:2.8,spread_ads:.3,ads_time:.36,move_speed_mult:.92,sound_fire:"weapons/mini14.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:2.9,loot_tier:2},{id:"mk14",name_ar:"\u0625\u0645 \u0643\u064A \u0661\u0664",name_en:"Mk14 EBR",category:"\u0642\u0646\u0627\u0635\u0629",category_en:"sniper",model_file:"wpn_mk14.glb",damage:61,headshot_mult:2.5,rpm:400,auto:!0,mag_size:10,reload_time:2.5,reload_empty_time:3.5,range_m:500,falloff:.9,recoil_vertical:2.2,recoil_horizontal:1.4,spread_hip:3.2,spread_ads:.4,ads_time:.4,move_speed_mult:.88,sound_fire:"weapons/mk14.ogg",sound_reload:"handling/rifle_reload_quick.ogg",sound_reload_empty:"handling/rifle_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:5.1,loot_tier:3},{id:"lmg",name_ar:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",name_en:"LMG (base)",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_lmg.glb",damage:40,headshot_mult:2,rpm:750,auto:!0,mag_size:100,reload_time:4.5,reload_empty_time:6,range_m:400,falloff:.7,recoil_vertical:2,recoil_horizontal:1.5,spread_hip:4.5,spread_ads:.9,ads_time:.45,move_speed_mult:.8,sound_fire:"weapons/mg3.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:8,loot_tier:3},{id:"dp28",name_ar:"\u062F\u064A \u0628\u064A \u0662\u0668",name_en:"DP-28",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_dp28.glb",damage:51,headshot_mult:2,rpm:550,auto:!0,mag_size:47,reload_time:4,reload_empty_time:5.2,range_m:400,falloff:.72,recoil_vertical:1.8,recoil_horizontal:1.2,spread_hip:4.2,spread_ads:.85,ads_time:.44,move_speed_mult:.82,sound_fire:"weapons/dp28.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:9.1,loot_tier:2,note_ar:"\u0645\u062E\u0632\u0646 \u0628\u0627\u0646 \u0664\u0667 \u0641\u0648\u0642 \u2014 \u0628\u062F\u0648\u0646 \u0631\u064A\u0643\u0629 \u0633\u0643\u0648\u0628 \u0641\u064A \u0627\u0644\u0645\u0648\u062F\u064A\u0644."},{id:"m249",name_ar:"\u0625\u0645 \u0662\u0664\u0669",name_en:"M249",category:"\u0631\u0634\u0627\u0634 \u062E\u0641\u064A\u0641",category_en:"lmg",model_file:"wpn_m249.glb",damage:40,headshot_mult:2,rpm:750,auto:!0,mag_size:100,reload_time:5,reload_empty_time:7,range_m:420,falloff:.7,recoil_vertical:2.2,recoil_horizontal:1.6,spread_hip:4.6,spread_ads:.92,ads_time:.46,move_speed_mult:.78,sound_fire:"weapons/m249.ogg",sound_reload:"handling/lmg_reload_quick.ogg",sound_reload_empty:"handling/lmg_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"picatinny",weight:8,loot_tier:3},{id:"pistol",name_ar:"\u0645\u0633\u062F\u0633",name_en:"Pistol (base)",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_pistol.glb",damage:25,headshot_mult:2,rpm:400,auto:!1,mag_size:15,reload_time:1.4,reload_empty_time:1.9,range_m:60,falloff:.55,recoil_vertical:1.2,recoil_horizontal:.6,spread_hip:3,spread_ads:1,ads_time:.22,move_speed_mult:1,sound_fire:"weapons/p18c.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1,loot_tier:1},{id:"deagle",name_ar:"\u062F\u064A\u0632\u0631\u062A \u0625\u064A\u062C\u0644",name_en:"Desert Eagle",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_deagle.glb",damage:62,headshot_mult:2,rpm:220,auto:!1,mag_size:7,reload_time:1.7,reload_empty_time:2.2,range_m:90,falloff:.65,recoil_vertical:2.6,recoil_horizontal:1,spread_hip:3.6,spread_ads:1.2,ads_time:.28,move_speed_mult:.98,sound_fire:"weapons/deagle.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.9,loot_tier:2},{id:"p92",name_ar:"\u0628\u064A \u0669\u0662",name_en:"P92",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_p92.glb",damage:28,headshot_mult:2,rpm:450,auto:!1,mag_size:15,reload_time:1.4,reload_empty_time:1.9,range_m:65,falloff:.55,recoil_vertical:1.1,recoil_horizontal:.6,spread_hip:2.8,spread_ads:.95,ads_time:.21,move_speed_mult:1,sound_fire:"weapons/p92.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:.96,loot_tier:1},{id:"p1911",name_ar:"\u0628\u064A \u0661\u0669\u0661\u0661",name_en:"P1911",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_p1911.glb",damage:42,headshot_mult:2,rpm:380,auto:!1,mag_size:7,reload_time:1.5,reload_empty_time:2,range_m:70,falloff:.58,recoil_vertical:1.5,recoil_horizontal:.7,spread_hip:3,spread_ads:1,ads_time:.23,move_speed_mult:1,sound_fire:"weapons/p1911.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.1,loot_tier:1},{id:"r1895",name_ar:"\u0622\u0631 \u0661\u0668\u0669\u0665",name_en:"R1895",category:"\u0645\u0633\u062F\u0633",category_en:"pistol",model_file:"wpn_r1895.glb",damage:55,headshot_mult:2,rpm:150,auto:!1,mag_size:6,reload_time:2.8,reload_empty_time:4.5,range_m:80,falloff:.6,recoil_vertical:2.4,recoil_horizontal:.8,spread_hip:3.4,spread_ads:1.1,ads_time:.3,move_speed_mult:.98,sound_fire:"weapons/r45.ogg",sound_reload:"handling/pistol_reload_quick.ogg",sound_reload_empty:"handling/pistol_reload_full.ogg",sound_empty:"handling/dry_fire.ogg",mount_rail:"none",weight:1.2,loot_tier:1,note_ar:"\u0623\u0633\u0637\u0648\u0627\u0646\u0629 \u0666 \u2014 \u0627\u0644\u062A\u0644\u0642\u064A\u0645 \u0637\u0644\u0642\u0629 \u0637\u0644\u0642\u0629\u060C \u0628\u0637\u064A\u0621."},{id:"knife",name_ar:"\u0633\u0643\u064A\u0646 \u0642\u062A\u0627\u0644",name_en:"Combat knife",category:"\u0633\u0643\u064A\u0646",category_en:"melee",model_file:"wpn_knife.glb",damage:55,headshot_mult:1,rpm:120,auto:!1,mag_size:0,reload_time:null,reload_empty_time:null,range_m:1.5,falloff:1,recoil_vertical:0,recoil_horizontal:0,spread_hip:0,spread_ads:0,ads_time:null,move_speed_mult:1.05,sound_fire:"weapons/machete.ogg",sound_reload:null,sound_reload_empty:null,sound_empty:null,mount_rail:"none",weight:.3,loot_tier:1,note_ar:"\u0633\u0644\u0627\u062D \u0623\u0628\u064A\u0636 \u2014 \u0645\u0641\u064A\u0634 \u0637\u0644\u0642\u0627\u062A \u0648\u0644\u0627 \u0645\u062C\u0644\u0629 \u0648\u0644\u0627 \u0633\u0643\u0648\u0628."},{id:"grenade",name_ar:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",name_en:"Frag grenade",category:"\u0642\u0646\u0628\u0644\u0629",category_en:"throwable",model_file:"wpn_grenade.glb",damage:150,headshot_mult:1,rpm:null,auto:!1,mag_size:1,reload_time:null,reload_empty_time:null,range_m:30,falloff:.15,recoil_vertical:0,recoil_horizontal:0,spread_hip:0,spread_ads:0,ads_time:null,move_speed_mult:1,sound_fire:"grenade/grenade_pin_pull.ogg",sound_reload:null,sound_reload_empty:null,sound_empty:null,mount_rail:"none",weight:.4,loot_tier:2,explosion_radius_m:8,sound_explode:"explosions/explosion_frag.ogg",note_ar:"\u0636\u0631\u0631 \u0627\u0646\u0641\u062C\u0627\u0631 \u0661\u0665\u0660 \u0641\u064A \u0627\u0644\u0645\u0631\u0643\u0632 \u0639\u0644\u0649 \u0646\u0635\u0641 \u0642\u0637\u0631 \u0668 \u0645\u061B sound_fire = \u0633\u062D\u0628 \u0627\u0644\u0641\u062A\u064A\u0644\u060C \u0648\u0627\u0644\u0627\u0646\u0641\u062C\u0627\u0631 explosions/explosion_frag.ogg."}]};var Ys={schema_version:1,game:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",file:"loot_tables.json",branch:"mod-loot",updated:"2026-12-06",lang:"ar",depends_on:{wpn_specs:{branch:"mod-wpnspecs",path:"wpn_specs.json",schema_version:1,used_fields:["id","category_en","weight","loot_tier","mag_size"],rule:"\u0648\u0632\u0646 \u0643\u0644 \u0633\u0644\u0627\u062D \u0648\u0646\u062F\u0631\u062A\u0647 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641 \u062F\u0647\u060C \u0645\u0634 \u0645\u0643\u0631\u0631\u064A\u0646 \u0647\u0646\u0627."},maps:{branch:"assets-maps",path:"maydan-saqr-all.zip \u2192 maps/map_*.json",used_fields:["meta.map_id","meta.mode_id","meta.name_ar","loot_points[].id","loot_points[].tier","loot_points[].kind","loot_points[].position"]},engine:{branch:"maydan-src",paths:["src/data.js","src/main.js"],used:["LOOT (\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A)","spawnMapLoot","addLoot","AMMO"]},strings:{branch:"mod-strings",path:"strings_ar.json",used:"\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"}},fairness:{rule:"\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0628\u062A\u062F\u064A \u0645\u064A\u0632\u0629 \u0642\u062A\u0627\u0644\u064A\u0629 \u0644\u062D\u062F \u0639\u0644\u0649 \u062D\u0633\u0627\u0628 \u0627\u0644\u062A\u0627\u0646\u064A. \u0627\u0644\u0646\u062F\u0631\u0629 \u0644\u0644\u0634\u0643\u0644 \u0645\u0634 \u0644\u0644\u0642\u0648\u0629.",rules:["\u0627\u0644\u0646\u062F\u0631\u0629 \u0645\u0634 \u0628\u062A\u063A\u064A\u0631 \u0623\u064A \u0631\u0642\u0645: \u0636\u0631\u0631 \u0627\u0644\u0633\u0644\u0627\u062D \u0648\u0645\u0639\u062F\u0644 \u0646\u0627\u0631\u0647 \u0648\u0645\u062C\u0644\u062A\u0647 \u0648\u0627\u0631\u062A\u062F\u0627\u062F\u0647 \u0643\u0644\u0647\u0627 \u0645\u0646 wpn_specs.json \u0632\u064A \u0645\u0627 \u0647\u064A\u060C \u0645\u0647\u0645\u0627 \u0643\u0627\u0646\u062A \u0646\u062F\u0631\u062A\u0647.","\u0627\u0644\u062C\u062F\u0648\u0644 \u0648\u0627\u062D\u062F \u0644\u0643\u0644 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646. \u0645\u0641\u064A\u0634 \u0631\u0648\u0644 \u0644\u0643\u0644 \u0644\u0627\u0639\u0628 \u0648\u0644\u0627 \u0644\u0643\u0644 \u0641\u0631\u064A\u0642\u060C \u0648\u0645\u0641\u064A\u0634 \u062A\u0631\u062C\u064A\u062D \u0644\u062D\u062F.","\u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0645\u0646 \u0623\u064A \u062E\u0631\u064A\u0637\u0629 \u0628\u0646\u0641\u0633 \u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0633\u062E\u0629 (\u0623)\u060C \u0641\u0645\u0641\u064A\u0634 \u0646\u0633\u062E\u0629 \u0623\u0633\u0647\u0644 \u0641\u064A \u0627\u0644\u0644\u0648\u062A \u0645\u0646 \u0627\u0644\u062A\u0627\u0646\u064A\u0629.","\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0645\u0643\u0627\u0641\u0622\u062A \u0634\u0643\u0644\u064A \u0628\u0633: \u0645\u0644\u0627\u0628\u0633 \u0648\u0623\u0644\u0648\u0627\u0646\u060C \u0648\u0645\u0641\u064A\u0634 \u0641\u064A\u0647 \u0641\u0644\u0648\u0633 \u0648\u0644\u0627 \u062D\u0627\u062C\u0629 \u0628\u062A\u063A\u064A\u0631 \u0627\u0644\u0623\u0631\u0642\u0627\u0645.","\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0627\u062F\u0629 \u0645\u0635\u0645\u062A\u0629: \u0645\u0641\u064A\u0634 \u0634\u0641\u0627\u0641\u064A\u0629 \u0648\u0645\u0641\u064A\u0634 \u062F\u0645\u062C \u0645\u0639 \u0644\u0648\u0646 \u0627\u0644\u0623\u0631\u0636\u060C \u0641\u0627\u0644\u0644\u0648\u0646 \u0645\u0634 \u0628\u064A\u062E\u0641\u064A\u0643 \u0623\u0643\u062A\u0631.","\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647 \u0628\u062A\u062A\u0642\u0641\u0644: \u0643\u0644 \u0627\u0644\u0623\u0634\u0643\u0627\u0644 \u0648\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0644\u064A \u0645\u062A\u0627\u062D\u0629 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644 \u062A\u0641\u0636\u0644 \u0645\u062A\u0627\u062D\u0629."]},rarity:{tiers:[{id:"common",name_ar:"\u0639\u0627\u062F\u064A",wpn_specs_loot_tier:1,color:"#9aa7ad"},{id:"rare",name_ar:"\u0646\u0627\u062F\u0631",wpn_specs_loot_tier:2,color:"#3aa0d8"},{id:"epic",name_ar:"\u0623\u0633\u0637\u0648\u0631\u064A",wpn_specs_loot_tier:3,color:"#c9a227"}],tier_map_from_wpn_specs:{"1":"common","2":"rare","3":"epic"},stat_modifiers:"none",share_basis:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u062C\u0648\u0647 \u0627\u0644\u0641\u0626\u0629: \u0644\u0648 \u0637\u0644\u0639\u062A \u0627\u0644\u0641\u0626\u0629 \u062F\u064A\u060C \u0643\u0644 \u0645\u0633\u062A\u0648\u0649 \u0644\u064A\u0647 \u0627\u0644\u0646\u0633\u0628\u0629 \u062F\u064A. \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0644\u064A \u0641\u0626\u062A\u0647\u0627 \u0645\u0641\u064A\u0647\u0627\u0634 \u0648\u0644\u0627 \u0633\u0644\u0627\u062D = \u0635\u0641\u0631.",by_class_pct:{ar:{common:0,rare:75,epic:25},smg:{common:72,rare:28,epic:0},shotgun:{common:100,rare:0,epic:0},sniper:{common:0,rare:62,epic:38},lmg:{common:0,rare:45,epic:55},pistol:{common:85,rare:15,epic:0},melee:{common:100,rare:0,epic:0},throwable:{common:0,rare:100,epic:0}},by_class_tier_counts:{"ar|epic":2,"ar|rare":6,"lmg|epic":2,"lmg|rare":1,"melee|common":1,"pistol|common":4,"pistol|rare":1,"shotgun|common":3,"smg|common":3,"smg|rare":3,"sniper|epic":3,"sniper|rare":4,"throwable|rare":1},weapons:{rifle:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.6},m416:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.4},m762:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.8},scar_l:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.3},qbz:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.3},m16a4:{class:"ar",rarity:"rare",weight_kg_from_wpn_specs:3.2},groza:{class:"ar",rarity:"epic",weight_kg_from_wpn_specs:3.5},aug:{class:"ar",rarity:"epic",weight_kg_from_wpn_specs:3.6},smg:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:2.6},ump45:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.5},uzi:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:2.4},vector:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.7},tommy:{class:"smg",rarity:"common",weight_kg_from_wpn_specs:4.5},pp19:{class:"smg",rarity:"rare",weight_kg_from_wpn_specs:2.9},shotgun:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:3.6},s686:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:3.4},sawed_off:{class:"shotgun",rarity:"common",weight_kg_from_wpn_specs:2.4},sniper:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:4.1},kar98k:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:3.9},m24:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:4},awm:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:6.5},sks:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:3.9},mini14:{class:"sniper",rarity:"rare",weight_kg_from_wpn_specs:2.9},mk14:{class:"sniper",rarity:"epic",weight_kg_from_wpn_specs:5.1},lmg:{class:"lmg",rarity:"epic",weight_kg_from_wpn_specs:8},dp28:{class:"lmg",rarity:"rare",weight_kg_from_wpn_specs:9.1},m249:{class:"lmg",rarity:"epic",weight_kg_from_wpn_specs:8},pistol:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1},deagle:{class:"pistol",rarity:"rare",weight_kg_from_wpn_specs:1.9},p92:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:.96},p1911:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1.1},r1895:{class:"pistol",rarity:"common",weight_kg_from_wpn_specs:1.2},knife:{class:"melee",rarity:"common",weight_kg_from_wpn_specs:.3},grenade:{class:"throwable",rarity:"rare",weight_kg_from_wpn_specs:.4}}},ammo:{weight_unit:"\u0643\u062C\u0645 \u0644\u0644\u0637\u0644\u0642\u0629 \u0627\u0644\u0648\u0627\u062D\u062F\u0629",items:[{id:"5.56",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0665.\u0665\u0666",strings_key:"ammo_556",weight_kg_per_round:.012,stack:180,classes:["ar","sniper","lmg"]},{id:"7.62",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0667.\u0666\u0662",strings_key:"ammo_762",weight_kg_per_round:.016,stack:180,classes:["ar","sniper","lmg","pistol"]},{id:"9mm",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0669 \u0645\u0644\u0645",strings_key:"ammo_9mm",weight_kg_per_round:.008,stack:180,classes:["smg","pistol"]},{id:"45",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0664\u0665",strings_key:"ammo_45acp",weight_kg_per_round:.014,stack:120,classes:["smg","pistol"]},{id:"12g",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0661\u0662",strings_key:"ammo_12g",weight_kg_per_round:.05,stack:40,classes:["shotgun"]},{id:"300",name_ar:"\u062E\u0631\u0637\u0648\u0634 \u0663\u0660\u0660 \u0645\u0627\u062C\u0646\u0645",strings_key:"ammo_300",weight_kg_per_round:.025,stack:30,classes:["sniper"]}]},ground_loot:{kinds:["weapon","ammo","heal","armor","helmet","bag","grenade"],point_kind_note:"\u0643\u0644 \u0646\u0642\u0637\u0629 \u0644\u0648\u062A \u0641\u064A \u0627\u0644\u062E\u0631\u0627\u064A\u0637 \u0646\u0648\u0639\u0647\u0627 crate \u0623\u0648 ground\u060C \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0627 \u0645\u062A\u062D\u062F\u062F \u0641\u064A \u0645\u0644\u0641 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0646\u0633\u0628\u0629 \u0627\u0644\u0646\u0627\u062F\u0631 \u0641\u064A \u0646\u0642\u0637 \u0627\u0644\u0640ground \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u0643\u0631\u0627\u062A\u064A\u0646 \u0641\u064A \u0661\u0660 \u062E\u0631\u0627\u064A\u0637 \u0645\u0646 \u0627\u0644\u0661\u0662\u060C \u0648\u0627\u0644\u0627\u0633\u062A\u062B\u0646\u0627\u0621 \u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u0648\u0646\u0633\u062E\u062A\u0647.",kind_notes:{weapon:"\u0633\u0644\u0627\u062D \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636\u060C \u0646\u062F\u0631\u062A\u0647 \u0645\u0646 \u0646\u0642\u0637\u0629 \u0627\u0644\u0644\u0648\u062A.",ammo:"\u062E\u0631\u0637\u0648\u0634 \u0644\u0644\u0646\u0648\u0639 \u0627\u0644\u0644\u064A \u0628\u064A\u0637\u0644\u0639 \u0641\u064A \u0627\u0644\u0646\u0642\u0637\u0629\u060C \u0646\u0641\u0633 \u0627\u0644\u0645\u0633\u062A\u0648\u0649.",heal:"\u0636\u0645\u0627\u062F\u0629 \u0623\u0648 \u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648 \u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641 \u0623\u0648 \u0645\u0633\u0643\u0646\u0627\u062A \u0623\u0648 \u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629 \u0623\u0648 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646.",armor:"\u062F\u0631\u0639 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",helmet:"\u062E\u0648\u0630\u0629 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",bag:"\u062D\u0642\u064A\u0628\u0629 \u0661 \u0623\u0648 \u0662 \u0623\u0648 \u0663.",grenade:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629 \u0623\u0648 \u062F\u062E\u0627\u0646 \u0623\u0648 \u0645\u064F\u0639\u0645\u064A\u0629 \u0623\u0648 \u0645\u0648\u0644\u0648\u062A\u0648\u0641."},engine_current_split:{weapon_pct:70,ammo_pct:30,source:"maydan-src/src/main.js \u2192 spawnMapLoot",note:"\u0627\u0644\u0643\u0648\u062F \u062F\u0644\u0648\u0642\u062A\u064A \u0628\u064A\u0631\u0645\u064A \u0633\u0644\u0627\u062D \u0623\u0648 \u0630\u062E\u064A\u0631\u0629 \u0628\u0633\u060C \u0648\u0627\u0644\u0647\u064A\u0644\u0633 \u0648\u0627\u0644\u0639\u062A\u0627\u062F \u0648\u0627\u0644\u0642\u0646\u0627\u0628\u0644 \u0644\u0633\u0647 \u0645\u0634 \u0639\u0646\u0627\u0635\u0631 \u0644\u0648\u062A \u0641\u064A \u0627\u0644\u0643\u0648\u062F."},per_map:{map_arena_yard:{name_ar:"\u0627\u0644\u062D\u0648\u0634",strings_key:"map_arena_yard",mode_id:"mode_arena",loot_points:38,points_by_tier:{common:30,rare:8,epic:0},point_kinds_in_map:{crate:20,ground:18},rare_rate_by_point_kind:{crate:{points:20,rare:2,rare_pct:10},ground:{points:18,rare:6,rare_pct:33.3}},mix_pct:{weapon:40,ammo:24,heal:16,armor:7,helmet:6,bag:3,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_arena_yard_b:{name_ar:"\u0627\u0644\u062D\u0648\u0634 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_arena_yard_b",mode_id:"mode_arena",loot_points:44,points_by_tier:{common:35,rare:9,epic:0},point_kinds_in_map:{crate:30,ground:14},rare_rate_by_point_kind:{crate:{points:30,rare:3,rare_pct:10},ground:{points:14,rare:6,rare_pct:42.9}},mix_pct:{weapon:40,ammo:24,heal:16,armor:7,helmet:6,bag:3,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_classic_falcon:{name_ar:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631",strings_key:"map_classic_falcon",mode_id:"mode_classic",loot_points:98,points_by_tier:{common:83,rare:15,epic:0},point_kinds_in_map:{crate:64,ground:34},rare_rate_by_point_kind:{crate:{points:64,rare:5,rare_pct:7.8},ground:{points:34,rare:10,rare_pct:29.4}},mix_pct:{weapon:34,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:2},map_classic_falcon_b:{name_ar:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_classic_falcon_b",mode_id:"mode_classic",loot_points:101,points_by_tier:{common:87,rare:14,epic:0},point_kinds_in_map:{crate:67,ground:34},rare_rate_by_point_kind:{crate:{points:67,rare:4,rare_pct:6},ground:{points:34,rare:10,rare_pct:29.4}},mix_pct:{weapon:34,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:2},map_control_fort:{name_ar:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A",strings_key:"map_control_fort",mode_id:"mode_control",loot_points:51,points_by_tier:{common:40,rare:11,epic:0},point_kinds_in_map:{crate:34,ground:17},rare_rate_by_point_kind:{crate:{points:34,rare:5,rare_pct:14.7},ground:{points:17,rare:6,rare_pct:35.3}},mix_pct:{weapon:36,ammo:21,heal:19,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_control_fort_b:{name_ar:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_control_fort_b",mode_id:"mode_control",loot_points:54,points_by_tier:{common:44,rare:10,epic:0},point_kinds_in_map:{crate:33,ground:21},rare_rate_by_point_kind:{crate:{points:33,rare:5,rare_pct:15.2},ground:{points:21,rare:5,rare_pct:23.8}},mix_pct:{weapon:36,ammo:21,heal:19,armor:8,helmet:7,bag:5,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_domination_oasis:{name_ar:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637",strings_key:"map_domination_oasis",mode_id:"mode_control",loot_points:82,points_by_tier:{common:69,rare:13,epic:0},point_kinds_in_map:{crate:49,ground:33},rare_rate_by_point_kind:{crate:{points:49,rare:3,rare_pct:6.1},ground:{points:33,rare:10,rare_pct:30.3}},mix_pct:{weapon:35,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_domination_oasis_b:{name_ar:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_domination_oasis_b",mode_id:"mode_control",loot_points:93,points_by_tier:{common:75,rare:18,epic:0},point_kinds_in_map:{crate:61,ground:32},rare_rate_by_point_kind:{crate:{points:61,rare:8,rare_pct:13.1},ground:{points:32,rare:10,rare_pct:31.2}},mix_pct:{weapon:35,ammo:22,heal:20,armor:8,helmet:7,bag:5,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_tdm_ridge:{name_ar:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629",strings_key:"map_tdm_ridge",mode_id:"mode_team_deathmatch",loot_points:53,points_by_tier:{common:38,rare:15,epic:0},point_kinds_in_map:{crate:32,ground:21},rare_rate_by_point_kind:{crate:{points:32,rare:8,rare_pct:25},ground:{points:21,rare:7,rare_pct:33.3}},mix_pct:{weapon:38,ammo:23,heal:18,armor:8,helmet:6,bag:4,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_tdm_ridge_b:{name_ar:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_tdm_ridge_b",mode_id:"mode_team_deathmatch",loot_points:72,points_by_tier:{common:57,rare:15,epic:0},point_kinds_in_map:{crate:40,ground:32},rare_rate_by_point_kind:{crate:{points:40,rare:7,rare_pct:17.5},ground:{points:32,rare:8,rare_pct:25}},mix_pct:{weapon:38,ammo:23,heal:18,armor:8,helmet:6,bag:4,grenade:3},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:1},map_training_ground:{name_ar:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628",strings_key:"map_training_ground",mode_id:"mode_training",loot_points:12,points_by_tier:{common:11,rare:1,epic:0},point_kinds_in_map:{crate:6,ground:6},rare_rate_by_point_kind:{crate:{points:6,rare:1,rare_pct:16.7},ground:{points:6,rare:0,rare_pct:0}},mix_pct:{weapon:25,ammo:42,heal:17,armor:4,helmet:4,bag:4,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0},map_training_ground_b:{name_ar:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",strings_key:"map_training_ground_b",mode_id:"mode_training",loot_points:12,points_by_tier:{common:11,rare:1,epic:0},point_kinds_in_map:{crate:6,ground:6},rare_rate_by_point_kind:{crate:{points:6,rare:1,rare_pct:16.7},ground:{points:6,rare:0,rare_pct:0}},mix_pct:{weapon:25,ammo:42,heal:17,armor:4,helmet:4,bag:4,grenade:4},mix_note:"\u0646\u0650\u0633\u064E\u0628 \u0627\u0644\u0646\u0648\u0639 \u0645\u0646 \u0646\u0642\u0627\u0637 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0646\u0633\u062E\u0629 (\u0628) \u0628\u0646\u0641\u0633 \u0627\u0644\u0646\u0650\u0651\u0633\u064E\u0628 \u0628\u0627\u0644\u0638\u0628\u0637.",proposed_epic_points:0}},proposed_epic_note:"\u0645\u0641\u064A\u0634 \u0648\u0644\u0627 \u0646\u0642\u0637\u0629 \u0644\u0648\u062A \u0628\u0645\u0633\u062A\u0648\u0649 \u0623\u0633\u0637\u0648\u0631\u064A \u0641\u064A \u0627\u0644\u0661\u0662 \u062E\u0631\u064A\u0637\u0629. \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0641\u0648\u0642 \u062F\u0647 \u0632\u064A\u0627\u062F\u0629 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629\u060C \u0648\u0645\u0634 \u0645\u062A\u0637\u0628\u0642 \u0641\u064A \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u062E\u0631\u0627\u064A\u0637."},reward_box:{opens_when:"\u0622\u062E\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629\u060C \u0641\u0648\u0632 \u0623\u0648 \u062E\u0633\u0627\u0631\u0629",count_per_match:1,contains_money:!1,contains_currency:!1,contains_combat_items:!1,can_be_bought:!1,rarity_weights_pct:{common:70,rare:25,epic:5},pool:{outfit:[{id:"outfit_desert",name_ar:"\u0632\u064A \u0627\u0644\u0635\u062D\u0631\u0627",rarity:"common"},{id:"outfit_night",name_ar:"\u0632\u064A \u0627\u0644\u0644\u064A\u0644",rarity:"common"},{id:"outfit_olive",name_ar:"\u0632\u064A \u0627\u0644\u0632\u064A\u062A\u0648\u0646\u064A",rarity:"common"},{id:"outfit_stone",name_ar:"\u0632\u064A \u0627\u0644\u062D\u062C\u0631",rarity:"rare"},{id:"outfit_tiger",name_ar:"\u0632\u064A \u0627\u0644\u0646\u0645\u0631",rarity:"rare"},{id:"outfit_winter",name_ar:"\u0632\u064A \u0627\u0644\u0634\u062A\u0627",rarity:"rare"},{id:"outfit_falcon",name_ar:"\u0632\u064A \u0627\u0644\u0635\u0642\u0631",rarity:"epic"},{id:"outfit_gold",name_ar:"\u0632\u064A \u0627\u0644\u062F\u0647\u0628\u064A",rarity:"epic"}],color:[{id:"color_red",name_ar:"\u0623\u062D\u0645\u0631",rarity:"common"},{id:"color_blue",name_ar:"\u0623\u0632\u0631\u0642",rarity:"common"},{id:"color_green",name_ar:"\u0623\u062E\u0636\u0631",rarity:"common"},{id:"color_sand",name_ar:"\u0631\u0645\u0644\u064A",rarity:"common"},{id:"color_black",name_ar:"\u0623\u0633\u0648\u062F",rarity:"common"},{id:"color_silver",name_ar:"\u0641\u0636\u064A",rarity:"rare"},{id:"color_turquoise",name_ar:"\u0641\u064A\u0631\u0648\u0632\u064A",rarity:"rare"},{id:"color_gold",name_ar:"\u062F\u0647\u0628\u064A",rarity:"epic"}]},duplicate_policy:"\u0644\u0648 \u0627\u0644\u0639\u0646\u0635\u0631 \u0645\u0639\u0627\u0643 \u062E\u0644\u0627\u0635\u060C \u0627\u0644\u0635\u0646\u062F\u0648\u0642 \u0628\u064A\u062A\u062C\u0627\u0647\u0644\u0647. \u0645\u0641\u064A\u0634 \u062A\u062D\u0648\u064A\u0644 \u0644\u0641\u0644\u0648\u0633 \u0648\u0645\u0641\u064A\u0634 \u0639\u0645\u0644\u0629.",not_in_box:["\u0623\u0633\u0644\u062D\u0629","\u0630\u062E\u064A\u0631\u0629","\u062F\u0631\u0639","\u062E\u0648\u0630\u0629","\u062D\u0642\u064A\u0628\u0629","\u0642\u0646\u0627\u0628\u0644","\u0647\u064A\u0644\u0633","\u0628\u062F\u0644\u0629 \u062A\u0645\u0648\u064A\u0647","\u0623\u064A \u062D\u0627\u062C\u0629 \u0628\u062A\u063A\u064A\u0631 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0633\u0644\u0627\u062D \u0623\u0648 \u0627\u0644\u0636\u0631\u0631 \u0623\u0648 \u0627\u0644\u0633\u0631\u0639\u0629"]},bag:{weight_unit:"\u0643\u062C\u0645",weapon_weight_source:"wpn_specs.json \u2192 weapons[].weight (\u0645\u0634 \u0645\u0643\u0631\u0631 \u0647\u0646\u0627)",counts_bag_itself:!0,capacity_kg:{none:8,bag_1:14,bag_2:20,bag_3:26},items:{heal:{bandage:{name_ar:"\u0636\u0645\u0627\u062F\u0629",strings_key:"heal_bandage",weight_kg:.1,stack:10,rarity:"common"},first_aid:{name_ar:"\u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648\u0644\u064A\u0629",strings_key:"heal_first_aid",weight_kg:.5,stack:5,rarity:"common"},med_kit:{name_ar:"\u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641",strings_key:"heal_med_kit",weight_kg:1.5,stack:2,rarity:"rare"},painkillers:{name_ar:"\u0645\u0633\u0643\u0646\u0627\u062A",strings_key:"heal_painkillers",weight_kg:.1,stack:5,rarity:"common"},energy_drink:{name_ar:"\u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629",strings_key:"heal_energy_drink",weight_kg:.35,stack:4,rarity:"common"},adrenaline:{name_ar:"\u0625\u0628\u0631\u0629 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646",strings_key:"heal_adrenaline",weight_kg:.2,stack:2,rarity:"rare"}},armor:{vest_1:{name_ar:"\u062F\u0631\u0639 \u0661",strings_key:"gear_vest_1",weight_kg:3,stack:1,rarity:"common"},vest_2:{name_ar:"\u062F\u0631\u0639 \u0662",strings_key:"gear_vest_2",weight_kg:4,stack:1,rarity:"rare"},vest_3:{name_ar:"\u062F\u0631\u0639 \u0663",strings_key:"gear_vest_3",weight_kg:5,stack:1,rarity:"epic"}},helmet:{helmet_1:{name_ar:"\u062E\u0648\u0630\u0629 \u0661",strings_key:"gear_helmet_1",weight_kg:1.2,stack:1,rarity:"common"},helmet_2:{name_ar:"\u062E\u0648\u0630\u0629 \u0662",strings_key:"gear_helmet_2",weight_kg:1.6,stack:1,rarity:"rare"},helmet_3:{name_ar:"\u062E\u0648\u0630\u0629 \u0663",strings_key:"gear_helmet_3",weight_kg:2,stack:1,rarity:"epic"}},bag:{bag_1:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0661",strings_key:"gear_bag_1",weight_kg:1,stack:1,rarity:"common"},bag_2:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0662",strings_key:"gear_bag_2",weight_kg:1.4,stack:1,rarity:"rare"},bag_3:{name_ar:"\u062D\u0642\u064A\u0628\u0629 \u0663",strings_key:"gear_bag_3",weight_kg:1.8,stack:1,rarity:"epic"}},grenade:{grenade:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",strings_key:"throw_grenade",weight_kg:.4,stack:3,rarity:"rare"},smoke:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u062F\u062E\u0627\u0646",strings_key:"throw_smoke",weight_kg:.5,stack:3,rarity:"common"},flash:{name_ar:"\u0642\u0646\u0628\u0644\u0629 \u0645\u064F\u0639\u0645\u064A\u0629",strings_key:"throw_flash",weight_kg:.3,stack:3,rarity:"common"},molotov:{name_ar:"\u0645\u0648\u0644\u0648\u062A\u0648\u0641",strings_key:"throw_molotov",weight_kg:.7,stack:2,rarity:"rare"}}},example_loadout:{note:"\u0645\u062B\u0627\u0644 \u0628\u064A\u062A\u0623\u0643\u062F \u0625\u0646 \u0627\u0644\u0633\u0639\u0627\u062A \u0645\u0639\u0642\u0648\u0644\u0629",bag_2:{items:["rifle 3.6","5.56 \xD7 90 = 1.08","med_kit 1.5","vest_2 4.0","helmet_2 1.6","bag_2 1.4"],total_kg:13.18,capacity_kg:20},bag_3:{items:["awm 6.5","dp28 9.1","vest_3 5.0","helmet_3 2.0","bag_3 1.8","300 \xD7 15 = 0.375"],total_kg:24.775,capacity_kg:26}}},integration:{engine_tier_keys:["common","rare","epic"],map_loot_point_field:"loot_points[].tier",addloot_kinds_supported_today:["weapon","ammo"],addloot_kinds_needing_code:["heal","armor","helmet","bag","grenade"],engine_gaps:{weapons_never_in_LOOT:["rifle","dp28","sawed_off","r1895","sniper","lmg","knife","grenade"],duplicated_in_LOOT:{ump45:["common","rare"],m762:["rare","epic"]},rarity_mismatch_vs_wpn_specs:{ump45:{engine:["common","rare"],wpn_specs_loot_tier:2,should_be:"rare"},m762:{engine:["rare","epic"],wpn_specs_loot_tier:3,should_be:"epic"},m24:{engine:["epic"],wpn_specs_loot_tier:2,should_be:"rare"},deagle:{engine:["epic"],wpn_specs_loot_tier:2,should_be:"rare"}},epic_loot_points_in_any_map:0,note:"\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0645\u0627\u0634\u064A \u0639\u0644\u0649 wpn_specs\u060C \u0648\u0627\u0644\u0641\u0631\u0648\u0642 \u0641\u0648\u0642 \u0645\u062D\u062A\u0627\u062C\u0629 \u062A\u062A\u0635\u0644\u062D \u0641\u064A data.js \u0639\u0646\u062F \u0627\u0644\u0645\u0647\u0646\u062F\u0633."},ammo_id_note:"\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0630\u062E\u064A\u0631\u0629 \u0641\u064A data.js: '5.56','7.62','9mm','45','12g','300'\u060C \u0648\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0628\u064A\u0633\u062A\u062E\u062F\u0645 \u0646\u0641\u0633 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D."}};var gs={"5.56":{ar:"\u0665.\u0665\u0666",color:13214247,stack:180},"7.62":{ar:"\u0667.\u0666\u0662",color:11565866,stack:180},"9mm":{ar:"\u0669 \u0645\u0645",color:9414202,stack:180},45:{ar:".\u0664\u0665",color:11045167,stack:120},"12g":{ar:"\u0661\u0662",color:11814442,stack:40},300:{ar:".\u0663\u0660\u0660",color:7311272,stack:30}},Ln={rifle:{ar:"\u0628\u0646\u062F\u0642\u064A\u0629",ammo:"5.56",dmg:31,rpm:660,mag:30,reload:2.2,auto:!0,tier:1},smg:{ar:"\u0631\u0634\u0627\u0634",ammo:"9mm",dmg:24,rpm:820,mag:30,reload:1.9,auto:!0,tier:1},shotgun:{ar:"\u0634\u0648\u0632\u0646",ammo:"12g",dmg:18,rpm:120,mag:5,reload:3.4,auto:!1,pellets:8,tier:1},sniper:{ar:"\u0642\u0646\u0627\u0635\u0629",ammo:"7.62",dmg:78,rpm:50,mag:5,reload:3.6,auto:!1,tier:2},pistol:{ar:"\u0645\u0633\u062F\u0633",ammo:"9mm",dmg:30,rpm:400,mag:15,reload:1.6,auto:!1,tier:0},lmg:{ar:"\u0645\u062F\u0641\u0639 \u0631\u0634\u0627\u0634",ammo:"5.56",dmg:36,rpm:700,mag:75,reload:4.6,auto:!0,tier:2},knife:{ar:"\u0633\u0643\u064A\u0646\u0629",ammo:null,dmg:55,rpm:120,mag:1,reload:0,auto:!1,tier:0},grenade:{ar:"\u0642\u0646\u0628\u0644\u0629",ammo:null,dmg:90,rpm:30,mag:1,reload:0,auto:!1,tier:1},m416:{ar:"M416",ammo:"5.56",dmg:32,rpm:690,mag:30,reload:2.1,auto:!0,tier:2},m16a4:{ar:"M16A4",ammo:"5.56",dmg:34,rpm:780,mag:30,reload:2,auto:!1,tier:2},scar_l:{ar:"SCAR-L",ammo:"5.56",dmg:32,rpm:620,mag:30,reload:2.2,auto:!0,tier:2},qbz:{ar:"QBZ",ammo:"5.56",dmg:33,rpm:700,mag:30,reload:2.1,auto:!0,tier:2},aug:{ar:"AUG",ammo:"5.56",dmg:34,rpm:680,mag:30,reload:2.3,auto:!0,tier:3},m762:{ar:"Beryl M762",ammo:"7.62",dmg:44,rpm:700,mag:30,reload:2.4,auto:!0,tier:3},groza:{ar:"Groza",ammo:"7.62",dmg:39,rpm:750,mag:30,reload:2.6,auto:!0,tier:3},ump45:{ar:"UMP45",ammo:"45",dmg:35,rpm:620,mag:25,reload:2.4,auto:!0,tier:1},uzi:{ar:"UZI",ammo:"9mm",dmg:23,rpm:1e3,mag:25,reload:1.9,auto:!0,tier:1},vector:{ar:"Vector",ammo:"9mm",dmg:31,rpm:1090,mag:19,reload:2.1,auto:!0,tier:2},pp19:{ar:"PP-19 Bizon",ammo:"9mm",dmg:24,rpm:750,mag:53,reload:2.8,auto:!0,tier:1},tommy:{ar:"Tommy Gun",ammo:"45",dmg:30,rpm:700,mag:30,reload:2.9,auto:!0,tier:1},m249:{ar:"M249",ammo:"5.56",dmg:40,rpm:700,mag:100,reload:5.2,auto:!0,tier:3},dp28:{ar:"DP-28",ammo:"7.62",dmg:47,rpm:600,mag:47,reload:4.4,auto:!0,tier:2},sks:{ar:"SKS",ammo:"7.62",dmg:55,rpm:600,mag:10,reload:3,auto:!1,tier:2},mini14:{ar:"Mini 14",ammo:"5.56",dmg:48,rpm:700,mag:20,reload:2.8,auto:!1,tier:2},mk14:{ar:"Mk14",ammo:"7.62",dmg:61,rpm:600,mag:10,reload:3.2,auto:!1,tier:3},kar98k:{ar:"Kar98k",ammo:"7.62",dmg:79,rpm:55,mag:5,reload:3.8,auto:!1,tier:2},m24:{ar:"M24",ammo:"7.62",dmg:84,rpm:55,mag:5,reload:3.9,auto:!1,tier:3},awm:{ar:"AWM",ammo:"300",dmg:105,rpm:40,mag:5,reload:4.4,auto:!1,tier:3},s686:{ar:"S686",ammo:"12g",dmg:24,rpm:200,mag:2,reload:2.6,auto:!1,pellets:9,tier:1},sawed_off:{ar:"Sawed-off",ammo:"12g",dmg:22,rpm:180,mag:2,reload:2.4,auto:!1,pellets:9,tier:1},p92:{ar:"P92",ammo:"9mm",dmg:35,rpm:400,mag:15,reload:1.7,auto:!1,tier:0},p1911:{ar:"P1911",ammo:"45",dmg:42,rpm:350,mag:7,reload:1.9,auto:!1,tier:0},deagle:{ar:"Deagle",ammo:"45",dmg:62,rpm:300,mag:7,reload:2.2,auto:!1,tier:1},r1895:{ar:"R1895",ammo:"7.62",dmg:60,rpm:150,mag:7,reload:3.4,auto:!1,tier:0}},ph={common:["p92","p1911","uzi","ump45","tommy","s686","smg","pistol","shotgun"],rare:["m416","scar_l","qbz","m16a4","sks","mini14","vector","pp19","ump45","m762","kar98k"],epic:["m249","awm","m24","mk14","groza","aug","m762","deagle"]},qm=n=>Ln[n]&&Ln[n].ammo||null,Ym={};for(let n of fh&&fh.weapons||[])Ym[n.id]=n;for(let n in Ln){let e=Ym[n];if(!e)continue;let t=Ln[n];e.damage!=null&&(t.dmg=e.damage),e.rpm!=null&&(t.rpm=e.rpm),e.mag_size!=null&&(t.mag=e.mag_size),e.reload_time!=null&&(t.reload=e.reload_time),e.auto!=null&&(t.auto=!!e.auto),t.hs=e.headshot_mult||2,t.spreadHip=e.spread_hip,t.spreadAds=e.spread_ads,t.adsTime=e.ads_time,t.range=e.range_m,t.falloff=e.falloff,t.soundFire=e.sound_fire,t.soundReload=e.sound_reload,t.soundReloadEmpty=e.sound_reload_empty,t.nameEn=e.name_en}var Xm=Ys&&Ys.rarity&&Ys.rarity.weapons||{},qi={common:[],rare:[],epic:[]};for(let n in Xm){let e=Xm[n].rarity;qi[e]&&Ln[n]&&qi[e].push(n)}for(let n in Ln)qi.common.includes(n)||qi.rare.includes(n)||qi.epic.includes(n)||Ln[n].ammo&&qi.common.push(n);var Ks={common:[...new Set(qi.common)],rare:[...new Set(qi.rare)],epic:[...new Set(qi.epic)]};function Km(n){let e=Ys&&Ys.ground_loot&&Ys.ground_loot.per_map||{};return e[n]&&+e[n].proposed_epic_points||0}var Zm={app_name:"\u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631",menu_play:"\u0627\u0644\u0639\u0628",menu_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",menu_weapons:"\u0627\u0644\u0623\u0633\u0644\u062D\u0629",menu_maps:"\u0627\u0644\u062E\u0631\u0627\u0626\u0637",menu_how_to_play:"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",menu_about:"\u0639\u0646 \u0627\u0644\u0644\u0639\u0628\u0629",menu_exit:"\u062E\u0631\u0648\u062C",menu_back:"\u0631\u062C\u0648\u0639",setup_title:"\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",setup_map:"\u0627\u062E\u062A\u0631 \u0627\u0644\u062E\u0631\u064A\u0637\u0629",setup_bot_count:"\u0639\u062F\u062F \u0627\u0644\u0628\u0648\u062A\u0627\u062A",setup_difficulty:"\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0639\u0648\u0628\u0629",difficulty_easy:"\u0633\u0647\u0644",difficulty_medium:"\u0645\u062A\u0648\u0633\u0637",difficulty_hard:"\u0635\u0639\u0628",setup_mode:"\u0646\u0645\u0637 \u0627\u0644\u0644\u0639\u0628",setup_start:"\u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",settings_graphics:"\u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645",settings_sound:"\u0627\u0644\u0635\u0648\u062A",quality_low:"\u0645\u0646\u062E\u0641\u0636\u0629",quality_medium:"\u0645\u062A\u0648\u0633\u0637\u0629",quality_high:"\u0639\u0627\u0644\u064A\u0629",quality_ultra:"\u0641\u0627\u0626\u0642\u0629",settings_shadows:"\u0627\u0644\u0638\u0644\u0627\u0644",settings_view_distance:"\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u0631\u0624\u064A\u0629",settings_show_fps:"\u0639\u0631\u0636 \u0639\u062F\u062F \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A",settings_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627",settings_aim_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",settings_scope_sensitivity:"\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0638\u0627\u0631",settings_crosshair:"\u0645\u0624\u0634\u0631 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",settings_language:"\u0627\u0644\u0644\u063A\u0629",lang_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",lang_english:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",settings_controls:"\u0627\u0644\u062A\u062D\u0643\u0645",settings_sensitivity_title:"\u0627\u0644\u062D\u0633\u0627\u0633\u064A\u0629",settings_hud_layout:"\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",layout_default:"\u0627\u0641\u062A\u0631\u0627\u0636\u064A",layout_custom:"\u062A\u0639\u062F\u064A\u0644",settings_button_size:"\u062D\u062C\u0645 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",size_small:"\u0635\u063A\u064A\u0631",size_medium:"\u0645\u062A\u0648\u0633\u0637",size_large:"\u0643\u0628\u064A\u0631",settings_button_opacity:"\u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0623\u0632\u0631\u0627\u0631",opacity_faint:"\u062E\u0641\u064A\u0641\u0629",opacity_medium:"\u0645\u062A\u0648\u0633\u0637\u0629",opacity_solid:"\u0642\u0648\u064A\u0629",settings_dominant_hand:"\u064A\u062F \u0627\u0644\u062A\u062D\u0643\u0645",hand_right:"\u064A\u0645\u064A\u0646",hand_left:"\u0634\u0645\u0627\u0644",settings_sound_fx:"\u0627\u0644\u0645\u0624\u062B\u0631\u0627\u062A \u0627\u0644\u0635\u0648\u062A\u064A\u0629",settings_sound_footsteps:"\u0635\u0648\u062A \u0627\u0644\u0623\u0642\u062F\u0627\u0645",settings_sound_ambient:"\u0623\u0635\u0648\u0627\u062A \u0627\u0644\u0628\u064A\u0626\u0629",settings_vibration:"\u0627\u0644\u0627\u0647\u062A\u0632\u0627\u0632",vibration_on:"\u0645\u0641\u062A\u0648\u062D",vibration_off:"\u0645\u0642\u0641\u0648\u0644",toggle_on:"\u0645\u0641\u0639\u0651\u0644",toggle_off:"\u0645\u0639\u0637\u0651\u0644",settings_reset:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0636\u0628\u0637",hud_health:"\u0627\u0644\u0635\u062D\u0629",hud_ammo:"\u0627\u0644\u0630\u062E\u064A\u0631\u0629",hud_reload:"\u062A\u0644\u0642\u064A\u0645",hud_fire:"\u0625\u0637\u0644\u0627\u0642 \u0646\u0627\u0631",hud_aim:"\u062A\u0635\u0648\u064A\u0628",hud_scope:"\u0645\u0646\u0638\u0627\u0631",hud_crouch:"\u0627\u0646\u062D\u0646\u0627\u0621",hud_prone:"\u0627\u0646\u0628\u0637\u0627\u062D",hud_jump:"\u0642\u0641\u0632",hud_sprint:"\u062C\u0631\u064A",hud_kills:"\u0627\u0644\u0642\u062A\u0644\u0649",hud_players_left:"\u0627\u0644\u0645\u062A\u0628\u0642\u0648\u0646",hud_minimap:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629",hud_bag:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",hud_pickup:"\u0627\u0644\u062A\u0642\u0637",hud_use:"\u0627\u0633\u062A\u062E\u062F\u0645",hud_drop:"\u0627\u0631\u0645\u0650",hud_swap:"\u0628\u062F\u0651\u0644",hud_weapon_slot:"\u0633\u0644\u0627\u062D {n}",hud_out_of_zone:"\u062E\u0627\u0631\u062C \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",hud_return_to_zone:"\u0627\u0631\u062C\u0639 \u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",hud_vehicle_enter:"\u0627\u0631\u0643\u0628",hud_vehicle_exit:"\u0627\u0646\u0632\u0644",hud_no_ammo:"\u0627\u0644\u0630\u062E\u064A\u0631\u0629 \u062E\u0644\u0635\u062A",hud_low_health:"\u0635\u062D\u062A\u0643 \u0645\u0646\u062E\u0641\u0636\u0629",pause_title:"\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",pause_resume:"\u0627\u0633\u062A\u0626\u0646\u0627\u0641",pause_restart:"\u0627\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644",pause_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",pause_quit:"\u0645\u063A\u0627\u062F\u0631\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",class_assault_rifle:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0622\u0644\u064A\u0629",class_sniper:"\u0642\u0646\u0627\u0635\u0629",class_smg:"\u0631\u0634\u0627\u0634 \u0635\u063A\u064A\u0631",class_shotgun:"\u0634\u0648\u0632\u0646",class_pistol:"\u0645\u0633\u062F\u0633",class_dmr:"\u0628\u0646\u062F\u0642\u064A\u0629 \u0642\u0646\u0635 \u062E\u0641\u064A\u0641\u0629",class_lmg:"\u0631\u0634\u0627\u0634 \u0645\u062A\u0648\u0633\u0637",attach_red_dot:"\u0646\u0642\u0637\u0629 \u062D\u0645\u0631\u0627\u0621",attach_scope_2x:"\u0645\u0646\u0638\u0627\u0631 \u0662\xD7",attach_scope_4x:"\u0645\u0646\u0638\u0627\u0631 \u0664\xD7",attach_scope_8x:"\u0645\u0646\u0638\u0627\u0631 \u0668\xD7",attach_suppressor:"\u0643\u0627\u062A\u0645 \u0635\u0648\u062A",attach_compensator:"\u0645\u062E\u0641\u0641 \u0627\u0631\u062A\u062F\u0627\u062F",attach_flash_hider:"\u0645\u062E\u0641\u064A \u0644\u0647\u0628",attach_ext_mag:"\u0645\u062E\u0632\u0646 \u0645\u0648\u0633\u0651\u0639",attach_quick_mag:"\u0645\u062E\u0632\u0646 \u0633\u0631\u064A\u0639",attach_grip_vertical:"\u0645\u0642\u0628\u0636 \u0639\u0645\u0648\u062F\u064A",attach_grip_angled:"\u0645\u0642\u0628\u0636 \u0645\u0627\u0626\u0644",attach_stock:"\u0645\u0633\u0646\u062F \u0643\u062A\u0641",attach_laser:"\u0644\u064A\u0632\u0631 \u062C\u0627\u0646\u0628\u064A",ammo_556:"\u062E\u0631\u0637\u0648\u0634 \u0665.\u0665\u0666",ammo_762:"\u062E\u0631\u0637\u0648\u0634 \u0667.\u0666\u0662",ammo_9mm:"\u062E\u0631\u0637\u0648\u0634 \u0669 \u0645\u0644\u0645",ammo_45acp:"\u062E\u0631\u0637\u0648\u0634 \u0664\u0665",ammo_12g:"\u062E\u0631\u0637\u0648\u0634 \u0661\u0662",heal_bandage:"\u0636\u0645\u0627\u062F\u0629",heal_first_aid:"\u0625\u0633\u0639\u0627\u0641\u0627\u062A \u0623\u0648\u0644\u064A\u0629",heal_med_kit:"\u0634\u0646\u0637\u0629 \u0625\u0633\u0639\u0627\u0641",heal_energy_drink:"\u0645\u0634\u0631\u0648\u0628 \u0637\u0627\u0642\u0629",heal_painkillers:"\u0645\u0633\u0643\u0646\u0627\u062A",heal_adrenaline:"\u0625\u0628\u0631\u0629 \u0623\u062F\u0631\u064A\u0646\u0627\u0644\u064A\u0646",gear_helmet_1:"\u062E\u0648\u0630\u0629 \u0661",gear_helmet_2:"\u062E\u0648\u0630\u0629 \u0662",gear_helmet_3:"\u062E\u0648\u0630\u0629 \u0663",gear_vest_1:"\u062F\u0631\u0639 \u0661",gear_vest_2:"\u062F\u0631\u0639 \u0662",gear_vest_3:"\u062F\u0631\u0639 \u0663",gear_bag_1:"\u062D\u0642\u064A\u0628\u0629 \u0661",gear_bag_2:"\u062D\u0642\u064A\u0628\u0629 \u0662",gear_bag_3:"\u062D\u0642\u064A\u0628\u0629 \u0663",gear_ghillie:"\u0628\u062F\u0644\u0629 \u062A\u0645\u0648\u064A\u0647",throw_grenade:"\u0642\u0646\u0628\u0644\u0629 \u064A\u062F\u0648\u064A\u0629",throw_smoke:"\u0642\u0646\u0628\u0644\u0629 \u062F\u062E\u0627\u0646",throw_flash:"\u0642\u0646\u0628\u0644\u0629 \u0645\u064F\u0639\u0645\u064A\u0629",throw_molotov:"\u0645\u0648\u0644\u0648\u062A\u0648\u0641",bag_title:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",bag_capacity:"\u0627\u0644\u0633\u0639\u0629",bag_empty:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629 \u0641\u0627\u0636\u064A\u0629",bag_full:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629 \u0645\u0645\u062A\u0644\u0626\u0629",bag_equip:"\u062A\u062C\u0647\u064A\u0632",bag_item_count:"\xD7{n}",result_victory:"\u0641\u0632\u062A",result_defeat:"\u062E\u0633\u0631\u062A",result_rank:"\u062A\u0631\u062A\u064A\u0628\u0643",result_kills:"\u0627\u0644\u0642\u062A\u0644\u0649",result_damage:"\u0627\u0644\u0636\u0631\u0631",result_accuracy:"\u062F\u0642\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0628",result_headshots:"\u0637\u0644\u0642\u0627\u062A \u0627\u0644\u0631\u0623\u0633",result_survival_time:"\u0645\u062F\u0629 \u0627\u0644\u0628\u0642\u0627\u0621",result_best:"\u0623\u0641\u0636\u0644 \u0646\u062A\u064A\u062C\u0629",result_play_again:"\u0627\u0644\u0639\u0628 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",result_main_menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",result_share:"\u0634\u0627\u0631\u0643 \u0627\u0644\u0646\u062A\u064A\u062C\u0629",dlg_confirm:"\u062A\u0623\u0643\u064A\u062F",dlg_cancel:"\u0625\u0644\u063A\u0627\u0621",dlg_ok:"\u062D\u0633\u0646\u064B\u0627",dlg_yes:"\u0646\u0639\u0645",dlg_no:"\u0644\u0627",dlg_quit_title:"\u0627\u0644\u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629\u061F",dlg_quit_body:"\u0627\u0644\u0645\u0639\u0631\u0643\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0633\u062A\u0646\u062A\u0647\u064A",dlg_leave_title:"\u0645\u063A\u0627\u062F\u0631\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629\u061F",dlg_leave_body:"\u062A\u0642\u062F\u0645\u0643 \u0641\u064A \u0627\u0644\u062C\u0648\u0644\u0629 \u0647\u064A\u0636\u064A\u0639",dlg_reset_title:"\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A\u061F",dlg_reset_body:"\u0643\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0633\u062A\u0631\u062C\u0639 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A",err_storage:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u063A\u064A\u0631 \u0643\u0627\u0641\u064A\u0629",err_save_failed:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",err_load_failed:"\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062A\u062D\u0645\u064A\u0644",err_try_again:"\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",loading:"\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...",loading_map:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629...",countdown_ready:"\u0627\u0633\u062A\u0639\u062F...",match_start:"\u0627\u0646\u0637\u0644\u0642!",update_button:"\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0644\u0639\u0628\u0629",update_check:"\u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u062A\u062D\u062F\u064A\u062B",update_available:"\u064A\u0648\u062C\u062F \u062A\u062D\u062F\u064A\u062B \u062C\u062F\u064A\u062F",update_none:"\u0623\u0646\u062A \u0639\u0644\u0649 \u0623\u062D\u062F\u062B \u0625\u0635\u062F\u0627\u0631",report_problem:"\u0627\u0644\u0625\u0628\u0644\u0627\u063A \u0639\u0646 \u0645\u0634\u0643\u0644\u0629",contact_whatsapp:"\u062A\u0648\u0627\u0635\u0644 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",contact_email:"\u062A\u0648\u0627\u0635\u0644 \u0628\u0627\u0644\u0625\u064A\u0645\u064A\u0644",share_game:"\u0634\u0627\u0631\u0643 \u0627\u0644\u0644\u0639\u0628\u0629",share_text:"\u062C\u0631\u0651\u0628 \u0644\u0639\u0628\u0629 \u0645\u064A\u062F\u0627\u0646 \u0635\u0642\u0631!",version:"\u0627\u0644\u0625\u0635\u062F\u0627\u0631",ammo_300:"\u062E\u0631\u0637\u0648\u0634 \u0663\u0660\u0660 \u0645\u0627\u062C\u0646\u0645",screen_main_menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",screen_mode_select:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0646\u0645\u0637 \u0627\u0644\u0644\u0639\u0628",screen_map_select:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062E\u0631\u064A\u0637\u0629",screen_match_setup:"\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u0639\u0631\u0643\u0629",screen_settings:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",screen_weapons:"\u0627\u0644\u0623\u0633\u0644\u062D\u0629",screen_how_to_play:"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0644\u0639\u0628",screen_about:"\u0639\u0646 \u0627\u0644\u0644\u0639\u0628\u0629",screen_loading:"\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644",screen_pause:"\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",screen_results:"\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629",screen_bag:"\u0627\u0644\u062D\u0642\u064A\u0628\u0629",button_play:"\u0627\u0644\u0639\u0628",button_start:"\u0627\u0628\u062F\u0623",button_continue:"\u062A\u0627\u0628\u0639",button_retry:"\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",button_close:"\u0625\u063A\u0644\u0627\u0642",button_save:"\u062D\u0641\u0638",button_apply:"\u062A\u0637\u0628\u064A\u0642",button_next:"\u0627\u0644\u062A\u0627\u0644\u064A",button_previous:"\u0627\u0644\u0633\u0627\u0628\u0642",button_select:"\u0627\u062E\u062A\u064A\u0627\u0631",button_details:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",mode_classic:"\u0643\u0644\u0627\u0633\u064A\u0643",mode_arena:"\u0633\u0627\u062D\u0629",mode_control:"\u0633\u064A\u0637\u0631\u0629",mode_team_deathmatch:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",mode_training:"\u062A\u062F\u0631\u064A\u0628",mode_classic_desc:"\u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u064A\u0628\u0642\u0649 \u062D\u064A\u064B\u0651\u0627 \u064A\u0641\u0648\u0632. \u062A\u0646\u0632\u0644 \u0628\u0627\u0644\u0645\u0638\u0644\u0629\u060C \u0648\u062A\u062C\u0645\u0639 \u0627\u0644\u0639\u062A\u0627\u062F\u060C \u0648\u0627\u0644\u062F\u0627\u0626\u0631\u0629 \u062A\u0636\u064A\u0642 \u062D\u062A\u0649 \u064A\u0628\u0642\u0649 \u0644\u0627\u0639\u0628 \u0648\u0627\u062D\u062F.",mode_arena_desc:"\u062E\u0631\u064A\u0637\u0629 \u0635\u063A\u064A\u0631\u0629 \u0645\u063A\u0644\u0642\u0629 \u0648\u0645\u0628\u0627\u0631\u0627\u0629 \u0633\u0631\u064A\u0639\u0629. \u0643\u0644 \u0645\u0631\u0629 \u062A\u0645\u0648\u062A \u0641\u064A\u0647\u0627 \u062A\u0639\u0648\u062F \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0631\u0643\u0629.",mode_control_desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u064A\u062A\u0646\u0627\u0641\u0633\u0627\u0646 \u0639\u0644\u0649 \u0646\u0642\u0627\u0637 \u0645\u062D\u062F\u062F\u0629. \u0643\u0644 \u0646\u0642\u0637\u0629 \u062A\u062D\u062A \u0633\u064A\u0637\u0631\u062A\u0643 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0627\u0637\u064B\u0627.",mode_team_deathmatch_desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u0648\u0648\u0642\u062A \u0645\u062D\u062F\u062F. \u0643\u0644 \u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0637\u0629.",mode_training_desc:"\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0639\u0644\u0645 \u062F\u0648\u0646 \u062E\u0633\u0627\u0631\u0629. \u062A\u062E\u062A\u0627\u0631 \u0639\u062F\u062F \u0627\u0644\u062E\u0635\u0648\u0645 \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0645.",map_classic_falcon:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631",map_classic_falcon_b:"\u0648\u0627\u062F\u064A \u0627\u0644\u0635\u0642\u0631 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_control_fort:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A",map_control_fort_b:"\u062D\u0635\u0646 \u0627\u0644\u0648\u0627\u062F\u064A (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_arena_yard:"\u0627\u0644\u062D\u0648\u0634",map_arena_yard_b:"\u0627\u0644\u062D\u0648\u0634 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_tdm_ridge:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629",map_tdm_ridge_b:"\u0627\u0644\u062A\u0628\u0629 \u0627\u0644\u063A\u0631\u0628\u064A\u0629 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_training_ground:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628",map_training_ground_b:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_domination_oasis:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637",map_domination_oasis_b:"\u0648\u0627\u062D\u0629 \u0627\u0644\u0646\u0642\u0637 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0628)",map_size_label:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629",map_size_value:"{w} \xD7 {d} \u0645\u062A\u0631",win_title:"\u0641\u0632\u062A!",win_message:"\u0623\u062F\u0627\u0621 \u0631\u0627\u0626\u0639. \u0641\u0631\u064A\u0642\u0643 \u0647\u0648 \u0627\u0644\u0641\u0627\u0626\u0632.",win_solo_message:"\u0643\u0646\u062A \u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u0641\u064A \u0627\u0644\u0645\u064A\u062F\u0627\u0646.",loss_title:"\u062E\u0633\u0631\u062A",loss_message:"\u0644\u0627 \u0628\u0623\u0633. \u062C\u0631\u0651\u0628 \u062E\u0637\u0629 \u0645\u062E\u062A\u0644\u0641\u0629 \u0641\u064A \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629.",loss_eliminated:"\u062A\u0645\u062A \u062A\u0635\u0641\u064A\u062A\u0643",draw_title:"\u062A\u0639\u0627\u062F\u0644",draw_message:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A \u0648\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0645\u062A\u0633\u0627\u0648\u064A\u0629.",team_score:"\u0646\u0642\u0627\u0637 \u0627\u0644\u0641\u0631\u064A\u0642",your_team:"\u0641\u0631\u064A\u0642\u0643",enemy_team:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062E\u0635\u0645",time_up:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A",bot_level_1:"\u0645\u0628\u062A\u062F\u0626",bot_level_2:"\u0633\u0647\u0644",bot_level_3:"\u0645\u062A\u0648\u0633\u0637",bot_level_4:"\u0635\u0639\u0628",bot_level_5:"\u062E\u0628\u064A\u0631",bot_level_1_desc:"\u064A\u062A\u062D\u0631\u0643 \u0628\u0628\u0637\u0621 \u0648\u064A\u062E\u0637\u0626 \u0627\u0644\u062A\u0635\u0648\u064A\u0628 \u0643\u062B\u064A\u0631\u064B\u0627. \u0645\u0646\u0627\u0633\u0628 \u0644\u0623\u0648\u0644 \u0645\u0631\u0629.",bot_level_2_desc:"\u064A\u0635\u0648\u0651\u0628 \u0628\u0634\u0643\u0644 \u0645\u0642\u0628\u0648\u0644 \u0648\u064A\u062A\u062D\u0631\u0643 \u062F\u0648\u0646 \u062A\u0646\u0633\u064A\u0642.",bot_level_3_desc:"\u064A\u062D\u062A\u0645\u064A \u0648\u064A\u0635\u0648\u0651\u0628 \u0628\u062F\u0642\u0629 \u0645\u0639\u0642\u0648\u0644\u0629. \u0645\u0628\u0627\u0631\u0627\u0629 \u0645\u062A\u0648\u0627\u0632\u0646\u0629.",bot_level_4_desc:"\u0633\u0631\u064A\u0639 \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0648\u064A\u0644\u062A\u0641 \u062D\u0648\u0644\u0643. \u064A\u062D\u062A\u0627\u062C \u062A\u0631\u0643\u064A\u0632\u064B\u0627.",bot_level_5_desc:"\u062F\u0642\u064A\u0642 \u0648\u0633\u0631\u064A\u0639 \u0648\u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u063A\u0637\u0627\u0621 \u0628\u0630\u0643\u0627\u0621. \u0627\u0644\u062A\u062D\u062F\u064A \u0627\u0644\u0623\u0642\u0648\u0649.",loading_generic:"\u062C\u0627\u0631\u064A \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u064A\u062F\u0627\u0646...",loading_map_named:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u062E\u0631\u064A\u0637\u0629 {name}...",loading_models:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062C\u0633\u0645\u0627\u062A...",loading_textures:"\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0627\u0645\u0627\u062A...",loading_bots:"\u062C\u0627\u0631\u064A \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u062E\u0635\u0648\u0645...",loading_almost_done:"\u0627\u0642\u062A\u0631\u0628\u0646\u0627 \u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629...",loading_wait:"\u0644\u062D\u0638\u0627\u062A \u0648\u064A\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628",error_generic:"\u062D\u062F\u062B \u062E\u0637\u0623 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_load_map:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_load_settings:"\u062A\u0639\u0630\u0651\u0631 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A. \u0633\u0646\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629.",error_save_settings:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",error_storage_full:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0645\u062A\u0644\u0626\u0629. \u0627\u062D\u0630\u0641 \u0628\u0639\u0636 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062B\u0645 \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",error_low_memory:"\u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u062C\u0647\u0627\u0632 \u0644\u0627 \u062A\u0643\u0641\u064A. \u0627\u062E\u0641\u0636 \u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645 \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",error_corrupt_data:"\u0628\u0639\u0636 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062A\u0627\u0644\u0641\u0629. \u0623\u0639\u062F \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0644\u0639\u0628\u0629.",error_update_failed:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u0627\u062A.",ui_layout_a:"\u062A\u062E\u0637\u064A\u0637 \u0623",ui_layout_b:"\u062A\u062E\u0637\u064A\u0637 \u0628",ui_side_title:"\u0627\u0644\u0641\u0631\u064A\u0642",ui_side_ally:"\u0645\u0639\u0627\u0643",ui_side_enemy:"\u0636\u062F\u0643",profile_title:"\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A",profile_name:"\u0627\u0633\u0645 \u0627\u0644\u0644\u0627\u0639\u0628",profile_name_hint:"\u0645\u0646 \u0663 \u0644\u0640 \u0661\u0666 \u062D\u0631\u0641\u060C \u0648\u0627\u0644\u0627\u0633\u0645 \u0628\u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0639\u0631\u0643\u0629.",profile_avatar:"\u0627\u0644\u0635\u0648\u0631\u0629",settings_master_volume:"\u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0639\u0627\u0645",slot_empty:"\u0645\u0643\u0627\u0646 \u0641\u0627\u0636\u064A",mode_defend:"\u0627\u0644\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",mode_defend_desc:"\u0645\u0648\u062C\u0627\u062A \u0645\u062A\u062A\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0646\u0642\u0637\u0629 \u0648\u0627\u062D\u062F\u0629. \u0635\u0645\u062F \u0644\u0623\u0637\u0648\u0644 \u0648\u0642\u062A.",mode_solo_time:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",mode_solo_desc:"\u0644\u0648\u062D\u062F\u0643 \u0636\u062F \u0627\u0644\u0628\u0648\u062A\u0627\u062A\u060C \u0623\u0639\u0644\u0649 \u0639\u062F\u062F \u0642\u062A\u0644 \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0648\u0642\u062A \u064A\u062E\u0644\u0635.",mode_challenge_3:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",mode_challenge_desc:"\u0663 \u062F\u0642\u0627\u064A\u0642 \u0628\u0633. \u0627\u0642\u062A\u0644 \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u062A\u0642\u062F\u0631 \u0639\u0644\u064A\u0647."};var Rb=Zm||{},Cb=new Set;function Mi(n,e){let t=Rb[n];if(t==null)return Cb.add(n),n;if(e)for(let i in e)t=t.split("{"+i+"}").join(String(e[i]));return t}var Zs=new Map;function Mn(n,e){if(!n||typeof n!="string")throw new Error("register: name \u0645\u0637\u0644\u0648\u0628");return Zs.has(n)&&console.warn("[shared] register: "+n+" \u0645\u0633\u062C\u0651\u0644\u0629 \u0642\u0628\u0644 \u0643\u062F\u0647\u060C \u0627\u0633\u062A\u0628\u062F\u0627\u0644"),Zs.set(n,e||{}),Zs.get(n)}function _s(n){return Zs.get(n)}function Jm(n){let e=[...Zs.keys()];for(let t of e){let i=Zs.get(t);i&&typeof i.init=="function"&&i.init(n)}return e}function $m(n,e){for(let t of Zs.values())t&&typeof t.update=="function"&&t.update(n,e)}var mh={scene:null,camera:null,renderer:null,sun:null,sky:null,P:null,W:null,keys:null,boxes:null,worldMeshes:null,bots:null,loot:null,ray:null,audio:null,strings:null},Ut=n=>String(n).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),Yi=(n,e,t)=>n<e?e:n>t?t:n,Ic=(n,e,t)=>n+(e-n)*t;function jm(n){let e=n>>>0||1;return()=>(e=e*1103515245+12345&2147483647,e/2147483647)}var fa=new Map;function xs(n,e){return fa.has(n)||fa.set(n,new Set),fa.get(n).add(e),()=>fa.get(n).delete(e)}function Rt(n,e){let t=fa.get(n);if(t)for(let i of[...t])try{i(e)}catch(s){console.warn("[shared] listener error on "+n,s)}}var ri={SHOT:"shot",HIT:"hit",KILL:"kill",PLAYER_HIT:"player_hit",PLAYER_DEATH:"player_death",RELOAD_START:"reload_start",RELOAD_END:"reload_end",WEAPON_SWITCH:"weapon_switch",LOOT_TAKE:"loot_take",MAP_LOADED:"map_loaded",MATCH_START:"match_start",MATCH_END:"match_end"};var Yr=null,gh=null,Pc=null,pa=null,Lc=0;function Ib(){Yr=document.getElementById("tip"),gh=document.getElementById("hp"),Pc=document.getElementById("ammo"),pa=document.getElementById("wname")}function Js(n,e=1400){Yr&&(Yr.textContent=n,Yr.style.opacity=1,Lc=performance.now()+e)}function Qm(n,e){if(!gh||!Pc||!n||!e)return;let t=e.def;if(gh.textContent="\u202D"+Ut(Math.max(0,Math.round(n.hp)))+"\u202C \u2764",!t){Pc.textContent="",pa&&(pa.textContent="");return}let i=t.ammo&&e.reserve[t.ammo]||0;Pc.textContent="\u202D"+Ut(e.mag)+" / "+Ut(i)+"\u202C",pa&&(pa.textContent=t.ar+(t.ammo?" \xB7 "+gs[t.ammo].ar:""))}Mn("hud",{init:Ib,update(n,e){Lc&&e>Lc&&Yr&&(Yr.style.opacity=0,Lc=0)}});var vh={};v_(vh,{close:()=>jr,default:()=>Ob,getZoom:()=>ig,init:()=>Uc,isOpen:()=>ga,open:()=>$r,setMask:()=>sg,setOptic:()=>ma,setZoom:()=>Nc,toggle:()=>yh,update:()=>Fc,zeroing:()=>Qr});var Pb="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669",Dc=n=>String(n).replace(/[0-9]/g,e=>Pb[+e]),Lb=n=>Math.abs(n-Math.round(n))<1e-6?Dc(Math.round(n)):Dc(Math.floor(n))+"."+Dc(Math.round(n%1*10)),Db=n=>n*Math.PI/180,Zr=(n,e,t)=>n<e?e:n>t?t:n,Nb={"5.56":880,"7.62":800,"9mm":380,45:260,"12g":400,300:900},_h=9.81,Kr={red_dot:{ar:"\u0631\u064A\u062F \u062F\u0648\u062A",ret:"reticle_red_dot.png",zmin:1,zmax:1,z:1,dot:1},holo:{ar:"\u0647\u0648\u0644\u0648",ret:"reticle_holo.png",zmin:1,zmax:1,z:1,dot:1},"2x":{ar:"\u0662\xD7",ret:"reticle_2x.png",zmin:1.5,zmax:2,z:2},"3x":{ar:"\u0663\xD7",ret:"reticle_3x.png",zmin:2.25,zmax:3,z:3},"4x":{ar:"\u0664\xD7",ret:"reticle_4x.png",zmin:3,zmax:4,z:4},"6x":{ar:"\u0666\xD7",ret:"reticle_6x.png",zmin:4.5,zmax:6,z:6},"8x":{ar:"\u0668\xD7",ret:"reticle_8x.png",zmin:6,zmax:8,z:8}},Ub=[100,200,300,400,500,600,700,800],ce={ready:!1,open:!1,id:null,optic:null,z:1,zShown:1,zero:100,baseFov:60,savedFov:null,mask:.94,camera:null,weapon:null,base:"assets/",el:null,R:{}},Fb=`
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
`;function tg(){if(ce.ready||typeof document>"u")return;let n=document.createElement("style");n.textContent=Fb,(document.head||document.documentElement).appendChild(n);let e=document.createElement("div");e.id="sq-scope",e.innerHTML='<div class="hole"><div class="glass"></div><img class="ret" alt=""><div class="rim"></div><div class="zoom"><div class="trk"></div><div class="knb"></div></div><div class="zlbl"></div><div class="zero"><div class="b" data-d="-1">\u2212</div><div class="v"></div><div class="b" data-d="1">+</div></div></div>',(document.body||document.documentElement).appendChild(e);let t=a=>e.querySelector(a);ce.R={hole:t(".hole"),ret:t(".ret"),zoom:t(".zoom"),trk:t(".trk"),knb:t(".knb"),zlbl:t(".zlbl"),zero:t(".zero"),zval:t(".zero .v")},ce.el=e,ce.ready=!0;let i=ce.R.zoom,s=a=>{let l=i.getBoundingClientRect(),c=Zr(1-(a.clientY-l.top)/(l.height||1),0,1),u=ce.optic||Kr["4x"];Nc(u.zmin+(u.zmax-u.zmin)*c)},r=!1;i.addEventListener("pointerdown",a=>{r=!0;try{i.setPointerCapture(a.pointerId)}catch{}s(a),a.preventDefault(),a.stopPropagation()}),i.addEventListener("pointermove",a=>{r&&(s(a),a.preventDefault(),a.stopPropagation())});let o=a=>{r=!1;try{i.releasePointerCapture(a.pointerId)}catch{}};i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),ce.R.zero.addEventListener("pointerdown",a=>{let l=a.target.closest&&a.target.closest("[data-d]");l&&(Qr.set(ce.zero+ +l.dataset.d*100),a.preventDefault(),a.stopPropagation())}),Jr()}function Jr(){if(!ce.ready)return;let n=ce.optic||Kr["4x"];ce.R.ret.src=ce.base+"reticles/"+n.ret;let e=n.zmax>n.zmin;ce.R.zoom.classList.toggle("off",!e),ce.R.zlbl.textContent=Lb(ce.zShown)+"\xD7",ce.R.zlbl.style.display=e?"":"none";let t=e?(ce.zShown-n.zmin)/(n.zmax-n.zmin):1,i=ce.R.zoom.clientHeight||0,s=Math.max(0,i-20);ce.R.knb.style.top=10+(1-Zr(t,0,1))*s+"px",ce.R.zval.innerHTML="\u062A\u0635\u0641\u064A\u0631 <b>"+Dc(ce.zero)+" \u0645</b>"}function xh(n){let e=Math.tan(Db(ce.baseFov)/2);return 2*Math.atan(e/Math.max(.2,n))*180/Math.PI}function ng(){if(!ce.camera)return;let n=xh(ce.zShown);Math.abs(ce.camera.fov-n)>.001&&(ce.camera.fov=n,ce.camera.updateProjectionMatrix&&ce.camera.updateProjectionMatrix())}function Nc(n){let e=ce.optic||Kr["4x"],t=Zr(+n||e.z,e.zmin,e.zmax);return ce.z=t,ce.open||(ce.zShown=t),Jr(),t}function ig(){return ce.z}function ma(n){let e=Kr[n]||Kr["4x"];return ce.id=Kr[n]?n:"4x",ce.optic=e,ce.z=e.z,ce.zShown=e.z,Jr(),ce.id}function $r(n){return tg(),n?ma(n):ce.optic||ma("4x"),!ce.open&&ce.camera&&(ce.savedFov=ce.camera.fov),ce.open=!0,ce.zShown=ce.z,ce.el&&ce.el.classList.add("on"),Jr(),ng(),ce.id}function jr(){ce.open=!1,ce.el&&ce.el.classList.remove("on"),ce.camera&&ce.savedFov!=null&&(ce.camera.fov=ce.savedFov,ce.camera.updateProjectionMatrix&&ce.camera.updateProjectionMatrix())}function yh(n){return ce.open?jr():$r(n),ce.open}function sg(n){return ce.mask=Zr(+n>=0?+n:.94,0,1),ce.el&&ce.el.style.setProperty("--mask",ce.mask),ce.mask}function ga(){return ce.open}var Qr={get range(){return ce.zero},get steps(){return Ub.slice()},get velocity(){let n=ce.weapon||{};return+n.muzzleVelocity||Nb[n.ammo]||850},get angle(){let n=this.velocity,e=ce.zero;return Math.atan(_h*e/(2*n*n))},dropAt(n){let e=this.velocity,t=n/e;return .5*_h*t*t},hitOffset(n){let e=this.velocity,t=ce.zero,i=Math.atan(_h*t/(2*e*e));return n*Math.tan(i)-this.dropAt(n)},dir(n){if(!n)return n;let e=this.angle,t=Math.hypot(n.x,n.y,n.z)||1,i=Math.cos(e),s=Math.sin(e),r=n.x/t*i,o=n.y/t*i+s,a=n.z/t*i,l=Math.hypot(r,o,a)||1;return{x:r/l,y:o/l,z:a/l}},set(n){return ce.zero=Zr(Math.round((+n||100)/100)*100,100,800),Jr(),ce.zero},up(){return this.set(ce.zero+100)},down(){return this.set(ce.zero-100)}},eg=null;function Uc(n){return n=n||{},ce.camera=n.camera||null,ce.weapon=n.weapon||null,n.opticBase&&(ce.base=String(n.opticBase).replace(/\/*$/,"/")),+n.baseFov>0&&(ce.baseFov=+n.baseFov),n.mask!=null&&(ce.mask=Zr(+n.mask,0,1)),tg(),ce.el&&ce.el.style.setProperty("--mask",ce.mask),ce.optic||ma("4x"),eg={setZoom:Nc,getZoom:ig,setOptic:ma,open:$r,close:jr,toggle:yh,isOpen:ga,setMask:sg,overlay:ce.el,zeroing:Qr,state:()=>({open:ce.open,optic:ce.id,zoom:ce.z,zero:ce.zero,fov:ce.open?xh(ce.zShown):null}),fov:()=>ce.open?xh(ce.zShown):null},eg}function Fc(n){if(!ce.open)return;let e=1-Math.exp(-14*(n||.016));Math.abs(ce.zShown-ce.z)>1e-4&&(ce.zShown+=(ce.z-ce.zShown)*e,Jr()),ng()}var Ob={init:Uc,update:Fc,setZoom:Nc,open:$r,close:jr,toggle:yh,zeroing:Qr};var Bb="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function Ht(n){return String(n).replace(/[0-9]/g,e=>Bb[+e])}function pt(n,e){let t=Number(n);return Number.isFinite(t)?t:e}function Zn(n,e,t){return n<e?e:n>t?t:n}function rg(n){return(n<10?"0":"")+n}function kb(n){let e=Math.max(0,Math.ceil(n/1e3));return rg(Math.floor(e/60))+":"+rg(e%60)}function Mh(n){return Ht(kb(n))}function zb(n){return Ht(Math.round(Zn(n,0,1)*100))}function Oc(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function bh(n){let e=n>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var ag="maydan_modes_v1";function Hb(){try{if(typeof localStorage>"u")return{};let n=localStorage.getItem(ag),e=n?JSON.parse(n):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function og(n){try{typeof localStorage<"u"&&localStorage.setItem(ag,JSON.stringify(n))}catch{}}var eo={small:{id:"small",min:2,max:4,def:4,name:"\u0662\u2013\u0664 \u0644\u0627\u0639\u0628\u064A\u0646",map:.75},medium:{id:"medium",min:5,max:7,def:6,name:"\u0665\u2013\u0667 \u0644\u0627\u0639\u0628\u064A\u0646",map:1},large:{id:"large",min:8,max:10,def:10,name:"\u0668\u2013\u0661\u0660 \u0644\u0627\u0639\u0628\u064A\u0646",map:1.25}},Gb=[3,5,10,15],_a=40,Vb=["\u0641\u0631\u064A\u0642 \u0623","\u0641\u0631\u064A\u0642 \u0628","\u0641\u0631\u064A\u0642 \u062C","\u0641\u0631\u064A\u0642 \u062F"],Th=["\u0623","\u0628","\u062C","\u062F"],Bc=["\u0641\u0647\u062F","\u0635\u0642\u0631","\u0646\u0645\u0631","\u0630\u0626\u0628","\u0623\u0633\u062F","\u0633\u064A\u0641","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631","\u0631\u0645\u0632\u064A","\u062C\u0628\u0644","\u0634\u0627\u0647\u064A\u0646","\u0628\u0627\u0632","\u0636\u0631\u063A\u0627\u0645","\u062D\u0631","\u0633\u0646\u0627\u0646","\u0642\u0646\u0627\u0635","\u0638\u0627\u0641\u0631","\u0645\u0647\u0646\u062F","\u0631\u0627\u0634\u062F","\u0639\u062F\u0646\u0627\u0646"],Jt={classic:{id:"classic",key:"mode_classic",name:"\u0643\u0644\u0627\u0633\u064A\u0643",short:"\u0628\u0642\u0627\u0621",desc:"\u0622\u062E\u0631 \u0644\u0627\u0639\u0628 \u0623\u0648 \u0641\u0631\u064A\u0642 \u064A\u0641\u0636\u0644 \u062D\u064A \u064A\u0643\u0633\u0628. \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u0636\u064A\u0642 \u0648\u0627\u0644\u0644\u064A \u0628\u0631\u0651\u0627\u0647\u0627 \u0628\u064A\u0627\u062E\u062F \u0636\u0631\u0631.",descKey:"mode_classic_desc",teamBased:!0,teams:1,teamsAllowed:[1,2,3,4],times:[10,15],time:15,respawn:"none",tickets:0,zone:!0,zoneDps:1,scoreLimit:0,win:"survive",record:!1},arena:{id:"arena",key:"mode_arena",name:"\u0633\u0627\u062D\u0629",short:"\u0633\u0631\u064A\u0639",desc:"\u062E\u0631\u064A\u0637\u0629 \u0635\u063A\u064A\u0631\u0629 \u0645\u063A\u0644\u0642\u0629 \u0648\u0645\u0628\u0627\u0631\u0627\u0629 \u0633\u0631\u064A\u0639\u0629. \u0643\u0644 \u0645\u0631\u0629 \u062A\u0645\u0648\u062A \u0641\u064A\u0647\u0627 \u062A\u0639\u0648\u062F \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0631\u0643\u0629.",descKey:"mode_arena_desc",teamBased:!0,teams:1,teamsAllowed:[1,2,3,4],times:[3,5],time:5,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:25,win:"score",record:!1},control:{id:"control",key:"mode_control",name:"\u0633\u064A\u0637\u0631\u0629",short:"\u0646\u0642\u0637",desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u064A\u062A\u0646\u0627\u0641\u0633\u0627\u0646 \u0639\u0644\u0649 \u0646\u0642\u0627\u0637 \u0645\u062D\u062F\u062F\u0629. \u0643\u0644 \u0646\u0642\u0637\u0629 \u062A\u062D\u062A \u0633\u064A\u0637\u0631\u062A\u0643 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0627\u0637\u064B\u0627.",descKey:"mode_control_desc",teamBased:!0,teams:2,teamsAllowed:[2,3,4],times:[5,10,15],time:10,respawn:"tickets",tickets:_a,zone:!1,zoneDps:0,scoreLimit:200,pointRate:.5,captureSeconds:5,win:"score",record:!1},tdm:{id:"tdm",key:"mode_team_deathmatch",name:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",short:"\u0641\u0631\u0642",desc:"\u0641\u0631\u064A\u0642\u0627\u0646 \u0648\u0648\u0642\u062A \u0645\u062D\u062F\u062F. \u0643\u0644 \u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629 \u062A\u0645\u0646\u062D \u0641\u0631\u064A\u0642\u0643 \u0646\u0642\u0637\u0629.",descKey:"mode_team_deathmatch_desc",teamBased:!0,teams:2,teamsAllowed:[2,3,4],times:[3,5,10,15],time:5,respawn:"tickets",tickets:_a,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!1},training:{id:"training",key:"mode_training",name:"\u062A\u062F\u0631\u064A\u0628",short:"\u062A\u0645\u0631\u064A\u0646",desc:"\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0639\u0644\u0645 \u062F\u0648\u0646 \u062E\u0633\u0627\u0631\u0629. \u062A\u062E\u062A\u0627\u0631 \u0639\u062F\u062F \u0627\u0644\u062E\u0635\u0648\u0645 \u0648\u0645\u0633\u062A\u0648\u0627\u0647\u0645.",descKey:"mode_training_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[],time:0,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"never",record:!1},defend:{id:"defend",key:"mode_defend",name:"\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",short:"\u062F\u0641\u0627\u0639",desc:"\u062A\u062D\u0645\u064A \u0646\u0642\u0637\u0629 \u0645\u0646 \u0645\u0648\u062C\u0627\u062A \u0623\u0639\u062F\u0627\u0621. \u0627\u0644\u0645\u0648\u062C\u0627\u062A \u0628\u062A\u0632\u064A\u062F \u0648\u062A\u0635\u0639\u0628\u060C \u0648\u0644\u0648 \u0627\u0644\u0646\u0642\u0637\u0629 \u0648\u0642\u0639\u062A \u062E\u0633\u0631\u062A.",descKey:"mode_defend_desc",teamBased:!0,coop:!0,teams:1,teamsAllowed:[1],times:[5,10,15],time:10,respawn:"tickets",tickets:_a,zone:!1,zoneDps:0,scoreLimit:0,win:"waves",record:!1,waves:6,waveDps:4,pointRadius:18,pointHp:100},solo:{id:"solo",key:"mode_solo_time",name:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",short:"\u0665 \u062F\u0642\u0627\u064A\u0642",desc:"\u062E\u0645\u0633 \u062F\u0642\u0627\u064A\u0642 \u0644\u0648\u062D\u062F\u0643. \u0623\u0639\u0644\u0649 \u0639\u062F\u062F \u0642\u062A\u0644 \u064A\u0643\u0633\u0628\u060C \u0648\u0627\u0644\u0631\u0642\u0645 \u0628\u064A\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643.",descKey:"mode_solo_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[5],time:5,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!0},challenge:{id:"challenge",key:"mode_challenge_3",name:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",short:"\u062A\u062D\u062F\u064A",desc:"\u062A\u0644\u0627\u062A \u062F\u0642\u0627\u064A\u0642 \u0628\u0633. \u0627\u0642\u062A\u0644 \u0623\u0643\u0628\u0631 \u0639\u062F\u062F \u0645\u0645\u0643\u0646 \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0648\u0642\u062A \u064A\u062E\u0644\u0635.",descKey:"mode_challenge_desc",teamBased:!1,teams:1,teamsAllowed:[1],times:[3],time:3,respawn:"infinite",tickets:0,zone:!1,zoneDps:0,scoreLimit:0,win:"score",record:!0}},Wb=["classic","control","tdm","arena","defend","solo","challenge","training"],Xb={mode_classic:"\u0643\u0644\u0627\u0633\u064A\u0643",mode_arena:"\u0633\u0627\u062D\u0629",mode_control:"\u0633\u064A\u0637\u0631\u0629",mode_team_deathmatch:"\u062A\u064A\u0645 \u062F\u064A\u062B \u0645\u0627\u062A\u0634",mode_training:"\u062A\u062F\u0631\u064A\u0628",mode_defend:"\u062F\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0646\u0642\u0637\u0629",mode_solo_time:"\u0633\u0648\u0644\u0648 \u0636\u062F \u0627\u0644\u0632\u0645\u0646",mode_challenge_3:"\u062A\u062D\u062F\u064A \u0663 \u062F\u0642\u0627\u064A\u0642",win_title:"\u0641\u0648\u0632",loss_title:"\u062E\u0633\u0627\u0631\u0629",draw_title:"\u062A\u0639\u0627\u062F\u0644",time_up:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A",hud_players_left:"\u0623\u062D\u064A\u0627\u0621",team_score:"\u0627\u0644\u0646\u0642\u0627\u0637"};function Sh(n){let e={half:200,spawns:{},flags:[]};if(!n||typeof n!="object")return e;let t=n.bounds||{};if(Array.isArray(t.max)){let s=Math.abs(pt(t.max[0],200)),r=Math.abs(pt(t.max[1],200));e.half=Math.max(60,Math.max(s,r))}let i=n.spawns||{};for(let s of["team_a","team_b","team_c","team_d"])Array.isArray(i[s])&&i[s].length&&(e.spawns[s]=i[s].map(r=>({x:pt(r&&r.position&&r.position[0],0),z:pt(r&&r.position&&r.position[2],0),yaw:pt(r&&r.rotation_y,0)*Math.PI/180})));return Array.isArray(n.control_flags)&&(e.flags=n.control_flags.map((s,r)=>({id:s&&s.id||"flag_"+r,label:s&&s.label||Th[r]||String(r+1),x:pt(s&&s.position&&s.position[0],0),z:pt(s&&s.position&&s.position[2],0),r:pt(s&&s.capture_radius_m,13)}))),e}function qb(n){return n<=eo.small.max?"small":n<=eo.medium.max?"medium":"large"}function wh(n){n=n&&typeof n=="object"?n:{};let e=Jt[n.mode]?n.mode:"classic",t=Jt[e],i=eo[n.preset]?n.preset:qb(Zn(pt(n.playerCount,eo.medium.def),2,10)),s=eo[i],r=n.playerCount!==void 0?n.playerCount:n.players!==void 0?n.players:n.bots,o=Zn(Math.round(pt(r,s.def)),s.min,s.max),a=Math.round(pt(n.teams,t.teams));t.coop&&(a=1),t.teamsAllowed.indexOf(a)<0&&(a=t.teamsAllowed.indexOf(t.teams)>=0?t.teams:t.teamsAllowed[0]);let l=n.timeMinutes!==void 0?n.timeMinutes:n.minutes!==void 0?n.minutes:n.time,c;t.times.length===0?c=0:t.times.indexOf(Math.round(pt(l,t.time)))>=0?c=Math.round(pt(l,t.time)):c=t.time;let u=n.respawn==="none"||n.respawn==="infinite"||n.respawn==="tickets"?n.respawn:t.respawn,d=u==="tickets"?Zn(Math.round(pt(n.tickets,t.tickets||_a)),1,200):0,h=Math.max(0,Math.round(pt(n.scoreLimit,t.scoreLimit||0)));return{mode:e,map:String(n.map||""),playerCount:o,preset:i,teams:a,teamCount:t.coop?1:a===1?o:a,difficulty:Zn(Math.round(pt(n.difficulty,1)),0,4),timeMinutes:c,respawn:u,tickets:d,scoreLimit:h,host:n.host!==!1,friendlyFire:!!n.friendlyFire,zone:n.zone===void 0?!!t.zone:!!n.zone,zoneDps:Math.max(0,pt(n.zoneDps,t.zoneDps||1)),waves:Zn(Math.round(pt(n.waves,t.waves||6)),1,20),countdown:Zn(pt(n.countdown,3),0,10),humans:Zn(Math.round(pt(n.humans,1)),1,4),hud:n.hud!==!1,record:!!t.record}}function Yb(n){n=n&&typeof n=="object"?n:{};let e={},t={phase:"idle",cfg:null,mode:null,map:Sh(n.mapJson||n.map||null),t:0,elapsed:0,timeLeft:0,countdown:0,teams:[],players:[],order:[],humanId:"player",points:[],zone:null,waves:null,defend:null,stats:{shots:0,hits:0},result:null,records:Hb(),seed:1},i=null,s="",r=0,o=0,a=0;function l(U,S){return typeof S!="function"?()=>{}:((e[U]||(e[U]=[])).push(S),()=>c(U,S))}function c(U,S){let B=e[U];if(!B)return;let y=B.indexOf(S);y>=0&&B.splice(y,1)}function u(U,S){let B=e[U];if(B)for(let y=0;y<B.length;y++)try{B[y](S)}catch{}if(typeof n.emit=="function")try{n.emit(U,S)}catch{}}function d(U){if(typeof n.t=="function")try{let B=n.t(U);if(B&&B!==U)return B}catch{}let S=n.strings&&typeof n.strings.t=="function"?n.strings.t:null;if(S)try{let B=S(U);if(B&&B!==U)return B}catch{}return Xb[U]||U}function h(){if(i||typeof document>"u")return i;let U=document.getElementById("hud")||document.body;if(!U)return null;let S=document.createElement("div");S.id="modehud",S.style.cssText="position:absolute;left:50%;top:8px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;direction:rtl;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none;z-index:5;font-family:sans-serif";let B=document.createElement("div");B.className="mh1",B.style.cssText="font-size:19px;font-weight:700;background:#00000099;padding:3px 12px;border-radius:12px;white-space:nowrap";let y=document.createElement("div");y.className="mh2",y.style.cssText="font-size:15px;background:#00000066;padding:2px 10px;border-radius:10px;gap:8px;align-items:center";let _=document.createElement("div");return _.className="mh3",_.style.cssText="font-size:13px;opacity:.92;background:#0000004d;padding:2px 9px;border-radius:9px;white-space:nowrap",S.appendChild(B),S.appendChild(y),S.appendChild(_),U.appendChild(S),i={el:S,a:B,b:y,c:_},i}function f(){i&&i.el&&i.el.parentNode&&i.el.parentNode.removeChild(i.el),i=null,s=""}function g(){if(t.phase==="idle"||!t.cfg)return{title:"",main:"",sub:"",mainParts:[],subParts:[]};let U=Jt[t.mode],S=d(U.key)||U.name,B=t.cfg.timeMinutes>0,y=[],_=[],P=S+(B?" \xB7 "+Mh(t.timeLeft):"");if(t.phase==="countdown")P=S,y.push("\u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0628\u0639\u062F "+Ht(Math.max(1,Math.ceil(t.countdown/1e3))));else if(t.mode==="tdm"||t.mode==="control"||t.mode==="arena"||t.mode==="classic"&&t.cfg.teams>1){for(let G of t.teams)y.push((t.cfg.teams===1?"":Th[G.id]+" ")+Ht(Math.floor(G.score)));t.cfg.respawn==="tickets"&&y.push("\u0625\u062D\u064A\u0627\u0621 "+t.teams.map(G=>Ht(Math.max(0,G.tickets))).join("/"))}if(t.mode==="classic")_.push("\u0623\u062D\u064A\u0627\u0621 "+Ht(t.players.filter(G=>G.alive).length)),t.zone&&(t.zone.shrinking?_.push("\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u0636\u064A\u0642"):t.zone.nextAt>t.t?_.push("\u0628\u062A\u0636\u064A\u0642 \u0628\u0639\u062F "+Mh(t.zone.nextAt-t.t)):_.push("\u0627\u0644\u062F\u0627\u064A\u0631\u0629 "+Ht(Math.round(t.zone.r))+" \u0645"));else if(t.mode==="control"){let G=[];for(let W=0;W<t.teams.length;W++)G.push(0);for(let W of t.points)W.owner>=0&&G[W.owner]!==void 0&&G[W.owner]++;_.push("\u0627\u0644\u0646\u0642\u0637");for(let W=0;W<G.length;W++)_.push((t.cfg.teams===1?"":Th[W]+" ")+Ht(G[W]));t.points.some(W=>W.contested)&&_.push("\u062A\u0646\u0627\u0641\u0633")}else if(t.mode==="defend"){let G=t.waves;_.push("\u0627\u0644\u0645\u0648\u062C\u0629 "+Ht(Math.min(G.done+1,G.total))+"/"+Ht(G.total)),_.push("\u0627\u0644\u0646\u0642\u0637\u0629 "+zb(t.defend.hp/t.defend.max)+"\u066A")}else if(t.mode==="solo"||t.mode==="challenge"){let G=p(t.humanId),W=Ue(t.mode);_.push("\u0642\u062A\u0644\u0627\u062A\u0643 "+Ht(G?G.kills:0)),W.bestKills&&_.push("\u0627\u0644\u0623\u0641\u0636\u0644 "+Ht(W.bestKills))}else if(t.mode==="training"){let G=p(t.humanId),W=t.stats.shots?Math.round(t.stats.hits/t.stats.shots*100):0;_.push("\u0642\u062A\u0644\u0627\u062A "+Ht(G?G.kills:0)),_.push("\u062F\u0642\u0629 "+Ht(W)+"\u066A")}else if(t.mode==="arena"){let G=p(t.humanId);_.push("\u0642\u062A\u0644\u0627\u062A\u0643 "+Ht(G?G.kills:0)),t.cfg.scoreLimit&&_.push("\u0627\u0644\u0647\u062F\u0641 "+Ht(t.cfg.scoreLimit))}if(t.phase==="over"&&t.result){let G=t.result,W=(G.scoreboard||[]).find(ue=>ue.human),ie=!G.draw&&!!W&&G.winner===W.team;if(P=G.draw?d("draw_title"):ie?G.winnerName?d("win_title")+" \u2014 "+G.winnerName:d("win_title"):d("loss_title"),y.length=0,_.length=0,G.reasonText&&y.push(G.reasonText),G.scoreboard&&G.scoreboard.length){let ue=G.scoreboard.find(j=>j.human)||G.scoreboard[0];_.push(ue.name+": "+Ht(ue.kills)+" \u0642\u062A\u0644")}}return{title:P,main:y.join(" \xB7 "),sub:_.join(" \xB7 "),mainParts:y,subParts:_}}function v(U,S){if(U){U.textContent="",U.style.display=S.length?"flex":"none";for(let B=0;B<S.length;B++){let y=document.createElement("span");y.textContent=S[B],y.style.cssText="display:inline-block;white-space:nowrap",U.appendChild(y)}}}function m(U,S){let B=g(),y=B.title+"|"+B.main+"|"+B.sub;if(!(!S&&y===s)&&!(!S&&U<r)){if(r=U+100,s=y,t.cfg&&t.cfg.hud!==!1){let _=h();_&&(_.a.textContent=B.title,v(_.b,B.mainParts||[]),v(_.c,B.subParts||[]))}if(n.hud)try{typeof n.hud.setTimer=="function"&&n.hud.setTimer(B.title),typeof n.hud.setScore=="function"&&n.hud.setScore(B.main)}catch{}}}function p(U){if(U==="P"&&(U=t.humanId),typeof U=="string"&&U.indexOf("bot")===0){let S=parseInt(U.slice(3),10);if(Number.isFinite(S)){let B=t.players.filter(y=>!y.human&&!y.wave);if(B[S])return B[S]}}for(let S=0;S<t.players.length;S++)if(t.players[S].id===U)return t.players[S];return null}function b(U){let S=p(U);return S?S.team:-1}function R(U){return t.teams[U]||null}function w(U){t.players.length=0,t.teams.length=0,t.order.length=0;let S=U.teamCount;for(let y=0;y<S;y++)t.teams.push({id:y,name:U.teams===1&&!Jt[U.mode].coop?Bc[y%Bc.length]:Vb[y],score:0,kills:0,deaths:0,tickets:U.respawn==="tickets"?U.tickets:0,alive:0,eliminated:!1,frac:0});let B=bh(t.seed);for(let y=0;y<U.playerCount;y++){let _=y<U.humans,P=S===1?0:y%S,W={id:_?y===0?t.humanId:"player"+y:"bot"+(y-U.humans),team:P,name:_?y===0?"\u0623\u0646\u062A":"\u0644\u0627\u0639\u0628 "+Ht(y+1):Bc[Math.floor(B()*Bc.length)]+" "+Ht(y),human:_,kills:0,deaths:0,score:0,teamkills:0,alive:!0,respawnAt:0,x:0,z:0},ie=E(P,y);W.x=ie.x,W.z=ie.z,t.players.push(W),t.teams[P].alive++}t.order=t.players.map(y=>y.id)}function A(U){return t.map=Sh(U),t.map}function E(U,S){S=S||0;let B=["team_a","team_b","team_c","team_d"],y=t.map.spawns[B[U%4]];if(y&&y.length){let G=y[S%y.length];return{x:G.x,z:G.z,yaw:G.yaw}}let _=U/4*Math.PI*2+S*.25,P=t.map.half*.72;return{x:Math.cos(_)*P,z:Math.sin(_)*P,yaw:_+Math.PI}}function x(U){t.points.length=0;let B=(t.map.flags.length?t.map.flags:[{id:"flag_a",label:"\u0623",x:-100,z:0,r:13},{id:"flag_b",label:"\u0628",x:0,z:0,r:14},{id:"flag_c",label:"\u062C",x:100,z:0,r:13}]).slice().sort((y,_)=>y.x-_.x);for(let y of B)t.points.push({id:y.id,label:y.label,x:y.x,z:y.z,r:y.r,owner:-1,progress:0,by:-1,contested:!1,inside:[]})}let T=[.7,.5,.34,.2,.09],I=[1,2,3,5,8];function C(U){let S=Math.max(60,t.map.half*.95),B=Math.max(6e4,U.timeMinutes*6e4);t.zone={cx:0,cz:0,r:S,r0:S,stage:0,stages:T.length,nextAt:B*.12,shrinking:!1,from:S,to:S,holdMs:Math.max(15e3,B*.09),shrinkMs:Math.max(12e3,B*.06),dps:0}}function D(U){let S=t.zone;if(S){if(!S.shrinking&&S.stage<S.stages&&t.t>=S.nextAt&&(S.shrinking=!0,S.from=S.r,S.to=Math.max(12,S.r0*T[S.stage]),S.shrinkT=0,u("zone_shrink",{stage:S.stage+1,stages:S.stages,from:Math.round(S.from),to:Math.round(S.to)})),S.shrinking){S.shrinkT+=U;let B=Zn(S.shrinkT/S.shrinkMs,0,1);if(S.r=S.from+(S.to-S.from)*B,B>=1){S.shrinking=!1,S.stage++,S.r=S.to;let y=bh(1e3+S.stage*77),_=Math.max(0,S.from-S.to),P=y()*Math.PI*2,G=y()*_*.8;S.cx+=Math.cos(P)*G,S.cz+=Math.sin(P)*G,S.dps=I[Math.min(S.stage,I.length-1)]*(t.cfg.zoneDps||1),S.nextAt=t.t+S.holdMs}}if(o+=U,o>=250){let B=o/1e3;o=0;let y=S.dps||t.cfg.zoneDps||1,_=[];for(let P of t.players){if(!P.alive||P.wave)continue;if(Math.hypot(P.x-S.cx,P.z-S.cz)>S.r&&(_.push(P.id),P.human&&n.player&&typeof n.player.damage=="function"))try{n.player.damage(y*B)}catch{}}_.length&&u("zone_damage",{ids:_,dps:y,dt:B})}}}function H(U,S){let B=t.zone;return B?Math.hypot(U-B.cx,S-B.cz)>B.r:!1}function q(U){let S=U/1e3,B=Math.max(.5,Jt.control.captureSeconds||5);for(let y of t.points){let _=new Array(t.teams.length).fill(0);for(let ie of t.players)ie.alive&&Math.hypot(ie.x-y.x,ie.z-y.z)<=y.r&&(_[ie.team]=(_[ie.team]||0)+1);let P=-1,G=0,W=!1;for(let ie=0;ie<_.length;ie++)_[ie]>0&&(G>0&&_[ie]===G&&(W=!0),_[ie]>G&&(G=_[ie],P=ie));if(y.contested=W,y.inside=_,!(W||P<0)){if(y.owner===P){y.progress=Math.max(0,y.progress-S/B);continue}y.by!==P&&(y.by=P,y.progress=0),y.progress=Zn(y.progress+S/B,0,1),y.progress>=1&&(y.owner=P,y.progress=0,y.by=-1,u("point_capture",{id:y.id,label:y.label,team:P,x:y.x,z:y.z}))}}t.points.some(y=>y.contested)&&u("point_contested",{ids:t.points.filter(y=>y.contested).map(y=>y.id)});for(let y of t.teams){let _=0;for(let P of t.points)P.owner===y.id&&_++;if(_){y.frac+=_*(Jt.control.pointRate||.5)*S;let P=Math.floor(y.frac);P>0&&(y.frac-=P,y.score+=P)}}}function N(U){let S={x:0,z:0,r:Jt.defend.pointRadius||18};for(let B of t.map.flags)Math.hypot(B.x,B.z)<Math.hypot(S.x,S.z)&&(S=B);t.defend={x:S.x,z:S.z,r:Jt.defend.pointRadius||18,hp:Jt.defend.pointHp||100,max:Jt.defend.pointHp||100},t.waves={total:U.waves,done:0,alive:0,nextAt:0,started:!1,level:U.difficulty}}function Z(U){return Math.min(12,3+U*2)}function Q(){let U=t.waves,S=Z(U.done+1),B=Zn(t.cfg.difficulty+Math.floor(U.done/2),0,4);U.alive=S;let y=bh(4e3+U.done*31),_=[];for(let P=0;P<S;P++){let G=P/S*Math.PI*2+y()*.4,W=55+y()*30,ie=t.defend.x+Math.cos(G)*W,ue=t.defend.z+Math.sin(G)*W;_.push({x:ie,z:ue});let j="w"+(U.done+1)+"_"+P;t.players.push({id:j,team:1,wave:!0,name:"\u0645\u0647\u0627\u062C\u0645 "+Ht(P+1),human:!1,kills:0,deaths:0,score:0,teamkills:0,alive:!0,respawnAt:0,x:ie,z:ue}),t.order.push(j)}if(u("wave_spawn",{wave:U.done+1,total:U.total,count:S,level:B,points:_}),n.bots&&typeof n.bots.spawn=="function")try{n.bots.spawn(_.map((P,G)=>({id:"w"+(U.done+1)+"_"+G,team:1,x:P.x,z:P.z,level:B})))}catch{}}function K(U){let S=U/1e3,B=t.waves,y=t.defend;B.started?B.alive===0&&B.done<B.total&&(B.nextAt?t.t>=B.nextAt&&(B.nextAt=0,Q()):(B.done++,u("wave_cleared",{wave:B.done,total:B.total,next:B.done<B.total?6:0}),B.done<B.total&&(B.nextAt=t.t+6e3))):(B.started=!0,Q());let _=0;for(let P of t.players)!P.alive||!P.wave||Math.hypot(P.x-y.x,P.z-y.z)<=y.r&&_++;_>0&&(y.hp=Math.max(0,y.hp-_*(Jt.defend.waveDps||4)*S),u("point_under_attack",{inside:_,hp:y.hp,max:y.max}))}function le(U){if(!t.cfg)return!1;if(t.cfg.respawn==="infinite")return!0;if(t.cfg.respawn==="tickets"){let S=R(U);return!!S&&S.tickets>0}return!1}function J(){for(let U of t.players){if(U.alive||U.wave||t.t<U.respawnAt||!le(U.team))continue;let S=E(U.team,t.players.indexOf(U));U.alive=!0,U.x=S.x,U.z=S.z,U.respawnAt=0,u("respawn",{id:U.id,team:U.team,x:S.x,z:S.z,human:!!U.human})}}function se(U,S,B){if(t.phase!=="live")return null;let y=p(S);if(!y||!y.alive)return null;let _=U&&U!==S?p(U):null;B=B||{},y.alive=!1,y.deaths++;let P=R(y.team);P&&P.deaths++,t.cfg.respawn==="tickets"&&P&&(P.tickets=Math.max(0,P.tickets-1)),t.cfg.respawn!=="none"&&(y.respawnAt=t.t+(B.respawnDelay!==void 0?B.respawnDelay:3e3)),y.wave&&t.waves&&(t.waves.alive=Math.max(0,t.waves.alive-1));let G=!1;if(_)if(_.team===y.team&&!y.wave&&_!==y)G=!t.cfg.friendlyFire,G&&(_.teamkills++,_.score-=1,P&&(P.score=Math.max(0,P.score-1)));else{_.kills++,_.score+=1,P&&y.wave;let W=R(_.team);W&&W.kills++,(t.mode==="tdm"||t.mode==="arena"||t.mode==="control")&&W&&!y.wave&&(W.score+=1)}if(G&&u("teamkill",{killer:_.id,victim:y.id}),u("kill",{killer:_?_.id:null,victim:y.id,team:y.team,wave:!!y.wave,head:!!B.head}),y.human&&n.audio&&typeof n.audio.sfx=="function")try{n.audio.sfx.kill&&n.audio.sfx.kill()}catch{}return He(),m(Oc(),!0),{killer:_?_.id:null,victim:y.id,teamkill:G}}function oe(U,S){return se(null,U,S)}function Le(U){let S=p(U);if(!S||t.phase!=="live"||!le(S.team))return!1;let B=E(S.team,t.players.indexOf(S));return S.alive=!0,S.x=B.x,S.z=B.z,S.respawnAt=0,u("respawn",{id:S.id,team:S.team,x:B.x,z:B.z,human:!!S.human}),!0}function ze(U){t.stats.shots++,U&&t.stats.hits++}function ee(){let U=[];for(let S of t.teams)t.players.some(y=>y.team===S.id&&!y.wave&&(y.alive||le(S.id)))&&U.push(S.id);return U}function Me(){let U=null;for(let B of t.teams)(!U||B.score>U.score||B.score===U.score&&B.kills>U.kills)&&(U=B);let S=t.teams.filter(B=>B.score===U.score&&B.kills===U.kills);return{team:U,tie:S.length>1}}function Ae(){let U=t.players.filter(S=>!S.wave).map(S=>({id:S.id,name:S.name,team:S.team,kills:S.kills,deaths:S.deaths,score:S.score,human:!!S.human,alive:S.alive}));return U.sort((S,B)=>B.kills-S.kills||S.deaths-B.deaths||B.score-S.score),U}function Ue(U){let S=t.records[U];return S&&typeof S=="object"?S:{bestKills:0,bestScore:0,matches:0}}function fe(U,S,B){if(t.phase==="over")return t.result;t.phase="over",B=B||{};let y=U==null||U<0,_=y?null:R(U),P=Ae(),G=p(t.humanId),W={time:d("time_up"),score:"\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0646\u0642\u0627\u0637",tickets:"\u062E\u0644\u0635\u062A \u0646\u0642\u0627\u0637 \u0627\u0644\u0625\u062D\u064A\u0627\u0621",elimination:"\u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u0645\u064A\u062F\u0627\u0646",waves:"\u0643\u0644 \u0627\u0644\u0645\u0648\u062C\u0627\u062A \u0627\u062A\u062E\u0644\u0635\u062A",point_lost:"\u0627\u0644\u0646\u0642\u0637\u0629 \u0648\u0642\u0639\u062A",manual:"\u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0627\u062A\u0642\u0641\u0644\u062A"};if(t.result={winner:y?-1:U,winnerName:y?"":_?(t.cfg.teams===1&&!Jt[t.mode].coop,_.name):"",draw:y,reason:S||"manual",reasonText:(W[S]||"")+"",duration:Math.round(t.t/1e3),scoreboard:P,kills:G?G.kills:0,deaths:G?G.deaths:0,score:G?G.score:0,mode:t.mode},t.cfg.record){let ie=Ue(t.mode),ue=G?G.kills:0;ie.matches=(ie.matches||0)+1,ue>(ie.bestKills||0)?(ie.bestKills=ue,ie.bestScore=Math.max(ie.bestScore||0,G?G.score:0),ie.bestAt=Date.now(),t.records[t.mode]=ie,og(t.records),u("record",{mode:t.mode,kills:ue,best:ie.bestKills})):(t.records[t.mode]=ie,og(t.records)),t.result.best=Ue(t.mode).bestKills||0,t.result.newRecord=ue>0&&ue===t.result.best}return u("end",t.result),m(Oc(),!0),t.result}function He(){if(t.phase!=="live"||!t.cfg)return;let U=t.cfg,S=t.mode;if(S!=="training"){if(U.timeMinutes>0&&t.timeLeft<=0){if(S==="classic"){let y=ee();if(y.length===1)return fe(y[0],"time");let _=Me();return fe(_.tie?-1:_.team.id,"time")}if(S==="defend")return fe(-1,"time");let B=Me();if(S==="solo"||S==="challenge"){let y=Ae();if(!y.length)return fe(-1,"time");let _=y[0],P=y.filter(G=>G.kills===_.kills);return fe(P.length>1?-1:_.team,"time")}return fe(B.tie?-1:B.team.id,"time")}if(S==="classic"){let B=ee();return B.length===0?fe(-1,"elimination"):B.length===1&&U.playerCount>1?fe(B[0],"elimination"):void 0}if(S==="defend")return t.defend.hp<=0?fe(-1,"point_lost"):t.waves.done>=t.waves.total&&t.waves.alive===0?fe(0,"waves"):void 0;if(S==="tdm"||S==="arena"||S==="control"){if(U.respawn==="tickets"){let y=t.teams.filter(_=>_.tickets<=0&&!_.eliminated&&t.players.some(P=>P.team===_.id&&!P.alive&&!P.wave));if(y.length){for(let P of y)P.eliminated=!0;let _=t.teams.filter(P=>!P.eliminated);if(_.length===1)return fe(_[0].id,"tickets");if(!_.length)return fe(-1,"tickets")}}let B=U.scoreLimit||(S==="tdm"&&U.respawn==="tickets"?U.tickets:0);if(B>0){let y=t.teams.filter(_=>_.score>=B);if(y.length)return y.sort((_,P)=>P.score-_.score),fe(y[0].id,"score")}if(S==="arena"&&U.teams===1){let y=t.players.filter(_=>_.kills>=U.scoreLimit&&!_.wave);if(y.length)return fe(y[0].team,"score")}return}}}function Ct(){t.t=0,t.elapsed=0,t.timeLeft=0,t.countdown=0,t.players.length=0,t.teams.length=0,t.points.length=0,t.zone=null,t.waves=null,t.defend=null,t.stats.shots=0,t.stats.hits=0,t.result=null,o=0,a=0,s=""}function Be(U){(t.phase==="live"||t.phase==="countdown")&&rt("restart"),U&&U.mapJson&&(t.map=Sh(U.mapJson));let S=wh(U);return t.cfg=S,t.mode=S.mode,t.seed=Date.now()&65535||7,Ct(),t.timeLeft=S.timeMinutes*6e4,t.countdown=S.countdown*1e3,w(S),S.mode==="control"&&x(S),S.zone&&C(S),S.mode==="defend"&&N(S),t.phase=t.countdown>0?"countdown":"live",u("start",{mode:S.mode,cfg:S}),t.phase==="live"&&u("live",{mode:S.mode}),m(Oc(),!0),jt()}function rt(U){if(t.phase==="idle")return jt();let S=t.phase;return t.phase="idle",u("stop",{reason:U||"manual",was:S}),f(),jt()}function lt(){return t.cfg?Be(Object.assign({},t.cfg)):jt()}function je(U,S){return fe(U,S||"manual")}function It(U){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let S=Object.assign({},t.cfg,U||{}),B=wh(S);return t.cfg=B,t.mode=B.mode,Lt()}function Pt(U){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let S=Math.round(pt(U,0));return Jt[t.mode].times.indexOf(S)<0?{ok:!1,allowed:Jt[t.mode].times.slice()}:It({timeMinutes:S})}function on(U){if(!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown")return null;let S=Zn(Math.round(pt(U,t.cfg.playerCount)),2,10);return It({playerCount:S})}function vt(U){return!t.cfg||!t.cfg.host||t.phase==="live"||t.phase==="countdown"?null:It({teams:Math.round(pt(U,t.cfg.teams))})}function zn(U){let S=wh(U),B=Jt[S.mode];return{mode:S.mode,name:B.name,playerCount:S.playerCount,preset:S.preset,teams:S.teams,teamCount:S.teamCount,timeMinutes:S.timeMinutes,times:B.times.slice(),respawn:S.respawn,tickets:S.tickets,difficulty:S.difficulty,scoreLimit:S.scoreLimit,canEdit:!0,phase:"lobby"}}function Lt(){if(!t.cfg)return null;let U=Jt[t.mode];return{mode:t.mode,name:U.name,playerCount:t.cfg.playerCount,preset:t.cfg.preset,teams:t.cfg.teams,teamCount:t.cfg.teamCount,timeMinutes:t.cfg.timeMinutes,times:U.times.slice(),respawn:t.cfg.respawn,tickets:t.cfg.tickets,difficulty:t.cfg.difficulty,scoreLimit:t.cfg.scoreLimit,canEdit:!!t.cfg.host&&t.phase!=="live"&&t.phase!=="countdown"}}function pn(U){if(Array.isArray(U))for(let S of U){if(!S)continue;let B=p(S.id);if(B&&(B.x=pt(S.x,B.x),B.z=pt(S.z,B.z),S.alive!==void 0&&(B.alive=!!S.alive),S.team!==void 0&&t.teams[S.team]&&S.team!==B.team)){let y=R(B.team);y&&(y.alive=Math.max(0,y.alive-1)),B.team=S.team,t.teams[S.team].alive++}}}function wn(){if(typeof n.entities=="function")try{let S=n.entities();if(Array.isArray(S)){pn(S);return}}catch{}let U=n.player||n.P;if(U&&typeof U.x=="number"&&typeof U.z=="number"){let S=p(t.humanId);S&&(S.x=U.x,S.z=U.z,U.dead!==void 0&&(S.alive=!U.dead))}}function jt(){let U=t.mode?Jt[t.mode]:null;return{phase:t.phase,mode:t.mode,name:U?U.name:"",timeLeft:Math.max(0,t.timeLeft),timeText:t.cfg&&t.cfg.timeMinutes>0?Mh(t.timeLeft):"",elapsed:t.t,countdown:t.countdown,teams:t.teams.map(S=>({id:S.id,name:S.name,score:Math.floor(S.score),kills:S.kills,deaths:S.deaths,tickets:S.tickets,alive:S.alive})),points:t.points.map(S=>({id:S.id,label:S.label,owner:S.owner,progress:S.progress,contested:S.contested})),zone:t.zone?{cx:t.zone.cx,cz:t.zone.cz,r:t.zone.r,stage:t.zone.stage,shrinking:t.zone.shrinking,nextIn:Math.max(0,t.zone.nextAt-t.t)}:null,waves:t.waves?{total:t.waves.total,done:t.waves.done,alive:t.waves.alive}:null,defend:t.defend?{hp:t.defend.hp,max:t.defend.max,x:t.defend.x,z:t.defend.z,r:t.defend.r}:null,players:t.players.filter(S=>!S.wave).length,alive:t.players.filter(S=>S.alive&&!S.wave).length,result:t.result}}function k(){return t.players.filter(U=>!U.wave).map(U=>({id:U.id,name:U.name,team:U.team,human:!!U.human,x:U.x,z:U.z,alive:U.alive}))}function Tn(){return Wb.map(U=>{let S=Jt[U];return{id:U,key:S.key,name:d(S.key)||S.name,short:S.short,desc:S.desc,descKey:S.descKey,teams:S.teamsAllowed.slice(),teamBased:S.teamBased,times:S.times.slice(),time:S.time,respawn:S.respawn,tickets:S.tickets,scoreLimit:S.scoreLimit,record:Ue(U).bestKills||0}})}function mt(U,S){U=pt(U,0),U<0&&(U=0),U>.5&&(U=.5);let B=U*1e3;if(S=pt(S,Oc()),t.phase==="countdown"){t.countdown-=B,t.countdown<=0&&(t.countdown=0,t.phase="live",u("live",{mode:t.mode})),m(S);return}if(t.phase!=="live"){m(S);return}t.t+=B,t.elapsed+=B,t.cfg.timeMinutes>0&&(t.timeLeft=Math.max(0,t.timeLeft-B)),wn(),t.zone&&D(B),t.mode==="control"&&q(B),t.mode==="defend"&&K(B),J(),He(),m(S)}function gt(){f();for(let U in e)delete e[U]}let ye={version:"1.0",MODES:Jt,PRESETS:eo,TIMES:Gb,TICKET_MAX:_a,start:Be,stop:rt,rematch:lt,finish:je,update:mt,state:jt,settings:Lt,preview:zn,menu:Tn,hudText:g,scoreboard:Ae,recordOf:Ue,roster:k,reportKill:se,reportDeath:oe,reportRespawn:Le,reportShot:ze,setEntities:pn,setMap:A,setConfig:It,setTime:Pt,setPlayerCount:on,setTeams:vt,spawnPoint:E,canRespawn:le,outside:H,zone:()=>t.zone,points:()=>t.points,waves:()=>t.waves,on:l,off:c,destroy:gt,config:()=>t.cfg?Object.assign({},t.cfg):null,phase:()=>t.phase};return ye.__state=t,ye}var Dn=null;function lg(n){if(Dn=Yb(n||{}),n&&typeof n.register=="function")try{n.register("modes",Dn)}catch{}if(typeof window<"u"&&window)try{window.__MODES=Dn}catch{}return Dn}function cg(n,e){Dn&&Dn.update(n,e)}function ug(n){return Dn?Dn.start(n):null}function Eh(){return Dn?Dn.state():null}function dg(n){Dn&&Dn.setEntities(n)}function hg(n){return Dn?Dn.setMap(n):null}var Dh="maydan_player_v1",_g="maydan_match_cfg_v1",Nh="maydan_lastmatch_v1",Ah="maydan_best_v1",Zb="maydan_lang",Jb="map_arena_yard",to=[{id:"map_arena_yard",mode:"mode_arena"},{id:"map_arena_yard_b",mode:"mode_arena"},{id:"map_classic_falcon",mode:"mode_classic"},{id:"map_classic_falcon_b",mode:"mode_classic"},{id:"map_control_fort",mode:"mode_control"},{id:"map_control_fort_b",mode:"mode_control"},{id:"map_domination_oasis",mode:"mode_control"},{id:"map_domination_oasis_b",mode:"mode_control"},{id:"map_tdm_ridge",mode:"mode_team_deathmatch"},{id:"map_tdm_ridge_b",mode:"mode_team_deathmatch"},{id:"map_training_ground",mode:"mode_training"},{id:"map_training_ground_b",mode:"mode_training"}],fg={emblem:'<path d="M24 3.5 42 9.8V24c0 10-8 17-18 20.5C14 41 6 34 6 24V9.8Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 21.5 24 29l10-7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 29 24 36.5 34 29" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',target:'<circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="3" fill="currentColor"/>',flame:'<path d="M24 4c6 8 12 12 12 21a12 12 0 0 1-24 0c0-5 3-8 5-11 1 3 3 5 5 5-1-6 0-11 2-15Z" fill="currentColor"/>',bolt:'<path d="M27 3 12 27h10l-3 18 17-25H25l2-17Z" fill="currentColor"/>',shield:'<path d="M24 4 41 10v13c0 9-7 15-17 18C14 38 7 32 7 23V10Z" fill="currentColor"/>',star:'<path d="M24 3l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 18l14-2Z" fill="currentColor"/>',crosshair:'<circle cx="24" cy="24" r="13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 2v9M24 37v9M2 24h9M37 24h9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',diamond:'<path d="M24 3 45 24 24 45 3 24Z" fill="currentColor"/>'},xg=["emblem","target","flame","bolt","shield","star","crosshair","diamond"],yg=["#d8b45a","#3fae6b","#3d8ee0","#d94040","#9b59d0","#e08b2c","#20b2aa","#c0c0c0"],$b=["\u0641\u0647\u062F","\u0635\u0642\u0631","\u0646\u0645\u0631","\u0630\u0626\u0628","\u0623\u0633\u062F","\u0633\u064A\u0641","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631","\u0631\u0645\u0632\u064A","\u062C\u0628\u0644","\u062D\u0631","\u0634\u0627\u0647\u064A\u0646","\u0628\u0627\u0632","\u0636\u0631\u063A\u0627\u0645","\u0637\u0627\u0631\u0642","\u0632\u064A\u0627\u062F","\u0645\u0646\u0635\u0648\u0631","\u064A\u0648\u0633\u0641","\u0623\u0646\u0633","\u0631\u0641\u0639\u062A"],pg={map:"map_arena_yard",bots:8,level:2,relation:"against",team:"green"},mg={name:"",glyph:"emblem",color:"#d8b45a"},gg={menu_play:"Play",menu_settings:"Settings",menu_back:"Back",menu_last_match:"Last match",menu_team:"Team",setup_title:"Battle setup",setup_map:"Map",setup_bot_count:"Bots",setup_difficulty:"Difficulty",setup_relation:"Bots are",setup_start:"Start battle",setup_next:"Next",relation_with:"With me",relation_against:"Against me",relation_both:"Both",team_title:"Pick your team",team_green:"Green team",team_red:"Red team",team_you:"You",team_next:"Next",player_title:"Your name and avatar",player_name:"Name",player_avatar:"Avatar",player_save:"Save",player_name_empty:"Type a name first",lobby_title:"Lobby",lobby_my_team:"My team",lobby_enemy_team:"Enemy team",lobby_ready:"Ready",lobby_summary:"{mode} \xB7 {map} \xB7 {n} bots \xB7 level {lv}",lobby_you:"You",screen_loading:"Loading",loading_tip:"Tip",result_victory:"You won",result_defeat:"You lost",draw_title:"Draw",result_rank:"Rank",result_kills:"Kills",result_damage:"Damage",result_accuracy:"Accuracy",result_headshots:"Headshots",result_survival_time:"Time alive",result_best:"Best score",result_play_again:"Play again",result_main_menu:"Main menu",result_empty:"No match played yet",bot_level_1:"Rookie",bot_level_2:"Easy",bot_level_3:"Medium",bot_level_4:"Hard",bot_level_5:"Expert",bot_level_1_desc:"Moves slowly and misses a lot. Good for a first match.",bot_level_2_desc:"Aims okay, moves without coordination.",bot_level_3_desc:"Takes cover and shoots decently. A fair match.",bot_level_4_desc:"Reacts fast and flanks you. Needs focus.",bot_level_5_desc:"Accurate, fast and uses cover well. The hardest challenge.",tip_1:"Check your corners before you cross a street.",tip_2:"Reload behind cover, not in the open.",tip_3:"Aim for the chest and let the recoil walk up to the head.",tip_4:"Sound tells you where they are before you see them.",loading_tip:"Tip",loading_map_named:"Loading {name}...",loading_bots:"Getting the bots ready...",loading_almost_done:"Almost there",err_load_failed:"Could not load. Try again.",screen_main_menu:"Main menu",app_name:"Maydan Saqr"},kc={menu_last_match:"\u0622\u062E\u0631 \u0645\u0628\u0627\u0631\u0627\u0629",menu_team:"\u0627\u0644\u0641\u0631\u064A\u0642",setup_relation:"\u0627\u0644\u0628\u0648\u062A\u0627\u062A",setup_next:"\u0627\u0644\u062A\u0627\u0644\u064A",relation_with:"\u0645\u0639\u0627\u0643",relation_against:"\u0636\u062F\u0643",relation_both:"\u0627\u0644\u0627\u062A\u0646\u064A\u0646",team_title:"\u0627\u062E\u062A\u0627\u0631 \u0641\u0631\u064A\u0642\u0643",team_green:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u062E\u0636\u0631",team_red:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u062D\u0645\u0631",team_you:"\u0623\u0646\u062A",team_next:"\u0627\u0644\u062A\u0627\u0644\u064A",player_title:"\u0627\u0633\u0645\u0643 \u0648\u0635\u0648\u0631\u062A\u0643",player_name:"\u0627\u0644\u0627\u0633\u0645",player_avatar:"\u0627\u0644\u0635\u0648\u0631\u0629",player_save:"\u062D\u0641\u0638",player_name_empty:"\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644",lobby_title:"\u0627\u0644\u0644\u0648\u0628\u064A",lobby_my_team:"\u0641\u0631\u064A\u0642\u064A",lobby_enemy_team:"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062E\u0635\u0645",lobby_ready:"\u062C\u0627\u0647\u0632",lobby_summary:"{mode} \xB7 {map} \xB7 {n} \u0628\u0648\u062A \xB7 \u0645\u0633\u062A\u0648\u0649 {lv}",lobby_you:"\u0623\u0646\u062A",tip_1:"\u0628\u0635 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0643\u0627\u0646 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0639\u062F\u0651\u064A \u0627\u0644\u0634\u0627\u0631\u0639.",tip_2:"\u0639\u0645\u0651\u0631 \u0648\u0631\u0627 \u0633\u0627\u062A\u0631\u060C \u0645\u0634 \u0641\u064A \u0627\u0644\u0646\u0635.",tip_3:"\u0635\u0648\u0651\u0628 \u0639\u0644\u0649 \u0627\u0644\u0635\u062F\u0631 \u0648\u0633\u064A\u0628 \u0627\u0644\u0627\u0631\u062A\u062F\u0627\u062F \u064A\u0637\u0644\u0639 \u0644\u0644\u0631\u0627\u0633.",tip_4:"\u0627\u0644\u0635\u0648\u062A \u0628\u064A\u0642\u0648\u0644\u0643 \u0647\u0648 \u0641\u064A\u0646 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0634\u0648\u0641\u0647.",result_empty:"\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0645\u0628\u0627\u0631\u0627\u0629",loading_tip:"\u0646\u0635\u064A\u062D\u0629"},ai="ar";function Re(n,e){let t;if(ai==="en")t=gg[n]!=null?gg[n]:kc[n]!=null?kc[n]:n;else{let i=Mi(n);t=i&&i!==n?i:kc[n]!=null?kc[n]:n}if(e)for(let i in e)t=t.split("{"+i+"}").join(String(e[i]));return t}var Ft=n=>JSON.parse(JSON.stringify(n)),jb=n=>new Promise(e=>setTimeout(e,n)),re=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i};function Zi(n,e){let t=document.createElement("span");return t.className="ic "+(e||""),t.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+(fg[n]||fg.emblem)+"</svg>",t}var Ee={screen:"splash",cfg:Qb(),player:eS()},qe={root:null,body:null,top:null,on:!1,splashT:0},Rh=[],oi=null,Ch=0,Ih="",Ph=0;function no(n,e){try{let t=localStorage.getItem(n);if(!t)return Ft(e);let i=JSON.parse(t);return i&&typeof i=="object"?i:Ft(e)}catch{return Ft(e)}}function va(n,e){try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}}function Qb(){let n=no(_g,pg),e=Ft(pg);return to.some(t=>t.id===n.map)&&(e.map=n.map),typeof n.bots=="number"&&(e.bots=Yi(Math.round(n.bots),2,20)),typeof n.level=="number"&&(e.level=Yi(Math.round(n.level),0,4)),["with","against","both"].indexOf(n.relation)>=0&&(e.relation=n.relation),(n.team==="green"||n.team==="red")&&(e.team=n.team),e}function eS(){let n=no(Dh,mg),e=Ft(mg);return typeof n.name=="string"&&(e.name=n.name.slice(0,14)),xg.indexOf(n.glyph)>=0&&(e.glyph=n.glyph),yg.indexOf(n.color)>=0&&(e.color=n.color),e}function tS(){try{return localStorage.getItem(Zb)==="en"?"en":"ar"}catch{return"ar"}}function Ma(n){let e="map_"+String(n).replace(/^map_/,""),t=Re(e);return t===e?String(n).replace(/^map_/,"").replace(/_/g," "):t}var Uh=n=>Re(n),nS=n=>Re("bot_level_"+(n+1));var iS=`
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
`;function sS(){if(document.getElementById("mm-css"))return;let n=re("style",null,iS);n.id="mm-css",document.head.appendChild(n)}function Fh(){if(qe.root)return;sS();let n=re("div");n.id="mm";let e=re("div","wm");e.appendChild(Zi("emblem"));let t=re("div","wrap"),i=re("div","top"),s=re("div","mid");t.appendChild(i),t.appendChild(s),n.appendChild(e),n.appendChild(t),document.body.appendChild(n),qe.root=n,qe.body=s,qe.top=i}function vg(n,e){let t=re("div","av "+(e||""));return t.style.background=n.color,t.style.color="#141414",t.appendChild(Zi(n.glyph||"emblem")),t}function Ji(n){let e=qe.top;e.innerHTML="";let t=re("div","brand"),i=re("div","logo");i.appendChild(Zi("emblem")),t.appendChild(i);let s=re("div","nm",Re("app_name"));if(t.appendChild(s),e.appendChild(t),n){let r=vg(Ee.player);r.addEventListener("click",()=>Ki("player")),e.appendChild(r)}}function li(n,e,t){let i=re("div","b "+(e||""),n);return i.addEventListener("click",s=>{s.stopPropagation();try{rS()}catch{}t()}),i}function rS(){let n=_s("ui");if(n&&typeof n.click=="function"){n.click();return}let e=oi&&oi.audio;e&&e.sfx&&e.sfx.ui&&e.sfx.ui("click")}function oS(n,e,t){let i=re("div","chips");return n.forEach(([s,r])=>{let o=re("div","chip"+(s===e?" on":""),r);o.dataset.v=s,o.addEventListener("click",()=>t(s)),i.appendChild(o)}),i}var $t={};$t.splash=()=>{Ji(!1);let n=re("div","mid");n.style.alignItems="center",n.style.flex="0 0 auto";let e=re("div","hero"),t=Zi("emblem","big");return t.style.width=t.style.height="112px",t.style.color="#e2be63",e.appendChild(t),e.appendChild(re("div","hname",Re("app_name"))),e.appendChild(re("div","sub",Re("screen_loading"))),n.appendChild(e),qe.body.appendChild(n),qe.splashT=performance.now()+1500,n};$t.main=()=>{Ji(!1);let n=Ee.player,e=re("div","mid"),t=re("div","hero");t.appendChild(Zi("emblem")),t.appendChild(re("div","hname",Re("app_name"))),e.appendChild(t),e.style.margin="0",e.style.justifyContent="flex-start";let i=re("div","pl me");i.style.padding="9px 11px";let s=vg(n);s.style.width=s.style.height="30px",i.appendChild(s),i.appendChild(re("b",null,n.name||Re("player_title"))),i.appendChild(re("em",null,ai==="en"?"edit":"\u062A\u0639\u062F\u064A\u0644")),i.addEventListener("click",()=>Ki("player")),e.appendChild(i);let r=re("div");return r.style.cssText="flex:1 1 auto;min-height:14px",e.appendChild(r),e.appendChild(li(Re("menu_play"),"p",()=>{if(!Ee.player.name){Ki("player",!0);return}Ki("team")})),e.appendChild(li(Re("menu_last_match"),"",()=>Ki("results"))),e.appendChild(li(Re("menu_settings"),"gh",()=>{_s("settings")?Rt("settings_open"):Ki("settings_missing")})),qe.body.appendChild(e),e};$t.settings_missing=()=>{Ji(!1);let n=re("div","mid");return n.appendChild(re("div","ttl",Re("menu_settings"))),n.appendChild(re("div","sub",ai==="en"?"Settings module is not loaded.":"\u0648\u062D\u062F\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0645\u0634 \u0645\u062D\u0645\u0651\u0644\u0629.")),n.appendChild(li(Re("menu_back"),"",()=>Oh())),qe.body.appendChild(n),n};$t.player=()=>{Ji(!1);let n={name:Ee.player.name,glyph:Ee.player.glyph,color:Ee.player.color},e=re("div","mid");e.appendChild(re("div","ttl",Re("player_title")));let t=re("div","prev"),i=re("div","av");i.style.background=n.color,i.style.color="#141414",i.appendChild(Zi(n.glyph));let s=re("b",null,n.name||"\u2014");t.appendChild(i),t.appendChild(s),e.appendChild(t);let r=re("input","namein");r.type="text",r.maxLength=14,r.value=n.name,r.placeholder=ai==="en"?"Your name":"\u0627\u0633\u0645\u0643",r.addEventListener("input",()=>{n.name=r.value.replace(/[<>&"]/g,"").slice(0,14),s.textContent=n.name||"\u2014"}),e.appendChild(r);let o=re("div","card");o.appendChild(re("div","lbl",Re("player_avatar")));let a=re("div","g");xg.forEach(u=>{let d=re("div","o"+(u===n.glyph?" on":""));d.style.color=u===n.glyph?"#ffe9b0":"#cfc9ba",d.appendChild(Zi(u)),d.addEventListener("click",()=>{n.glyph=u,i.innerHTML="",i.appendChild(Zi(u)),[...a.children].forEach(h=>{h.classList.remove("on"),h.style.color="#cfc9ba"}),d.classList.add("on"),d.style.color="#ffe9b0"}),a.appendChild(d)}),o.appendChild(a);let l=re("div","cg");yg.forEach(u=>{let d=re("div","o"+(u===n.color?" on":""));d.style.background=u,d.addEventListener("click",()=>{n.color=u,i.style.background=u,[...l.children].forEach(h=>h.classList.remove("on")),d.classList.add("on")}),l.appendChild(d)}),o.appendChild(l),e.appendChild(o);let c=re("div","sub","");return e.appendChild(c),e.appendChild(li(Re("player_save"),"p",()=>{if(!n.name.trim()){c.textContent=Re("player_name_empty");return}Ee.player={name:n.name.trim(),glyph:n.glyph,color:n.color},va(Dh,Ee.player),Rt("player_change",Ft(Ee.player)),Oh()})),qe.body.appendChild(e),e};$t.team=()=>{Ji(!1);let n=re("div","mid");n.appendChild(re("div","ttl",Re("team_title"))),n.appendChild(re("div","sub",Ma(Ee.cfg.map)));let e=re("div","row"),t=(i,s,r)=>{let o=re("div","card");o.style.alignItems="center",o.style.borderColor=Ee.cfg.team===i?r:"#ffffff1c",o.style.background=Ee.cfg.team===i?r+"22":"#ffffff0c";let a=re("div",null,"");return a.style.cssText="width:54px;height:54px;border-radius:50%;background:"+r,o.appendChild(a),o.appendChild(re("div",null,s)),o.addEventListener("click",()=>{Ee.cfg.team=i,$s(),qe.body.innerHTML="",qe.body.appendChild($t.team())}),o};return e.appendChild(t("green",Re("team_green"),"#3fae6b")),e.appendChild(t("red",Re("team_red"),"#d94040")),n.appendChild(e),n.appendChild(li(Re("team_next"),"p",()=>Ki("bots"))),qe.body.appendChild(n),n};$t.bots=()=>{Ji(!1);let n=re("div","mid");n.appendChild(re("div","ttl",Re("setup_title")));let e=re("div","card");e.appendChild(re("div","lbl",Re("setup_map")));let t=re("div","mapscroll");to.forEach(d=>{let h=re("div","mapchip"+(d.id===Ee.cfg.map?" on":""));h.appendChild(re("b",null,Ma(d.id))),h.appendChild(re("span",null,Uh(d.mode))),h.addEventListener("click",()=>{Ee.cfg.map=d.id,$s(),qe.body.innerHTML="",qe.body.appendChild($t.bots())}),t.appendChild(h)}),e.appendChild(t),n.appendChild(e);let i=re("div","card");i.appendChild(re("div","lbl",Re("setup_bot_count")));let s=re("div","cnt"),r=re("div","pm","\u2212"),o=re("div","v",Ut(Ee.cfg.bots)),a=re("div","pm","+"),l=d=>{Ee.cfg.bots=Yi(Ee.cfg.bots+d,2,20),$s(),o.textContent=Ut(Ee.cfg.bots)};r.addEventListener("click",()=>l(-1)),a.addEventListener("click",()=>l(1)),s.appendChild(r),s.appendChild(o),s.appendChild(a),i.appendChild(s),n.appendChild(i);let c=re("div","card");c.appendChild(re("div","lbl",Re("setup_difficulty")));for(let d=0;d<5;d++){let h=re("div","lv"+(d===Ee.cfg.level?" on":""));h.appendChild(re("div","n",Ut(d+1)));let f=re("div","d");f.appendChild(re("b",null,nS(d))),f.appendChild(re("span",null,Re("bot_level_"+(d+1)+"_desc"))),h.appendChild(f),h.addEventListener("click",()=>{Ee.cfg.level=d,$s(),qe.body.innerHTML="",qe.body.appendChild($t.bots())}),c.appendChild(h)}n.appendChild(c);let u=re("div","card");return u.appendChild(re("div","lbl",Re("setup_relation"))),u.appendChild(oS([["with",Re("relation_with")],["against",Re("relation_against")],["both",Re("relation_both")]],Ee.cfg.relation,d=>{Ee.cfg.relation=d,$s(),qe.body.innerHTML="",qe.body.appendChild($t.bots())})),n.appendChild(u),n.appendChild(li(Re("setup_start"),"p",()=>Ki("lobby"))),qe.body.appendChild(n),n};var xa={key:"",data:null};function aS(){let n=Ee.cfg.bots,e=n+"|"+Ee.cfg.relation;if(xa.key===e&&xa.data)return xa.data;let t=0,i=0;Ee.cfg.relation==="against"?t=n:Ee.cfg.relation==="with"?i=n:(t=Math.ceil(n*.7),i=n-t);let s=$b.slice();for(let a=s.length-1;a>0;a--){let l=Math.floor(Math.random()*(a+1)),c=s[a];s[a]=s[l],s[l]=c}let r=0,o=a=>{let l=[];for(let c=0;c<a;c++)l.push(s[r++%s.length]);return l};return xa={key:e,data:{mine:o(i),theirs:o(t)}},xa.data}$t.lobby=()=>{Ji(!1);let n=re("div","mid");n.appendChild(re("div","ttl",Re("lobby_title"))),n.appendChild(re("div","sub",Re("lobby_summary",{mode:Uh((to.find(s=>s.id===Ee.cfg.map)||to[0]).mode),map:Ma(Ee.cfg.map),n:Ut(Ee.cfg.bots),lv:Ut(Ee.cfg.level+1)})));let e=aS(),t=re("div","roster"),i=(s,r,o,a)=>{let l=re("div","side"),c=re("h4",null,s);if(c.style.color=o,l.appendChild(c),a){let u=re("div","pl me"),d=re("i",null,(Ee.player.name||"\u0623").trim().charAt(0));d.style.background=Ee.player.color,u.appendChild(d),u.appendChild(re("b",null,Ee.player.name||Re("lobby_you"))),Ee.player.name&&u.appendChild(re("em",null,Re("lobby_you"))),l.appendChild(u)}return r.forEach(u=>{let d=re("div","pl"),h=re("i",null,u.charAt(0));h.style.background=o+"cc",d.appendChild(h),d.appendChild(re("b",null,u)),d.appendChild(re("em",null,"L"+Ut(Ee.cfg.level+1))),l.appendChild(d)}),!r.length&&!a&&l.appendChild(re("div","pl","\u2014")),l};return t.appendChild(i(Re("lobby_my_team"),e.mine,Ee.cfg.team==="red"?"#d94040":"#3fae6b",!0)),t.appendChild(i(Re("lobby_enemy_team"),e.theirs,Ee.cfg.team==="red"?"#3fae6b":"#d94040",!1)),n.appendChild(t),n.appendChild(li(Re("lobby_ready"),"p",()=>Bh())),qe.body.appendChild(n),n};$t.loading=()=>{Ji(!1);let n=re("div","mid");n.style.alignItems="stretch",n.style.flex="0 0 auto";let e=re("div","hero"),t=Zi("emblem","big");t.style.width=t.style.height="78px",t.style.color="#e2be63",e.appendChild(t),e.appendChild(re("div","hname",Re("app_name"))),n.appendChild(e);let i=re("div","sub",Ih||Re("loading_generic"));i.id="mm-loadtxt",n.appendChild(i);let s=re("div","bar"),r=re("i");r.id="mm-loadbar",r.style.width=(Ch||0)+"%",s.appendChild(r),n.appendChild(s);let o=re("div","tip",Re("loading_tip")+": "+Re("tip_"+(Ph+1)));return n.appendChild(o),qe.body.appendChild(n),n};$t.results=()=>{Ji(!1);let n=no(Nh,null),e=no(Ah,{score:0,kills:0}),t=re("div","mid");if(!n)return t.appendChild(re("div","ttl",Re("menu_last_match"))),t.appendChild(re("div","sub",Re("result_empty"))),t.appendChild(li(Re("menu_back"),"",()=>Oh())),qe.body.appendChild(t),t;let i=re("div","out "+(n.win===!0?"win":n.win===!1?"lose":""));i.textContent=n.win===!0?Re("result_victory"):n.win===!1?Re("result_defeat"):Re("draw_title"),t.appendChild(i),t.appendChild(re("div","sub",Uh(n.mode||"mode_arena")+" \xB7 "+Ma(n.map||Ee.cfg.map)));let s=re("div","grid2"),r=(l,c,u)=>{let d=re("div","st "+(u||""));return d.appendChild(re("span",null,l)),d.appendChild(re("b",null,c)),d};s.appendChild(r(Re("result_kills"),Ut(n.kills||0))),s.appendChild(r(Re("result_damage"),Ut(Math.round(n.damage||0)))),s.appendChild(r(Re("result_accuracy"),n.accuracy==null?"\u2014":"\u202D"+Ut(Math.round(n.accuracy*100))+"\u066A\u202C")),s.appendChild(r(Re("result_headshots"),Ut(n.headshots||0))),s.appendChild(r(Re("result_survival_time"),n.time==null?"\u2014":lS(n.time))),s.appendChild(r(Re("result_rank"),n.rank?Ut(n.rank):"\u2014")),t.appendChild(s);let o=re("div","st best");o.appendChild(re("span",null,Re("result_best"))),o.appendChild(re("b",null,Ut(e.score||0)+(ai==="en"?" pts":" \u0646\u0642\u0637\u0629"))),t.appendChild(o);let a=re("div","row");return a.appendChild(li(Re("result_play_again"),"p",()=>Bh())),a.appendChild(li(Re("result_main_menu"),"gh",()=>Ki("main"))),t.appendChild(a),qe.body.appendChild(t),t};function lS(n){n=Math.max(0,Math.round(n));let e=Math.floor(n/60),t=n%60;return"\u202D"+Ut(e)+":"+Ut(String(t).padStart(2,"0"))+"\u202C"}function bi(){Fh(),qe.body.innerHTML="",qe.top.innerHTML="";let e=($t[Ee.screen]||$t.main)()||qe.body;cS(Ee.screen,e)}function cS(n,e){try{let t=_s("ui")||_s("ui_menu");if(!t)return;typeof t.decorate=="function"?t.decorate(e,{screen:n,lang:ai,t:Re,menu:Lh}):typeof t[n]=="function"&&t[n](e,{lang:ai,t:Re,menu:Lh})}catch(t){console.warn("[menu] ui skin",t)}}function io(n){return $t[n]?(Ee.screen=n,bi(),!0):!1}function Ki(n,e){e&&(Rh.length=0),Rh.push(Ee.screen),io(n)}function Oh(){let n=Rh.pop();n&&$t[n]?(Ee.screen=n,bi()):io("main")}function $s(){va(_g,Ee.cfg),Rt("menu_cfg",Ft(Ee.cfg))}function ya(n,e){if(Ih=n||Re("loading_generic"),e!=null&&(Ch=Yi(e,0,100)),Ee.screen!=="loading")Ee.screen="loading",bi();else{let t=document.getElementById("mm-loadtxt"),i=document.getElementById("mm-loadbar");t&&(t.textContent=Ih),i&&(i.style.width=Ch+"%")}ba()}function Mg(){Ee.screen==="loading"&&io("main")}async function Bh(n){if(n&&(Ee.cfg=Object.assign(Ee.cfg,n),$s()),!Ee.player.name)return io("player"),ba(),!1;let e=Ft(Ee.cfg);Ph=(Ph+1)%4,ya(Re("loading_map_named",{name:Ma(e.map)}),10),Rt("menu_start",Ft(e)),Rt(ri.MATCH_START,Ft(e));let t=null,i=window.__T;try{i&&typeof i.loadMap=="function"&&e.map&&e.map!==Jb&&await i.loadMap(e.map),ya(Re("loading_bots"),65);let s=_s("bots");s&&typeof s.spawn=="function"?s.spawn(e.bots,e.level,{relation:e.relation,team:e.team}):i&&typeof i.setBots=="function"&&i.setBots(e.bots,e.level);let r=_s("modes");r&&typeof r.start=="function"&&r.start(Ft(e));let o=oi&&oi.P||i&&i.P;if(o&&(o.hp=100,o.dead=0,o.firing=0),oi&&oi.keys)for(let a in oi.keys)oi.keys[a]=0}catch(s){t=s,console.warn("[menu] startMatch",s)}return ya(Re(t?"err_load_failed":"loading_almost_done"),100),await jb(t?900:420),Mg(),Sg(),t||Rt("menu_match_started",Ft(e)),!t}function ys(n){return typeof n=="number"&&isFinite(n)?n:0}function bg(n){let e=n||{},i={win:e.win!=null?!!e.win:e.victory!=null?!!e.victory:null,kills:ys(e.kills),damage:ys(e.damage),accuracy:e.accuracy==null?null:Math.max(0,Math.min(1,+e.accuracy)),headshots:ys(e.headshots),time:e.time==null?null:ys(e.time),rank:ys(e.rank),score:ys(e.score),map:e.map||Ee.cfg.map,mode:e.mode||(to.find(o=>o.id===Ee.cfg.map)||to[0]).mode,at:Date.now()};va(Nh,i);let s=no(Ah,{score:0,kills:0}),r={score:Math.max(ys(s.score),i.score),kills:Math.max(ys(s.kills),i.kills)};return va(Ah,r),io("results"),ba(),Rt("results_shown",Ft(i)),Ft(i)}function uS(){return no(Nh,null)}function dS(){return Ft(Ee.cfg)}function hS(){return Ft(Ee.player)}function fS(n){return Ee.cfg=Object.assign(Ee.cfg,n||{}),$s(),qe.root&&bi(),Ft(Ee.cfg)}function pS(n){return Ee.player=Object.assign(Ee.player,n||{}),va(Dh,Ee.player),Rt("player_change",Ft(Ee.player)),qe.root&&bi(),Ft(Ee.player)}function mS(){return!!(qe.root&&qe.on)}function ba(n){Fh(),n&&$t[n]?(Ee.screen=n,bi()):qe.root.dataset.built||bi(),qe.root.classList.add("on"),qe.on=!0;let e=oi&&oi.P;return e&&(e.firing=0),!0}function Sg(){qe.root&&(qe.root.classList.remove("on"),qe.on=!1)}var Lh={open:ba,close:Sg,show:io,startMatch:Bh,showLoading:ya,hideLoading:Mg,showResults:bg,lastMatch:uS,cfg:dS,player:hS,setCfg:fS,setPlayer:pS,isOpen:mS,screens:$t};Mn("menu",{init(n){oi=n||null,ai=tS(),Fh();let e=_s("settings");if(e&&typeof e.getSettings=="function"){let t=e.getSettings();t&&t.lang&&(ai=t.lang)}xs("lang_change",t=>{(t==="ar"||t==="en")&&(ai=t,qe.root&&qe.on&&bi())}),xs(ri.MATCH_END,t=>{try{bg(t||{})}catch(i){console.warn("[menu] results",i)}}),bi(),ba("splash"),window.__MENU=Object.assign({state:()=>({screen:Ee.screen,on:qe.on,cfg:Ft(Ee.cfg),player:Ft(Ee.player),lang:ai})},Lh)},update(n,e){qe.splashT&&e>qe.splashT&&(qe.splashT=0,Ee.screen==="splash"&&(Ee.screen="main",bi()))}});var Rg="maydan_settings_v1",Gh="maydan_gfx",Cg="maydan_lang",Ig={gfx:"mid",fps:!1,crosshair:!0,sound:{on:!0,fx:!0,steps:!0,ambient:!0},lang:"ar"},gS={screen_settings:"Settings",settings_graphics:"Graphics quality",quality_high:"High",quality_medium:"Medium",quality_low:"Low",settings_show_fps:"Show frame rate",settings_crosshair:"Crosshair",settings_sound:"Sound",settings_sound_master:"Sound on",settings_sound_fx:"Effects",settings_sound_footsteps:"Footsteps",settings_sound_ambient:"Ambience",settings_language:"Language",lang_arabic:"Arabic",lang_english:"English",settings_reset:"Reset settings",reset_confirm:"Tap again to confirm",button_close:"Close",saved:"Saved",reset_done:"Settings reset",on:"On",off:"Off",gfx_note:"Quality changes apply right away."},wg={settings_sound_master:"\u0627\u0644\u0635\u0648\u062A",reset_confirm:"\u0627\u0636\u063A\u0637 \u062A\u0627\u0646\u064A \u0644\u0644\u062A\u0623\u0643\u064A\u062F",saved:"\u0627\u062A\u062D\u0641\u0638",reset_done:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0631\u062C\u0639\u062A \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A",on:"\u0645\u0641\u0639\u0651\u0644",off:"\u0645\u0639\u0637\u0651\u0644",gfx_note:"\u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645 \u0628\u062A\u062A\u063A\u064A\u0631 \u0639\u0644\u0649 \u0637\u0648\u0644."},nt=_S(),Sa=nt.lang,st={root:null,body:null,toast:null,fps:null,open:!1},zc=0,kh=0,Hc=0,Si=0;function wt(n){if(Sa==="en")return gS[n]||wg[n]||n;let e=Mi(n);return e&&e!==n?e:wg[n]||n}function ro(n){return JSON.parse(JSON.stringify(n))}function Tt(n,e,t){let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i}function _S(){let n=ro(Ig);try{let e=localStorage.getItem(Rg);if(e){let t=JSON.parse(e);if(t&&typeof t=="object"){if((t.gfx==="high"||t.gfx==="mid"||t.gfx==="low")&&(n.gfx=t.gfx),typeof t.fps=="boolean"&&(n.fps=t.fps),typeof t.crosshair=="boolean"&&(n.crosshair=t.crosshair),t.sound&&typeof t.sound=="object")for(let i in n.sound)typeof t.sound[i]=="boolean"&&(n.sound[i]=t.sound[i]);(t.lang==="ar"||t.lang==="en")&&(n.lang=t.lang)}}else{let t=localStorage.getItem(Gh);(t==="high"||t==="mid"||t==="low")&&(n.gfx=t);let i=localStorage.getItem(Cg);(i==="ar"||i==="en")&&(n.lang=i)}}catch{}return n}function Pg(){try{localStorage.setItem(Rg,JSON.stringify(nt)),localStorage.setItem(Gh,nt.gfx),localStorage.setItem(Cg,nt.lang)}catch{Wh(wt("error_save_settings"))}}function xS(n){let e=!1;try{if(window.__GFX&&window.__GFX()===n)e=!0;else{let t=document.querySelector('#set .q[data-q="'+n+'"]');t&&(t.dispatchEvent(new MouseEvent("click",{bubbles:!0})),e=!0)}}catch{e=!1}try{localStorage.setItem(Gh,n)}catch{}return e}var Tg={fx:["fire","dryFire","reload","swap","ads","hit","kill","bullet","ui","loot","death"],steps:["step"],ambient:[]},zh={},yS=function(){};function vS(){try{Hm(!nt.sound.on)}catch{}if(Mt)for(let n in Tg)for(let e of Tg[n]){if(typeof Mt[e]!="function")continue;zh[e]||(zh[e]=Mt[e]);let t=nt.sound.on&&nt.sound[n]!==!1;try{Mt[e]=t?zh[e]:yS}catch{}}}function MS(){let n=document.getElementById("xh");n&&(n.style.display=nt.crosshair?"":"none")}function bS(){st.fps||(st.fps=Tt("div",null,""),st.fps.id="mset-fps",st.fps.style.cssText="position:fixed;left:50%;transform:translateX(-50%);top:6px;z-index:44;font:600 13px monospace;color:#e8e2d2;background:#000000a8;padding:3px 8px;border-radius:8px;pointer-events:none;direction:ltr",document.body.appendChild(st.fps)),st.fps.style.display=nt.fps?"block":"none"}function Lg(){Sa=nt.lang;try{document.documentElement.lang=Sa,document.documentElement.dir=Sa==="ar"?"rtl":"ltr"}catch{}}function Vh(){xS(nt.gfx),vS(),MS(),bS(),Lg()}var SS=`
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
`;function wS(){if(document.getElementById("mset-css"))return;let n=Tt("style",null,SS);n.id="mset-css",document.head.appendChild(n)}function Wh(n){st.toast&&(st.toast.textContent=n,st.toast.classList.add("on"),Hc=performance.now()+1500)}function Eg(n,e,t){let i=Tt("div","chips");return n.forEach(([s,r])=>{let o=Tt("div","chip"+(s===e?" on":""),r);o.dataset.v=s,o.addEventListener("click",()=>{t(s)}),i.appendChild(o)}),i}function so(n,e,t){let i=Tt("div","row");i.appendChild(Tt("span",null,n));let s=Tt("div","sw"+(e?" on":""));return s.appendChild(Tt("i")),i.appendChild(s),i.addEventListener("click",()=>{t(!e)}),i}function wa(){let n=st.body;n.innerHTML="";let e=Tt("div","sec");e.appendChild(Tt("div","lbl",wt("settings_graphics"))),e.appendChild(Eg([["high",wt("quality_high")],["mid",wt("quality_medium")],["low",wt("quality_low")]],nt.gfx,o=>$i("gfx",o))),e.appendChild(Tt("div","note",wt("gfx_note"))),e.appendChild(so(wt("settings_show_fps"),nt.fps,o=>$i("fps",o))),e.appendChild(so(wt("settings_crosshair"),nt.crosshair,o=>$i("crosshair",o))),n.appendChild(e);let t=Tt("div","sec");t.appendChild(Tt("div","lbl",wt("settings_sound"))),t.appendChild(so(wt("settings_sound_master"),nt.sound.on,o=>$i("sound.on",o))),t.appendChild(so(wt("settings_sound_fx"),nt.sound.fx,o=>$i("sound.fx",o))),t.appendChild(so(wt("settings_sound_footsteps"),nt.sound.steps,o=>$i("sound.steps",o))),t.appendChild(so(wt("settings_sound_ambient"),nt.sound.ambient,o=>$i("sound.ambient",o))),n.appendChild(t);let i=Tt("div","sec");i.appendChild(Tt("div","lbl",wt("settings_language"))),i.appendChild(Eg([["ar",wt("lang_arabic")],["en",wt("lang_english")]],nt.lang,o=>$i("lang",o))),n.appendChild(i);let s=Tt("div","sec"),r=Tt("div","rst",wt(Si?"reset_confirm":"settings_reset"));Si&&r.classList.add("arm"),r.addEventListener("click",()=>{let o=performance.now();Si&&o<Si?(Si=0,Dg()):(Si=o+3500,r.classList.add("arm"),r.textContent=wt("reset_confirm"))}),s.appendChild(r),n.appendChild(s)}function TS(){if(st.root)return;wS();let n=Tt("div");n.id="mset";let e=Tt("div","sheet"),t=Tt("div","hd");t.appendChild(Tt("b",null,wt("screen_settings")));let i=Tt("div","x","\u2715");i.addEventListener("click",Hh),t.appendChild(i);let s=Tt("div","body"),r=Tt("div","tst","");e.appendChild(t),e.appendChild(s),e.appendChild(r),n.appendChild(e),n.addEventListener("click",o=>{o.target===n&&Hh()}),document.body.appendChild(n),st.root=n,st.body=s,st.toast=r}function ES(){return ro(nt)}function $i(n,e){if(n==="sound.on"||n==="sound.fx"||n==="sound.steps"||n==="sound.ambient")nt.sound[n.slice(6)]=!!e;else if(n==="gfx"){if(e!=="high"&&e!=="mid"&&e!=="low")return;nt.gfx=e}else if(n==="lang"){if(e!=="ar"&&e!=="en")return;nt.lang=e}else if(n==="fps"||n==="crosshair")nt[n]=!!e;else return;return Pg(),Vh(),st.root&&(st.body.innerHTML="",wa(),st.root.querySelector(".hd b").textContent=wt("screen_settings")),n==="lang"&&Rt("lang_change",nt.lang),n==="gfx"&&Rt("gfx_change",nt.gfx),Rt("settings_change",{key:n,val:e,settings:ro(nt)}),(n!=="lang"||Sa===nt.lang)&&Wh(wt("saved")),ro(nt)}function Dg(){nt=ro(Ig),Pg(),Vh(),st.root&&(st.body.innerHTML="",wa()),Rt("lang_change",nt.lang),Rt("settings_change",{key:"*",val:null,settings:ro(nt)}),Wh(wt("reset_done"))}function Ag(){TS(),wa(),st.root.querySelector(".hd b").textContent=wt("screen_settings"),st.root.classList.add("on"),st.open=!0;try{Mt&&Mt.ui&&Mt.ui("menu_open")}catch{}}function Hh(){if(st.root){st.root.classList.remove("on"),st.open=!1,Si=0;try{Mt&&Mt.ui&&Mt.ui("menu_close")}catch{}}}Mn("settings",{init(n){try{let e=document.getElementById("setbtn");e&&(e.style.display="none");let t=document.getElementById("set");t&&(t.style.display="none")}catch{}Vh(),xs("settings_open",()=>Ag()),xs("lang_change",e=>{e&&e!==nt.lang&&(nt.lang=e,Lg(),st.root&&st.open&&wa())}),window.__SET={get:ES,set:$i,open:Ag,close:Hh,reset:Dg}},update(n,e){Hc&&e>Hc&&(st.toast&&st.toast.classList.remove("on"),Hc=0),Si&&e>Si&&(Si=0,st.root&&st.open&&wa()),!(!nt.fps||!st.fps)&&(zc+=n,kh++,zc>=.5&&(st.fps.textContent=Ut(Math.round(kh/zc))+" FPS",zc=0,kh=0))}});var Vc={low:{shadow:0,shadowSize:512,tex:256,aniso:1,pbr:!1,dust:0,fogD:.0085,exposure:1,nScale:0},mid:{shadow:1,shadowSize:1024,tex:512,aniso:2,pbr:!1,dust:180,fogD:.006,exposure:1.05,nScale:1},high:{shadow:1,shadowSize:2048,tex:1024,aniso:4,pbr:!0,dust:420,fogD:.0048,exposure:1.1,nScale:1}},Gc=[{h:4.4,sun:1714760,sunI:0,zen:395794,hor:1055274,gnd:526862,hemiSky:1713472,hemiGnd:724242,hemiI:.3,exp:.85},{h:6,sun:16756848,sunI:1.3,zen:2771063,hor:15115896,gnd:2760728,hemiSky:6981296,hemiGnd:4864554,hemiI:.75,exp:1},{h:8,sun:16769204,sunI:2.35,zen:4026024,hor:14076336,gnd:3812898,hemiSky:10338536,hemiGnd:6967864,hemiI:.95,exp:1.02},{h:12,sun:16774370,sunI:3.2,zen:3830456,hor:13161696,gnd:3812898,hemiSky:11061484,hemiGnd:7362106,hemiI:.78,exp:1},{h:16.6,sun:16760954,sunI:3.1,zen:4882624,hor:15257504,gnd:3812382,hemiSky:10337760,hemiGnd:8018488,hemiI:.62,exp:1.02},{h:18.3,sun:16747586,sunI:2.1,zen:3102864,hor:15771746,gnd:3417112,hemiSky:9085128,hemiGnd:6964518,hemiI:.58,exp:1.02},{h:19.4,sun:16738874,sunI:.55,zen:1846348,hor:10116164,gnd:1971728,hemiSky:4478586,hemiGnd:3418142,hemiI:.55,exp:1},{h:20.6,sun:2240586,sunI:.05,zen:527638,hor:1317930,gnd:658448,hemiSky:1845314,hemiGnd:790036,hemiI:.35,exp:.9},{h:24,sun:1714760,sunI:0,zen:395794,hor:1055274,gnd:526862,hemiSky:1713472,hemiGnd:724242,hemiI:.3,exp:.85}],AS=new Te,RS=new Te,CS=new Te;function Fg(n){let e=(n%24+24)%24,t=0;for(;t<Gc.length-2&&Gc[t+1].h<=e;)t++;let i=Gc[t],s=Gc[t+1],r=Yi((e-i.h)/Math.max(1e-4,s.h-i.h),0,1),o=(a,l)=>CS.copy(AS.setHex(a)).lerp(RS.setHex(l),r).clone();return{sun:o(i.sun,s.sun),sunI:Ic(i.sunI,s.sunI,r),zen:o(i.zen,s.zen),hor:o(i.hor,s.hor),gnd:o(i.gnd,s.gnd),hemiSky:o(i.hemiSky,s.hemiSky),hemiGnd:o(i.hemiGnd,s.hemiGnd),hemiI:Ic(i.hemiI,s.hemiI,r),exp:Ic(i.exp,s.exp,r)}}function IS(n,e){let t=(n%24+24)%24,i=62*Math.sin(Math.PI*(t-6)/12)*Math.PI/180,s=(90+(t-6)/12*180)*Math.PI/180,r=Math.cos(i);return e.set(r*Math.sin(s),Math.sin(i),r*Math.cos(s)).normalize()}var PS=(()=>{let n=new Uint8Array(65536),e=20261206;for(let t=0;t<n.length;t++)e=e*1664525+1013904223>>>0,n[t]=e>>>16&255;return n})();function Ot(n,e,t){let i=((n|0)*73856093^(e|0)*19349663^(t|0)*83492791)&65535;return PS[i]/255}function LS(n,e,t,i){let s=Math.floor(n),r=Math.floor(e),o=n-s,a=e-r,l=o*o*(3-2*o),c=a*a*(3-2*a),u=Math.max(1,Math.round(t)),d=(m,p)=>Ot((m%u+u)%u,(p%u+u)%u,i),h=d(s,r),f=d(s+1,r),g=d(s,r+1),v=d(s+1,r+1);return(h*(1-l)+f*l)*(1-c)+(g*(1-l)+v*l)*c}function Gt(n,e,t,i,s){let r=0,o=.5,a=1;for(let l=0;l<i;l++)r+=LS(n*a,e*a,t*a,s+l*17)*o,o*=.5,a*=2;return r}function wi(n){let e=document.createElement("canvas");return e.width=e.height=n,e}function DS(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Gt(a*3,l*3,3,3,11),u=Math.sin((a*9+c*1.6)*Math.PI*2)*.5+.5,d=Ot(o,r,3)-.5,h=Gt(a*26,l*26,26,1,29),f=212+(c-.5)*30+(u-.5)*8+d*10,g=182+(c-.5)*28+(u-.5)*7+d*10,v=138+(c-.5)*22+(u-.5)*6+d*9;if(h>.87){let p=Math.min(1,(h-.87)*7);f-=46*p,g-=44*p,v-=40*p}let m=(r*n+o)*4;s[m]=f,s[m+1]=g,s[m+2]=v,s[m+3]=255}return t.putImageData(i,0,0),e}function NS(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data,r=4,o=n/r;for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=l/n,u=a/n,d=Math.floor(l/o),h=Math.floor(a/o),f=l%o/o,g=a%o/o,v=Ot(d,h,5),p=Math.min(f,1-f,g,1-g)<.014?1:0,b=(Ot(l,a,7)-.5)*12,R=Gt(c*2,u*2,2,3,13),w=Gt(c*4+.3,u*4,4,3,17),A=176+v*26+b,E=168+v*24+b,x=150+v*22+b;A-=R*30,E-=R*30,x-=R*26;let T=Math.max(0,w-.52)*2.6;A=A*(1-T)+214*T,E=E*(1-T)+194*T,x=x*(1-T)+160*T,p&&(A=150,E=145,x=132);let I=(a*n+l)*4;s[I]=A,s[I+1]=E,s[I+2]=x,s[I+3]=255}return t.putImageData(i,0,0),e}function US(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Gt(a*5,l*5,5,3,21),u=Math.exp(-Math.pow((a-.28)/.09,2))+Math.exp(-Math.pow((a-.72)/.09,2)),d=Ot(o,r,31)-.5,h=176+(c-.5)*40-u*26+d*12,f=146+(c-.5)*36-u*24+d*11,g=106+(c-.5)*30-u*20+d*10,v=(r*n+o)*4;s[v]=h,s[v+1]=f,s[v+2]=g,s[v+3]=255}return t.putImageData(i,0,0),e}function FS(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data,r=8,o=4,a=n/r,l=n/o;for(let c=0;c<n;c++)for(let u=0;u<n;u++){let d=Math.floor(c/a),h=d%2*l*.5,f=Math.floor((u+h)%n/l),g=(u+h)%l/l,v=c%a/a,m=g<.035||v<.09?1:0,p=Ot(f,d,3)*26-13,b=(Gt(u/n*10,c/n*10,10,2,41)-.5)*18,R=176+p+b,w=146+p*.9+b,A=108+p*.8+b*.9;m&&(R=138,w=126,A=106);let E=(c*n+u)*4;s[E]=R,s[E+1]=w,s[E+2]=A,s[E+3]=255}return t.putImageData(i,0,0),e}function OS(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Math.floor(a*4),u=a*4%1<.03?1:0,d=Math.sin((l*26+Gt(a*4,l*3,4,2,9)*6)*Math.PI)*.5+.5,h=Ot(c,0,5)*18-9,f=150+h+d*26,g=108+h+d*20,v=68+h+d*14;u&&(f*=.55,g*=.55,v*=.55);let m=(r*n+o)*4;s[m]=f,s[m+1]=g,s[m+2]=v,s[m+3]=255}return t.putImageData(i,0,0),e}function Ng(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Gt(a*5,l*5,5,4,51),u=Math.abs(Gt(a*3+.3,l*3,3,2,61)-.5)<.012?1:0,d=Ot(o,r,71)-.5,h=186+(c-.5)*44+d*10,f=172+(c-.5)*40+d*10,g=148+(c-.5)*34+d*9;u&&(h-=46,f-=44,g-=40);let v=(r*n+o)*4;s[v]=h,s[v+1]=f,s[v+2]=g,s[v+3]=255}return t.putImageData(i,0,0),e}function BS(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Gt(a*6,l*6,6,3,81),u=Ot(o,r,91)-.5,d=Gt(a*34,l*34,34,1,93)>.88?1:0,h=182+(c-.5)*26+u*10-d*34,f=(r*n+o)*4;s[f]=h+4,s[f+1]=h+2,s[f+2]=h-4,s[f+3]=255}return t.putImageData(i,0,0),e}function kS(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=(Ot(0,r,101)-.5)*26+Math.sin(l*90)*4,u=Gt(a*7,l*7,7,3,103)>.62?1:0,d=142+c+(Ot(o,r,107)-.5)*8,h=d,f=d+2,g=d+4;u&&(h=d+26,f=d-10,g=d-34);let v=(r*n+o)*4;s[v]=h,s[v+1]=f,s[v+2]=g,s[v+3]=255}return t.putImageData(i,0,0),e}function zS(n,e,t){let i=new Float32Array(n*n);for(let c=0;c<n;c++)for(let u=0;u<n;u++)i[c*n+u]=e(u/n,c/n,u,c);let s=wi(n),r=s.getContext("2d"),o=r.createImageData(n,n),a=o.data,l=(c,u)=>i[(u+n)%n*n+(c+n)%n];for(let c=0;c<n;c++)for(let u=0;u<n;u++){let d=(l(u+1,c)-l(u-1,c))*t,h=(l(u,c+1)-l(u,c-1))*t,f=Math.sqrt(d*d+h*h+1),g=(c*n+u)*4;a[g]=(-d/f*.5+.5)*255,a[g+1]=(h/f*.5+.5)*255,a[g+2]=(1/f*.5+.5)*255,a[g+3]=255}return r.putImageData(o,0,0),s}var Xh={sand:(n,e,t,i)=>{let s=Gt(n*3,e*3,3,4,11);return Math.sin((n*15+s*2.4)*Math.PI*2)*.22+(Ot(t,i,3)-.5)*.34+s*.55},paving:(n,e,t,i)=>{let r=n*4%1,o=e*4%1;return(Math.min(r,1-r,o,1-o)<.022?-1:.15)+(Ot(t,i,7)-.5)*.08},dirt_road:(n,e,t,i)=>-(Math.exp(-Math.pow((n-.28)/.09,2))+Math.exp(-Math.pow((n-.72)/.09,2)))*.9+Gt(n*5,e*5,5,3,21)*.5+(Ot(t,i,31)-.5)*.2,mud_brick:(n,e)=>{let r=Math.floor(e*8)%2*.5,o=(n*4+r)%1,a=e*8%1;return o<.035||a<.09?-.8:.2},stone:(n,e,t,i)=>Gt(n*5,e*5,5,4,51)*1.1+(Ot(t,i,71)-.5)*.3,concrete:(n,e,t,i)=>Gt(n*6,e*6,6,3,81)*.6+(Ot(t,i,91)-.5)*.15,wood:(n,e)=>{let t=n*4%1<.03?1:0,i=Math.sin((e*26+Gt(n*4,e*3,4,2,9)*6)*Math.PI)*.5+.5;return t?-1.2:i*.35},metal:(n,e,t,i)=>(Ot(0,i,101)-.5)*.35+(Ot(t,i,107)-.5)*.1,default:(n,e,t,i)=>Gt(n*6,e*6,6,3,111)*.8+(Ot(t,i,113)-.5)*.3},qh={sand:DS,paving:NS,dirt_road:US,mud_brick:FS,stone:Ng,concrete:BS,wood:OS,metal:kS,default:Ng},Wc={sand:{r:.97,m:0,ns:.5},paving:{r:.88,m:0,ns:1},dirt_road:{r:.95,m:0,ns:.9},mud_brick:{r:.9,m:0,ns:1.2},stone:{r:.86,m:0,ns:1},concrete:{r:.9,m:0,ns:.8},wood:{r:.82,m:0,ns:.9},metal:{r:.42,m:.65,ns:.7},default:{r:.93,m:0,ns:.9}},HS=`
varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`,GS=`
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
`,oo={uTop:{value:new Te(4882624)},uHor:{value:new Te(14994852)},uGnd:{value:new Te(3812382)},uSunCol:{value:new Te(16764814)},uSunDir:{value:new z(0,1,0)},uHaze:{value:.9}},O={ready:!1,scene:null,renderer:null,cam:null,sun:null,sky:null,hemi:null,fill:null,P:null,preset:Vc.mid,quality:"mid",hour:16.6,cycleMin:0,hour0:16.6,sunDir:new z(0,1,0),queue:[],processed:new WeakSet,meshes:0,texCount:0,floor:null,dunes:null,dust:null,dustGeo:null,fps:0,frames:0,acc:0,lastSync:0,frame:0,shadowExt:72,canvThisFrame:0,lastWorldLen:-1},Ta=new Map,Ea=new Map,Ug=[1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,320];function VS(n){let e=Math.max(1,n||1),t=Ug[0];for(let i of Ug)Math.abs(i-e)<Math.abs(t-e)&&(t=i);return t}function WS(n,e,t){let i=n+"|"+e+"|"+t;if(Ta.has(i))return Ta.get(i);let s;return t==="a"?s=(qh[n]||qh.default)(e):s=zS(e,Xh[n]||Xh.default,n==="sand"?2.2:2.6),Ta.set(i,s),s}function ao(n,e,t,i,s){let r=n+"|"+e+"|"+t+"|"+i;if(Ea.has(r))return Ea.get(r);let o=new Fs(WS(n,e,t));return t==="a"&&(o.colorSpace=Dt),o.wrapS=o.wrapT=Wn,o.repeat.set(i,i),o.anisotropy=s,o.needsUpdate=!0,Ea.set(r,o),O.texCount++,o}function Og(n,e){let t=n&&Wc[n]?n:"default",i=e&&e.material;if(i&&i.color&&i.color.isColor&&t==="wood"){let s=i.color.r,r=i.color.g,o=i.color.b;r>s*1.08&&r>o*1.15&&(t="foliage")}return t}function XS(n){let e=n.material;return!!(!e||Array.isArray(e)||e.isMeshStandardMaterial&&e.map&&!e.map.isCanvasTexture)}function qS(n){if(!n||!n.isMesh||O.processed.has(n)||(O.processed.add(n),n.castShadow=!0,n.receiveShadow=!0,XS(n)))return;let e=Og(n.userData&&n.userData.kind,n),t=n.material,i=t&&t.map&&t.map.repeat?t.map.repeat.x:1,s=VS(i),r=O.preset.tex,o=O.preset.aniso,a=Wc[e]||Wc.default,l=ao(e,r,"a",s,o),c;O.preset.pbr?c=new ni({color:16777215,map:l,roughness:a.r,metalness:a.m,normalMap:ao(e,r,"n",s,o),normalScale:new Ge(a.ns*O.preset.nScale,a.ns*O.preset.nScale)}):O.preset.nScale>0?c=new Cn({color:16777215,map:l,normalMap:ao(e,r,"n",s,o),normalScale:new Ge(a.ns*O.preset.nScale,a.ns*O.preset.nScale)}):c=new Cn({color:16777215,map:l}),t&&t.color&&t.color.isColor&&e==="foliage"&&(c.color=t.color.clone()),n.material=c,O.meshes++}function YS(){if(O.floor||!O.scene)return;let n=O.preset.tex,e=O.preset.aniso,t=new ni({color:16777215,map:ao("sand",n,"a",300,e),roughness:.97,metalness:0,normalMap:ao("sand",n,"n",300,e),normalScale:new Ge(.5,.5)}),i=new ft(new Os(2400,2400,1,1),t);i.rotation.x=-Math.PI/2,i.position.y=-.45,i.receiveShadow=!1,i.castShadow=!1,i.name="lighting_desert_floor",O.scene.add(i),O.floor=i}function KS(){if(O.dunes||!O.scene)return;let n=96,e=[230,300,390,470],t=[],i=[],s=l=>.5+(Math.sin(l*3.1)*.5+Math.sin(l*7.3+1.7)*.28+Math.sin(l*13.7+4.1)*.16)*.5;for(let l=0;l<e.length;l++)for(let c=0;c<n;c++){let u=c/n*Math.PI*2,d=l===0?0:l===1?6+s(u)*10:l===2?10+s(u+.7)*22:16+s(u+1.9)*30;t.push(Math.sin(u)*e[l],d,Math.cos(u)*e[l])}for(let l=0;l<e.length-1;l++)for(let c=0;c<n;c++){let u=l*n+c,d=l*n+(c+1)%n,h=(l+1)*n+c,f=(l+1)*n+(c+1)%n;i.push(u,h,d,d,h,f)}let r=new zt;r.setAttribute("position",new xt(t,3)),r.setIndex(i),r.computeVertexNormals();let o=new ni({color:14204304,roughness:1,metalness:0,map:ao("sand",O.preset.tex,"a",64,O.preset.aniso)}),a=new ft(r,o);a.name="lighting_dunes",a.receiveShadow=!1,a.castShadow=!1,O.scene.add(a),O.dunes=a}function ZS(){let n=O.preset.dust;if(O.dust&&(O.scene.remove(O.dust),O.dust.geometry.dispose(),O.dust.material.dispose(),O.dust=null),!n||!O.scene)return;let e=new Float32Array(n*3);for(let r=0;r<n;r++)e[r*3]=(Math.random()-.5)*70,e[r*3+1]=Math.random()*16,e[r*3+2]=(Math.random()-.5)*70;let t=new zt;t.setAttribute("position",new Wt(e,3));let i=new ds({color:16770752,size:.1,sizeAttenuation:!0,transparent:!0,opacity:.28,depthWrite:!1,fog:!0}),s=new Us(t,i);s.frustumCulled=!1,s.name="lighting_dust",O.scene.add(s),O.dust=s,O.dustGeo=t}function JS(n){let e=wi(n),t=e.getContext("2d"),i=t.createImageData(n,n),s=i.data;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=o/n,l=r/n,c=Gt(a*9,l*9,9,3,121),u=Math.abs(Math.sin((a*7+l*3+c)*Math.PI*3))<.12?1:0,d=(Ot(o,r,123)-.5)*16,h=74+c*46+d,f=116+c*58+d,g=52+c*30+d;u&&(h*=.72,f*=.8,g*=.7);let v=(r*n+o)*4;s[v]=h,s[v+1]=f,s[v+2]=g,s[v+3]=255}return t.putImageData(i,0,0),e}qh.foliage=JS;Xh.foliage=(n,e,t,i)=>Gt(n*9,e*9,9,3,121)*1+(Ot(t,i,123)-.5)*.4;Wc.foliage={r:.84,m:0,ns:.85};function $S(){for(let n of Ea.values())n.dispose();Ea.clear(),Ta.clear(),O.texCount=0}function Yh(n){Vc[n]||(n="mid"),O.quality=n,O.preset=Vc[n];let e=O.renderer,t=O.sun,i=O.scene;e&&(e.toneMapping=ea,e.toneMappingExposure=O.preset.exposure*(O.tod?O.tod.exp:1),e.shadowMap.enabled=!!O.preset.shadow,e.shadowMap.type=Nr),t&&(t.castShadow=!!O.preset.shadow,t.shadow.mapSize.x!==O.preset.shadowSize&&(t.shadow.mapSize.set(O.preset.shadowSize,O.preset.shadowSize),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)),t.shadow.camera.left=-O.shadowExt,t.shadow.camera.right=O.shadowExt,t.shadow.camera.top=O.shadowExt,t.shadow.camera.bottom=-O.shadowExt,t.shadow.camera.near=1,t.shadow.camera.far=400,t.shadow.bias=-35e-5,t.shadow.normalBias=n==="low"?.02:.035,t.shadow.camera.updateProjectionMatrix(),t.shadow.needsUpdate=!0),i&&i.fog&&(i.fog=new wr(i.fog.color?i.fog.color.clone():new Te(14994852),O.preset.fogD)),$S(),O.processed=new WeakSet,O.meshes=0,O.queue=[],O.floor&&(O.floor.material&&O.floor.material.dispose(),O.scene.remove(O.floor),O.floor.geometry.dispose(),O.floor=null),O.dunes&&(O.dunes.material&&O.dunes.material.dispose(),O.scene.remove(O.dunes),O.dunes.geometry.dispose(),O.dunes=null),YS(),KS(),ZS(),O.tod&&Xc(O.hour),qc()}function Xc(n){O.hour=n;let e=Fg(n);O.tod=e,IS(n,O.sunDir),oo.uTop.value.copy(e.zen),oo.uHor.value.copy(e.hor),oo.uGnd.value.copy(e.gnd),oo.uSunCol.value.copy(e.sun),oo.uSunDir.value.copy(O.sunDir),O.sun&&(O.sun.color.copy(e.sun),O.sun.intensity=e.sunI,O.sun.castShadow=!!O.preset.shadow&&e.sunI>.25),O.hemi&&(O.hemi.color.copy(e.hemiSky),O.hemi.groundColor.copy(e.hemiGnd),O.hemi.intensity=e.hemiI),O.fill&&(O.fill.intensity=.2+e.hemiI*.22),O.scene&&(!O.scene.fog||!O.scene.fog.isFogExp2?O.scene.fog=new wr(e.hor.clone(),O.preset.fogD):O.scene.fog.color.copy(e.hor),O.scene.fog.density=O.preset.fogD,O.scene.background&&O.scene.background.isColor?O.scene.background.copy(e.hor):O.scene.background=e.hor.clone()),O.renderer&&(O.renderer.toneMappingExposure=O.preset.exposure*e.exp)}function qc(){if(!O.ctx)return;let n=O.ctx.worldMeshes||[];for(let e of n)e&&!O.processed.has(e)&&O.queue.push(e);if(O.scene)for(let e of O.scene.children)e.isMesh&&e.userData&&e.userData.kind&&e.name!=="lighting_desert_floor"&&!O.processed.has(e)&&O.queue.push(e)}function jS(n){let e=0;for(;O.queue.length&&e<n;){let t=O.queue[0],i=Og(t&&t.userData&&t.userData.kind,t),s=!Ta.has(i+"|"+O.preset.tex+"|a");if(s&&O.canvThisFrame>=1)break;s&&O.canvThisFrame++,O.queue.shift(),qS(t),e++}}function QS(n){if(!n||!n.scene||!n.renderer){console.warn("[lighting] ctx \u0646\u0627\u0642\u0635 \u2014 \u0627\u0644\u0648\u062D\u062F\u0629 \u0648\u0627\u0642\u0641\u0629");return}O.ctx=n,O.scene=n.scene,O.renderer=n.renderer,O.cam=n.camera||null,O.sun=n.sun||null,O.sky=n.sky||null,O.P=n.P||null,O.tod=Fg(O.hour),O.scene.traverse(e=>{e.isHemisphereLight?O.hemi=e:e.isDirectionalLight&&e!==O.sun&&(O.fill=e)}),O.sky&&(O.sky.material=new Rn({uniforms:oo,vertexShader:HS,fragmentShader:GS,side:Yt,depthWrite:!1,fog:!1}),O.sky.material.needsUpdate=!0),Yh(O.quality),Xc(O.hour),qc(),O.ready=!0,typeof window<"u"&&(window.__LIGHT={setTimeOfDay:e=>(Xc(Yi(+e||0,0,24)),O.hour),setCycle:e=>(O.cycleMin=Math.max(0,+e||0),O.hour0=O.hour,O.cycleMin),setQuality:e=>(Yh(e),O.quality),stats:()=>({ready:O.ready,quality:O.quality,hour:+O.hour.toFixed(2),sunEl:+(Math.asin(Yi(O.sunDir.y,-1,1))*180/Math.PI).toFixed(1),fps:+O.fps.toFixed(1),meshes:O.meshes,textures:O.texCount,shadow:!!O.preset.shadow,shadowSize:O.preset.shadowSize,tex:O.preset.tex,fog:+O.preset.fogD.toFixed(4),dust:O.preset.dust,queued:O.queue.length}),get hour(){return O.hour},dbg:()=>{let e=O.renderer,t=O.sun,i=0,s=0;return O.scene&&O.scene.traverse(r=>{r.isMesh&&(r.castShadow&&i++,r.receiveShadow&&s++)}),{shadowEnabled:e?e.shadowMap.enabled:null,sunCast:t?t.castShadow:null,mapSize:t&&t.shadow.map?t.shadow.map.width:null,sunPos:t?t.position.toArray().map(r=>+r.toFixed(1)):null,target:t&&t.target?t.target.position.toArray().map(r=>+r.toFixed(1)):null,cast:i,recv:s,exposure:e?+e.toneMappingExposure.toFixed(2):null,tone:e?e.toneMapping:null,hemiI:O.hemi?+O.hemi.intensity.toFixed(2):null}}})}function ew(n,e){if(!O.ready)return;O.frame++,O.canvThisFrame=0,O.ctx&&O.ctx.worldMeshes&&O.ctx.worldMeshes.length!==O.lastWorldLen&&(O.lastWorldLen=O.ctx.worldMeshes.length,qc()),O.acc+=n,O.frames++,O.acc>=.5&&(O.fps=O.frames/O.acc,O.acc=0,O.frames=0),O.cycleMin>0&&(O.hour=(O.hour+n/(O.cycleMin*60)*24)%24,Xc(O.hour));let t=O.P;if(O.sun&&t){let i=O.sunDir,s=150,r=Math.max(i.y,.14),o=Math.sqrt(Math.max(0,1-r*r)),a=Math.abs(i.x)+Math.abs(i.z)>1e-4?i.x/Math.hypot(i.x,i.z):0,l=Math.abs(i.x)+Math.abs(i.z)>1e-4?i.z/Math.hypot(i.x,i.z):-1;O.sun.position.set(t.x+a*o*s,r*s,t.z+l*o*s),O.sun.target&&O.sun.target.position.set(t.x,0,t.z)}if(O.dust&&O.dustGeo&&t){O.dust.position.set(t.x,0,t.z);let i=O.dustGeo.attributes.position,s=i.array;for(let r=0;r<s.length;r+=3)s[r]+=n*.35,s[r+2]+=n*.12,s[r+1]+=Math.sin(e*4e-4+r)*n*.12,s[r]>35&&(s[r]-=70),s[r+2]>35&&(s[r+2]-=70),s[r+1]>16&&(s[r+1]=0);i.needsUpdate=!0}if(O.queue.length&&jS(O.quality==="high"?18:26),O.frame%45===0&&qc(),O.frame%20===0&&typeof document<"u"){let i=document.querySelector("#set .q.on"),s=i&&i.dataset?i.dataset.q:null;s&&Vc[s]&&s!==O.quality&&Yh(s)}}Mn("lighting",{init:QS,update:ew});var ae={x:0,z:0,y:1.7,yaw:0,pitch:0,ads:0,fire:0,firing:0,hp:100,dead:0,respawnAt:0},lo={};function kg(n){lo=n||{}}var zg=()=>lo.hud&&lo.hud(),tw=(n,e)=>lo.toast&&lo.toast(n,e);function Bg(n,e,t,i){if(Math.abs(t)>e-1||Math.abs(i)>e-1)return!0;for(let s of n){let r=t-s.x,o=i-s.z,a=Math.cos(s.r),l=Math.sin(s.r),c=r*a-o*l,u=r*l+o*a;if(Math.abs(c)<s.w/2+.35&&Math.abs(u)<s.d/2+.35)return!0}return!1}function Hg(n,e){e=e||{};let t=e.keys||{},i=e.boxes||[],s=e.BND||125;if(ae.dead)return 0;let r=ae.x,o=ae.z,a=4.5*(ae.ads?.6:1),l=(t.KeyW?1:0)-(t.KeyS?1:0),c=(t.KeyD?1:0)-(t.KeyA?1:0);if(l||c){let u=ae.x+(Math.sin(ae.yaw)*-l+Math.cos(ae.yaw)*c)*a*n,d=ae.z+(Math.cos(ae.yaw)*-l-Math.sin(ae.yaw)*c)*a*n;Bg(i,s,u,ae.z)||(ae.x=u),Bg(i,s,ae.x,d)||(ae.z=d)}return Math.hypot(ae.x-r,ae.z-o)}function Gg(n,e){return!ae.dead||n<=ae.respawnAt?!1:(ae.dead=0,ae.hp=100,e&&(ae.x=e[0],ae.z=e[1]),zg(),Rt(ri.MATCH_START,{respawn:!0}),!0)}function Yc(n){ae.dead||(ae.hp-=n,Rt(ri.PLAYER_HIT,{damage:n,hp:ae.hp}),ae.hp<=0&&(ae.hp=0,ae.dead=1,ae.respawnAt=performance.now()+3e3,tw(lo.deathMsg||"",3e3),Rt(ri.PLAYER_DEATH,{})),zg())}Mn("player",{init(){},update(){}});var he={id:null,def:null,mag:0,slots:[null,null],mags:[0,0],slot:0,reloading:0,reloadEnd:0,reloadDur:0,next:0,reserve:{},model:null,prim:null,token:0},Ti={};function Vg(n){Ti=n||{}}var Wg=()=>Ti.hud&&Ti.hud(),Kc=(n,e)=>Ti.toast&&Ti.toast(n,e),Zc=()=>Ti.sfx||{};function ji(n,e){n&&(he.reserve[n]=(he.reserve[n]||0)+e)}function Jc(n){let e=he.slots.indexOf(null);if(e<0){e=he.slot;let t=he.slots[e];t&&Ti.dropWeapon&&Ti.dropWeapon(t)}return he.slots[e]=n,he.mags[e]=(Ln[n]||{mag:30}).mag,$c(e,!0)}async function $c(n){if(!he.slots[n])return;n!==he.slot&&(he.mags[he.slot]=he.mag,he.reloading=0),he.slot=n;let e=he.slots[n];Ti.setModel&&await Ti.setModel(e),he.slots[he.slot]===e&&(he.mag=he.mags[n],Wg(),Zc().swap&&Zc().swap(e),Kc((Ln[e]||{ar:e}).ar),Rt(ri.WEAPON_SWITCH,{id:e,slot:n}))}function jc(){let n=1-he.slot;if(he.slots[n])return $c(n);Kc(Mi("slot_empty"))}function Aa(){if(!he.def||he.reloading)return;let n=he.def.ammo;if(n&&!(he.mag>=he.def.mag)){if((he.reserve[n]||0)<=0){Kc(Mi("hud_no_ammo"));return}Zc().reload&&Zc().reload(he.id,!1,he.def.soundReload||null),he.reloading=1,he.reloadDur=he.def.reload,he.reloadEnd=performance.now()+he.reloadDur*1e3,Kc(Mi("hud_reload")),Rt(ri.RELOAD_START,{id:he.id,dur:he.reloadDur})}}function nw(){let n=he.def.ammo,e=he.def.mag-he.mag,t=he.reserve[n]||0,i=Math.min(e,t);he.mag+=i,he.reserve[n]=t-i,he.reloading=0,Wg(),Rt(ri.RELOAD_END,{id:he.id,mag:he.mag})}function iw(n){he.reloading&&n>=he.reloadEnd&&nw()}Mn("weapons",{init(){},update(n,e){iw(e)}});var eu=n=>String(n).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),Qc=document.getElementById("c"),Ai=new wc({canvas:Qc,antialias:!1});Ai.setSize(innerWidth,innerHeight);Ai.shadowMap.enabled=!0;Ai.shadowMap.type=Nr;var yt=new Co;yt.background=new Te(12375790);yt.fog=new Ro(14083054,120,420);var sw=new Ir(500,24,16),rw=new Rn({side:Yt,depthWrite:!1,uniforms:{top:{value:new Te(6265558)},mid:{value:new Te(12375790)},bot:{value:new Te(15260864)}},vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying float h;void main(){float t=clamp(h,-1.0,1.0);vec3 c=t>0.0?mix(mid,top,pow(t,0.7)):mix(mid,bot,pow(-t,0.6));gl_FragColor=vec4(c,1.0);}"}),iu=new ft(sw,rw);iu.frustumCulled=!1;yt.add(iu);var bn=new Vt(70,innerWidth/innerHeight,.05,600);yt.add(bn);yt.add(new qo(13624319,11569754,1.05));var fn=new fs(16773846,2.2);fn.position.set(38,70,26);yt.add(fn);fn.castShadow=!0;fn.shadow.mapSize.set(1024,1024);fn.shadow.camera.left=-60;fn.shadow.camera.right=60;fn.shadow.camera.top=60;fn.shadow.camera.bottom=-60;fn.shadow.camera.near=1;fn.shadow.camera.far=260;fn.shadow.bias=-9e-4;yt.add(fn.target);var e_=new fs(10336472,.45);e_.position.set(-40,30,-30);yt.add(e_);function Ra(n,e,t,i=128){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,i,i);for(let o=0;o<i*i*.35;o++){let a=(Math.random()-.5)*e;r.fillStyle="rgba("+(a>0?255:0)+","+(a>0?255:0)+","+(a>0?255:0)+","+Math.abs(a)/255*t+")",r.fillRect(Math.random()*i,Math.random()*i,1+Math.random()*2,1+Math.random()*2)}return s}function ow(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#8d7154",e.fillRect(0,0,128,128);let t=16,i=32;for(let s=0;s<8;s++)for(let r=-1;r<5;r++){let o=s%2*i/2,a=Math.random()*18-9;e.fillStyle="rgb("+(181+a)+","+(147+a)+","+(106+a)+")",e.fillRect(r*i+o+1,s*t+1,i-2,t-2)}return n}function aw(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#7a5632",e.fillRect(0,0,128,128);for(let t=0;t<4;t++){let i=Math.random()*20-10;e.fillStyle="rgb("+(154+i)+","+(111+i)+","+(67+i)+")",e.fillRect(t*32+1,0,30,128),e.strokeStyle="rgba(60,40,20,.5)",e.lineWidth=1;for(let s=0;s<5;s++)e.beginPath(),e.moveTo(t*32+4+Math.random()*24,0),e.lineTo(t*32+4+Math.random()*24,128),e.stroke()}return n}function lw(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#8f9498",e.fillRect(0,0,128,128);for(let t=0;t<220;t++){let i=Math.random()*128;e.strokeStyle="rgba(255,255,255,"+Math.random()*.12+")",e.beginPath(),e.moveTo(0,i),e.lineTo(128,i),e.stroke(),e.strokeStyle="rgba(0,0,0,"+Math.random()*.1+")",e.beginPath(),e.moveTo(0,i+1),e.lineTo(128,i+1),e.stroke()}return n}function cw(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#a89a86",e.fillRect(0,0,128,128);for(let t=0;t<90;t++){let i=4+Math.random()*16,s=Math.random()*40-20;e.fillStyle="rgba("+(168+s)+","+(154+s)+","+(134+s)+",.55)",e.beginPath(),e.arc(Math.random()*128,Math.random()*128,i,0,6.3),e.fill()}return n}function uw(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#8f887c",e.fillRect(0,0,128,128);for(let t=0;t<2;t++)for(let i=0;i<2;i++){let s=Math.random()*14-7;e.fillStyle="rgb("+(185+s)+","+(176+s)+","+(160+s)+")",e.fillRect(t*64+2,i*64+2,60,60)}return n}var Kh={};function t_(n,e){let t=n+"|"+Math.round(e);if(Kh[t])return Kh[t];let i;n==="mud_brick"?i=ow():n==="paving"?i=uw():n==="stone"?i=Ra("#c2ad86",70,.5):n==="sand"?i=Ra("#d8bd86",50,.35):n==="concrete"?i=Ra("#c3c0b8",40,.3):n==="dirt_road"?i=Ra("#bda072",60,.4):n==="wood"?i=aw():n==="metal"?i=lw():n==="rock"?i=cw():i=Ra("#b8a27a",60,.4);let s=new Fs(i);return s.wrapS=s.wrapT=Wn,s.repeat.set(e,e),s.anisotropy=2,Kh[t]=s,s}var tf={sand:14204294,paving:12169376,stone:13218954,mud_brick:11899754,concrete:12565684,dirt_road:12626040,metal:9409688,wood:10121027,rock:11049606,default:12100218},Zh=n=>tf[n]||tf.default,ho=125,Qi=[],Ei=[],nf="sand";function Jh(n,e,t=!0,i){let[s,r,o]=n.size,a=i||"default",l=new ft(new ti(s,r,o),new Cn({color:e,map:t_(a,Math.max(2,Math.max(s,o)/1.4))}));l.position.set(n.position[0],n.position[1]+r/2,n.position[2]),l.rotation.y=(n.rotation_y||0)*Math.PI/180,l.castShadow=!0,l.receiveShadow=!0,l.userData.kind=a,Ei.push(l),yt.add(l),t&&Qi.push({x:n.position[0],z:n.position[2],w:s,d:o,r:(n.rotation_y||0)*Math.PI/180,h:r,k:a})}function dw(n){let e=new ft(new Ho(.2,.3,n.height_m,6),new Cn({color:8018490}));e.position.set(n.position[0],n.height_m/2,n.position[2]),e.userData.kind="wood",Ei.push(e),yt.add(e);let t=new ft(new Ir(n.canopy_m*.6,8,6),new Cn({color:5208634}));t.position.set(n.position[0],n.height_m,n.position[2]),t.scale.y=.45,t.userData.kind="wood",Ei.push(t),yt.add(t)}var er={},$h=0,vs=document.getElementById("load"),hw=document.getElementById("mh-t"),fw=document.getElementById("mh-m"),pw=document.getElementById("mh-s");[hw,fw,pw].forEach(n=>{n&&n.parentElement&&(n.parentElement.style.display="none")});var bt=new En,mw=new Cn({color:2830131}),Da=(n,e,t,i,s,r)=>{let o=new ft(new ti(n,e,t),mw);o.position.set(i,s,r),bt.add(o)};Da(.05,.09,.45,0,0,-.1);Da(.03,.03,.5,0,.02,-.55);Da(.03,.05,.04,0,.075,-.7);Da(.03,.04,.03,0,.075,.1);Da(.04,.14,.06,0,-.1,.05);var of=new En;for(;bt.children.length;)of.add(bt.children[0]);bt.add(of);he.prim=of;var tu=new z(0,.075,.1),af=new z(0,.075,-.7),Xg=new z,jh=new xn,Qs=new yn,n_=new z,qg=.32,i_=.46,gw=new z(.23,-.185,-.4),js=new yn(.45,.46,-.18);kg({hud:Ms,toast:Js,deathMsg:"\u0645\u062A\u0651"});Vg({setModel:r_,hud:Ms,toast:Js,sfx:Mt,dropWeapon:n=>{try{Pa("weapon",n,ae.x,ae.z,"common")}catch{}}});function s_(){Xg.copy(af).sub(tu).normalize(),jh.setFromUnitVectors(Xg,new z(0,0,-1)),Qs.setFromQuaternion(jh),n_.set(0,0,-.28).sub(tu.clone().multiplyScalar(i_).applyQuaternion(jh)),js=new yn(Qs.x+.03,Qs.y+.12,Qs.z-.03)}s_();bn.add(bt);var _w={wpn_grip_rubber:1842204,wpn_gunmetal:3816768,wpn_polymer_black:2237478,wpn_steel_blued:2898506,wpn_steel_polished:10133670,wpn_wood_light_worn:11108943,wpn_wood_walnut_dark:5913122},Ia=null,xw=new Xr;async function r_(n){Ia||(Ia=await(await fetch("assets/wpn/manifest.json")).json());let e=Ia[n],t=Ln[n]||{ar:n,ammo:"5.56",dmg:30,rpm:600,mag:30,reload:2},i=++he.token;if(!e)return he.id=n,he.def=t,Ms(),"nomanifest";let s=await new Promise(r=>xw.load("assets/wpn/"+e.file,o=>r(o.scene),void 0,()=>r(null)));if(i!==he.token)return"stale";if(!s)return he.id=n,he.def=t,Ms(),"noglb";for(;bt.children.length;)bt.remove(bt.children[0]);return s.traverse(r=>{if(r.isMesh){let o=r.material&&r.material.name||"";r.material=new Go({color:_w[o]||3816768,specular:10134443,shininess:38}),r.frustumCulled=!1}}),bt.add(s),he.model=s,e.rear_sight_point&&(tu=new z().fromArray(e.rear_sight_point)),e.front_sight_point&&(af=new z().fromArray(e.front_sight_point)),s_(),he.id=n,he.def=t,Ms(),"ok "+n}function Ms(){Qm(ae,he)}var bs=[0,0],nu=0,yw=0,Yg=null;function o_(){try{return(Eh()||{}).phase}catch{return null}}function a_(){return o_()==="live"}function vw(n){performance.now()<nu||a_()&&Yc(n)}var Mw={mode_classic:"classic",mode_arena:"arena",mode_control:"control",mode_team_deathmatch:"tdm",mode_training:"training"};xs("menu_start",n=>{(async()=>{try{let e=n&&n.map||"map_arena_yard",t=await lf(e),i=Mw[n&&n.mode||"mode_classic"]||"classic";t&&(hg(t),ug({mode:i,minutes:15,teams:n&&n.team?2:1}),yw=0,nu=performance.now()+3e3)}catch(e){console.warn("menu_start",e)}})()});async function lf(n){for(let s of Ei)yt.remove(s),s.geometry&&s.geometry.dispose();Ei.length=0,Qi.length=0;for(let s of Sn)yt.remove(s.m);Sn.length=0;for(let s of sn)yt.remove(s.m);sn.length=0;let e=await(await fetch("assets/maps/"+n+".json")).json();ho=e.bounds.max[0];for(let s of e.ground){let r=tf[s.material]?s.material:"default";s.id==="ground_main"&&(nf=s.material||"sand");let o=new ft(new ti(s.size[0],s.size[1],s.size[2]),new Cn({color:Zh(s.material),map:t_(r,Math.max(3,s.size[0]/3))}));o.receiveShadow=!0,o.userData.kind=s.material||"sand",Ei.push(o),o.position.set(s.position[0],s.position[1]-s.size[1]/2-(s.id==="ground_main"?.02:-.01),s.position[2]),yt.add(o)}for(let s of e.buildings)Jh(s,Zh(s.material),!0,s.material||"default");for(let s of e.walls)Jh(s,Zh(s.material),!0,s.material||"stone");for(let s of e.cover)Jh(s,9075290,!0,"default");for(let s of e.trees)dw(s);let t=e.spawns.team_a[0];bs=[t.position[0],t.position[2]],ae.x=bs[0],ae.z=bs[1],ae.yaw=(t.rotation_y||0)*Math.PI/180-Math.PI/2,l_(),Cw(e),Rw(n,e);let i=await bw(e);return h_(su),{b:e.buildings.length,w:e.walls.length,c:e.cover.length,t:e.trees.length,loot:Sn.length,name:e.meta.name_ar,props:i}}var Kg=["desert_batch1_plants_rocks/tree_palm.glb","desert_batch1_plants_rocks/tree_palmTall.glb","desert_batch1_plants_rocks/cactus_tall.glb","desert_batch1_plants_rocks/cactus_short.glb","desert_batch1_plants_rocks/plant_bushLarge.glb","desert_batch1_plants_rocks/rock_largeA.glb","desert_batch1_plants_rocks/rock_largeC.glb","desert_batch1_plants_rocks/rock_smallA.glb","desert_batch2_props/barrel.glb","desert_batch2_props/crate.glb","desert_batch2_props/urn-round.glb","desert_batch2_props/lightpost-single.glb","desert_batch3_ruins/stone-wall-damaged.glb","desert_batch3_ruins/column-large.glb","desert_sandbags/sandbag_wall_2m.glb","desert_C2_props/ammo_crate.glb"];async function bw(n){let e=new Xr,t={},i=l=>t[l]||(t[l]=new Promise(c=>e.load("assets/env/"+l,u=>c(u.scene),void 0,()=>c(null)))),s=1337,r=()=>(s=s*1103515245+12345&2147483647,s/2147483647),o=(n.bounds.max[0]||120)*.9,a=0;for(let l=0;l<260&&a<150;l++){let c=await i(Kg[Math.floor(r()*Kg.length)]);if(!c)continue;let u=(r()*2-1)*o,d=(r()*2-1)*o;if(Qi.some(g=>{let v=u-g.x,m=d-g.z,p=Math.cos(g.r),b=Math.sin(g.r),R=v*p-m*b,w=v*b+m*p;return Math.abs(R)<g.w/2+1.3&&Math.abs(w)<g.d/2+1.3})||Math.hypot(u-bs[0],d-bs[1])<4)continue;let f=c.clone(!0);f.position.set(u,0,d),f.rotation.y=r()*Math.PI*2,f.scale.setScalar(.9+r()*.35),f.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0,g.userData.kind="wood",Ei.push(g))}),yt.add(f),a++}return a}var Sw=[{ar:"\u0633\u0647\u0644",react:850,err:.085,dmg:8,rpm:260,spd:2.1,hp:100,range:45,burst:3,rest:950,turn:2.2},{ar:"\u0639\u0627\u062F\u064A",react:600,err:.06,dmg:11,rpm:360,spd:2.7,hp:100,range:60,burst:4,rest:750,turn:3},{ar:"\u0635\u0639\u0628",react:420,err:.042,dmg:14,rpm:470,spd:3.2,hp:110,range:75,burst:5,rest:600,turn:3.8},{ar:"\u0645\u062D\u062A\u0631\u0641",react:300,err:.026,dmg:17,rpm:560,spd:3.6,hp:120,range:90,burst:6,rest:480,turn:4.6},{ar:"\u0623\u0633\u0637\u0648\u0631\u064A",react:190,err:.014,dmg:21,rpm:650,spd:4,hp:140,range:110,burst:8,rest:360,turn:5.4}],Zg=["\u0641\u0647\u062F","\u0635\u0642\u0631","\u0646\u0645\u0631","\u0630\u0626\u0628","\u0623\u0633\u062F","\u0633\u064A\u0641","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631","\u0631\u0645\u0632\u064A","\u062C\u0628\u0644","\u062D\u0631","\u0634\u0627\u0647\u064A\u0646","\u0628\u0627\u0632","\u0636\u0631\u063A\u0627\u0645"],sn=[],sf=1;function ww(n,e,t,i){for(let s of Qi){if(s.h<1.6)continue;let r=Math.cos(s.r),o=Math.sin(s.r),a=(w,A)=>{let E=w-s.x,x=A-s.z;return[E*r-x*o,E*o+x*r]},[l,c]=a(n,e),[u,d]=a(t,i),h=u-l,f=d-c,g=s.w/2,v=s.d/2,m=0,p=1,b=!0,R=(w,A)=>{if(Math.abs(w)<1e-9)return A>=0;let E=A/w;if(w<0){if(E>p)return!1;E>m&&(m=E)}else{if(E<m)return!1;E<p&&(p=E)}return!0};if(b=R(-h,l+g)&&R(h,g-l)&&R(-f,c+v)&&R(f,v-c),b)return!1}return!0}function Jg(n,e){let t=Sw[sf],i=e?10893866:3107386,s=new ft(new zo(.3,1.1,4,8),new Cn({color:i}));return s.castShadow=!0,yt.add(s),{m:s,team:e,hp:t.hp,max:t.hp,name:Zg[(n+sf*3)%Zg.length],d:t,nextThink:0,nextShot:0,burst:0,restUntil:0,lastSeen:0,seenX:0,seenZ:0,strafe:Math.random()<.5?1:-1,strafeUntil:0}}function Tw(n,e,t=.7){for(let r of sn)yt.remove(r.m);sn.length=0,sf=Math.max(0,Math.min(4,e|0));let i=Math.max(1,Math.round(n*t)),s=n-i;for(let r=0;r<i;r++)sn.push(Jg(r,1));for(let r=0;r<s;r++)sn.push(Jg(r+i,0));return l_(),sn.length}function l_(){let n=sn.filter(r=>r.team===1),e=sn.filter(r=>r.team===0),t=[],i=(r,o,a,l)=>Math.hypot(r-ae.x,o-ae.z)>=a&&t.every(c=>Math.hypot(r-c[0],o-c[1])>=l),s=(r,o,a,l)=>{let c=0,u=0,d=!1;for(let h=0;h<90&&!d;h++){let f=o*2.399+h*.7,g=a+4+(h*3.7+o*5)%24;c=ae.x+Math.sin(f)*g,u=ae.z-Math.cos(f)*g,Math.abs(c)<ho-6&&Math.abs(u)<ho-6&&i(c,u,a,l)&&(d=!0)}r.m.position.set(c,1,u),r.m.visible=!0,r.hp=r.max,r.grace=performance.now()+3e3,t.push([c,u])};n.forEach((r,o)=>s(r,o,25,6)),e.forEach((r,o)=>s(r,o,25,6))}function $g(n,e,t){let i=e-n.m.position.x,s=t-n.m.position.z;return Math.hypot(i,s)>n.d.range?!1:ww(n.m.position.x,n.m.position.z,e,t)}function Qh(n,e,t,i){let s=Math.hypot(e,t)||1,r=n.d.spd*i,o=n.m.position.x+e/s*r,a=n.m.position.z+t/s*r,l=(c,u)=>Math.abs(c)>ho-1||Math.abs(u)>ho-1||Qi.some(d=>{let h=c-d.x,f=u-d.z,g=Math.cos(d.r),v=Math.sin(d.r),m=h*g-f*v,p=h*v+f*g;return Math.abs(m)<d.w/2+.4&&Math.abs(p)<d.d/2+.4});l(o,n.m.position.z)||(n.m.position.x=o),l(n.m.position.x,a)||(n.m.position.z=a)}function Ew(n){let e=performance.now();for(let t of sn){if(!t.m.visible)continue;let i=t.m.position,s=null,r=null,o=1e9,a=null;if(t.team===1&&!ae.dead&&$g(t,ae.x,ae.z)){let u=Math.hypot(ae.x-i.x,ae.z-i.z);u<o&&(o=u,s=ae.x,r=ae.z,a="P")}for(let u of sn){if(!u.m.visible||u.team===t.team||!$g(t,u.m.position.x,u.m.position.z))continue;let d=Math.hypot(u.m.position.x-i.x,u.m.position.z-i.z);d<o&&(o=d,s=u.m.position.x,r=u.m.position.z,a=u)}s!==null&&(t.lastSeen=e,t.seenX=s,t.seenZ=r);let l=s!==null?s:t.seenX,c=s!==null?r:t.seenZ;if(s!==null||t.lastSeen){let u=Math.atan2(l-i.x,c-i.z);t.m.rotation.y=u}if(s!==null?o>9?Qh(t,s-i.x,r-i.z,n):(e>t.strafeUntil&&(t.strafe*=-1,t.strafeUntil=e+700+Math.random()*900),Qh(t,Math.cos(t.m.rotation.y)*t.strafe,-Math.sin(t.m.rotation.y)*t.strafe,n)):t.lastSeen&&e-t.lastSeen<6e3&&Qh(t,t.seenX-i.x,t.seenZ-i.z,n),s!==null&&e>t.nextShot&&e>t.restUntil&&a_()){let u=t.d;t.burst<=0&&(t.burst=u.burst,t.restUntil=e+u.rest),t.burst--,t.nextShot=e+6e4/u.rpm;let d=u.err*(1+o/60);Math.random()>d&&(a==="P"?vw(u.dmg):a&&a.hp!==void 0&&(a.hp-=u.dmg,a.hp<=0&&(a.m.visible=!1)))}}}var Ca=new $o,Sn=[],Aw=new ti(.34,.34,.34);function c_(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Pa(n,e,t,i,s){let r=n==="ammo"?(gs[e]||{color:13214247}).color:s==="epic"?10181072:s==="rare"?4034272:10132122,o=new ft(Aw,new Cn({color:r}));return o.position.set(t,.34,i),yt.add(o),Sn.push({m:o,kind:n,id:e,tier:s,spin:Math.random()*6.28}),Sn[Sn.length-1]}function La(n){yt.remove(n.m);let e=Sn.indexOf(n);e>=0&&Sn.splice(e,1)}function Rw(n,e){let t=Km(n);if(!t||!Ks.epic.length)return 0;let i=(e.bounds&&e.bounds.max&&e.bounds.max[0]||120)*.85,s=jm(c_(n)||7),r=0;for(let o=0;o<t*12&&r<t;o++){let a=(s()*2-1)*i,l=(s()*2-1)*i;if(Qi.some(d=>{let h=a-d.x,f=l-d.z,g=Math.cos(d.r),v=Math.sin(d.r),m=h*g-f*v,p=h*v+f*g;return Math.abs(m)<d.w/2+1&&Math.abs(p)<d.d/2+1})||Math.hypot(a-bs[0],l-bs[1])<8)continue;let u=Ks.epic[Math.floor(s()*Ks.epic.length)];Pa("weapon",u,a,l,"epic"),r++}return r}function Cw(n){for(let e of Sn.slice())La(e);for(let e of n.loot_points||[]){let t=e.tier||"common",i=c_(e.id),s=Ks[t]&&Ks[t].length?Ks[t]:ph[t]||ph.common;if(i%10<7)Pa("weapon",s[i%s.length],e.position[0],e.position[2],t);else{let r=s[(i>>3)%s.length];Pa("ammo",qm(r)||"5.56",e.position[0],e.position[2],t)}}}var cf={common:30,rare:45,epic:60},co=document.getElementById("lootbox"),rf="";function Iw(n){if(n.kind==="ammo"){let e=cf[n.tier]||30;ji(n.id,e),Js("+"+eu(e)+" "+gs[n.id].ar),La(n),Ms()}else Jc(n.id),La(n);rf="",u_()}function u_(){if(!co)return;let n=Sn.map(t=>({it:t,d:Math.hypot(t.m.position.x-ae.x,t.m.position.z-ae.z)})).filter(t=>t.d<4.5).sort((t,i)=>t.d-i.d).slice(0,4),e=n.map(t=>t.it.m.uuid).join("|");if(e!==rf){if(rf=e,!n.length){co.style.display="none",co.innerHTML="";return}co.style.display="block",co.innerHTML="";for(let{it:t,d:i}of n){let s=Ln[t.id]||{ar:t.id,ammo:null},r=t.kind==="weapon"?s.ar+(s.ammo?" \xB7 "+(gs[s.ammo]||{ar:""}).ar:""):"+"+eu(cf[t.tier]||30)+" "+(gs[t.id]||{ar:""}).ar,o=document.createElement("div");o.className="lrow";let a=document.createElement("span");a.textContent=r;let l=document.createElement("b");l.textContent=eu(Math.round(i*10)/10)+" \u0645",o.appendChild(a),o.appendChild(l);let c=u=>{u.preventDefault(),u.stopPropagation(),Iw(t)};o.addEventListener("touchstart",c,{passive:!1}),o.addEventListener("mousedown",c),co.appendChild(o)}}}function Pw(){for(let n of Sn.slice()){let e=n.m.position.x-ae.x,t=n.m.position.z-ae.z;if(!(e*e+t*t>1.9*1.9))if(n.kind==="ammo"){let i=cf[n.tier]||30;ji(n.id,i),Js("+"+eu(i)+" "+gs[n.id].ar),La(n),Ms()}else{if(he.slots.indexOf(null)<0)continue;Jc(n.id),La(n)}}}function uf(){let n=performance.now();if(!he.def||he.reloading)return;if(he.mag<=0){Mt.dryFire(),Aa();return}if(n<he.next)return;let e=he.def;he.next=n+6e4/e.rpm,he.mag--,Mt.fire(he.id,!1,he.def.soundFire);let t=e.pellets||1,i=ae.ads?.0035:.018,s=bn.getWorldPosition(new z),r=bn.getWorldDirection(new z);if(ga()){let c=Qr.dir({x:r.x,y:r.y,z:r.z});r.set(c.x,c.y,c.z).normalize()}let o=sn.filter(c=>c.m.visible).map(c=>c.m),a=1e9;for(let c=0;c<t;c++){let u=r.clone();u.x+=(Math.random()-.5)*i*2,u.y+=(Math.random()-.5)*i*2,u.normalize();let d=null,h=Math.cos(3*Math.PI/180);for(let g of o){let m=g.position.clone().sub(s).normalize().dot(r);m>h&&(h=m,d=g)}if(d){let g=d.position.clone().sub(s).normalize();u.lerp(g,.15).normalize()}Ca.set(s,u);let f=Ca.intersectObjects(o)[0];if(f){a=Math.min(a,f.distance);let g=sn.find(m=>m.m===f.object);if(performance.now()<(g.grace||0))continue;let v=f.point.y>g.m.position.y+1.35;g.hp-=e.dmg*(v?e.hs||2:1),Mt.hit(v),g.hp<=0&&(g.m.visible=!1,Mt.kill(),Js("\u0625\u0635\u0627\u0628\u0629 \u0642\u0627\u062A\u0644\u0629"))}}Ca.set(s,r);let l=Ca.intersectObjects(Ei,!1)[0];l&&l.distance<a&&Mt.bullet(l.object.userData&&l.object.userData.kind||"concrete"),ae.pitch=Math.min(1.4,ae.pitch+(ae.ads?.006:.012)),ae.yaw+=(Math.random()-.5)*.003,Ms()}function Lw(n,e){for(let t of Qi){let i=n-t.x,s=e-t.z,r=Math.cos(t.r),o=Math.sin(t.r),a=i*r-s*o,l=i*o+s*r;if(Math.abs(a)<t.w/2&&Math.abs(l)<t.d/2)return t.k||nf}return nf}var ef=0,jg=0;function d_(n){let e=performance.now(),t=ae.x,i=ae.z;Hg(n,{keys:er,boxes:Qi,BND:ho});let s=(()=>{try{return Eh()||{}}catch{return{}}})();ae.dead&&s.mode==="classic"||Gg(e,bs)&&(nu=e+3e3),ae.dead||(ae.firing&&uf(),u_()),Ew(n);try{cg(n,e)}catch{}let r=o_();r!==Yg&&(r==="live"&&(nu=e+3e3),Yg=r),dg([{id:"player",team:0,x:ae.x,z:ae.z,alive:!ae.dead}].concat(sn.map((c,u)=>({id:"bot"+u,team:c.team,x:c.m.position.x,z:c.m.position.z,alive:!!c.m.visible}))));for(let c of Sn)c.spin+=n*1.6,c.m.rotation.y=c.spin,c.m.position.y=.34+Math.sin(c.spin)*.06;$h+=((ae.ads?1:0)-$h)*Math.min(1,n*11);let o=$h;if(bt.position.lerpVectors(gw,n_,o),bt.rotation.set(js.x+(Qs.x-js.x)*o,js.y+(Qs.y-js.y)*o,js.z+(Qs.z-js.z)*o),bt.scale.setScalar(qg+(i_-qg)*o),he.reloading){let c=1-Math.max(0,(he.reloadEnd-e)/(he.reloadDur*1e3||1));bt.position.y-=.09*Math.sin(c*Math.PI),bt.rotation.z+=.35*Math.sin(c*Math.PI)}let a=ga();bt&&(bt.visible=!a),a||(bn.fov=70-o*10,bn.updateProjectionMatrix()),bn.position.set(ae.x,ae.y,ae.z),bn.rotation.set(ae.pitch,ae.yaw,0,"YXZ"),iu.position.set(ae.x,0,ae.z),fn.position.set(ae.x+38,70,ae.z+26),fn.target.position.set(ae.x,0,ae.z);let l=Math.hypot(ae.x-t,ae.z-i);if(l>0&&!ae.dead){ef+=l;let c=!!(er.ShiftLeft||er.ShiftRight);ef>(c?2.1:1.7)&&(ef=0,Mt.step(Lw(ae.x,ae.z),c))}(ae.ads?1:0)!==jg&&(jg=ae.ads?1:0,Mt.ads(he.id,!!ae.ads),ae.ads&&he.def&&(he.def.tier>=2||["sniper","kar98k","m24","awm","sks","mini14","mk14"].includes(he.id))?$r("4x"):jr())}function df(){hh(),zm(),Vm(Wm)}addEventListener("pointerdown",df,{once:!0});addEventListener("touchstart",df,{once:!0,passive:!0});addEventListener("keydown",df,{once:!0});addEventListener("touchstart",n=>{n.target&&n.target.closest&&n.target.closest(".btn,.row,#gear")&&Mt.ui("click")},{capture:!0,passive:!0});addEventListener("mousedown",n=>{n.target&&n.target.closest&&n.target.closest(".btn,.row,#gear")&&Mt.ui("click")},{capture:!0});addEventListener("keydown",n=>{er[n.code]=1,n.code==="KeyR"&&Aa(),(n.code==="KeyQ"||n.code==="Digit1"||n.code==="Digit2")&&jc()});addEventListener("keyup",n=>er[n.code]=0);Qc.addEventListener("click",()=>Qc.requestPointerLock&&Qc.requestPointerLock());addEventListener("mousemove",n=>{if(document.pointerLockElement){let e=ae.ads?.0016:.0022;ae.yaw-=n.movementX*e,ae.pitch=Math.max(-1.4,Math.min(1.4,ae.pitch-n.movementY*e))}});addEventListener("mousedown",n=>{n.button==0&&(ae.firing=1),n.button==2&&(ae.ads=1)});addEventListener("mouseup",n=>{n.button==0&&(ae.firing=0),n.button==2&&(ae.ads=0)});addEventListener("contextmenu",n=>n.preventDefault());var su=(()=>{try{return localStorage.getItem("maydan_gfx")||"mid"}catch{return"mid"}})(),Dw={high:1.5,mid:1,low:.75};function h_(n){su=n;try{localStorage.setItem("maydan_gfx",n)}catch{}Ai.shadowMap.enabled=n!=="low",fn.castShadow=n!=="low",yt.fog.near=n==="low"?70:120,yt.fog.far=n==="low"?260:420;for(let t of Ei)t.castShadow=n!=="low",t.receiveShadow=n!=="low";Ai.shadowMap.needsUpdate=!0;let e=document.querySelectorAll("#set .q");for(let t of e)t.classList.toggle("on",t.dataset.q===n);ru()}window.__GFX=()=>su;window.__SC=vh;window.__DMG=Yc;(function(){let n=document.getElementById("set"),e=document.getElementById("setbtn"),t=document.getElementById("setclose");if(!(!n||!e)){e.addEventListener("click",()=>{n.style.display="flex",Mt.ui("menu_open")}),t&&t.addEventListener("click",()=>{n.style.display="none",Mt.ui("menu_close")});for(let i of n.querySelectorAll(".q"))i.addEventListener("click",()=>{h_(i.dataset.q),Mt.ui("tab")})}})();function ru(){let n=Dw[su]||1,e=Math.min(devicePixelRatio||1,n);Ai.setPixelRatio(e),Ai.setSize(innerWidth,innerHeight),bn.aspect=innerWidth/innerHeight,bn.updateProjectionMatrix()}addEventListener("resize",ru);addEventListener("orientationchange",()=>setTimeout(ru,250));ru();km(ae,er,uf,Aa,jc);var Qg=performance.now();Mn("scopes",{init(n){Uc({camera:n.camera,weapon:n.W,opticBase:"assets/"})},update(n){Fc(n)}});Object.assign(mh,{scene:yt,camera:bn,renderer:Ai,sun:fn,sky:iu,P:ae,W:he,keys:er,boxes:Qi,worldMeshes:Ei,bots:sn,loot:Sn,ray:Ca,audio:null,strings:null});Jm(mh);lg({register:(n,e)=>Mn(n,e),t:Mi,player:{damage:n=>Yc(n)},hud:{setTimer(){},setScore(){},toast:n=>Js(n)},entities:()=>[{id:"player",team:0,x:ae.x,z:ae.z,alive:!ae.dead}].concat(sn.map((n,e)=>({id:"bot"+e,team:n.team,x:n.m.position.x,z:n.m.position.z,alive:!!n.m.visible})))});function f_(n){let e=Math.min(.05,(n-Qg)/1e3);Qg=n,d_(e),$m(e,n),Ai.render(yt,bn),requestAnimationFrame(f_)}var uo={map:null,wpn:null,err:null};(async()=>{try{ji("5.56",90),ji("7.62",60),ji("9mm",60),ji("45",30),ji("12g",12),uo.map=await lf("map_arena_yard"),he.slots[0]="m416",he.mags[0]=Ln.m416.mag,await $c(0,!0),uo.wpn=he.id,document.title="ready",vs&&(vs.style.display="none")}catch(n){uo.err=String(n&&n.message||n),document.title="err:"+uo.err,vs&&(vs.style.display="flex",vs.textContent=`\u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644:
`+uo.err)}})();window.onerror=n=>{vs&&vs.style.display!=="none"&&(vs.textContent="\u062E\u0637\u0623: "+n)};window.__T={loadMap:lf,setWeapon:r_,P:ae,W:he,loot:Sn,dbg:()=>{bt.updateMatrixWorld(!0);let n=t=>{let i=new z().fromArray(t).applyMatrix4(bt.matrixWorld).project(bn);return[+i.x.toFixed(3),+i.y.toFixed(3)]},e=Ia&&Ia[he.id];return{id:he.id,pos:bt.position.toArray().map(t=>+t.toFixed(2)),rot:[+bt.rotation.x.toFixed(2),+bt.rotation.y.toFixed(2),+bt.rotation.z.toFixed(2)],scale:+bt.scale.x.toFixed(2),rear:n(e.rear_sight_point),front:n(e.front_sight_point),muzzle:n(e.muzzle_point),stock:[0,0,e.bbox.max[2]]}},step:(n,e)=>{for(let t=0;t<n;t++)d_(e);Ai.render(yt,bn)},proj:()=>{let n=e=>{let t=e.clone().applyMatrix4(bt.matrixWorld).project(bn);return[t.x,t.y]};return bt.updateMatrixWorld(!0),{rear:n(tu),front:n(af)}},shoot:uf,reload:Aa,switchSlot:jc,takeWeapon:Jc,giveAmmo:ji,pickup:Pw,addLoot:Pa,bots:sn,setBots:(n,e)=>Tw(n,e),botsState:()=>sn.map(n=>({n:n.name,team:n.team,hp:n.hp,vis:n.m.visible,pos:[+n.m.position.x.toFixed(1),+n.m.position.z.toFixed(1)]})),state:()=>({id:he.id,mag:he.mag,mags:he.mags.slice(),reserve:he.reserve,slots:he.slots.slice(),slot:he.slot,loot:Sn.length,pos:[+ae.x.toFixed(2),+ae.z.toFixed(2)],reloading:!!he.reloading})};window.__T.loadGLB=(n,e,t)=>new Promise(i=>new Xr().load(n,s=>{s.scene.position.set(e,0,t),yt.add(s.scene),i(s.scene.children.length)}));window.__BOOT=()=>uo;requestAnimationFrame(f_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
