var Yh=0,$l=1,qh=2;var Pr=1,Jh=2,Ls=3,wi=0,tn=1,Ct=2,zi=0,Fs=1,jl=2,ec=3,tc=4,Zh=5;var Hi=100,Kh=101,$h=102,jh=103,eu=104,tu=200,nu=201,iu=202,su=203,nc=204,ic=205,ru=206,au=207,ou=208,lu=209,cu=210,hu=211,uu=212,fu=213,du=214,Da=0,Ba=1,La=2,As=3,Fa=4,Na=5,Ua=6,Oa=7,sc=0,pu=1,mu=2,Vn=0,rc=1,ac=2,oc=3,lc=4,cc=5,hc=6,uc=7;var fc=300,Gi=301,Ns=302,go=303,Ao=304,za=1e3,On=1001,Bi=1002,Ut=1003,gu=1004;var Rr=1005;var jt=1006,vo=1007;var ai=1008;var mn=1009,dc=1010,pc=1011,Us=1012,xo=1013,Cn=1014,Pn=1015,Rn=1016,_o=1017,yo=1018,ki=1020,mc=35902,gc=35899,Ac=1021,vc=1022,In=1023,ti=1026,oi=1027,xc=1028,Mo=1029,bi=1030,So=1031;var wo=1033,Ir=33776,Dr=33777,Br=33778,Lr=33779,bo=35840,Eo=35841,To=35842,Co=35843,Po=36196,Ro=37492,Io=37496,Do=37488,Bo=37489,Fr=37490,Lo=37491,Fo=37808,No=37809,Uo=37810,Oo=37811,zo=37812,Ho=37813,Go=37814,ko=37815,Vo=37816,Wo=37817,Qo=37818,Xo=37819,Yo=37820,qo=37821,Jo=36492,Zo=36494,Ko=36495,$o=36283,jo=36284,Nr=36285,el=36286;var ir=2300,Ha=2301,Pa=2302,kl=2303,Vl=2400,Wl=2401,Ql=2402;var Au=3200;var _c=0,vu=1,li="",bt="srgb",sr="srgb-linear",rr="linear",vt="srgb";var Ra=7680;var xu=519,_u=512,yu=513,Mu=514,yc=515,Su=516,wu=517,Mc=518,Sc=519,bu=35044;var wc="300 es",vn=2e3,ar=2001;function sd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=vs("canvas");return i.style.display="block",i}var fh={},xs=null;function bc(...i){let e="THREE."+i.shift();xs?xs("log",e,...i):console.log(e,...i)}function Tu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Tu(i);let e="THREE."+i.shift();if(xs)xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Tu(i);let e="THREE."+i.shift();if(xs)xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $s(...i){let e=i.join(" ");e in fh||(fh[e]=!0,Je(...i))}function Cu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pu={[Da]:Da,[La]:Ua,[Fa]:Fa,[As]:Na,[Ba]:Ba,[Ua]:La,[Oa]:Oa,[Na]:As},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=1234567,js=Math.PI/180,_s=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Ec(i,e){return(i%e+e)%e}function ad(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function od(i,e,t){return i!==e?(t-i)/(e-i):0}function er(i,e,t){return(1-t)*i+t*e}function ld(i,e,t,n){return er(i,e,1-Math.exp(-t*n))}function cd(i,e=1){return e-Math.abs(Ec(i,e*2)-e)}function hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dd(i,e){return i+Math.random()*(e-i)}function pd(i){return i*(.5-Math.random())}function md(i){i!==void 0&&(dh=i);let e=dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gd(i){return i*js}function Ad(i){return i*_s}function vd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _d(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(i,e){if(e.constructor===Float32Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Iu(i,e){if(e.constructor===Float32Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nn={DEG2RAD:js,RAD2DEG:_s,generateUUID:Vi,clamp:lt,euclideanModulo:Ec,mapLinear:ad,inverseLerp:od,lerp:er,damp:ld,pingpong:cd,smoothstep:hd,smootherstep:ud,randInt:fd,randFloat:dd,randFloatSpread:pd,seededRandom:md,degToRad:gd,radToDeg:Ad,isPowerOfTwo:vd,ceilPowerOfTwo:xd,floorPowerOfTwo:Tc,setQuaternionFromProperEuler:_d,normalize:Iu,denormalize:Ru},we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new N,ph=new Ht,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],b=s[4],y=s[7],P=s[2],E=s[5],v=s[8];return r[0]=a*x+o*M+l*P,r[3]=a*m+o*b+l*E,r[6]=a*g+o*y+l*v,r[1]=c*x+h*M+f*P,r[4]=c*m+h*b+f*E,r[7]=c*g+h*y+f*v,r[2]=u*x+d*M+p*P,r[5]=u*m+d*b+p*E,r[8]=u*g+d*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(e,t)),this}rotate(e){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new tt,mh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:e,whitePoint:n,transfer:rr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var ut=yd();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=vs("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Md=0,ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yl(s[a].image)):r.push(yl(s[a]))}else r=yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Sd=0,Ml=new N,Xt=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=jt,a=ai,o=In,l=mn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Vi(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case za:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Bi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case za:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Bi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=fc;Xt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,P=(g+1)/2,E=(h+u)/4,v=(f+x)/4,w=(p+m)/4;return b>y&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=v/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=w/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=v/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wd,e,bd)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),di.crossVectors(n,un),di.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),di.crossVectors(n,un)),di.normalize(),ia.crossVectors(un,di),s[0]=di.x,s[4]=ia.x,s[8]=un.x,s[1]=di.y,s[5]=ia.y,s[9]=un.y,s[2]=di.z,s[6]=ia.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],b=n[7],y=n[11],P=n[15],E=s[0],v=s[4],w=s[8],z=s[12],R=s[1],L=s[5],O=s[9],Y=s[13],D=s[2],q=s[6],se=s[10],Q=s[14],de=s[3],ee=s[7],le=s[11],oe=s[15];return r[0]=a*E+o*R+l*D+c*de,r[4]=a*v+o*L+l*q+c*ee,r[8]=a*w+o*O+l*se+c*le,r[12]=a*z+o*Y+l*Q+c*oe,r[1]=h*E+f*R+u*D+d*de,r[5]=h*v+f*L+u*q+d*ee,r[9]=h*w+f*O+u*se+d*le,r[13]=h*z+f*Y+u*Q+d*oe,r[2]=p*E+x*R+m*D+g*de,r[6]=p*v+x*L+m*q+g*ee,r[10]=p*w+x*O+m*se+g*le,r[14]=p*z+x*Y+m*Q+g*oe,r[3]=M*E+b*R+y*D+P*de,r[7]=M*v+b*L+y*q+P*ee,r[11]=M*w+b*O+y*se+P*le,r[15]=M*z+b*Y+y*Q+P*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],M=l*d-c*u,b=o*d-c*f,y=o*u-l*f,P=a*d-c*h,E=a*u-l*h,v=a*f-o*h;return t*(x*M-m*b+g*y)-n*(p*M-m*P+g*E)+s*(p*b-x*P+g*v)-r*(p*y-x*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],M=t*o-n*a,b=t*l-s*a,y=t*c-r*a,P=n*l-s*o,E=n*c-r*o,v=s*c-r*l,w=h*x-f*p,z=h*m-u*p,R=h*g-d*p,L=f*m-u*x,O=f*g-d*x,Y=u*g-d*m,D=M*Y-b*O+y*L+P*R-E*z+v*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/D;return e[0]=(o*Y-l*O+c*L)*q,e[1]=(s*O-n*Y-r*L)*q,e[2]=(x*v-m*E+g*P)*q,e[3]=(u*E-f*v-d*P)*q,e[4]=(l*R-a*Y-c*z)*q,e[5]=(t*Y-s*R+r*z)*q,e[6]=(m*y-p*v-g*b)*q,e[7]=(h*v-u*y+d*b)*q,e[8]=(a*O-o*R+c*w)*q,e[9]=(n*R-t*O-r*w)*q,e[10]=(p*E-x*y+g*M)*q,e[11]=(f*y-h*E-d*M)*q,e[12]=(o*z-a*L-l*w)*q,e[13]=(t*L-n*z+s*w)*q,e[14]=(x*b-p*P-m*M)*q,e[15]=(h*P-f*b+u*M)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,M=l*c,b=l*h,y=l*f,P=n.x,E=n.y,v=n.z;return s[0]=(1-(x+g))*P,s[1]=(d+y)*P,s[2]=(p-b)*P,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+g))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(p+b)*v,s[9]=(m-M)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,f=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===vn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ar)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===vn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ar)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new N,wn=new ft,wd=new N(0,0,0),bd=new N(1,1,1),di=new N,ia=new N,un=new N,Ah=new ft,vh=new Ht,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vh.setFromEuler(this),this.setFromQuaternion(vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ed=0,xh=new N,ss=new Ht,Jn=new ft,sa=new N,Xs=new N,Td=new N,Cd=new Ht,_h=new N(1,0,0),yh=new N(0,1,0),Mh=new N(0,0,1),Sh={type:"added"},Pd={type:"removed"},rs={type:"childadded",child:null},Sl={type:"childremoved",child:null},on=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Gn,n=new Ht,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new tt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return xh.copy(e).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Xs,sa,this.up):Jn.lookAt(sa,Xs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Jn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),rs.child=e,this.dispatchEvent(rs),rs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new N(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rd={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Ec(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wl(a,r,e+1/3),this.g=wl(a,r,e),this.b=wl(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ut.workingToColorSpace(Wt.copy(this),e),Math.round(lt(Wt.r*255,0,255))*65536+Math.round(lt(Wt.g*255,0,255))*256+Math.round(lt(Wt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=bt){ut.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(ra);let n=er(pi.h,ra.h,t),s=er(pi.s,ra.s,t),r=er(pi.l,ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new je;je.NAMES=Du;var cr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new N,Zn=new N,bl=new N,Kn=new N,as=new N,os=new N,wh=new N,El=new N,Tl=new N,Cl=new N,Pl=new pt,Rl=new pt,Il=new pt,vi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Zn.subVectors(n,t),bl.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(Zn),l=bn.dot(bl),c=Zn.dot(Zn),h=Zn.dot(bl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pl.setScalar(0),Rl.setScalar(0),Il.setScalar(0),Pl.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,n),Il.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Rl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Zn.subVectors(e,t),bn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),El.subVectors(e,n);let l=as.dot(El),c=os.dot(El);if(l<=0&&c<=0)return t.copy(n);Tl.subVectors(e,s);let h=as.dot(Tl),f=os.dot(Tl);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(as,a);Cl.subVectors(e,r);let d=as.dot(Cl),p=os.dot(Cl);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(os,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return wh.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(wh,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),oa.subVectors(this.max,Ys),ls.subVectors(e.a,Ys),cs.subVectors(e.b,Ys),hs.subVectors(e.c,Ys),mi.subVectors(cs,ls),gi.subVectors(hs,cs),Pi.subVectors(ls,hs);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Pi.z,Pi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Pi.z,0,-Pi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Pi.y,Pi.x,0];return!Dl(t,ls,cs,hs,oa)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,ls,cs,hs,oa))?!1:(la.crossVectors(mi,gi),t=[la.x,la.y,la.z],Dl(t,ls,cs,hs,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,aa=new xi,ls=new N,cs=new N,hs=new N,mi=new N,gi=new N,Pi=new N,Ys=new N,oa=new N,la=new N,Ri=new N;function Dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rt=new N,ca=new we,Id=0,St=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ru(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.array)}};var hr=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ur=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dd=new xi,qs=new N,Bl=new N,_i=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Bl)),this.expandByPoint(qs.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bd=0,An=new ft,Ll=new on,us=new N,fn=new xi,Js=new xi,Nt=new N,At=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sd(e)?ur:hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(fn.min,Js.min),fn.expandByPoint(Nt),Nt.addVectors(fn.max,Js.max),fn.expandByPoint(Nt)):(fn.expandByPoint(Js.min),fn.expandByPoint(Js.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),Nt.add(us)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new N,l[z]=new N;let h=new N,f=new N,u=new N,d=new we,p=new we,x=new we,m=new N,g=new N;function M(z,R,L){c[z]=c[R]=c[L]=1,h.fromBufferAttribute(n,z),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,z),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(O),o[z].add(m),o[R].add(m),o[L].add(m),l[z].add(g),l[R].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let z=0,R=b.length;z<R;++z){let L=b[z],O=L.start,Y=L.count;for(let D=O,q=O+Y;D<q;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new N,P=new N,E=new N,v=new N;function w(z){E.fromBufferAttribute(s,z),v.copy(E);let R=o[z];y.copy(R),y.sub(E.multiplyScalar(E.dot(R))).normalize(),P.crossVectors(v,R);let O=P.dot(l[z])<0?-1:1;a.setXYZW(z,y.x,y.y,y.z,O)}for(let z=0,R=n.count;z<R;++z)c[z]&&w(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new St(u,h,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fl=new N,Ld=new N,Fd=new tt,Tn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(Ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fd.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nd=0,ni=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Fs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var jn=new N,Nl=new N,ha=new N,ua=new N,ws=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nl.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),ua.copy(this.origin).sub(Nl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ha),o=ua.dot(this.direction),l=-ua.dot(ha),c=ua.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nl).addScaledVector(ha,u),d}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,b=n.z-a.z,y=Math.abs(l),P=Math.abs(c),E=Math.abs(h),v,w,z,R,L,O,Y,D,q,se,Q,de;if(y>=P&&y>=E?(z=l,O=f,q=p,de=g,l>=0?(v=c,w=h,R=u,L=d,Y=x,D=m,se=M,Q=b):(v=h,w=c,R=d,L=u,Y=m,D=x,se=b,Q=M)):P>=E?(z=c,O=u,q=x,de=M,c>=0?(v=h,w=l,R=d,L=f,Y=m,D=p,se=b,Q=g):(v=l,w=h,R=f,L=d,Y=p,D=m,se=g,Q=b)):(z=h,O=d,q=m,de=b,h>=0?(v=l,w=c,R=f,L=u,Y=p,D=x,se=g,Q=M):(v=c,w=l,R=u,L=f,Y=x,D=p,se=M,Q=g)),z===0)return null;let ee=v/z,le=w/z,oe=1/z,De=R-ee*O,Fe=L-le*O,te=Y-ee*q,xe=D-le*q,Ee=se-ee*de,Se=Q-le*de,Ae=Ee*xe-Se*te,Re=De*Se-Fe*Ee,nt=te*Fe-xe*De;if(s){if(Ae<0||Re<0||nt<0)return null}else if((Ae<0||Re<0||nt<0)&&(Ae>0||Re>0||nt>0))return null;let Oe=Ae+Re+nt;if(Oe===0)return null;let Xe=oe*(Ae*O+Re*q+nt*de);return(Oe>0?Xe<0:Xe>0)?null:this.at(Xe/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bh=new ft,Ii=new ws,fa=new _i,Eh=new N,da=new N,pa=new N,ma=new N,Ul=new N,ga=new N,Th=new N,Aa=new N,rt=class extends on{constructor(e=new At,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Ul.fromBufferAttribute(f,e),a?ga.addScaledVector(Ul,h):ga.addScaledVector(Ul.sub(t),h))}t.add(ga)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(fa.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(fa,Eh)===null||Ii.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,P=b;y<P;y+=3){let E=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);s=va(this,g,e,n,c,h,f,E,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=va(this,a,e,n,c,h,f,M,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,P=b;y<P;y+=3){let E=y,v=y+1,w=y+2;s=va(this,g,e,n,c,h,f,E,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=m,b=m+1,y=m+2;s=va(this,a,e,n,c,h,f,M,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ud(i,e,t,n,s,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===wi,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function va(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,da),i.getVertexPosition(l,pa),i.getVertexPosition(c,ma);let h=Ud(i,e,t,n,da,pa,ma,Th);if(h){let f=new N;vi.getBarycoord(Th,da,pa,ma,f),s&&(h.uv=vi.getInterpolatedAttribute(s,o,l,c,f,new we)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,l,c,f,new we)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};vi.getNormal(da,pa,ma,u.normal),h.face=u,h.barycoord=f}return h}var Wa=class extends Xt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ut,h=Ut,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=new _i,Od=new we(.5,.5),xa=new N,Li=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],b=r[13],y=r[14],P=r[15];if(s[0].setComponents(c-a,d-h,g-p,P-M).normalize(),s[1].setComponents(c+a,d+h,g+p,P+M).normalize(),s[2].setComponents(c+o,d+f,g+x,P+b).normalize(),s[3].setComponents(c-o,d-f,g-x,P-b).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,P-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,P-y).normalize(),t===vn)s[5].setComponents(c+l,d+u,g+m,P+y).normalize();else if(t===ar)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=Od.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new ft,Qa=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xa=class extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new N,qa=new N,Ph=new ft,Zs=new ws,_a=new _i,Ol=new N,Rh=new N,Ja=class extends on{constructor(e=new At,t=new Xa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(qa);e.setAttribute("lineDistance",new Ke(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Ph.copy(s).invert(),Zs.copy(e.ray).applyMatrix4(Ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),b=ya(this,e,Zs,l,g,M,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=ya(this,e,Zs,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=ya(this,e,Zs,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=ya(this,e,Zs,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ya(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),qa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ya,qa,Ol,Rh)>n)return;Ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ol);if(!(c<e.near||c>e.far))return{distance:c,point:Rh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ih=new N,Dh=new N,fr=class extends Ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ih.fromBufferAttribute(t,s),Dh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ih.distanceTo(Dh);e.setAttribute("lineDistance",new Ke(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ii=class extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bh=new ft,Xl=new ws,Ma=new _i,Sa=new N,kn=class extends on{constructor(e=new At,t=new ii){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;Bh.copy(s).invert(),Xl.copy(e.ray).applyMatrix4(Bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);Sa.fromBufferAttribute(f,m),Lh(Sa,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)Sa.fromBufferAttribute(f,p),Lh(Sa,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lh(i,e,t,n,s,r,a){let o=Xl.distanceSqToPoint(i);if(o<t){let l=new N;Xl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var dr=class extends Xt{constructor(e=[],t=Gi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xn=class extends Xt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Xt{constructor(e,t,n=Cn,s,r,a,o=Ut,l=Ut,c,h=ti,f=1){if(h!==ti&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pr=class extends si{constructor(e,t=Cn,n=Gi,s,r,a=Ut,o=Ut,l,c=ti){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mr=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function p(x,m,g,M,b,y,P,E,v,w,z){let R=y/v,L=P/w,O=y/2,Y=P/2,D=E/2,q=v+1,se=w+1,Q=0,de=0,ee=new N;for(let le=0;le<se;le++){let oe=le*L-Y;for(let De=0;De<q;De++){let Fe=De*R-O;ee[x]=Fe*M,ee[m]=oe*b,ee[g]=D,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[m]=0,ee[g]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(De/v),f.push(1-le/w),Q+=1}}for(let le=0;le<w;le++)for(let oe=0;oe<v;oe++){let De=u+oe+q*le,Fe=u+oe+q*(le+1),te=u+(oe+1)+q*(le+1),xe=u+(oe+1)+q*le;l.push(De,Fe,xe),l.push(Fe,te,xe),de+=6}o.addGroup(d,de,z),d+=de,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var It=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2));function M(){let y=new N,P=new N,E=0,v=(t-e)/n;for(let w=0;w<=r;w++){let z=[],R=w/r,L=R*(t-e)+e;for(let O=0;O<=s;O++){let Y=O/s,D=Y*l+o,q=Math.sin(D),se=Math.cos(D);P.x=L*q,P.y=-R*n+m,P.z=L*se,f.push(P.x,P.y,P.z),y.set(q,v,se).normalize(),u.push(y.x,y.y,y.z),d.push(Y,1-R),z.push(p++)}x.push(z)}for(let w=0;w<s;w++)for(let z=0;z<r;z++){let R=x[z][w],L=x[z+1][w],O=x[z+1][w+1],Y=x[z][w+1];(e>0||z!==0)&&(h.push(R,L,Y),E+=3),(t>0||z!==r-1)&&(h.push(L,O,Y),E+=3)}c.addGroup(g,E,0),g+=E}function b(y){let P=p,E=new we,v=new N,w=0,z=y===!0?e:t,R=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let L=p;for(let O=0;O<=s;O++){let D=O/s*l+o,q=Math.cos(D),se=Math.sin(D);v.x=z*se,v.y=m*R,v.z=z*q,f.push(v.x,v.y,v.z),u.push(0,R,0),E.x=q*.5+.5,E.y=se*.5*R+.5,d.push(E.x,E.y),p++}for(let O=0;O<s;O++){let Y=P+O,D=L+O;y===!0?h.push(D,D+1,Y):h.push(D+1,D,Y),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gr=class i extends It{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new we:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ft;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},bs=class extends dn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Za=class extends bs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Fh=new N,Nh=new N,zl=new Pc,Hl=new Pc,Gl=new Pc,Es=class extends dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nh.subVectors(s[0],s[1]).add(s[0]),c=Nh);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),zl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Hl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Gl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Hl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Gl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(zl.calc(l),Hl.calc(l),Gl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function zd(i,e){let t=1-i;return t*t*e}function Hd(i,e){return 2*(1-i)*i*e}function Gd(i,e){return i*i*e}function tr(i,e,t,n){return zd(i,e)+Hd(i,t)+Gd(i,n)}function kd(i,e){let t=1-i;return t*t*t*e}function Vd(i,e){let t=1-i;return 3*t*t*i*e}function Wd(i,e){return 3*(1-i)*i*i*e}function Qd(i,e){return i*i*i*e}function nr(i,e,t,n,s){return kd(i,e)+Vd(i,t)+Wd(i,n)+Qd(i,s)}var Ar=class extends dn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(e,s.x,r.x,a.x,o.x),nr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends dn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(e,s.x,r.x,a.x,o.x),nr(e,s.y,r.y,a.y,o.y),nr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vr=class extends dn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends dn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends dn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(e,s.x,r.x,a.x),tr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends dn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(e,s.x,r.x,a.x),tr(e,s.y,r.y,a.y),tr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fi=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Uh(o,l.x,c.x,h.x,f.x),Uh(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:Es,CubicBezierCurve:Ar,CubicBezierCurve3:Ka,EllipseCurve:bs,LineCurve:vr,LineCurve3:Ts,QuadraticBezierCurve:xr,QuadraticBezierCurve3:_r,SplineCurve:Fi}),ja=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $a[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ni=class extends ja{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vr(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xr(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ar(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fi(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new bs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yn=class extends Ni{constructor(e){super(e),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ni().fromJSON(s))}return this}};function Xd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Kd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return yr(r,a,t,o,l,c,0),a}function Bu(i,e,t,n,s){let r;if(s===lp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Oh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Oh(a/n|0,i[a],i[a+1],r);return r&&Cs(r,r.next)&&(Sr(r),r=r.next),r}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Cs(t,t.next)||Et(t.prev,t,t.next)===0)){if(Sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&np(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?qd(i,n,s,r):Yd(i)){e.push(l.i,i.i,c.i),Sr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jd(Ui(i),e),yr(i,e,t,n,s,r,2)):a===2&&Zd(i,e,t,n,s,r):yr(Ui(i),e,t,n,s,r,1);break}}}function Yd(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ks(s,o,r,l,a,c,p.x,p.y)&&Et(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),g=Yl(d,p,e,t,n),M=Yl(x,m,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Ks(o,h,l,f,c,u,b.x,b.y)&&Et(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ks(o,h,l,f,c,u,y.x,y.y)&&Et(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Ks(o,h,l,f,c,u,b.x,b.y)&&Et(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ks(o,h,l,f,c,u,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Cs(n,s)&&Fu(n,t,t.next,s)&&Mr(n,s)&&Mr(s,n)&&(e.push(n.i,t.i,s.i),Sr(t),Sr(t.next),t=i=s),t=t.next}while(t!==i);return Ui(t)}function Zd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rp(a,o)){let l=Nu(a,o);a=Ui(a,a.next),l=Ui(l,l.next),yr(a,e,t,n,s,r,0),yr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Kd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Bu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sp(c))}s.sort($d);for(let r=0;r<s.length;r++)t=jd(s[r],t);return t}function $d(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function jd(i,e){let t=ep(i,e);if(!t)return e;let n=Nu(t,i);return Ui(n,n.next),Ui(t,t.next)}function ep(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Cs(i,t))return t;do{if(Cs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Lu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Mr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&tp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function tp(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function np(i,e,t,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ip(s)}function ip(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Lu(i,e,t,n,s,r,a,o)}function rp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ap(i,e)&&(Mr(i,e)&&Mr(e,i)&&op(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||Cs(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Cs(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){let s=ba(Et(i,e,t)),r=ba(Et(i,e,n)),a=ba(Et(t,n,i)),o=ba(Et(t,n,e));return!!(s!==r&&a!==o||s===0&&wa(i,t,e)||r===0&&wa(i,n,e)||a===0&&wa(t,i,n)||o===0&&wa(t,e,n))}function wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ba(i){return i>0?1:i<0?-1:0}function ap(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Mr(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function op(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nu(i,e){let t=ql(i.i,i.x,i.y),n=ql(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Oh(i,e,t,n){let s=ql(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jl=class{static triangulate(e,t,n=2){return Xd(e,t,n)}},zn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zh(e),Hh(n,e);let a=e.length;t.forEach(zh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Hh(n,t[l]);let o=Jl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oi=class i extends At{constructor(e=new yn([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:cp,b,y=!1,P,E,v,w;if(g){b=g.getSpacedPoints(h),y=!0,u=!1;let ce=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(h,ce),E=new N,v=new N,w=new N}u||(m=0,d=0,p=0,x=0);let z=o.extractPoints(c),R=z.shape,L=z.holes;if(!zn.isClockWise(R)){R=R.reverse();for(let ce=0,_e=L.length;ce<_e;ce++){let ve=L[ce];zn.isClockWise(ve)&&(L[ce]=ve.reverse())}}function Y(ce){let ve=10000000000000001e-36,Pe=ce[0];for(let J=1;J<=ce.length;J++){let ae=J%ce.length,pe=ce[ae],me=pe.x-Pe.x,be=pe.y-Pe.y,Ce=me*me+be*be,B=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(Pe.x),Math.abs(Pe.y)),Ze=ve*B*B;if(Ce<=Ze){ce.splice(ae,1),J--;continue}Pe=pe}}Y(R),L.forEach(Y);let D=L.length,q=R;for(let ce=0;ce<D;ce++){let _e=L[ce];R=R.concat(_e)}function se(ce,_e,ve){return _e||et("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(_e,ve)}let Q=R.length;function de(ce,_e,ve){let Pe,J,ae,pe=ce.x-_e.x,me=ce.y-_e.y,be=ve.x-ce.x,Ce=ve.y-ce.y,B=pe*pe+me*me,Ze=pe*Ce-me*be;if(Math.abs(Ze)>Number.EPSILON){let ze=Math.sqrt(B),qe=Math.sqrt(be*be+Ce*Ce),ye=_e.x-me/ze,F=_e.y+pe/ze,Z=ve.x-Ce/qe,G=ve.y+be/qe,_=((Z-ye)*Ce-(G-F)*be)/(pe*Ce-me*be);Pe=ye+pe*_-ce.x,J=F+me*_-ce.y;let A=Pe*Pe+J*J;if(A<=2)return new we(Pe,J);ae=Math.sqrt(A/2)}else{let ze=!1;pe>Number.EPSILON?be>Number.EPSILON&&(ze=!0):pe<-Number.EPSILON?be<-Number.EPSILON&&(ze=!0):Math.sign(me)===Math.sign(Ce)&&(ze=!0),ze?(Pe=-me,J=pe,ae=Math.sqrt(B)):(Pe=pe,J=me,ae=Math.sqrt(B/2))}return new we(Pe/ae,J/ae)}let ee=[];for(let ce=0,_e=q.length,ve=_e-1,Pe=ce+1;ce<_e;ce++,ve++,Pe++)ve===_e&&(ve=0),Pe===_e&&(Pe=0),ee[ce]=de(q[ce],q[ve],q[Pe]);let le=[],oe,De=ee.concat();for(let ce=0,_e=D;ce<_e;ce++){let ve=L[ce];oe=[];for(let Pe=0,J=ve.length,ae=J-1,pe=Pe+1;Pe<J;Pe++,ae++,pe++)ae===J&&(ae=0),pe===J&&(pe=0),oe[Pe]=de(ve[Pe],ve[ae],ve[pe]);le.push(oe),De=De.concat(oe)}let Fe;if(m===0)Fe=zn.triangulateShape(q,L);else{let ce=[],_e=[];for(let ve=0;ve<m;ve++){let Pe=ve/m,J=d*Math.cos(Pe*Math.PI/2),ae=p*Math.sin(Pe*Math.PI/2)+x;for(let pe=0,me=q.length;pe<me;pe++){let be=se(q[pe],ee[pe],ae);Re(be.x,be.y,-J),Pe===0&&ce.push(be)}for(let pe=0,me=D;pe<me;pe++){let be=L[pe];oe=le[pe];let Ce=[];for(let B=0,Ze=be.length;B<Ze;B++){let ze=se(be[B],oe[B],ae);Re(ze.x,ze.y,-J),Pe===0&&Ce.push(ze)}Pe===0&&_e.push(Ce)}}Fe=zn.triangulateShape(ce,_e)}let te=Fe.length,xe=p+x;for(let ce=0;ce<Q;ce++){let _e=u?se(R[ce],De[ce],xe):R[ce];y?(v.copy(P.normals[0]).multiplyScalar(_e.x),E.copy(P.binormals[0]).multiplyScalar(_e.y),w.copy(b[0]).add(v).add(E),Re(w.x,w.y,w.z)):Re(_e.x,_e.y,0)}for(let ce=1;ce<=h;ce++)for(let _e=0;_e<Q;_e++){let ve=u?se(R[_e],De[_e],xe):R[_e];y?(v.copy(P.normals[ce]).multiplyScalar(ve.x),E.copy(P.binormals[ce]).multiplyScalar(ve.y),w.copy(b[ce]).add(v).add(E),Re(w.x,w.y,w.z)):Re(ve.x,ve.y,f/h*ce)}for(let ce=m-1;ce>=0;ce--){let _e=ce/m,ve=d*Math.cos(_e*Math.PI/2),Pe=p*Math.sin(_e*Math.PI/2)+x;for(let J=0,ae=q.length;J<ae;J++){let pe=se(q[J],ee[J],Pe);Re(pe.x,pe.y,f+ve)}for(let J=0,ae=L.length;J<ae;J++){let pe=L[J];oe=le[J];for(let me=0,be=pe.length;me<be;me++){let Ce=se(pe[me],oe[me],Pe);y?Re(Ce.x,Ce.y+b[h-1].y,b[h-1].x+ve):Re(Ce.x,Ce.y,f+ve)}}}Ee(),Se();function Ee(){let ce=s.length/3;if(u){let _e=0,ve=Q*_e;for(let Pe=0;Pe<te;Pe++){let J=Fe[Pe];nt(J[2]+ve,J[1]+ve,J[0]+ve)}_e=h+m*2,ve=Q*_e;for(let Pe=0;Pe<te;Pe++){let J=Fe[Pe];nt(J[0]+ve,J[1]+ve,J[2]+ve)}}else{for(let _e=0;_e<te;_e++){let ve=Fe[_e];nt(ve[2],ve[1],ve[0])}for(let _e=0;_e<te;_e++){let ve=Fe[_e];nt(ve[0]+Q*h,ve[1]+Q*h,ve[2]+Q*h)}}n.addGroup(ce,s.length/3-ce,0)}function Se(){let ce=s.length/3,_e=0;Ae(q,_e),_e+=q.length;for(let ve=0,Pe=L.length;ve<Pe;ve++){let J=L[ve];Ae(J,_e),_e+=J.length}n.addGroup(ce,s.length/3-ce,1)}function Ae(ce,_e){let ve=ce.length;for(;--ve>=0;){let Pe=ve,J=ve-1;J<0&&(J=ce.length-1);for(let ae=0,pe=h+m*2;ae<pe;ae++){let me=Q*ae,be=Q*(ae+1),Ce=_e+Pe+me,B=_e+J+me,Ze=_e+J+be,ze=_e+Pe+be;Oe(Ce,B,Ze,ze)}}}function Re(ce,_e,ve){l.push(ce),l.push(_e),l.push(ve)}function nt(ce,_e,ve){Xe(ce),Xe(_e),Xe(ve);let Pe=s.length/3,J=M.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);Ye(J[0]),Ye(J[1]),Ye(J[2])}function Oe(ce,_e,ve,Pe){Xe(ce),Xe(_e),Xe(Pe),Xe(_e),Xe(ve),Xe(Pe);let J=s.length/3,ae=M.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);Ye(ae[0]),Ye(ae[1]),Ye(ae[3]),Ye(ae[1]),Ye(ae[2]),Ye(ae[3])}function Xe(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Ye(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $a[s.type]().fromJSON(s)),new i(n,e.options)}},cp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,a),new we(o,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new we(a,1-l),new we(c,1-f),new we(u,1-p),new we(x,1-g)]:[new we(o,1-l),new we(h,1-f),new we(d,1-p),new we(m,1-g)]}};function hp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wr=class i extends At{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new N,u=new we,d=new N,p=new N,x=new N,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=t;M++){let b=n+M*h*s,y=Math.sin(b),P=Math.cos(b);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*y,f.y=e[E].y,f.z=e[E].x*P,a.push(f.x,f.y,f.z),u.x=M/t,u.y=E/(e.length-1),o.push(u.x,u.y);let v=l[3*E+0]*y,w=l[3*E+1],z=l[3*E+0]*P;c.push(v,w,z)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let y=b+M*e.length,P=y,E=y+e.length,v=y+e.length+1,w=y+1;r.push(P,E,w),r.push(v,w,E)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var _t=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*u-a;for(let b=0;b<c;b++){let y=b*f-r;p.push(y,-M,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let b=M+c*g,y=M+c*(g+1),P=M+1+c*(g+1),E=M+1+c*g;d.push(b,y,E),d.push(y,P,E)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},br=class i extends At{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new N,p=new we;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,b=M,y=M+n+1,P=M+n+2,E=M+1;o.push(b,y,E),o.push(y,P,E)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ps=class i extends At{constructor(e=new yn([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;zn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];zn.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=zn.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=x.length;m<g;m++){let M=x[m],b=M[0]+f,y=M[1]+f,P=M[2]+f;n.push(b,y,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return up(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function up(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ri=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],b=g/n,y=a+b*o,P=e*Math.cos(y),E=Math.sqrt(e*e-P*P),v=0;g===0&&a===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let z=w/t,R=s+z*r;f.x=-E*Math.cos(R),f.y=P,f.z=E*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(z+v,1-b),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let b=h[g][M+1],y=h[g][M],P=h[g+1][M],E=h[g+1][M+1];(g!==0||a>0)&&d.push(b,y,E),(g!==n-1||l<Math.PI)&&d.push(y,P,E)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rs=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,d=new N,p=new N;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let M=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,M,y),l.push(M,b,y)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Is=class i extends At{constructor(e=new _r(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new we,h=new N,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),M(),g()}function m(b){h=e.getPointAt(b/t,h);let y=a.normals[b],P=a.binormals[b];for(let E=0;E<=s;E++){let v=E/s*Math.PI*2,w=Math.sin(v),z=-Math.cos(v);l.x=z*y.x+w*P.x,l.y=z*y.y+w*P.y,l.z=z*y.z+w*P.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let P=(s+1)*(b-1)+(y-1),E=(s+1)*b+(y-1),v=(s+1)*b+y,w=(s+1)*(b-1)+y;p.push(P,E,w),p.push(E,v,w)}}function M(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)c.x=b/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Gh(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function Gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Uu={clone:Wi,merge:Yt},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new we().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},eo=class extends dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var to=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},io=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:r=e,o=2*t-n;break;case Ql:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=e,l=2*n-t;break;case Ql:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+M*a[c+P]+b*a[l+P]+y*a[f+P];return r}},so=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ro=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ao=class extends yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,M=f[g],b=f[g+1],y=e*u+p*2,P=h[y],E=h[y+1],v=gp(n,t,M,P,s);r[p]=Ou(v,x,b,E,m)}return r}};function Ou(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function mp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function gp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ou(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=mp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ea(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break;case kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ea(this.settings)&&(kh(this.settings.inTangents,e),kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ea(this.settings)&&(Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&rd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Ha;var Mi=class extends pn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=ir;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="color";var lo=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="number";var co=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},Er=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends pn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=ir;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};ho.prototype.ValueTypeName="vector";var Ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var uo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new uo,Ds=class{constructor(e){this.manager=e!==void 0?e:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=new WeakMap,fo=class extends Ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ia.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ds.get(a);f===void 0&&(f=[],ds.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=vs("img");function l(){h(),t&&t(this);let f=ds.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ds.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Ia.remove(`image:${e}`);let u=ds.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ia.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Tr=class extends Ds{constructor(e){super(e)}load(e,t,n,s){let r=new Xt,a=new fo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ta=new N,Ca=new Ht,Un=new N,Cr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Ca,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ca,Un.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ta,Ca,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ca,Un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new N,Qh=new we,Xh=new we,Qt=class extends Cr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,Xh),t.subVectors(Xh,Qh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var po=class extends Cr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ps=-90,ms=1,Bs=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new Qt(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new Qt(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new Qt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mo=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",Ap=new RegExp("["+Ic+"]","g"),Dc="[^"+Ic+"]",vp="[^"+Ic.replace("\\.","")+"]",xp=/((?:WC+[\/:])*)/.source.replace("WC",Dc),_p=/(WCOD+)?/.source.replace("WCOD",vp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),Sp=new RegExp("^"+xp+_p+yp+Mp+"$"),wp=["material","materials","bones","map"],Zl=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Sp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Zl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);var Kl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bc(i,e,t,n){let s=bp(n);switch(t){case Ac:return i*e;case xc:return i*e/s.components*s.byteLength;case Mo:return i*e/s.components*s.byteLength;case bi:return i*e*2/s.components*s.byteLength;case So:return i*e*2/s.components*s.byteLength;case vc:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case wo:return i*e*4/s.components*s.byteLength;case Ir:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Co:return Math.max(i,16)*Math.max(e,8)/4;case bo:case To:return Math.max(i,8)*Math.max(e,8)/2;case Po:case Ro:case Do:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Fr:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jo:case Zo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $o:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nr:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bp(i){switch(i){case mn:case dc:return{byteLength:1,components:1};case Us:case pc:case Rn:return{byteLength:2,components:1};case _o:case yo:return{byteLength:2,components:4};case Cn:case xo:case Pn:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Im=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform float backgroundBlurriness;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,n0=`#define PHONG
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
}`,i0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,a0=`#define TOON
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
}`,o0=`uniform float size;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Lp,alphahash_pars_fragment:Fp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Op,alphatest_pars_fragment:zp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:kp,batching_vertex:Vp,begin_vertex:Wp,beginnormal_vertex:Qp,bsdfs:Xp,iridescence_fragment:Yp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:$p,color_fragment:jp,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:bm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:Am,fog_fragment:vm,fog_pars_fragment:xm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:wm,lights_toon_fragment:Em,lights_toon_pars_fragment:Tm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Rm,lights_physical_pars_fragment:Im,lights_fragment_begin:Dm,lights_fragment_maps:Bm,lights_fragment_end:Lm,lightprobes_pars_fragment:Fm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:zm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:km,map_particle_pars_fragment:Vm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:Xm,morphcolor_vertex:Ym,morphnormal_vertex:qm,morphtarget_pars_vertex:Jm,morphtarget_vertex:Zm,normal_fragment_begin:Km,normal_fragment_maps:$m,normal_pars_fragment:jm,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:ag,opaque_fragment:og,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:Ag,shadowmask_pars_fragment:vg,skinbase_vertex:xg,skinning_pars_vertex:_g,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:wg,tonemapping_fragment:bg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Rg,uv_vertex:Ig,worldpos_vertex:Dg,background_vert:Bg,background_frag:Lg,backgroundCube_vert:Fg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Og,depth_vert:zg,depth_frag:Hg,distance_vert:Gg,distance_frag:kg,equirect_vert:Vg,equirect_frag:Wg,linedashed_vert:Qg,linedashed_frag:Xg,meshbasic_vert:Yg,meshbasic_frag:qg,meshlambert_vert:Jg,meshlambert_frag:Zg,meshmatcap_vert:Kg,meshmatcap_frag:$g,meshnormal_vert:jg,meshnormal_frag:e0,meshphong_vert:t0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:a0,points_vert:o0,points_frag:l0,shadow_vert:c0,shadow_frag:h0,sprite_vert:u0,sprite_frag:f0},Ne={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Qn={basic:{uniforms:Yt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Yt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Yt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Yt([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Yt([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Yt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Yt([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Yt([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Yt([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Yt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Yt([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Yt([Ne.common,Ne.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Yt([Ne.lights,Ne.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Qn.physical={uniforms:Yt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var tl={r:0,b:0,g:0},d0=new ft,cf=new tt;cf.set(-1,0,0,0,1,0,0,0,1);function p0(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let y=M.backgroundBlurriness>0;b=e.get(b,y)}return b}function p(M){let b=!1,y=d(M);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,b){let y=d(b);y&&y.isCubeTexture?(c===void 0&&(c=new rt(new _n(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Wi(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cf),c.material.toneMapped=ut.getTransfer(y.colorSpace)!==vt,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new rt(new _t(2,2),new dt({name:"BackgroundMaterial",uniforms:Wi(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(tl,Rc(i)),t.buffers.color.setClear(tl.r,tl.g,tl.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:x,dispose:g}}function m0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,O,Y,D,q){let se=!1,Q=f(L,D,Y,O);r!==Q&&(r=Q,c(r.object)),se=d(L,D,Y,q),se&&p(L,D,Y,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,y(L,O,Y,D),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,O,Y,D){let q=D.wireframe===!0,se=n[O.id];se===void 0&&(se={},n[O.id]=se);let Q=L.isInstancedMesh===!0?L.id:0,de=se[Q];de===void 0&&(de={},se[Q]=de);let ee=de[Y.id];ee===void 0&&(ee={},de[Y.id]=ee);let le=ee[q];return le===void 0&&(le=u(l()),ee[q]=le),le}function u(L){let O=[],Y=[],D=[];for(let q=0;q<t;q++)O[q]=0,Y[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,O,Y,D){let q=r.attributes,se=O.attributes,Q=0,de=Y.getAttributes();for(let ee in de)if(de[ee].location>=0){let oe=q[ee],De=se[ee];if(De===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(De=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(De=L.instanceColor)),oe===void 0||oe.attribute!==De||De&&oe.data!==De.data)return!0;Q++}return r.attributesNum!==Q||r.index!==D}function p(L,O,Y,D){let q={},se=O.attributes,Q=0,de=Y.getAttributes();for(let ee in de)if(de[ee].location>=0){let oe=se[ee];oe===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor));let De={};De.attribute=oe,oe&&oe.data&&(De.data=oe.data),q[ee]=De,Q++}r.attributes=q,r.attributesNum=Q,r.index=D}function x(){let L=r.newAttributes;for(let O=0,Y=L.length;O<Y;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let Y=r.newAttributes,D=r.enabledAttributes,q=r.attributeDivisors;Y[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),q[L]!==O&&(i.vertexAttribDivisor(L,O),q[L]=O)}function M(){let L=r.newAttributes,O=r.enabledAttributes;for(let Y=0,D=O.length;Y<D;Y++)O[Y]!==L[Y]&&(i.disableVertexAttribArray(Y),O[Y]=0)}function b(L,O,Y,D,q,se,Q){Q===!0?i.vertexAttribIPointer(L,O,Y,q,se):i.vertexAttribPointer(L,O,Y,D,q,se)}function y(L,O,Y,D){x();let q=D.attributes,se=Y.getAttributes(),Q=O.defaultAttributeValues;for(let de in se){let ee=se[de];if(ee.location>=0){let le=q[de];if(le===void 0&&(de==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),de==="instanceColor"&&L.instanceColor&&(le=L.instanceColor)),le!==void 0){let oe=le.normalized,De=le.itemSize,Fe=e.get(le);if(Fe===void 0)continue;let te=Fe.buffer,xe=Fe.type,Ee=Fe.bytesPerElement,Se=xe===i.INT||xe===i.UNSIGNED_INT||le.gpuType===xo;if(le.isInterleavedBufferAttribute){let Ae=le.data,Re=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,nt=le.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Oe=0;Oe<ee.locationSize;Oe++)g(ee.location+Oe,Ae.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Oe=0;Oe<ee.locationSize;Oe++)m(ee.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Oe=0;Oe<ee.locationSize;Oe++)b(ee.location+Oe,De/ee.locationSize,xe,oe,Re*Ee,(nt+De/ee.locationSize*Oe)*Ee,Se)}else{if(le.isInstancedBufferAttribute){for(let Ae=0;Ae<ee.locationSize;Ae++)g(ee.location+Ae,le.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ae=0;Ae<ee.locationSize;Ae++)m(ee.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ae=0;Ae<ee.locationSize;Ae++)b(ee.location+Ae,De/ee.locationSize,xe,oe,De*Ee,De/ee.locationSize*Ae*Ee,Se)}}else if(Q!==void 0){let oe=Q[de];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(ee.location,oe);break;case 3:i.vertexAttrib3fv(ee.location,oe);break;case 4:i.vertexAttrib4fv(ee.location,oe);break;default:i.vertexAttrib1fv(ee.location,oe)}}}}M()}function P(){z();for(let L in n){let O=n[L];for(let Y in O){let D=O[Y];for(let q in D){let se=D[q];for(let Q in se)h(se[Q].object),delete se[Q];delete D[q]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let Y in O){let D=O[Y];for(let q in D){let se=D[q];for(let Q in se)h(se[Q].object),delete se[Q];delete D[q]}}delete n[L.id]}function v(L){for(let O in n){let Y=n[O];for(let D in Y){let q=Y[D];if(q[L.id]===void 0)continue;let se=q[L.id];for(let Q in se)h(se[Q].object),delete se[Q];delete q[L.id]}}}function w(L){for(let O in n){let Y=n[O],D=L.isInstancedMesh===!0?L.id:0,q=Y[D];if(q!==void 0){for(let se in q){let Q=q[se];for(let de in Q)h(Q[de].object),delete Q[de];delete q[se]}delete Y[D],Object.keys(Y).length===0&&delete n[O]}}}function z(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:R,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function g0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function A0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==In&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==mn&&v!==Pn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:P,samples:E}}function v0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,y=g.clippingState||null;l.value=y,y=h(p,u,b,d);for(let P=0;P!==b;++P)y[P]=t[P];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=d;b!==x;++b,y+=4)a.copy(f[b]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var zr=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new dr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:zi});r.uniforms.tEquirect.value=t;let a=new rt(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=jt),new Bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Hu=256,x0=3,_0=20,hf=256,uf=16,y0=3,M0=new N,S0=new je,il=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new rt(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=M0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(S0));let m=new Bs(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hu,Tc(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===Ns?this._setSize(e.image.length===0?Hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gu(e,!1,!1),n=Math.log2(e)-x0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gi||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ku()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=w0(),this._integrationMaterial=b0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Gu(i,e,t){return new zr(i,{minFilter:ai,generateMipmaps:e,type:Rn,colorSpace:sr,depthBuffer:t})}function Hr(i,e,t){return new dt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:tn,blending:zi,depthTest:!1,depthWrite:!1})}function w0(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function b0(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function E0(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_0}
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
	`)}function ku(){return Hr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(){return Hr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function T0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===go||d===Ao)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new zr(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===go||d===Ao,x=d===Gi||d===Ns;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new il(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new il(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===go?u.mapping=Gi:d===Ao&&(u.mapping=Ns),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function C0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$s("WebGLRenderer: "+n+" extension not supported."),s}}}function P0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?ur:hr,y=new b(Math.ceil(M/3)*6,1),P=y.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,z=0;w<M;w+=3){let R=v[w+0],L=v[w+1],O=v[w+2];P[z++]=R,P[z++]=L,P[z++]=L,P[z++]=O,P[z++]=O,P[z++]=R}}else{g=m.version;for(let v=0,w=0;v<M;v+=3){let z=v+0,R=v+1,L=v+2;P[w++]=z,P[w++]=R,P[w++]=R,P[w++]=L,P[w++]=L,P[w++]=z}}y.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,y)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function R0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function I0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let z=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*P*4*f),v=new or(E,y,P,f);v.type=Pn,v.needsUpdate=!0;let w=b*4;for(let R=0;R<f;R++){let L=m[R],O=g[R],Y=M[R],D=y*P*4*R;for(let q=0;q<L.count;q++){let se=q*w;d===!0&&(s.fromBufferAttribute(L,q),E[D+se+0]=s.x,E[D+se+1]=s.y,E[D+se+2]=s.z,E[D+se+3]=0),p===!0&&(s.fromBufferAttribute(O,q),E[D+se+4]=s.x,E[D+se+5]=s.y,E[D+se+6]=s.z,E[D+se+7]=0),x===!0&&(s.fromBufferAttribute(Y,q),E[D+se+8]=s.x,E[D+se+9]=s.y,E[D+se+10]=s.z,E[D+se+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new we(y,P)},n.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function B0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var L0={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[lc]:"ACES_FILMIC_TONE_MAPPING",[hc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function F0(i,e,t,n,s,r){let a=new en(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new At;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let f=new eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new rt(h,f),d=new po(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,b=[],y=!1;this.setSize=function(P,E){a.setSize(P,E),o!==null&&o.setSize(P,E),l!==null&&l.setSize(P,E);for(let v=0;v<b.length;v++){let w=b[v];w.setSize&&w.setSize(P,E)}},this.setEffects=function(P){b=P,y=b.length>0&&b[0].isRenderPass===!0;let E=a.width,v=a.height;b.length>0&&o===null&&(o=new en(E,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new en(E,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(z=>z.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new si(E,v),r===!0&&(c.format=oi,c.type=ki)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let z=0;z<b.length;z++){let R=b[z];R.setSize&&R.setSize(E,v),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(P,E){if(m||P.toneMapping===Vn&&b.length===0)return!1;if(M=E,E!==null){let v=E.width,w=E.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return y===!1&&P.setRenderTarget(a),g=P.toneMapping,P.toneMapping=Vn,!0},this.hasRenderPass=function(){return y},this.end=function(P,E){P.toneMapping=g,m=!0;let v=a,w=o;for(let z=0;z<b.length;z++){let R=b[z];R.enabled!==!1&&(R.render(P,w,v,E),R.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(p!==P.outputColorSpace||x!==P.toneMapping){p=P.outputColorSpace,x=P.toneMapping,f.defines={},ut.getTransfer(p)===vt&&(f.defines.SRGB_TRANSFER="");let z=L0[x];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,P.setRenderTarget(M),P.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var ff=new Xt,df=new si(1,1),pf=new pr(1),mf=new or,gf=new Va,Af=new dr,Wu=[],Qu=[],Xu=new Float32Array(16),Yu=new Float32Array(9),qu=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=Qu[e];t===void 0&&(t=new Int32Array(e),Qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Bt(t,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),Lt(t,n)}}function G0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Bt(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Lt(t,n)}}function k0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Bt(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),Lt(t,n)}}function V0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Y0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function al(i){return i.version===0&&(i.compareFunction=Sc,i.needsUpdate=!0),i}function K0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(df):r=ff,t.setTexture2D(e||r,s)}function $0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gf,s)}function j0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(pf):r=Af,t.setTextureCube(e||r,s)}function eA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mf,s)}function tA(i){switch(i){case 5126:return N0;case 35664:return U0;case 35665:return O0;case 35666:return z0;case 35674:return H0;case 35675:return G0;case 35676:return k0;case 5124:case 35670:return V0;case 35667:case 35671:return W0;case 35668:case 35672:return Q0;case 35669:case 35673:return X0;case 5125:return Y0;case 36294:return q0;case 36295:return J0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return eA}}function nA(i,e){i.uniform1fv(this.addr,e)}function iA(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function sA(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function rA(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function aA(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function oA(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lA(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cA(i,e){i.uniform1iv(this.addr,e)}function hA(i,e){i.uniform2iv(this.addr,e)}function uA(i,e){i.uniform3iv(this.addr,e)}function fA(i,e){i.uniform4iv(this.addr,e)}function dA(i,e){i.uniform1uiv(this.addr,e)}function pA(i,e){i.uniform2uiv(this.addr,e)}function mA(i,e){i.uniform3uiv(this.addr,e)}function gA(i,e){i.uniform4uiv(this.addr,e)}function AA(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=al(df):a=ff;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function vA(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gf,r[a])}function xA(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=al(pf):a=Af;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function _A(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mf,r[a])}function yA(i){switch(i){case 5126:return nA;case 35664:return iA;case 35665:return sA;case 35666:return rA;case 35674:return aA;case 35675:return oA;case 35676:return lA;case 5124:case 35670:return cA;case 35667:case 35671:return hA;case 35668:case 35672:return uA;case 35669:case 35673:return fA;case 5125:return dA;case 36294:return pA;case 36295:return mA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return vA;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return _A}}var Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tA(t.type)}},Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yA(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,e){i.seq.push(e),i.map[e.id]=e}function MA(i,e,t){let n=i.name,s=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),a=Lc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ju(t,c===void 0?new Nc(o,i,e):new Uc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Oc(o),Ju(t,f)),t=f}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);MA(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var SA=37297,wA=0;function bA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ku=new tt;function EA(i){ut._getMatrix(Ku,ut.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case rr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bA(i.getShaderSource(e),o)}else return r}function TA(i,e){let t=EA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var CA={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[lc]:"ACESFilmic",[hc]:"AgX",[uc]:"Neutral",[cc]:"Custom"};function PA(i,e){let t=CA[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new N;function RA(){ut.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function DA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function BA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Or(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LA=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(LA,FA)}function FA(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zc(t)}var NA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(NA,UA)}function UA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var OA={[Pr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function zA(i){return OA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HA={[Ns]:"ENVMAP_MODE_REFRACTION"};function GA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kA={[sc]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};function VA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kA[i.combine]||"ENVMAP_BLENDING_NONE"}function WA(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=zA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=GA(t),f=VA(t),u=IA(t),d=DA(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Or).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Or).join(`
`),m.length>0&&(m+=`
`)):(x=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),m=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Vn?PA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,TA("linearToOutputTexel",t.outputColorSpace),RA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),a=zc(a),a=ju(a,t),a=ef(a,t),o=zc(o),o=ju(o,t),o=ef(o,t),a=tf(a),o=tf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+a,b=g+m+o,y=Zu(s,s.VERTEX_SHADER,M),P=Zu(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,P),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",Y=s.getShaderInfoLog(P)||"",D=L.trim(),q=O.trim(),se=Y.trim(),Q=!0,de=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,P);else{let ee=$u(s,y,"vertex"),le=$u(s,P,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+ee+`
`+le)}else D!==""?Je("WebGLProgram: Program Info Log:",D):(q===""||se==="")&&(de=!1);de&&(R.diagnostics={runnable:Q,programLog:D,vertexShader:{log:q,prefix:x},fragmentShader:{log:se,prefix:m}})}s.deleteShader(y),s.deleteShader(P),v=new Os(s,p),w=BA(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(p,SA)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=P,this}var QA=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=QA++,this.code=e,this.usedTimes=0}};function XA(i){return i===bi||i===Fr||i===Nr}function YA(i,e,t,n,s,r){let a=new lr,o=new Hc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,z,R,L,O){let Y=R.fog,D=L.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,se=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Q=e.get(v.envMap||q,se),de=u[v.type],ee=n.precision;v.precision!==null&&(ee=n.getMaxPrecision(v.precision),ee!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",ee,"instead."));let le=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,oe=le!==void 0?le.length:0,De=0;D.morphAttributes.position!==void 0&&(De=1),D.morphAttributes.normal!==void 0&&(De=2),D.morphAttributes.color!==void 0&&(De=3);let Fe,te,xe,Ee;if(de){let Me=Qn[de];Fe=Me.vertexShader,te=Me.fragmentShader}else{Fe=v.vertexShader,te=v.fragmentShader;let Me=o.getVertexShaderStage(v),at=o.getFragmentShaderStage(v);o.update(v,Me,at),xe=Me.id,Ee=at.id}let Se=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Re=L.isInstancedMesh===!0,nt=L.isBatchedMesh===!0,Oe=!!v.map,Xe=!!v.matcap,Ye=!!Q,ce=Ye&&Q.isPMREMTexture===!0,_e=!!v.aoMap,ve=!!v.lightMap,Pe=!!v.bumpMap&&v.wireframe===!1,J=!!v.normalMap,ae=!!v.displacementMap,pe=!!v.emissiveMap,me=!!v.metalnessMap,be=!!v.roughnessMap,Ce=v.anisotropy>0,B=v.clearcoat>0,Ze=v.diffuseRoughness>0,ze=v.dispersion>0,qe=v.retroreflectivity>0,ye=v.iridescence>0,F=v.sheen>0,Z=v.transmission>0,G=Ce&&!!v.anisotropyMap,_=B&&!!v.clearcoatMap,A=B&&!!v.clearcoatNormalMap,I=B&&!!v.clearcoatRoughnessMap,$=Ze&&!!v.diffuseRoughnessMap,V=ye&&!!v.iridescenceMap,ie=ye&&!!v.iridescenceThicknessMap,K=F&&!!v.sheenColorMap,X=F&&!!v.sheenRoughnessMap,C=!!v.specularMap,H=!!v.specularColorMap,T=!!v.specularIntensityMap,W=Z&&!!v.transmissionMap,k=Z&&!!v.thicknessMap,he=!!v.gradientMap,ue=!!v.alphaMap,fe=v.alphaTest>0,Te=!!v.alphaHash,Ve=!!v.extensions,ge=Vn;v.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(ge=i.toneMapping);let Le=ce?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Qe={shaderID:de,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:te,defines:v.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ee,batching:nt,batchingColor:nt&&L._colorsTexture!==null,instancing:Re,instancingColor:Re&&L.instanceColor!==null,instancingMorph:Re&&L.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Oe,matcap:Xe,envMap:Ye,envMapMode:Ye&&Q.mapping,envMapPMREM:ce,envMapMaxLod:ce?Le.length-1:null,envMapSize:ce?Le[0].width:null,aoMap:_e,lightMap:ve,bumpMap:Pe,normalMap:J,displacementMap:ae,emissiveMap:pe,normalMapObjectSpace:J&&v.normalMapType===vu,normalMapTangentSpace:J&&v.normalMapType===_c,packedNormalMap:J&&v.normalMapType===_c&&XA(v.normalMap.format),metalnessMap:me,roughnessMap:be,anisotropy:Ce,anisotropyMap:G,clearcoat:B,clearcoatMap:_,clearcoatNormalMap:A,clearcoatRoughnessMap:I,diffuseRoughness:Ze,diffuseRoughnessMap:$,dispersion:ze,retroreflection:qe,iridescence:ye,iridescenceMap:V,iridescenceThicknessMap:ie,sheen:F,sheenColorMap:K,sheenRoughnessMap:X,specularMap:C,specularColorMap:H,specularIntensityMap:T,transmission:Z,transmissionMap:W,thicknessMap:k,gradientMap:he,opaque:v.transparent===!1&&v.blending===Fs&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:fe,alphaHash:Te,combine:v.combine,mapUv:Oe&&d(v.map.channel),aoMapUv:_e&&d(v.aoMap.channel),lightMapUv:ve&&d(v.lightMap.channel),bumpMapUv:Pe&&d(v.bumpMap.channel),normalMapUv:J&&d(v.normalMap.channel),displacementMapUv:ae&&d(v.displacementMap.channel),emissiveMapUv:pe&&d(v.emissiveMap.channel),metalnessMapUv:me&&d(v.metalnessMap.channel),roughnessMapUv:be&&d(v.roughnessMap.channel),anisotropyMapUv:G&&d(v.anisotropyMap.channel),clearcoatMapUv:_&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:V&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:K&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(v.sheenRoughnessMap.channel),specularMapUv:C&&d(v.specularMap.channel),specularColorMapUv:H&&d(v.specularColorMap.channel),specularIntensityMapUv:T&&d(v.specularIntensityMap.channel),transmissionMapUv:W&&d(v.transmissionMap.channel),thicknessMapUv:k&&d(v.thicknessMap.channel),alphaMapUv:ue&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(J||Ce),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Oe||ue),fog:!!Y,useFog:v.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&J===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:De,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Oe&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:pe&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ct,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ve&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&v.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)w.push(z),w.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let w=u[v.type],z;if(w){let R=Qn[w];z=Uu.clone(R.uniforms)}else z=v.uniforms;return z}function b(v,w){let z=h.get(w);return z!==void 0?++z.usedTimes:(z=new WA(i,w,v,s),c.push(z),h.set(w,z)),z}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:b,releaseProgram:y,releaseShaderCache:P,programs:c,dispose:E}}function qA(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function JA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,d,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let b=o(u,d,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(u,d,p,x,m,g){let M=o(u,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||JA),n.length>1&&n.sort(d||sf),s.length>1&&s.sort(d||sf)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ZA(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rf,i.set(n,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function KA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new je};break;case"SpotLight":t={position:new N,direction:new N,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function $A(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jA=0;function ev(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tv(i){let e=new KA,t=$A(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ft,a=new ft;function o(c){let h=0,f=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,M=0,b=0,y=0,P=0,E=0,v=0,w=0,z=0,R=0;c.sort(ev);for(let O=0,Y=c.length;O<Y;O++){let D=c[O],q=D.color,se=D.intensity,Q=D.distance,de=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bi?de=D.shadow.map.texture:de=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=q.r*se,f+=q.g*se,u+=q.b*se;else if(D.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(D.sh.coefficients[ee],se);R++}else if(D.isSunLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let le=D.shadow,oe=t.get(D);oe.shadowIntensity=le.intensity,oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[p]=oe,n.sunShadowMap[p]=de;let De=le.getViewportCount();for(let Fe=0;Fe<De;Fe++)n.sunShadowMatrix[x+Fe]=le.getMatrix(Fe),n.sunShadowCascade[x+Fe]=le._cascadeData[Fe];x+=De,p++}n.sun[d]=ee,d++}else if(D.isDirectionalLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let le=D.shadow,oe=t.get(D);oe.shadowIntensity=le.intensity,oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,n.directionalShadow[m]=oe,n.directionalShadowMap[m]=de,n.directionalShadowMatrix[m]=D.shadow.matrix,P++}n.directional[m]=ee,m++}else if(D.isSpotLight){let ee=e.get(D);ee.position.setFromMatrixPosition(D.matrixWorld),ee.color.copy(q).multiplyScalar(se),ee.distance=Q,ee.coneCos=Math.cos(D.angle),ee.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ee.decay=D.decay,n.spot[M]=ee;let le=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,le.updateMatrices(D),D.castShadow&&z++),n.spotLightMatrix[M]=le.matrix,D.castShadow){let oe=t.get(D);oe.shadowIntensity=le.intensity,oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,n.spotShadow[M]=oe,n.spotShadowMap[M]=de,v++}M++}else if(D.isRectAreaLight){let ee=e.get(D);ee.color.copy(q).multiplyScalar(se),ee.halfWidth.set(D.width*.5,0,0),ee.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=ee,b++}else if(D.isPointLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),ee.distance=D.distance,ee.decay=D.decay,D.castShadow){let le=D.shadow,oe=t.get(D);oe.shadowIntensity=le.intensity,oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,oe.shadowCameraNear=le.camera.near,oe.shadowCameraFar=le.camera.far,n.pointShadow[g]=oe,n.pointShadowMap[g]=de,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=ee,g++}else if(D.isHemisphereLight){let ee=e.get(D);ee.skyColor.copy(D.color).multiplyScalar(se),ee.groundColor.copy(D.groundColor).multiplyScalar(se),n.hemi[y]=ee,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==M||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==P||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==w||L.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=R,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=M,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=P,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=w,L.numLightProbes=R,n.version=jA++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let y=c[M];if(y.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let P=n.directional[u];P.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),u++}else if(y.isSpotLight){let P=n.spot[p];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let P=n.rectArea[x];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(y.width*.5,0,0),P.halfHeight.set(0,y.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function af(i){let e=new tv(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function nv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new af(i),e.set(s,[o])):r>=a.length?(o=new af(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`,rv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],av=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],of=new ft,Ur=new N,Fc=new N;function ov(i,e,t){let n=new Li,s=new we,r=new we,a=new pt,o=new to,l=new no,c={},h=t.maxTextureSize,f={[wi]:tn,[tn]:wi,[Ct]:Ct},u=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new At;p.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let g=this.type;this.render=function(E,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Jh&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let z=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(zi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Y=g!==this.type;Y&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=E.length;D<q;D++){let se=E[D],Q=se.shadow;if(Q===void 0){Je("WebGLShadowMap:",se,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let de=Q.getFrameExtents();s.multiply(de),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,Q.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=ee,Q.map===null||Y===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Ls){if(se.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new en(s.x,s.y,{format:bi,type:Rn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),Q.map.texture.name=se.name+".shadowMap",Q.map.depthTexture=new si(s.x,s.y,Pn),Q.map.depthTexture.name=se.name+".shadowMapDepth",Q.map.depthTexture.format=ti,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ut,Q.map.depthTexture.magFilter=Ut}else se.isPointLight?(Q.map=new zr(s.x),Q.map.depthTexture=new pr(s.x,Cn)):(Q.map=new en(s.x,s.y),Q.map.depthTexture=new si(s.x,s.y,Cn)),Q.map.depthTexture.name=se.name+".shadowMap",Q.map.depthTexture.format=ti,this.type===Pr?(Q.map.depthTexture.compareFunction=ee?Mc:yc,Q.map.depthTexture.minFilter=jt,Q.map.depthTexture.magFilter=jt):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ut,Q.map.depthTexture.magFilter=Ut);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let le=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();se.isPointLight!==!0&&Q.updateMatrices(se,w);let oe=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:w.layers;for(let De=0;De<le;De++){let Fe=Q.getCamera(De);if(se.isPointLight){let te=Q.camera,xe=Q.matrix,Ee=se.distance||te.far;Ee!==te.far&&(te.far=Ee,te.updateProjectionMatrix()),Ur.setFromMatrixPosition(se.matrixWorld),te.position.copy(Ur),Fc.copy(te.position),Fc.add(rv[De]),te.up.copy(av[De]),te.lookAt(Fc),te.updateMatrixWorld(),xe.makeTranslation(-Ur.x,-Ur.y,-Ur.z),of.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(of,te.coordinateSystem,te.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,De),i.clear();else{De===0&&(i.setRenderTarget(Q.map),i.clear());let te=Q.getViewport(De);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),O.viewport(a)}n=Q.getFrustum(De),y(v,w,Fe,se,oe,this.type)}Q.isPointLightShadow!==!0&&this.type===Ls&&M(Q,w),Q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(z,R,L)};function M(E,v){let w=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new en(s.x,s.y,{format:bi,type:Rn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,w,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,w,d,x,null)}function b(E,v,w,z){let R=null,L=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,Y=v.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let q=D[Y];q===void 0&&(q=R.clone(),D[Y]=q,v.addEventListener("dispose",P)),R=q}if(R.visible=v.visible,R.wireframe=v.wireframe,z===Ls?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=w}return R}function y(E,v,w,z,R,L){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Ls)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let D=e.update(E),q=E.material;if(Array.isArray(q)){let se=D.groups;for(let Q=0,de=se.length;Q<de;Q++){let ee=se[Q],le=q[ee.materialIndex];if(le&&le.visible){let oe=b(E,le,z,L);E.onBeforeShadow(i,E,v,w,D,oe,ee),i.renderBufferDirect(w,null,D,oe,E,ee),E.onAfterShadow(i,E,v,w,D,oe,ee)}}}else if(q.visible){let se=b(E,q,z,L);E.onBeforeShadow(i,E,v,w,D,se,null),i.renderBufferDirect(w,null,D,se,E,null),E.onAfterShadow(i,E,v,w,D,se,null)}}let Y=E.children;for(let D=0,q=Y.length;D<q;D++)y(Y[D],v,w,z,R,L)}function P(E){E.target.removeEventListener("dispose",P);for(let w in c){let z=c[w],R=E.target.uuid;R in z&&(z[R].dispose(),delete z[R])}}}function lv(i,e){function t(){let T=!1,W=new pt,k=null,he=new pt(0,0,0,0);return{setMask:function(ue){k!==ue&&!T&&(i.colorMask(ue,ue,ue,ue),k=ue)},setLocked:function(ue){T=ue},setClear:function(ue,fe,Te,Ve,ge){ge===!0&&(ue*=Ve,fe*=Ve,Te*=Ve),W.set(ue,fe,Te,Ve),he.equals(W)===!1&&(i.clearColor(ue,fe,Te,Ve),he.copy(W))},reset:function(){T=!1,k=null,he.set(-1,0,0,0)}}}function n(){let T=!1,W=!1,k=null,he=null,ue=null;return{setReversed:function(fe){if(W!==fe){let Te=e.get("EXT_clip_control");fe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),W=fe;let Ve=ue;ue=null,this.setClear(Ve)}},getReversed:function(){return W},setTest:function(fe){fe?Ae(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(fe){k!==fe&&!T&&(i.depthMask(fe),k=fe)},setFunc:function(fe){if(W&&(fe=Pu[fe]),he!==fe){switch(fe){case Da:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=fe}},setLocked:function(fe){T=fe},setClear:function(fe){ue!==fe&&(ue=fe,W&&(fe=1-fe),i.clearDepth(fe))},reset:function(){T=!1,k=null,he=null,ue=null,W=!1}}}function s(){let T=!1,W=null,k=null,he=null,ue=null,fe=null,Te=null,Ve=null,ge=null;return{setTest:function(Le){T||(Le?Ae(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Le){W!==Le&&!T&&(i.stencilMask(Le),W=Le)},setFunc:function(Le,Qe,Me){(k!==Le||he!==Qe||ue!==Me)&&(i.stencilFunc(Le,Qe,Me),k=Le,he=Qe,ue=Me)},setOp:function(Le,Qe,Me){(fe!==Le||Te!==Qe||Ve!==Me)&&(i.stencilOp(Le,Qe,Me),fe=Le,Te=Qe,Ve=Me)},setLocked:function(Le){T=Le},setClear:function(Le){ge!==Le&&(i.clearStencil(Le),ge=Le)},reset:function(){T=!1,W=null,k=null,he=null,ue=null,fe=null,Te=null,Ve=null,ge=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,b=null,y=null,P=null,E=null,v=null,w=new je(0,0,0),z=0,R=!1,L=null,O=null,Y=null,D=null,q=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,de=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Q=de>=1):ee.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Q=de>=2);let le=null,oe={},De=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),te=new pt().fromArray(De),xe=new pt().fromArray(Fe);function Ee(T,W,k,he){let ue=new Uint8Array(4),fe=i.createTexture();i.bindTexture(T,fe),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<k;Te++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(W+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return fe}let Se={};Se[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(As),Pe(!1),J($l),Ae(i.CULL_FACE),_e(zi);function Ae(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function Re(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function nt(T,W){return u[T]!==W?(i.bindFramebuffer(T,W),u[T]=W,T===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=W),T===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=W),!0):!1}function Oe(T,W){let k=p,he=!1;if(T){k=d.get(W),k===void 0&&(k=[],d.set(W,k));let ue=T.textures;if(k.length!==ue.length||k[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Te=ue.length;fe<Te;fe++)k[fe]=i.COLOR_ATTACHMENT0+fe;k.length=ue.length,he=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,he=!0);he&&i.drawBuffers(k)}function Xe(T){return x!==T?(i.useProgram(T),x=T,!0):!1}let Ye={[Hi]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};Ye[jh]=i.MIN,Ye[eu]=i.MAX;let ce={[tu]:i.ZERO,[nu]:i.ONE,[iu]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[cu]:i.SRC_ALPHA_SATURATE,[ou]:i.DST_COLOR,[ru]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[lu]:i.ONE_MINUS_DST_COLOR,[au]:i.ONE_MINUS_DST_ALPHA,[hu]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[fu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(T,W,k,he,ue,fe,Te,Ve,ge,Le){if(T===zi){m===!0&&(Re(i.BLEND),m=!1);return}if(m===!1&&(Ae(i.BLEND),m=!0),T!==Zh){if(T!==g||Le!==R){if((M!==Hi||P!==Hi)&&(i.blendEquation(i.FUNC_ADD),M=Hi,P=Hi),Le)switch(T){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",T);break}else switch(T){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",T);break}b=null,y=null,E=null,v=null,w.set(0,0,0),z=0,g=T,R=Le}return}ue=ue||W,fe=fe||k,Te=Te||he,(W!==M||ue!==P)&&(i.blendEquationSeparate(Ye[W],Ye[ue]),M=W,P=ue),(k!==b||he!==y||fe!==E||Te!==v)&&(i.blendFuncSeparate(ce[k],ce[he],ce[fe],ce[Te]),b=k,y=he,E=fe,v=Te),(Ve.equals(w)===!1||ge!==z)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ge),w.copy(Ve),z=ge),g=T,R=!1}function ve(T,W){T.side===Ct?Re(i.CULL_FACE):Ae(i.CULL_FACE);let k=T.side===tn;W&&(k=!k),Pe(k),T.blending===Fs&&T.transparent===!1?_e(zi):_e(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let he=T.stencilWrite;o.setTest(he),he&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),pe(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(T){L!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),L=T)}function J(T){T!==Yh?(Ae(i.CULL_FACE),T!==O&&(T===$l?i.cullFace(i.BACK):T===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),O=T}function ae(T){T!==Y&&(Q&&i.lineWidth(T),Y=T)}function pe(T,W,k){T?(Ae(i.POLYGON_OFFSET_FILL),(D!==W||q!==k)&&(D=W,q=k,a.getReversed()&&(W=-W,k=-k),i.polygonOffset(W,k))):Re(i.POLYGON_OFFSET_FILL)}function me(T){T?Ae(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function be(T){T===void 0&&(T=i.TEXTURE0+se-1),le!==T&&(i.activeTexture(T),le=T)}function Ce(T,W,k){k===void 0&&(le===null?k=i.TEXTURE0+se-1:k=le);let he=oe[k];he===void 0&&(he={type:void 0,texture:void 0},oe[k]=he),(he.type!==T||he.texture!==W)&&(le!==k&&(i.activeTexture(k),le=k),i.bindTexture(T,W||Se[T]),he.type=T,he.texture=W)}function B(){let T=oe[le];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(T){et("WebGLState:",T)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(T){et("WebGLState:",T)}}function qe(){try{i.texSubImage2D(...arguments)}catch(T){et("WebGLState:",T)}}function ye(){try{i.texSubImage3D(...arguments)}catch(T){et("WebGLState:",T)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(T){et("WebGLState:",T)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(T){et("WebGLState:",T)}}function G(){try{i.texStorage2D(...arguments)}catch(T){et("WebGLState:",T)}}function _(){try{i.texStorage3D(...arguments)}catch(T){et("WebGLState:",T)}}function A(){try{i.texImage2D(...arguments)}catch(T){et("WebGLState:",T)}}function I(){try{i.texImage3D(...arguments)}catch(T){et("WebGLState:",T)}}function $(T){return f[T]!==void 0?f[T]:i.getParameter(T)}function V(T,W){f[T]!==W&&(i.pixelStorei(T,W),f[T]=W)}function ie(T){te.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),te.copy(T))}function K(T){xe.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),xe.copy(T))}function X(T,W){let k=c.get(W);k===void 0&&(k=new WeakMap,c.set(W,k));let he=k.get(T);he===void 0&&(he=i.getUniformBlockIndex(W,T.name),i.uniformBlockBinding(W,he,he),k.set(T,he))}function C(T,W,k){let ue=c.get(W).get(T);l[ue]!==k&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,k),l[ue]=k)}function H(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},le=null,oe={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,b=null,y=null,P=null,E=null,v=null,w=new je(0,0,0),z=0,R=!1,L=null,O=null,Y=null,D=null,q=null,te.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:Re,bindFramebuffer:nt,drawBuffers:Oe,useProgram:Xe,setBlending:_e,setMaterial:ve,setFlipSided:Pe,setCullFace:J,setLineWidth:ae,setPolygonOffset:pe,setScissorTest:me,activeTexture:be,bindTexture:Ce,unbindTexture:B,compressedTexImage2D:Ze,compressedTexImage3D:ze,texImage2D:A,texImage3D:I,pixelStorei:V,getParameter:$,updateUBOMapping:X,uniformBlockBinding:C,texStorage2D:G,texStorage3D:_,texSubImage2D:qe,texSubImage3D:ye,compressedTexSubImage2D:F,compressedTexSubImage3D:Z,scissor:ie,viewport:K,reset:H}}function cv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(_=>p.delete(_)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,A){return m?new OffscreenCanvas(_,A):vs("canvas")}function M(_,A,I){let $=1,V=G(_);if((V.width>I||V.height>I)&&($=I/Math.max(V.width,V.height)),$<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let ie=Math.floor($*V.width),K=Math.floor($*V.height);u===void 0&&(u=g(ie,K));let X=A?g(ie,K):u;return X.width=ie,X.height=K,X.getContext("2d").drawImage(_,0,0,ie,K),Je("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+ie+"x"+K+")."),X}else return"data"in _&&Je("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),_;return _}function b(_){return _.generateMipmaps}function y(_){i.generateMipmap(_)}function P(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(_,A,I,$,V,ie=!1){if(_!==null){if(i[_]!==void 0)return i[_];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let K;$&&(K=e.get("EXT_texture_norm16"),K||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=A;if(A===i.RED&&(I===i.FLOAT&&(X=i.R32F),I===i.HALF_FLOAT&&(X=i.R16F),I===i.UNSIGNED_BYTE&&(X=i.R8),I===i.UNSIGNED_SHORT&&K&&(X=K.R16_EXT),I===i.SHORT&&K&&(X=K.R16_SNORM_EXT)),A===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(X=i.R8UI),I===i.UNSIGNED_SHORT&&(X=i.R16UI),I===i.UNSIGNED_INT&&(X=i.R32UI),I===i.BYTE&&(X=i.R8I),I===i.SHORT&&(X=i.R16I),I===i.INT&&(X=i.R32I)),A===i.RG&&(I===i.FLOAT&&(X=i.RG32F),I===i.HALF_FLOAT&&(X=i.RG16F),I===i.UNSIGNED_BYTE&&(X=i.RG8),I===i.UNSIGNED_SHORT&&K&&(X=K.RG16_EXT),I===i.SHORT&&K&&(X=K.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(X=i.RG8UI),I===i.UNSIGNED_SHORT&&(X=i.RG16UI),I===i.UNSIGNED_INT&&(X=i.RG32UI),I===i.BYTE&&(X=i.RG8I),I===i.SHORT&&(X=i.RG16I),I===i.INT&&(X=i.RG32I)),A===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(X=i.RGB8UI),I===i.UNSIGNED_SHORT&&(X=i.RGB16UI),I===i.UNSIGNED_INT&&(X=i.RGB32UI),I===i.BYTE&&(X=i.RGB8I),I===i.SHORT&&(X=i.RGB16I),I===i.INT&&(X=i.RGB32I)),A===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),I===i.UNSIGNED_INT&&(X=i.RGBA32UI),I===i.BYTE&&(X=i.RGBA8I),I===i.SHORT&&(X=i.RGBA16I),I===i.INT&&(X=i.RGBA32I)),A===i.RGB&&(I===i.UNSIGNED_SHORT&&K&&(X=K.RGB16_EXT),I===i.SHORT&&K&&(X=K.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),A===i.RGBA){let C=ie?rr:ut.getTransfer(V);I===i.FLOAT&&(X=i.RGBA32F),I===i.HALF_FLOAT&&(X=i.RGBA16F),I===i.UNSIGNED_BYTE&&(X=C===vt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&K&&(X=K.RGBA16_EXT),I===i.SHORT&&K&&(X=K.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(_,A){let I;return _?A===null||A===Cn||A===ki?I=i.DEPTH24_STENCIL8:A===Pn?I=i.DEPTH32F_STENCIL8:A===Us&&(I=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Cn||A===ki?I=i.DEPTH_COMPONENT24:A===Pn?I=i.DEPTH_COMPONENT32F:A===Us&&(I=i.DEPTH_COMPONENT16),I}function w(_,A){return b(_)===!0||_.isFramebufferTexture&&_.minFilter!==Ut&&_.minFilter!==jt?Math.log2(Math.max(A.width,A.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?A.mipmaps.length:1}function z(_){let A=new WeakRef(_);n.get(_).__ref=A,p.add(A),x.register(_,A,A)}function R(_){let A=n.get(_).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function L(_){Y(_.target)}function O(_){D(_.target)}function Y(_){_.removeEventListener("dispose",L),R(_),se(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&f.delete(_)}function D(_){_.removeEventListener("dispose",O),R(_),de(_)}function q(){for(let _ of p){let A=_.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):Y(A))}p.clear(),f.clear()}function se(_){let A=n.get(_);if(A.__webglInit===void 0)return;let I=_.source,$=d.get(I);if($){let V=$[A.__cacheKey];V.usedTimes--,V.usedTimes===0&&Q(_),Object.keys($).length===0&&d.delete(I)}n.remove(_)}function Q(_){let A=n.get(_);i.deleteTexture(A.__webglTexture);let I=_.source,$=d.get(I);delete $[A.__cacheKey],a.memory.textures--}function de(_){let A=n.get(_);A.__depthDisposeCallback&&A.__depthDisposeCallback();let I=_.depthTexture;if(I&&I.renderTarget===_&&Y(I),_.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(A.__webglFramebuffer[V]))for(let ie=0;ie<A.__webglFramebuffer[V].length;ie++)i.deleteFramebuffer(A.__webglFramebuffer[V][ie]);else i.deleteFramebuffer(A.__webglFramebuffer[V]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[V])}else{if(Array.isArray(A.__webglFramebuffer))for(let V=0;V<A.__webglFramebuffer.length;V++)i.deleteFramebuffer(A.__webglFramebuffer[V]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let V=0;V<A.__webglColorRenderbuffer.length;V++)A.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[V]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let $=_.textures;for(let V=0,ie=$.length;V<ie;V++){let K=n.get($[V]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove($[V])}n.remove(_)}let ee=0;function le(){ee=0}function oe(){return ee}function De(_){ee=_}function Fe(){let _=ee;return _>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,_}function te(_){let A=[];return A.push(_.wrapS),A.push(_.wrapT),A.push(_.wrapR||0),A.push(_.magFilter),A.push(_.minFilter),A.push(_.anisotropy),A.push(_.internalFormat),A.push(_.format),A.push(_.type),A.push(_.generateMipmaps),A.push(_.mipmapsAutoUpdate),A.push(_.premultiplyAlpha),A.push(_.flipY),A.push(_.unpackAlignment),A.push(_.colorSpace),A.join()}function xe(_,A){let I=n.get(_);if(_.isVideoTexture&&F(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&I.__version!==_.version){let $=_.image;if($===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(I,_,A);return}}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+A)}function Ee(_,A){let I=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){ve(I,_,A);return}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+A)}function Se(_,A){let I=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){ve(I,_,A);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+A)}function Ae(_,A){let I=n.get(_);if(_.version>0&&I.__version!==_.version){Pe(I,_,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+A)}let Re={[za]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Bi]:i.MIRRORED_REPEAT},nt={[Ut]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Oe={[_u]:i.NEVER,[Sc]:i.ALWAYS,[yu]:i.LESS,[yc]:i.LEQUAL,[Mu]:i.EQUAL,[Mc]:i.GEQUAL,[Su]:i.GREATER,[wu]:i.NOTEQUAL};function Xe(_,A){if(A.type===Pn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===jt||A.magFilter===vo||A.magFilter===Rr||A.magFilter===ai||A.minFilter===jt||A.minFilter===vo||A.minFilter===Rr||A.minFilter===ai)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,Re[A.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,Re[A.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,Re[A.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,nt[A.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,nt[A.minFilter]),A.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,Oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ut||A.minFilter!==Rr&&A.minFilter!==ai||A.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ye(_,A){let I=!1;_.__webglInit===void 0&&(_.__webglInit=!0,A.addEventListener("dispose",L),z(A));let $=A.source,V=d.get($);V===void 0&&(V={},d.set($,V));let ie=te(A);if(ie!==_.__cacheKey){V[ie]===void 0&&(V[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),V[ie].usedTimes++;let K=V[_.__cacheKey];K!==void 0&&(V[_.__cacheKey].usedTimes--,K.usedTimes===0&&Q(A)),_.__cacheKey=ie,_.__webglTexture=V[ie].texture}return I}function ce(_,A,I){return Math.floor(Math.floor(_/I)/A)}function _e(_,A,I,$){let ie=_.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,I,$,A.data);else{ie.sort((T,W)=>T.start-W.start);let K=0;for(let T=1;T<ie.length;T++){let W=ie[K],k=ie[T],he=W.start+W.count,ue=ce(k.start,A.width,4),fe=ce(W.start,A.width,4);k.start<=he+1&&ue===fe&&ce(k.start+k.count-1,A.width,4)===ue?W.count=Math.max(W.count,k.start+k.count-W.start):(++K,ie[K]=k)}ie.length=K+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),C=t.getParameter(i.UNPACK_SKIP_PIXELS),H=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let T=0,W=ie.length;T<W;T++){let k=ie[T],he=Math.floor(k.start/4),ue=Math.ceil(k.count/4),fe=he%A.width,Te=Math.floor(he/A.width),Ve=ue,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,fe,Te,Ve,ge,I,$,A.data)}_.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,C),t.pixelStorei(i.UNPACK_SKIP_ROWS,H)}}function ve(_,A,I){let $=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=i.TEXTURE_3D);let V=Ye(_,A),ie=A.source;t.bindTexture($,_.__webglTexture,i.TEXTURE0+I);let K=n.get(ie);if(ie.version!==K.__version||V===!0){if(t.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ge=ut.getPrimaries(ut.workingColorSpace),Le=A.colorSpace===li?null:ut.getPrimaries(A.colorSpace),Qe=A.colorSpace===li||ge===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let C=M(A.image,!1,s.maxTextureSize);C=Z(A,C);let H=r.convert(A.format,A.colorSpace),T=r.convert(A.type),W=E(A.internalFormat,H,T,A.normalized,A.colorSpace,A.isVideoTexture);Xe($,A);let k,he=A.mipmaps,ue=A.isVideoTexture!==!0,fe=K.__version===void 0||V===!0,Te=ie.dataReady,Ve=w(A,C);if(A.isDepthTexture)W=v(A.format===oi,A.type),fe&&(ue?t.texStorage2D(i.TEXTURE_2D,1,W,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,W,C.width,C.height,0,H,T,null));else if(A.isDataTexture)if(he.length>0){ue&&fe&&t.texStorage2D(i.TEXTURE_2D,Ve,W,he[0].width,he[0].height);for(let ge=0,Le=he.length;ge<Le;ge++)k=he[ge],ue?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,k.width,k.height,H,T,k.data):t.texImage2D(i.TEXTURE_2D,ge,W,k.width,k.height,0,H,T,k.data);A.generateMipmaps=!1}else ue?(fe&&t.texStorage2D(i.TEXTURE_2D,Ve,W,C.width,C.height),Te&&_e(A,C,H,T)):t.texImage2D(i.TEXTURE_2D,0,W,C.width,C.height,0,H,T,C.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ue&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,W,he[0].width,he[0].height,C.depth);for(let ge=0,Le=he.length;ge<Le;ge++)if(k=he[ge],A.format!==In)if(H!==null)if(ue){if(Te)if(A.layerUpdates.size>0){let Qe=Bc(k.width,k.height,A.format,A.type);for(let Me of A.layerUpdates){let at=k.data.subarray(Me*Qe/k.data.BYTES_PER_ELEMENT,(Me+1)*Qe/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Me,k.width,k.height,1,H,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,k.width,k.height,C.depth,H,k.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,W,k.width,k.height,C.depth,0,k.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,k.width,k.height,C.depth,H,T,k.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,W,k.width,k.height,C.depth,0,H,T,k.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ue&&fe&&t.texStorage2D(i.TEXTURE_2D,Ve,W,he[0].width,he[0].height);for(let ge=0,Le=he.length;ge<Le;ge++)k=he[ge],A.format!==In?H!==null?ue?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,k.width,k.height,H,k.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,W,k.width,k.height,0,k.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,k.width,k.height,H,T,k.data):t.texImage2D(i.TEXTURE_2D,ge,W,k.width,k.height,0,H,T,k.data)}else if(A.isDataArrayTexture)if(ue){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,W,C.width,C.height,C.depth),Te)if(A.layerUpdates.size>0){let ge=Bc(C.width,C.height,A.format,A.type);for(let Le of A.layerUpdates){let Qe=C.data.subarray(Le*ge/C.data.BYTES_PER_ELEMENT,(Le+1)*ge/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,C.width,C.height,1,H,T,Qe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,H,T,C.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,C.width,C.height,C.depth,0,H,T,C.data);else if(A.isData3DTexture)ue?(fe&&t.texStorage3D(i.TEXTURE_3D,Ve,W,C.width,C.height,C.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,H,T,C.data)):t.texImage3D(i.TEXTURE_3D,0,W,C.width,C.height,C.depth,0,H,T,C.data);else if(A.isFramebufferTexture){if(fe)if(ue)t.texStorage2D(i.TEXTURE_2D,Ve,W,C.width,C.height);else{let ge=C.width,Le=C.height;for(let Qe=0;Qe<Ve;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,W,ge,Le,0,H,T,null),ge>>=1,Le>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),C.parentNode!==ge){ge.appendChild(C),f.add(A),ge.onpaint=Le=>{let Qe=Le.changedElements;for(let Me of f)Qe.includes(Me.image)&&(Me.needsUpdate=!0)},ge.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,C);else{let Qe=i.RGBA,Me=i.RGBA,at=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Me,at,C)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ue&&fe){let ge=G(he[0]);t.texStorage2D(i.TEXTURE_2D,Ve,W,ge.width,ge.height)}for(let ge=0,Le=he.length;ge<Le;ge++)k=he[ge],ue?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,H,T,k):t.texImage2D(i.TEXTURE_2D,ge,W,H,T,k);A.generateMipmaps=!1}else if(ue){if(fe){let ge=G(C);t.texStorage2D(i.TEXTURE_2D,Ve,W,ge.width,ge.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,H,T,C)}else t.texImage2D(i.TEXTURE_2D,0,W,H,T,C);b(A)&&A.mipmapsAutoUpdate===!0&&y($),K.__version=ie.version,A.onUpdate&&A.onUpdate(A)}_.__version=A.version}function Pe(_,A,I){if(A.image.length!==6)return;let $=Ye(_,A),V=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+I);let ie=n.get(V);if(V.version!==ie.__version||$===!0){t.activeTexture(i.TEXTURE0+I);let K=ut.getPrimaries(ut.workingColorSpace),X=A.colorSpace===li?null:ut.getPrimaries(A.colorSpace),C=A.colorSpace===li||K===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);let H=A.isCompressedTexture||A.image[0].isCompressedTexture,T=A.image[0]&&A.image[0].isDataTexture,W=[];for(let Me=0;Me<6;Me++)!H&&!T?W[Me]=M(A.image[Me],!0,s.maxCubemapSize):W[Me]=T?A.image[Me].image:A.image[Me],W[Me]=Z(A,W[Me]);let k=W[0],he=r.convert(A.format,A.colorSpace),ue=r.convert(A.type),fe=E(A.internalFormat,he,ue,A.normalized,A.colorSpace),Te=A.isVideoTexture!==!0,Ve=ie.__version===void 0||$===!0,ge=V.dataReady,Le=w(A,k);Xe(i.TEXTURE_CUBE_MAP,A);let Qe;if(A.isDepthTexture){if(fe=v(A.format===oi,A.type),Ve)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,k.width,k.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,k.width,k.height,0,he,ue,null)}else if(H){Te&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,fe,k.width,k.height);for(let Me=0;Me<6;Me++){Qe=W[Me].mipmaps;for(let at=0;at<Qe.length;at++){let it=Qe[at];A.format!==In?he!==null?Te?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,at,0,0,it.width,it.height,he,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,at,fe,it.width,it.height,0,it.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,at,0,0,it.width,it.height,he,ue,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,at,fe,it.width,it.height,0,he,ue,it.data)}}}else{if(Qe=A.mipmaps,Te&&Ve){Qe.length>0&&Le++;let Me=G(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,fe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(T){Te?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,W[Me].width,W[Me].height,he,ue,W[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,W[Me].width,W[Me].height,0,he,ue,W[Me].data);for(let at=0;at<Qe.length;at++){let Mn=Qe[at].image[Me].image;Te?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,at+1,0,0,Mn.width,Mn.height,he,ue,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,at+1,fe,Mn.width,Mn.height,0,he,ue,Mn.data)}}else{Te?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,he,ue,W[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,he,ue,W[Me]);for(let at=0;at<Qe.length;at++){let it=Qe[at];Te?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,at+1,0,0,he,ue,it.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,at+1,fe,he,ue,it.image[Me])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ie.__version=V.version,A.onUpdate&&A.onUpdate(A)}_.__version=A.version}function J(_,A,I,$,V,ie){let K=r.convert(I.format,I.colorSpace),X=r.convert(I.type),C=E(I.internalFormat,K,X,I.normalized,I.colorSpace),H=n.get(A),T=n.get(I);if(T.__renderTarget=A,!H.__hasExternalTextures){let W=Math.max(1,A.width>>ie),k=Math.max(1,A.height>>ie);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,ie,C,W,k,A.depth,0,K,X,null):t.texImage2D(V,ie,C,W,k,0,K,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,V,T.__webglTexture,0,qe(A)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,V,T.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(_,A,I){if(i.bindRenderbuffer(i.RENDERBUFFER,_),A.depthBuffer){let $=A.depthTexture,V=$&&$.isDepthTexture?$.type:null,ie=v(A.stencilBuffer,V),K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(A),ie,A.width,A.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(A),ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,_)}else{let $=A.textures;for(let V=0;V<$.length;V++){let ie=$[V],K=r.convert(ie.format,ie.colorSpace),X=r.convert(ie.type),C=E(ie.internalFormat,K,X,ie.normalized,ie.colorSpace);ye(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(A),C,A.width,A.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(A),C,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,C,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(_,A,I){let $=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=n.get(A.depthTexture);V.__renderTarget=A;let ie=$?A.depthTexture.image[0]:A.depthTexture.image;(!V.__webglTexture||ie.width!==A.width||ie.height!==A.height)&&(ie.width=A.width,ie.height=A.height,A.depthTexture.needsUpdate=!0),$?Ae(A.depthTexture,0):xe(A.depthTexture,0);let K=V.__webglTexture,X=qe(A),C=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,H=A.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ti)ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,C,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,H,C,K,0);else if(A.depthTexture.format===oi)ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,C,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,H,C,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(_){let A=n.get(_),I=_.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==_.depthTexture){let $=_.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let V=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",V)};$.addEventListener("dispose",V),A.__depthDisposeCallback=V}A.__boundDepthTexture=$}if(_.depthTexture&&!A.__autoAllocateDepthBuffer)if(I)for(let $=0;$<6;$++)pe(A.__webglFramebuffer[$],_,$);else _.texture.mipmaps.length>0?pe(A.__webglFramebuffer[0],_,0):pe(A.__webglFramebuffer,_,0);else if(I){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=i.createRenderbuffer(),ae(A.__webglDepthbuffer[$],_,!1);else{let V=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,ie)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ae(A.__webglDepthbuffer,_,!1);else{let V=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(_,A,I){let $=n.get(_);A!==void 0&&J($.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&me(_)}function Ce(_){let A=_.texture,I=n.get(_),$=n.get(A);_.addEventListener("dispose",O),z(_);let V=_.textures,ie=_.isWebGLCubeRenderTarget===!0,K=V.length>1;if(K||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=A.version,a.memory.textures++),ie){I.__webglFramebuffer=[];for(let X=0;X<6;X++)if(A.mipmaps.length>0){I.__webglFramebuffer[X]=[];for(let C=0;C<A.mipmaps.length;C++)I.__webglFramebuffer[X][C]=i.createFramebuffer()}else I.__webglFramebuffer[X]=i.createFramebuffer()}else{if(A.mipmaps.length>0){I.__webglFramebuffer=[];for(let X=0;X<A.mipmaps.length;X++)I.__webglFramebuffer[X]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(K)for(let X=0,C=V.length;X<C;X++){let H=n.get(V[X]);H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&ye(_)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let X=0;X<V.length;X++){let C=V[X];I.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[X]);let H=r.convert(C.format,C.colorSpace),T=r.convert(C.type),W=E(C.internalFormat,H,T,C.normalized,C.colorSpace,_.isXRRenderTarget===!0),k=qe(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,W,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,I.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(I.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,A);for(let X=0;X<6;X++)if(A.mipmaps.length>0)for(let C=0;C<A.mipmaps.length;C++)J(I.__webglFramebuffer[X][C],_,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,C);else J(I.__webglFramebuffer[X],_,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);b(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(K){for(let X=0,C=V.length;X<C;X++){let H=V[X],T=n.get(H),W=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(W=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,T.__webglTexture),Xe(W,H),J(I.__webglFramebuffer,_,H,i.COLOR_ATTACHMENT0+X,W,0),b(H)&&y(W)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(X=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,$.__webglTexture),Xe(X,A),A.mipmaps.length>0)for(let C=0;C<A.mipmaps.length;C++)J(I.__webglFramebuffer[C],_,A,i.COLOR_ATTACHMENT0,X,C);else J(I.__webglFramebuffer,_,A,i.COLOR_ATTACHMENT0,X,0);b(A)?y(X):A.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&me(_)}function B(_){let A=_.textures;for(let I=0,$=A.length;I<$;I++){let V=A[I];if(b(V)&&V.mipmapsAutoUpdate===!0){let ie=P(_),K=n.get(V).__webglTexture;t.bindTexture(ie,K),y(ie),t.unbindTexture()}}}let Ze=[];function ze(_){if(_.samples>0){if(ye(_)===!1){let A=_.textures,I=_.width,$=_.height,V=i.COLOR_BUFFER_BIT,ie=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(_),X=A.length>1;if(X)for(let H=0;H<A.length;H++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let H=0;H<A.length;H++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[H]);let T=n.get(A[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,I,$,0,0,I,$,V,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+H),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Ze.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let H=0;H<A.length;H++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,K.__webglColorRenderbuffer[H]);let T=n.get(A[H]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,T,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&l){let A=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function qe(_){return Math.min(s.maxSamples,_.samples)}function ye(_){let A=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function F(_){let A=a.render.frame;h.get(_)!==A&&(h.set(_,A),_.update())}function Z(_,A){let I=_.colorSpace,$=_.format,V=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||I!==sr&&I!==li&&(ut.getTransfer(I)===vt?($!==In||V!==mn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",I)),A}function G(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=le,this.getTextureUnits=oe,this.setTextureUnits=De,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=Se,this.setTextureCube=Ae,this.rebindTextures=be,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ye,this.dispose=q}function hv(i,e){function t(n,s=li){let r,a=ut.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dc)return i.BYTE;if(n===pc)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===vc)return i.RGB;if(n===In)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===Mo)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===So)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===Ir||n===Dr||n===Br||n===Lr)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===Eo||n===To||n===Co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Ro||n===Io||n===Do||n===Bo||n===Fr||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Ro)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Do)return r.COMPRESSED_R11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fo||n===No||n===Uo||n===Oo||n===zo||n===Ho||n===Go||n===ko||n===Vo||n===Wo||n===Qo||n===Xo||n===Yo||n===qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Zo||n===Ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===jo||n===Nr||n===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:uv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new _t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new kc,g={},M=t.getContextAttributes(),b=null,y=null,P=[],E=[],v=new we,w=null,z=null,R=new Qt;R.viewport=new pt;let L=new Qt;L.viewport=new pt;let O=[R,L],Y=new mo,D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let xe=P[te];return xe===void 0&&(xe=new Ms,P[te]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(te){let xe=P[te];return xe===void 0&&(xe=new Ms,P[te]=xe),xe.getGripSpace()},this.getHand=function(te){let xe=P[te];return xe===void 0&&(xe=new Ms,P[te]=xe),xe.getHandSpace()};function se(te){let xe=E.indexOf(te.inputSource);if(xe===-1)return;let Ee=P[xe];Ee!==void 0&&(Ee.update(te.inputSource,te.frame,c||a),Ee.dispatchEvent({type:te.type,data:te.inputSource}))}function Q(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",de);for(let te=0;te<P.length;te++){let xe=E[te];xe!==null&&(E[te]=null,P[te].disconnect(xe))}D=null,q=null,m.reset();for(let te in g)delete g[te];if(e.setRenderTarget(b),d=null,u=null,f=null,s=null,y=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),z!==null){let te=z.camera;te.fov=z.fov,te.zoom=z.zoom,te.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",de),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Se=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=M.stencil?oi:ti,Se=M.stencil?ki:Cn);let Re={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new en(u.textureWidth,u.textureHeight,{format:In,type:mn,depthTexture:new si(u.textureWidth,u.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new en(d.framebufferWidth,d.framebufferHeight,{format:In,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(te){for(let xe=0;xe<te.removed.length;xe++){let Ee=te.removed[xe],Se=E.indexOf(Ee);Se>=0&&(E[Se]=null,P[Se].disconnect(Ee))}for(let xe=0;xe<te.added.length;xe++){let Ee=te.added[xe],Se=E.indexOf(Ee);if(Se===-1){for(let Re=0;Re<P.length;Re++)if(Re>=E.length){E.push(Ee),Se=Re;break}else if(E[Re]===null){E[Re]=Ee,Se=Re;break}if(Se===-1)break}let Ae=P[Se];Ae&&Ae.connect(Ee)}}function ee(te,xe){xe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(xe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let xe=te.near,Ee=te.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),Y.near=L.near=R.near=xe,Y.far=L.far=R.far=Ee,(D!==Y.near||q!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),D=Y.near,q=Y.far),Y.layers.mask=te.layers.mask|6,R.layers.mask=Y.layers.mask&-5,L.layers.mask=Y.layers.mask&-3;let Se=te.parent,Ae=Y.cameras;ee(Y,Se);for(let Re=0;Re<Ae.length;Re++)ee(Ae[Re],Se);Y.projectionMatrix.copy(R.projectionMatrix),Y.projectionMatrixInverse.copy(R.projectionMatrixInverse),z===null&&te.isPerspectiveCamera&&(z={camera:te,fov:te.fov,zoom:te.zoom}),le(te,Y,Se)};function le(te,xe,Ee){Ee===null?te.matrix.copy(xe.matrixWorld):(te.matrix.copy(Ee.matrixWorld),te.matrix.invert(),te.matrix.multiply(xe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(xe.projectionMatrix),te.projectionMatrixInverse.copy(xe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=_s*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(te){return g[te]};let oe=null;function De(te,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Se=!1;Ee.length!==Y.cameras.length&&(Y.cameras.length=0,Se=!0);for(let Oe=0;Oe<Ee.length;Oe++){let Xe=Ee[Oe],Ye=null;if(d!==null)Ye=d.getViewport(Xe);else{let _e=f.getViewSubImage(u,Xe);Ye=_e.viewport,Oe===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let ce=O[Oe];ce===void 0&&(ce=new Qt,ce.layers.enable(Oe),ce.viewport=new pt,O[Oe]=ce),ce.matrix.fromArray(Xe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Xe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Oe===0&&(Y.matrix.copy(ce.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Se===!0&&Y.cameras.push(ce)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Oe=f.getDepthInformation(Ee[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Oe=0;Oe<Ee.length;Oe++){let Xe=Ee[Oe].camera;if(Xe){let Ye=g[Xe];Ye||(Ye=new mr,g[Xe]=Ye);let ce=f.getCameraImage(Xe);Ye.sourceTexture=ce}}}}for(let Ee=0;Ee<P.length;Ee++){let Se=E[Ee],Ae=P[Ee];Se!==null&&Ae!==void 0&&Ae.update(Se,xe,c||a)}oe&&oe(te,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let Fe=new lf;Fe.setAnimationLoop(De),this.setAnimationLoop=function(te){oe=te},this.dispose=function(){}}},dv=new ft,vf=new tt;vf.set(-1,0,0,0,1,0,0,0,1);function pv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Rc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mv(i,e,t,n){let s={},r={};function a(M,b){let y=b.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,b){let y=s[M.id];y===void 0&&(p(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let P=b.program;n.updateUBOMapping(M,P);let E=e.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let b=i.createBuffer(),y=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,P),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],y=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,v=y.length;E<v;E++){let w=y[E];if(Array.isArray(w))for(let z=0,R=w.length;z<R;z++)h(w[z],E,z,P);else h(w,E,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,y,P){if(u(M,b,y,P)===!0){let E=M.__offset,v=M.value;if(Array.isArray(v)){let w=0;for(let z=0;z<v.length;z++){let R=v[z],L=x(R,!0);f(R,M.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function f(M,b,y){typeof M=="number"||typeof M=="boolean"?b[y]=M:M.isMatrix3?(b[y]=M.elements[0],b[y+1]=M.elements[1],b[y+2]=M.elements[2],b[y+3]=0,b[y+4]=M.elements[3],b[y+5]=M.elements[4],b[y+6]=M.elements[5],b[y+7]=0,b[y+8]=M.elements[6],b[y+9]=M.elements[7],b[y+10]=M.elements[8],b[y+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-y),y):M.toArray(b,y)}function u(M,b,y,P){let E=M.value,v=b+"_"+y;if(Array.isArray(E)){P[v]===void 0&&(P[v]=[]);let w=P[v],z=!1;for(let R=0;R<E.length;R++)d(E[R],w,R)===!0&&(z=!0);return z}return d(E,P,v)}function d(M,b,y){if(b[y]===void 0)return typeof M=="number"||typeof M=="boolean"?b[y]=M:ArrayBuffer.isView(M)?b[y]=M.slice():b[y]=M.clone(),!0;{let P=b[y];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return b[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function p(M){let b=M.uniforms,y=0,P=16;for(let v=0,w=b.length;v<w;v++){let z=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,L=z.length;R<L;R++){let O=z[R],Y=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(b[v])||Array.isArray(O.value),q=y;for(let Q=0,de=Y.length;Q<de;Q++){let ee=Y[Q],le=x(ee,D),oe=y%P,De=oe%le.boundary,Fe=oe+De;y+=De,Fe!==0&&P-Fe<le.storage&&(y+=P-Fe),Q===0&&(q=y),y+=le.storage}let se=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new se((y-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let E=y%P;return E>0&&(y+=P-E),M.__size=y,M.__cache={},this}function x(M,b){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let b=M.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function Av(){return Wn===null&&(Wn=new Wa(gv,16,16,bi,Rn),Wn.name="DFG_LUT",Wn.minFilter=jt,Wn.magFilter=jt,Wn.wrapS=On,Wn.wrapT=On,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var sl=class{constructor(e={}){let{canvas:t=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([wo,So,Mo]),g=new Set([mn,Cn,Us,ki,_o,yo]),M=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},P=null,E=null,v=[],w=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,Y=null,D=null,q=null;this._outputColorSpace=bt;let se=0,Q=0,de=null,ee=-1,le=null,oe=new pt,De=new pt,Fe=null,te=new je(0),xe=0,Ee=t.width,Se=t.height,Ae=1,Re=null,nt=null,Oe=new pt(0,0,Ee,Se),Xe=new pt(0,0,Ee,Se),Ye=!1,ce=new Li,_e=new Qa,ve=!1,Pe=!1,J=new ft,ae=new N,pe=new pt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ce(){return de===null?Ae:1}let B=n;function Ze(S,U){return t.getContext(S,U)}let ze,qe,ye,F,Z,G,_,A,I,$,V,ie,K,X,C,H,T,W,k,he,ue,fe,Te;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),B===null){let U="webgl2";if(B=Ze(U,S),B===null)throw Ze(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(S){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),et("WebGLRenderer: "+S.message),S}function Ve(){ze=new C0(B),ze.init(),ue=new hv(B,ze),qe=new A0(B,ze,e,ue),ye=new lv(B,ze),qe.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),Y=B.createFramebuffer(),D=B.createFramebuffer(),q=B.createFramebuffer(),F=new I0(B),Z=new qA,G=new cv(B,ze,ye,Z,qe,ue,F),_=new T0(R),A=new Bp(B),fe=new m0(B,A),I=new P0(B,A,F,fe),$=new B0(B,I,A,fe,F),W=new D0(B,qe,G),C=new v0(Z),V=new YA(R,_,ze,qe,fe,C),ie=new pv(R,Z),K=new ZA,X=new nv(ze),T=new p0(R,_,ye,$,p,l),H=new ov(R,$,qe),Te=new mv(B,F,qe,ye),k=new g0(B,ze,F),he=new R0(B,ze,F),F.programs=V.programs,R.capabilities=qe,R.extensions=ze,R.properties=Z,R.renderLists=K,R.shadowMap=H,R.state=ye,R.info=F}x!==mn&&(z=new F0(x,t.width,t.height,o,s,r));let ge=new Vc(R,B);this.xr=ge,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=ze.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ze.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(S){S!==void 0&&(Ae=S,this.setSize(Ee,Se,!1))},this.getSize=function(S){return S.set(Ee,Se)},this.setSize=function(S,U,re=!0){if(ge.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=S,Se=U,t.width=Math.floor(S*Ae),t.height=Math.floor(U*Ae),re===!0&&(t.style.width=S+"px",t.style.height=U+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Ee*Ae,Se*Ae).floor()},this.setDrawingBufferSize=function(S,U,re){Ee=S,Se=U,Ae=re,t.width=Math.floor(S*re),t.height=Math.floor(U*re),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===mn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(oe)},this.getViewport=function(S){return S.copy(Oe)},this.setViewport=function(S,U,re,j){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,U,re,j),ye.viewport(oe.copy(Oe).multiplyScalar(Ce()).round())},this.getScissor=function(S){return S.copy(Xe)},this.setScissor=function(S,U,re,j){S.isVector4?Xe.set(S.x,S.y,S.z,S.w):Xe.set(S,U,re,j),ye.scissor(De.copy(Xe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(S){ye.setScissorTest(Ye=S)},this.setOpaqueSort=function(S){Re=S},this.setTransparentSort=function(S){nt=S},this.getClearColor=function(S){return S.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,re=!0){let j=0;if(S){let ne=!1;if(de!==null){let Be=de.texture.format;ne=m.has(Be)}if(ne){let Be=de.texture.type,He=g.has(Be),Ie=T.getClearColor(),Ue=T.getClearAlpha(),We=Ie.r,st=Ie.g,ct=Ie.b;He?(M[0]=We,M[1]=st,M[2]=ct,M[3]=Ue,B.clearBufferuiv(B.COLOR,0,M)):(b[0]=We,b[1]=st,b[2]=ct,b[3]=Ue,B.clearBufferiv(B.COLOR,0,b))}else j|=B.COLOR_BUFFER_BIT}U&&(j|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),T.dispose(),K.dispose(),X.dispose(),G.dispose(),Z.dispose(),_.dispose(),$.dispose(),I.dispose(),fe.dispose(),Te.dispose(),V.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ei),ge.removeEventListener("sessionend",ea),an.stop()};function Le(S){S.preventDefault(),bc("WebGLRenderer: Context Lost."),L=!0}function Qe(){bc("WebGLRenderer: Context Restored."),L=!1;let S=F.autoReset,U=H.enabled,re=H.autoUpdate,j=H.needsUpdate,ne=H.type;Ve(),F.autoReset=S,H.enabled=U,H.autoUpdate=re,H.needsUpdate=j,H.type=ne}function Me(S){et("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function at(S){let U=S.target;U.removeEventListener("dispose",at),it(U)}function it(S){Mn(S),Z.remove(S)}function Mn(S){let U=Z.get(S).programs;U!==void 0&&(U.forEach(function(re){V.releaseProgram(re)}),S.isShaderMaterial&&V.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,re,j,ne,Be){U===null&&(U=me);let He=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ie=td(S,U,re,j,ne);ye.setMaterial(j,He);let Ue=re.index,We=1;if(j.wireframe===!0){if(Ue=I.getWireframeAttribute(re),Ue===void 0)return;We=2}let st=re.drawRange,ct=re.attributes.position,Ge=st.start*We,ht=(st.start+st.count)*We;Be!==null&&(Ge=Math.max(Ge,Be.start*We),ht=Math.min(ht,(Be.start+Be.count)*We)),Ue!==null?(Ge=Math.max(Ge,0),ht=Math.min(ht,Ue.count)):ct!=null&&(Ge=Math.max(Ge,0),ht=Math.min(ht,ct.count));let Pt=ht-Ge;if(Pt<0||Pt===1/0)return;fe.setup(ne,j,Ie,re,Ue);let yt,xt=k;if(Ue!==null&&(yt=A.get(Ue),xt=he,xt.setIndex(yt)),ne.isMesh)j.wireframe===!0?(ye.setLineWidth(j.wireframeLinewidth*Ce()),xt.setMode(B.LINES)):xt.setMode(B.TRIANGLES);else if(ne.isLine){let Gt=j.linewidth;Gt===void 0&&(Gt=1),ye.setLineWidth(Gt*Ce()),ne.isLineSegments?xt.setMode(B.LINES):ne.isLineLoop?xt.setMode(B.LINE_LOOP):xt.setMode(B.LINE_STRIP)}else ne.isPoints?xt.setMode(B.POINTS):ne.isSprite&&xt.setMode(B.TRIANGLES);if(ne.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))xt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Gt=ne._multiDrawStarts,ke=ne._multiDrawCounts,$t=ne._multiDrawCount,gt=Ue?A.get(Ue).bytesPerElement:1,Ti=Z.get(j).currentProgram.getUniforms();for(let kt=0;kt<$t;kt++)Ti.setValue(B,"_gl_DrawID",kt),xt.render(Gt[kt]/gt,ke[kt])}else if(ne.isInstancedMesh)xt.renderInstances(Ge,Pt,ne.count);else if(re.isInstancedBufferGeometry){let Gt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ke=Math.min(re.instanceCount,Gt);xt.renderInstances(Ge,Pt,ke)}else xt.render(Ge,Pt)};function Yn(S,U,re,j){O!==null&&S.isNodeMaterial&&O.setObject(j,S),ve===!0&&C.setState(S,re,!1),S.transparent===!0&&S.side===Ct&&S.forceSinglePass===!1?(S.side=tn,S.needsUpdate=!0,Nn(S,U,j),S.side=wi,S.needsUpdate=!0,Nn(S,U,j),S.side=Ct):Nn(S,U,j)}this.compile=function(S,U,re=null){re===null&&(re=S),O!==null&&O.renderStart(S,U,re),E=X.get(re),E.init(U),w.push(E),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(U.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),S!==re&&S.traverseVisible(function(ne){ne.isLight&&ne.layers.test(U.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Pe=this.localClippingEnabled,ve=C.init(this.clippingPlanes,Pe),ve===!0&&C.setGlobalState(this.clippingPlanes,U),O!==null&&H.render(E.state.shadowsArray,re,U);let j=new Set;return S.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Be=ne.material;if(Be)if(Array.isArray(Be))for(let He=0;He<Be.length;He++){let Ie=Be[He];Yn(Ie,re,U,ne),j.add(Ie)}else Yn(Be,re,U,ne),j.add(Be)}),E=w.pop(),O!==null&&O.renderEnd(),j},this.compileAsync=function(S,U,re=null){let j=this.compile(S,U,re);return new Promise(ne=>{function Be(){if(j.forEach(function(He){let Ue=Z.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&j.delete(He)}),j.size===0){ne(S);return}setTimeout(Be,10)}ze.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Ki=null;function jr(S){Ki&&Ki(S)}function Ei(){an.stop()}function ea(){an.start()}let an=new lf;an.setAnimationLoop(jr),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(S){Ki=S,ge.setAnimationLoop(S),S===null?an.stop():an.start()},ge.addEventListener("sessionstart",Ei),ge.addEventListener("sessionend",ea),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(S,U);let re=ge.enabled===!0&&ge.isPresenting===!0,j=z!==null&&(de===null||re)&&z.begin(R,de);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(U),U=ge.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,U,de),E=X.get(S,w.length),E.init(U),E.state.textureUnits=G.getTextureUnits(),w.push(E),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?_e.setFromArrayCamera(U):ce.setFromProjectionMatrix(J,vn,U.reversedDepth),Pe=this.localClippingEnabled,ve=C.init(this.clippingPlanes,Pe),P=K.get(S,v.length),P.init(),v.push(P),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let He=R.xr.getDepthSensingMesh();He!==null&&Kt(He,U,-1/0,R.sortObjects)}Kt(S,U,0,R.sortObjects),P.finish(),O!==null&&O.updateLights(E.state.lightsArray),R.sortObjects===!0&&P.sort(Re,nt),be=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,be&&T.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),ve===!0&&C.beginShadows();let ne=E.state.shadowsArray;if(H.render(ne,S,U),ve===!0&&C.endShadows(),(j&&z.hasRenderPass())===!1){let He=P.opaque,Ie=P.transmissive;if(E.setupLights(),U.isArrayCamera){let Ue=U.cameras;if(Ie.length>0)for(let We=0,st=Ue.length;We<st;We++){let ct=Ue[We];$i(He,Ie,S,ct)}be&&T.render(S);for(let We=0,st=Ue.length;We<st;We++){let ct=Ue[We];Qs(P,S,ct,ct.viewport)}}else Ie.length>0&&$i(He,Ie,S,U),be&&T.render(S),Qs(P,S,U)}de!==null&&Q===0&&(G.updateMultisampleRenderTarget(de),G.updateRenderTargetMipmap(de)),j&&z.end(R),S.isScene===!0&&S.onAfterRender(R,S,U),fe.resetDefaultState(),ee=-1,le=null,w.pop(),w.length>0?(E=w[w.length-1],G.setTextureUnits(E.state.textureUnits),ve===!0&&C.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,O!==null&&O.renderEnd()};function Kt(S,U,re,j){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)re=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let He=U.isArrayCamera?_e:ce;if(!S.frustumCulled||S.intersectsFrustum(He)){j&&pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(J);let Ie=$.update(S),Ue=S.material;Ue.visible&&P.push(S,Ie,Ue,re,pe.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let He=U.isArrayCamera?_e:ce;if(!S.frustumCulled||S.intersectsFrustum(He)){let Ie=$.update(S),Ue=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),pe.copy(S.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),pe.copy(Ie.boundingSphere.center)),pe.applyMatrix4(S.matrixWorld).applyMatrix4(J)),Array.isArray(Ue)){let We=Ie.groups;for(let st=0,ct=We.length;st<ct;st++){let Ge=We[st],ht=Ue[Ge.materialIndex];ht&&ht.visible&&P.push(S,Ie,ht,re,pe.z,Ge,U)}}else Ue.visible&&P.push(S,Ie,Ue,re,pe.z,null,U)}}}let Be=S.children;for(let He=0,Ie=Be.length;He<Ie;He++)Kt(Be[He],U,re,j)}function Qs(S,U,re,j){let{opaque:ne,transmissive:Be,transparent:He}=S;E.setupLightsView(re),ve===!0&&C.setGlobalState(R.clippingPlanes,re),j&&ye.viewport(oe.copy(j)),ne.length>0&&ji(ne,U,re),Be.length>0&&ji(Be,U,re),He.length>0&&ji(He,U,re),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function $i(S,U,re,j){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){let Ge=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new en(1,1,{generateMipmaps:!0,type:Ge?Rn:mn,minFilter:ai,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Be=E.state.transmissionRenderTarget[j.id],He=j.viewport||oe;Be.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);let Ie=R.getRenderTarget(),Ue=R.getActiveCubeFace(),We=R.getActiveMipmapLevel();R.setRenderTarget(Be),R.getClearColor(te),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),be&&T.render(re);let st=R.toneMapping;R.toneMapping=Vn;let ct=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),ve===!0&&C.setGlobalState(R.clippingPlanes,j),ji(S,re,j),G.updateMultisampleRenderTarget(Be),G.updateRenderTargetMipmap(Be),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ht=0,Pt=U.length;ht<Pt;ht++){let yt=U[ht],{object:xt,geometry:Gt,material:ke,group:$t}=yt;if(ke.side===Ct&&xt.layers.test(j.layers)){let gt=ke.side;ke.side=tn,ke.needsUpdate=!0,es(xt,re,j,Gt,ke,$t),ke.side=gt,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(G.updateMultisampleRenderTarget(Be),G.updateRenderTargetMipmap(Be))}R.setRenderTarget(Ie,Ue,We),R.setClearColor(te,xe),ct!==void 0&&(j.viewport=ct),R.toneMapping=st}function ji(S,U,re){let j=U.isScene===!0?U.overrideMaterial:null;for(let ne=0,Be=S.length;ne<Be;ne++){let He=S[ne],{object:Ie,geometry:Ue,group:We}=He,st=He.material;st.allowOverride===!0&&j!==null&&(st=j),Ie.layers.test(re.layers)&&es(Ie,U,re,Ue,st,We)}}function es(S,U,re,j,ne,Be){O!==null&&ne.isNodeMaterial&&O.setObject(S,ne),S.onBeforeRender(R,U,re,j,ne,Be),S.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),ne.onBeforeRender(R,U,re,j,S,Be),ne.transparent===!0&&ne.side===Ct&&ne.forceSinglePass===!1?(ne.side=tn,ne.needsUpdate=!0,R.renderBufferDirect(re,U,j,ne,S,Be),ne.side=wi,ne.needsUpdate=!0,R.renderBufferDirect(re,U,j,ne,S,Be),ne.side=Ct):R.renderBufferDirect(re,U,j,ne,S,Be),S.onAfterRender(R,U,re,j,ne,Be)}function ts(S){let U=0;for(let re of S)re.texture!==null&&U++;return U}function Nn(S,U,re){U.isScene!==!0&&(U=me);let j=Z.get(S),ne=E.state.lights,Be=E.state.shadowsArray,He=ne.state.version,Ie=V.getParameters(S,ne.state,Be,U,re,E.state.lightProbeGridArray),Ue=V.getProgramCacheKey(Ie),We=j.programs;j.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,j.fog=U.fog;let st=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;j.envMap=_.get(S.envMap||j.environment,st),j.envMapRotation=j.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,We===void 0&&(S.addEventListener("dispose",at),We=new Map,j.programs=We,j.programVariants=new Map);let ct=We.get(Ue);if(ct!==void 0){if(j.currentProgram===ct&&j.lightsStateVersion===He)return ch(S,Ie),ct}else Ie.uniforms=V.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,re,Ie),S.onBeforeCompile(Ie,R),ct=V.acquireProgram(Ie,Ue),We.set(Ue,ct),j.uniforms=Ie.uniforms;let Ge=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=C.uniform),ch(S,Ie),j.needsLights=id(S),j.lightsStateVersion=He,j.needsLights&&(Ge.ambientLightColor.value=ne.state.ambient,Ge.lightProbe.value=ne.state.probe,Ge.sunLights.value=ne.state.sun,Ge.sunLightShadows.value=ne.state.sunShadow,Ge.directionalLights.value=ne.state.directional,Ge.directionalLightShadows.value=ne.state.directionalShadow,Ge.spotLights.value=ne.state.spot,Ge.spotLightShadows.value=ne.state.spotShadow,Ge.rectAreaLights.value=ne.state.rectArea,Ge.ltc_1.value=ne.state.rectAreaLTC1,Ge.ltc_2.value=ne.state.rectAreaLTC2,Ge.pointLights.value=ne.state.point,Ge.pointLightShadows.value=ne.state.pointShadow,Ge.hemisphereLights.value=ne.state.hemi,Ge.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ge.sunShadowCascade.value=ne.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ne.state.spotLightMatrix,Ge.spotLightMap.value=ne.state.spotLightMap,Ge.pointShadowMatrix.value=ne.state.pointShadowMatrix),j.numLightProbeGrids=ts(E.state.lightProbeGridArray),j.currentProgram=ct,j.uniformsList=null,ct}function ta(S,U,re,j,ne){let Be=Z.get(S),He=Be.currentProgram.id+","+j+","+ne,Ie=Be.programVariants.get(He);return Ie===void 0?(Ie=Nn(S,U,re),Be.programVariants.set(He,Ie)):(Be.currentProgram=Ie,Be.uniformsList=null,Be.outputColorSpace=j,Be.toneMapping=ne),Ie}function lh(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Os.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function ch(S,U){let re=Z.get(S);re.outputColorSpace=U.outputColorSpace,re.batching=U.batching,re.batchingColor=U.batchingColor,re.instancing=U.instancing,re.instancingColor=U.instancingColor,re.instancingMorph=U.instancingMorph,re.skinning=U.skinning,re.morphTargets=U.morphTargets,re.morphNormals=U.morphNormals,re.morphColors=U.morphColors,re.morphTargetsCount=U.morphTargetsCount,re.numClippingPlanes=U.numClippingPlanes,re.numIntersection=U.numClipIntersection,re.vertexAlphas=U.vertexAlphas,re.vertexTangents=U.vertexTangents,re.toneMapping=U.toneMapping}function td(S,U,re,j,ne){U.isScene!==!0&&(U=me),G.resetTextureUnits();let Be=U.fog,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?U.environment:null,Ie=de===null?R.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ut.workingColorSpace,Ue=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,We=_.get(j.envMap||He,Ue),st=j.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ct=!!re.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!re.morphAttributes.position,ht=!!re.morphAttributes.normal,Pt=!!re.morphAttributes.color,yt=Vn;j.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(yt=R.toneMapping);let xt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Gt=xt!==void 0?xt.length:0,ke=Z.get(j),$t=E.state.lights;if(ve===!0&&(Pe===!0||S!==le)){let wt=S===le&&j.id===ee;C.setState(j,S,wt)}let gt=!1,Ti=!1;j.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==$t.state.version||ne.isBatchedMesh&&ke.batching===!1||!ne.isBatchedMesh&&ke.batching===!0||ne.isBatchedMesh&&ke.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&ke.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&ke.instancing===!1||!ne.isInstancedMesh&&ke.instancing===!0||ne.isSkinnedMesh&&ke.skinning===!1||!ne.isSkinnedMesh&&ke.skinning===!0||ne.isInstancedMesh&&ke.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ke.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&ke.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&ke.instancingMorph===!1&&ne.morphTexture!==null||ke.envMap!==We||j.fog===!0&&ke.fog!==Be||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==C.numPlanes||ke.numIntersection!==C.numIntersection)||ke.vertexAlphas!==st||ke.vertexTangents!==ct||ke.morphTargets!==Ge||ke.morphNormals!==ht||ke.morphColors!==Pt||ke.morphTargetsCount!==Gt||ke.numLightProbeGrids!==ts(E.state.lightProbeGridArray)?gt=!0:(ke.outputColorSpace!==Ie||ke.toneMapping!==yt)&&(Ti=!0):(gt=!0,ke.__version=j.version);let kt=ke.currentProgram;(gt===!0||Ti===!0)&&(kt=Ti===!0?ta(j,U,ne,Ie,yt):Nn(j,U,ne),O&&j.isNodeMaterial&&O.onUpdateProgram(j,kt,ke));let na=!1,fi=!1,Ci=!1,mt=kt.getUniforms(),Ot=ke.uniforms;if(ye.useProgram(kt.program)&&(na=!0,fi=!0,Ci=!0),j.id!==ee&&(ee=j.id,fi=!0),na||le!==S){ye.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(B,"projectionMatrix",S.projectionMatrix),mt.setValue(B,"viewMatrix",S.matrixWorldInverse);let Ft=mt.map.cameraPosition;Ft!==void 0&&Ft.setValue(B,ae.setFromMatrixPosition(S.matrixWorld)),qe.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&mt.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),le!==S&&(le=S,fi=!0,Ci=!0)}if(ke.needsLights&&($t.state.sunShadowMap.length>0&&mt.setValue(B,"sunShadowMap",$t.state.sunShadowMap,G),$t.state.directionalShadowMap.length>0&&mt.setValue(B,"directionalShadowMap",$t.state.directionalShadowMap,G),$t.state.spotShadowMap.length>0&&mt.setValue(B,"spotShadowMap",$t.state.spotShadowMap,G),$t.state.pointShadowMap.length>0&&mt.setValue(B,"pointShadowMap",$t.state.pointShadowMap,G)),ne.isSkinnedMesh){mt.setOptional(B,ne,"bindMatrix"),mt.setOptional(B,ne,"bindMatrixInverse");let wt=ne.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),mt.setValue(B,"boneTexture",wt.boneTexture,G))}ne.isBatchedMesh&&(mt.setOptional(B,ne,"batchingTexture"),mt.setValue(B,"batchingTexture",ne._matricesTexture,G),mt.setOptional(B,ne,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",ne._indirectTexture,G),mt.setOptional(B,ne,"batchingColorTexture"),ne._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",ne._colorsTexture,G));let Sn=re.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&W.update(ne,re,kt),(fi||ke.receiveShadow!==ne.receiveShadow)&&(ke.receiveShadow=ne.receiveShadow,mt.setValue(B,"receiveShadow",ne.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&U.environment!==null&&(Ot.envMapIntensity.value=U.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Av()),fi){if(mt.setValue(B,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&nd(Ot,Ci),Be&&j.fog===!0&&ie.refreshFogUniforms(Ot,Be),ie.refreshMaterialUniforms(Ot,j,Ae,Se,E.state.transmissionRenderTarget[S.id]),ke.needsLights&&ke.numLightProbeGrids>0){let wt=y,Ft=0;for(let qn of E.state.lightProbeGridArray)qn.texture!==null&&(wt.textures[Ft]=qn.texture,wt.min[Ft]=qn.boundingBox.min,wt.max[Ft]=qn.boundingBox.max,wt.resolution[Ft]=qn.resolution,Ft++);for(let qn in wt)wt[qn].length=Ft;Ot.probesSH.value=wt.textures,Ot.probesMin.value=wt.min,Ot.probesMax.value=wt.max,Ot.probesResolution.value=wt.resolution}Os.upload(B,lh(ke),Ot,G)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Os.upload(B,lh(ke),Ot,G),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&mt.setValue(B,"center",ne.center),mt.setValue(B,"modelViewMatrix",ne.modelViewMatrix),mt.setValue(B,"normalMatrix",ne.normalMatrix),mt.setValue(B,"modelMatrix",ne.matrixWorld),j.uniformsGroups!==void 0){let wt=j.uniformsGroups;for(let Ft=0,qn=wt.length;Ft<qn;Ft++){let uh=wt[Ft];Te.update(uh,kt),Te.bind(uh,kt)}}return kt}function nd(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function id(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(S,U,re){let j=Z.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Z.get(S.texture).__webglTexture=U,Z.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:re,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let re=Z.get(S);re.__webglFramebuffer=U,re.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,re=0){de=S,se=U,Q=re;let j=null,ne=!1,Be=!1;if(S){let Ie=Z.get(S);if(Ie.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(B.FRAMEBUFFER,Ie.__webglFramebuffer),oe.copy(S.viewport),De.copy(S.scissor),Fe=S.scissorTest,ye.viewport(oe),ye.scissor(De),ye.setScissorTest(Fe),ee=-1;return}else if(Ie.__webglFramebuffer===void 0)G.setupRenderTarget(S);else if(Ie.__hasExternalTextures)G.rebindTextures(S,Z.get(S.texture).__webglTexture,Z.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let st=S.depthTexture;if(Ie.__boundDepthTexture!==st){if(st!==null&&Z.has(st)&&(S.width!==st.image.width||S.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(S)}}let Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Be=!0);let We=Z.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(We[U])?j=We[U][re]:j=We[U],ne=!0):S.samples>0&&G.useMultisampledRTT(S)===!1?j=Z.get(S).__webglMultisampledFramebuffer:Array.isArray(We)?j=We[re]:j=We,oe.copy(S.viewport),De.copy(S.scissor),Fe=S.scissorTest}else oe.copy(Oe).multiplyScalar(Ae).floor(),De.copy(Xe).multiplyScalar(Ae).floor(),Fe=Ye;if(re!==0&&(j=Y),ye.bindFramebuffer(B.FRAMEBUFFER,j)&&ye.drawBuffers(S,j),ye.viewport(oe),ye.scissor(De),ye.setScissorTest(Fe),ne){let Ie=Z.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ie.__webglTexture,re)}else if(Be){let Ie=U;for(let Ue=0;Ue<S.textures.length;Ue++){let We=Z.get(S.textures[Ue]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ue,We.__webglTexture,re,Ie)}}else if(S!==null&&re!==0){let Ie=Z.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ie.__webglTexture,re)}ee=-1};function hh(S){let U=Z.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=qe.textureFormatReadable(S.format),U.__typeReadable=qe.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,re,j,ne,Be,He,Ie=0){if(!(S&&S.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Z.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){ye.bindFramebuffer(B.FRAMEBUFFER,Ue);try{let We=S.textures[Ie],st=We.format,ct=We.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ie);let Ge=hh(We);if(Ge.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-j&&re>=0&&re<=S.height-ne&&B.readPixels(U,re,j,ne,ue.convert(st),ue.convert(ct),Be)}finally{let We=de!==null?Z.get(de).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(S,U,re,j,ne,Be,He,Ie=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Z.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(U>=0&&U<=S.width-j&&re>=0&&re<=S.height-ne){ye.bindFramebuffer(B.FRAMEBUFFER,Ue);let We=S.textures[Ie],st=We.format,ct=We.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ie);let Ge=hh(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ht),B.bufferData(B.PIXEL_PACK_BUFFER,Be.byteLength,B.STREAM_READ),B.readPixels(U,re,j,ne,ue.convert(st),ue.convert(ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Pt=de!==null?Z.get(de).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,Pt);let yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cu(B,yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ht),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Be),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ht),B.deleteSync(yt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,re=0){let j=Math.pow(2,-re),ne=Math.floor(S.image.width*j),Be=Math.floor(S.image.height*j),He=U!==null?U.x:0,Ie=U!==null?U.y:0;G.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,re,0,0,He,Ie,ne,Be),ye.unbindTexture()},this.copyTextureToTexture=function(S,U,re=null,j=null,ne=0,Be=0){let He,Ie,Ue,We,st,ct,Ge,ht,Pt,yt=S.isCompressedTexture?S.mipmaps[Be]:S.image;if(re!==null)He=re.max.x-re.min.x,Ie=re.max.y-re.min.y,Ue=re.isBox3?re.max.z-re.min.z:1,We=re.min.x,st=re.min.y,ct=re.isBox3?re.min.z:0;else{let mt=Math.pow(2,-ne);He=Math.floor(yt.width*mt),Ie=Math.floor(yt.height*mt),S.isDataArrayTexture?Ue=yt.depth:S.isData3DTexture?Ue=Math.floor(yt.depth*mt):Ue=1,We=0,st=0,ct=0}j!==null?(Ge=j.x,ht=j.y,Pt=j.z):(Ge=0,ht=0,Pt=0);let xt=ue.convert(U.format),Gt=ue.convert(U.type),ke;U.isData3DTexture?(G.setTexture3D(U,0),ke=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(G.setTexture2DArray(U,0),ke=B.TEXTURE_2D_ARRAY):(G.setTexture2D(U,0),ke=B.TEXTURE_2D),ye.activeTexture(B.TEXTURE0),ye.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ye.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ye.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let $t=ye.getParameter(B.UNPACK_ROW_LENGTH),gt=ye.getParameter(B.UNPACK_IMAGE_HEIGHT),Ti=ye.getParameter(B.UNPACK_SKIP_PIXELS),kt=ye.getParameter(B.UNPACK_SKIP_ROWS),na=ye.getParameter(B.UNPACK_SKIP_IMAGES);ye.pixelStorei(B.UNPACK_ROW_LENGTH,yt.width),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt.height),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,We),ye.pixelStorei(B.UNPACK_SKIP_ROWS,st),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,ct);let fi=S.isDataArrayTexture||S.isData3DTexture,Ci=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let mt=Z.get(S),Ot=Z.get(U),Sn=Z.get(mt.__renderTarget),wt=Z.get(Ot.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ft=0;Ft<Ue;Ft++)fi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.get(S).__webglTexture,ne,ct+Ft),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.get(U).__webglTexture,Be,Pt+Ft)),B.blitFramebuffer(We,st,We+He,st+Ie,Ge,ht,Ge+He,ht+Ie,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ne!==0||S.isRenderTargetTexture||Z.has(S)){let mt=Z.get(S),Ot=Z.get(U);ye.bindFramebuffer(B.READ_FRAMEBUFFER,D),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Sn=0;Sn<Ue;Sn++)fi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.__webglTexture,ne,ct+Sn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,ne),Ci?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,Be,Pt+Sn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,Be),ne!==0?B.blitFramebuffer(We,st,We+He,st+Ie,Ge,ht,Ge+He,ht+Ie,B.COLOR_BUFFER_BIT,B.NEAREST):Ci?B.copyTexSubImage3D(ke,Be,Ge,ht,Pt+Sn,We,st,He,Ie):B.copyTexSubImage2D(ke,Be,Ge,ht,We,st,He,Ie);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ci?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(ke,Be,Ge,ht,Pt,He,Ie,Ue,xt,Gt,yt.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,Be,Ge,ht,Pt,He,Ie,Ue,xt,yt.data):B.texSubImage3D(ke,Be,Ge,ht,Pt,He,Ie,Ue,xt,Gt,yt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Be,Ge,ht,He,Ie,xt,Gt,yt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Be,Ge,ht,yt.width,yt.height,xt,yt.data):B.texSubImage2D(B.TEXTURE_2D,Be,Ge,ht,He,Ie,xt,Gt,yt);ye.pixelStorei(B.UNPACK_ROW_LENGTH,$t),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gt),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,Ti),ye.pixelStorei(B.UNPACK_SKIP_ROWS,kt),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,na),Be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(ke),ye.unbindTexture()},this.initRenderTarget=function(S){Z.get(S).__webglFramebuffer===void 0&&G.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?G.setTextureCube(S,0):S.isData3DTexture?G.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?G.setTexture2DArray(S,0):G.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){se=0,Q=0,de=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Gr=[-4,-34.5],Qi=[[-10.6,-34.5],[2.6,-44],[-7.8,-30.8],[-1,-30.2],[-9.6,-44],[2,-31.5]],xf=[.75,1.5,2.6,1.05,1.9,3.5],Wc=.4,Gs=30,vv=.75,ol=1.9,Sf=.5,Qc=20,wf=.0045,_f=i=>Qi.reduce((e,t)=>e+t[i],0)/6,yf=Qi.map(i=>[(_f(0)-i[0])/Gs,(_f(1)-i[1])/Gs]),bf=(i,e,t)=>-vv*Math.exp(-((e-i[0])**2+(t-i[1])**2)/(2*ol*ol)),xv=(i,e)=>Sf*(Math.hypot(e-Gr[1],Qc)-Qc)+wf*(i-Gr[0])**2,Xc=(i,e)=>xv(i,e)+Qi.reduce((t,n)=>t+bf(n,i,e),0);function Mf(i,e,t){let n=Qi[i],s=6*bf(n,e,t)/(ol*ol);return[2*wf*(e-Gr[0])+yf[i][0]-s*(e-n[0]),Sf*(t-Gr[1])/Math.hypot(t-Gr[1],Qc)+yf[i][1]-s*(t-n[1])]}function Ef(i,e=[3,-100]){let t=11,n=()=>(t=t*16807%2147483647)/2147483647,s=Qi.map(()=>e.slice()),r=Qi.map(()=>[]),a=[{t:0,p:e.slice(),i:-1}],o=e.slice(),l=Qi.map((c,h)=>{let f=Mf(h,...o);return{i:h,t0:0,t1:xf[h]*(.7+.3*n()),to:[o[0]-Gs*f[0],o[1]-Gs*f[1]]}});for(;;){let c=l.reduce((d,p)=>p.t1<d.t1?p:d);if(c.t1>i)break;let{i:h}=c,f=s[h];r[h].push({t0:c.t0,t1:c.t1,a:f.slice(),b:c.to.slice()}),o=[o[0]+(c.to[0]-f[0])/6,o[1]+(c.to[1]-f[1])/6],s[h]=c.to,a.push({t:c.t1+Wc/2,p:o.slice(),i:h});let u=Mf(h,...o);c.t0=c.t1+Wc,c.t1=c.t0+xf[h]*(.85+.3*n()),c.to=[o[0]-Gs*u[0],o[1]-Gs*u[1]]}return{rides:r,shared:a,link:Wc}}function gn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Tf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=Tf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Tf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new St(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Dn=16774114,_v=15904908,yv=15237226,ll=2760236,Cf=16751150;function $e(i,e,{tint:t=0,at:n=[0,0,0],rot:s=[0,0,0],scale:r=[1,1,1],yaw:a=0}={}){let o=i.index?i.toNonIndexed():i,l=new ft().compose(new N(...n),new Ht().setFromEuler(new Gn(...s)),new N(...r));o.applyMatrix4(l),a&&o.applyMatrix4(new ft().makeRotationY(a));let c=o.attributes.position.count,h=new je(e);return o.deleteAttribute("uv"),o.setAttribute("color",new Ke(Float32Array.from({length:c*3},(f,u)=>[h.r,h.g,h.b][u%3]),3)),o.setAttribute("tint",new Ke(new Float32Array(c).fill(t),1)),o}var Bn=(i,e=22,t=16)=>new ri(i,e,t),Mv=i=>new wr(i.map(e=>new we(...e)),28),cl=(i,e,t)=>new Is(new Ts(new N(...i),new N(...e)),1,t,12);function Sv(){let t=new yn;t.absellipse(.5-.115,0,.115,.115,-Math.PI/2,Math.PI/2),t.absellipse(-.5+.115,0,.115,.115,Math.PI/2,Math.PI*1.5);let n=new Oi(t,{depth:.022,bevelEnabled:!0,bevelSize:.01,bevelThickness:.008,bevelSegments:2,curveSegments:14,steps:1});n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)+1.5*Math.max(0,Math.abs(s.getX(r))-.3)**2);return n.computeVertexNormals(),n}function wv(){let i=new Es([[0,0,0],[0,.13,-.012],[0,.27,-.05],[0,.385,-.125],[0,.44,-.225]].map(s=>new N(...s))),e=new Is(i,26,1,24),t=e.attributes.position,n=new N;for(let s=0;s<=26;s++){let r=s/26;i.getPointAt(r,n);let a=.146*Math.pow(1-r,.8)+.012;for(let o=0;o<=24;o++){let l=s*25+o;t.setXYZ(l,n.x+(t.getX(l)-n.x)*a,n.y+(t.getY(l)-n.y)*a,n.z+(t.getZ(l)-n.z)*a)}}return e.computeVertexNormals(),e}function Yc(i){let n=(a,o,l={})=>$e(a,o,{yaw:.5,...l}),s=(a,o,l={})=>$e(a,o,{yaw:1.02,...l}),r=gn([$e(Sv(),Dn,{tint:.82,at:[0,.012,0]}),...[-.17,.17].flatMap(a=>[$e(Bn(.075),ll,{at:[a,.085,.012],scale:[.95,.78,1.45]}),$e(cl([a,.11,0],[a*.55,.26,0],.066),ll)]),n(Mv([[0,.2],[.13,.205],[.195,.25],[.212,.32],[.195,.41],[.15,.5],[.09,.56],[0,.575]]),Dn,{tint:1}),n(new Rs(.206,.022,10,30),ll,{rot:[Math.PI/2,0,0],at:[0,.315,0]}),n(new _n(.07,.06,.03),Cf,{at:[0,.315,.215]}),...[-1,1].flatMap(a=>[n(cl([a*.15,.47,0],[a*.33,.43,.06],.056),Dn,{tint:1}),n(Bn(.056),Dn,{tint:1,at:[a*.33,.43,.06]}),n(Bn(.066),Dn,{at:[a*.385,.425,.08]})]),s(Bn(.145),_v,{at:[0,.64,.01]}),s(Bn(1),Dn,{at:[0,.545,.092],scale:[.135,.175,.088]}),s(Bn(1),Dn,{at:[0,.43,.135],scale:[.075,.12,.05],rot:[-.25,0,0]}),...[-1,1].map(a=>s(Bn(1),Dn,{at:[a*.055,.607,.15],scale:[.066,.03,.035],rot:[0,0,-a*.35]})),s(Bn(.048),yv,{at:[0,.64,.172]}),s(Bn(1),ll,{at:[0,.692,.052],scale:[.138,.05,.112]}),s(Bn(1),Cf,{at:[0,.692,.082],scale:[.108,.036,.094]}),s(new Rs(.152,.04,14,36),Dn,{rot:[Math.PI/2-.1,0,0],at:[0,.742,0]}),s(wv(),Dn,{tint:1,at:[0,.735,0]}),s(Bn(.04),Dn,{at:[0,1.178,-.232]})]);if(i){r.scale(1,1,-1);let a=r.attributes;for(let o of Object.keys(a)){let l=a[o],c=l.itemSize;for(let h=0;h<l.count;h+=3)for(let f=0;f<c;f++){let u=l.array,d=(h+1)*c+f,p=(h+2)*c+f,x=u[d];u[d]=u[p],u[p]=x}}r.computeVertexNormals()}return r}var Pf=(i,e)=>new dt({transparent:!0,uniforms:{c:{value:new je(i)},sway:{value:new we},show:{value:1}},vertexShader:`attribute vec3 color;attribute float tint;uniform vec3 c;uniform vec2 sway;varying vec3 k,n,w;
    void main(){ k=mix(color,c,tint); vec3 p=position; float b=max(0.,p.y-.76); p.xz+=sway*b*b*2.6; n=normalize(mat3(modelMatrix)*normal); vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }`,fragmentShader:e(`varying vec3 k,n,w; uniform float show; void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=normalize(vec3(.70,.55,.50)); float d=dot(N,L)*.5+.5, r=pow(1.-max(0.,dot(N,V)),3.);
    vec3 c=k*mix(vec3(.40,.24,.46),vec3(1.22,1.08,.96),smoothstep(.22,.86,d)); c+=k*vec3(.30,.16,.24)*max(0.,-N.y)*.8; c+=vec3(1.,.62,.52)*r*.34*smoothstep(.3,.8,d); c+=vec3(.30)*pow(max(0.,dot(reflect(-L,N),V)),28.); gl_FragColor=vec4(c,show); }`)});var qc=(i,e,t)=>i+(e-i)*t,sn=(()=>{let i=23;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),cn=nn.smoothstep,Zc=nn.clamp,Wr=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),fl=-4,qt=28,Bf=16752262,ci=2824243,rn=16774114,Qr=15905340,bv=15742335,ks=1778496,ul=1226144,hl="vec3 haze(vec3 c,vec3 w){ float d=length(w-cameraPosition), a=(w.x-cameraPosition.x)/max(8.,cameraPosition.z-w.z); return mix(c,mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a)),smoothstep(34.,120.,d)*.92); }",Jc="varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",kr=()=>new dt({uniforms:{lit:{value:1},warn:{value:0},dim:{value:1}},vertexShader:"attribute vec3 color;attribute float tint;varying vec3 k,n,w;varying float l;void main(){k=color;l=tint;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Wr(`varying vec3 k,n,w;varying float l;uniform float lit,warn,dim;${hl}
    void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=normalize(vec3(.62,.60,.50)); float d=dot(N,L)*.5+.5;
      vec3 c=k*mix(vec3(.46,.26,.44),vec3(1.22,1.10,.98),smoothstep(.20,.88,d))+k*vec3(.34,.14,.22)*max(0.,-N.y)+vec3(1.,.55,.45)*pow(1.-max(0.,dot(N,V)),3.)*.22+vec3(.28)*pow(max(0.,dot(reflect(-L,N),V)),24.);
      if(l>0.){ float on=smoothstep(l-.02,l,lit); c=mix(c,vec3(1.,.80,.30)*1.25,on); c=mix(c,vec3(.95,.05,.10),warn*(1.-on)); }
      c=mix(c*vec3(.50,.42,.56),c,dim); gl_FragColor=vec4(haze(c,w),1.); }`)}),Dt=(i,e,t)=>new _n(i,e,t);function hi(i,e,t,n){let s=new yn,r=i/2-n,a=t/2-n;s.absarc(r,a,n,0,Math.PI/2),s.absarc(-r,a,n,Math.PI/2,Math.PI),s.absarc(-r,-a,n,Math.PI,Math.PI*1.5),s.absarc(r,-a,n,Math.PI*1.5,Math.PI*2);let o=new Oi(s,{depth:e-.08,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:5});return o.rotateX(-Math.PI/2),o.translate(0,.04,0),o}function Ev({w:i,h:e,d:t,body:n=3873880,trim:s=bv}){let r=[$e(hi(i,e,t,.22),n,{at:[0,.3,0]}),$e(hi(i+.12,.2,t+.12,.24),s,{at:[0,e+.22,0]}),$e(hi(i+.12,.14,t+.12,.24),s,{at:[0,.26,0]})],a=6;for(let h of[-1,1])for(let f=0;f<a;f++){let u=(f-(a-1)/2)*t/(a+.2);r.push($e(Dt(.34,.1,.26),Qr,{at:[h*(i/2+.14),.86,u]}),$e(Dt(.1,.86,.26),Qr,{at:[h*(i/2+.28),.46,u]}),$e(Dt(.42,.1,.26),Qr,{at:[h*(i/2+.46),.06,u]}))}let o=5,l=7,c=h=>(h-(o-1)/2)*i*.175;for(let h=0,f=0;h<l;h++)for(let u=0;u<o;u++,f++){let d=.66+h*(e-.75)/(l-1);(Math.abs(c(u))>.6||d>1.45)&&r.push($e(Dt(i*.135,.17,.04),ks,{tint:.04+.94*f/(o*l),at:[c(u),d,t/2+.045]}))}r.push($e(Dt(1.15,1.25,.07),s,{at:[0,.85,t/2+.04]}),$e(Dt(.95,1.1,.05),ks,{at:[0,.78,t/2+.07],tint:.03}));for(let h of[-1,1])r.push($e(new It(.55,.62,.22,24),rn,{at:[h*i*.24,e+.5,-.1]}),$e(new It(.42,.42,.05,24),ci,{at:[h*i*.24,e+.62,-.1]}),...[0,1,2,3].map(f=>$e(Dt(.78,.04,.12),rn,{at:[h*i*.24,e+.655,-.1],rot:[0,f*Math.PI/4,0]})));return gn(r)}function Tv(){let e=(t,n,s)=>Array.from({length:8},(r,a)=>$e(Dt(.085,.07,.03),(a+s)%2?ci:rn,{at:[-.3+a*.085,n,t*.395]}));return gn([$e(hi(1.5,.34,.74,.16),16761876,{at:[0,.2,0]}),$e(hi(.8,.3,.64,.14),16761876,{at:[-.06,.54,0]}),$e(Dt(.7,.2,.66),ks,{at:[-.06,.69,0]}),$e(Dt(.83,.2,.5),ks,{at:[-.06,.69,0]}),$e(Dt(.26,.13,.22),rn,{at:[-.06,.91,0],tint:.01}),...[-1,1].flatMap(t=>[...e(t,.44,0),...e(t,.37,1),...[-.45,.45].flatMap(n=>[$e(new It(.18,.18,.14,16),ci,{at:[n,.18,t*.34],rot:[Math.PI/2,0,0]}),$e(new It(.08,.08,.16,12),rn,{at:[n,.18,t*.34],rot:[Math.PI/2,0,0]})]),$e(Dt(.05,.1,.16),rn,{at:[.77,.38,t*.24],tint:.01}),$e(Dt(.05,.1,.14),13836602,{at:[-.77,.38,t*.25]})])])}var Cv=()=>gn([...[-1,1].flatMap(i=>[$e(hi(2.1,.5,.42,.2),ci,{at:[0,.02,i*.62]}),...[-.7,-.23,.23,.7].map(e=>$e(new It(.15,.15,.46,14),rn,{at:[e,.27,i*.62],rot:[Math.PI/2,0,0]}))]),$e(hi(1.9,.62,1.25,.2),ul,{at:[-.12,.58,0]}),$e(hi(.86,.95,.62,.12),ul,{at:[.22,1.16,.3]}),$e(Dt(.8,.56,.64),ks,{at:[.24,1.7,.3]}),$e(Dt(.6,.56,.68),ks,{at:[.2,1.7,.3]}),$e(Dt(.5,.22,1.1),rn,{at:[-.95,.95,0]}),$e(new It(.07,.07,.5,10),ci,{at:[-.55,1.4,-.35]}),$e(new It(.1,.12,.16,12),16742943,{at:[.22,2.18,.3],tint:.01})]),Rf=(i,e)=>$e(cl([0,0,0],[i,0,0],e),ul),If=i=>$e(new It(i,i,.34,16),rn,{rot:[Math.PI/2,0,0]}),Pv=()=>gn([$e(new It(.34,.34,.62,16,1,!1,0,Math.PI),Qr,{rot:[Math.PI/2,0,0],at:[.2,-.06,0]}),...[-.22,0,.22].map(i=>$e(new gr(.06,.2,6),rn,{at:[-.02,-.42,i],rot:[0,0,Math.PI*.85]}))]);function Vr(i,e=.9){let t=i.map(o=>new we(...o)),n=[t[0].clone()];for(let o=1;o<t.length-1;o++){let l=t[o-1],c=t[o],h=t[o+1],f=Math.min(e,l.distanceTo(c)/2,c.distanceTo(h)/2),u=c.clone().lerp(l,f/l.distanceTo(c)),d=c.clone().lerp(h,f/c.distanceTo(h));for(let p=0;p<=8;p++){let x=p/8;n.push(new we(u.x*(1-x)**2+2*c.x*x*(1-x)+d.x*x*x,u.y*(1-x)**2+2*c.y*x*(1-x)+d.y*x*x))}}n.push(t.at(-1).clone());let s=[0];for(let o=1;o<n.length;o++)s.push(s[o-1]+n[o].distanceTo(n[o-1]));let r=s.at(-1),a=o=>{o=Zc(o,0,r);let l=1;for(;l<s.length-1&&s[l]<o;)l++;let c=(o-s[l-1])/(s[l]-s[l-1]||1);return[n[l-1].x+(n[l].x-n[l-1].x)*c,n[l-1].y+(n[l].y-n[l-1].y)*c]};return{out:n,at:s,len:r,pos:a,dir:o=>{let l=a(o-.35),c=a(o+.35);return Math.atan2(-(c[1]-l[1]),c[0]-l[0])}}}function Df(i,e,t,n=0){let s=[],r=[],a=[];for(let{out:l,at:c}of i){let h=s.length/3;l.forEach((f,u)=>{let d=l[Math.max(0,u-1)],p=l[Math.min(l.length-1,u+1)],x=f.clone().sub(d).normalize(),m=p.clone().sub(f).normalize(),g=u&&u<l.length-1,M=(g?x.clone().add(m):u?x:m).clone().normalize(),b=1/Math.max(.5,g?M.dot(x):1);for(let y of[-1,1]){let P=(n+y*e/2)*b;s.push(f.x-M.y*P,t,f.y+M.x*P),r.push(c[u],y)}u&&a.push(h+2*u-2,h+2*u-1,h+2*u,h+2*u,h+2*u-1,h+2*u+1)})}let o=new At().setAttribute("position",new Ke(s,3)).setAttribute("a",new Ke(r,2));return o.setIndex(a),o}function Lf(i){let e=new zt,t=fl,n=(J,ae,pe=0,me=0,be=t)=>{let Ce=new rt(J,ae);return Ce.position.set(pe,be,me),Ce.frustumCulled=!1,e.add(Ce),Ce};n(new _t(900,320),new dt({depthWrite:!1,vertexShader:Jc,fragmentShader:Wr(`varying vec3 w;void main(){ vec2 a=(w.xy-cameraPosition.xy)/(cameraPosition.z-w.z); vec3 c=mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a.x)); c=mix(c,mix(vec3(1.,.13,.45),vec3(1.,.62,.30),smoothstep(-.4,.4,a.x)),smoothstep(0.,.25,a.y));
    float r=length(a-vec2(-.10,.05)); c=mix(c,vec3(1.,.80,.46),1.-smoothstep(.084,.0853,r)); c+=vec3(.30,.18,.05)*exp(-r*7.); gl_FragColor=vec4(c,1.); }`)}),0,-240,40).renderOrder=-2,n(new _t(320,240).rotateX(-Math.PI/2),new dt({vertexShader:Jc,fragmentShader:Wr(`varying vec3 w;${hl}void main(){ vec3 c=mix(vec3(.60,.030,.22),vec3(.80,.085,.20),smoothstep(-16.,12.,w.x)); vec2 q=w.xz/1.5, f=abs(fract(q)-.5), e=fwidth(q); float l=max(1.-smoothstep(0.,e.x*1.2,.5-f.x),1.-smoothstep(0.,e.y*1.2,.5-f.y)); c*=1.+.16*l*(1.-smoothstep(.15,.5,max(e.x,e.y))); gl_FragColor=vec4(haze(c,w),1.); }`)}),0,-100).renderOrder=-1;let s=[{x:-9.5,z:-38,k:"1"},{x:3.2,z:-47,k:"2"},{x:7.6,z:-39,k:"N"}],r={x:-2.7,z:-17.5},a=[[1.9,-3],[1.9,-25]],o=22-.9,l={two:Vr([...a,[1.9,-39.6],[3.2,-40.9],[3.2,-45]]),one:Vr([[-16,-18],[-16,-22],[-9.5,-28.5],[-9.5,-36]]),n:Vr([[17,-21],[17,-24],[7.6,-33.4],[7.6,-37]]),fresh:Vr([...a,[-.6,-27.5],[-3.6,-27.5],[-5.95,-25.15],[-5.95,-18.55],[-4.9,-17.5],[-4.1,-17.5]])},c=l.fresh.len,h=[...s.map(J=>[J.x,J.z,4]),[r.x,r.z,4]],f=(J,ae,pe)=>h.every(me=>Math.hypot(me[0]-J,me[1]-ae)>me[2]+pe);for(let J of Object.values(l))for(let ae=0;ae<=J.len;ae+=.8)h.push([...J.pos(ae),1.7]);let u=[],d=[],p=(J,ae)=>{let pe=Vr(J,.02),me=[];for(let be=0;be<=pe.len;be+=.6){let Ce=pe.pos(be);if(!f(...Ce,ae*.15))return;me.push([...Ce,ae*.15+.1])}h.push(...me);for(let be=0;be<ae;be++){let Ce=(be-(ae-1)/2)*.3;u.push({c:pe,o:Ce});for(let[B,Ze,ze]of[[0,0,1],[pe.len,J.length-2,J.length-1]]){let qe=pe.pos(B),ye=Math.atan2(J[ze][1]-J[Ze][1],J[ze][0]-J[Ze][0]);d.push([qe[0]-Math.sin(ye)*Ce,qe[1]+Math.cos(ye)*Ce])}}};p([[-9,-9.3],[-4.6,-9.3],[-2.8,-11.1],[-.4,-11.1]],5),p([[4.4,-12],[4.4,-19],[8.4,-23],[8.4,-27]],5),p([[-1.6,-31],[-1.6,-35],[-4.4,-37.8],[-4.4,-50]],6),p([[-12,-12.2],[-8.4,-12.2],[-7,-13.6],[-7,-15.6]],3);for(let J=0;J<1300&&u.length<230;J++){let ae=sn()**(J<400?3.5:1.2),pe=3+Math.floor(sn(0,4)),me=Math.floor(sn(0,8))*Math.PI/4,be=me+(sn()<.5?1:-1)*Math.PI/4,Ce=sn()<.5?me:be,B=[[sn(-1,1)*(8+ae*26),-8-ae*62]];for(let[Ze,ze]of[[me,sn(2,6)],[be,sn(1.5,4)],[Ce,sn(1,5)]]){let qe=B.at(-1);B.push([qe[0]+Math.cos(Ze)*ze,qe[1]+Math.sin(Ze)*ze])}p(B,pe)}let x=J=>new dt({side:Ct,transparent:!0,uniforms:{c:{value:new je(J)},o:{value:1}},vertexShader:Jc,fragmentShader:Wr(`varying vec3 w;uniform vec3 c;uniform float o;${hl}void main(){gl_FragColor=vec4(haze(c,w),o);}`)});n(gn(u.map(J=>Df([J.c],.1,.012,J.o))),x(16746152)),n(gn(d.map(([J,ae])=>new br(.05,.15,14).rotateX(-Math.PI/2).translate(J,.02,ae))),x(16762250));let m=[];for(let J=0,ae=0;J<700&&ae<60;J++){let pe=sn()**(J<200?3:1.2),me=-11-pe*62,be=sn(-1,1)*(7+pe*30),Ce=ae%3,B=Ce===2?1.5:.8;if(!f(be,me,B))continue;h.push([be,me,B]);let Ze=new ft().makeRotationY(Math.floor(sn(0,4))*Math.PI/4).setPosition(be,0,me),ze=Ce===0?[$e(new It(.55,.55,1.25,24),[3057382,rn,9059824][Math.floor(ae/3)%3],{at:[0,.68,0]}),$e(new It(.5,.55,.08,24),rn,{at:[0,1.34,0]}),$e(new It(.66,.66,.08,24),ci,{at:[0,.05,0]})]:Ce===1?[$e(Dt(.9,.36,.62),ae%2?12153930:ci,{at:[0,.2,0]}),...[-1,1].map(qe=>$e(Dt(.22,.4,.66),rn,{at:[qe*.48,.2,0]}))]:[$e(hi(1.8,.42,1.8,.08),ci,{at:[0,.14,0]}),$e(new It(.12,.12,.03,14),rn,{at:[-.6,.57,-.6]}),...[-1,1].flatMap(qe=>[-.6,-.2,.2,.6].map(ye=>$e(Dt(.36,.08,.16),Qr,{at:[qe*1.02,.08,ye]})))];m.push(...ze.map(qe=>qe.applyMatrix4(Ze))),ae++}n(gn(m),kr());let g=(J,ae,pe,me)=>{let be=n(Df(J,1.75,ae),new dt({side:Ct,transparent:!0,uniforms:{head:{value:pe},from:{value:me},plan:{value:0},o:{value:1}},vertexShader:"attribute vec2 a;varying vec2 u;varying vec3 w;void main(){u=a;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Wr(`varying vec2 u;varying vec3 w;uniform float head,from,plan,o;${hl}void main(){ float v=abs(u.y), e=fwidth(u.y)*.8, d=abs(fract(u.x/1.5)-.5); if(u.x<from) discard; vec4 q;
      if(u.x>head){ float k=plan*(1.-smoothstep(.10-e,.10+e,abs(v-.86)))*step(.22,d); if(k<.02) discard; q=vec4(vec3(1.,.93,.82),k); }
      else { vec3 c=mix(vec3(.085,.030,.10),vec3(.95,.46,.06),smoothstep(.80-e,.80+e,v)); c=mix(c,vec3(1.,.90,.74),(1.-smoothstep(.055,.055+e,v))*step(d,.25)); q=vec4(mix(c,vec3(1.3,.72,.16),smoothstep(head-1.6,head,u.x)*plan*.8),o); }
      gl_FragColor=vec4(haze(q.rgb,w),q.a); }`)}));return be.renderOrder=1,be.material.uniforms};g([l.one,l.two,l.n],.035,1e4,-1);let M=g([l.fresh],.045,o,o-.1),b=(J,ae,pe,me,be)=>{let Ce=document.createElement("canvas");Ce.width=512,Ce.height=Math.round(512*be/me);let B=Ce.getContext("2d"),Ze=new xn(Ce);Ze.colorSpace=bt,Ze.anisotropy=4;let ze=()=>{B.fillStyle=ae,B.fillRect(0,0,Ce.width,Ce.height),B.strokeStyle=pe,B.lineWidth=16,B.strokeRect(18,18,Ce.width-36,Ce.height-36),B.fillStyle=pe,B.textAlign="center",B.textBaseline="middle",B.font=`700 ${Ce.height*.66}px Oswald,"Arial Narrow",sans-serif`,B.fillText(J,Ce.width/2,Ce.height*.545),Ze.needsUpdate=!0};return ze(),document.fonts?.load("700 40px Oswald").then(ze,()=>{}),new rt(new _t(me,be),new ln({map:Ze,fog:!1,side:Ct}))},y=(J,ae,pe,me,be,Ce,B)=>{let Ze=n(Ev(ae),kr(),J.x,J.z),ze=b(pe,Ce,B,me,be);ze.position.set(0,ae.h+1.02+be/2,.5);let qe=new zt;qe.add(ze,new rt(gn([-1,1].map(F=>$e(Dt(.12,.7,.12),ci,{at:[F*me*.32,ae.h+.72,.44]}))),kr())),Ze.add(qe);let ye=i(ae.w*2.3,ae.d*2.2,.85,J.x-.7,J.z+.3,t+.05);return e.add(ye),{m:Ze,top:qe,sh:ye.material.uniforms.a,u:Ze.material.uniforms}},P=s.map(J=>y(J,{w:5.2,h:4.6,d:3.6},J.k,2.3,1.7,"#2B1833","#FFF3E2")),E=y(r,{w:3.2,h:3,d:2.8,body:ul,trim:rn},"N+1",2.9,1.45,"#F0357F","#FFF6EA"),v=n(new _t(4.9,4).rotateX(-Math.PI/2),x(8000064),r.x,r.z,t+.03).material.uniforms.o,w=4.5,z=12.6,R=5,L=2,O=15,Y=Tv(),D=kr(),q=Array.from({length:R+2*L},()=>n(Y,D)),se=(J,ae,pe,me=1)=>{if(J.visible=pe>.1&&pe<ae.len-.1&&me>.02,!J.visible)return;let[be,Ce]=ae.pos(pe),B=Math.min(1,pe/.8,ae.len-pe)*me;J.position.set(be,t+.05+.02*Math.sin(pe*9),Ce),J.rotation.y=ae.dir(pe),J.scale.setScalar(1.12*Math.max(.01,B))},Q=new zt,de=kr(),ee=(J,ae,pe,me)=>{let be=new rt(J,de);return be.position.set(pe,me,0),ae.add(be),be};ee(Cv(),Q,0,0);let le=ee(gn([Rf(1.75,.15),If(.2)]),Q,.75,1.15),oe=ee(gn([Rf(1.25,.12),If(.17)]),le,1.75,0),De=ee(Pv(),oe,1.25,0);e.add(Q),Q.traverse(J=>{J.frustumCulled=!1});let Fe=26,te=new Float32Array(Fe*3),xe=new At().setAttribute("position",new St(te,3)),Ee=Array.from({length:Fe},()=>[sn(-1,1),sn(.4,1),sn(-1,1)]),Se=document.createElement("canvas");Se.width=Se.height=32;{let J=Se.getContext("2d"),ae=J.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"#fff"),ae.addColorStop(.6,"rgba(255,255,255,.7)"),ae.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=ae,J.fillRect(0,0,32,32)}let Ae=new kn(xe,new ii({map:new xn(Se),color:16761466,size:.34,transparent:!0,opacity:.9,depthWrite:!1,fog:!1}));Ae.frustumCulled=!1,Ae.renderOrder=3,e.add(Ae);let Re=-.91,nt=[.5,8.8],Oe=[9,12.4],Xe=[10.2,11.4],Ye=12,ce=[16.5,23.5],_e=o+6.3,ve=[1.15,-2.45,.2];return{g:e,tick:(J,ae,pe)=>{let me=Math.max(0,pe)%qt,be=1-cn(me,qt-1.5,qt-.5),Ce=Zc((me-nt[0])/(nt[1]-nt[0]),0,1),B=me>qt-1.1?qc(c,o,cn(me,qt-1.1,qt-.05)):o+(c-o)*Ce;M.head.value=B,M.plan.value=1-cn(me,Ye-.4,Ye+.4)*(1-cn(me,qt-1.3,qt-1));let Ze=me>qt+Re-o/w?me-qt:me<nt[0]?me:null,ze=Math.min(o+(c-o)+1.1,c-.3),qe=me*3.4,ye=Ze!==null?o+1.1+Math.min(0,Ze-Re-1.1/w)*w:me<Oe[0]?Math.min(B+1.1,ze):qc(ze,_e,cn(me,...Oe)),[F,Z]=l.fresh.pos(ye),G=Ze!==null?1:1-cn(me,Oe[1]-.5,Oe[1]),_=Ze!==null?1:Math.max(1-cn(me,nt[0],nt[0]+.5),cn(me,nt[1]-.1,Oe[0]+.3));Q.visible=G>.01&&ye>.1,Q.position.set(F,t+.05+Math.abs(Math.sin(me*13))*.03*(1-_),Z),Q.rotation.y=l.fresh.dir(ye),Q.scale.setScalar(Math.max(.001,G*1.05)),[[le,.62+.2*Math.sin(qe)],[oe,-1.75+.38*Math.sin(qe+1.1)],[De,.55+.55*Math.sin(qe+2.1)]].forEach(([C,H],T)=>{C.rotation.z=qc(H,ve[T],_)});let[A,I]=l.fresh.pos(Math.min(B+3.2,c));Ee.forEach((C,H)=>{let T=(me*1.3+H/Fe)%1;te[H*3]=A+C[0]*T*1.5,te[H*3+1]=t+.1+T*2.6*C[1]-T*T*2.6,te[H*3+2]=I+C[2]*T*1.5}),xe.attributes.position.needsUpdate=!0,Ae.visible=Ce>0&&Ce<1;let $=Zc((me-Xe[0])/(Xe[1]-Xe[0]),0,1),V=(1-(1-$)**3)*be;E.m.position.y=t-(1-V)*4.8,E.m.visible=V>.01,E.top.position.y=-2.7*(1-cn(me,Xe[1]-.25,Xe[1]+.35)*(1-cn(me,qt-1.9,qt-1.5))),E.sh.value=.85*Math.min(1,V),E.u.lit.value=cn(me,Xe[1]-.2,Ye+.6)*1.05*(1-cn(me,qt-2.1,qt-1.5)),v.value=.9;let ie=cn(me,ce[0],ce[0]+.5)*(1-cn(me,ce[1],ce[1]+.8)),K=P[1].u;K.lit.value=1.05*(1-ie),K.dim.value=1-.9*ie,K.warn.value=ie*(C=>C<0?0:C<.9?Math.sin(Math.PI*C/.3)**2:.1)(me-ce[0]-.1);let X=0;for(let[C,H]of[[l.one,1],[l.n,4.5]])for(let T=0;T<L;T++)se(q[X++],C,(Math.max(0,pe)*w+H+T*O)%(L*O));for(let C=0;C<R;C++){let H=Math.floor(me*w/z)-C,T=H*z/w,W=T+o/w,k=W>Ye&&W<qt-3&&(H%2===0||W>ce[0]-.5&&W<ce[1]),he=[Re,qt+Re].some(ue=>Math.abs(W-ue)<.6);se(q[X++],k?l.fresh:l.two,(me-T)*w,he?0:1)}}}}var Ff={sumo:{box:[520,110],step:16,w:28,h:46,data:"8wnzCfMJ8wnzCfMJ8wnzCfMJ8wnzCvIK8gryCvIK8gryCvIK8gryCvIK8gnyCfIJ8gnyCfIJ8gnzCfMJ8wnzCfMJ8wnzCfMJ8wnzCfMK8gryCvIK8gryCvIK8gryCvIK8gryCfIJ8gnyCfIJ8gnyCfMJ8wnzCfMJ8wnzCfMJ8wnzCfMJ8gryCvIK8gryCvIK8gryCvIK8gryCfIJ8gnyCfIJ8gnyCfIJ8wnzCfMJ8wnzCfMJ8wnzCfMJ8wnyCvIK8gryCvIK8gryCvIK8gryCvIJ8gnyCfIJ8gnyCfIJ8gnzCfMJ8wnzCfMJ8wnzCfMJ8wnzCfIJ8gryCvIK8gryCvIK8gryCvIJ8gnyCfIJ8gnyCfIJ8gnyCfMJ8wnzCfMJ8wnzCfMJ8wnzCfMJ8gnyCvIK8gryCvIK8gryCvIJ8gnyCfIJ8gnyCfIJ8gnyCfIJ8wnzCfMJ8wnzCfMJ8wnzCfMJ8wnyCfIK8gryCvIK8gryCvIK8gnyCfIJ8gnyCfIJ8gnyCfIJ8gnzCfMJ8wnzCfMJ8wnzCfMJ8wnzCfIJ8gryCvIK8gryCvIK8gryCfIJ8gnyCfIJ8gnyCfIJ8gnyCfQI9AjzCPMI8wnzCfMJ8wnzCfIJ8gnyCvIK8gryCvIK8gryCvIJ8gnyCfIJ8gnyCfIJ8gnyCfIJ9Aj0CPQI9AjzCPMI8wnzCfMJ8gnyCfIK8gryCvIK8gryCvIK8gnyCfIJ8gnyCfII8gjyCPII8gj0CPQI9Aj0CPQI8wjzCPMJ8wnyCfIJ8gryCvIK8QrxCvEK8QrxCfEJ8gnyCfII8gjyCPII8gjyCPQH9Af0B/QI9AjzCPMI8wjzCfIJ8gnyCvIK8QrxCvEK8QrxCvEJ8QnxCfII8gjyCPII8gjyCPII9Af0B/QH9Af0B/QH8wjzCPMI8gnyCfIK8QvxC/EM8QvxCvEK8QnxCfEI8gjyCPII8gfyB/IH8gf1B/UH9Qf0B/QH9Af0B/MI8wjyCPIJ8QrwDO8Q7hLvEPAM8QrxCfEI8QjyCPIH8gfyB/IH8gfyB/UG9Qb1BvUG9Ab0BvQH8wfzB/II8QnwCu8O7hHtEu0R7g7wCvEI8QjxB/IH8gfyB/IG8gbyBvIG9gX2BfUF9QX1BfUG9Ab0BvMH8gfxCO8K7QztDu0O7Q/tDe8J8QjxB/IH8gbyBvIG8gbyBvIG8gb2BPYE9gT2BfYF9QX1BfQF8wXyBvEH7QjsCewJ7QrtCu0K7wjxB/IG8gbyBvIF8gXyBfIF8gXyBfcD9wP3A/cD9gT2BPUE9QT0BPME8QXtBusG7AbtBu0G7gfwBvEG8gXyBfIF8wXyBPIE8gTyBPIE+AL4AvgC+AL3AvcC9gL2AvUC9APyA+8D7ATsA+0B7gPvBPEF8gXzBfME8wTzBPMD8wPzA/MD8gP5AfkB+QH5AfgB+AH3AfcB9gD2APUA8gHvAe7/7/7w//ED8wT0BPQE9AP0A/QC8wLzAvMC8wLzAvsA+wD6//r/+v/5//n/+P74/vj++f34/PP88fvy+vP89wH5AvkD9wL2AvUB9AH0AfMA8wDzAPMA/P78/vz+/P77/vv9+/z6/Pr6+/r8+vz4+vT39vf3+fn8/P0A/QD8APkA9wD1//T/9P/z//P/8//9/f39/f39/f38/Pv8+vz5/Pb+9P3z/PP88Pzx+/P89v76//z//P79/f35/fb99f30/fP98/3z/f78/vz+/P78/vv++v35/fb98/3t/On87P3u/O/88fzz/vb/9v/2//j/+vr79vv1+/T78/vz+/P7//z//P/8//v/+//5/vf+8f7q/Ob74/zk/Ob76vrq/ez/7gDv//D/8f/1+vf2+PT59Pnz+fP58/kA/AD8APsA+wD6APn/9v7q/eD74Prf+t763fng+eL94wDmAOv/7P/s/+368/X29Pfz9/P48/jz+AD8APsA+wD7APoA+gD3/uX61vfV9dr12vXY9dn13Pre/uH+5Pvi++H74/fw9PXz9vP28/fz9/P3AfwB+wH7AfsB+wH6Afn/8Prf89jx2/Hc8dnx2PPa+N764/nm+OP44vbp8/Lz9PP18/Xz9vP28/YB/AH8AfsB+wH7AfsB+gD6+/ny9+v26+3t5e3i7+Xz6vTx9Pry/fL28vPy9PL08/Tz9fP18/Xz9QH8AfwB/AL7AvsC+wL7Af78CfIS6BHp/+rz6+/t8fD39f/1EO8W6wjv+PH08vPy9PP08/Xz9fP1AvwC/AL8AvwC/AL7A/oK/QwJ+xroH+YU5wXq/u7+8wX7Evsb7hbfBeT07e7x8fPz8/Tz9PP18/UC/AL8AvwC/AL8AfsF+hb7JQQZFPMh5h/lF+kT8RT4Gfsf9h3WB8n31+3p6vHs8/Hz8/T09PT09AL8Av0C/QL9Av0C/QT9Fv8tBTQODhzrIugd6xnwG/cg+CboHcQAwvbW8Ort8u308PTz9PT19PX0Af0B/QH9Av0C/QP9BP0T/yoDQQ4lE/Ea6hrtGfAa9h/4IuEZxQbE+dzx7+/z7/Tw9fP29Pb09vQB/QH9Af0C/QL9Av0D/AX7Ev4mCwwO8RHvFPEU9BT4FvoW8RDeBt318O717/bw9/D38/f09/X39QH9Af0B/QH9Af0B/AL7AvoC/QAE+wf4CPgJ+An5CvsK+wn6BfgB9/f48Pjw+fH58frz+vX69vn2Af0B/QH9Af0B/AD8AfsB+wD+/wD+Av0D/AP8BPwE/QP8A/wB/P/7+vv0/PL88vzz/fX89/z3/PgA/QD9AP0A/QD9APwA+wH7AP7/AP8A/gH+Af4C/gL+Af0B/QD9/v38/vf/9ADzAPX/9//4/vn++QD+AP4A/gD+AP3//f/8APz//v///wD/AP4B/gH+Af4A/gD+//7+//0A+gP2A/UD9gH4APr/+v/6AP4A/gD+AP7//v/9//z//v//////AP8A/wD/AP4A/gD/AP////8A/gL8BvgH9gb3AvoA+wD8APwA/gD+AP8A/v/+/v3+/f/+//////8A/wD/AP8A/wD/AP///////wD+Af0G+gf4BvoC/AH9AP0A/QD/AP8A/wD/AP//////////////////AP8A/wD/AP8A/////wD/AP8B/wL+Av4C/wH/AP4A/gD+AP8A/wD/AAAAAAAAAAAAAAD///////8A/wD/AP8A////////AP8A/wD/AAAAAAAAAAAA/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAD/AP////////////////////8A/wD/AAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAA/wD//////////////////wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP///////////////wD/AAAAAAAAAAAAAAAAAAAAAAAAAAD9Af0B/QH9Af0B/QH9Af0B/QH9Af0A/QD9AP0A/QD9AP4A/gD+AP4A/gD+AP4A/gD+AP4A/gD+AP0B/QH9Af0B/QH9Af0B/QH9Af0B/QD9AP0A/QD9AP0A/gD+AP4A/gD+AP4A/gD+AP4A/gD+AP4A/QH9Af0B/QH9Af0B/QH9Af0B/QH9AP0A/QD9AP0A/QD+AP4A/gD+AP4A/gD+AP4A/gD+AP4A/gD9Af0B/QH9Af0B/QH9Af0B/QH9Af0A/QD9AP0A/QD9AP4A/gD+AP4A/gD+AP4A/gD+AP4A/gD+AP0B/QH9Af0B/QH9Af0B/QH9Af0B/QH9AP0A/QD9AP0A/gD+AP4A/gD+AP4A/gD+AP4A/gD+AP4A/QH9Af0B/QH9Af0B/QH9Af0B/QH9Af0A/QD9AP0A/QD+AP4A/gD+AP4A/gD+AP4B/gH+Af4B/gH8AfwB/AH9Af0B/QH9Af0B/QH9Af0B/QD9AP0A/QD9AP4A/gD+AP4A/gD+Af4B/gH+Af4B/gH+AfwB/AH8AfwB/AH8AfwB/QH9Af0B/QH9AP0A/QD9AP0A/gD+AP4A/gD+Af4B/gH+Af4B/wH/Af8B/AL8AvwC/AL8AfwB/AH8AfwB/AH9Af0A/QD9AP0A/QD9AP4A/gD+Af4B/gH+Af4B/wH/Af8B/wH8AvwC/AL8AvwC/AL8AvwB/AH8AfwB/AD9AP0A/f/9AP0A/gD+Af4B/gH+Af8B/wH/Af8B/wH/AfwC/AL8AvwC/AL8AvwC/AL8AfwB/AH8APz//f79/v3//QD+AP4B/gH+Af4B/wH/Af8B/wH/Af8B/AL8AvwC/AL8AvwC/AL8AvwC/AL8AfwA+/78/f39/f39AP4B/gH+Af4B/wH/Af8B/wH/Af8B/wH8AvwC/AL8AvwC/AL8AvwC/AL8AvwC+wH7//z//f/9//0A/QH+Af4B/wH/Af8B/wH/Af8B/wH/AfwD/AP8A/wD/AP8A/wD/AP8A/wD+wP7AvsC/AH9AfwB/AH9Av4C/gL/Av8C/wL/Av8CAAEAAQAB/AP8A/wD/AP8A/wD/AP8A/wD/AP7BPsE+wT7BPwE/AT9BP0D/gP+Av8C/wL/AgACAAIAAgACAAL8A/wD/AP8A/wD/AP8A/wE/AT8BPsF+wb7B/sH/Af8Bv0G/QT+A/8D/wL/AgACAAIAAgACAAIAAvsD+wP7A/sD/AP8BPwE/AT8BPwF/Af8CfwK/Aj8CPsI/Af9Bf4E/wP/AwACAAIAAgACAQIBAgEC+wP7A/sD+wP7BPwE/AT8BPwF/Ab8Cv0L/gn9CPwH+wf6B/wH/gX/BAADAAMAAgECAQIBAgECAQL7A/sD+wP7BPsE+wT8BPwF/AX8B/wL/ggCAf8D/AT5AfkA/AT+Bf8EAAMBAwECAQICAgICAgICAvsD+wP7A/sE+wT7BPsE/AX9B/gJ9wr8AwP7Af39/vr8/PsA/wIFAgYBBAEDAgMCAgICAgICAgIC+wP7A/sD+wT7BPsE+wT8BvsI8QnvCPUB//r/+/39/f0A/QcBDAkICQIFAwMDAwMCAwIDAgMCAwL7A/sD+wP7A/oE+gT7BPsF+wXyBu0F8gL5/f38/v8AAAQDCwcPCwgHBQQFAwQCBAIEAgQCBAIEAvoD+gP6A/oD+gP6BPoE+gT7AfT/7wD0AfkA/f7//wIABgEMAxAFCgMHAwYCBQIFAgUCBAIEAgQC+gP6A/oD+gP6A/oD+QP2AvP98Pvx+/n8/vwA+gH6A/oH+g77E/4Q/wwBCQEGAgYCBQIFAQUBBQH6A/oD+gP6A/oD+QP4A/YB8v3w+/P5/PcA9gH1AvQD9Qb1DvYV+RL6Df4JAQcBBgEGAQUBBQEFAfoD+gP6A/oD+QP5A/gD+AP2AfT/9vv89QDyAfAC8APxBvIP9RT4EPwM/wkBCAEHAQYBBgEFAQUB+wL6AvoC+gP5A/kD+AP4A/gD+AL6///2AfEC7wLuAvAF8w74Ef0PAAwBCgEIAQcBBgEGAQUBBQH7AvsC+wL6AvoC+QP4A/gE+AX6BvwFAfwE9ATxAu8B8wT4Df8PAg4DDQIKAggBBwEGAQYBBQEFAfsB+wH7AfsC+gL5AvcD9Ab0CvkM/QoBBQb+BvsD+QL7BgELBQ4HEAcQBQsDCAEGAQYBBQEFAQUB/QD8APwA/AD7AfkB8gTrCu0N9g77Df4KAwUEAwQBBQIIBQsHDwkXChkKEQUIAQYBBQEFAQQBBAH//v/+//7+/v39+/vy/+oJ7A/zEfkP/A3/CgEJBAcGBwkICwoSDRgPGAwRAwf/BAAEAAMAAwADAAP7A/sD+wP6BPYF7AXp/vT1CvMP+A38Df4MAAsDCQUJBwgLCRIOEA0H/wP5AvsB/gEAAgACAAIABfkF+QX5BvcM7w/mEeMP6AH59wT4CPwK/woBCQMIBQgGBwoGDAYEAvv6+fn6+/z+//8AAAAAAAAG+Qb5BvgI9hHsFOcV5BPkBuv98fv6/AL/BAEEAwQFBAcBCfwG9wD2+Pj1+fb8+P79//8A/wD/AAb5BvkG+An2Ee4U6hXoEuQI5gTqAfH//AD/AQACAAIABP0E9QHx/vH49fT79v74APwA/gD/AP8ABvkG+Qb5CPgO8xHwEe4P7AnuBfEC9wH9Af4B/wH/Af4B/QH7//j8+Pj69v73APoA/QD+AP8A/wAF+QX6BvoH+gr6DPcN9AzzB/UE+QL8Af0B/gH+Af4B/gH+AP3//P38+f35//oB/AH9Af4A/wD/AAT7BPsE+wX8B/4J+wn4CPgE+gL8Af0B/gH+Af4B/gH+AP4A/v/+/v77/voA/AH9Av4B/wD/AP8AA/wD/AP9Av0D/gT8BPwD/AL9Af0B/gH+Af4B/gH+AP4A/gD+AP7///7//gD/AQAC/wH/AP8A/wAC/gH+Af4A////AP4A/gH+Af4B/gH+Af4B/gH+AP4A/wD/AP8A/wD/AAAAAAABAAEAAQAA/wD/AAH/Af8B/wD//wAAAAD/AP8B/gH+Af4B/gH+Af8A/wD/AP8A/wD/AP8AAAAAAAEAAQAAAAAAAAAAAf8A/wD/AAAAAAAAAAAA/wD/Af8B/wH/Af8A/wD/AP8A/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AP8A/wD/AP8A/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvgC+AL4AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvgC+AL4AvgC+AL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC+AL4AvgC+AL4AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC+AL4AvgC+AL4A/gD9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL4AvgC+AL4AvgD+AP3A/cD9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcD+AL5AvoC+QP4A/cD9wP3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcC9wL3AvcD9wP3AvgD+AP4A/cD9wP3A/cC9wL3AvcC9wL3AvcC9wL3AfYB9gH2AvcC9wL3AvcC9wL3AvYD9gP1BPUD9QP1BPUE9gP2A/cD9wL3AvcC9wL3AvcC9wL3AvYB9gH2AfYB9gH2AvYC9gL2AvYC9gP2BPQE8gTyBPIE8gTzA/YD9gP2AvcC9wL3AvYC9gL2AvYC9gH2AfYB9gH2AfYB9gH2AvYC9gL2AvYE8wTxBPEE8ATxBPID9QP2A/cC9wL2AvYC9gL2A/YD9gP2AfYB9gH2AfYB9gH2AfYB9gH3AvYC9gPzBPAE7wTuBO8D8gP2A/cD9wL3AvYC9gL2A/YD9gP2A/YB9gH2AfYB9gH2AfYB9gH3AfcB9wH4AvYD8ATuBO4E7wP0A/gD+AP3AvcC9gL2A/YD9gP2A/YD9gH2AfYB9gH2AfYB9gH2AfcB+P/7/vz/+wH1A/ED8ATyBPcD/AP8A/oC9wL2A/YD9gP1A/UD9QP1AfYB9gH2AfYB9gH2APYA9wD5//z+/P/6//oA9wP2BPcF+QT8BP0D/AL4AvYD9gP1A/UD9QP1A/UA9gD2APYA9gD2APYA9gD3//n++v74/vf++P/4AvgE+AT4BPkE+gP5AvcC9gP1A/UD9QP1A/QD9AD2APYA9gD2APYA9gD2//b++P74/vX/8/3z/fP+9AL2A/YE9AXzBPQC9QL0A/QD9AP0A/QE9AT0APYA9gD2APYA9gD1APX/9P71/fX+8QDu/+386v3oAe4C8ATvBfAF8QPyA/MD8wTzBPME8wT0BPQA9gD2APYA9gD2APUA9P/x/vH98fzr/eX+5P7gAeAE5gToBekG7AbuBO4D8ATyBPME8wTzBPME8wD2APYA9gD2APYA9QD0AO7/6/3p+9/72/3bANgE2AbbBt0G4AjnB+kF6wTvBfEF8gXyBfMF8wXzAPcA9wD3APYA9gD1//T/8P/r/ub83P3XANUF0gfSB9MF1QfbCeYI6QbsBu8F8QXyBfIF8gXyBfIA9wD3APcA9wD3//b/9f/z/u786fzg/9kC1QjSC9EK0wjXC98N6ArsCO4H8AbxBvIG8gXyBfIF8gD4APgA+AD4//f/9//2/vX98vrt+uf93QLWCNQM0wzWDd0Q5RDrC+4J8AfxB/EG8gbyBvIG8gbyAPkA+QD5APn/+P/4/vj+9/z1+vD46PrfANgF1AvUDdgQ3hHmEe0M8AnxCPEH8gfyBvIG8gbyBvIA+QD5APoA+v/6//r++v36/Pv69/Xr9eD92QTWCdUO2hDfEegR8w30CvMI8gfyB/IG8gbyBvIG8gD6APoA+gD7//v/+/78+wH5CPkC9PXz7PrjAt0J2xDgEugR8RD3DvoM9gnzCPIH8gbyBvIG8gbyAfsB+wD7APwA/P/8/f/5B/cL/gQD+AD0/+4D6gvoEOsR7g/wDvUR+hP4DvQI8gfyBvIG8gbyBfIB/AH8AfwB/AD9//38//YH9Qr+Agf3B/QG8AfrCugO6RHqEesR8RX4F/YT8AnxBvIG8gXyBfIF8gL9Av0B/QH9Af3//vsA+Af2C/oHAvwI8gnrCeYJ5AvjEeQV6hb0F/gV9RHuCe8F8QXyBPIE8wTzAv4C/gL+Av4C/gL/AAL+BvwH/Ab/AgjwCuIK3gneCd4L4RLsE/AT8Q7xCe4F7wPxA/ID8wPzA/MD/gP+A/4D/wUABwIDAgEDAf8H9QnsDOIK3wnfCN4I3QbcA9sD3gnkCusH7gHwAPEB8gHzAfQB9AP/A/8D/wT/BwAIAQUAA/8H+AzrD+IN4QriCOIH4gXhAd340vfS/dwE6APt/+/+8f/z//QA9QD1A/8D/wT/Bf8H/wj/Bv4G/Qf5CPQJ7wjsB+sG6gXpA+kA5/vh+uD95QDrAO3+7/zx/fT+9f72/vYDAAMABAAFAAgACP0H/Ab8BvoG+QX3BfUE8wPyA/EB8QDw//D+7//v/+//7/zw+vP79fz2/ff99wMAAwAEAAUBCAEI/wf8B/wG+wX6BPkE+AP3AvYC9gH1APX/9P/0/vP+8/zy+/P59fr3+/j8+Pz4AwADAAQABQEIBAgDB/8H/QX8BPsD+gP5AvkC+AH4AfcA9//3//f+9/32+/b59vj2+fj7+fz5/PkDAAMAAwAFAQgECAQHAAb+BPwD/AP7AvoC+gH5AfkA+QD5//n/+P74/Pj5+Pj4+Pj6+fv6/Pr8+gMAAwADAAQBBwIHAgYABf4D/QP8AvwC+wH7AfoB+gD6APr/+v/6/vr8+vn7+Pr4+vr7+/v8+/z7AgACAAIAAwAFAAQABAAD/wL+Av0C/AH8AfsB+wH7APsA+wD7//v/+/38+/36/fr9+/38/f39/f0BAAEAAQABAAEAAQABAAH/Av4B/QH9AfwB/AH8APsA+wD7APz//P/9//3+//7//v/+/v7+/v7+/gEAAQABAAAAAAAAAAAAAP8B/gH9Af0B/AH8AfwA/AD8APwA/AD9AP0A/gD/AAAAAAD/////////AQAAAAAAAAAAAAAAAAAA/wH+Af4B/QH9AfwA/AD8APwA/AD9AP0A/gD/AAAAAAAAAAAAAAAA//8AAAAAAAAAAAAAAAAAAAD/AP4B/gH9Af0B/QD8APwA/AD8AP0A/QD+AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/gH+Af0B/QD9APwA/AD8AP0A/QD9AP4A/wAAAAAAAAAAAAAAAAAAAAQABAAE/wT/BP8F/wX/Bf8G/gb+B/4H/gf9B/0H/Qf9B/0G/Qb9Bf0F/QX9BP0E/QT9BP0E/QMABAAEAAT/BP8E/wX/Bf8F/wb+Bv4H/gf+B/0H/Qf9B/0H/Qb9Bv0F/QX9Bf0E/QT9BP0E/QP9AwAEAAQABP8E/wT/Bf8F/wX/Bv4G/gf+B/4H/Qj9B/0H/Qf9Bv0G/QX9Bf0E/QT9BP0E/QP9A/0DAAQABAAEAAT/BP8F/wX/Bf8G/gb+B/4H/gj9CP0I/Qj9B/0G/Qb9Bf0F/QT9BP0E/QT9A/0D/QMABAAEAAQABAAE/wT/Bf8F/wb/Bv4H/gj+CP4J/Qn9CP0I/Qf9Bv0F/QX9BP0E/QT9A/0D/QP9AwADAAMABAAEAAQABP8F/wX/Bv8G/gf+CP4L/g79D/wN/An8B/wG/QX9BP0E/QT9A/0D/QP9A/0DAAMAAwADAAMABAAEAAT/Bf8F/wb+B/4K/g/+EPwQ+xD7DPwH/Ab9Bf0E/QT9A/0D/QP9A/0D/QMAAwADAAMAAwADAAQABAAE/wX/Bv4H/Qv9D/0P/A/7D/oN/Aj8BfwE/QT9A/0D/QP9A/0C/QL9AgACAAIAAwADAAMAAwAEAAT/Bf8G/gf8C/wO/A78DvsN+wz8B/wF/QT9A/0D/QP9Av0C/QL9Av0CAQIBAgECAQIAAgADAAMAAwAE/wX/Bv0J/Av8DPwM/Av8CvwG/QT9A/0D/QL9Av0C/QL9Av0B/QEBAgECAQIBAgECAQIBAgEDAAMABP8F/Qj8CfwJ+wr8CfwH/QX9A/0D/QL9Av0C/QH9Af0B/QH9AQEBAQEBAQEBAQEBAgECAQIBAgEDAQP/Bf0I/Aj8B/wH/AX9A/0C/QL9Af0B/QH9AfwB/AH8APwAAQABAAEBAQEBAQIBAgECAQIBAgEDAQMCAAT9Bf0F/AT8A/wB/QH9Af0B/QD8APwA/AD8APwA/AACAAIAAgACAAIAAgACAAMAAwAEAAQABQAEAQAC/gL8AfwB/AD9APwA/AD8APwA/P/8//z//P/8/wL/Av8C/wL/Av8C/wP/BP8F/wb+Bv8GAAUAAv////wB/AH8//z//P78//z//P/8//z//P/8//z/Av4C/gL+Av4C/gP+A/4F/gb9B/wH/QgABwEC/v/+/QT8BPv++/z7/Pv9+/38/vz+/P78/vz+/P4C/gL+Av4C/QP9A/0E/QX8BvwH+wj7Cf8HAgH9//v8/fv9+/v7+/v7+/z7/Pz9/P38/fz9/P38/QL9Av0C/QP9A/wD/AT8BfoG+Qf4BvcF9gT3//f69fj2+fj6+fr6+vr7+vv7+/z7/Pz8/Pz8/Pz8AvwC/AP8A/wD/AP7BPoF+Ab3BvYF9QTzA/L+8vjz9vP39fn3+ff49/n4+vn7+/v7+/z7/Pv8+/wD+wP7A/sD+wP7A/oE+gX4BfcG9QX0BPMC8f3v+e/38ff0+PX49vj2+ff6+fv6+/v7+/v7+/v7+wP7A/sD+wP7A/oD+gP5BPgF9wX1BfQE8gDv/Oz67Pnv+PL38/f0+Pb5+Pr5+vr7+vv7+/v7+/v7A/sD+wP7A/oD+gP6A/kD+AT3BPUF8wPx/+386/vs+e738Pbx9/P49vn4+vn6+vv6+/r7+vv7+/sD+gP6A/oD+gP6A/oD+QP5A/gE9gTzA/AA7fzs+uz47vbw9vH38/n3+vj6+fr6+/r7+vv6+/r7+gP6A/oC+gL6AvoD+gP6A/kD+QP2BPMD8QDu/e367ffv9vD28ffz+ff6+fr5+vr7+vv6+/r7+vv6A/oC+gL6AvoC+gL6AvoC+gL6AvkD9QLxAO/87vnv9/D28Pfy9/X5+Pr5+vr6+vv6+/r7+vv6+/oD+gP6AvoC+gL6AvoC+gL7AvwC/AL3AfIA7/3u+e/37/fx+PT4+Pn6+vr6+vr6+/r7+vv6+/r7+gP6A/oD+gL6AvoC+gL7AvwD/wP/AvkC8gLuAOz77Pnu+fD49ff69/z5+/r6+/r7+vv6+/r7+vv6A/kD+QP5A/kC+gL6AfwB/gQBBv4E9gLxA+wB6vzp++r67fjw8/zyA/f++vv7+vv6+/r7+vv5+/kD+QP5A/kD+QL5Avr//v8GAwoF/wHv/+sB6AHl/eP95P/m/erzAvEO9wj7//v6+/r7+fv5+/n7+QP5A/kD+QP5A/kC+f78/gYCCwUGAPP/6gDkAOD93vve/+QA7vQH9A35Bvv++/n7+fv5+/n7+fv5BPgE+AT4BPgD9wL1A/AG8A3zD/gE7wPkAuIA4v3f+Nz63v7q8Pbt9fLy9fL59vr4+vj6+fv5+/kE+AT4BPgE9wT2BfEI5w/gFN0T3wrZB9cD4ADj/uL53vbW9tju3uni6+Px6Pbx+fb6+Pr4+vn6+QX4BfgF+AX3BvQJ6g7jEuET2xHXDNUI2QPjAOX+5fvj99302e/a6t/q4+7l8en39Pr3+vj6+Pr4BfgF+AX3BvYH8Q3iE+EW5hPhD94K4QbmAugA6f7p/Oj65/bl8uPu5urs7Ofv5fbw+fb6+Pr4+vgG+Ab4BvgG9gjvDeIV5hXtEe0M7AjsBe0C7QDt/+397frt9+307fHv7PHs6/Hk9u359vr4+vj6+Ab5BvkG+Ab3B/AK6BPuEvUQ9QvzB/IE8gLxAfH/8f3x+/H48fXx8vLv8u/s9eb47Pn1+vj6+Pr5BvkG+Qb5B/gI9Qr0D/YQ9g/3CvYG9QT1AvUB9f/1/vT89Pn09vPy8/Hw8e717Pfv+fX6+Pv5+/kG+gb6BvoH+Qr4DPoO+Q/3DfcI+AX4A/gC+AH3//f+9/33+/b49vT08fHx8PTv9vD59vv5+/n7+QX7BvsG+wj7DPwO/w78DvkJ+Qb6BPoC+gH5AfkA+f/5/vn9+fv5+Pj09vP09PH08fn3+/r7+vv6BfwF/AX8B/wM/g7/Df0K/Ab8BPsD+wL7AfsA+wD7//v/+/77/fv7+/n79/v29vX0+vn8+/z7/PsE/QT9BP4F/gj+Cv4IAAX+A/0C/QL8AfwB/AD8APz//P/8//z+/P39/P77//r9+/v9/P39/f39/QL/Av8C/wL/Av8C/wIAAv8C/gL9Af0B/QH9AP0A/QD9//3//f/9//7+//8A///////+//7//v7+Af8B/wH/AAAAAAAAAAAB/wH/Af4B/gH9Af0A/QD9AP0A/f/+//7//gD/AAAAAAAAAAD///////8BAAEAAAAAAAAAAAAAAAD/Af8B/gH+Af4A/QD9AP0A/QD+AP4A/gD/AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wH+Af4A/gD+AP4A/gD+AP4A/gD+AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP4A/gD+AP4A/gD+AP4A/gD+AP4A/wD/AAAAAAAAAAAAAAAAAAD+//7//v/+//7//v/+//7+/v7+/v79/vz+/P78//z//P/8//3//f/+//4A/gD/AP8A/wD/AP8A//7//v/+//7//v/+//7//v7+/v7+/v3+/P78/vz//P/8//z//f/9//7//gD/AP8A/wD/AP8A/wD//v/+//7//v/+//7//v/+/v7+/v7+/f78/vz++//7//z//P/9//7//v/+AP8A/wD/AP8A/wD/AP/+//7//v/+//7//v/+//7//v7+/v79/vz++/75/vn/+v/8//3//v/+//4A/wD/AP8A/wD/AP8A//4A/gD+AP7//v/+//7//v/+//7+/v3+/P35/fj++P/5APz//f/+//7//wD/AP8A/wD/AP8A/wD//gD+AP4A/gD+//7//v/+//7//v/+/v39/fv9+v36/vsA/f/+//7/////AP8A/wD/AP8A/wAAAAD+AP4A/gD+AP4A/gD+//7//v/+//7//f79/f39/f3+/v/+//7///////8A/wD/AP8AAAAAAAAAAP8A/wD/AP4A/gD+AP4A/gD+AP4A/gD9AP3//f/9//3//v///////////wD/AAAAAAAAAAAAAAAA/wD/AP8A/wD+AP4A/gD+AP4A/gD+AP0B/QL9Av0C/QL+Af8A/wD/AP8AAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/gD+AP4A/gD+Af4B/QL9BP0E/gT+A/4C/wD/AP8A/wAAAAAAAAAAAAAAAAAAAP8A/wD/AP8A/wD/AP4A/gH/Af8B/gH+Av0E/QT+BP4D/wH/AP8A/wD/AAAAAAAAAAAAAAAAAAAA/wH/Af8B/wH/Af8B/gH+Af8B/wH/Af0B/QP9BP4D/gL/AP8A/wD/AP8AAAAAAQABAAEAAQABAAH/Af8B/wH/Af8B/gH+Af4B/gL+Av4B/QD8AP4C/wIAAAAA/wD/AP8B/wEAAQABAAEAAQABAAEAAf8B/wH/Af8B/wH+Af4B/gL9AvwE/QP8/vz6/gAAAAH+Af0AAAAC/wIAAgABAAEAAQABAAEBAQEB/wH/Af8B/wH+Af4B/gH9AvwD/AT8BfsC/P7/AAEAAvsD+gEAAAMAAwACAAIAAgABAQEBAQEBAQH/Af8B/wH/Af4B/gH+Av0C/AT7BPsF+wT8A/8DAgEE/wT9AgABAgEDAAIAAgECAQIBAgECAQIBAv8C/wL/Av8C/gL+Av4C/gL9A/0D/QP+A/4DAAMEAgUABP8CAAIBAgEBAgECAQIBAgECAQIBAgEC/gL+Av4C/wL/Av4C/gL+Af8B/wD/AP8A/wEBAQIBAwECAAL/AgACAQIBAgIBAgECAQIBAgECAQL+Av4C/gL+Av8C/wL/Av8B/wAAAAD/AP4A/gEAAQABAAH/AQACAAIBAgICAgICAgICAgICAgICAv4C/gL+Av4C/gL/Av8C/wL/AQAAAf4A/QH9Af4B/gH/AQABAQIBAgICAgICAgICAgIDAgMCAwID/gP+A/4D/gP+A/8D/wL/AgABAQAC/gH+Av0C/AH9Af8BAAEBAQICAgICAgICAwIDAgMCAwIDAgP+A/4D/gP+A/4D/gP/A/8DAAIBAQL+A/0D/AL8Av0C/gEAAQEBAgIDAgMCAwIDAgMCAwIDAgMCA/4D/gP+A/4D/gP+BP4E/wMAAwICA/8E/gP9A/wC/QL9Av8BAQIDAgQDBAMEAwQDBAMEAwQDBAME/QT9BP0E/gT+BP4E/gT+Bf8FAgUEAwUBBQAE/wP/AgACAgIFBAcEBgQFAwUDBAMEAwQDBAMEAwT9BP0E/QT9BP0E/QX9Bf0H/Qr/CgIIAwYEBQMFAgUCBgIIBAoJDAgLBQcEBgQFBAUEBQMFAwUDBP0E/QT9BP0F/QX8BfwH/An7DPsM/woACQEJAgkBCwEMAg0GDQwOCQ4GCwUHBAYEBQQFBAUEBQQF/AX8BfwF/AX8BfwG+wj7C/kM+Av9C/8LAAwBDQAOAA4BDwYODQ0MDQgMBgkFBwUGBAYEBQQFBAX8BfwF/AX7BfsG+wf5CPkK9wr4CvsK/gsADQEOAA//D/8PAw4MDA4LCQwHCgYHBQcFBgUGBQYEBvsF+wX7BfsF+gb5B/gJ+An5CPoJ+woBDgMPAg4ADv0R+xP/DwcLCgsJDAkMBggFBwUGBQYFBgUG+wX7BfsF+gb6BvgI9wn3CvkK+gn8CgENAw4CDQEN/w/+EAANBAwFDwgPCQ0HCQYHBQcFBgUGBQb7BfsF+gX6BvkG9wj1CfUK9gv4CvwJ/wkCCwELAQsADAEMAgsECwYQCBAJDQcJBggGBwYHBQYFBvsF+gX6BfoG+Ab2CPMJ8wrzC/UM+Qv+CQAJAAkBCgEKAQoCCgULBw0JDgoMCAkHCAYHBgcGBwYG+gX6BfoF+QX4BvQH8gnxCvIK8wz4C/4J/wgACQEJAQkCCQMKBQsIDAoMCgsJCQcIBgcGBwYHBgf7BfoF+gX5BfgG9AfyCPIJ8QrzC/kJ/gj/CAAIAQgBCAIIAwkGCggLCQsKCgkJBwgGBwYHBgcGB/sE+wT6BfkF+AX1BvMH8wjzCfYJ+wj+B/8HAAcBBwEHAggDCAYJCAoJCgkKCQkICAYHBgcGBgYG+wT7BPsE+gT4BfYF9Qb1B/YI+Af8B/4G/wYABgAGAQcCBwMHBQgICggKCAoICQgIBgcGBwYGBQb8BPwE+wT7BPkE+AX3BvcH9wf6Bv0G/gb/BgAGAAYBBgIGAwYEBwcKBwoICggKBwgGBwYGBQYFBv0D/QP9A/wD+wP6BfkG+Qf6B/0F/gX/Bf8FAAUABQEFAQUCBQMGBQgHCgcKBwoHCAUHBQYFBgUF/gL+Av4C/gL+Av0D/AX8Bv0F/gT/BP8EAAQABAAEAQQBBAIFAgUDBQQHBQcGCAUHBQYEBQQFBAX+Av4C/gL/Av8C/wIABP8E/wT/BP8EAAQABAAEAAQBBAEEAQQBBAIEAgQCBAMFBAUEBQQEAwQDBP8B/wH/Af8B/wH/AgADAAMAA/8DAAMAAwADAAMAAwADAQMBAwEDAQMBAwEDAgMDAwMDAgMCAwID/wH/Af8B/wEAAQABAAEAAgACAAIAAwADAAMAAwADAAMBAwEDAQMBAgECAAEBAQEBAQEBAgICAgL/AQABAAEAAAAAAAAAAQABAAIAAgACAAIAAwADAAMAAwADAAIAAgACAAEAAQAAAAAAAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAEAAQACAAIAAgACAAIAAwACAAIAAgACAAIAAQAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQABAAIAAgACAAIAAgACAAIAAgACAAIAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAgACAAIAAgACAAIAAgACAAIAAgABAAEAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQACAAL/Av8C/wL/Av4C/gL9Av0C/QH9Af0B/gH/Af8BAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAIAAv8C/wL/Av8C/gL+Av0C/AL8Af0B/QH+Af8B/wEAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQAC/wL/Av8C/wL+Av0C/AL8AvwC/AH9Af4B/wH/AAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAIAAv8C/wL/Av4C/gL8AvwC/AL7Af0B/gH/AP8AAAAAAAAAAAAAAAEAAQABAQABAAEAAQABAAEAAgACAAL/Av8C/gP+A/0D/AL8AvwB/QH/AP8AAAAAAAAAAAAAAAEAAQABAAEBAAEAAQABAAEAAQABAAIAAv8C/wL/A/4D/QP9Av0C/QH+Af8AAAAAAAAAAAABAAEAAQABAAEAAQEAAQABAAEAAQABAAEAAgACAAIAAv8D/wP/A/4C/gL/Af8AAAAAAAAAAQABAAEAAQABAAEAAQABAQABAAEAAQABAAEAAQABAAIAAgACAAP/A/8C/wIAAQABAQABAAEAAQABAAEAAQABAAEAAQABAAEBAQEBAQEBAQEAAQABAAEAAQABAAIAAgACAAIAAgABAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQEBAQEBAQEBAQEBAQEBAQABAAEAAQABAAEAAQABAAEBAAL/Av8CAAIAAgACAAIAAQABAAEAAQABAQEBAQEBAQEBAQEBAQEBAQEBAQABAAEAAf8B/wH/AQABAQAC/wP/BAADAAIAAgACAAIAAQABAAEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAP8A/gH+Af4B/wEAAQIAAwAEAAQAAwACAAIAAgACAAEAAQEBAQEBAQEBAQEBAQEBAQEBAQAAAP8A/wD+AP4B/gL/AgECAgEDAAQABAADAAIAAgACAAIBAgECAAEAAQABAAEAAQABAAEBAQEAAP8A/wD+AP4A/gL/AwEDAQIBAQIAAwADAAMAAgECAQIBAgECAQIAAgACAAIAAgACAAIAAgABAQAA/wD9APoA+wD8Av0D/QP8Av0BAAABAAMAAwECAQIBAgECAQIBAgACAAIAAgACAAIAAgACAAEA/wD8APgA9gD2AfYC9gL1AvUB9gH6Af4BAgECAQIBAgECAQIBAQEBAAIAAgACAAIAAgACAAIAAQD/APkA9gH1AfMC8QLwA/AC8QHzAfYC/AIAAQEBAQEBAQEBAQEBAQEBAgACAAIAAgACAAIAAgABAP//+wD2AfQB7wHsAuwC7ALtAfEB9gL8Av8BAQEBAQEBAQEBAQEBAQEDAQMBAwECAAIAAgACAAEAAP78//YA8wDuAesC6gLqAusC7gP1Av0C/wEAAQEBAQEBAQEBAQEBAQMBAwEDAQMBAwECAAIAAv8B/P379/7y/+4B6gHoAukC6gTsB/QD/QL/AQABAQEBAQEBAQEBAQEBAwEDAQMBAwEDAQMBAwEDAAL8/vr3/vD/7ADpAecB5wHnA+kG9AL+AQABAAEBAQEBAQEBAQEBAQEEAQQBBAEEAQQBBAEDAQMBAwEC/vn97/7s/+gA5gHmAeYB6QD3Af8BAAEAAQEBAQEBAQEBAQEBAQQBBAEEAQQBBAIEAgQCBAIEAgT9//r4/PH97P7pAOkC7ALzAPwBAAEAAQEBAQEBAQEBAQEBAQECBAIEAgQCBAIFAgUCBQIFAwYDB/8G+v/5+fv0/vEB8gP3Af4AAQABAQEBAQEBAQEBAQEBAQEBAQIFAgUCBQIFAgUCBQIGAgYDCAQJAgv/CfsC/Pz/+QD6AAAABAADAAIBAQEBAQEBAQEBAQEBAQECAwUDBQMFAwUDBQMGAwYCCAMKBQsFDAMLAAf/AAD9AP//A/4F/gQAAgEBAQEBAgECAQIBAgECAQIDBQMFAwUDBQMGAwYDBwIKBAwIDggNBwsFBwIBAf8B//8C+QX3Bv4DAQICAgECAQIBAgECAQIBAgMFAwUDBQMGAwYDBwMIAg4CEgQTBREGDAYGBQECAAL/AwP+CvoMAAoEBgMDAQIBAgECAQIBAgECBAUEBQQFBAYEBgQHAwoBFf4c/Rz+FgEKBgMGAQMAA/8HAQcNBhMHEwcNAwUBAwECAQIAAgACAAIFBQUFBQUFBQUGBQcFCQQQAhgAGwEUBAcIAQYABP8D/gf/CAkHEAYOBQkCBQEDAAIAAgACAAIAAgUFBQUFBQUFBgYGBgcICAoJCwkMCAcH/wf/BgAF/wT8BfkG/gUEAwQCBQEEAAMAAgAC/wL/Av8CBgUGBQYFBgUHBQgFCgYLBwsGCwQJAgcABgAFAAUABP8E/AX8BP8BAf8D/wP/Av8C/wL/Av8B/wEGBAYEBwQHBAgECgQNBQ4FDQUMBAkCBwEGAQUBBAAEAAMAA/8BAP4B/AL8Av0B/QH+Af4B/gH+AQcEBwQHBAgECQQMAw0DDgQOBQwECQMGAgUBBQEEAQMBAwECAQAC/QL7AfoA+wD8APwB/QH9Af0BBwMHAwcDCAMKAwwCDgMOBA0FCwUIAwYCBQIEAgMCAwICAgECAAP9A/oC+P74/fr/+wD8APwA/AAHAwcDCAMIAwoDDQMOBA0FDAYJBQcDBQMEAgQCAwICAgECAQP/BPwF+QL2+/X5+P36APsA+wD7AAcDBwMIAwkCCwINBA0GDQcMBwkFBgMFAwQDAwICAgICAQMAA/8E+wX4A/X88/b2+vr/+gD7APsABwIHAgcCCAILAg4DDgYNBwsGBwQFAwQDAwMDAwIDAQMBAwAD/wT7BfcE9P/y+PT6+f/6APsA+wAGAgYCBwIIAQwBDwEPAw0FCQUGAwQDAwMDAwIDAgMBAwADAAP+A/sE9APwAvD+8/75//oA+wD7AAUBBQEGAQcBCwAOAA8BCwIGAwQDAwMDAgICAgIBAgECAAMAA/8D/QP1A/AC7wDzAPkA+wD7APsABAEEAQQBBQAI/wv/CgEHAgQCAwIDAgICAgIBAgECAQIAAgAC/wL+AvoC9QLzAPX/+wD7APwA/AACAQIAAgACAAIAAwACAQIBAgICAgICAgICAgECAQIBAgACAAL/Av8C/gH9Af0A/QD+AP0A/QD9AAEAAQABAAAAAAAAAAAAAQEBAQICAgIBAgECAQIBAgACAAIAAgACAAEAAQABAAAAAAAA/wD/AP8AAQABAAAAAAAAAAAAAAAAAQEBAQIBAgECAQIBAgECAAIAAgACAAIAAQABAAAAAAAAAAAAAP8A/wAAAAAAAAAAAAAAAAAAAAABAQEBAQECAQIBAgECAQIAAgACAAIAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQIBAgECAQIBAgACAAIAAgABAAEAAQAAAAAAAAAAAAAAAAAA"}};var ui=(i,e,t)=>i+(e-i)*t,Rv=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Nf=-200,Xr=[-106,367],dl=[-5,30.8],Kc=[-6.2,-91.3],$c=[-7.5,133.2],Vs=Math.hypot(...Kc),Iv=Math.hypot(...$c),Yr=132,jc=342;function Uf(i){let e=0,t=0,n,s,r,a=1-.24*Math.sin(Math.PI*Math.min(1,Math.max(0,(i-Yr)/(jc-Yr)))),o=Iv*a;for(let l=0;l<24;l++){e=t/2;let c=Math.cos(e),h=Math.sin(e);n=[Nf+c*dl[0]-h*dl[1],i+h*dl[0]+c*dl[1]];let f=Xr[0]-n[0],u=Xr[1]-n[1],d=Math.min(Math.hypot(f,u),Vs+o-.01),p=Math.atan2(u,f)+Math.acos((Vs*Vs+d*d-o*o)/(2*Vs*d));s=[n[0]+Vs*Math.cos(p),n[1]+Vs*Math.sin(p)],t+=.6*(p-Math.atan2(-Kc[1],-Kc[0])-t)}return r=Math.atan2(s[1]-Xr[1],s[0]-Xr[0])-Math.atan2($c[1],$c[0]),{"bench-fist":[Nf,i,e],"bench-fore":[...s,t],"bench-upper":[...Xr,r,a]}}var Of=(i,e)=>[[452,i],[1051,i],[516,i],[955,i],...e,[598,764],[869,764],[575,812],[888,812]],Dv=i=>{let e=(734.8-i)/208.4,t=i-254,n=600.5-94.5*e-45*e*e;return Of(i,[[633,i-40],[833,i-40],[641,i-144],[829.5,i-144],[665.5,t],[807,t],[738,t-70-9*e],[684.5,n],[782,n],[607+33*e*e,625-11*e*e],[861-38*e*e,625-11*e*e]])},Xi=(i,...e)=>[i,Of(i,[[e[0],i-40],[e[1],i-40],...e.slice(2)])],pl={sumo:{keys:[Xi(734.8,652,806,[653,578],[810,593],[667,473],[798,476],[729,404],[683,601],[774,603],[609,627],[856,626]),Xi(693.2,652,806,[654,548],[811,550],[667,437],[800,437],[735,365],[689,583],[779,582],[607,625],[862,628]),Xi(650.4,632,836,[640,507],[829,507],[665,394],[808,394],[739,314],[685,558],[786,558],[597,627],[870,624]),Xi(610,633,833,[641,469],[829,468],[666,357],[807,357],[738,284],[687,528],[782,528],[600,632],[863,634]),Xi(565.2,634,832,[641,421],[830,421],[664,311],[808,311],[739,236],[686,483],[785,483],[618,610],[849,611]),Xi(549.2,635,832,[642,409],[829,408],[665,295],[809,296],[740,218],[685,477],[785,476],[624,609],[845,609]),Xi(526.4,636,832,[643,384],[828,385],[665,271],[808,271],[739,192],[685,460],[784,462],[636,610],[829,611])],path:Dv,fade:[.25,.75],flow:Ff.sumo,feet:764,shapes:[[8,8,46,8,50],[9,9,46,8,50],[10,10,52,8],[8,9,24,5],[8,11,20,3],[9,12,20,3],[11,12,30,4],[11,13,28,5],[12,14,28,5],[13,15,24,6],[14,16,24,6],[15,17,32,30],[16,18,32,30]]}};function Bv({keys:i,path:e,shapes:t},n,s){let r=e(n),a=i[s][1],o=i[s+1][1],l=t.map(([c,h,f,u,d])=>{let p=r[c],x=d?p:r[h],m=v=>[r[v],a[v],o[v]],[g,M,b]=m(c),[y,P,E]=m(d?c:h);return[p[0],p[1],x[0]-p[0],x[1]-p[1],f,u,d||0,M[0]-g[0],M[1]-g[1],P[0]-y[0],P[1]-y[1],b[0]-g[0],b[1]-g[1],E[0]-y[0],E[1]-y[1]]});return(c,h)=>{let f=0,u=0,d=0,p=0,x=0;for(let m of l){let g=c-m[0],M=h-m[1],b=0,y;if(m[6]){let E=Math.hypot(g/m[4],M/m[6]);y=E<=1?0:(E-1)*Math.min(m[4],m[6])}else{let E=m[2]*m[2]+m[3]*m[3];b=E?Math.min(1,Math.max(0,(g*m[2]+M*m[3])/E)):0,y=Math.max(0,Math.hypot(g-b*m[2],M-b*m[3])-m[4])}let P=m[5]/(y*y+40);f+=P,u+=P*ui(m[7],m[9],b),d+=P*ui(m[8],m[10],b),p+=P*ui(m[11],m[13],b),x+=P*ui(m[12],m[14],b)}return[u/f,d/f,p/f,x/f]}}function Lv({box:[i,e],step:t,w:n,h:s,data:r}){let a=atob(r),o=Int8Array.from(a,l=>l.charCodeAt(0));return(l,c,h,f)=>{let u=Math.min(n-1.001,Math.max(0,(c-i)/t)),d=Math.min(s-1.001,Math.max(0,(h-e)/t)),p=u|0,x=d|0,m=u-p,g=d-x,M=2*(l*n*s+x*n+p),b=2*n;for(let y of[0,1])f[y]=ui(ui(o[M+y],o[M+y+2],m),ui(o[M+b+y],o[M+b+y+2],m),g)/4;return f}}function zf(i,e,t,n,s,r=52,a=44){let{keys:o,flow:l,feet:c,order:h=2.1,fade:f=[.3,.7]}=i,u=Math.min(...t.map(O=>O[0]))-16,d=Math.min(...t.map(O=>O[1]))-16,p=Math.max(...t.map(O=>O[2]))+24,x=Math.max(...t.map(O=>O[3]))+6,m=new _t(1,1,r,a),g=m.attributes.position,M=g.count,b=new Float32Array(M),y=new Float32Array(M),P=new Float32Array(M*2),E=new Float32Array(M*2);for(let O=0;O<M;O++)b[O]=ui(u,p,g.getX(O)+.5),y[O]=ui(d,x,.5-g.getY(O)),g.setXYZ(O,...n(b[O],y[O]),0);m.setAttribute("ua",new St(P,2)).setAttribute("ub",new St(E,2));let v=new dt({transparent:!0,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},m:{value:0}},vertexShader:"attribute vec2 ua,ub;varying vec2 p,q;void main(){p=ua;q=ub;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s("varying vec2 p,q;uniform sampler2D a,b;uniform float m;vec4 s(sampler2D t,vec2 u){ vec4 c=texture2D(t,u); c.a*=step(0.,min(min(u.x,u.y),min(1.-u.x,1.-u.y))); return vec4(c.rgb*c.a,c.a); } void main(){ vec4 c=mix(s(a,p),s(b,q),m); if(c.a<.01)discard; gl_FragColor=vec4(c.rgb/c.a,c.a); }")}),w=new rt(m,v);w.frustumCulled=!1,w.renderOrder=h;let z=null,R=l?.data&&Lv(l),L=[0,0];return w.pose=O=>{if(O===z)return;z=O;let Y=0;for(;Y<o.length-2&&(O-o[Y+1][0])*(o[1][0]-o[0][0])>0;)Y++;let D=t[Y],q=t[Y+1],se=Bv(i,O,Y),Q=(O-o[Y][0])/(o[Y+1][0]-o[Y][0]),de=O-(o[Y][0]+o[Y+1][0])/2;v.uniforms.a.value=e[Y],v.uniforms.b.value=e[Y+1],v.uniforms.m.value=Rv(...f,Q);for(let ee=0;ee<M;ee++){let le=b[ee],oe=y[ee],[De,Fe,te,xe]=se(le,oe);R&&R(Y,le,oe-de*(c?Math.min(1,Math.max(0,(c-oe)/214)):1),L);let Ee=Q*L[0],Se=Q*L[1],Ae=(1-Q)*L[0],Re=(1-Q)*L[1];P[ee*2]=(le+De-Ee-D[0])/(D[2]-D[0]),P[ee*2+1]=1-(oe+Fe-Se-D[1])/(D[3]-D[1]),E[ee*2]=(le+te+Ae-q[0])/(q[2]-q[0]),E[ee*2+1]=1-(oe+xe+Re-q[1])/(q[3]-q[1])}m.attributes.ua.needsUpdate=m.attributes.ub.needsUpdate=!0},w}var qr={"bench-body":[275,70,876,837],"bench-legs":[332,449,819,641],"bench-chest":[465,304,687,437],"bench-bar":[21,705,1130,957],"bench-fist":[543.7,809.4,614.9,874.1],"bench-fore":[540.1,737.6,604.1,859.2],"bench-upper":[530.3,811.2,623.1,990.4],sumo0:[543.2,331.2,928.8,831.2],sumo1:[543.2,298.4,928.8,831.2],sumo2:[543.2,247.2,928.8,831.2],sumo3:[543.2,215.2,928.8,831.2],sumo4:[543.2,172.8,928.8,831.2],sumo5:[543.2,152,928.8,831.2],sumo6:[543.2,124.8,928.8,831.2],sarm:[618.4,333.6,860.8,518.4],sbar:[420,652.8,1052,816.8],sl:[640,693.6,691.2,756],sr:[780.8,693.6,835.2,756],coach0:[176,64,452.8,838.4],coach1:[176.8,64,460,838.4],coach2:[176,64,452.8,838.4],desk:[178,88,975,836],...Object.fromEntries([0,1,2,3,4].map(i=>["turn"+i,[612,92,944,432]]))},Fv=[[276,102],[587,122],[599,329],[290,366]],th=["bench-body","bench-upper","bench-chest","bench-fore","bench-legs","bench-bar","bench-fist"],Hf=["gym",...th.map(i=>"gym-"+i)],Nv=[...Object.keys(qr).filter(i=>!th.includes(i)).map(i=>"gym-"+i),"gym-icon","gym-app"],Ws=8.3,ml=8.4,Gf=10,Uv=Ws+ml+Gf,Ov=.1,eh=.3,qi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Tt=(i,e,t)=>{let n=qi((t-i)/(e-i));return n*n*(3-2*n)},Yi=(i,e,t)=>i+(e-i)*t;function kf(i,{projector:e,shadow:t,quad:n,frag:s,rnd:r,LIVE:a,breath:o}){let l=[{fit:1.08,y:[1.04,.82],x:[0,0],z:4.75,pz:5.6,flip:1,off:0},{fit:1.06,y:[1.06,.9],x:[-.22,.02],z:4.75,pz:5.5,flip:-1,off:-.28},{fit:.78,y:[1.14,.86],x:[.3,.04],z:4.7,pz:4.25,flip:1,off:1.35}],c=new zt,h=e(i.gym,{src:[0,.9,4],f:1.0164,hy:.4814,far:16228990,back:-3.4,rim:1}),f=14,u=-3.4;c.add(n([-f,0,u],[f,0,u],[f,0,6],[-f,0,6],h,48),n([-f,0,u],[f,0,u],[f,8,u],[-f,8,u],h,48));let d=[0,1,2].map(F=>{let Z=new zt;return Z.visible=!F,c.add(Z),Z}),p={},x=[[.0019,576],[.00225,655],[.00206,560]],m=834,g={b:0,c:1,s:1,d:2,t:2},M=45,b={value:1},y=F=>(Z,G)=>[(Z-x[F][1])*x[F][0],(m-G)*x[F][0]];function P(F,Z){let G=g[F[0]],[_,A,I,$]=qr[F],[V,ie]=y(G)(_,A),[K,X]=y(G)(I,$),C=new _t(K-V,ie-X,.../[ct]/.test(F[0])?[30,80]:[1,1]);C.translate((V+K)/2,(ie+X)/2,0);let H=new rt(C,new dt({transparent:!0,depthWrite:!1,side:Ct,uniforms:{map:{value:Z},glow:b,pen:{value:0},from:{value:F[0]==="t"?.33:-9},body:{value:F[0]==="t"?new pt(.9,1.16,1.19,1.27):new pt(.95,1.34,1.4,1.47)},pose:{value:new pt(0,0,F[0]==="t"?.55:-.79,0)}},vertexShader:a+"varying vec2 u;uniform float pen,from;void main(){u=uv;vec3 p=mix(position,live(position),smoothstep(from-.04,from+.04,position.x));vec2 h=(position.xy-vec2(-.69,1.13))/.09;p.xy+=vec2(pen,pen*.35)*exp(-dot(h,h));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:s("varying vec2 u;uniform sampler2D map;uniform float glow;void main(){vec4 c=texture2D(map,u);if(c.a<.01)discard;c.rgb*=mix(1.,glow,smoothstep(.60,.80,c.r-c.b));gl_FragColor=c;}")}));return H.renderOrder=2,H.frustumCulled=!1,H.visible=!1,d[G].add(H),p[F]=H}th.forEach((F,Z)=>{let G=P(F,i["gym-"+F]);G.visible=!0,G.renderOrder=2+Z*.01});let E={},v=new zt;v.scale.x=-1,d[0].add(v);for(let F of["bench-upper","bench-fore","bench-fist"]){let Z=E[F]=new rt(p[F].geometry,p[F].material);Z.renderOrder=p[F].renderOrder,Z.frustumCulled=!1,v.add(Z)}function w(F,Z,G=600,_=264){let A=document.createElement("canvas");A.width=1152/2,A.height=_/2;let I=A.getContext("2d");I.scale(.5,.5),I.translate(0,-G);for(let[T,W,k,he,ue,fe]of Z){let Te=Math.max(1,Math.round(Math.hypot(k-T,he-W)/(ue*.6))+1);for(let Ve=0;Ve<Te;Ve++){let ge=Te>1?Ve/(Te-1):0;I.save(),I.translate(Yi(T,k,ge),Yi(W,he,ge)),I.scale(1,.26);let Le=I.createRadialGradient(0,0,0,0,0,ue);Le.addColorStop(0,`rgba(30,14,12,${fe})`),Le.addColorStop(.5,`rgba(30,14,12,${fe*.45})`),Le.addColorStop(1,"rgba(30,14,12,0)"),I.fillStyle=Le,I.fillRect(-ue,-ue,2*ue,2*ue),I.restore()}}let $=new xn(A);$.colorSpace=bt;let[V,ie]=y(F)(0,G),[K,X]=y(F)(1152,G+_),C=new _t(K-V,ie-X);C.translate((V+K)/2,(ie+X)/2,-.002);let H=new rt(C,new ln({map:$,transparent:!0,depthWrite:!1,fog:!1}));return H.renderOrder=1,H.frustumCulled=!1,d[F].add(H),H}w(0,[[330,806,822,806,190,.07],[322,792,408,786,36,.5],[744,786,830,792,36,.5],[300,648,304,648,36,.42],[848,648,852,648,36,.42],[500,828,652,828,38,.55]]),w(1,[[240,826,420,806,120,.12],[210,812,282,828,36,.5],[342,786,436,799,34,.46],[600,822,960,822,120,.07],[600,820,666,800,34,.48],[898,800,966,820,34,.48]]),w(2,[[300,800,860,800,200,.07],[222,744,222,744,30,.5],[378,824,462,824,46,.5],[583,639,583,639,24,.4],[556,762,650,764,36,.5],[690,710,740,710,28,.4],[702,757,702,757,22,.45],[808,794,808,794,22,.45],[930,768,930,768,22,.45],[897,721,897,721,18,.35],[808,772,808,772,120,.22]]);let z=w(1,[[561,806,561,806,52,.75],[1e3,806,1e3,806,52,.75]]),R=document.createElement("canvas");R.width=R.height=32;{let F=R.getContext("2d"),Z=F.createRadialGradient(16,16,0,16,16,16);Z.addColorStop(0,"#fff"),Z.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=Z,F.fillRect(0,0,32,32)}let L=new xn(R),O=110,Y=new Float32Array(O*3),D=[];for(let F=0;F<O;F++)Y[F*3]=r(-1.5,1.5),Y[F*3+1]=r(0,2.8),Y[F*3+2]=r(-1.2,1.3),D.push(r(.02,.08));let q=new At().setAttribute("position",new St(Y,3)),se=new kn(q,new ii({map:L,color:16773599,size:.035,transparent:!0,opacity:.5,depthWrite:!1}));se.renderOrder=3,se.frustumCulled=!1,c.add(se);let Q=56,de=new Float32Array(Q*3),ee=Array.from({length:Q},(F,Z)=>{let G=r(0,Math.PI*2),_=r(.25,1);return[y(1)(Z%2?1e3:561,0)[0],.06,Math.cos(G)*_*.55,r(.15,.75),Math.sin(G)*_*.35]}),le=new At().setAttribute("position",new St(de,3)),oe=new kn(le,new ii({map:L,color:15326411,size:.1,transparent:!0,opacity:0,depthWrite:!1}));oe.renderOrder=3,oe.frustumCulled=!1,d[1].add(oe);let De=(F,Z,G)=>{let _=document.createElement("canvas");_.width=F,_.height=Z;let A=_.getContext("2d");G(A);let I=new xn(_);return I.colorSpace=bt,{x:A,tx:I}},Fe="#1B1712",te=De(256,256,F=>{F.lineJoin=F.lineCap="round",F.fillStyle="#fff",F.strokeStyle=Fe,F.lineWidth=11,F.beginPath(),F.ellipse(128,108,108,90,0,2.35,2.35+5.7),F.lineTo(34,238),F.closePath(),F.fill(),F.stroke(),F.strokeStyle="#F0357F",F.lineWidth=27,F.beginPath(),F.moveTo(82,110),F.lineTo(115,143),F.lineTo(176,76),F.stroke()}),xe=new rt(new _t(.46,.46).translate(.23,.23,0),new ln({map:te.tx,transparent:!0,depthWrite:!1,fog:!1}));xe.position.set(-.66,1.5,.02),xe.renderOrder=4,xe.visible=!1,d[1].add(xe);let Ee=720,Se=450,Ae=De(Ee,Se,()=>{}),[Re,nt]=x[2],Oe=Fv.map(([F,Z])=>[(F-nt)*Re,(m-Z)*Re]);{let F=new _t(1,1,20,14),Z=F.attributes.position,[G,_,A,I]=Oe,$=_[0]-A[0],V=I[0]-A[0],ie=_[1]-A[1],K=I[1]-A[1],X=G[0]-_[0]+A[0]-I[0],C=G[1]-_[1]+A[1]-I[1],H=$*K-V*ie,T=(X*K-V*C)/H,W=($*C-X*ie)/H;for(let he=0;he<Z.count;he++){let ue=Z.getX(he)+.5,fe=.5-Z.getY(he),Te=T*ue+W*fe+1;Z.setXYZ(he,((_[0]-G[0]+T*_[0])*ue+(I[0]-G[0]+W*I[0])*fe+G[0])/Te,((_[1]-G[1]+T*_[1])*ue+(I[1]-G[1]+W*I[1])*fe+G[1])/Te,0)}let k=new rt(F,new ln({map:Ae.tx,fog:!1,depthWrite:!1,transparent:!0}));k.renderOrder=1.5,k.frustumCulled=!1,d[2].add(k)}let Xe=["#FF7A33","#F0357F","#FFC46B","#2EA6E6","#EFE3D2"],Ye=Array.from({length:40},(F,Z)=>{let G=[0,1,1,2,2,3,2,1][Z%8],_=1+Math.floor(r(1,4));return{ind:G,bits:Array.from({length:_},()=>[r(34,130),Xe[Math.floor(r(0,5))]])}}),ce=-1;function _e(F){let Z=Math.min(26,F*6.4),G=F-5.5,_=G<0?Math.floor(Z*4)+(F>4.1?Math.floor((F-4.1)*30):0):G<2.9?1e3+Math.floor(G*40):9999;if(_===ce)return;ce=_;let A=Ae.x;A.setTransform(1,0,0,1,0,0),A.fillStyle="#1E1821",A.fillRect(0,0,Ee,Se),A.fillStyle="#2B2230",A.fillRect(0,0,Ee,34),["#FF5F57","#FEBC2E","#28C840"].forEach(($,V)=>{A.fillStyle=$,A.beginPath(),A.arc(24+V*24,17,7,0,7),A.fill()});let I=Math.max(0,Z-12);for(let $=Math.floor(I);$<Z;$++){let V=Ye[$%40],ie=60+($-I)*31;if(ie<40)continue;A.globalAlpha=1-Tt(-.05,.22,G);let K=Tt(0,.16,F-4.25-($-I)*.065);A.fillStyle="#6B5C72",K<1&&A.fillRect(22,ie+3,14,7),K>0&&(A.strokeStyle="#3DDC84",A.lineWidth=5,A.lineCap=A.lineJoin="round",A.beginPath(),A.moveTo(29-9*K,ie+7),A.lineTo(29-2*K,ie+7+7*K),A.lineTo(29+10*K,ie+7-8*K),A.stroke());let X=58+V.ind*34,C=(Z-$)*V.bits.reduce((H,T)=>H+T[0]+12,0);for(let[H,T]of V.bits){let W=qi(C,0,H);if(W>3&&(A.fillStyle=T,A.beginPath(),A.roundRect(X,ie,W,14,7),A.fill()),X+=H+12,C-=H+12,C<=0)break}$+1>=Z&&G<0&&Math.floor(F*3)%2===0&&(A.fillStyle="#fff",A.fillRect(X,ie-4,4,22)),A.globalAlpha=1}if(G>.1){let $=.65+.38*Tt(.1,.36,G)-.03*Tt(.36,.5,G),V=Tt(1,1.45,G),ie=Tt(1.25,1.95,G),K=Yi(320,200,V)*$,X=Yi(Ee/2,Ee*.225,V),C=242;if(A.save(),A.globalAlpha=Tt(.1,.28,G),A.translate(X,C),A.beginPath(),A.roundRect(-K/2,-K/2,K,K,K*.22),A.shadowColor="rgba(255,122,51,.9)",A.shadowBlur=46,A.fillStyle="#000",A.fill(),A.shadowBlur=0,A.clip(),A.drawImage(i["gym-icon"].image,-K/2,-K/2,K,K),A.restore(),ie>0){let H=i["gym-app"].image,T=700,W=T*H.width/H.height,k=Ee*.45,he=Yi(Se+10,54,ie);A.save(),A.beginPath(),A.roundRect(k,he,W,T,24),A.fillStyle="#000",A.fill(),A.lineWidth=9,A.strokeStyle="#4A4048",A.stroke(),A.clip(),A.drawImage(H,k,he,W,T),A.restore()}}Ae.tx.needsUpdate=!0}_e(0);let ve=new rt(new _t(2,2),new dt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},span:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:s(`varying vec2 u;uniform float k,span;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){ float n=floor(u.y*11.+.15*u.x), d=h(n)*.30, a=clamp((k*1.9-d)/.62,0.,1.), b=clamp((k*1.9-.98-d)/.62,0.,1.), x=u.x/span; a=mix(a,a*a*(3.-2.*a),.5); b=mix(b,b*b*(3.-2.*b),.5); if(x>a||x<b) discard; float c=mod(n*2.+floor(n/3.),6.)+.5; vec3 v=c<1.?vec3(.96,.21,.50):c<2.?vec3(1.,.48,.20):c<3.?vec3(1.,.77,.42):c<4.?vec3(.77,.16,.28):c<5.?vec3(1.,.95,.90):vec3(1.,.36,.30); gl_FragColor=vec4(pow(v,vec3(2.2)),1.); }`)}));ve.renderOrder=20,ve.frustumCulled=!1,ve.visible=!1,c.add(ve);let Pe=!1,J=null,ae=-1,pe=0,me={g:c,smooth:!0,arrive:1.1,pose:0,glimpse:0,fit:.96,wide:62,bg:16228990,cam:[[.3,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5],[0,.96,0],49],pre:[[.15,1.1,4],[0,1.05,0],27]},be=(F,Z)=>Yi(pl[F].keys[0][0],pl[F].keys.at(-1)[0],Z);function Ce(F){let Z=x[0][0],G=Uf(F);p["bench-bar"].position.y=(m-F)*Z;for(let _ in G)for(let A of[p[_],E[_]])A.position.set(G[_][0]*Z,(m-G[_][1])*Z,0),A.rotation.z=-G[_][2],A.scale.y=G[_][3]||1}Ce(Yr);function B(F){let Z=x[1][0];p.pull.pose(F);for(let[G,_,A]of[["sarm",0,526.4],["sbar",0,734.8],["sl",-19,734.8],["sr",27,734.8]])p[G].position.set((M+_)*Z,(A-F)*Z,0)}let Ze=(F,Z,G=.34)=>F-Z*(Math.sin(2*Math.PI*(F-G))+Math.sin(2*Math.PI*G))/(2*Math.PI);function ze(F){let Z=X=>X*X*X*(4-3*X),G=F>4.2,_=F-(G?4.3:.7),A=G?1.5:1.2,I=qi((_-1.85)/A),$=_<0?0:_<1.3?Z(_/1.3):_<1.85?1:Z(1-Ze(I,G?.5:.2));Ce(Yi(Yr,jc,$));let V=Tt(-.45,.35,_)*(1-Tt(.5,1.1,I)),ie=p["bench-chest"],K=1+.075*V-.03*Tt(.94,1,$)+.012*o(F,2.2)*(1-V);return ie.scale.y=K,ie.position.y=y(0)(0,437)[1]*(1-K),b.value=.78+.22*Tt(0,1,$)+(G?.34:.2)*Tt(0,.12,I)*(1-Tt(.75,1,I)),0}function qe(F){let Z=(K,X,C)=>K<0?0:Math.pow(Tt(0,1,Ze(qi(K/X),C,.42)),1.25),G=F<3.8?F-2.25:F-6.4,_=(F<3.05?Z(F-.9,1.35,0):F<3.8?1-Math.pow((F-3.05)/.75,1.7):Z(F-4.8,1.6,.45))-(G>0&&(F<3.05||F>6.4)?.02*o(G,F<3.05?.8:1.7):0),A=F>6.6,I=F>3.98&&F<4.86,$=Tt(3.8,3.98,F)*(1-Tt(4.86,5.04,F));B(be("sumo",_)),p.coach0.visible=!A&&!I,p.coach1.visible=A,p.coach2.visible=I,p.coach2.material.uniforms.pen.value=I?.007*Math.sin(F*23)*Math.sin(F*7.3):0,z.material.opacity=1-.85*Tt(0,.4,_);let V=F-6.8;xe.visible=V>0,V>0&&xe.scale.setScalar(V<.5?Math.max(.01,1.15*Tt(0,.28,V)-.15*Tt(.25,.45,V)):1+.015*Math.sin(V*4));for(let K of["coach0","coach1","coach2"])p[K].material.uniforms.pose.value.set(.02*o(F,2.6),A?0:I?.06*Tt(3.98,4.2,F)*(1-Tt(4.64,4.86,F))-.07:.13*(1-_)-.03+.12*$,-.79,.03*(o(F,5.3)-.5));let ie=F-3.8;if(oe.material.opacity=ie>0&&ie<.6?.38*(1-ie/.6)**1.5:0,oe.material.opacity>0){for(let K=0;K<Q;K++){let[X,C,H,T,W]=ee[K],k=1-Math.exp(-ie*5);de[K*3]=X+H*k,de[K*3+1]=.04+T*.42*k,de[K*3+2]=C+W*k+.05}le.attributes.position.needsUpdate=!0}return ie>0&&ie<.45?.012*Math.exp(-ie*9)*Math.cos(ie*62):0}function ye(F){let G=F-6.05,_=G<0?0:G<.1?1:G<.21?2:G<.34?3:4,A=G>.9?.075*Math.sin(Math.PI*qi((G-.9)/.42))+.05*Math.sin(Math.PI*qi((G-1.34)/.42)):0,I=o(F,3.4);for(let $=0;$<5;$++)p["turn"+$].visible=$===_;return p.desk.visible=!0,_e(F),p["turn"+_].material.uniforms.pose.value.set(.01*I,_?-A-.02*o(G,3.1):-.035*o(F,2.9)-.05*Tt(5.65,5.95,F),.55,0),0}return me.tick=(F,Z,G)=>{let _=Math.min(.05,Math.max(0,F-pe));pe=F;for(let k=0;k<O;k++)Y[k*3+1]+=D[k]*_,Y[k*3+1]>2.8&&(Y[k*3+1]=0);q.attributes.position.needsUpdate=!0;let A=nn.smoothstep(Z,0,.9);h.uniforms.gain.value=1.5-.5*A,Pe&&(J===null||G<ae-.5)&&(J=Math.max(Ov,G)),ae=G;let I=Pe?Math.max(0,G-J)%Uv:0,$=I<Ws?0:I<Ws+ml?1:2,V=I-[0,Ws,Ws+ml][$],ie=[Ws,ml,Gf][$],K=l[$],X=1-.045*Tt(0,ie,V);d.forEach((k,he)=>k.visible=he===$);let C=Pe?[ze,qe,ye][$](V):0,H=Math.min(V,ie-V),T=V<ie/2?.5+V/eh/2:.5-(ie-V)/eh/2,W=G-J<ie/2;ve.visible=Pe&&H<eh&&!W,ve.material.uniforms.span.value=me.span||1,ve.material.uniforms.k.value=qi(T),h.uniforms.flip.value=K.flip,h.uniforms.off.value=K.off,me.fit=K.fit*X;for(let[k,he]of[[me.cam,K.z],[me.phone,K.pz]])k[0][0]=K.x[0],k[0][1]=K.y[0]+C,k[0][2]=he*X,k[1][0]=K.x[1],k[1][1]=K.y[1]+C},me.later=Nv,me.arrived=F=>{Object.assign(i,F);for(let G in qr)!p[G]&&!/^sumo\d/.test(G)&&P(G,i["gym-"+G]);let Z=Object.keys(qr).filter(G=>/^sumo\d/.test(G));p.pull=zf(pl.sumo,Z.map(G=>i["gym-"+G]),Z.map(G=>qr[G]),(G,_)=>y(1)(G+M,_),s),d[1].add(p.pull),["sarm","sbar","sl","sr"].forEach((G,_)=>{p[G].visible=!0,p[G].renderOrder=2.11+_*.01}),_e(0),Pe=!0},me}var Xn={cyan:3057382,pink:15742335,navy:1319739,paper:16774118,card:16776440,brass:13013036,iron:1380877,ink:1775378},Wf=(()=>{let i=11;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),Ln=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),Qf="uniform vec4 body;uniform vec4 pose;vec3 live(vec3 p){ float a=pose.y*smoothstep(body.z,body.w,p.y); vec2 o=vec2(pose.z,body.z), q=p.xy-o; p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); p.y+=pose.x*smoothstep(body.x,body.y,p.y); float h=clamp(p.y/body.z,0.,1.2); p.x+=pose.w*h*h; return p; }",Ji=(i,e)=>.5-.5*Math.cos(2*Math.PI*i/e);function zv(i,{src:e,f:t,hy:n,far:s,back:r,rim:a=0}){return i.wrapS=i.wrapT=Bi,new dt({side:Ct,uniforms:{map:{value:i},src:{value:new N(...e)},f:{value:t},hy:{value:n},asp:{value:i.image.width/i.image.height},far:{value:new je(s)},gain:{value:1},flip:{value:1},off:{value:0},back:{value:r},rim:{value:a}},vertexShader:"attribute float along;varying vec3 w;varying float al;void main(){al=along;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Ln(`varying vec3 w;varying float al;uniform sampler2D map;uniform vec3 src,far;uniform float f,hy,asp,gain,flip,off,back,rim;
    void main(){ vec3 d=w-src; d.x=(d.x+off)*flip; // the same picture, mirrored or from a step aside: another corner of the room
      float z=-d.z;
      // closer than the picture reaches: mirror in world space, so floor boards and racks run on straight
      if(al>.5){ float e=f*max(abs(d.y)/(d.y<0.?hy:1.-hy),abs(d.x)/(.5*asp)); if(z<e) z=2.*e-z; }
      z=max(.35,z); vec2 uv=vec2(.5+d.x/z*f/asp,hy+d.y/z*f); vec3 c=texture2D(map,uv).rgb;
      vec2 o=max(vec2(0.),abs(uv-.5)-.5); if(al>.5) o.x=max(0.,abs(d.x/(src.z-back)*f/asp)-.5)*(1.-smoothstep(0.,4.,w.z-back)); // the haze of the wall runs out over the floor
      c=mix(c,far,.7*smoothstep(0.,.42,max(o.x,o.y)));
      // rim: light floods in where the picture ends, so its mirrored copies never show
      float m=al>.5?(abs(d.x)-1.1-.345*max(0.,-d.z))*.14:max(abs(uv.x-.5)-.5,(uv.y-1.)*2.); c=mix(c,vec3(1.,.90,.80)/gain,rim*smoothstep(-.12,.20,m)); vec2 g=floor(gl_FragCoord.xy*.75); c*=1.+(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5)-.5)*.10; gl_FragColor=vec4(c*gain,1.); }`)})}function Xf(i,e,{height:t=1.85,y:n=0,turn:s=0,fade:r=0,deep:a=.16,neck:o=0}){let l=i.image.width/i.image.height,c=new _t(t*l,t,Math.round(90*Math.max(1,l)),130);c.translate(0,t/2,0);let h=new dt({transparent:!0,side:Ct,uniforms:{map:{value:i},zm:{value:e},deep:{value:a},gain:{value:1},fade:{value:r},body:{value:new pt(.5,.74,.815,.85).multiplyScalar(t)},pose:{value:new pt(0,0,o,0)}},vertexShader:Qf+"varying vec2 u;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Ln("varying vec2 u;uniform sampler2D map;uniform float gain,fade;void main(){vec4 c=texture2D(map,u);c.a*=fade>0.?smoothstep(.01,fade,u.y):1.;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*gain,c.a);}")}),f=new rt(c,h);return f.position.y=n,f.rotation.y=s,f.renderOrder=2,f.frustumCulled=!1,f}var Fn=(i,e,t,n=0,s=0,r=.004)=>{let a=new rt(new _t(i,e),new dt({transparent:!0,depthWrite:!1,uniforms:{a:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ln("varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(.005,.0035,.0023,a*pow(max(0.,1.-length(u)),1.5));}")}));return a.rotation.x=-Math.PI/2,a.position.set(n,r,s),a.renderOrder=1,a},Hv=(i,e,t,n,s,r=24)=>{let a=new _t(1,1,r,r),o=a.attributes.position,l=new N(...i),c=new N(...e),h=new N(...t),f=new N(...n),u=new N,d=new N;for(let x=0;x<o.count;x++){let m=o.getX(x)+.5,g=o.getY(x)+.5;u.lerpVectors(l,c,m),d.lerpVectors(f,h,m),u.lerp(d,g),o.setXYZ(x,u.x,u.y,u.z)}a.setAttribute("along",new Ke(new Float32Array(o.count).fill(Math.abs(i[2]-t[2])>.1?1:0),1));let p=new rt(a,s);return p.frustumCulled=!1,p};function Gv(i){let{g:e,tick:t}=Lf(Fn),n=new rt(new _n(16,-fl,6.2),new dt({vertexShader:"varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Ln(`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} void main(){ vec3 c=mix(vec3(.055,.018,.07),vec3(.13,.045,.10),smoothstep(-2.5,3.,w.x)); c*=1.+(h(floor(w.xz*70.))-.5)*.22; float e=w.z+.85; c=mix(c,vec3(1.,.52,.22),(1.-smoothstep(.0,.05,e))*.8); c=mix(c,vec3(1.,.90,.78),(1.-smoothstep(.012,.022,abs(e-.22)))*.75);
      float d=length(w.xz-vec2(-1.12,-.10)); c=mix(c,vec3(1.,.90,.78),(1.-smoothstep(.012,.024,abs(d-.13)))*.85); if(n.y<.5) c*=.6; gl_FragColor=vec4(c,1.); }`)}));n.position.set(0,fl/2,2.25),n.frustumCulled=!1,e.add(n);let s=Xf(i["me-engineer"],i["me-engineer-z"],{height:1.98,neck:.067});return s.position.set(.8,0,0),e.add(Fn(1.3,.42,.8,.8,-.08),Fn(.4,.15,1.7,.67,-.075),Fn(.28,.14,1.7,1.07,-.015),Fn(.26,.12,1.6,.42,-.085),s),{g:e,tick:(a,o,l)=>{t(a,o,l),s.material.uniforms.pose.value.set(.018*Ji(a,3.8),.09*(Ji(a,7.5)-.4),.067,.045*(Ji(a,9.1)-.5))},smooth:!0,pose:16.4,fit:.75,bg:Bf,cam:[[0,2.7,4.55],[0,1.72,0],42],phone:[[0,2.7,4.5],[0,1.82,0],62],pre:[[.1,2.5,4.2],[.2,1.6,0],44]}}var Zr=19.6,nh=21.4,Vf=.84,hn=60,Kr=[16761370,2002918,9059824,16738835,1027735,13111342],ih=-2,kv=Xc(0,ih),Jt=(i,e)=>{let t=e-ih,n=ih+.5*(t-Math.sqrt(t*t+1.2)),s=nn.smoothstep(-e,100,122),r=nn.smoothstep(Math.abs(i),18,60);return Xc(i,n)-kv+s*(4.4*Math.abs(Math.sin(i*.05+.9+e*.03))+2.2*Math.abs(Math.sin(i*.105+e*.17))+1*Math.abs(Math.sin(i*.27-e*.25))-3.2)+r*(1.8*Math.sin(i*.13+e*.09)+1.1*Math.sin(e*.21-i*.07))};function Vv(i){let e=new zt,t=new N,n=(F,Z=1)=>new ln({color:F,fog:!1,transparent:Z<1,opacity:Z,depthWrite:Z===1}),s=new je(Xn.pink),r="vec3 haze(float a){return mix(vec3(.86,.36,.56),vec3(1.,.56,.32),smoothstep(-.45,.45,a));}",a=new _t(1,1,170,230),o=a.attributes.position,l=[];for(let F=0;F<o.count;F++){let Z=o.getX(F)*2,G=o.getY(F)+.5,_=Math.sign(Z)*Math.pow(Math.abs(Z),1.5)*95-2,A=7-Math.pow(G,1.35)*133,I=.15;o.setXYZ(F,_,Jt(_,A),A),t.set(Jt(_-I,A)-Jt(_+I,A),2*I,Jt(_,A-I)-Jt(_,A+I)).normalize(),l.push(t.x,t.y,t.z)}a.setAttribute("normal",new Ke(l,3));let c=new rt(a,new dt({side:Ct,vertexShader:"varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ln(`varying vec3 w,n;${r}
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float bump(vec2 p){return ns(p*vec2(.16,.10))*1.5+ns(p*vec2(.9,.6))*.20+ns(p*4.1)*.05+ns(p*13.)*.012;}
    void main(){ float d=length(w-cameraPosition), e=.03+d*.004; vec2 q=w.xz; float b=bump(q); vec3 N=normalize(n+vec3(b-bump(q+vec2(e,0)),0.,b-bump(q+vec2(0,e)))/e*.30);
      float sun=clamp(dot(N,normalize(vec3(.80,.42,.28))),0.,1.); vec3 c=mix(vec3(.62,.33,.55),vec3(1.,.80,.66),smoothstep(.18,.80,sun)); c+=vec3(.16,.11,.07)*smoothstep(.74,.98,sun);
      float l=w.y/1.5, g=fwidth(l); c=mix(c,vec3(.62,.07,.26),(1.-smoothstep(g*.6,g*1.5,abs(fract(l+.5)-.5)))*.42*smoothstep(-2.5,-7.,w.z)*smoothstep(-112.,-88.,w.z)*(1.-smoothstep(.25,.6,g)));
      c=mix(c,haze(w.x/max(12.,-w.z)),smoothstep(45.,190.,d)*.62); gl_FragColor=vec4(c,1.); }`)}));c.frustumCulled=!1,e.add(c),i.peaks.wrapS=i.peaks.wrapT=Bi;let h=new rt(new _t(1200,420),new dt({depthWrite:!1,uniforms:{map:{value:i.peaks}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x/204.+.42,position.y/115.+.16);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ln("varying vec2 u;uniform sampler2D map;void main(){gl_FragColor=vec4(texture2D(map,vec2(u.x,min(u.y,.97))).rgb*1.12,1.);}")}));h.position.set(0,42,-300),h.renderOrder=-1,e.add(h);let f=Xf(i["me-researcher"],i["me-researcher-z"],{height:1.5,neck:-.05}),u=Jt(.5,0);f.position.set(.86,u-.02,0),e.add(Fn(1.05,.49,.38,.93,-.1,u+.02),Fn(.33,.2,.4,.67,-.05,u+.03),Fn(.33,.2,.4,.96,-.05,u+.03),Fn(.24,.16,.5,1.19,-.02,u+.03),f);let{rides:d,shared:p,link:x}=Ef(Zr),m={value:0},g={value:0},M=Zr*hn+1,b=(F,Z)=>{let G=Math.ceil(Z*hn*3),_=Array.from({length:2*G+1},($,V)=>Math.exp(-.5*((V-G)/(Z*hn))**2)),A=_.reduce(($,V)=>$+V),I=Array.from({length:M},($,V)=>F(V/hn));return I.map(($,V)=>[0,1].map(ie=>_.reduce((K,X,C)=>K+X*I[Math.min(M-1,Math.max(0,V+C-G))][ie],0)/A))},y=d.map((F,Z)=>{let G=b(ie=>{let K=F.findLast(C=>C.t0<=ie)||F[0],X=nn.clamp((ie-K.t0)/(K.t1-K.t0),0,1);return[K.a[0]+(K.b[0]-K.a[0])*X,K.a[1]+(K.b[1]-K.a[1])*X]},.5),_=[],A=Z*.37,I=0,$=1,V=0;return G.forEach((ie,K)=>{let X=G[Math.max(0,K-1)],C=G[Math.min(M-1,K+1)],H=(C[0]-X[0])*hn/2,T=(C[1]-X[1])*hn/2,W=Math.hypot(H,T);A+=W/hn/9;let k=Math.min(1.35,W*.26)*Math.sin(2*Math.PI*A),he=W>.05?1/W:0;_.push({x:ie[0]-T*he*k,z:ie[1]+H*he*k,t:K/hn,v:W})}),_.forEach((ie,K)=>{let X=_[Math.max(0,K-1)],C=_[Math.min(M-1,K+1)],H=C.x-X.x,T=C.z-X.z,W=Math.hypot(H,T)*hn/2,k=Math.min(1,W/1.2)*.16,he=I,ue=$;if(W>.05){I+=(H/(W/hn*2)-I)*k,$+=(T/(W/hn*2)-$)*k;let Te=Math.hypot(I,$)||1;I/=Te,$/=Te}let fe=(he*$-ue*I)*hn;V+=(nn.clamp(fe*W*.085,-.62,.62)-V)*.1,ie.hx=I,ie.hz=$,ie.lean=V,ie.y=Jt(ie.x,ie.z)}),_}),P=(F,Z,G)=>{let _=nn.clamp(Z*hn,0,M-1),A=Math.min(M-2,Math.floor(_)),I=_-A,$=F[A],V=F[A+1];for(let ie in $)G[ie]=$[ie]+(V[ie]-$[ie])*I;return G};function E(F,Z,G,_,A){let I=[],$=[],V=[];F.forEach((X,C)=>{let H=F[Math.max(0,C-1)],T=F[Math.min(F.length-1,C+1)],W=T.x-H.x,k=T.z-H.z,he=Math.hypot(W,k)||1;for(let ue of[-1,1]){let fe=X.x-k/he*ue*Z,Te=X.z+W/he*ue*Z;I.push(fe,Jt(fe,Te)+.1,Te),$.push(X.t,ue)}C&&V.push(2*C-2,2*C-1,2*C,2*C,2*C-1,2*C+1)});let ie=new At().setAttribute("position",new Ke(I,3)).setAttribute("a",new Ke($,2));ie.setIndex(V);let K=new rt(ie,new dt({transparent:!0,depthWrite:!1,side:Ct,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{now:m,end:g,c:{value:new je(G)}},vertexShader:"attribute vec2 a;varying vec2 u;void main(){u=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ln(`varying vec2 u;uniform float now,end;uniform vec3 c;void main(){float age=now-u.x;if(age<0.)discard;gl_FragColor=vec4(c,mix(${_.toFixed(2)},${A.toFixed(2)},smoothstep(0.,7.,age))*(1.-end)*(1.-smoothstep(.7,1.,abs(u.y))));}`)}));K.frustumCulled=!1,K.renderOrder=1,e.add(K)}let v=F=>F.filter((Z,G)=>!(G%2));y.forEach((F,Z)=>E(v(F),.26,Kr[Z],.95,.55));let w=b(F=>(p.findLast(Z=>Z.t<=F)||p[0]).p,.28).map((F,Z)=>({x:F[0],z:F[1],t:Z/hn,y:Jt(...F)})),z=F=>p.reduce((Z,G)=>{let _=(F-G.t)/.7;return G.i>=0&&_>0&&_<1?Math.max(Z,Math.sin(Math.PI*_)**2):Z},0);E(v(w).filter((F,Z,G)=>!Z||Math.hypot(F.x-G[Z-1].x,F.z-G[Z-1].z)>.01),.44,Xn.pink,1,1);let R=new _t(1,1);R.translate(0,.5,0);let L=[Yc(!1),Yc(!0)],O=Kr.map((F,Z)=>{let G=new rt(L[Z%2],Pf(F,Ln)),_=Fn(1.3,.75,.62,0,0,.01);return G.frustumCulled=_.frustumCulled=!1,G.add(_),e.add(G),G}),Y=16,D=new Float32Array(6*Y*3),q=new Float32Array(6*Y),se=new At().setAttribute("position",new St(D,3)).setAttribute("a",new St(q,1)),Q=new kn(se,new dt({transparent:!0,depthWrite:!1,vertexShader:"attribute float a;varying float o;void main(){o=a;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(26.,projectionMatrix[1][1]*(.16+.5*(1.-a))*420./-p.z);}",fragmentShader:Ln("varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.92,o*.75*(1.-d*d));}")}));Q.frustumCulled=!1,Q.renderOrder=3,e.add(Q);let de=Array.from({length:6*Y*3},()=>Wf(-1,1)),ee=new rt(new ri(1,28,18),n(Xn.pink)),le=new rt(new ri(.55,20,14),n(16774890));le.position.set(0,.12,.62),ee.add(le),e.add(ee);let oe=new rt(R,new dt({transparent:!0,depthWrite:!1,uniforms:{c:{value:s},a:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ln("varying vec2 u;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c,a*(1.-u.y)*(1.-abs(u.x*2.-1.)));}")}));oe.renderOrder=2,e.add(oe);let De=new At().setAttribute("position",new St(new Float32Array(36),3)),Fe=new fr(De,n(16777215,.75));Fe.frustumCulled=!1,Fe.renderOrder=1,e.add(Fe);let te=Kr.map(F=>{let Z=new rt(new ri(.34,14,10),n(16773754));return e.add(Z),Z}),xe=(F,Z,G,_)=>{let A=Jt(F,Z),I=new rt(new It(.05,.05,G,6),n(Xn.ink)),$=new rt(new At().setAttribute("position",new Ke([0,0,0,0,-G*.36,0,G*.5,-G*.18,0],3)),new ln({color:_,side:Ct,fog:!1}));I.position.set(F,A+G/2,Z),$.position.set(F,A+G,Z),e.add(I,$)};d.forEach((F,Z)=>{let G=F[F.length-1].b;xe(G[0]+1.1,G[1]-.8,2,Kr[Z])});let Ee=document.createElement("canvas");Ee.width=1150+Zr*130,Ee.height=220;let Se=Ee.getContext("2d"),Ae=new xn(Ee);Ae.colorSpace=bt;let Re=F=>"#"+F.toString(16).padStart(6,"0"),nt=new rt(new _t(4.9,.9),new ln({map:Ae,transparent:!0,depthWrite:!1,fog:!1}));nt.position.set(0,5.14,-5.6),nt.renderOrder=1,e.add(nt);let Oe=130,Xe=1150,Ye=Xe+Zr*Oe,ce=198,_e=F=>Xe+F*Oe,ve=F=>14+F*28;Se.lineWidth=2,Se.strokeStyle="rgba(255,255,255,.45)";for(let F=0;F<6;F++)Se.beginPath(),Se.moveTo(0,ve(F)),Se.lineTo(Ye,ve(F)),Se.stroke();d.forEach((F,Z)=>F.forEach(G=>{Se.strokeStyle="rgba(255,255,255,.8)",Se.beginPath(),Se.moveTo(_e(G.t1),ve(Z)),Se.lineTo(_e(G.t1),ce),Se.stroke(),Se.fillStyle=Re(Kr[Z]),Se.beginPath(),Se.roundRect(_e(G.t0),ve(Z)-9,_e(G.t1)-_e(G.t0),18,5),Se.fill()})),Se.strokeStyle=Re(Xn.pink),Se.lineWidth=8,Se.beginPath(),Se.moveTo(0,ce),Se.lineTo(Ye,ce),Se.stroke(),Se.fillStyle="#FFF6EA";for(let F of p)F.i>=0&&(Se.beginPath(),Se.arc(_e(F.t-x/2),ce,8,0,7),Se.fill());Ae.repeat.x=Xe/Ye,Ae.anisotropy=4;let Pe=new rt(new _t(.018,.87),n(16774890));Pe.position.set(2.45,5.14,-5.59),e.add(Pe);let J={},ae={},pe=new N(0,2.35,4.4),me=F=>Math.max(1,Math.hypot(F.x-pe.x,F.z-pe.z)/42),be=new N,Ce=new N,B=new N,Ze=new ft,ze=new Ht,qe={};return{g:e,tick:(F,Z,G)=>{let _=Math.max(0,G*Vf)%nh,A=.3;m.value=_,g.value=nn.smoothstep(_,nh-.9,nh-.1);let I=nn.smoothstep(_,0,.35)*(1-g.value)+.001,$=.8+.2*I;f.material.uniforms.pose.value.set(.016*Ji(F,4.2),.09*(Ji(F,8)-.5),-.05,.04*(Ji(F,9.7)-.5)),P(w,_,J);let V=me(J),ie=z(_),K=Math.atan2(pe.x-J.x,pe.z-J.z);ee.position.set(J.x,J.y+.9*V,J.z),ee.rotation.y=K,ee.scale.setScalar(V*(.68+.17*ie)*I),oe.position.set(J.x,J.y+V,J.z),oe.rotation.y=K,oe.scale.set(1.5*V,(11+3*ie)*V,1),oe.material.uniforms.a.value=(.35+.45*ie)*I,y.forEach((X,C)=>{P(X,_,ae);let H=me(ae),T=2.35*Math.pow(H,.75),W=O[C],k=Math.min(1,ae.v/4),he=Math.sin(_*5.2+C*1.7)*.018+Math.abs(ae.lean)*-.1;be.set(ae.hx,(Jt(ae.x+ae.hx*A,ae.z+ae.hz*A)-Jt(ae.x-ae.hx*A,ae.z-ae.hz*A))/(2*A),ae.hz).normalize(),Ce.set(-(Jt(ae.x+A,ae.z)-Jt(ae.x-A,ae.z))/(2*A),1,-(Jt(ae.x,ae.z+A)-Jt(ae.x,ae.z-A))/(2*A)).normalize().lerp(B.set(0,1,0),.45).normalize(),Ce.applyQuaternion(ze.setFromAxisAngle(be,ae.lean)),B.crossVectors(be,Ce).normalize(),Ce.crossVectors(B,be),W.quaternion.setFromRotationMatrix(Ze.makeBasis(be,Ce,B)),W.position.set(ae.x,ae.y+.03,ae.z),W.scale.set(T*$,T*$*(1+he),T*$),W.visible=I>.01,W.renderOrder=2,W.material.uniforms.show.value=I,W.children[0].material.uniforms.a.value=.62*I,W.material.uniforms.sway.value.set(-.55*k+Math.sin(_*6.1+C*2)*.1,ae.lean*(C%2?1.2:-1.2)*-1+Math.sin(_*4.3+C)*.12),De.attributes.position.set([ae.x,ae.y+T*.45,ae.z,J.x,J.y+.9*V,J.z],C*6);for(let ge=0;ge<Y;ge++){let Le=(_*1.9+ge/Y)%1*.55,Qe=C*Y+ge,Me=P(X,_-Le,qe),at=Math.min(1,Math.abs(Me.lean)*2.4)*Math.min(1,Me.v/3)*(_>Le?1:0),it=-Math.sign(Me.lean||1);D[Qe*3]=Me.x-Me.hz*it*Le*3.2+de[Qe*3]*Le*1.1,D[Qe*3+1]=Me.y+.1+Le*(2.3+de[Qe*3+1])-Le*Le*4.2,D[Qe*3+2]=Me.z+Me.hx*it*Le*3.2+de[Qe*3+2]*Le*1.1,q[Qe]=at*(1-Le/.55)*I}let ue=d[C].findLast(ge=>ge.t1<=_),fe=ue?(_-ue.t1)/(x*1.7):1,Te=fe<1,Ve=Te?Math.sin(Math.PI*fe)**2:0;te[C].visible=Te,Te&&(te[C].position.set(ae.x+(J.x-ae.x)*Ve,ae.y+T*.45+(J.y+.9*V-ae.y-T*.45)*Ve,ae.z+(J.z-ae.z)*Ve),te[C].scale.setScalar(Math.pow(H,.8)*(.35+.65*Math.sqrt(Ve))))}),De.attributes.position.needsUpdate=se.attributes.position.needsUpdate=se.attributes.a.needsUpdate=!0,Fe.material.opacity=.7*I,Ae.offset.x=Math.min(_,Zr)*Oe/Ye,nt.material.opacity=I},smooth:!0,pose:12.5/Vf,fit:.75,bg:16229774,cam:[[0,2.35,4.4],[0,2.22,0],42],phone:[[0,2.35,3.6],[0,2.3,0],80],pre:[[.1,2.1,3.4],[.1,2,0],44]}}var sh=["peaks","me-engineer","me-engineer-z","me-researcher","me-researcher-z",...Hf],Yf=i=>({engineer:Gv(i),researcher:Vv(i),powerlifter:kf(i,{projector:zv,shadow:Fn,quad:Hv,frag:Ln,rnd:Wf,LIVE:Qf,breath:Ji})});var qf=["engineer","researcher","powerlifter"],Jf=(i,e,t)=>i+(e-i)*t,Zt=(i,e,t)=>new N(i,e,t),ed=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),$r=(i,e,t)=>{let n=ed((t-i)/(e-i));return n*n*(3-2*n)},Zf=2.3,Wv=i=>i<.5?Math.pow(2*i,Zf)/2:1-Math.pow(2-2*i,Zf)/2,Zi=()=>performance.now()/1e3,rh=(i,e)=>new Ht().setFromRotationMatrix(new ft().lookAt(i,e,Zt(0,1,0))),Qv=Zt(1,1,1),Kf=2,ah=(i,e)=>[(590+i/5-571)/256,(256-(140+e/5))/256],Xv=[[[340,270],[420,253],[500,261],[566,288],[586,314],[560,365],[510,430],[455,472],[390,488],[325,478],[303,440],[306,360],[320,295]],[[650,326],[662,290],[700,256],[760,238],[810,240],[818,262],[795,330],[760,395],[715,442],[674,458],[656,420],[645,370]]],gl=-343/256,$f=457/256,jf=900/620,oh=[[0,"#FFC46B"],[24,"#FFF3E6"],[7,"#FF7A33"],[13,"#F0357F"],[26,"#C42848"],[4,"#FF5C4D"],[20,"#FFC46B"],[10,"#FFF3E6"],[29,"#F0357F"],[16,"#FF7A33"]],vl=100/oh.length,Yv="linear-gradient("+oh.map(([,i],e)=>`${i} ${e*vl}% ${(e+1)*vl}%`).join()+")",Al=(i,e)=>({opacity:1,clipPath:`polygon(${oh.flatMap(([t],n)=>[`${i+t}% ${n*vl}%`,`${i+t}% ${(n+1)*vl+.1}%`]).join()},${e}% 100%,${e}% 0%)`});async function AM(i){let e=new sl({canvas:i.canvas,antialias:!0,powerPreference:"high-performance"}),t={};try{return await qv(e,t,i)}catch(n){throw t.kill?.(),e.getContext().isContextLost()||e.forceContextLoss(),n}}async function qv(i,e,{canvas:t,veil:n,hub:s,nodes:r,base:a,still:o,fine:l,onLost:c}){let h=new AbortController,f=(C,H,T)=>C.addEventListener(H,T,{signal:h.signal}),u=!1,d=!1,p=0,x=()=>{},m=()=>n.getAnimations().forEach(C=>C.cancel()),g=e.kill=()=>{u||(u=!0,p++,h.abort(),m(),x(),i.dispose())};f(t,"webglcontextlost",()=>{g(),d&&c()});let M=async C=>{let H=await new Tr().loadAsync(a+C+".webp"+(C==="portrait"?"":"?v=4cd7fcca"));return C.endsWith("-z")||(H.colorSpace=bt),H.anisotropy=8,H},[b,...y]=await Promise.all(["portrait",...sh].map(M));if(u)throw new Error("WebGL context lost while loading");let P=Object.fromEntries(sh.map((C,H)=>[C,y[H]])),E=1,v=1,w=1,z=()=>E<=860,R=new Qt(35,1,.01,500),L=new Qt(35,1,.01,500),O=new we,Y=new Ss,D=new Ss;Y.background=new je(Xn.paper),D.background=new je(Xn.paper),D.fog=new cr(Xn.paper,8,30);let q=(C,H,T=4)=>{let W=new en(C,H,{samples:T});return W.texture.colorSpace=bt,W},se=q(900,620),Q=q(4,4,2),de=Yf(P);for(let C of qf)D.add(de[C].g);let ee=Xv.map(C=>new Fi([...C,C[0]].map(H=>new we(...ah(...H)))).getPoints(60)),le=new dt({uniforms:{t:{value:b},paper:{value:new je(Xn.paper)},off:{value:0},seed:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D t;uniform vec3 paper;uniform float off,seed;
    float h(float n){return fract(sin(n*91.7+seed*13.1)*4375.5);}
    void main(){ float row=floor(p.y*26.), sh=(h(row)-.5)*off*step(.45,h(row+7.))*smoothstep(.16,.62,distance(p,vec2(${ah(440,372).map(C=>C.toFixed(4))}))); vec2 uv=vec2((p.x+sh-(${gl.toFixed(5)}))/${($f-gl).toFixed(5)},p.y/2.+.5);
      vec2 u=clamp(uv,0.,1.); float in_=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
      vec3 c=vec3(texture2D(t,u+vec2(off*.02,0)).r,texture2D(t,u).g,texture2D(t,u-vec2(off*.02,0)).b);
      gl_FragColor=vec4(mix(paper,c,in_),1.);
#include <colorspace_fragment>
}`}),oe=new yn([[-14,-9],[14,-9],[14,9],[-14,9]].map(C=>new we(...C)));ee.forEach(C=>oe.holes.push(new Ni(C))),Y.add(new rt(new Ps(oe),le));let De=ee.map(C=>{let H=C.map(Ve=>Ve.x),T=C.map(Ve=>Ve.y),W=Math.min(...H),k=Math.min(...T),he=Math.max(...H)-W,ue=Math.max(...T)-k,fe=new dt({uniforms:{map:{value:Q.texture},pre:{value:se.texture},bb:{value:new pt(W-he*.02,k-ue*.02,he*1.04,ue*1.04)},res:{value:new we(1,1)},t:{value:b},k:{value:1},thru:{value:0},a:{value:new pt},b:{value:new pt},m:{value:new pt(1,1,1,1)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D map,pre;uniform vec4 bb;uniform vec2 res;uniform sampler2D t;uniform float k,thru;uniform vec4 a,b,m;void main(){vec3 glass=texture2D(t,vec2((p.x-(${gl.toFixed(5)}))/${($f-gl).toFixed(5)},p.y/2.+.5)).rgb;vec2 d=p-b.xy;vec4 c=texture2D(map,(gl_FragCoord.xy+(a.zw+d*m.zw-p)*b.zw)/res),e=texture2D(pre,(a.xy+d*m.xy-bb.xy)/bb.zw);gl_FragColor=vec4(mix(mix(e.rgb,c.rgb,thru),glass,k),1.);
#include <colorspace_fragment>
}`}),Te=new rt(new Ps(new yn(C)),fe);return Te.position.z=-.002,Y.add(Te),fe}),Fe=Zt(...ah(440,372),0),te=null,xe="engineer",Ee=null,Se=null,Ae=0,Re=0,nt=0,Oe=0,Xe=1,Ye=Zi(),ce=0,_e=1,ve=null,Pe=4,J=0,ae=!1,pe={x:0,y:0,sx:0,sy:0},me=C=>{let H=z()?de[C].phone:de[C].cam,T=Zt(...H[0]),W=Zt(...H[1]),k=E*.47/v,he=de[C].fit,ue=!z()&&he>k?Math.min(de[C].wide||90,360/Math.PI*Math.atan(Math.tan(H[2]*Math.PI/360)*he/k)):H[2];return{pos:T,q:rh(T,W),fov:ue}},be=()=>{Pe=4,J=Zi()};function Ce(){let C=te||xe;for(let H of qf)de[H].g.visible=H===C;be()}x=()=>{let C=ve;ve=null,C?.()};let B=()=>Ee||Se,Ze=()=>{let C=Re!==Ae?Math.min(1,Math.sqrt(21e5/(O.x*O.y))):0;Q.setSize(Math.max(4,Math.round(O.x*C)),Math.max(4,Math.round(O.y*C)))};function ze(){Re=Ae,Re||(te=null),Ze(),Ce(),x()}function qe(C){te=C,C&&(xe=C),Ae=C?1:0,Ye=Zi(),ze()}function ye(C,H){return x(),Ae=C,nt=Re,Oe=Zi(),Xe=H,o||Re===C?(ze(),Promise.resolve()):(Ze(),be(),new Promise(T=>{ve=T}))}let F={open(C){return p++,m(),te=xe=C,Ye=Zi(),Ce(),ye(1,ce++?1.15:1.75)},close(){return p++,m(),te?ye(0,.95):Promise.resolve()},set(C){p++,m(),qe(C)},async swap(C,H){let T=++p;if(m(),o){qe(C),H();return}n.style.background=Yv;try{await n.animate([Al(-30,-40),Al(100,-40)],{duration:230,easing:"cubic-bezier(.45,0,.7,1)",fill:"forwards"}).finished}catch{return}T!==p||u||(m(),qe(C),H(),n.animate([Al(-30,140),Al(100,140)],{duration:300,easing:"cubic-bezier(.3,0,.5,1)"}))},cancel(){p++,m()},still(C){o=C,C&&(pe.x=pe.y=pe.sx=pe.sy=0,Re!==Ae&&ze()),be()},rest(C){ae&&!C&&be(),ae=C},flying:()=>Re!==Ae,skip(){Re!==Ae&&(Oe=-99)},state:()=>({area:te,shown:xe,p:Re,target:Ae,ratio:w,world:te||(B()===xe?xe:null),portal:[Q.width,Q.height]}),freeze(C){Re=Ae=nt=C,be()}};function Z(){let C=E/v,H=z()?Zt(.16,.13,0):Zt(.06,.28,0),T=H.clone(),W=Math.min(E/1.22,v*.3447,v>520?(v*.5-172)/.81:1e9);T.z=z()?v/2/Math.tan(35*Math.PI/360)/W:3.98,pe.sx+=(pe.x-pe.sx)*.06,pe.sy+=(pe.y-pe.sy)*.06;let k=1-$r(0,.3,Re);T.x+=pe.sx*.1*k,T.y-=pe.sy*.05*k;let he=rh(T,H),ue=Wv(Re),fe=T,Te=he,Ve=35,ge=!1,Le=0;if(te&&ue>0){let Qe=me(te),Me=.62;if(ue<Me){let at=ue/Me,it=1-at,Mn=Fe.clone().setZ(Math.min(1.1,T.distanceTo(Fe)*.3)),Yn=Fe.clone().setZ(.012);fe=T.clone().multiplyScalar(it*it).addScaledVector(Mn,2*it*at).addScaledVector(Yn,at*at),Te=he.clone().slerp(new Ht,$r(0,.8,at)),Ve=35+(Qe.fov-35)*at}else{let at=(ue-Me)/(1-Me);fe=Qe.pos.clone().add(Zt(0,0,Kf*(1-at)).applyQuaternion(Qe.q)),Te=Qe.q,Ve=Qe.fov+Math.sin(Math.PI*at)*10,ge=!0,Le=$r(.25,1,at)}ue>.98&&l&&!o&&(fe=fe.clone().add(Zt(pe.sx*.22,-pe.sy*.1,0).applyQuaternion(Te)))}return R.position.copy(fe),R.quaternion.copy(Te),R.fov=Ve,R.aspect=C,R.near=ge?.15:.01,Le>0?z()?R.setViewOffset(E,v,0,v*.27*Le,E,v):R.setViewOffset(E,v,E*.255*Le,0,E,v):R.clearViewOffset(),R.updateProjectionMatrix(),R.updateMatrixWorld(!0),{e:ue,inside:ge}}let G=C=>{D.background.set(C.bg),D.fog.color.set(C.bg),[D.fog.near,D.fog.far]=C.fog||[50,90]},_=(C,H)=>{i.setRenderTarget(C),i.render(D,H),i.setRenderTarget(null)},A=0,I=0,$=0;function V(C){if(u||(requestAnimationFrame(V),document.hidden||!t.clientWidth))return;(t.clientWidth!==E||t.clientHeight!==v)&&ie();let H=C?C/1e3:Zi(),T=Re!==Ae;if(ae&&!T||o&&Pe<=0)return;let W=!T&&H-J>1.5&&H-Ye>4&&!(te&&de[te].smooth);if(H-A<(W?.03:.012))return;let k=H-A;if(A=H,Pe--,T&&k<.25&&(I+=k,++$===24&&(I/$>.026&&w>.8&&(w=Math.max(.75,w*.75),ie()),I=$=0)),T){let it=Xe?ed((H-Oe)/Xe):1;Re=nt+(Ae-nt)*it,it>=1?ze():Ae&&it>.84&&x()}let he=B();if(!te&&(he&&xe!==he&&(_e>.6||o)&&(xe=he,Ye=H,Ce()),!he&&_e>.995&&H-J>1.5&&Pe<=0))return;let ue=te||xe,fe=de[ue],Te=o?6:Math.max(0,H-Ye);fe.tick(o?6:H,o?9:te?Te-(fe.arrive||0):9,o?fe.pose:te?Te:fe.glimpse??H);let{e:Ve,inside:ge}=Z();if(le.uniforms.off.value=te?Ve*.35:0,le.uniforms.seed.value=Math.floor(H*6),G(fe),fe.span=z()?1:.47,s.style.opacity=te?1-$r(0,.16,Ve):"",ge){i.render(D,R);return}L.clearViewOffset(),L.position.set(...fe.pre[0]),L.quaternion.copy(rh(Zt(...fe.pre[0]),Zt(...fe.pre[1]))),L.fov=fe.pre[2],L.aspect=jf,L.near=.15,L.updateProjectionMatrix(),L.updateMatrixWorld(!0),_(se,L);let Le=[0,.4].map(it=>Zt(...fe.pre[1]).add(Zt(0,it,0))),Qe=Le.map(it=>it.clone().project(L)),Me=te?$r(.36,.56,Ve):0;if(Me>0){let it=me(te);new ft().compose(it.pos.clone().add(Zt(0,0,Kf).applyQuaternion(it.q)),it.q,Qv).multiply(new ft().makeTranslation(-Fe.x,-Fe.y,-Fe.z)).multiply(R.matrixWorld).decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),L.updateMatrixWorld(!0),_(Q,L);let Yn=Fe.clone().project(R),Ki=Fe.clone().add(Zt(.01,0,0)).project(R).sub(Yn).x*100,jr=Fe.clone().add(Zt(0,.01,0)).project(R).sub(Yn).y*100,[Ei,ea]=Le.map(an=>{let Kt=an.clone().project(L);return[Fe.x+(Kt.x-Yn.x)/Ki,Fe.y+(Kt.y-Yn.y)/jr]});De.forEach(({uniforms:an})=>{let Kt=an.bb.value,[Qs,$i,ji]=[Kt.x+(Qe[0].x+1)/2*Kt.z,Kt.y+(Qe[0].y+1)/2*Kt.w,Kt.y+(Qe[1].y+1)/2*Kt.w],es=ji-$i,ts=ea[1]-Ei[1],Nn=es**(1-Me)*ts**Me,ta=Kt.z/Kt.w/jf;an.a.value.set(Qs,$i,...Ei),an.b.value.set(Jf(Qs,Ei[0],Me),Jf($i,Ei[1],Me),Ki*O.x/2,jr*O.y/2),an.m.value.set(es/Nn*ta**Me,es/Nn,ts/Nn*ta**(Me-1),ts/Nn)})}else De.forEach(({uniforms:it})=>{it.a.value.set(0,0,0,0),it.b.value.set(0,0,0,0),it.m.value.set(1,1,1,1)});_e+=((te||he===xe?0:1)-_e)*(o?1:.16),De.forEach(it=>{it.uniforms.k.value=_e,it.uniforms.thru.value=Me}),i.render(Y,R)}function ie(){E=t.clientWidth||innerWidth,v=t.clientHeight||innerHeight,i.setPixelRatio(w),i.setSize(E,v,!1),i.getDrawingBufferSize(O),Ze(),De.forEach(C=>C.uniforms.res.value.copy(O)),be()}w=Math.min(devicePixelRatio,innerWidth<=860?1.75:2),ie(),r.forEach(C=>{let H=C.dataset.area,T=()=>{C.matches(":focus-visible")&&(Se=H),be()};f(C,"pointerenter",()=>{Ee=H,be()}),f(C,"pointerleave",()=>{Ee===H&&(Ee=null),be()}),f(C,"focus",T),f(C,"blur",()=>{Se===H&&(Se=null),be()}),l&&C.matches(":hover")&&(Ee=H),C===document.activeElement&&T()}),l&&f(window,"pointermove",C=>{o||(pe.x=C.clientX/innerWidth*2-1,pe.y=C.clientY/innerHeight*2-1,J=Zi())}),i.compile(D,R),Ce(),V(),d=!0;let K=()=>new Promise(C=>(window.requestIdleCallback||(H=>setTimeout(H,60)))(C)),X=de.powerlifter;return(async()=>{await K();let C={};await Promise.all(X.later.map(async H=>{C[H]=await M(H)}));for(let H in C){do await K();while(Re!==Ae&&!u);if(u)return;i.initTexture(C[H])}X.arrived(C),i.compile(D,R),be()})().catch(C=>console.warn("The gym story is off:",C?.message||"a picture did not load")),F}export{AM as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
