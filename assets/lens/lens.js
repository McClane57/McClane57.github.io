var Of=0,Rh=1,zf=2;var oo=1,kf=2,Kr=3,Bs=0,Xn=1,an=2,sr=0,jr=1,ea=2,Dh=3,Ih=4,rr=5;var ar=100,Gf=101,Vf=102,Ll=103,Hf=104,Wf=200,fs=201,Xf=202,Qf=203,Bh=204,lo=205,qf=206,Yf=207,Zf=208,Jf=209,$f=210,Kf=211,jf=212,ed=213,td=214,sl=0,rl=1,al=2,Gr=3,ol=4,ll=5,cl=6,hl=7,Lh=0,nd=1,id=2,Xi=0,Fh=1,Nh=2,Uh=3,Oh=4,zh=5,kh=6,Gh=7;var Vh=300,or=301,ta=302,Fl=303,Nl=304,Ts=1e3,zi=1001,Zs=1002,Dn=1003,sd=1004;var co=1005;var _n=1006,Ul=1007;var Qn=1008;var hi=1009,Hh=1010,Wh=1011,na=1012,Ol=1013,ui=1014,_i=1015,Di=1016,zl=1017,kl=1018,lr=1020,Xh=35902,Qh=35899,qh=1021,Yh=1022,Ii=1023,os=1026,ds=1027,ia=1028,Gl=1029,Ls=1030,Vl=1031;var Hl=1033,ho=33776,uo=33777,fo=33778,po=33779,Wl=35840,Xl=35841,Ql=35842,ql=35843,Yl=36196,Zl=37492,Jl=37496,$l=37488,Kl=37489,mo=37490,jl=37491,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,ac=37814,oc=37815,lc=37816,cc=37817,hc=37818,uc=37819,fc=37820,dc=37821,pc=36492,mc=36494,gc=36495,vc=36283,Ac=36284,go=36285,xc=36286;var La=2300,ul=2301,tl=2302,_h=2303,yh=2400,Mh=2401,wh=2402;var rd=3200;var Zh=0,ad=1,ps="",on="srgb",Fa="srgb-linear",Na="linear",rn="srgb";var nl=7680;var od=519,ld=512,cd=513,hd=514,vo=515,ud=516,fd=517,Jh=518,$h=519,dd=35044,Fs=35048;var Kh="300 es",Ai=2e3,Ua=2001;function Am(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=Vr("canvas");return i.style.display="block",i}var rf={},Hr=null;function jh(...i){let e="THREE."+i.shift();Hr?Hr("log",e,...i):console.log(e,...i)}function md(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=md(i);let e="THREE."+i.shift();if(Hr)Hr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ft(...i){i=md(i);let e="THREE."+i.shift();if(Hr)Hr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pa(...i){let e=i.join(" ");e in rf||(rf[e]=!0,Pt(...i))}function gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[sl]:sl,[al]:cl,[ol]:ol,[Gr]:ll,[rl]:rl,[cl]:al,[hl]:hl,[ll]:Gr},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,Ra=Math.PI/180,Wr=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function eu(i,e){return(i%e+e)%e}function _m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ym(i,e,t){return i!==e?(t-i)/(e-i):0}function Da(i,e,t){return(1-t)*i+t*e}function Mm(i,e,t,n){return Da(i,e,1-Math.exp(-t*n))}function wm(i,e=1){return e-Math.abs(eu(i,e*2)-e)}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tm(i,e){return i+Math.random()*(e-i)}function Cm(i){return i*(.5-Math.random())}function Pm(i){i!==void 0&&(af=i);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rm(i){return i*Ra}function Dm(i){return i*Wr}function Im(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(i,e){if(e.constructor===Float32Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xd(i,e){if(e.constructor===Float32Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var In={DEG2RAD:Ra,RAD2DEG:Wr,generateUUID:cr,clamp:qt,euclideanModulo:eu,mapLinear:_m,inverseLerp:ym,lerp:Da,damp:Mm,pingpong:wm,smoothstep:Sm,smootherstep:bm,randInt:Em,randFloat:Tm,randFloatSpread:Cm,seededRandom:Pm,degToRad:Rm,radToDeg:Dm,isPowerOfTwo:Im,ceilPowerOfTwo:Bm,floorPowerOfTwo:tu,setQuaternionFromProperEuler:Lm,normalize:xd,denormalize:Ad},Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],A=r[a+3];if(d!==A||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*A;p<0&&(u=-u,f=-f,g=-g,A=-A,p=-p);let m=1-o;if(p<.9995){let w=Math.acos(p),E=Math.sin(w);m=Math.sin(m*w)/E,o=Math.sin(o*w)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+A*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+A*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kc.copy(this).projectOnVector(e),this.sub(Kc)}reflect(e){return this.sub(Kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new O,of=new dn,Nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],A=s[0],p=s[3],m=s[6],w=s[1],E=s[4],y=s[7],T=s[2],b=s[5],v=s[8];return r[0]=a*A+o*w+l*T,r[3]=a*p+o*E+l*b,r[6]=a*m+o*y+l*v,r[1]=c*A+h*w+d*T,r[4]=c*p+h*E+d*b,r[7]=c*m+h*y+d*v,r[2]=u*A+f*w+g*T,r[5]=u*p+f*E+g*b,r[8]=u*m+f*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=d*A,e[1]=(s*c-h*n)*A,e[2]=(o*n-s*a)*A,e[3]=u*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=f*A,e[7]=(n*l-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return Pa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return Pa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new Nt,lf=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let i={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rn&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rn&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fa]:{primaries:e,whitePoint:n,transfer:Na,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:rn,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Kt=Fm();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=Vr("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nm=0,Xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eh(s[a].image)):r.push(eh(s[a]))}else r=eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Um=0,th=new O,On=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zi,s=zi,r=_n,a=Qn,o=Ii,l=hi,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=cr(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Vh;On.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],A=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-A)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+A)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,T=(m+1)/2,b=(h+u)/4,v=(d+A)/4,M=(g+p)/4;return E>y&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=v/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=M/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(d-A)*(d-A)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(d-A)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this.w=qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this.w=qt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oa=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=A,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,A=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-A*c,t[9]=-o*l,t[2]=A-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,A=c*d;t[0]=u+A*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=A+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,A=c*d;t[0]=u-A*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=A-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,A=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+A,t[1]=l*d,t[5]=A*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=A-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-A*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+A,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=A*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Om,e,zm)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),ys.crossVectors(n,ti),ys.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),ys.crossVectors(n,ti)),ys.normalize(),Ro.crossVectors(ti,ys),s[0]=ys.x,s[4]=Ro.x,s[8]=ti.x,s[1]=ys.y,s[5]=Ro.y,s[9]=ti.y,s[2]=ys.z,s[6]=Ro.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],A=n[6],p=n[10],m=n[14],w=n[3],E=n[7],y=n[11],T=n[15],b=s[0],v=s[4],M=s[8],z=s[12],B=s[1],L=s[5],W=s[9],D=s[13],C=s[2],q=s[6],K=s[10],Z=s[14],le=s[3],te=s[7],ae=s[11],me=s[15];return r[0]=a*b+o*B+l*C+c*le,r[4]=a*v+o*L+l*q+c*te,r[8]=a*M+o*W+l*K+c*ae,r[12]=a*z+o*D+l*Z+c*me,r[1]=h*b+d*B+u*C+f*le,r[5]=h*v+d*L+u*q+f*te,r[9]=h*M+d*W+u*K+f*ae,r[13]=h*z+d*D+u*Z+f*me,r[2]=g*b+A*B+p*C+m*le,r[6]=g*v+A*L+p*q+m*te,r[10]=g*M+A*W+p*K+m*ae,r[14]=g*z+A*D+p*Z+m*me,r[3]=w*b+E*B+y*C+T*le,r[7]=w*v+E*L+y*q+T*te,r[11]=w*M+E*W+y*K+T*ae,r[15]=w*z+E*D+y*Z+T*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],A=e[7],p=e[11],m=e[15],w=l*f-c*u,E=o*f-c*d,y=o*u-l*d,T=a*f-c*h,b=a*u-l*h,v=a*d-o*h;return t*(A*w-p*E+m*y)-n*(g*w-p*T+m*b)+s*(g*E-A*T+m*v)-r*(g*y-A*b+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],A=e[13],p=e[14],m=e[15],w=t*o-n*a,E=t*l-s*a,y=t*c-r*a,T=n*l-s*o,b=n*c-r*o,v=s*c-r*l,M=h*A-d*g,z=h*p-u*g,B=h*m-f*g,L=d*p-u*A,W=d*m-f*A,D=u*m-f*p,C=w*D-E*W+y*L+T*B-b*z+v*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/C;return e[0]=(o*D-l*W+c*L)*q,e[1]=(s*W-n*D-r*L)*q,e[2]=(A*v-p*b+m*T)*q,e[3]=(u*b-d*v-f*T)*q,e[4]=(l*B-a*D-c*z)*q,e[5]=(t*D-s*B+r*z)*q,e[6]=(p*y-g*v-m*E)*q,e[7]=(h*v-u*y+f*E)*q,e[8]=(a*W-o*B+c*M)*q,e[9]=(n*B-t*W-r*M)*q,e[10]=(g*b-A*y+m*w)*q,e[11]=(d*y-h*b-f*w)*q,e[12]=(o*z-a*L-l*M)*q,e[13]=(t*L-n*z+s*M)*q,e[14]=(A*E-g*T-p*w)*q,e[15]=(h*T-d*E+u*w)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,A=a*h,p=a*d,m=o*d,w=l*c,E=l*h,y=l*d,T=n.x,b=n.y,v=n.z;return s[0]=(1-(A+m))*T,s[1]=(f+y)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(u+m))*b,s[6]=(p+w)*b,s[7]=0,s[8]=(g+E)*v,s[9]=(p-w)*v,s[10]=(1-(u+A))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),l=Er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ei.copy(this);let c=1/a,h=1/o,d=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,t.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Ai,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,A;if(l)g=r/(a-r),A=a*r/(a-r);else if(o===Ai)g=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Ua)g=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ai,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,A;if(l)g=1/(a-r),A=a/(a-r);else if(o===Ai)g=-2/(a-r),A=-(a+r)/(a-r);else if(o===Ua)g=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new O,Ei=new zt,Om=new O(0,0,0),zm=new O(1,1,1),ys=new O,Ro=new O,ti=new O,hf=new zt,uf=new dn,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},km=0,ff=new O,Tr=new dn,ts=new zt,Do=new O,Ma=new O,Gm=new O,Vm=new dn,df=new O(1,0,0),pf=new O(0,1,0),mf=new O(0,0,1),gf={type:"added"},Hm={type:"removed"},Cr={type:"childadded",child:null},nh={type:"childremoved",child:null},ii=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new xi,n=new dn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new Nt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Ma,Do,this.up):ts.lookAt(Do,Ma,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(ts),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hm),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ii.DEFAULT_UP=new O(0,1,0);ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wm={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let p=t.getJointPose(A,n),m=this._getHandJoint(c,A);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Io={h:0,s:0,l:0};function ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Kt.workingColorSpace){if(e=eu(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ih(a,r,e+1/3),this.g=ih(a,r,e),this.b=ih(a,r,e-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=_d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Kt.workingToColorSpace(Nn.copy(this),e),Math.round(qt(Nn.r*255,0,255))*65536+Math.round(qt(Nn.g*255,0,255))*256+Math.round(qt(Nn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=on){Kt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Io);let n=Da(Ms.h,Io.h,t),s=Da(Ms.s,Io.s,t),r=Da(Ms.l,Io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Mt;Mt.NAMES=_d;var ka=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new O,ns=new O,sh=new O,is=new O,Pr=new O,Rr=new O,vf=new O,rh=new O,ah=new O,oh=new O,lh=new St,ch=new St,hh=new St,Es=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ti.subVectors(s,t),ns.subVectors(n,t),sh.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(ns),l=Ti.dot(sh),c=ns.dot(ns),h=ns.dot(sh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lh,r.x),a.addScaledVector(ch,r.y),a.addScaledVector(hh,r.z),a}static isFrontFacing(e,t,n,s){return Ti.subVectors(n,t),ns.subVectors(e,t),Ti.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ti.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,n),Rr.subVectors(r,n),rh.subVectors(e,n);let l=Pr.dot(rh),c=Rr.dot(rh);if(l<=0&&c<=0)return t.copy(n);ah.subVectors(e,s);let h=Pr.dot(ah),d=Rr.dot(ah);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Pr,a);oh.subVectors(e,r);let f=Pr.dot(oh),g=Rr.dot(oh);if(g>=0&&f<=g)return t.copy(r);let A=f*c-l*g;if(A<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Rr,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return vf.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(vf,o);let m=1/(p+A+u);return a=A*m,o=u*m,t.copy(n).addScaledVector(Pr,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),Lo.subVectors(this.max,wa),Dr.subVectors(e.a,wa),Ir.subVectors(e.b,wa),Br.subVectors(e.c,wa),ws.subVectors(Ir,Dr),Ss.subVectors(Br,Ir),Ws.subVectors(Dr,Br);let t=[0,-ws.z,ws.y,0,-Ss.z,Ss.y,0,-Ws.z,Ws.y,ws.z,0,-ws.x,Ss.z,0,-Ss.x,Ws.z,0,-Ws.x,-ws.y,ws.x,0,-Ss.y,Ss.x,0,-Ws.y,Ws.x,0];return!uh(t,Dr,Ir,Br,Lo)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,Dr,Ir,Br,Lo))?!1:(Fo.crossVectors(ws,Ss),t=[Fo.x,Fo.y,Fo.z],uh(t,Dr,Ir,Br,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new O,new O,new O,new O,new O,new O,new O,new O],Ci=new O,Bo=new Gi,Dr=new O,Ir=new O,Br=new O,ws=new O,Ss=new O,Ws=new O,wa=new O,Lo=new O,Fo=new O,Xs=new O;function uh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xs.fromArray(i,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=e.dot(Xs),c=t.dot(Xs),h=n.dot(Xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new O,No=new Ge,Xm=0,nn=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.array)}};var Ga=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Va=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qm=new Gi,Sa=new O,fh=new O,ls=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(fh)),this.expandByPoint(Sa.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qm=0,vi=new zt,dh=new ii,Lr=new O,ni=new Gi,ba=new Gi,Pn=new O,$t=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Am(e)?Va:Ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Pn.addVectors(ni.min,ba.min),ni.expandByPoint(Pn),Pn.addVectors(ni.max,ba.max),ni.expandByPoint(Pn)):(ni.expandByPoint(ba.min),ni.expandByPoint(ba.max))}ni.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pn.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),Pn.add(Lr)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new O,l[z]=new O;let h=new O,d=new O,u=new O,f=new Ge,g=new Ge,A=new Ge,p=new O,m=new O;function w(z,B,L){c[z]=c[B]=c[L]=1,h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,B),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,z),g.fromBufferAttribute(r,B),A.fromBufferAttribute(r,L),d.sub(h),u.sub(h),g.sub(f),A.sub(f);let W=1/(g.x*A.y-A.x*g.y);isFinite(W)&&(p.copy(d).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(W),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-A.x).multiplyScalar(W),o[z].add(p),o[B].add(p),o[L].add(p),l[z].add(m),l[B].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let z=0,B=E.length;z<B;++z){let L=E[z],W=L.start,D=L.count;for(let C=W,q=W+D;C<q;C+=3)w(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new O,T=new O,b=new O,v=new O;function M(z){b.fromBufferAttribute(s,z),v.copy(b);let B=o[z];y.copy(B),y.sub(b.multiplyScalar(b.dot(B))).normalize(),T.crossVectors(v,B);let W=T.dot(l[z])<0?-1:1;a.setXYZW(z,y.x,y.y,y.z,W)}for(let z=0,B=n.count;z<B;++z)c[z]&&M(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),A=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let A=0,p=l.length;A<p;A++){o.isInterleavedBufferAttribute?f=l[A]*o.data.stride+o.offset:f=l[A]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new nn(u,h,d)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ph=new O,Ym=new O,Zm=new Nt,Pi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ph.subVectors(n,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jm=0,Cs=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=jr,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=lo,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rs=new O,mh=new O,Uo=new O,Oo=new O,Ha=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mh.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(mh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Uo),o=Oo.dot(this.direction),l=-Oo.dot(Uo),c=Oo.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let A=1/h;d*=A,u*=A,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mh).addScaledVector(Uo,u),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,A=t.y-a.y,p=t.z-a.z,m=n.x-a.x,w=n.y-a.y,E=n.z-a.z,y=Math.abs(l),T=Math.abs(c),b=Math.abs(h),v,M,z,B,L,W,D,C,q,K,Z,le;if(y>=T&&y>=b?(z=l,W=d,q=g,le=m,l>=0?(v=c,M=h,B=u,L=f,D=A,C=p,K=w,Z=E):(v=h,M=c,B=f,L=u,D=p,C=A,K=E,Z=w)):T>=b?(z=c,W=u,q=A,le=w,c>=0?(v=h,M=l,B=f,L=d,D=p,C=g,K=E,Z=m):(v=l,M=h,B=d,L=f,D=g,C=p,K=m,Z=E)):(z=h,W=f,q=p,le=E,h>=0?(v=l,M=c,B=d,L=u,D=g,C=A,K=m,Z=w):(v=c,M=l,B=u,L=d,D=A,C=g,K=w,Z=m)),z===0)return null;let te=v/z,ae=M/z,me=1/z,Me=B-te*W,ze=L-ae*W,J=D-te*q,Ne=C-ae*q,De=K-te*le,Ke=Z-ae*le,Be=De*Ne-Ke*J,qe=Me*Ke-ze*De,Ue=J*ze-Ne*Me;if(s){if(Be<0||qe<0||Ue<0)return null}else if((Be<0||qe<0||Ue<0)&&(Be>0||qe>0||Ue>0))return null;let at=Be+qe+Ue;if(at===0)return null;let _t=me*(Be*W+qe*q+Ue*le);return(at>0?_t<0:_t>0)?null:this.at(_t/at,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Af=new zt,Qs=new Ha,zo=new ls,xf=new O,ko=new O,Go=new O,Vo=new O,gh=new O,Ho=new O,_f=new O,Wo=new O,It=class extends ii{constructor(e=new $t,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(gh.fromBufferAttribute(d,e),a?Ho.addScaledVector(gh,h):Ho.addScaledVector(gh.sub(t),h))}t.add(Ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(zo.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(zo,xf)===null||Qs.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(Af.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Af),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=w,T=E;y<T;y+=3){let b=o.getX(y),v=o.getX(y+1),M=o.getX(y+2);s=Xo(this,m,e,n,c,h,d,b,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),A=Math.min(o.count,f.start+f.count);for(let p=g,m=A;p<m;p+=3){let w=o.getX(p),E=o.getX(p+1),y=o.getX(p+2);s=Xo(this,a,e,n,c,h,d,w,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=w,T=E;y<T;y+=3){let b=y,v=y+1,M=y+2;s=Xo(this,m,e,n,c,h,d,b,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),A=Math.min(l.count,f.start+f.count);for(let p=g,m=A;p<m;p+=3){let w=p,E=p+1,y=p+2;s=Xo(this,a,e,n,c,h,d,w,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function $m(i,e,t,n,s,r,a,o){let l;if(e.side===Xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bs,o),l===null)return null;Wo.copy(o),Wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:i}}function Xo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ko),i.getVertexPosition(l,Go),i.getVertexPosition(c,Vo);let h=$m(i,e,t,n,ko,Go,Vo,_f);if(h){let d=new O;Es.getBarycoord(_f,ko,Go,Vo,d),s&&(h.uv=Es.getInterpolatedAttribute(s,o,l,c,d,new Ge)),r&&(h.uv1=Es.getInterpolatedAttribute(r,o,l,c,d,new Ge)),a&&(h.normal=Es.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Es.getNormal(ko,Go,Vo,u.normal),h.face=u,h.barycoord=d}return h}var Vi=class extends On{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dn,h=Dn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new zt,yf=new zt,Qo=[],Mf=new Gi,Km=new zt,Ea=new It,Ta=new ls,Js=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Mf.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Mf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Ta.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),e.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),yf.multiplyMatrices(n,Fr),Ea.matrixWorld=yf,Ea.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=r,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,ia,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qs=new ls,jm=new Ge(.5,.5),qo=new O,$s=class{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],A=r[9],p=r[10],m=r[11],w=r[12],E=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,m-g,T-w).normalize(),s[1].setComponents(c+a,f+h,m+g,T+w).normalize(),s[2].setComponents(c+o,f+d,m+A,T+E).normalize(),s[3].setComponents(c-o,f-d,m-A,T-E).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,f-u,m-p,T-y).normalize();else if(s[4].setComponents(c-l,f-u,m-p,T-y).normalize(),t===Ai)s[5].setComponents(c+l,f+u,m+p,T+y).normalize();else if(t===Ua)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=jm.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wf=new zt,ml=class i{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $s),n[s].setFromProjectionMatrix(wf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $s),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ks=class extends Cs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sf=new zt,Sh=new Ha,Yo=new ls,Zo=new O,ri=class extends ii{constructor(e=new $t,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;Sf.copy(s).invert(),Sh.copy(e.ray).applyMatrix4(Sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,A=f;g<A;g++){let p=c.getX(g);Zo.fromBufferAttribute(d,p),bf(Zo,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,A=f;g<A;g++)Zo.fromBufferAttribute(d,g),bf(Zo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bf(i,e,t,n,s,r,a){let o=Sh.distanceSqToPoint(i);if(o<t){let l=new O;Sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wa=class extends On{constructor(e=[],t=or,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ai=class extends On{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends On{constructor(e,t,n=ui,s,r,a,o=Dn,l=Dn,c,h=os,d=1){if(h!==os&&h!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xa=class extends Ri{constructor(e,t=ui,n=or,s,r,a=Dn,o=Dn,l,c=os){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function g(A,p,m,w,E,y,T,b,v,M,z){let B=y/v,L=T/M,W=y/2,D=T/2,C=b/2,q=v+1,K=M+1,Z=0,le=0,te=new O;for(let ae=0;ae<K;ae++){let me=ae*L-D;for(let Me=0;Me<q;Me++){let ze=Me*B-W;te[A]=ze*w,te[p]=me*E,te[m]=C,c.push(te.x,te.y,te.z),te[A]=0,te[p]=0,te[m]=b>0?1:-1,h.push(te.x,te.y,te.z),d.push(Me/v),d.push(1-ae/M),Z+=1}}for(let ae=0;ae<M;ae++)for(let me=0;me<v;me++){let Me=u+me+q*ae,ze=u+me+q*(ae+1),J=u+(me+1)+q*(ae+1),Ne=u+(me+1)+q*ae;l.push(Me,ze,Ne),l.push(ze,J,Ne),le+=6}o.addGroup(f,le,z),f+=le,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hs=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,A=[],p=n/2,m=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function w(){let y=new O,T=new O,b=0,v=(t-e)/n;for(let M=0;M<=r;M++){let z=[],B=M/r,L=B*(t-e)+e;for(let W=0;W<=s;W++){let D=W/s,C=D*l+o,q=Math.sin(C),K=Math.cos(C);T.x=L*q,T.y=-B*n+p,T.z=L*K,d.push(T.x,T.y,T.z),y.set(q,v,K).normalize(),u.push(y.x,y.y,y.z),f.push(D,1-B),z.push(g++)}A.push(z)}for(let M=0;M<s;M++)for(let z=0;z<r;z++){let B=A[z][M],L=A[z+1][M],W=A[z+1][M+1],D=A[z][M+1];(e>0||z!==0)&&(h.push(B,L,D),b+=3),(t>0||z!==r-1)&&(h.push(L,W,D),b+=3)}c.addGroup(m,b,0),m+=b}function E(y){let T=g,b=new Ge,v=new O,M=0,z=y===!0?e:t,B=y===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,p*B,0),u.push(0,B,0),f.push(.5,.5),g++;let L=g;for(let W=0;W<=s;W++){let C=W/s*l+o,q=Math.cos(C),K=Math.sin(C);v.x=z*K,v.y=p*B,v.z=z*q,d.push(v.x,v.y,v.z),u.push(0,B,0),b.x=q*.5+.5,b.y=K*.5*B+.5,f.push(b.x,b.y),g++}for(let W=0;W<s;W++){let D=T+W,C=L+W;y===!0?h.push(C,C+1,D):h.push(C+1,C,D),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class i extends hs{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ge:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new zt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(qt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends qr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ef=new O,Tf=new O,vh=new iu,Ah=new iu,xh=new iu,Yr=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Tf.subVectors(s[0],s[1]).add(s[0]),c=Tf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),A=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);A<1e-4&&(A=1),g<1e-4&&(g=A),p<1e-4&&(p=A),vh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,A,p),Ah.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,A,p),xh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,A,p)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ah.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),xh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(vh.calc(l),Ah.calc(l),xh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function e0(i,e){let t=1-i;return t*t*e}function t0(i,e){return 2*(1-i)*i*e}function n0(i,e){return i*i*e}function Ia(i,e,t,n){return e0(i,e)+t0(i,t)+n0(i,n)}function i0(i,e){let t=1-i;return t*t*t*e}function s0(i,e){let t=1-i;return 3*t*t*i*e}function r0(i,e){return 3*(1-i)*i*i*e}function a0(i,e){return i*i*i*e}function Ba(i,e,t,n,s){return i0(i,e)+s0(i,t)+r0(i,n)+a0(i,s)}var Ya=class extends li{constructor(e=new Ge,t=new Ge,n=new Ge,s=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ba(e,s.x,r.x,a.x,o.x),Ba(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends li{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ba(e,s.x,r.x,a.x,o.x),Ba(e,s.y,r.y,a.y,o.y),Ba(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends li{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends li{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends li{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends li{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y),Ia(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Cf(o,l.x,c.x,h.x,d.x),Cf(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ge().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:Yr,CubicBezierCurve:Ya,CubicBezierCurve3:vl,EllipseCurve:qr,LineCurve:Za,LineCurve3:js,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:$a,SplineCurve:er}),xl=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ka=class extends xl{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Za(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ja(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ya(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s),new Ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new er(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new qr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ps=class extends Ka{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ka().fromJSON(s))}return this}};function o0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=yd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=f0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ja(r,a,t,o,l,c,0),a}function yd(i,e,t,n,s){let r;if(s===w0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Pf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Pf(a/n|0,i[a],i[a+1],r);return r&&Zr(r,r.next)&&(to(r),r=r.next),r}function tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||fn(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ja(i,e,t,n,s,r,a){if(!i)return;!a&&r&&v0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?c0(i,n,s,r):l0(i)){e.push(l.i,i.i,c.i),to(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=h0(tr(i),e),ja(i,e,t,n,s,r,2)):a===2&&u0(i,e,t,n,s,r):ja(tr(i),e,t,n,s,r,1);break}}}function l0(i){let e=i.prev,t=i,n=i.next;if(fn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ca(s,o,r,l,a,c,g.x,g.y)&&fn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function c0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(fn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),A=Math.max(o,l,c),p=Math.max(h,d,u),m=bh(f,g,e,t,n),w=bh(A,p,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=w;){if(E.x>=f&&E.x<=A&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Ca(o,h,l,d,c,u,E.x,E.y)&&fn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=A&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Ca(o,h,l,d,c,u,y.x,y.y)&&fn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=A&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Ca(o,h,l,d,c,u,E.x,E.y)&&fn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=w;){if(y.x>=f&&y.x<=A&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Ca(o,h,l,d,c,u,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function h0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zr(n,s)&&wd(n,t,t.next,s)&&eo(n,s)&&eo(s,n)&&(e.push(n.i,t.i,s.i),to(t),to(t.next),t=i=s),t=t.next}while(t!==i);return tr(t)}function u0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_0(a,o)){let l=Sd(a,o);a=tr(a,a.next),l=tr(l,l.next),ja(a,e,t,n,s,r,0),ja(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function f0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=yd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(x0(c))}s.sort(d0);for(let r=0;r<s.length;r++)t=p0(s[r],t);return t}function d0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function p0(i,e){let t=m0(i,e);if(!t)return e;let n=Sd(t,i);return tr(n,n.next),tr(t,t.next)}function m0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Zr(i,t))return t;do{if(Zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Md(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);eo(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&g0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function g0(i,e){return fn(i.prev,i,e.prev)<0&&fn(e.next,i,i.next)<0}function v0(i,e,t,n){let s=i;do s.z===0&&(s.z=bh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,A0(s)}function A0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function bh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function x0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Md(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ca(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Md(i,e,t,n,s,r,a,o)}function _0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y0(i,e)&&(eo(i,e)&&eo(e,i)&&M0(i,e)&&(fn(i.prev,i,e.prev)||fn(i,e.prev,e))||Zr(i,e)&&fn(i.prev,i,i.next)>0&&fn(e.prev,e,e.next)>0)}function fn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function wd(i,e,t,n){let s=$o(fn(i,e,t)),r=$o(fn(i,e,n)),a=$o(fn(t,n,i)),o=$o(fn(t,n,e));return!!(s!==r&&a!==o||s===0&&Jo(i,t,e)||r===0&&Jo(i,n,e)||a===0&&Jo(t,i,n)||o===0&&Jo(t,e,n))}function Jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $o(i){return i>0?1:i<0?-1:0}function y0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function eo(i,e){return fn(i.prev,i,i.next)<0?fn(i,e,i.next)>=0&&fn(i,i.prev,e)>=0:fn(i,e,i.prev)<0||fn(i,i.next,e)<0}function M0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Sd(i,e){let t=Eh(i.i,i.x,i.y),n=Eh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pf(i,e,t,n){let s=Eh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Th=class{static triangulate(e,t,n=2){return o0(e,t,n)}},Ys=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Rf(e),Df(n,e);let a=e.length;t.forEach(Rf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Df(n,t[l]);let o=Th.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Df(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var nr=class i extends $t{constructor(e=new Ps([new Ge(.5,.5),new Ge(-.5,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:S0,E,y=!1,T,b,v,M;if(m){E=m.getSpacedPoints(h),y=!0,u=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,Y),b=new O,v=new O,M=new O}u||(p=0,f=0,g=0,A=0);let z=o.extractPoints(c),B=z.shape,L=z.holes;if(!Ys.isClockWise(B)){B=B.reverse();for(let Y=0,$=L.length;Y<$;Y++){let re=L[Y];Ys.isClockWise(re)&&(L[Y]=re.reverse())}}function D(Y){let re=10000000000000001e-36,Ee=Y[0];for(let _e=1;_e<=Y.length;_e++){let nt=_e%Y.length,Ye=Y[nt],dt=Ye.x-Ee.x,Oe=Ye.y-Ee.y,ct=dt*dt+Oe*Oe,F=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Ee.x),Math.abs(Ee.y)),Ct=re*F*F;if(ct<=Ct){Y.splice(nt,1),_e--;continue}Ee=Ye}}D(B),L.forEach(D);let C=L.length,q=B;for(let Y=0;Y<C;Y++){let $=L[Y];B=B.concat($)}function K(Y,$,re){return $||Ft("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector($,re)}let Z=B.length;function le(Y,$,re){let Ee,_e,nt,Ye=Y.x-$.x,dt=Y.y-$.y,Oe=re.x-Y.x,ct=re.y-Y.y,F=Ye*Ye+dt*dt,Ct=Ye*ct-dt*Oe;if(Math.abs(Ct)>Number.EPSILON){let tt=Math.sqrt(F),mt=Math.sqrt(Oe*Oe+ct*ct),Ie=$.x-dt/tt,Tt=$.y+Ye/tt,ot=re.x-ct/mt,st=re.y+Oe/mt,P=((ot-Ie)*ct-(st-Tt)*Oe)/(Ye*ct-dt*Oe);Ee=Ie+Ye*P-Y.x,_e=Tt+dt*P-Y.y;let S=Ee*Ee+_e*_e;if(S<=2)return new Ge(Ee,_e);nt=Math.sqrt(S/2)}else{let tt=!1;Ye>Number.EPSILON?Oe>Number.EPSILON&&(tt=!0):Ye<-Number.EPSILON?Oe<-Number.EPSILON&&(tt=!0):Math.sign(dt)===Math.sign(ct)&&(tt=!0),tt?(Ee=-dt,_e=Ye,nt=Math.sqrt(F)):(Ee=Ye,_e=dt,nt=Math.sqrt(F/2))}return new Ge(Ee/nt,_e/nt)}let te=[];for(let Y=0,$=q.length,re=$-1,Ee=Y+1;Y<$;Y++,re++,Ee++)re===$&&(re=0),Ee===$&&(Ee=0),te[Y]=le(q[Y],q[re],q[Ee]);let ae=[],me,Me=te.concat();for(let Y=0,$=C;Y<$;Y++){let re=L[Y];me=[];for(let Ee=0,_e=re.length,nt=_e-1,Ye=Ee+1;Ee<_e;Ee++,nt++,Ye++)nt===_e&&(nt=0),Ye===_e&&(Ye=0),me[Ee]=le(re[Ee],re[nt],re[Ye]);ae.push(me),Me=Me.concat(me)}let ze;if(p===0)ze=Ys.triangulateShape(q,L);else{let Y=[],$=[];for(let re=0;re<p;re++){let Ee=re/p,_e=f*Math.cos(Ee*Math.PI/2),nt=g*Math.sin(Ee*Math.PI/2)+A;for(let Ye=0,dt=q.length;Ye<dt;Ye++){let Oe=K(q[Ye],te[Ye],nt);qe(Oe.x,Oe.y,-_e),Ee===0&&Y.push(Oe)}for(let Ye=0,dt=C;Ye<dt;Ye++){let Oe=L[Ye];me=ae[Ye];let ct=[];for(let F=0,Ct=Oe.length;F<Ct;F++){let tt=K(Oe[F],me[F],nt);qe(tt.x,tt.y,-_e),Ee===0&&ct.push(tt)}Ee===0&&$.push(ct)}}ze=Ys.triangulateShape(Y,$)}let J=ze.length,Ne=g+A;for(let Y=0;Y<Z;Y++){let $=u?K(B[Y],Me[Y],Ne):B[Y];y?(v.copy(T.normals[0]).multiplyScalar($.x),b.copy(T.binormals[0]).multiplyScalar($.y),M.copy(E[0]).add(v).add(b),qe(M.x,M.y,M.z)):qe($.x,$.y,0)}for(let Y=1;Y<=h;Y++)for(let $=0;$<Z;$++){let re=u?K(B[$],Me[$],Ne):B[$];y?(v.copy(T.normals[Y]).multiplyScalar(re.x),b.copy(T.binormals[Y]).multiplyScalar(re.y),M.copy(E[Y]).add(v).add(b),qe(M.x,M.y,M.z)):qe(re.x,re.y,d/h*Y)}for(let Y=p-1;Y>=0;Y--){let $=Y/p,re=f*Math.cos($*Math.PI/2),Ee=g*Math.sin($*Math.PI/2)+A;for(let _e=0,nt=q.length;_e<nt;_e++){let Ye=K(q[_e],te[_e],Ee);qe(Ye.x,Ye.y,d+re)}for(let _e=0,nt=L.length;_e<nt;_e++){let Ye=L[_e];me=ae[_e];for(let dt=0,Oe=Ye.length;dt<Oe;dt++){let ct=K(Ye[dt],me[dt],Ee);y?qe(ct.x,ct.y+E[h-1].y,E[h-1].x+re):qe(ct.x,ct.y,d+re)}}}De(),Ke();function De(){let Y=s.length/3;if(u){let $=0,re=Z*$;for(let Ee=0;Ee<J;Ee++){let _e=ze[Ee];Ue(_e[2]+re,_e[1]+re,_e[0]+re)}$=h+p*2,re=Z*$;for(let Ee=0;Ee<J;Ee++){let _e=ze[Ee];Ue(_e[0]+re,_e[1]+re,_e[2]+re)}}else{for(let $=0;$<J;$++){let re=ze[$];Ue(re[2],re[1],re[0])}for(let $=0;$<J;$++){let re=ze[$];Ue(re[0]+Z*h,re[1]+Z*h,re[2]+Z*h)}}n.addGroup(Y,s.length/3-Y,0)}function Ke(){let Y=s.length/3,$=0;Be(q,$),$+=q.length;for(let re=0,Ee=L.length;re<Ee;re++){let _e=L[re];Be(_e,$),$+=_e.length}n.addGroup(Y,s.length/3-Y,1)}function Be(Y,$){let re=Y.length;for(;--re>=0;){let Ee=re,_e=re-1;_e<0&&(_e=Y.length-1);for(let nt=0,Ye=h+p*2;nt<Ye;nt++){let dt=Z*nt,Oe=Z*(nt+1),ct=$+Ee+dt,F=$+_e+dt,Ct=$+_e+Oe,tt=$+Ee+Oe;at(ct,F,Ct,tt)}}}function qe(Y,$,re){l.push(Y),l.push($),l.push(re)}function Ue(Y,$,re){_t(Y),_t($),_t(re);let Ee=s.length/3,_e=w.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);de(_e[0]),de(_e[1]),de(_e[2])}function at(Y,$,re,Ee){_t(Y),_t($),_t(Ee),_t($),_t(re),_t(Ee);let _e=s.length/3,nt=w.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);de(nt[0]),de(nt[1]),de(nt[3]),de(nt[1]),de(nt[2]),de(nt[3])}function _t(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function de(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return b0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Al[s.type]().fromJSON(s)),new i(n,e.options)}},S0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ge(r,a),new Ge(o,l),new Ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],A=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ge(a,1-l),new Ge(c,1-d),new Ge(u,1-g),new Ge(A,1-m)]:[new Ge(o,1-l),new Ge(h,1-d),new Ge(f,1-g),new Ge(p,1-m)]}};function b0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var no=class i extends $t{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new O,u=new Ge,f=new O,g=new O,A=new O,p=0,m=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:p=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,f.x=m*1,f.y=-p,f.z=m*0,A.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:p=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=A.x,f.y+=A.y,f.z+=A.z,f.normalize(),l.push(f.x,f.y,f.z),A.copy(g)}for(let w=0;w<=t;w++){let E=n+w*h*s,y=Math.sin(E),T=Math.cos(E);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*y,d.y=e[b].y,d.z=e[b].x*T,a.push(d.x,d.y,d.z),u.x=w/t,u.y=b/(e.length-1),o.push(u.x,u.y);let v=l[3*b+0]*y,M=l[3*b+1],z=l[3*b+0]*T;c.push(v,M,z)}}for(let w=0;w<t;w++)for(let E=0;E<e.length-1;E++){let y=E+w*e.length,T=y,b=y+e.length,v=y+e.length+1,M=y+1;r.push(T,b,M),r.push(v,M,b)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yt=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],A=[],p=[];for(let m=0;m<h;m++){let w=m*u-a;for(let E=0;E<c;E++){let y=E*d-r;g.push(y,-w,0),A.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let E=w+c*m,y=w+c*(m+1),T=w+1+c*(m+1),b=w+1+c*m;f.push(E,y,b),f.push(y,T,b)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(A,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},io=class i extends $t{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new O,g=new Ge;for(let A=0;A<=s;A++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let A=0;A<s;A++){let p=A*(n+1);for(let m=0;m<n;m++){let w=m+p,E=w,y=w+n+1,T=w+n+2,b=w+1;o.push(E,y,b),o.push(y,T,b)}}this.setIndex(o),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Hi=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,f=[],g=[],A=[],p=[];for(let m=0;m<=n;m++){let w=[],E=m/n,y=a+E*o,T=e*Math.cos(y),b=Math.sqrt(e*e-T*T),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let z=M/t,B=s+z*r;d.x=-b*Math.cos(B),d.y=T,d.z=b*Math.sin(B),g.push(d.x,d.y,d.z),u.copy(d).normalize(),A.push(u.x,u.y,u.z),p.push(z+v,1-E),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let E=h[m][w+1],y=h[m][w],T=h[m+1][w],b=h[m+1][w+1];(m!==0||a>0)&&f.push(E,y,b),(m!==n-1||l<Math.PI)&&f.push(y,T,b)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(A,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wi=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,f=new O,g=new O;for(let A=0;A<=n;A++){let p=a+A/n*o;for(let m=0;m<=s;m++){let w=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(w),f.y=(e+t*Math.cos(p))*Math.sin(w),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(w),u.y=e*Math.sin(w),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(A/n)}}for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let m=(s+1)*A+p-1,w=(s+1)*(A-1)+p-1,E=(s+1)*(A-1)+p,y=(s+1)*A+p;l.push(m,w,y),l.push(w,E,y)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ir=class i extends $t{constructor(e=new $a(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new Ge,h=new O,d=[],u=[],f=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function A(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),w(),m()}function p(E){h=e.getPointAt(E/t,h);let y=a.normals[E],T=a.binormals[E];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,M=Math.sin(v),z=-Math.cos(v);l.x=z*y.x+M*T.x,l.y=z*y.y+M*T.y,l.z=z*y.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){let T=(s+1)*(E-1)+(y-1),b=(s+1)*E+(y-1),v=(s+1)*E+y,M=(s+1)*(E-1)+y;g.push(T,b,M),g.push(b,v,M)}}function w(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Al[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(If(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=hr(i[t]);for(let s in n)e[s]=n[s]}return e}function If(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function E0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Kt.workingColorSpace}var bd={clone:hr,merge:zn},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=E0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_l=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yl=class extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wl=class extends Rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,o=2*t-n;break;case wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:a=e,l=2*n-t;break;case wh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),A=g*g,p=A*g,m=-u*p+2*u*A-u*g,w=(1+u)*p+(-1.5-2*u)*A+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*A+.5*g,y=f*p-f*A;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+w*a[c+T]+E*a[l+T]+y*a[d+T];return r}},Sl=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},bl=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends Rs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),A=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*A+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let A=a[c+g],p=a[l+g],m=f*u+g*2,w=d[m],E=d[m+1],y=e*u+g*2,T=h[y],b=h[y+1],v=R0(n,t,w,T,s);r[g]=Ed(v,A,E,b,p)}return r}};function Ed(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function P0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function R0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ed(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=P0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ko(e.settings)&&(n.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case La:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ko(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ko(this.settings)&&(Lf(this.settings.inTangents,e),Lf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let A=t[d+g];if(A!==t[u+g]||A!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=ul;var Ds=class extends ci{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=La;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Tl.prototype.ValueTypeName="color";var Cl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="number";var Pl=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},so=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ci{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=La;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Rl.prototype.ValueTypeName="vector";var il={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ff(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ff(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ff(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new Dl,Jr=class{constructor(e){this.manager=e!==void 0?e:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=new WeakMap,Il=class extends Jr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=il.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ur.get(a);d===void 0&&(d=[],Ur.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Vr("img");function l(){h(),t&&t(this);let d=Ur.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ur.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),il.remove(`image:${e}`);let u=Ur.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),il.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ro=class extends Jr{constructor(e){super(e)}load(e,t,n,s){let r=new On,a=new Il(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var jo=new O,el=new dn,Oi=new O,ao=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,el,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,el,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(jo,el,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,el,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new O,Nf=new Ge,Uf=new Ge,Un=class extends ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Uf),t.subVectors(Uf,Nf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var us=class extends ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Or=-90,zr=1,$r=class extends ii{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Or,zr,e,t);s.layers=this.layers,this.add(s);let r=new Un(Or,zr,e,t);r.layers=this.layers,this.add(r);let a=new Un(Or,zr,e,t);a.layers=this.layers,this.add(a);let o=new Un(Or,zr,e,t);o.layers=this.layers,this.add(o);let l=new Un(Or,zr,e,t);l.layers=this.layers,this.add(l);let c=new Un(Or,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bl=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",D0=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",I0="[^"+ru.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",au),L0=/(WCOD+)?/.source.replace("WCOD",I0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),N0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),U0=new RegExp("^"+B0+L0+F0+N0+"$"),O0=["material","materials","bones","map"],Ch=class{constructor(e,t,n){let s=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ln=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(e){let t=U0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Ch;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var Ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ou(i,e,t,n){let s=z0(n);switch(t){case qh:return i*e;case ia:return i*e/s.components*s.byteLength;case Gl:return i*e/s.components*s.byteLength;case Ls:return i*e*2/s.components*s.byteLength;case Vl:return i*e*2/s.components*s.byteLength;case Yh:return i*e*3/s.components*s.byteLength;case Ii:return i*e*4/s.components*s.byteLength;case Hl:return i*e*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Wl:case Ql:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case Zl:case $l:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jl:case mo:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case go:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z0(i){switch(i){case hi:case Hh:return{byteLength:1,components:1};case na:case Wh:case Di:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case ui:case Ol:case _i:return{byteLength:4,components:1};case Xh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Q0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],A=d[f];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++u,d[u]=A)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let A=d[f];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Wg=`uniform sampler2D dfgLUT;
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
}`,Xg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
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
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_v=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dv=`float getShadowMask() {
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
}`,Iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,Lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qv=`uniform sampler2D t2D;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,jv=`#if DEPTH_PACKING == 3200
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
}`,eA=`#define DISTANCE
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
}`,tA=`#define DISTANCE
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
}`,nA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sA=`uniform float scale;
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
}`,rA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,oA=`uniform vec3 diffuse;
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
}`,lA=`#define LAMBERT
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
}`,cA=`#define LAMBERT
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
}`,hA=`#define MATCAP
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
}`,uA=`#define MATCAP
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
}`,fA=`#define NORMAL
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
}`,dA=`#define NORMAL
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
}`,pA=`#define PHONG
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
}`,mA=`#define PHONG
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
}`,gA=`#define STANDARD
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
}`,vA=`#define STANDARD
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
}`,AA=`#define TOON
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
}`,xA=`#define TOON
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
}`,_A=`uniform float size;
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
}`,yA=`uniform vec3 diffuse;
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
}`,MA=`#include <common>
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
}`,wA=`uniform vec3 color;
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
}`,SA=`uniform float rotation;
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
}`,bA=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:Z0,alphamap_pars_fragment:J0,alphatest_fragment:$0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:ag,bumpmap_pars_fragment:og,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:ug,color_fragment:fg,color_pars_fragment:dg,color_pars_vertex:pg,color_vertex:mg,common:gg,defaultnormal_vertex:vg,displacementmap_pars_vertex:Ag,displacementmap_vertex:xg,emissivemap_fragment:_g,emissivemap_pars_fragment:yg,colorspace_fragment:Mg,colorspace_pars_fragment:wg,envmap_fragment:Sg,envmap_common_pars_fragment:bg,envmap_pars_fragment:Eg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Og,envmap_vertex:Cg,fog_vertex:Pg,fog_pars_vertex:Rg,fog_fragment:Dg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Ug,lights_toon_fragment:zg,lights_toon_pars_fragment:kg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Xg,lights_fragment_maps:Qg,lights_fragment_end:qg,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:ev,map_particle_fragment:tv,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:av,morphnormal_vertex:ov,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:fv,normal_pars_vertex:dv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:vv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:xv,opaque_fragment:_v,packing:yv,premultiplied_alpha_fragment:Mv,project_vertex:wv,dithering_fragment:Sv,dithering_pars_fragment:bv,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Tv,shadowmap_pars_fragment:Cv,shadowmap_pars_vertex:Pv,shadowmap_vertex:Rv,shadowmask_pars_fragment:Dv,skinbase_vertex:Iv,skinning_pars_vertex:Bv,skinning_vertex:Lv,skinnormal_vertex:Fv,specularmap_fragment:Nv,specularmap_pars_fragment:Uv,tonemapping_fragment:Ov,tonemapping_pars_fragment:zv,transmission_fragment:kv,transmission_pars_fragment:Gv,uv_pars_fragment:Vv,uv_pars_vertex:Hv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:Qv,background_frag:qv,backgroundCube_vert:Yv,backgroundCube_frag:Zv,cube_vert:Jv,cube_frag:$v,depth_vert:Kv,depth_frag:jv,distance_vert:eA,distance_frag:tA,equirect_vert:nA,equirect_frag:iA,linedashed_vert:sA,linedashed_frag:rA,meshbasic_vert:aA,meshbasic_frag:oA,meshlambert_vert:lA,meshlambert_frag:cA,meshmatcap_vert:hA,meshmatcap_frag:uA,meshnormal_vert:fA,meshnormal_frag:dA,meshphong_vert:pA,meshphong_frag:mA,meshphysical_vert:gA,meshphysical_frag:vA,meshtoon_vert:AA,meshtoon_frag:xA,points_vert:_A,points_frag:yA,shadow_vert:MA,shadow_frag:wA,sprite_vert:SA,sprite_frag:bA},it={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},qi={basic:{uniforms:zn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:zn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:zn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:zn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:zn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:zn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:zn([it.points,it.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:zn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:zn([it.common,it.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:zn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:zn([it.sprite,it.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:zn([it.common,it.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:zn([it.lights,it.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};qi.physical={uniforms:zn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var _c={r:0,b:0,g:0},EA=new zt,Jd=new Nt;Jd.set(-1,0,0,0,1,0,0,0,1);function TA(i,e,t,n,s,r){let a=new Mt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let y=w.backgroundBlurriness>0;E=e.get(E,y)}return E}function g(w){let E=!1,y=f(w);y===null?p(a,o):y&&y.isColor&&(p(y,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(w,E){let y=f(E);y&&y.isCubeTexture?(c===void 0&&(c=new It(new oi(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:hr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(EA.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==rn,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new It(new Yt(2,2),new xt({name:"BackgroundMaterial",uniforms:hr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(y.colorSpace)!==rn,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,E){w.getRGB(_c,su(i)),t.buffers.color.setClear(_c.r,_c.g,_c.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,p(a,o)},render:g,addToRenderList:A,dispose:m}}function CA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,W,D,C,q){let K=!1,Z=d(L,C,D,W);r!==Z&&(r=Z,c(r.object)),K=f(L,C,D,q),K&&g(L,C,D,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(L,W,D,C),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,W,D,C){let q=C.wireframe===!0,K=n[W.id];K===void 0&&(K={},n[W.id]=K);let Z=L.isInstancedMesh===!0?L.id:0,le=K[Z];le===void 0&&(le={},K[Z]=le);let te=le[D.id];te===void 0&&(te={},le[D.id]=te);let ae=te[q];return ae===void 0&&(ae=u(l()),te[q]=ae),ae}function u(L){let W=[],D=[],C=[];for(let q=0;q<t;q++)W[q]=0,D[q]=0,C[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:D,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,W,D,C){let q=r.attributes,K=W.attributes,Z=0,le=D.getAttributes();for(let te in le)if(le[te].location>=0){let me=q[te],Me=K[te];if(Me===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),me===void 0||me.attribute!==Me||Me&&me.data!==Me.data)return!0;Z++}return r.attributesNum!==Z||r.index!==C}function g(L,W,D,C){let q={},K=W.attributes,Z=0,le=D.getAttributes();for(let te in le)if(le[te].location>=0){let me=K[te];me===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(me=L.instanceColor));let Me={};Me.attribute=me,me&&me.data&&(Me.data=me.data),q[te]=Me,Z++}r.attributes=q,r.attributesNum=Z,r.index=C}function A(){let L=r.newAttributes;for(let W=0,D=L.length;W<D;W++)L[W]=0}function p(L){m(L,0)}function m(L,W){let D=r.newAttributes,C=r.enabledAttributes,q=r.attributeDivisors;D[L]=1,C[L]===0&&(i.enableVertexAttribArray(L),C[L]=1),q[L]!==W&&(i.vertexAttribDivisor(L,W),q[L]=W)}function w(){let L=r.newAttributes,W=r.enabledAttributes;for(let D=0,C=W.length;D<C;D++)W[D]!==L[D]&&(i.disableVertexAttribArray(D),W[D]=0)}function E(L,W,D,C,q,K,Z){Z===!0?i.vertexAttribIPointer(L,W,D,q,K):i.vertexAttribPointer(L,W,D,C,q,K)}function y(L,W,D,C){A();let q=C.attributes,K=D.getAttributes(),Z=W.defaultAttributeValues;for(let le in K){let te=K[le];if(te.location>=0){let ae=q[le];if(ae===void 0&&(le==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),le==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),ae!==void 0){let me=ae.normalized,Me=ae.itemSize,ze=e.get(ae);if(ze===void 0)continue;let J=ze.buffer,Ne=ze.type,De=ze.bytesPerElement,Ke=Ne===i.INT||Ne===i.UNSIGNED_INT||ae.gpuType===Ol;if(ae.isInterleavedBufferAttribute){let Be=ae.data,qe=Be.isInterleavedBuffer===!0?Be.stride:Be.itemSize,Ue=ae.offset;if(Be.isInstancedInterleavedBuffer||Be.isInstancedBufferAttribute){for(let at=0;at<te.locationSize;at++)m(te.location+at,Be.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let at=0;at<te.locationSize;at++)p(te.location+at);i.bindBuffer(i.ARRAY_BUFFER,J);for(let at=0;at<te.locationSize;at++)E(te.location+at,Me/te.locationSize,Ne,me,qe*De,(Ue+Me/te.locationSize*at)*De,Ke)}else{if(ae.isInstancedBufferAttribute){for(let Be=0;Be<te.locationSize;Be++)m(te.location+Be,ae.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Be=0;Be<te.locationSize;Be++)p(te.location+Be);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Be=0;Be<te.locationSize;Be++)E(te.location+Be,Me/te.locationSize,Ne,me,Me*De,Me/te.locationSize*Be*De,Ke)}}else if(Z!==void 0){let me=Z[le];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(te.location,me);break;case 3:i.vertexAttrib3fv(te.location,me);break;case 4:i.vertexAttrib4fv(te.location,me);break;default:i.vertexAttrib1fv(te.location,me)}}}}w()}function T(){z();for(let L in n){let W=n[L];for(let D in W){let C=W[D];for(let q in C){let K=C[q];for(let Z in K)h(K[Z].object),delete K[Z];delete C[q]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let W=n[L.id];for(let D in W){let C=W[D];for(let q in C){let K=C[q];for(let Z in K)h(K[Z].object),delete K[Z];delete C[q]}}delete n[L.id]}function v(L){for(let W in n){let D=n[W];for(let C in D){let q=D[C];if(q[L.id]===void 0)continue;let K=q[L.id];for(let Z in K)h(K[Z].object),delete K[Z];delete q[L.id]}}}function M(L){for(let W in n){let D=n[W],C=L.isInstancedMesh===!0?L.id:0,q=D[C];if(q!==void 0){for(let K in q){let Z=q[K];for(let le in Z)h(Z[le].object),delete Z[le];delete q[K]}delete D[C],Object.keys(D).length===0&&delete n[W]}}}function z(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:B,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:A,enableAttribute:p,disableUnusedAttributes:w}}function PA(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function RA(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ii&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==hi&&v!==_i&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:b}}function DA(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pi,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,A=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,E=w*4,y=m.clippingState||null;l.value=y,y=h(g,u,E,f);for(let T=0;T!==E;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let A=d!==null?d.length:0,p=null;if(A!==0){if(p=l.value,g!==!0||p===null){let m=f+A*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,y=f;E!==A;++E,y+=4)a.copy(d[E]).applyMatrix4(w,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,p}}var _o=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:sr});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=_n),new $r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Cd=256,IA=3,BA=20,$d=256,Kd=16,LA=3,FA=new O,NA=new Mt,Mc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new It(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=FA}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(NA));let p=new $r(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=A,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cd,tu(e))}_fromTexture(e,t){e.mapping===or||e.mapping===ta?this._setSize(e.image.length===0?Cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pd(e,!1,!1),n=Math.log2(e)-IA;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===or||e.mapping===ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=UA(),this._integrationMaterial=OA());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-LA)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/($d*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Pd(i,e,t){return new _o(i,{minFilter:Qn,generateMipmaps:e,type:Di,colorSpace:Fa,depthBuffer:t})}function yo(i,e,t){return new xt({name:i,uniforms:e,vertexShader:Qt.cube_vert,fragmentShader:t,side:Xn,blending:sr,depthTest:!1,depthWrite:!1})}function UA(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function OA(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function zA(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BA}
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
	`)}function Rd(){return yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dd(){return yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kA(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Fl||f===Nl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let A=new _o(g.height);return A.fromEquirectangularTexture(i,u),e.set(u,A),u.addEventListener("dispose",c),o(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Fl||f===Nl,A=f===or||f===ta;if(g||A){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Mc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let w=u.image;return g&&w&&w.height>0||A&&w&&l(w)?(n===null&&(n=new Mc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Fl?u.mapping=or:f===Nl&&(u.mapping=ta),u}function l(u){let f=0,g=6;for(let A=0;A<g;A++)u[A]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function GA(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pa("WebGLRenderer: "+n+" extension not supported."),s}}}function VA(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let A=r.get(g);A&&(e.remove(A),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function h(g){let A=g.attributes;for(let p in A)e.update(A[p],i.ARRAY_BUFFER)}function d(g){let A=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let w=A!==null?A.array.length:p.array.length/3-1,E=p.count>=65535?Va:Ga,y=new E(Math.ceil(w/3)*6,1),T=y.array;if(A!==null){let v=A.array;m=A.version;for(let M=0,z=0;M<w;M+=3){let B=v[M+0],L=v[M+1],W=v[M+2];T[z++]=B,T[z++]=L,T[z++]=L,T[z++]=W,T[z++]=W,T[z++]=B}}else{m=p.version;for(let v=0,M=0;v<w;v+=3){let z=v+0,B=v+1,L=v+2;T[M++]=z,T[M++]=B,T[M++]=B,T[M++]=L,T[M++]=L,T[M++]=z}}y.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,y)}function u(g){let A=r.get(g);if(A){let p=g.index;p!==null&&A.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let A=s[g].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function HA(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let A=0;for(let p=0;p<f;p++)A+=u[p];t.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function WA(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function XA(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let z=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),A===!0&&(E=3);let y=o.attributes.position.count*E,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*T*4*d),v=new Oa(b,y,T,d);v.type=_i,v.needsUpdate=!0;let M=E*4;for(let B=0;B<d;B++){let L=p[B],W=m[B],D=w[B],C=y*T*4*B;for(let q=0;q<L.count;q++){let K=q*M;f===!0&&(s.fromBufferAttribute(L,q),b[C+K+0]=s.x,b[C+K+1]=s.y,b[C+K+2]=s.z,b[C+K+3]=0),g===!0&&(s.fromBufferAttribute(W,q),b[C+K+4]=s.x,b[C+K+5]=s.y,b[C+K+6]=s.z,b[C+K+7]=0),A===!0&&(s.fromBufferAttribute(D,q),b[C+K+8]=s.x,b[C+K+9]=s.y,b[C+K+10]=s.z,b[C+K+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Ge(y,T)},n.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let A=0;A<c.length;A++)f+=c[A];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function QA(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var qA={[Fh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};function YA(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $t;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));let d=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new It(h,d),f=new us(-1,1,1,-1,0,1),g=null,A=null,p=!1,m,w=null,E=[],y=!1;this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let v=0;v<E.length;v++){let M=E[v];M.setSize&&M.setSize(T,b)}},this.setEffects=function(T){E=T,y=E.length>0&&E[0].isRenderPass===!0;let b=a.width,v=a.height;E.length>0&&o===null&&(o=new yn(b,v,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new yn(b,v,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(z=>z.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ri(b,v),r===!0&&(c.format=ds,c.type=lr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let z=0;z<E.length;z++){let B=E[z];B.setSize&&B.setSize(b,v),M&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,b){if(p||T.toneMapping===Xi&&E.length===0)return!1;if(w=b,b!==null){let v=b.width,M=b.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(T,b){T.toneMapping=m,p=!0;let v=a,M=o;for(let z=0;z<E.length;z++){let B=E[z];B.enabled!==!1&&(B.render(T,M,v,b),B.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(g!==T.outputColorSpace||A!==T.toneMapping){g=T.outputColorSpace,A=T.toneMapping,d.defines={},Kt.getTransfer(g)===rn&&(d.defines.SRGB_TRANSFER="");let z=qA[A];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(w),T.render(u,f),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var jd=new On,ep=new Ri(1,1),tp=new Xa(1),np=new Oa,ip=new pl,sp=new Wa,Id=[],Bd=[],Ld=new Float32Array(16),Fd=new Float32Array(9),Nd=new Float32Array(4);function ra(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sc(i,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ZA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function JA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function $A(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function KA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function jA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(bn(t,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),En(t,n)}}function ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(bn(t,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),En(t,n)}}function tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(bn(t,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),En(t,n)}}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function bc(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bc(ep):r=jd,t.setTexture2D(e||r,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ip,s)}function fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bc(tp):r=sp,t.setTextureCube(e||r,s)}function dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||np,s)}function px(i){switch(i){case 5126:return ZA;case 35664:return JA;case 35665:return $A;case 35666:return KA;case 35674:return jA;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}function mx(i,e){i.uniform1fv(this.addr,e)}function gx(i,e){let t=ra(e,this.size,2);i.uniform2fv(this.addr,t)}function vx(i,e){let t=ra(e,this.size,3);i.uniform3fv(this.addr,t)}function Ax(i,e){let t=ra(e,this.size,4);i.uniform4fv(this.addr,t)}function xx(i,e){let t=ra(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _x(i,e){let t=ra(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yx(i,e){let t=ra(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mx(i,e){i.uniform1iv(this.addr,e)}function wx(i,e){i.uniform2iv(this.addr,e)}function Sx(i,e){i.uniform3iv(this.addr,e)}function bx(i,e){i.uniform4iv(this.addr,e)}function Ex(i,e){i.uniform1uiv(this.addr,e)}function Tx(i,e){i.uniform2uiv(this.addr,e)}function Cx(i,e){i.uniform3uiv(this.addr,e)}function Px(i,e){i.uniform4uiv(this.addr,e)}function Rx(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bc(ep):a=jd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Dx(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ip,r[a])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bc(tp):a=sp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Bx(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||np,r[a])}function Lx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return vx;case 35666:return Ax;case 35674:return xx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return wx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return Ex;case 36294:return Tx;case 36295:return Cx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Bx}}var hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=px(t.type)}},uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Ud(i,e){i.seq.push(e),i.map[e.id]=e}function Fx(i,e,t){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(t,c===void 0?new hu(o,i,e):new uu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new fu(o),Ud(t,d)),t=d}}}var sa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Fx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nx=37297,Ux=0;function Ox(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zd=new Nt;function zx(i){Kt._getMatrix(zd,Kt.workingColorSpace,i);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Na:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ox(i.getShaderSource(e),o)}else return r}function kx(i,e){let t=zx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gx={[Fh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Oh]:"ACESFilmic",[kh]:"AgX",[Gh]:"Neutral",[zh]:"Custom"};function Vx(i,e){let t=Gx[e];return t===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new O;function Hx(){Kt.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Xx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xo(i){return i!==""}function Gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(qx,Yx)}function Yx(i,e){let t=Qt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return du(t)}var Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(Zx,Jx)}function Jx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var $x={[oo]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Kx(i){return $x[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[ta]:"ENVMAP_MODE_REFRACTION"};function e1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function n1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t1[i.combine]||"ENVMAP_BLENDING_NONE"}function i1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Kx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e1(t),d=n1(t),u=Wx(t),f=Xx(r),g=s.createProgram(),A,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xo).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(A=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Qt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,kx("linearToOutputTexel",t.outputColorSpace),Hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),a=du(a),a=Gd(a,t),a=Vd(a,t),o=du(o),o=Gd(o,t),o=Vd(o,t),a=Hd(a),o=Hd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=m+A+a,E=m+p+o,y=Od(s,s.VERTEX_SHADER,w),T=Od(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(B){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",W=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(T)||"",C=L.trim(),q=W.trim(),K=D.trim(),Z=!0,le=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let te=kd(s,y,"vertex"),ae=kd(s,T,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+C+`
`+te+`
`+ae)}else C!==""?Pt("WebGLProgram: Program Info Log:",C):(q===""||K==="")&&(le=!1);le&&(B.diagnostics={runnable:Z,programLog:C,vertexShader:{log:q,prefix:A},fragmentShader:{log:K,prefix:p}})}s.deleteShader(y),s.deleteShader(T),v=new sa(s,g),M=Qx(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,Nx)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var s1=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mu(e),t.set(e,n)),n}},mu=class{constructor(e){this.id=s1++,this.code=e,this.usedTimes=0}};function r1(i){return i===Ls||i===mo||i===go}function a1(i,e,t,n,s,r){let a=new za,o=new pu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,z,B,L,W){let D=B.fog,C=L.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?B.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Z=e.get(v.envMap||q,K),le=u[v.type],te=n.precision;v.precision!==null&&(te=n.getMaxPrecision(v.precision),te!==v.precision&&Pt("WebGLProgram.getParameters:",v.precision,"not supported, using",te,"instead."));let ae=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,me=ae!==void 0?ae.length:0,Me=0;C.morphAttributes.position!==void 0&&(Me=1),C.morphAttributes.normal!==void 0&&(Me=2),C.morphAttributes.color!==void 0&&(Me=3);let ze,J,Ne,De;if(le){let N=qi[le];ze=N.vertexShader,J=N.fragmentShader}else{ze=v.vertexShader,J=v.fragmentShader;let N=o.getVertexShaderStage(v),ge=o.getFragmentShaderStage(v);o.update(v,N,ge),Ne=N.id,De=ge.id}let Ke=i.getRenderTarget(),Be=i.state.buffers.depth.getReversed(),qe=L.isInstancedMesh===!0,Ue=L.isBatchedMesh===!0,at=!!v.map,_t=!!v.matcap,de=!!Z,Y=de&&Z.isPMREMTexture===!0,$=!!v.aoMap,re=!!v.lightMap,Ee=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,nt=!!v.displacementMap,Ye=!!v.emissiveMap,dt=!!v.metalnessMap,Oe=!!v.roughnessMap,ct=v.anisotropy>0,F=v.clearcoat>0,Ct=v.diffuseRoughness>0,tt=v.dispersion>0,mt=v.retroreflectivity>0,Ie=v.iridescence>0,Tt=v.sheen>0,ot=v.transmission>0,st=ct&&!!v.anisotropyMap,P=F&&!!v.clearcoatMap,S=F&&!!v.clearcoatNormalMap,j=F&&!!v.clearcoatRoughnessMap,Ae=Ct&&!!v.diffuseRoughnessMap,pe=Ie&&!!v.iridescenceMap,Ve=Ie&&!!v.iridescenceThicknessMap,ke=Tt&&!!v.sheenColorMap,ue=Tt&&!!v.sheenRoughnessMap,he=!!v.specularMap,Ce=!!v.specularColorMap,U=!!v.specularIntensityMap,ce=ot&&!!v.transmissionMap,fe=ot&&!!v.thicknessMap,Re=!!v.gradientMap,ye=!!v.alphaMap,He=v.alphaTest>0,ut=!!v.alphaHash,vt=!!v.extensions,Le=Xi;v.toneMapped&&(Ke===null||Ke.isXRRenderTarget===!0)&&(Le=i.toneMapping);let R=Y?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,ee={shaderID:le,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:J,defines:v.defines,customVertexShaderID:Ne,customFragmentShaderID:De,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:te,batching:Ue,batchingColor:Ue&&L._colorsTexture!==null,instancing:qe,instancingColor:qe&&L.instanceColor!==null,instancingMorph:qe&&L.morphTexture!==null,outputColorSpace:Ke===null?i.outputColorSpace:Ke.isXRRenderTarget===!0?Ke.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:at,matcap:_t,envMap:de,envMapMode:de&&Z.mapping,envMapPMREM:Y,envMapMaxLod:Y?R.length-1:null,envMapSize:Y?R[0].width:null,aoMap:$,lightMap:re,bumpMap:Ee,normalMap:_e,displacementMap:nt,emissiveMap:Ye,normalMapObjectSpace:_e&&v.normalMapType===ad,normalMapTangentSpace:_e&&v.normalMapType===Zh,packedNormalMap:_e&&v.normalMapType===Zh&&r1(v.normalMap.format),metalnessMap:dt,roughnessMap:Oe,anisotropy:ct,anisotropyMap:st,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:j,diffuseRoughness:Ct,diffuseRoughnessMap:Ae,dispersion:tt,retroreflection:mt,iridescence:Ie,iridescenceMap:pe,iridescenceThicknessMap:Ve,sheen:Tt,sheenColorMap:ke,sheenRoughnessMap:ue,specularMap:he,specularColorMap:Ce,specularIntensityMap:U,transmission:ot,transmissionMap:ce,thicknessMap:fe,gradientMap:Re,opaque:v.transparent===!1&&v.blending===jr&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:He,alphaHash:ut,combine:v.combine,mapUv:at&&f(v.map.channel),aoMapUv:$&&f(v.aoMap.channel),lightMapUv:re&&f(v.lightMap.channel),bumpMapUv:Ee&&f(v.bumpMap.channel),normalMapUv:_e&&f(v.normalMap.channel),displacementMapUv:nt&&f(v.displacementMap.channel),emissiveMapUv:Ye&&f(v.emissiveMap.channel),metalnessMapUv:dt&&f(v.metalnessMap.channel),roughnessMapUv:Oe&&f(v.roughnessMap.channel),anisotropyMapUv:st&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&f(v.sheenRoughnessMap.channel),specularMapUv:he&&f(v.specularMap.channel),specularColorMapUv:Ce&&f(v.specularColorMap.channel),specularIntensityMapUv:U&&f(v.specularIntensityMap.channel),transmissionMapUv:ce&&f(v.transmissionMap.channel),thicknessMapUv:fe&&f(v.thicknessMap.channel),alphaMapUv:ye&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_e||ct),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(at||ye),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:W.filter(N=>N.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:at&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===rn,decodeVideoTextureEmissive:Ye&&v.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(v.emissiveMap.colorSpace)===rn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===an,flipSided:v.side===Xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:vt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&v.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function A(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)M.push(z),M.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(p(M,v),m(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let M=u[v.type],z;if(M){let B=qi[M];z=bd.clone(B.uniforms)}else z=v.uniforms;return z}function E(v,M){let z=h.get(M);return z!==void 0?++z.usedTimes:(z=new i1(i,M,v,s),c.push(z),h.set(M,z)),z}function y(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:w,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:b}}function o1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function l1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,A,p,m){let w=i[e];return w===void 0?(w={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:p,group:m},i[e]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=g,w.materialVariant=a(u),w.groupOrder=A,w.renderOrder=u.renderOrder,w.z=p,w.group=m),e++,w}function l(u,f,g,A,p,m,w){w.reversedDepth===!0&&(p=-p);let E=o(u,f,g,A,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,A,p,m){let w=o(u,f,g,A,p,m);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,f){t.length>1&&t.sort(u||l1),n.length>1&&n.sort(f||Xd),s.length>1&&s.sort(f||Xd)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function c1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qd,i.set(n,[a])):s>=r.length?(a=new Qd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function h1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Mt};break;case"SpotLight":t={position:new O,direction:new O,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function u1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var f1=0;function d1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p1(i){let e=new h1,t=u1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new zt,a=new zt;function o(c){let h=0,d=0,u=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,g=0,A=0,p=0,m=0,w=0,E=0,y=0,T=0,b=0,v=0,M=0,z=0,B=0;c.sort(d1);for(let W=0,D=c.length;W<D;W++){let C=c[W],q=C.color,K=C.intensity,Z=C.distance,le=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ls?le=C.shadow.map.texture:le=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=q.r*K,d+=q.g*K,u+=q.b*K;else if(C.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(C.sh.coefficients[te],K);B++}else if(C.isSunLight){let te=e.get(C);if(te.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ae=C.shadow,me=t.get(C);me.shadowIntensity=ae.intensity,me.shadowBias=ae.bias,me.shadowNormalBias=ae.normalBias,me.shadowRadius=ae.radius,me.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[g]=me,n.sunShadowMap[g]=le;let Me=ae.getViewportCount();for(let ze=0;ze<Me;ze++)n.sunShadowMatrix[A+ze]=ae.getMatrix(ze),n.sunShadowCascade[A+ze]=ae._cascadeData[ze];A+=Me,g++}n.sun[f]=te,f++}else if(C.isDirectionalLight){let te=e.get(C);if(te.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ae=C.shadow,me=t.get(C);me.shadowIntensity=ae.intensity,me.shadowBias=ae.bias,me.shadowNormalBias=ae.normalBias,me.shadowRadius=ae.radius,me.shadowMapSize=ae.mapSize,n.directionalShadow[p]=me,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=te,p++}else if(C.isSpotLight){let te=e.get(C);te.position.setFromMatrixPosition(C.matrixWorld),te.color.copy(q).multiplyScalar(K),te.distance=Z,te.coneCos=Math.cos(C.angle),te.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),te.decay=C.decay,n.spot[w]=te;let ae=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,ae.updateMatrices(C),C.castShadow&&z++),n.spotLightMatrix[w]=ae.matrix,C.castShadow){let me=t.get(C);me.shadowIntensity=ae.intensity,me.shadowBias=ae.bias,me.shadowNormalBias=ae.normalBias,me.shadowRadius=ae.radius,me.shadowMapSize=ae.mapSize,n.spotShadow[w]=me,n.spotShadowMap[w]=le,v++}w++}else if(C.isRectAreaLight){let te=e.get(C);te.color.copy(q).multiplyScalar(K),te.halfWidth.set(C.width*.5,0,0),te.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=te,E++}else if(C.isPointLight){let te=e.get(C);if(te.color.copy(C.color).multiplyScalar(C.intensity),te.distance=C.distance,te.decay=C.decay,C.castShadow){let ae=C.shadow,me=t.get(C);me.shadowIntensity=ae.intensity,me.shadowBias=ae.bias,me.shadowNormalBias=ae.normalBias,me.shadowRadius=ae.radius,me.shadowMapSize=ae.mapSize,me.shadowCameraNear=ae.camera.near,me.shadowCameraFar=ae.camera.far,n.pointShadow[m]=me,n.pointShadowMap[m]=le,n.pointShadowMatrix[m]=C.shadow.matrix,b++}n.point[m]=te,m++}else if(C.isHemisphereLight){let te=e.get(C);te.skyColor.copy(C.color).multiplyScalar(K),te.groundColor.copy(C.groundColor).multiplyScalar(K),n.hemi[y]=te,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==w||L.rectAreaLength!==E||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==T||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==B)&&(n.sun.length=f,n.directional.length=p,n.spot.length=w,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-z,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=B,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=w,L.rectAreaLength=E,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=T,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=B,n.version=f1++)}function l(c,h){let d=0,u=0,f=0,g=0,A=0,p=0,m=h.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let y=c[w];if(y.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=n.rectArea[A];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),A++}else if(y.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function qd(i){let e=new p1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qd(i),e.set(s,[o])):r>=a.length?(o=new qd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,A1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],x1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Yd=new zt,Ao=new O,cu=new O;function _1(i,e,t){let n=new $s,s=new Ge,r=new Ge,a=new St,o=new yl,l=new Ml,c={},h=t.maxTextureSize,d={[Bs]:Xn,[Xn]:Bs,[an]:an},u=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:g1,fragmentShader:v1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new It(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;this.render=function(b,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===kf&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let z=i.getRenderTarget(),B=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(sr),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let D=m!==this.type;D&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(q=>q.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,q=b.length;C<q;C++){let K=b[C],Z=K.shadow;if(Z===void 0){Pt("WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let le=Z.getFrameExtents();s.multiply(le),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,Z.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=te,Z.map===null||D===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Kr){if(K.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new yn(s.x,s.y,{format:Ls,type:Di,minFilter:_n,magFilter:_n,generateMipmaps:!1}),Z.map.texture.name=K.name+".shadowMap",Z.map.depthTexture=new Ri(s.x,s.y,_i),Z.map.depthTexture.name=K.name+".shadowMapDepth",Z.map.depthTexture.format=os,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Dn,Z.map.depthTexture.magFilter=Dn}else K.isPointLight?(Z.map=new _o(s.x),Z.map.depthTexture=new Xa(s.x,ui)):(Z.map=new yn(s.x,s.y),Z.map.depthTexture=new Ri(s.x,s.y,ui)),Z.map.depthTexture.name=K.name+".shadowMap",Z.map.depthTexture.format=os,this.type===oo?(Z.map.depthTexture.compareFunction=te?Jh:vo,Z.map.depthTexture.minFilter=_n,Z.map.depthTexture.magFilter=_n):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Dn,Z.map.depthTexture.magFilter=Dn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ae=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();K.isPointLight!==!0&&Z.updateMatrices(K,M);let me=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:M.layers;for(let Me=0;Me<ae;Me++){let ze=Z.getCamera(Me);if(K.isPointLight){let J=Z.camera,Ne=Z.matrix,De=K.distance||J.far;De!==J.far&&(J.far=De,J.updateProjectionMatrix()),Ao.setFromMatrixPosition(K.matrixWorld),J.position.copy(Ao),cu.copy(J.position),cu.add(A1[Me]),J.up.copy(x1[Me]),J.lookAt(cu),J.updateMatrixWorld(),Ne.makeTranslation(-Ao.x,-Ao.y,-Ao.z),Yd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Yd,J.coordinateSystem,J.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(Z.map),i.clear());let J=Z.getViewport(Me);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),W.viewport(a)}n=Z.getFrustum(Me),y(v,M,ze,K,me,this.type)}Z.isPointLightShadow!==!0&&this.type===Kr&&w(Z,M),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(z,B,L)};function w(b,v){let M=e.update(A);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new yn(s.x,s.y,{format:Ls,type:Di}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,M,u,A,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,M,f,A,null)}function E(b,v,M,z){let B=null,L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)B=L;else if(B=M.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let W=B.uuid,D=v.uuid,C=c[W];C===void 0&&(C={},c[W]=C);let q=C[D];q===void 0&&(q=B.clone(),C[D]=q,v.addEventListener("dispose",T)),B=q}if(B.visible=v.visible,B.wireframe=v.wireframe,z===Kr?B.side=v.shadowSide!==null?v.shadowSide:v.side:B.side=v.shadowSide!==null?v.shadowSide:d[v.side],B.alphaMap=v.alphaMap,B.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,B.map=v.map,B.clipShadows=v.clipShadows,B.clippingPlanes=v.clippingPlanes,B.clipIntersection=v.clipIntersection,B.displacementMap=v.displacementMap,B.displacementScale=v.displacementScale,B.displacementBias=v.displacementBias,B.wireframeLinewidth=v.wireframeLinewidth,B.linewidth=v.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let W=i.properties.get(B);W.light=M}return B}function y(b,v,M,z,B,L){if(b.visible===!1)return;if(b.layers.test(B)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Kr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let C=e.update(b),q=b.material;if(Array.isArray(q)){let K=C.groups;for(let Z=0,le=K.length;Z<le;Z++){let te=K[Z],ae=q[te.materialIndex];if(ae&&ae.visible){let me=E(b,ae,z,L);b.onBeforeShadow(i,b,v,M,C,me,te),i.renderBufferDirect(M,null,C,me,b,te),b.onAfterShadow(i,b,v,M,C,me,te)}}}else if(q.visible){let K=E(b,q,z,L);b.onBeforeShadow(i,b,v,M,C,K,null),i.renderBufferDirect(M,null,C,K,b,null),b.onAfterShadow(i,b,v,M,C,K,null)}}let D=b.children;for(let C=0,q=D.length;C<q;C++)y(D[C],v,M,z,B,L)}function T(b){b.target.removeEventListener("dispose",T);for(let M in c){let z=c[M],B=b.target.uuid;B in z&&(z[B].dispose(),delete z[B])}}}function y1(i,e){function t(){let U=!1,ce=new St,fe=null,Re=new St(0,0,0,0);return{setMask:function(ye){fe!==ye&&!U&&(i.colorMask(ye,ye,ye,ye),fe=ye)},setLocked:function(ye){U=ye},setClear:function(ye,He,ut,vt,Le){Le===!0&&(ye*=vt,He*=vt,ut*=vt),ce.set(ye,He,ut,vt),Re.equals(ce)===!1&&(i.clearColor(ye,He,ut,vt),Re.copy(ce))},reset:function(){U=!1,fe=null,Re.set(-1,0,0,0)}}}function n(){let U=!1,ce=!1,fe=null,Re=null,ye=null;return{setReversed:function(He){if(ce!==He){let ut=e.get("EXT_clip_control");He?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),ce=He;let vt=ye;ye=null,this.setClear(vt)}},getReversed:function(){return ce},setTest:function(He){He?Be(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(He){fe!==He&&!U&&(i.depthMask(He),fe=He)},setFunc:function(He){if(ce&&(He=vd[He]),Re!==He){switch(He){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=He}},setLocked:function(He){U=He},setClear:function(He){ye!==He&&(ye=He,ce&&(He=1-He),i.clearDepth(He))},reset:function(){U=!1,fe=null,Re=null,ye=null,ce=!1}}}function s(){let U=!1,ce=null,fe=null,Re=null,ye=null,He=null,ut=null,vt=null,Le=null;return{setTest:function(R){U||(R?Be(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(R){ce!==R&&!U&&(i.stencilMask(R),ce=R)},setFunc:function(R,ee,N){(fe!==R||Re!==ee||ye!==N)&&(i.stencilFunc(R,ee,N),fe=R,Re=ee,ye=N)},setOp:function(R,ee,N){(He!==R||ut!==ee||vt!==N)&&(i.stencilOp(R,ee,N),He=R,ut=ee,vt=N)},setLocked:function(R){U=R},setClear:function(R){Le!==R&&(i.clearStencil(R),Le=R)},reset:function(){U=!1,ce=null,fe=null,Re=null,ye=null,He=null,ut=null,vt=null,Le=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],A=null,p=!1,m=null,w=null,E=null,y=null,T=null,b=null,v=null,M=new Mt(0,0,0),z=0,B=!1,L=null,W=null,D=null,C=null,q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,le=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(te)[1]),Z=le>=1):te.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),Z=le>=2);let ae=null,me={},Me=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),J=new St().fromArray(Me),Ne=new St().fromArray(ze);function De(U,ce,fe,Re){let ye=new Uint8Array(4),He=i.createTexture();i.bindTexture(U,He),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<fe;ut++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ce+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return He}let Ke={};Ke[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Ke[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ke[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Be(i.DEPTH_TEST),a.setFunc(Gr),Ee(!1),_e(Rh),Be(i.CULL_FACE),$(sr);function Be(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function qe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ue(U,ce){return u[U]!==ce?(i.bindFramebuffer(U,ce),u[U]=ce,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ce),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function at(U,ce){let fe=g,Re=!1;if(U){fe=f.get(ce),fe===void 0&&(fe=[],f.set(ce,fe));let ye=U.textures;if(fe.length!==ye.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let He=0,ut=ye.length;He<ut;He++)fe[He]=i.COLOR_ATTACHMENT0+He;fe.length=ye.length,Re=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(fe)}function _t(U){return A!==U?(i.useProgram(U),A=U,!0):!1}let de={[ar]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};de[Ll]=i.MIN,de[Hf]=i.MAX;let Y={[Wf]:i.ZERO,[fs]:i.ONE,[Xf]:i.SRC_COLOR,[Bh]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Zf]:i.DST_COLOR,[qf]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[Yf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function $(U,ce,fe,Re,ye,He,ut,vt,Le,R){if(U===sr){p===!0&&(qe(i.BLEND),p=!1);return}if(p===!1&&(Be(i.BLEND),p=!0),U!==rr){if(U!==m||R!==B){if((w!==ar||T!==ar)&&(i.blendEquation(i.FUNC_ADD),w=ar,T=ar),R)switch(U){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",U);break}else switch(U){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",U);break}E=null,y=null,b=null,v=null,M.set(0,0,0),z=0,m=U,B=R}return}ye=ye||ce,He=He||fe,ut=ut||Re,(ce!==w||ye!==T)&&(i.blendEquationSeparate(de[ce],de[ye]),w=ce,T=ye),(fe!==E||Re!==y||He!==b||ut!==v)&&(i.blendFuncSeparate(Y[fe],Y[Re],Y[He],Y[ut]),E=fe,y=Re,b=He,v=ut),(vt.equals(M)===!1||Le!==z)&&(i.blendColor(vt.r,vt.g,vt.b,Le),M.copy(vt),z=Le),m=U,B=!1}function re(U,ce){U.side===an?qe(i.CULL_FACE):Be(i.CULL_FACE);let fe=U.side===Xn;ce&&(fe=!fe),Ee(fe),U.blending===jr&&U.transparent===!1?$(sr):$(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Re=U.stencilWrite;o.setTest(Re),Re&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Be(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function _e(U){U!==Of?(Be(i.CULL_FACE),U!==W&&(U===Rh?i.cullFace(i.BACK):U===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),W=U}function nt(U){U!==D&&(Z&&i.lineWidth(U),D=U)}function Ye(U,ce,fe){U?(Be(i.POLYGON_OFFSET_FILL),(C!==ce||q!==fe)&&(C=ce,q=fe,a.getReversed()&&(ce=-ce,fe=-fe),i.polygonOffset(ce,fe))):qe(i.POLYGON_OFFSET_FILL)}function dt(U){U?Be(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function Oe(U){U===void 0&&(U=i.TEXTURE0+K-1),ae!==U&&(i.activeTexture(U),ae=U)}function ct(U,ce,fe){fe===void 0&&(ae===null?fe=i.TEXTURE0+K-1:fe=ae);let Re=me[fe];Re===void 0&&(Re={type:void 0,texture:void 0},me[fe]=Re),(Re.type!==U||Re.texture!==ce)&&(ae!==fe&&(i.activeTexture(fe),ae=fe),i.bindTexture(U,ce||Ke[U]),Re.type=U,Re.texture=ce)}function F(){let U=me[ae];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function mt(){try{i.texSubImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function st(){try{i.texStorage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function j(){try{i.texImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Ae(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function pe(U,ce){d[U]!==ce&&(i.pixelStorei(U,ce),d[U]=ce)}function Ve(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function ke(U){Ne.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ne.copy(U))}function ue(U,ce){let fe=c.get(ce);fe===void 0&&(fe=new WeakMap,c.set(ce,fe));let Re=fe.get(U);Re===void 0&&(Re=i.getUniformBlockIndex(ce,U.name),i.uniformBlockBinding(ce,Re,Re),fe.set(U,Re))}function he(U,ce,fe){let ye=c.get(ce).get(U);l[ye]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,fe),l[ye]=fe)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ae=null,me={},u={},l={},f=new WeakMap,g=[],A=null,p=!1,m=null,w=null,E=null,y=null,T=null,b=null,v=null,M=new Mt(0,0,0),z=0,B=!1,L=null,W=null,D=null,C=null,q=null,J.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Be,disable:qe,bindFramebuffer:Ue,drawBuffers:at,useProgram:_t,setBlending:$,setMaterial:re,setFlipSided:Ee,setCullFace:_e,setLineWidth:nt,setPolygonOffset:Ye,setScissorTest:dt,activeTexture:Oe,bindTexture:ct,unbindTexture:F,compressedTexImage2D:Ct,compressedTexImage3D:tt,texImage2D:S,texImage3D:j,pixelStorei:pe,getParameter:Ae,updateUBOMapping:ue,uniformBlockBinding:he,texStorage2D:st,texStorage3D:P,texSubImage2D:mt,texSubImage3D:Ie,compressedTexSubImage2D:Tt,compressedTexSubImage3D:ot,scissor:Ve,viewport:ke,reset:Ce}}function M1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,A=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return p?new OffscreenCanvas(P,S):Vr("canvas")}function w(P,S,j){let Ae=1,pe=st(P);if((pe.width>j||pe.height>j)&&(Ae=j/Math.max(pe.width,pe.height)),Ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ve=Math.floor(Ae*pe.width),ke=Math.floor(Ae*pe.height);u===void 0&&(u=m(Ve,ke));let ue=S?m(Ve,ke):u;return ue.width=Ve,ue.height=ke,ue.getContext("2d").drawImage(P,0,0,Ve,ke),Pt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ve+"x"+ke+")."),ue}else return"data"in P&&Pt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),P;return P}function E(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,S,j,Ae,pe,Ve=!1){if(P!==null){if(i[P]!==void 0)return i[P];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ke;Ae&&(ke=e.get("EXT_texture_norm16"),ke||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=S;if(S===i.RED&&(j===i.FLOAT&&(ue=i.R32F),j===i.HALF_FLOAT&&(ue=i.R16F),j===i.UNSIGNED_BYTE&&(ue=i.R8),j===i.UNSIGNED_SHORT&&ke&&(ue=ke.R16_EXT),j===i.SHORT&&ke&&(ue=ke.R16_SNORM_EXT)),S===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.R8UI),j===i.UNSIGNED_SHORT&&(ue=i.R16UI),j===i.UNSIGNED_INT&&(ue=i.R32UI),j===i.BYTE&&(ue=i.R8I),j===i.SHORT&&(ue=i.R16I),j===i.INT&&(ue=i.R32I)),S===i.RG&&(j===i.FLOAT&&(ue=i.RG32F),j===i.HALF_FLOAT&&(ue=i.RG16F),j===i.UNSIGNED_BYTE&&(ue=i.RG8),j===i.UNSIGNED_SHORT&&ke&&(ue=ke.RG16_EXT),j===i.SHORT&&ke&&(ue=ke.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RG8UI),j===i.UNSIGNED_SHORT&&(ue=i.RG16UI),j===i.UNSIGNED_INT&&(ue=i.RG32UI),j===i.BYTE&&(ue=i.RG8I),j===i.SHORT&&(ue=i.RG16I),j===i.INT&&(ue=i.RG32I)),S===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),j===i.UNSIGNED_INT&&(ue=i.RGB32UI),j===i.BYTE&&(ue=i.RGB8I),j===i.SHORT&&(ue=i.RGB16I),j===i.INT&&(ue=i.RGB32I)),S===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),j===i.UNSIGNED_INT&&(ue=i.RGBA32UI),j===i.BYTE&&(ue=i.RGBA8I),j===i.SHORT&&(ue=i.RGBA16I),j===i.INT&&(ue=i.RGBA32I)),S===i.RGB&&(j===i.UNSIGNED_SHORT&&ke&&(ue=ke.RGB16_EXT),j===i.SHORT&&ke&&(ue=ke.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),S===i.RGBA){let he=Ve?Na:Kt.getTransfer(pe);j===i.FLOAT&&(ue=i.RGBA32F),j===i.HALF_FLOAT&&(ue=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ue=he===rn?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&ke&&(ue=ke.RGBA16_EXT),j===i.SHORT&&ke&&(ue=ke.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(P,S){let j;return P?S===null||S===ui||S===lr?j=i.DEPTH24_STENCIL8:S===_i?j=i.DEPTH32F_STENCIL8:S===na&&(j=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ui||S===lr?j=i.DEPTH_COMPONENT24:S===_i?j=i.DEPTH_COMPONENT32F:S===na&&(j=i.DEPTH_COMPONENT16),j}function M(P,S){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==Dn&&P.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function z(P){let S=new WeakRef(P);n.get(P).__ref=S,g.add(S),A.register(P,S,S)}function B(P){let S=n.get(P).__ref;S!==void 0&&(g.delete(S),A.unregister(S))}function L(P){D(P.target)}function W(P){C(P.target)}function D(P){P.removeEventListener("dispose",L),B(P),K(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function C(P){P.removeEventListener("dispose",W),B(P),le(P)}function q(){for(let P of g){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):D(S))}g.clear(),d.clear()}function K(P){let S=n.get(P);if(S.__webglInit===void 0)return;let j=P.source,Ae=f.get(j);if(Ae){let pe=Ae[S.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&Z(P),Object.keys(Ae).length===0&&f.delete(j)}n.remove(P)}function Z(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let j=P.source,Ae=f.get(j);delete Ae[S.__cacheKey],a.memory.textures--}function le(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&D(j),P.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(S.__webglFramebuffer[pe]))for(let Ve=0;Ve<S.__webglFramebuffer[pe].length;Ve++)i.deleteFramebuffer(S.__webglFramebuffer[pe][Ve]);else i.deleteFramebuffer(S.__webglFramebuffer[pe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[pe])}else{if(Array.isArray(S.__webglFramebuffer))for(let pe=0;pe<S.__webglFramebuffer.length;pe++)i.deleteFramebuffer(S.__webglFramebuffer[pe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let pe=0;pe<S.__webglColorRenderbuffer.length;pe++)S.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[pe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Ae=P.textures;for(let pe=0,Ve=Ae.length;pe<Ve;pe++){let ke=n.get(Ae[pe]);ke.__webglTexture&&(i.deleteTexture(ke.__webglTexture),a.memory.textures--),n.remove(Ae[pe])}n.remove(P)}let te=0;function ae(){te=0}function me(){return te}function Me(P){te=P}function ze(){let P=te;return P>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,P}function J(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Ne(P,S){let j=n.get(P);if(P.isVideoTexture&&Tt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let Ae=P.image;if(Ae===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(j,P,S);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+S)}function De(P,S){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){re(j,P,S);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+S)}function Ke(P,S){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){re(j,P,S);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+S)}function Be(P,S){let j=n.get(P);if(P.version>0&&j.__version!==P.version){Ee(j,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+S)}let qe={[Ts]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Zs]:i.MIRRORED_REPEAT},Ue={[Dn]:i.NEAREST,[sd]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ul]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},at={[ld]:i.NEVER,[$h]:i.ALWAYS,[cd]:i.LESS,[vo]:i.LEQUAL,[hd]:i.EQUAL,[Jh]:i.GEQUAL,[ud]:i.GREATER,[fd]:i.NOTEQUAL};function _t(P,S){if(S.type===_i&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===_n||S.magFilter===Ul||S.magFilter===co||S.magFilter===Qn||S.minFilter===_n||S.minFilter===Ul||S.minFilter===co||S.minFilter===Qn)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,qe[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,qe[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,qe[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ue[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ue[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Dn||S.minFilter!==co&&S.minFilter!==Qn||S.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function de(P,S){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L),z(S));let Ae=S.source,pe=f.get(Ae);pe===void 0&&(pe={},f.set(Ae,pe));let Ve=J(S);if(Ve!==P.__cacheKey){pe[Ve]===void 0&&(pe[Ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),pe[Ve].usedTimes++;let ke=pe[P.__cacheKey];ke!==void 0&&(pe[P.__cacheKey].usedTimes--,ke.usedTimes===0&&Z(S)),P.__cacheKey=Ve,P.__webglTexture=pe[Ve].texture}return j}function Y(P,S,j){return Math.floor(Math.floor(P/j)/S)}function $(P,S,j,Ae){let Ve=P.updateRanges;if(Ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,j,Ae,S.data);else{Ve.sort((U,ce)=>U.start-ce.start);let ke=0;for(let U=1;U<Ve.length;U++){let ce=Ve[ke],fe=Ve[U],Re=ce.start+ce.count,ye=Y(fe.start,S.width,4),He=Y(ce.start,S.width,4);fe.start<=Re+1&&ye===He&&Y(fe.start+fe.count-1,S.width,4)===ye?ce.count=Math.max(ce.count,fe.start+fe.count-ce.start):(++ke,Ve[ke]=fe)}Ve.length=ke+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,ce=Ve.length;U<ce;U++){let fe=Ve[U],Re=Math.floor(fe.start/4),ye=Math.ceil(fe.count/4),He=Re%S.width,ut=Math.floor(Re/S.width),vt=ye,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,ut),t.texSubImage2D(i.TEXTURE_2D,0,He,ut,vt,Le,j,Ae,S.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function re(P,S,j){let Ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Ae=i.TEXTURE_3D);let pe=de(P,S),Ve=S.source;t.bindTexture(Ae,P.__webglTexture,i.TEXTURE0+j);let ke=n.get(Ve);if(Ve.version!==ke.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Le=Kt.getPrimaries(Kt.workingColorSpace),R=S.colorSpace===ps?null:Kt.getPrimaries(S.colorSpace),ee=S.colorSpace===ps||Le===R?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let he=w(S.image,!1,s.maxTextureSize);he=ot(S,he);let Ce=r.convert(S.format,S.colorSpace),U=r.convert(S.type),ce=b(S.internalFormat,Ce,U,S.normalized,S.colorSpace,S.isVideoTexture);_t(Ae,S);let fe,Re=S.mipmaps,ye=S.isVideoTexture!==!0,He=ke.__version===void 0||pe===!0,ut=Ve.dataReady,vt=M(S,he);if(S.isDepthTexture)ce=v(S.format===ds,S.type),He&&(ye?t.texStorage2D(i.TEXTURE_2D,1,ce,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ce,he.width,he.height,0,Ce,U,null));else if(S.isDataTexture)if(Re.length>0){ye&&He&&t.texStorage2D(i.TEXTURE_2D,vt,ce,Re[0].width,Re[0].height);for(let Le=0,R=Re.length;Le<R;Le++)fe=Re[Le],ye?ut&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,fe.width,fe.height,Ce,U,fe.data):t.texImage2D(i.TEXTURE_2D,Le,ce,fe.width,fe.height,0,Ce,U,fe.data);S.generateMipmaps=!1}else ye?(He&&t.texStorage2D(i.TEXTURE_2D,vt,ce,he.width,he.height),ut&&$(S,he,Ce,U)):t.texImage2D(i.TEXTURE_2D,0,ce,he.width,he.height,0,Ce,U,he.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ce,Re[0].width,Re[0].height,he.depth);for(let Le=0,R=Re.length;Le<R;Le++)if(fe=Re[Le],S.format!==Ii)if(Ce!==null)if(ye){if(ut)if(S.layerUpdates.size>0){let ee=ou(fe.width,fe.height,S.format,S.type);for(let N of S.layerUpdates){let ge=fe.data.subarray(N*ee/fe.data.BYTES_PER_ELEMENT,(N+1)*ee/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,N,fe.width,fe.height,1,Ce,ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,fe.width,fe.height,he.depth,Ce,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ce,fe.width,fe.height,he.depth,0,fe.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?ut&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,fe.width,fe.height,he.depth,Ce,U,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ce,fe.width,fe.height,he.depth,0,Ce,U,fe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&He&&t.texStorage2D(i.TEXTURE_2D,vt,ce,Re[0].width,Re[0].height);for(let Le=0,R=Re.length;Le<R;Le++)fe=Re[Le],S.format!==Ii?Ce!==null?ye?ut&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,fe.width,fe.height,Ce,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ce,fe.width,fe.height,0,fe.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?ut&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,fe.width,fe.height,Ce,U,fe.data):t.texImage2D(i.TEXTURE_2D,Le,ce,fe.width,fe.height,0,Ce,U,fe.data)}else if(S.isDataArrayTexture)if(ye){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ce,he.width,he.height,he.depth),ut)if(S.layerUpdates.size>0){let Le=ou(he.width,he.height,S.format,S.type);for(let R of S.layerUpdates){let ee=he.data.subarray(R*Le/he.data.BYTES_PER_ELEMENT,(R+1)*Le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,R,he.width,he.height,1,Ce,U,ee)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ce,U,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,he.width,he.height,he.depth,0,Ce,U,he.data);else if(S.isData3DTexture)ye?(He&&t.texStorage3D(i.TEXTURE_3D,vt,ce,he.width,he.height,he.depth),ut&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ce,U,he.data)):t.texImage3D(i.TEXTURE_3D,0,ce,he.width,he.height,he.depth,0,Ce,U,he.data);else if(S.isFramebufferTexture){if(He)if(ye)t.texStorage2D(i.TEXTURE_2D,vt,ce,he.width,he.height);else{let Le=he.width,R=he.height;for(let ee=0;ee<vt;ee++)t.texImage2D(i.TEXTURE_2D,ee,ce,Le,R,0,Ce,U,null),Le>>=1,R>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Le=i.canvas;if(Le.hasAttribute("layoutsubtree")||Le.setAttribute("layoutsubtree","true"),he.parentNode!==Le){Le.appendChild(he),d.add(S),Le.onpaint=R=>{let ee=R.changedElements;for(let N of d)ee.includes(N.image)&&(N.needsUpdate=!0)},Le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let ee=i.RGBA,N=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,N,ge,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(ye&&He){let Le=st(Re[0]);t.texStorage2D(i.TEXTURE_2D,vt,ce,Le.width,Le.height)}for(let Le=0,R=Re.length;Le<R;Le++)fe=Re[Le],ye?ut&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ce,U,fe):t.texImage2D(i.TEXTURE_2D,Le,ce,Ce,U,fe);S.generateMipmaps=!1}else if(ye){if(He){let Le=st(he);t.texStorage2D(i.TEXTURE_2D,vt,ce,Le.width,Le.height)}ut&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,U,he)}else t.texImage2D(i.TEXTURE_2D,0,ce,Ce,U,he);E(S)&&S.mipmapsAutoUpdate===!0&&y(Ae),ke.__version=Ve.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ee(P,S,j){if(S.image.length!==6)return;let Ae=de(P,S),pe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);let Ve=n.get(pe);if(pe.version!==Ve.__version||Ae===!0){t.activeTexture(i.TEXTURE0+j);let ke=Kt.getPrimaries(Kt.workingColorSpace),ue=S.colorSpace===ps?null:Kt.getPrimaries(S.colorSpace),he=S.colorSpace===ps||ke===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ce=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,ce=[];for(let N=0;N<6;N++)!Ce&&!U?ce[N]=w(S.image[N],!0,s.maxCubemapSize):ce[N]=U?S.image[N].image:S.image[N],ce[N]=ot(S,ce[N]);let fe=ce[0],Re=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),He=b(S.internalFormat,Re,ye,S.normalized,S.colorSpace),ut=S.isVideoTexture!==!0,vt=Ve.__version===void 0||Ae===!0,Le=pe.dataReady,R=M(S,fe);_t(i.TEXTURE_CUBE_MAP,S);let ee;if(S.isDepthTexture){if(He=v(S.format===ds,S.type),vt)if(ut)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,fe.width,fe.height);else for(let N=0;N<6;N++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,He,fe.width,fe.height,0,Re,ye,null)}else if(Ce){ut&&vt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,R,He,fe.width,fe.height);for(let N=0;N<6;N++){ee=ce[N].mipmaps;for(let ge=0;ge<ee.length;ge++){let oe=ee[ge];S.format!==Ii?Re!==null?ut?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge,0,0,oe.width,oe.height,Re,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge,He,oe.width,oe.height,0,oe.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge,0,0,oe.width,oe.height,Re,ye,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge,He,oe.width,oe.height,0,Re,ye,oe.data)}}}else{if(ee=S.mipmaps,ut&&vt){ee.length>0&&R++;let N=st(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,R,He,N.width,N.height)}for(let N=0;N<6;N++)if(U){ut?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,ce[N].width,ce[N].height,Re,ye,ce[N].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,He,ce[N].width,ce[N].height,0,Re,ye,ce[N].data);for(let ge=0;ge<ee.length;ge++){let je=ee[ge].image[N].image;ut?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge+1,0,0,je.width,je.height,Re,ye,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge+1,He,je.width,je.height,0,Re,ye,je.data)}}else{ut?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,Re,ye,ce[N]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,He,Re,ye,ce[N]);for(let ge=0;ge<ee.length;ge++){let oe=ee[ge];ut?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge+1,0,0,Re,ye,oe.image[N]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge+1,He,Re,ye,oe.image[N])}}}E(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ve.__version=pe.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function _e(P,S,j,Ae,pe,Ve){let ke=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),he=b(j.internalFormat,ke,ue,j.normalized,j.colorSpace),Ce=n.get(S),U=n.get(j);if(U.__renderTarget=S,!Ce.__hasExternalTextures){let ce=Math.max(1,S.width>>Ve),fe=Math.max(1,S.height>>Ve);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ve,he,ce,fe,S.depth,0,ke,ue,null):t.texImage2D(pe,Ve,he,ce,fe,0,ke,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ie(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,pe,U.__webglTexture,0,mt(S)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,pe,U.__webglTexture,Ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(P,S,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let Ae=S.depthTexture,pe=Ae&&Ae.isDepthTexture?Ae.type:null,Ve=v(S.stencilBuffer,pe),ke=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(S),Ve,S.width,S.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(S),Ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,P)}else{let Ae=S.textures;for(let pe=0;pe<Ae.length;pe++){let Ve=Ae[pe],ke=r.convert(Ve.format,Ve.colorSpace),ue=r.convert(Ve.type),he=b(Ve.internalFormat,ke,ue,Ve.normalized,Ve.colorSpace);Ie(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(S),he,S.width,S.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(S),he,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,he,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(P,S,j){let Ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(S.depthTexture);pe.__renderTarget=S;let Ve=Ae?S.depthTexture.image[0]:S.depthTexture.image;(!pe.__webglTexture||Ve.width!==S.width||Ve.height!==S.height)&&(Ve.width=S.width,Ve.height=S.height,S.depthTexture.needsUpdate=!0),Ae?Be(S.depthTexture,0):Ne(S.depthTexture,0);let ke=pe.__webglTexture,ue=mt(S),he=Ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Ce=S.depthTexture.format===ds?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===os)Ie(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,he,ke,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,he,ke,0);else if(S.depthTexture.format===ds)Ie(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,he,ke,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,he,ke,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(P){let S=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let Ae=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Ae){let pe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Ae.removeEventListener("dispose",pe)};Ae.addEventListener("dispose",pe),S.__depthDisposeCallback=pe}S.__boundDepthTexture=Ae}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(j)for(let Ae=0;Ae<6;Ae++)Ye(S.__webglFramebuffer[Ae],P,Ae);else P.texture.mipmaps.length>0?Ye(S.__webglFramebuffer[0],P,0):Ye(S.__webglFramebuffer,P,0);else if(j){S.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Ae]),S.__webglDepthbuffer[Ae]===void 0)S.__webglDepthbuffer[Ae]=i.createRenderbuffer(),nt(S.__webglDepthbuffer[Ae],P,!1);else{let pe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=S.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,Ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ve)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),nt(S.__webglDepthbuffer,P,!1);else{let pe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(P,S,j){let Ae=n.get(P);S!==void 0&&_e(Ae.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&dt(P)}function ct(P){let S=P.texture,j=n.get(P),Ae=n.get(S);P.addEventListener("dispose",W),z(P);let pe=P.textures,Ve=P.isWebGLCubeRenderTarget===!0,ke=pe.length>1;if(ke||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=S.version,a.memory.textures++),Ve){j.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps.length>0){j.__webglFramebuffer[ue]=[];for(let he=0;he<S.mipmaps.length;he++)j.__webglFramebuffer[ue][he]=i.createFramebuffer()}else j.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps.length>0){j.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)j.__webglFramebuffer[ue]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(ke)for(let ue=0,he=pe.length;ue<he;ue++){let Ce=n.get(pe[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ie(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ue=0;ue<pe.length;ue++){let he=pe[ue];j.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ue]);let Ce=r.convert(he.format,he.colorSpace),U=r.convert(he.type),ce=b(he.internalFormat,Ce,U,he.normalized,he.colorSpace,P.isXRRenderTarget===!0),fe=mt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ce,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,j.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ve){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),_t(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps.length>0)for(let he=0;he<S.mipmaps.length;he++)_e(j.__webglFramebuffer[ue][he],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,he);else _e(j.__webglFramebuffer[ue],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);E(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ke){for(let ue=0,he=pe.length;ue<he;ue++){let Ce=pe[ue],U=n.get(Ce),ce=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,U.__webglTexture),_t(ce,Ce),_e(j.__webglFramebuffer,P,Ce,i.COLOR_ATTACHMENT0+ue,ce,0),E(Ce)&&y(ce)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ae.__webglTexture),_t(ue,S),S.mipmaps.length>0)for(let he=0;he<S.mipmaps.length;he++)_e(j.__webglFramebuffer[he],P,S,i.COLOR_ATTACHMENT0,ue,he);else _e(j.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ue,0);E(S)?y(ue):S.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&dt(P)}function F(P){let S=P.textures;for(let j=0,Ae=S.length;j<Ae;j++){let pe=S[j];if(E(pe)&&pe.mipmapsAutoUpdate===!0){let Ve=T(P),ke=n.get(pe).__webglTexture;t.bindTexture(Ve,ke),y(Ve),t.unbindTexture()}}}let Ct=[];function tt(P){if(P.samples>0){if(Ie(P)===!1){let S=P.textures,j=P.width,Ae=P.height,pe=i.COLOR_BUFFER_BIT,Ve=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(P),ue=S.length>1;if(ue)for(let Ce=0;Ce<S.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ce=0;Ce<S.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ce]);let U=n.get(S[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,j,Ae,0,0,j,Ae,pe,i.NEAREST),l===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ct.push(Ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<S.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ce]);let U=n.get(S[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function mt(P){return Math.min(s.maxSamples,P.samples)}function Ie(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Tt(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function ot(P,S){let j=P.colorSpace,Ae=P.format,pe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Fa&&j!==ps&&(Kt.getTransfer(j)===rn?(Ae!==Ii||pe!==hi)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",j)),S}function st(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=ae,this.getTextureUnits=me,this.setTextureUnits=Me,this.setTexture2D=Ne,this.setTexture2DArray=De,this.setTexture3D=Ke,this.setTextureCube=Be,this.rebindTextures=Oe,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ie,this.dispose=q}function w1(i,e){function t(n,s=ps){let r,a=Kt.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===qh)return i.ALPHA;if(n===Yh)return i.RGB;if(n===Ii)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===ia)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(a===rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===Ql||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===mo||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Zl)return a===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return a===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===Ac||n===go||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:S1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,A=typeof XRWebGLBinding<"u",p=new gu,m={},w=t.getContextAttributes(),E=null,y=null,T=[],b=[],v=new Ge,M=null,z=null,B=new Un;B.viewport=new St;let L=new Un;L.viewport=new St;let W=[B,L],D=new Bl,C=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Ne=T[J];return Ne===void 0&&(Ne=new Qr,T[J]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(J){let Ne=T[J];return Ne===void 0&&(Ne=new Qr,T[J]=Ne),Ne.getGripSpace()},this.getHand=function(J){let Ne=T[J];return Ne===void 0&&(Ne=new Qr,T[J]=Ne),Ne.getHandSpace()};function K(J){let Ne=b.indexOf(J.inputSource);if(Ne===-1)return;let De=T[Ne];De!==void 0&&(De.update(J.inputSource,J.frame,c||a),De.dispatchEvent({type:J.type,data:J.inputSource}))}function Z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",le);for(let J=0;J<T.length;J++){let Ne=b[J];Ne!==null&&(b[J]=null,T[J].disconnect(Ne))}C=null,q=null,p.reset();for(let J in m)delete m[J];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,y=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),z!==null){let J=z.camera;J.fov=z.fov,J.zoom=z.zoom,J.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&A&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",le),w.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ke=null,Be=null;w.depth&&(Be=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=w.stencil?ds:os,Ke=w.stencil?lr:ui);let qe={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new yn(u.textureWidth,u.textureHeight,{format:Ii,type:hi,depthTexture:new Ri(u.textureWidth,u.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yn(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(J){for(let Ne=0;Ne<J.removed.length;Ne++){let De=J.removed[Ne],Ke=b.indexOf(De);Ke>=0&&(b[Ke]=null,T[Ke].disconnect(De))}for(let Ne=0;Ne<J.added.length;Ne++){let De=J.added[Ne],Ke=b.indexOf(De);if(Ke===-1){for(let qe=0;qe<T.length;qe++)if(qe>=b.length){b.push(De),Ke=qe;break}else if(b[qe]===null){b[qe]=De,Ke=qe;break}if(Ke===-1)break}let Be=T[Ke];Be&&Be.connect(De)}}function te(J,Ne){Ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Ne=J.near,De=J.far;p.texture!==null&&(p.depthNear>0&&(Ne=p.depthNear),p.depthFar>0&&(De=p.depthFar)),D.near=L.near=B.near=Ne,D.far=L.far=B.far=De,(C!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,q=D.far),D.layers.mask=J.layers.mask|6,B.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Ke=J.parent,Be=D.cameras;te(D,Ke);for(let qe=0;qe<Be.length;qe++)te(Be[qe],Ke);D.projectionMatrix.copy(B.projectionMatrix),D.projectionMatrixInverse.copy(B.projectionMatrixInverse),z===null&&J.isPerspectiveCamera&&(z={camera:J,fov:J.fov,zoom:J.zoom}),ae(J,D,Ke)};function ae(J,Ne,De){De===null?J.matrix.copy(Ne.matrixWorld):(J.matrix.copy(De.matrixWorld),J.matrix.invert(),J.matrix.multiply(Ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Ne.projectionMatrix),J.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Wr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(J){return m[J]};let me=null;function Me(J,Ne){if(h=Ne.getViewerPose(c||a),g=Ne,h!==null){let De=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ke=!1;De.length!==D.cameras.length&&(D.cameras.length=0,Ke=!0);for(let at=0;at<De.length;at++){let _t=De[at],de=null;if(f!==null)de=f.getViewport(_t);else{let $=d.getViewSubImage(u,_t);de=$.viewport,at===0&&(e.setRenderTargetTextures(y,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(y))}let Y=W[at];Y===void 0&&(Y=new Un,Y.layers.enable(at),Y.viewport=new St,W[at]=Y),Y.matrix.fromArray(_t.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(_t.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(de.x,de.y,de.width,de.height),at===0&&(D.matrix.copy(Y.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ke===!0&&D.cameras.push(Y)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){d=n.getBinding();let at=d.getDepthInformation(De[0]);at&&at.isValid&&at.texture&&p.init(at,s.renderState)}if(Be&&Be.includes("camera-access")&&A){e.state.unbindTexture(),d=n.getBinding();for(let at=0;at<De.length;at++){let _t=De[at].camera;if(_t){let de=m[_t];de||(de=new Qa,m[_t]=de);let Y=d.getCameraImage(_t);de.sourceTexture=Y}}}}for(let De=0;De<T.length;De++){let Ke=b[De],Be=T[De];Ke!==null&&Be!==void 0&&Be.update(Ke,Ne,c||a)}me&&me(J,Ne),Ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ne}),g=null}let ze=new Zd;ze.setAnimationLoop(Me),this.setAnimationLoop=function(J){me=J},this.dispose=function(){}}},E1=new zt,rp=new Nt;rp.set(-1,0,0,0,1,0,0,0,1);function T1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,su(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),A(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,w,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),E=w.envMap,y=w.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function A(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C1(i,e,t,n){let s={},r={};function a(w,E){let y=E.program;n.uniformBlockBinding(w,y,s[w.id])}function o(w,E){let y=s[w.id];y===void 0&&(g(w),y=l(w),s[w.id]=y,w.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(w,T);let b=e.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function l(w){let E=i.createBuffer(),y=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(w){let E=s[w.id],y=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,v=y.length;b<v;b++){let M=y[b];if(Array.isArray(M))for(let z=0,B=M.length;z<B;z++)h(M[z],b,z,T);else h(M,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,E,y,T){if(u(w,E,y,T)===!0){let b=w.__offset,v=w.value;if(Array.isArray(v)){let M=0;for(let z=0;z<v.length;z++){let B=v[z],L=A(B,!0);d(B,w.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function d(w,E,y){typeof w=="number"||typeof w=="boolean"?E[y]=w:w.isMatrix3?(E[y]=w.elements[0],E[y+1]=w.elements[1],E[y+2]=w.elements[2],E[y+3]=0,E[y+4]=w.elements[3],E[y+5]=w.elements[4],E[y+6]=w.elements[5],E[y+7]=0,E[y+8]=w.elements[6],E[y+9]=w.elements[7],E[y+10]=w.elements[8],E[y+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-y),y):w.toArray(E,y)}function u(w,E,y,T){let b=w.value,v=E+"_"+y;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let M=T[v],z=!1;for(let B=0;B<b.length;B++)f(b[B],M,B)===!0&&(z=!0);return z}return f(b,T,v)}function f(w,E,y){if(E[y]===void 0)return typeof w=="number"||typeof w=="boolean"?E[y]=w:ArrayBuffer.isView(w)?E[y]=w.slice():E[y]=w.clone(),!0;{let T=E[y];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[y]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function g(w){let E=w.uniforms,y=0,T=16;for(let v=0,M=E.length;v<M;v++){let z=Array.isArray(E[v])?E[v]:[E[v]];for(let B=0,L=z.length;B<L;B++){let W=z[B],D=Array.isArray(W.value)?W.value:[W.value],C=Array.isArray(E[v])||Array.isArray(W.value),q=y;for(let Z=0,le=D.length;Z<le;Z++){let te=D[Z],ae=A(te,C),me=y%T,Me=me%ae.boundary,ze=me+Me;y+=Me,ze!==0&&T-ze<ae.storage&&(y+=T-ze),Z===0&&(q=y),y+=ae.storage}let K=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new K((y-q)/Float32Array.BYTES_PER_ELEMENT),W.__offset=q}}let b=y%T;return b>0&&(y+=T-b),w.__size=y,w.__cache={},this}function A(w,E){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=16,y.storage=48):w.isMatrix4?(y.boundary=16,y.storage=64):w.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(y.boundary=16,y.storage=w.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(w){let E=w.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:m}}var P1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function R1(){return Qi===null&&(Qi=new Vi(P1,16,16,Ls,Di),Qi.name="DFG_LUT",Qi.minFilter=_n,Qi.magFilter=_n,Qi.wrapS=zi,Qi.wrapT=zi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var wc=class{constructor(e={}){let{canvas:t=pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=hi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let A=f,p=new Set([Hl,Vl,Gl]),m=new Set([hi,ui,na,lr,zl,kl]),w=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,b=null,v=[],M=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,L=!1,W=null,D=null,C=null,q=null;this._outputColorSpace=on;let K=0,Z=0,le=null,te=-1,ae=null,me=new St,Me=new St,ze=null,J=new Mt(0),Ne=0,De=t.width,Ke=t.height,Be=1,qe=null,Ue=null,at=new St(0,0,De,Ke),_t=new St(0,0,De,Ke),de=!1,Y=new $s,$=new ml,re=!1,Ee=!1,_e=new zt,nt=new O,Ye=new St,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ct(){return le===null?Be:1}let F=n;function Ct(x,G){return t.getContext(x,G)}let tt,mt,Ie,Tt,ot,st,P,S,j,Ae,pe,Ve,ke,ue,he,Ce,U,ce,fe,Re,ye,He,ut;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",R,!1),t.addEventListener("webglcontextrestored",ee,!1),t.addEventListener("webglcontextcreationerror",N,!1),F===null){let G="webgl2";if(F=Ct(G,x),F===null)throw Ct(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(x){throw t.removeEventListener("webglcontextlost",R,!1),t.removeEventListener("webglcontextrestored",ee,!1),t.removeEventListener("webglcontextcreationerror",N,!1),Ft("WebGLRenderer: "+x.message),x}function vt(){tt=new GA(F),tt.init(),ye=new w1(F,tt),mt=new RA(F,tt,e,ye),Ie=new y1(F,tt),mt.reversedDepthBuffer&&u&&Ie.buffers.depth.setReversed(!0),D=F.createFramebuffer(),C=F.createFramebuffer(),q=F.createFramebuffer(),Tt=new WA(F),ot=new o1,st=new M1(F,tt,Ie,ot,mt,ye,Tt),P=new kA(B),S=new Q0(F),He=new CA(F,S),j=new VA(F,S,Tt,He),Ae=new QA(F,j,S,He,Tt),ce=new XA(F,mt,st),he=new DA(ot),pe=new a1(B,P,tt,mt,He,he),Ve=new T1(B,ot),ke=new c1,ue=new m1(tt),U=new TA(B,P,Ie,Ae,g,l),Ce=new _1(B,Ae,mt),ut=new C1(F,Tt,mt,Ie),fe=new PA(F,tt,Tt),Re=new HA(F,tt,Tt),Tt.programs=pe.programs,B.capabilities=mt,B.extensions=tt,B.properties=ot,B.renderLists=ke,B.shadowMap=Ce,B.state=Ie,B.info=Tt}A!==hi&&(z=new YA(A,t.width,t.height,o,s,r));let Le=new vu(B,F);this.xr=Le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let x=tt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=tt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(x){x!==void 0&&(Be=x,this.setSize(De,Ke,!1))},this.getSize=function(x){return x.set(De,Ke)},this.setSize=function(x,G,H=!0){if(Le.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}De=x,Ke=G,t.width=Math.floor(x*Be),t.height=Math.floor(G*Be),H===!0&&(t.style.width=x+"px",t.style.height=G+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,x,G)},this.getDrawingBufferSize=function(x){return x.set(De*Be,Ke*Be).floor()},this.setDrawingBufferSize=function(x,G,H){De=x,Ke=G,Be=H,t.width=Math.floor(x*H),t.height=Math.floor(G*H),this.setViewport(0,0,x,G)},this.setEffects=function(x){if(A===hi){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let G=0;G<x.length;G++)if(x[G].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(me)},this.getViewport=function(x){return x.copy(at)},this.setViewport=function(x,G,H,k){x.isVector4?at.set(x.x,x.y,x.z,x.w):at.set(x,G,H,k),Ie.viewport(me.copy(at).multiplyScalar(ct()).round())},this.getScissor=function(x){return x.copy(_t)},this.setScissor=function(x,G,H,k){x.isVector4?_t.set(x.x,x.y,x.z,x.w):_t.set(x,G,H,k),Ie.scissor(Me.copy(_t).multiplyScalar(ct()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(x){Ie.setScissorTest(de=x)},this.setOpaqueSort=function(x){qe=x},this.setTransparentSort=function(x){Ue=x},this.getClearColor=function(x){return x.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(x=!0,G=!0,H=!0){let k=0;if(x){let Q=!1;if(le!==null){let Pe=le.texture.format;Q=p.has(Pe)}if(Q){let Pe=le.texture.type,$e=m.has(Pe),Fe=U.getClearColor(),_=U.getClearAlpha(),I=Fe.r,V=Fe.g,ne=Fe.b;$e?(w[0]=I,w[1]=V,w[2]=ne,w[3]=_,F.clearBufferuiv(F.COLOR,0,w)):(E[0]=I,E[1]=V,E[2]=ne,E[3]=_,F.clearBufferiv(F.COLOR,0,E))}else k|=F.COLOR_BUFFER_BIT}G&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),W=x},this.dispose=function(){t.removeEventListener("webglcontextlost",R,!1),t.removeEventListener("webglcontextrestored",ee,!1),t.removeEventListener("webglcontextcreationerror",N,!1),U.dispose(),ke.dispose(),ue.dispose(),st.dispose(),ot.dispose(),P.dispose(),Ae.dispose(),j.dispose(),He.dispose(),ut.dispose(),pe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",yt),Le.removeEventListener("sessionend",Wt),Ut.stop()};function R(x){x.preventDefault(),jh("WebGLRenderer: Context Lost."),L=!0}function ee(){jh("WebGLRenderer: Context Restored."),L=!1;let x=Tt.autoReset,G=Ce.enabled,H=Ce.autoUpdate,k=Ce.needsUpdate,Q=Ce.type;vt(),Tt.autoReset=x,Ce.enabled=G,Ce.autoUpdate=H,Ce.needsUpdate=k,Ce.type=Q}function N(x){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ge(x){let G=x.target;G.removeEventListener("dispose",ge),oe(G)}function oe(x){je(x),ot.remove(x)}function je(x){let G=ot.get(x).programs;G!==void 0&&(G.forEach(function(H){pe.releaseProgram(H)}),x.isShaderMaterial&&pe.releaseShaderCache(x))}this.renderBufferDirect=function(x,G,H,k,Q,Pe){G===null&&(G=dt);let $e=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Fe=jt(x,G,H,k,Q);Ie.setMaterial(k,$e);let _=H.index,I=1;if(k.wireframe===!0){if(_=j.getWireframeAttribute(H),_===void 0)return;I=2}let V=H.drawRange,ne=H.attributes.position,ie=V.start*I,we=(V.start+V.count)*I;Pe!==null&&(ie=Math.max(ie,Pe.start*I),we=Math.min(we,(Pe.start+Pe.count)*I)),_!==null?(ie=Math.max(ie,0),we=Math.min(we,_.count)):ne!=null&&(ie=Math.max(ie,0),we=Math.min(we,ne.count));let be=we-ie;if(be<0||be===1/0)return;He.setup(Q,k,Fe,H,_);let We,rt=fe;if(_!==null&&(We=S.get(_),rt=Re,rt.setIndex(We)),Q.isMesh)k.wireframe===!0?(Ie.setLineWidth(k.wireframeLinewidth*ct()),rt.setMode(F.LINES)):rt.setMode(F.TRIANGLES);else if(Q.isLine){let ht=k.linewidth;ht===void 0&&(ht=1),Ie.setLineWidth(ht*ct()),Q.isLineSegments?rt.setMode(F.LINES):Q.isLineLoop?rt.setMode(F.LINE_LOOP):rt.setMode(F.LINE_STRIP)}else Q.isPoints?rt.setMode(F.POINTS):Q.isSprite&&rt.setMode(F.TRIANGLES);if(Q.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ht=Q._multiDrawStarts,Te=Q._multiDrawCounts,Jt=Q._multiDrawCount,Je=_?S.get(_).bytesPerElement:1,Dt=ot.get(k).currentProgram.getUniforms();for(let Gt=0;Gt<Jt;Gt++)Dt.setValue(F,"_gl_DrawID",Gt),rt.render(ht[Gt]/Je,Te[Gt])}else if(Q.isInstancedMesh)rt.renderInstances(ie,be,Q.count);else if(H.isInstancedBufferGeometry){let ht=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Te=Math.min(H.instanceCount,ht);rt.renderInstances(ie,be,Te)}else rt.render(ie,be)};function wt(x,G,H,k){W!==null&&x.isNodeMaterial&&W.setObject(k,x),re===!0&&he.setState(x,H,!1),x.transparent===!0&&x.side===an&&x.forceSinglePass===!1?(x.side=Xn,x.needsUpdate=!0,Qe(x,G,k),x.side=Bs,x.needsUpdate=!0,Qe(x,G,k),x.side=an):Qe(x,G,k)}this.compile=function(x,G,H=null){H===null&&(H=x),W!==null&&W.renderStart(x,G,H),b=ue.get(H),b.init(G),M.push(b),H.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),x!==H&&x.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),W!==null&&W.updateLights(b.state.lightsArray),Ee=this.localClippingEnabled,re=he.init(this.clippingPlanes,Ee),re===!0&&he.setGlobalState(this.clippingPlanes,G),W!==null&&Ce.render(b.state.shadowsArray,H,G);let k=new Set;return x.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pe=Q.material;if(Pe)if(Array.isArray(Pe))for(let $e=0;$e<Pe.length;$e++){let Fe=Pe[$e];wt(Fe,H,G,Q),k.add(Fe)}else wt(Pe,H,G,Q),k.add(Pe)}),b=M.pop(),W!==null&&W.renderEnd(),k},this.compileAsync=function(x,G,H=null){let k=this.compile(x,G,H);return new Promise(Q=>{function Pe(){if(k.forEach(function($e){let _=ot.get($e).currentProgram;(_===void 0||_.isReady())&&k.delete($e)}),k.size===0){Q(x);return}setTimeout(Pe,10)}tt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let et=null;function Rt(x){et&&et(x)}function yt(){Ut.stop()}function Wt(){Ut.start()}let Ut=new Zd;Ut.setAnimationLoop(Rt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(x){et=x,Le.setAnimationLoop(x),x===null?Ut.stop():Ut.start()},Le.addEventListener("sessionstart",yt),Le.addEventListener("sessionend",Wt),this.render=function(x,G){if(G!==void 0&&G.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;W!==null&&W.renderStart(x,G);let H=Le.enabled===!0&&Le.isPresenting===!0,k=z!==null&&(le===null||H)&&z.begin(B,le);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(G),G=Le.getCamera()),x.isScene===!0&&x.onBeforeRender(B,x,G,le),b=ue.get(x,M.length),b.init(G),b.state.textureUnits=st.getTextureUnits(),M.push(b),_e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?$.setFromArrayCamera(G):Y.setFromProjectionMatrix(_e,Ai,G.reversedDepth),Ee=this.localClippingEnabled,re=he.init(this.clippingPlanes,Ee),T=ke.get(x,v.length),T.init(),v.push(T),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let $e=B.xr.getDepthSensingMesh();$e!==null&&X($e,G,-1/0,B.sortObjects)}X(x,G,0,B.sortObjects),T.finish(),W!==null&&W.updateLights(b.state.lightsArray),B.sortObjects===!0&&T.sort(qe,Ue),Oe=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Oe&&U.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),re===!0&&he.beginShadows();let Q=b.state.shadowsArray;if(Ce.render(Q,x,G),re===!0&&he.endShadows(),(k&&z.hasRenderPass())===!1){let $e=T.opaque,Fe=T.transmissive;if(b.setupLights(),G.isArrayCamera){let _=G.cameras;if(Fe.length>0)for(let I=0,V=_.length;I<V;I++){let ne=_[I];xe($e,Fe,x,ne)}Oe&&U.render(x);for(let I=0,V=_.length;I<V;I++){let ne=_[I];ve(T,x,ne,ne.viewport)}}else Fe.length>0&&xe($e,Fe,x,G),Oe&&U.render(x),ve(T,x,G)}le!==null&&Z===0&&(st.updateMultisampleRenderTarget(le),st.updateRenderTargetMipmap(le)),k&&z.end(B),x.isScene===!0&&x.onAfterRender(B,x,G),He.resetDefaultState(),te=-1,ae=null,M.pop(),M.length>0?(b=M[M.length-1],st.setTextureUnits(b.state.textureUnits),re===!0&&he.setGlobalState(B.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,W!==null&&W.renderEnd()};function X(x,G,H,k){if(x.visible===!1)return;if(x.layers.test(G.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(G);else if(x.isLight)b.pushLight(x),x.castShadow&&b.pushShadow(x);else if(x.isSprite){let $e=G.isArrayCamera?$:Y;if(!x.frustumCulled||x.intersectsFrustum($e)){k&&Ye.setFromMatrixPosition(x.matrixWorld).applyMatrix4(_e);let Fe=Ae.update(x),_=x.material;_.visible&&T.push(x,Fe,_,H,Ye.z,null,G)}}else if(x.isMesh||x.isLine||x.isPoints){let $e=G.isArrayCamera?$:Y;if(!x.frustumCulled||x.intersectsFrustum($e)){let Fe=Ae.update(x),_=x.material;if(k&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ye.copy(x.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ye.copy(Fe.boundingSphere.center)),Ye.applyMatrix4(x.matrixWorld).applyMatrix4(_e)),Array.isArray(_)){let I=Fe.groups;for(let V=0,ne=I.length;V<ne;V++){let ie=I[V],we=_[ie.materialIndex];we&&we.visible&&T.push(x,Fe,we,H,Ye.z,ie,G)}}else _.visible&&T.push(x,Fe,_,H,Ye.z,null,G)}}}let Pe=x.children;for(let $e=0,Fe=Pe.length;$e<Fe;$e++)X(Pe[$e],G,H,k)}function ve(x,G,H,k){let{opaque:Q,transmissive:Pe,transparent:$e}=x;b.setupLightsView(H),re===!0&&he.setGlobalState(B.clippingPlanes,H),k&&Ie.viewport(me.copy(k)),Q.length>0&&se(Q,G,H),Pe.length>0&&se(Pe,G,H),$e.length>0&&se($e,G,H),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function xe(x,G,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let ie=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new yn(1,1,{generateMipmaps:!0,type:ie?Di:hi,minFilter:Qn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let Pe=b.state.transmissionRenderTarget[k.id],$e=k.viewport||me;Pe.setSize($e.z*B.transmissionResolutionScale,$e.w*B.transmissionResolutionScale);let Fe=B.getRenderTarget(),_=B.getActiveCubeFace(),I=B.getActiveMipmapLevel();B.setRenderTarget(Pe),B.getClearColor(J),Ne=B.getClearAlpha(),Ne<1&&B.setClearColor(16777215,.5),B.clear(),Oe&&U.render(H);let V=B.toneMapping;B.toneMapping=Xi;let ne=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),re===!0&&he.setGlobalState(B.clippingPlanes,k),se(x,H,k),st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let we=0,be=G.length;we<be;we++){let We=G[we],{object:rt,geometry:ht,material:Te,group:Jt}=We;if(Te.side===an&&rt.layers.test(k.layers)){let Je=Te.side;Te.side=Xn,Te.needsUpdate=!0,Se(rt,H,k,ht,Te,Jt),Te.side=Je,Te.needsUpdate=!0,ie=!0}}ie===!0&&(st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe))}B.setRenderTarget(Fe,_,I),B.setClearColor(J,Ne),ne!==void 0&&(k.viewport=ne),B.toneMapping=V}function se(x,G,H){let k=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Pe=x.length;Q<Pe;Q++){let $e=x[Q],{object:Fe,geometry:_,group:I}=$e,V=$e.material;V.allowOverride===!0&&k!==null&&(V=k),Fe.layers.test(H.layers)&&Se(Fe,G,H,_,V,I)}}function Se(x,G,H,k,Q,Pe){W!==null&&Q.isNodeMaterial&&W.setObject(x,Q),x.onBeforeRender(B,G,H,k,Q,Pe),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Q.onBeforeRender(B,G,H,k,x,Pe),Q.transparent===!0&&Q.side===an&&Q.forceSinglePass===!1?(Q.side=Xn,Q.needsUpdate=!0,B.renderBufferDirect(H,G,k,Q,x,Pe),Q.side=Bs,Q.needsUpdate=!0,B.renderBufferDirect(H,G,k,Q,x,Pe),Q.side=an):B.renderBufferDirect(H,G,k,Q,x,Pe),x.onAfterRender(B,G,H,k,Q,Pe)}function Xe(x){let G=0;for(let H of x)H.texture!==null&&G++;return G}function Qe(x,G,H){G.isScene!==!0&&(G=dt);let k=ot.get(x),Q=b.state.lights,Pe=b.state.shadowsArray,$e=Q.state.version,Fe=pe.getParameters(x,Q.state,Pe,G,H,b.state.lightProbeGridArray),_=pe.getProgramCacheKey(Fe),I=k.programs;k.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?G.environment:null,k.fog=G.fog;let V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;k.envMap=P.get(x.envMap||k.environment,V),k.envMapRotation=k.environment!==null&&x.envMap===null?G.environmentRotation:x.envMapRotation,I===void 0&&(x.addEventListener("dispose",ge),I=new Map,k.programs=I,k.programVariants=new Map);let ne=I.get(_);if(ne!==void 0){if(k.currentProgram===ne&&k.lightsStateVersion===$e)return kt(x,Fe),ne}else Fe.uniforms=pe.getUniforms(x),W!==null&&x.isNodeMaterial&&W.build(x,H,Fe),x.onBeforeCompile(Fe,B),ne=pe.acquireProgram(Fe,_),I.set(_,ne),k.uniforms=Fe.uniforms;let ie=k.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ie.clippingPlanes=he.uniform),kt(x,Fe),k.needsLights=pt(x),k.lightsStateVersion=$e,k.needsLights&&(ie.ambientLightColor.value=Q.state.ambient,ie.lightProbe.value=Q.state.probe,ie.sunLights.value=Q.state.sun,ie.sunLightShadows.value=Q.state.sunShadow,ie.directionalLights.value=Q.state.directional,ie.directionalLightShadows.value=Q.state.directionalShadow,ie.spotLights.value=Q.state.spot,ie.spotLightShadows.value=Q.state.spotShadow,ie.rectAreaLights.value=Q.state.rectArea,ie.ltc_1.value=Q.state.rectAreaLTC1,ie.ltc_2.value=Q.state.rectAreaLTC2,ie.pointLights.value=Q.state.point,ie.pointLightShadows.value=Q.state.pointShadow,ie.hemisphereLights.value=Q.state.hemi,ie.sunShadowMatrix.value=Q.state.sunShadowMatrix,ie.sunShadowCascade.value=Q.state.sunShadowCascade,ie.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ie.spotLightMatrix.value=Q.state.spotLightMatrix,ie.spotLightMap.value=Q.state.spotLightMap,ie.pointShadowMatrix.value=Q.state.pointShadowMatrix),k.numLightProbeGrids=Xe(b.state.lightProbeGridArray),k.currentProgram=ne,k.uniformsList=null,ne}function ft(x,G,H,k,Q){let Pe=ot.get(x),$e=Pe.currentProgram.id+","+k+","+Q,Fe=Pe.programVariants.get($e);return Fe===void 0?(Fe=Qe(x,G,H),Pe.programVariants.set($e,Fe)):(Pe.currentProgram=Fe,Pe.uniformsList=null,Pe.outputColorSpace=k,Pe.toneMapping=Q),Fe}function bt(x){if(x.uniformsList===null){let G=x.currentProgram.getUniforms();x.uniformsList=sa.seqWithValue(G.seq,x.uniforms)}return x.uniformsList}function kt(x,G){let H=ot.get(x);H.outputColorSpace=G.outputColorSpace,H.batching=G.batching,H.batchingColor=G.batchingColor,H.instancing=G.instancing,H.instancingColor=G.instancingColor,H.instancingMorph=G.instancingMorph,H.skinning=G.skinning,H.morphTargets=G.morphTargets,H.morphNormals=G.morphNormals,H.morphColors=G.morphColors,H.morphTargetsCount=G.morphTargetsCount,H.numClippingPlanes=G.numClippingPlanes,H.numIntersection=G.numClipIntersection,H.vertexAlphas=G.vertexAlphas,H.vertexTangents=G.vertexTangents,H.toneMapping=G.toneMapping}function jt(x,G,H,k,Q){G.isScene!==!0&&(G=dt),st.resetTextureUnits();let Pe=G.fog,$e=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?G.environment:null,Fe=le===null?B.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Kt.workingColorSpace,_=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,I=P.get(k.envMap||$e,_),V=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ne=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ie=!!H.morphAttributes.position,we=!!H.morphAttributes.normal,be=!!H.morphAttributes.color,We=Xi;k.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(We=B.toneMapping);let rt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=rt!==void 0?rt.length:0,Te=ot.get(k),Jt=b.state.lights;if(re===!0&&(Ee===!0||x!==ae)){let Xt=x===ae&&k.id===te;he.setState(k,x,Xt)}let Je=!1,Dt=!1;k.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Jt.state.version||Q.isBatchedMesh&&Te.batching===!1||!Q.isBatchedMesh&&Te.batching===!0||Q.isBatchedMesh&&Te.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Te.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Te.instancing===!1||!Q.isInstancedMesh&&Te.instancing===!0||Q.isSkinnedMesh&&Te.skinning===!1||!Q.isSkinnedMesh&&Te.skinning===!0||Q.isInstancedMesh&&Te.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Te.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Te.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Te.instancingMorph===!1&&Q.morphTexture!==null||Te.envMap!==I||k.fog===!0&&Te.fog!==Pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==he.numPlanes||Te.numIntersection!==he.numIntersection)||Te.vertexAlphas!==V||Te.vertexTangents!==ne||Te.morphTargets!==ie||Te.morphNormals!==we||Te.morphColors!==be||Te.morphTargetsCount!==ht||Te.numLightProbeGrids!==Xe(b.state.lightProbeGridArray)?Je=!0:(Te.outputColorSpace!==Fe||Te.toneMapping!==We)&&(Dt=!0):(Je=!0,Te.__version=k.version);let Gt=Te.currentProgram;(Je===!0||Dt===!0)&&(Gt=Dt===!0?ft(k,G,Q,Fe,We):Qe(k,G,Q),W&&k.isNodeMaterial&&W.onUpdateProgram(k,Gt,Te));let Vt=!1,Ot=!1,Lt=!1,gt=Gt.getUniforms(),en=Te.uniforms;if(Ie.useProgram(Gt.program)&&(Vt=!0,Ot=!0,Lt=!0),k.id!==te&&(te=k.id,Ot=!0),Vt||ae!==x){Ie.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),gt.setValue(F,"projectionMatrix",x.projectionMatrix),gt.setValue(F,"viewMatrix",x.matrixWorldInverse);let tn=gt.map.cameraPosition;tn!==void 0&&tn.setValue(F,nt.setFromMatrixPosition(x.matrixWorld)),mt.logarithmicDepthBuffer&&gt.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&gt.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),ae!==x&&(ae=x,Ot=!0,Lt=!0)}if(Te.needsLights&&(Jt.state.sunShadowMap.length>0&&gt.setValue(F,"sunShadowMap",Jt.state.sunShadowMap,st),Jt.state.directionalShadowMap.length>0&&gt.setValue(F,"directionalShadowMap",Jt.state.directionalShadowMap,st),Jt.state.spotShadowMap.length>0&&gt.setValue(F,"spotShadowMap",Jt.state.spotShadowMap,st),Jt.state.pointShadowMap.length>0&&gt.setValue(F,"pointShadowMap",Jt.state.pointShadowMap,st)),Q.isSkinnedMesh){gt.setOptional(F,Q,"bindMatrix"),gt.setOptional(F,Q,"bindMatrixInverse");let Xt=Q.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),gt.setValue(F,"boneTexture",Xt.boneTexture,st))}Q.isBatchedMesh&&(gt.setOptional(F,Q,"batchingTexture"),gt.setValue(F,"batchingTexture",Q._matricesTexture,st),gt.setOptional(F,Q,"batchingIdTexture"),gt.setValue(F,"batchingIdTexture",Q._indirectTexture,st),gt.setOptional(F,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(F,"batchingColorTexture",Q._colorsTexture,st));let sn=H.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ce.update(Q,H,Gt),(Ot||Te.receiveShadow!==Q.receiveShadow)&&(Te.receiveShadow=Q.receiveShadow,gt.setValue(F,"receiveShadow",Q.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&G.environment!==null&&(en.envMapIntensity.value=G.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=R1()),Ot){if(gt.setValue(F,"toneMappingExposure",B.toneMappingExposure),Te.needsLights&&lt(en,Lt),Pe&&k.fog===!0&&Ve.refreshFogUniforms(en,Pe),Ve.refreshMaterialUniforms(en,k,Be,Ke,b.state.transmissionRenderTarget[x.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Xt=y,tn=0;for(let At of b.state.lightProbeGridArray)At.texture!==null&&(Xt.textures[tn]=At.texture,Xt.min[tn]=At.boundingBox.min,Xt.max[tn]=At.boundingBox.max,Xt.resolution[tn]=At.resolution,tn++);for(let At in Xt)Xt[At].length=tn;en.probesSH.value=Xt.textures,en.probesMin.value=Xt.min,en.probesMax.value=Xt.max,en.probesResolution.value=Xt.resolution}sa.upload(F,bt(Te),en,st)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(sa.upload(F,bt(Te),en,st),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&gt.setValue(F,"center",Q.center),gt.setValue(F,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(F,"normalMatrix",Q.normalMatrix),gt.setValue(F,"modelMatrix",Q.matrixWorld),k.uniformsGroups!==void 0){let Xt=k.uniformsGroups;for(let tn=0,At=Xt.length;tn<At;tn++){let Wn=Xt[tn];ut.update(Wn,Gt),ut.bind(Wn,Gt)}}return Gt}function lt(x,G){x.ambientLightColor.needsUpdate=G,x.lightProbe.needsUpdate=G,x.sunLights.needsUpdate=G,x.sunLightShadows.needsUpdate=G,x.directionalLights.needsUpdate=G,x.directionalLightShadows.needsUpdate=G,x.pointLights.needsUpdate=G,x.pointLightShadows.needsUpdate=G,x.spotLights.needsUpdate=G,x.spotLightShadows.needsUpdate=G,x.rectAreaLights.needsUpdate=G,x.hemisphereLights.needsUpdate=G}function pt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(x,G,H){let k=ot.get(x);k.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ot.get(x.texture).__webglTexture=G,ot.get(x.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,G){let H=ot.get(x);H.__webglFramebuffer=G,H.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(x,G=0,H=0){le=x,K=G,Z=H;let k=null,Q=!1,Pe=!1;if(x){let Fe=ot.get(x);if(Fe.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(F.FRAMEBUFFER,Fe.__webglFramebuffer),me.copy(x.viewport),Me.copy(x.scissor),ze=x.scissorTest,Ie.viewport(me),Ie.scissor(Me),Ie.setScissorTest(ze),te=-1;return}else if(Fe.__webglFramebuffer===void 0)st.setupRenderTarget(x);else if(Fe.__hasExternalTextures)st.rebindTextures(x,ot.get(x.texture).__webglTexture,ot.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let V=x.depthTexture;if(Fe.__boundDepthTexture!==V){if(V!==null&&ot.has(V)&&(x.width!==V.image.width||x.height!==V.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(x)}}let _=x.texture;(_.isData3DTexture||_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Pe=!0);let I=ot.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(I[G])?k=I[G][H]:k=I[G],Q=!0):x.samples>0&&st.useMultisampledRTT(x)===!1?k=ot.get(x).__webglMultisampledFramebuffer:Array.isArray(I)?k=I[H]:k=I,me.copy(x.viewport),Me.copy(x.scissor),ze=x.scissorTest}else me.copy(at).multiplyScalar(Be).floor(),Me.copy(_t).multiplyScalar(Be).floor(),ze=de;if(H!==0&&(k=D),Ie.bindFramebuffer(F.FRAMEBUFFER,k)&&Ie.drawBuffers(x,k),Ie.viewport(me),Ie.scissor(Me),Ie.setScissorTest(ze),Q){let Fe=ot.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Fe.__webglTexture,H)}else if(Pe){let Fe=G;for(let _=0;_<x.textures.length;_++){let I=ot.get(x.textures[_]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_,I.__webglTexture,H,Fe)}}else if(x!==null&&H!==0){let Fe=ot.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,H)}te=-1};function Ht(x){let G=ot.get(x);return(G.__readFormat!==x.format||G.__readType!==x.type)&&(G.__readFormat=x.format,G.__readType=x.type,G.__formatReadable=mt.textureFormatReadable(x.format),G.__typeReadable=mt.textureTypeReadable(x.type)),G}this.readRenderTargetPixels=function(x,G,H,k,Q,Pe,$e,Fe=0){if(!(x&&x.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _=ot.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&$e!==void 0&&(_=_[$e],Array.isArray(_)&&(_=_[0])),_){Ie.bindFramebuffer(F.FRAMEBUFFER,_);try{let I=x.textures[Fe],V=I.format,ne=I.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Fe);let ie=Ht(I);if(ie.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=x.width-k&&H>=0&&H<=x.height-Q&&F.readPixels(G,H,k,Q,ye.convert(V),ye.convert(ne),Pe)}finally{let I=le!==null?ot.get(le).__webglFramebuffer:null;Ie.bindFramebuffer(F.FRAMEBUFFER,I)}}},this.readRenderTargetPixelsAsync=async function(x,G,H,k,Q,Pe,$e,Fe=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _=ot.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&$e!==void 0&&(_=_[$e],Array.isArray(_)&&(_=_[0])),_)if(G>=0&&G<=x.width-k&&H>=0&&H<=x.height-Q){Ie.bindFramebuffer(F.FRAMEBUFFER,_);let I=x.textures[Fe],V=I.format,ne=I.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Fe);let ie=Ht(I);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),F.readPixels(G,H,k,Q,ye.convert(V),ye.convert(ne),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let be=le!==null?ot.get(le).__webglFramebuffer:null;Ie.bindFramebuffer(F.FRAMEBUFFER,be);let We=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gd(F,We,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(we),F.deleteSync(We),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,G=null,H=0){let k=Math.pow(2,-H),Q=Math.floor(x.image.width*k),Pe=Math.floor(x.image.height*k),$e=G!==null?G.x:0,Fe=G!==null?G.y:0;st.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,$e,Fe,Q,Pe),Ie.unbindTexture()},this.copyTextureToTexture=function(x,G,H=null,k=null,Q=0,Pe=0){let $e,Fe,_,I,V,ne,ie,we,be,We=x.isCompressedTexture?x.mipmaps[Pe]:x.image;if(H!==null)$e=H.max.x-H.min.x,Fe=H.max.y-H.min.y,_=H.isBox3?H.max.z-H.min.z:1,I=H.min.x,V=H.min.y,ne=H.isBox3?H.min.z:0;else{let gt=Math.pow(2,-Q);$e=Math.floor(We.width*gt),Fe=Math.floor(We.height*gt),x.isDataArrayTexture?_=We.depth:x.isData3DTexture?_=Math.floor(We.depth*gt):_=1,I=0,V=0,ne=0}k!==null?(ie=k.x,we=k.y,be=k.z):(ie=0,we=0,be=0);let rt=ye.convert(G.format),ht=ye.convert(G.type),Te;G.isData3DTexture?(st.setTexture3D(G,0),Te=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(st.setTexture2DArray(G,0),Te=F.TEXTURE_2D_ARRAY):(st.setTexture2D(G,0),Te=F.TEXTURE_2D),Ie.activeTexture(F.TEXTURE0),Ie.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),Ie.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ie.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Jt=Ie.getParameter(F.UNPACK_ROW_LENGTH),Je=Ie.getParameter(F.UNPACK_IMAGE_HEIGHT),Dt=Ie.getParameter(F.UNPACK_SKIP_PIXELS),Gt=Ie.getParameter(F.UNPACK_SKIP_ROWS),Vt=Ie.getParameter(F.UNPACK_SKIP_IMAGES);Ie.pixelStorei(F.UNPACK_ROW_LENGTH,We.width),Ie.pixelStorei(F.UNPACK_IMAGE_HEIGHT,We.height),Ie.pixelStorei(F.UNPACK_SKIP_PIXELS,I),Ie.pixelStorei(F.UNPACK_SKIP_ROWS,V),Ie.pixelStorei(F.UNPACK_SKIP_IMAGES,ne);let Ot=x.isDataArrayTexture||x.isData3DTexture,Lt=G.isDataArrayTexture||G.isData3DTexture;if(x.isDepthTexture){let gt=ot.get(x),en=ot.get(G),sn=ot.get(gt.__renderTarget),Xt=ot.get(en.__renderTarget);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,sn.__webglFramebuffer),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let tn=0;tn<_;tn++)Ot&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.get(x).__webglTexture,Q,ne+tn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.get(G).__webglTexture,Pe,be+tn)),F.blitFramebuffer(I,V,I+$e,V+Fe,ie,we,ie+$e,we+Fe,F.DEPTH_BUFFER_BIT,F.NEAREST);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Q!==0||x.isRenderTargetTexture||ot.has(x)){let gt=ot.get(x),en=ot.get(G);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,C),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let sn=0;sn<_;sn++)Ot?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gt.__webglTexture,Q,ne+sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,Q),Lt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,en.__webglTexture,Pe,be+sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,en.__webglTexture,Pe),Q!==0?F.blitFramebuffer(I,V,I+$e,V+Fe,ie,we,ie+$e,we+Fe,F.COLOR_BUFFER_BIT,F.NEAREST):Lt?F.copyTexSubImage3D(Te,Pe,ie,we,be+sn,I,V,$e,Fe):F.copyTexSubImage2D(Te,Pe,ie,we,I,V,$e,Fe);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Lt?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(Te,Pe,ie,we,be,$e,Fe,_,rt,ht,We.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,Pe,ie,we,be,$e,Fe,_,rt,We.data):F.texSubImage3D(Te,Pe,ie,we,be,$e,Fe,_,rt,ht,We):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pe,ie,we,$e,Fe,rt,ht,We.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pe,ie,we,We.width,We.height,rt,We.data):F.texSubImage2D(F.TEXTURE_2D,Pe,ie,we,$e,Fe,rt,ht,We);Ie.pixelStorei(F.UNPACK_ROW_LENGTH,Jt),Ie.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Je),Ie.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),Ie.pixelStorei(F.UNPACK_SKIP_ROWS,Gt),Ie.pixelStorei(F.UNPACK_SKIP_IMAGES,Vt),Pe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),Ie.unbindTexture()},this.initRenderTarget=function(x){ot.get(x).__webglFramebuffer===void 0&&st.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?st.setTextureCube(x,0):x.isData3DTexture?st.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?st.setTexture2DArray(x,0):st.setTexture2D(x,0),Ie.unbindTexture()},this.resetState=function(){K=0,Z=0,le=null,Ie.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}};var Mo=[-4,-34.5],fr=[[-10.6,-34.5],[2.6,-44],[-7.8,-30.8],[-1,-30.2],[-9.6,-44],[2,-31.5]],ap=[.75,1.5,2.6,1.05,1.9,3.5],Au=.4,aa=30,D1=.75,Ec=1.9,hp=.5,xu=20,up=.0045,op=i=>fr.reduce((e,t)=>e+t[i],0)/6,lp=fr.map(i=>[(op(0)-i[0])/aa,(op(1)-i[1])/aa]),fp=(i,e,t)=>-D1*Math.exp(-((e-i[0])**2+(t-i[1])**2)/(2*Ec*Ec)),I1=(i,e)=>hp*(Math.hypot(e-Mo[1],xu)-xu)+up*(i-Mo[0])**2,_u=(i,e)=>I1(i,e)+fr.reduce((t,n)=>t+fp(n,i,e),0);function cp(i,e,t){let n=fr[i],s=6*fp(n,e,t)/(Ec*Ec);return[2*up*(e-Mo[0])+lp[i][0]-s*(e-n[0]),hp*(t-Mo[1])/Math.hypot(t-Mo[1],xu)+lp[i][1]-s*(t-n[1])]}function dp(i,e=[3,-100]){let t=11,n=()=>(t=t*16807%2147483647)/2147483647,s=fr.map(()=>e.slice()),r=fr.map(()=>[]),a=[{t:0,p:e.slice(),i:-1}],o=e.slice(),l=fr.map((c,h)=>{let d=cp(h,...o);return{i:h,t0:0,t1:ap[h]*(.7+.3*n()),to:[o[0]-aa*d[0],o[1]-aa*d[1]]}});for(;;){let c=l.reduce((f,g)=>g.t1<f.t1?g:f);if(c.t1>i)break;let{i:h}=c,d=s[h];r[h].push({t0:c.t0,t1:c.t1,a:d.slice(),b:c.to.slice()}),o=[o[0]+(c.to[0]-d[0])/6,o[1]+(c.to[1]-d[1])/6],s[h]=c.to,a.push({t:c.t1+Au/2,p:o.slice(),i:h});let u=cp(h,...o);c.t0=c.t1+Au,c.t1=c.t0+ap[h]*(.85+.3*n()),c.to=[o[0]-aa*u[0],o[1]-aa*u[1]]}return{rides:r,shared:a,link:Au}}function kn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new $t;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=pp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let A=0;A<a[h].length;++A)f.push(a[h][A][u]);let g=pp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function pp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new nn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let A=h.getComponent(u,g);o.setComponent(u+d,g,A)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var fi=16774114,B1=15904908,L1=15237226,wo=2760236,mp=16751150;function Ze(i,e,{tint:t=0,at:n=[0,0,0],rot:s=[0,0,0],scale:r=[1,1,1],yaw:a=0}={}){let o=i.index?i.toNonIndexed():i,l=new zt().compose(new O(...n),new dn().setFromEuler(new xi(...s)),new O(...r));o.applyMatrix4(l),a&&o.applyMatrix4(new zt().makeRotationY(a));let c=o.attributes.position.count,h=new Mt(e);return o.deleteAttribute("uv"),o.setAttribute("color",new Et(Float32Array.from({length:c*3},(d,u)=>[h.r,h.g,h.b][u%3]),3)),o.setAttribute("tint",new Et(new Float32Array(c).fill(t),1)),o}var Gn=(i,e=22,t=16)=>new Hi(i,e,t),F1=i=>new no(i.map(e=>new Ge(...e)),28),Ap=(i,e,t)=>new ir(new js(new O(...i),new O(...e)),1,t,12);function N1(){let t=new Ps;t.absellipse(.5-.115,0,.115,.115,-Math.PI/2,Math.PI/2),t.absellipse(-.5+.115,0,.115,.115,Math.PI/2,Math.PI*1.5);let n=new nr(t,{depth:.022,bevelEnabled:!0,bevelSize:.01,bevelThickness:.008,bevelSegments:2,curveSegments:14,steps:1});n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)+1.5*Math.max(0,Math.abs(s.getX(r))-.3)**2);return n.computeVertexNormals(),n}var Kn=(i,e=1,t=0,n=0,s=0)=>{let r=i.attributes.position,a=new Float32Array(r.count*4);for(let o=0;o<r.count;o++)a.set([typeof e=="function"?e(r.getY(o)):e,t,n,s],o*4);return i.setAttribute("limb",new Et(a,4)),i},gp=(i,e,t)=>new ir(new js(new O(...i),new O(...e)),6,t,8);function U1(i){let e=new Yr([[0,0,0],[0,.13,-.012],[0,.27*i,-.05],[0,.385*i,-.125*i],[0,.44*i,-.225*i]].map(r=>new O(...r))),t=new ir(e,18,1,16),n=t.attributes.position,s=new O;for(let r=0;r<=18;r++){let a=r/18;e.getPointAt(a,s);let o=.146*Math.pow(1-a,.8)+.012;for(let l=0;l<=16;l++){let c=r*17+l;n.setXYZ(c,s.x+(n.getX(c)-s.x)*o,s.y+(n.getY(c)-s.y)*o,s.z+(n.getZ(c)-s.z)*o)}}return t.computeVertexNormals(),[t,[s.x,s.y+.735,s.z]]}var O1=.5,z1=1.02;function xp({left:i=!1,belly:e=1,long:t=1,beard:n=1,braid:s=!1,eyes:r=!1,pack:a=!1,mitt:o=1,lens:l=mp}={}){let c=(A,p,m={})=>Ze(A,p,{yaw:O1,...m}),h=(A,p,m={},w=0)=>Kn(Ze(A,p,{yaw:z1,...m}),1,1,0,w),[d,u]=U1(t),f=(A=11,p=8)=>[A,p],g=kn([Kn(Ze(N1(),fi,{tint:.82,at:[0,.012,0]}),0),...[-.17,.17].flatMap(A=>[Kn(Ze(Gn(.075,...f()),wo,{at:[A,.085,.012],scale:[.95,.78,1.45]}),0),Kn(Ze(new oi(.035,.02,.17),l,{at:[A,.105,.02]}),0),Kn(Ze(gp([A,.11,0],[A*.55,.27,0],.066),wo),p=>In.smoothstep(p,.1,.27))]),Kn(c(F1([[0,.2],[.13,.205],[.195,.25],[.212,.32],[.195,.41],[.15,.5],[.09,.56],[0,.575]]),fi,{tint:1,scale:[e,1,e]})),Kn(c(new Wi(.206*e,.022,6,24),wo,{rot:[Math.PI/2,0,0],at:[0,.315,0]})),Kn(c(new oi(.07,.06,.03),mp,{at:[0,.315,.215*e]})),...a?[Kn(c(Gn(1,...f()),8010530,{at:[0,.4,-.21],scale:[.13,.15,.09]})),Kn(c(Gn(1,...f()),15319178,{at:[0,.5,-.22],scale:[.12,.045,.05]}))]:[],...[-1,1].flatMap(A=>[Kn(c(gp([A*.15,.47,0],[A*.33,.43,.06],.056),fi,{tint:1}),1,0,A),Kn(c(Gn(.056,...f()),fi,{tint:1,at:[A*.33,.43,.06]}),1,0,A),Kn(c(Gn(.066*o,...f()),fi,{at:[A*.385,.425,.08]}),1,0,A)]),h(Gn(.145,16,12),B1,{at:[0,.64,.01]}),h(Gn(1,18,12),fi,{at:[0,.545,.092],scale:[.135,.175*Math.sqrt(n),.088]}),...s?[0,1,2].map(A=>h(Gn(.052-.009*A,...f()),A%2?16769728:fi,{at:[0,.425-.062*A,.15-.004*A]})):[h(Gn(1,14,10),fi,{at:[0,.545-.115*n,.135],scale:[.075,.12*n,.05],rot:[-.25,0,0]})],...[-1,1].map(A=>h(Gn(1,...f()),fi,{at:[A*.055,.607,.15],scale:[.066,.03,.035],rot:[0,0,-A*.35]})),h(Gn(.048,...f()),L1,{at:[0,.64,.172]}),...r?[-1,1].flatMap(A=>[h(Gn(.04,...f()),16777215,{at:[A*.052,.692,.128]}),h(Gn(.017,10,8),wo,{at:[A*.05,.69,.164]})]):[h(Gn(1,16,10),wo,{at:[0,.692,.052],scale:[.138,.05,.112]}),h(Gn(1,16,10),l,{at:[0,.692,.082],scale:[.108,.036,.094]})],h(new Wi(.152,.04,9,22),fi,{rot:[Math.PI/2-.1,0,0],at:[0,.742,0]}),h(d,fi,{tint:1,at:[0,.735,0]},1),h(Gn(.04,...f()),fi,{at:[u[0],u[1]+.003,u[2]-.007]},1),Kn(c(new Wi(.115,.036,8,18),fi,{tint:.35,rot:[Math.PI/2+.12,0,0],at:[0,.545,.005]}))]);if(i){g.scale(1,1,-1);let A=g.attributes;for(let p of Object.keys(A)){let m=A[p],w=m.itemSize;for(let E=0;E<m.count;E+=3)for(let y=0;y<w;y++){let T=m.array,b=(E+1)*w+y,v=(E+2)*w+y,M=T[b];T[b]=T[v],T[v]=M}}}return g}var vp=`attribute vec3 color;attribute float tint;attribute vec4 limb;uniform vec3 up,tip;uniform vec4 pose,arms;uniform float side,nod;
  vec3 turn(vec3 v,vec3 k,float a){float c=cos(a);return v*c+cross(k,v)*sin(a)+k*dot(k,v)*(1.-c);}
  void ride(out vec3 p,out vec3 n){ p=position;n=normal; float w=limb.x, C=cos(.5), S=sin(.5); vec3 X=vec3(C,0.,-S*side), Z=vec3(S,0.,C*side), Y=vec3(0.,1.,0.);
    if(limb.z!=0.){ vec3 D=X*limb.z, o=D*.15+vec3(0.,.47,0.), k=cross(D,Y), m=cross(D,Z); float f=step(0.,limb.z), a=mix(arms.y,arms.x,f), b=mix(arms.w,arms.z,f); p=turn(turn(p-o,m,b),k,a)+o; n=turn(turn(n,m,b),k,a); }
    if(limb.y>.5){ vec3 o=vec3(0.,.56,0.), F=vec3(sin(1.02),0.,cos(1.02)*side), k=cross(F,-Y); p=turn(p-o,k,nod); n=turn(n,k,nod); p=turn(p,Y,pose.w)+o; n=turn(n,Y,pose.w); }
    float b=max(0.,p.y-.76)*limb.w; float h=length(tip.xz); if(b>0.&&h>.001){ vec3 e=vec3(tip.x,0.,tip.z)/h; float R=1./(1.75*h), a=min(b/R,1.9), r=dot(p,e); vec3 o=p-e*r; o.y=.76+tip.y*b*.35; p=o+e*(R-(R-r)*cos(a))+Y*(R-r)*sin(a); n=turn(n,cross(Y,e),a); } // the hat bends along an arc and keeps its length
    
    float t=pose.z*w*smoothstep(.2,.45,position.y); p=turn(p,Y,t); n=turn(n,Y,t);
    float f=pose.y*.40*w*smoothstep(.2,.34,position.y); vec3 k=cross(Y,Z), o=vec3(0.,.26,0.); p=turn(p-o,k,f)+o; n=turn(n,k,f);
    p+=w*(Y*(.07-.15*pose.y)-Z*pose.y*.07)+Z*pose.y*.40*w*(1.-w);
    vec3 e=vec3(0.,0.,.115*clamp(pose.x*8.,-1.,1.)), c=cross(Y,up); float q=1./(1.+up.y);
    vec3 a=turn(p-e,vec3(1.,0.,0.),pose.x)+e, na=turn(n,vec3(1.,0.,0.),pose.x), d=p-e; d+=cross(c,d)+cross(c,cross(c,d))*q; vec3 nd=n+cross(c,n)+cross(c,cross(c,n))*q;
    p=mix(a,d+e,w); n=normalize(mix(na,nd,w)); }`,_p=`varying vec3 k,n,w;varying float day;uniform float show;uniform vec4 pt;void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=SUN; if(!gl_FrontFacing) N=-N; float d=dot(N,L)*.5+.5, r=pow(1.-max(0.,dot(N,V)),3.), s=smoothstep(.30,.86,d)*(.35+.65*day);
    vec3 c=k*mix(vec3(.40,.24,.46),vec3(1.26,1.09,.94),s); c+=k*vec3(.34,.18,.28)*max(0.,-N.y)*.8; c+=vec3(1.,.62,.46)*r*(.12+.55*day)*smoothstep(.35,.85,d); c+=vec3(.34,.30,.26)*day*pow(max(0.,dot(reflect(-L,N),V)),28.);
    vec3 g=pt.xyz-w; float a=dot(g,g); c+=(k*.8+.2)*vec3(1.,.10,.36)*pt.w*max(0.,dot(N,g)/sqrt(a)+.35)*1.3/(1.+a*.10); gl_FragColor=vec4(c,show); }`;function yp(i,e,t,n,s){let r={c:{value:new Mt(i)},up:{value:new O(0,1,0)},tip:{value:new O},pose:{value:new St},arms:{value:new St},side:{value:e?-1:1},nod:{value:0},show:{value:1},foot:{value:new O},flat_:{value:new O(0,1,0)}},a={...t,...r};return{uniforms:r,skin:new xt({transparent:!0,uniforms:a,vertexShader:`${n}${vp}uniform vec3 c;varying vec3 k,n,w;varying float day;void main(){vec3 p,m;ride(p,m);k=mix(color,c,tint);n=normalize(mat3(modelMatrix)*m);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:s(n+_p)}),shade:new xt({...Tc,uniforms:a,vertexShader:`${n}${vp}uniform vec3 foot,flat_;varying vec3 w;varying float up_;void main(){vec3 p,m;ride(p,m);vec3 q=(modelMatrix*vec4(p,1.)).xyz;up_=dot(q-foot,flat_);w=q-SUN*(up_/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:s(n+"varying vec3 w;varying float up_;uniform float show;void main(){gl_FragColor=vec4(mix(vec3(1.),dark(w),show*(1.-smoothstep(1.,6.5,up_)*.45)),1.);}")})}}var Tc={blending:rr,blendEquation:Ll,blendSrc:fs,blendDst:fs,depthTest:!1,depthWrite:!1,transparent:!0,side:an},Mp=(i,e,t)=>new xt({transparent:!0,side:an,uniforms:{...i,show:{value:1}},vertexShader:`${e}attribute vec3 color;varying vec3 k,n,w;varying float day;void main(){k=color;n=normal;w=position;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:t(e+_p)});var{smoothstep:Bi,clamp:pn}=In,Bn=(i,e,t)=>i+(e-i)*t,cn=(()=>{let i=23;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),ms=(i,e,t)=>new O(i,e,t),k1=ms(1,1,1),Mi=Math.PI*2,mr=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),yi=(i,e)=>{if(i<=e[0])return e[1];for(let t=2;t<e.length;t+=2)if(i<e[t])return Bn(e[t-1],e[t+1],Bi(i,e[t-2],e[t]));return e.at(-1)},gs=-4,Tn=38,Rp=16752262,Bu=20.6,Mn=2824243,jn=16774114,fa=15903036,Dp=15742335,da=1778496,Rc=1226144,pi=14274518,mi=12.6,G1=2.1,Dc=mi+2.7,Li=Dc+1.1,qn=25,Du=34.2,Ln=-1,un=-2,Ic=-3,yu=-4,V1=64,H1=65,wp=66,Sp=67,Ip=68,W1=69,X1=70,Us=ms(-.17,.45,-1).normalize(),pr=[-31,-64,60],Q1=i=>i.toArray().map(e=>e.toFixed(4)).join(),Bp=`uniform float time,plain;uniform sampler2D nz;const vec3 S=vec3(${Q1(Us)});
  float hash(float n){return fract(sin(n*91.7)*4375.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float ns(vec2 p){vec2 i=floor(p),f=p-i;return texture2D(nz,(i+f*f*(3.-2.*f)+.5)/128.).r;}
  vec3 rim(float a){return mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a));}
  vec3 haze(vec3 c,vec3 w){ float d=length(w-cameraPosition); return mix(c,rim((w.x-cameraPosition.x)/max(8.,cameraPosition.z-w.z)),smoothstep(34.,120.,d)*.92); }
  // what a shiny surface sees: the evening sky, the glow round the light, and the glitter path under the disc
  vec3 sky(vec3 d,float sun){ float s=max(0.,dot(d,S)); vec3 c=mix(rim(d.x/(.35+abs(d.z))),vec3(.80,.30,.52),smoothstep(0.,.75,d.y)); if(d.y<0.) c=mix(c,vec3(.55,.05,.20),smoothstep(0.,-.25,d.y));
    float p=d.z<0.?d.x/-d.z+.10:9.; c=mix(c,vec3(dot(c,vec3(.4,.4,.2)))*vec3(1.05,.95,1.),.30); return c+sun*(vec3(1.,.72,.36)*(pow(s,420.)*7.+pow(s,30.)*.75)+vec3(1.,.62,.30)*exp(-p*p*70.)*exp(-max(d.y,0.)*4.)*.7); }`,Lp=`${Bp} uniform highp sampler2DShadow s0,s1; uniform mat4 m0,m1; uniform sampler2D lm; uniform float lk;
  float look(highp sampler2DShadow m,vec3 u,float r){ if(any(lessThan(u,vec3(.002)))||any(greaterThan(u,vec3(.998)))) return 1.; if(plain>.5) return texture(m,u); return (texture(m,u)+texture(m,u+vec3(r,.35*r,0.))+texture(m,u+vec3(-.8*r,.7*r,0.))+texture(m,u+vec3(-.2*r,-r,0.)))*.25; }
  float fixed_(vec3 w){ return look(s0,(m0*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.0012),.0009); }
  float moving(vec3 w){ return look(s1,(m1*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.002),.0016); }
  float cloud(vec2 p){ if(plain>.5) return .85; return mix(.66,1.,smoothstep(.30,.62,ns(p*.055+vec2(time*.035,-time*.012))*.75+ns(p*.13+vec2(time*.05,3.))*.25)); }
  vec2 baked(vec2 p){ vec2 u=(p-vec2(${pr[0]}.,${pr[1]}.))/${pr[2]}.; vec2 e=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(0.),vec2(.04),1.-u); return texture2D(lm,u).rg*lk*e.x*e.y; } // how much of the sun and of the sky is hidden
  vec3 lit(vec3 k,vec3 N,float sun,float ao){ vec3 a=mix(vec3(.46,.12,.26),vec3(.40,.34,.56),N.y*.5+.5)+vec3(.46,.44,.44)*max(0.,N.z); return k*(a*ao+vec3(2.75,1.62,.86)*max(0.,dot(N,S))*sun); }
  // everything that lies flat on the board
  vec3 flat_(vec3 k,vec3 N,vec3 w,float shine,float metal){ vec2 b=baked(w.xz); float hi=smoothstep(.16,.20,w.y-(${gs}.)), sun=mix(1.-b.x,hi>0.?fixed_(w+vec3(0,.05,0)):1.,hi)*moving(w)*cloud(w.xz), ao=1.-b.y*.9*(1.-hi); vec3 V=normalize(cameraPosition-w), R=reflect(-V,N); float F=.04+.96*pow(1.-max(0.,dot(N,V)),4.);
    return mix(lit(k,N,sun,ao)+sky(R,sun)*F*shine*ao*(.45+.55*sun),k*(sky(R,sun)*(.50+.70*sun)*1.35+vec3(.06)+vec3(1.6,1.2,.7)*max(0.,dot(N,S))*sun)*ao,metal); }`,q1="varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",Mu=(i,e,t)=>{let n=new yn(e,t||e,{depthTexture:new Ri(e,t||e,ui)});return n.depthTexture.compareFunction=vo,n.depthTexture.minFilter=n.depthTexture.magFilter=_n,n.depthTexture.name=i,n},wu=(i,e,t,n)=>{let s=new us(-t,t,n,-n,1,260);return s.position.copy(e).addScaledVector(i,130),s.up.set(0,1,0),Math.abs(i.y)>.99&&s.up.set(0,0,-1),s.lookAt(e),s.updateMatrixWorld(!0),s},Su=i=>new zt().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),pa=new Vi(Uint8Array.from({length:16384},()=>cn(0,256)),128,128,ia);pa.wrapS=pa.wrapT=Ts;pa.magFilter=pa.minFilter=_n;pa.needsUpdate=!0;var di={time:{value:0},nz:{value:pa},plain:{value:0},s0:{value:null},s1:{value:null},m0:{value:new zt},m1:{value:new zt},lm:{value:null},lk:{value:0}},oa=(i={},e=!1)=>new xt({uniforms:{...di,pw:{value:99},fl:{value:new O(.66,.64,7)},warn:{value:0},dim:{value:0},idle:{value:0},...i},defines:e?{CAB:1}:{},vertexShader:`attribute vec3 color;attribute float tint;varying vec3 k,n,w,o;varying float l;varying vec4 lamp;
    #ifdef CAB
    attribute vec4 ia;attribute vec4 ib;
    #endif
    void main(){ k=color;l=tint;o=position;lamp=vec4(0.); vec3 p=position,q=normal; mat4 M=modelMatrix;
    #ifdef CAB
      lamp=ia; float c,s; if(l<-3.5){ vec2 a=vec2(sign(p.x)*.46,.18); c=cos(ib.x/.18);s=sin(ib.x/.18); p.xy-=a; p.xy=vec2(p.x*c+p.y*s,p.y*c-p.x*s); q.xy=vec2(q.x*c+q.y*s,q.y*c-q.x*s); if(a.x>0.){ c=cos(ib.y);s=sin(ib.y); float z=sign(p.z)*.33; p.z-=z; p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); p.z+=z; q.xz=vec2(q.x*c+q.z*s,q.z*c-q.x*s); } p.xy+=a; }
      else { c=cos(ib.z);s=sin(ib.z); p.y-=.2; p.xy=vec2(p.x*c-p.y*s,p.y*c+p.x*s); q.xy=vec2(q.x*c-q.y*s,q.y*c+q.x*s); c=cos(ib.w);s=sin(ib.w); p.yz=vec2(p.y*c-p.z*s,p.z*c+p.y*s); q.yz=vec2(q.y*c-q.z*s,q.z*c+q.y*s); p.y+=.2; }
      M=modelMatrix*instanceMatrix;
    #endif
      n=normalize(mat3(M)*q); vec4 g=M*vec4(p,1.); w=g.xyz; gl_Position=projectionMatrix*viewMatrix*g; }`,fragmentShader:mr(`${Lp} varying vec3 k,n,w,o;varying float l;varying vec4 lamp;uniform float pw,warn,idle,dim;uniform vec3 fl;
    void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),R=reflect(-V,N); float h=w.y-(${gs}.), F=pow(1.-max(0.,dot(N,V)),4.);
      float sun=fixed_(w+N*.10)*cloud(w.xz); 
    #ifndef CAB
      sun*=moving(w+N*.10);
    #endif
      float ao=1.-baked(w.xz+N.xz*.32).y*.92*(1.-smoothstep(0.,1.5,h)); vec3 c;
      if(l<.5){ c=lit(k,N,sun,ao);
        if(l<-.5&&l>-1.5){ vec3 m=sky(R,sun); c=k*(mix(m,vec3(dot(m,vec3(.45,.35,.2))),.6)*(.85+.45*N.y)*1.25+vec3(.16,.10,.12)+vec3(1.,.8,.5)*max(0.,dot(N,S))*sun)*ao; }
        else if(l<-2.5&&l>-3.5) c=k*.35+sky(R,sun)*(.07+F*.8);
        else c+=sky(R,sun)*(F*.40+(l<-1.5?.028:.006))*ao;
        c+=vec3(1.,.58,.30)*pow(1.-max(0.,dot(N,V)),2.5)*smoothstep(-.25,.7,dot(N,S))*sun*.55; } // the light behind draws a line round everything
      else if(l<61.){ float id=l-1.,f=floor(id+.01),x=fract(o.x*8.7+id),y=(o.y-fl.x-f*fl.y)/.135, go=pw-f, on=smoothstep(0.,.25,go); if(go<1.1) on*=step(.42,hash(floor(time*19.)+id*7.)); // a tube flickers when it starts or dies
        float q=hash(id*3.1+fl.z), t=time/(8.+q*13.)+q*9., a=hash(floor(t)+id*5.),b=hash(floor(t)+1.+id*5.), v=mix(a,b,smoothstep(.93,1.,fract(t))); v=v<.13?.14:.90+.42*v; // people and jobs come and go
        vec3 off=vec3(.018,.016,.05)+sky(R,sun)*(.07+F*.5), in_=mix(vec3(1.05,.62,.20),vec3(1.1,.90,.50),q)*v*(1.12-.34*smoothstep(.9,-.9,y)); float rack=smoothstep(-.02,-.10,y)*step(.10,fract(o.x*4.35+id)), led=step(.55,x)*step(x,.80)*step(abs(y+.42),.13); in_=mix(mix(off*1.6,in_,smoothstep(.2,.5,v)),in_*vec3(.62,.50,.46),rack*.6); in_+=vec3(.10,.95,.62)*led*.8*step(.45,hash(floor(time*(2.+q*5.))+floor(o.x*8.7+id)*11.)); // racks with their lamps
        off+=idle*vec3(.10,1.,.62)*step(.55,x)*step(x,.80)*step(abs(y+.42),.15)*(.25+.75*smoothstep(.2,1.,sin(time*2.1-f*.9+q*1.2)))*.9; c=mix(off,in_+sky(R,sun)*F*.25,on); }
      else if(l<64.5) c=mix(vec3(.55,.50,.45),vec3(1.5,1.35,1.),.9);
      else if(l<65.5) c=mix(k*.55+sky(R,sun)*.06,vec3(2.2,.16,.10),lamp.x);
      else if(l<66.5) c=mix(k*.6,vec3(2.,.80,.05),lamp.y); else if(l<67.5) c=mix(k*.6,vec3(2.,.80,.05),lamp.z);
      else if(l<68.5) c=vec3(1.25,1.0,.62);
      else if(l<69.5){ float on=smoothstep(.0,.5,pw)*(pw<1.?step(.4,hash(floor(time*17.))):1.); c=mix(vec3(.03,.02,.05)+vec3(.05,.03,.06)*step(.5,fract(o.y*7.))+sky(R,sun)*.05,mix(vec3(1.,.46,.12),vec3(1.25,.98,.58),smoothstep(0.,1.5,o.y)),on); }
      else c=mix(vec3(.30,.03,.04),vec3(2.4,.18,.12),warn);
      c*=1.-.55*dim*step(l,69.5); c+=k*vec3(1.6,.05,.04)*warn*exp(-length(o.xy-vec2(2.18,5.6))*.9)*.5;
      gl_FragColor=vec4(haze(c,w),1.); }`)}),Fp=new Vi(new Uint8Array([255,255,255,255]),1,1);Fp.needsUpdate=!0;var So=(i,{c:e=16777215,shine:t=.6,metal:n=0,map:s,...r}={})=>new xt({side:an,transparent:!!s,depthWrite:!s,uniforms:{...di,kind:{value:i},c:{value:new Mt(e)},shine:{value:t},metal:{value:n},map:{value:s||Fp},head:{value:1e4},from:{value:-1},hot:{value:0},skip:{value:new Ge(-9,-9)},...r},vertexShader:`attribute vec2 a;attribute float e;varying vec3 w,n;varying vec2 v,u;varying float q;uniform float head;uniform int kind;
    void main(){ v=uv;u=a;q=e;n=normal; vec3 p=position; if(kind>2) p.y*=smoothstep(head+.02,head-.7,a.x); w=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:mr(`${Lp} varying vec3 w,n;varying vec2 v,u;varying float q;uniform int kind;uniform vec3 c;uniform float shine,metal,head,from,hot;uniform vec2 skip;uniform sampler2D map;
    void main(){ vec3 N=vec3(0.,1.,0.), k=c, add=vec3(0.); float a=1., sh=shine, me=metal, d=length(w-cameraPosition), near=plain<.5?1.-smoothstep(12.,34.,d):0., e=fwidth(u.y);
      if(kind==0){ a=texture2D(map,v).a; if(a<.02) discard; }
      else if(kind==1){ k=mix(vec3(.50,.022,.19),vec3(.66,.060,.17),smoothstep(-16.,12.,w.x)); vec2 g=w.xz/1.5, f=abs(fract(g)-.5), s=fwidth(g); float l=max(1.-smoothstep(0.,s.x*1.2,.5-f.x),1.-smoothstep(0.,s.y*1.2,.5-f.y)); k*=1.+.14*l*(1.-smoothstep(.15,.5,max(s.x,s.y))); k*=1.+(ns(w.xz*.7)-.5)*.10;
        float weave=sin(w.x*56.5)*sin(w.z*56.5)*.012; N=normalize(vec3(((ns(w.xz*2.1)-.5)*.035+weave)*near,1.,((ns(w.xz*2.1+9.)-.5)*.035+weave)*near)); } // the glass cloth under the varnish
      else if(kind==2){ N=normalize(n); float p=smoothstep(56.5,59.9,fract((u.x-time*7.+q)/60.)*60.); add=vec3(1.5,1.05,.45)*p*p; }
      else { float edge=head-.10*sin(u.y*9.)*hot; if(u.x<from||u.x>edge) discard; N=normalize(n);
        if(kind==3){ float s=ns(vec2(u.x*1.3,u.y*60.)); N=normalize(N+vec3((s-.5)*.10,0.,(ns(vec2(u.x*3.,u.y*40.+9.))-.5)*.10)); vec2 q2=w.xz*24.,i2=floor(q2); float g=step(.991,h2(i2))*(1.-smoothstep(.15,.5,length(fract(q2)-.5))); add=vec3(2.,1.5,.8)*g*smoothstep(.5,1.,sin(time*1.3+h2(i2+3.)*40.+cameraPosition.x*9.))*near; }
        else { float x=abs(u.y), l=abs(fract(u.x/1.5)-.5), s=e*.8; bool open=u.x>skip.x&&u.x<skip.y; k=vec3(.050,.022,.074)*(1.+(ns(w.xz*14.)-.5)*.22+(ns(w.xz*1.1)-.5)*.35); k*=1.-.22*(1.-smoothstep(.05,.13,abs(abs(x-.5)-.31))); // the wheels polish two tracks in each lane
          float paint=open?0.:(1.-smoothstep(.045,.045+s,x))*smoothstep(.27,.25,l); paint=max(paint,(1.-smoothstep(.016,.016+s,abs(x-.90)))*.55*(open&&(shine>.41||u.y<0.)?0.:1.)); k=mix(k,vec3(.95,.80,.62)*(.8+.2*ns(w.xz*9.)),paint); N=normalize(N+vec3(ns(w.xz*11.)-.5,0.,ns(w.xz*11.+5.)-.5)*.10); } }
      vec3 o=flat_(k,N,w,sh,me)+add; if(hot>0.) o=mix(o,vec3(1.7,.60,.10)+vec3(.5,.35,.1)*ns(w.xz*7.+time),clamp(hot*exp(-(head-u.x)*.75),0.,.92)); gl_FragColor=vec4(haze(o,w),a); }`)}),Zt=(i,e,t)=>new oi(i,e,t),mn=(i,e,t,n=24)=>new hs(i,e,t,n);function Yn(i,e,t,n,s=.04){let r=new Ps,a=i/2-n,o=t/2-n;n=Math.max(.02,n-s+.04),r.absarc(a,o,n,0,Math.PI/2),r.absarc(-a,o,n,Math.PI/2,Math.PI),r.absarc(-a,-o,n,Math.PI,Math.PI*1.5),r.absarc(a,-o,n,Math.PI*1.5,Mi);let l=new nr(r,{depth:e-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2,curveSegments:5});return l.rotateX(-Math.PI/2),l.translate(0,s,0),l}var Np=(i,e,t,n,s=1)=>[Ze(Zt(.34*s,.1*s,.26*s),fa,{tint:Ln,at:[i+n*.14*s,e,t]}),Ze(Zt(.1*s,e,.26*s),fa,{tint:Ln,at:[i+n*.28*s,e/2,t]}),Ze(Zt(.42*s,.1*s,.26*s),fa,{tint:Ln,at:[i+n*.46*s,.06*s,t]}),Ze(Zt(.62*s,.05*s,.4*s),pi,{tint:Ln,at:[i+n*.46*s,.03*s,t]})],Up=i=>i.rows||7,Op=i=>(i.h-.85)/(Up(i)-1);function Y1(i){let{w:e,h:t,d:n,body:s=3873880,trim:r=Dp}=i,a=[Ze(Yn(e,t,n,.22),s,{tint:un,at:[0,.3,0]}),Ze(Yn(e+.14,.2,n+.14,.24),r,{tint:un,at:[0,t+.22,0]}),Ze(Yn(e-.5,.1,n-.5,.12),Mn,{at:[0,t+.38,0]}),Ze(Yn(e+.12,.14,n+.12,.24),r,{tint:un,at:[0,.26,0]})],o=6;for(let d of[-1,1])for(let u=0;u<o;u++)a.push(...Np(d*e/2,.86,(u-(o-1)/2)*n/(o+.2),d));let l=6,c=Up(i),h=d=>(d-(l-1)/2)*e*.15;for(let d=0;d<c;d++){let u=.66+d*Op(i);u>1.62&&a.push(Ze(Zt(e*.93,.035,.09),s,{tint:un,at:[0,u-.17,n/2+.045]}));for(let f=0;f<l;f++)(Math.abs(h(f))>1.2||u>1.62)&&a.push(Ze(Zt(e*.124,.27,.04),da,{tint:1+d+f/16,at:[h(f),u,n/2+.045]}))}a.push(Ze(Zt(2.24,1.34,.09),r,{tint:un,at:[0,.8,n/2+.03]}),Ze(Zt(2.02,1.2,.05),da,{at:[0,.72,n/2+.06],tint:W1}),Ze(Zt(2.5,.07,.42),r,{tint:un,at:[0,1.52,n/2+.2]}),Ze(Zt(.05,1.2,.06),r,{at:[0,.72,n/2+.07]}));for(let d of[-1,1])a.push(Ze(mn(.55,.62,.24),jn,{tint:un,at:[d*e*.24,t+.52,-.1]}),Ze(mn(.46,.46,.05),Mn,{at:[d*e*.24,t+.635,-.1]}));return a.push(Ze(Zt(.7,.34,.5),pi,{at:[0,t+.6,-n*.28]}),Ze(mn(.05,.05,.7,8),Mn,{at:[e*.42,t+.75,n*.3]}),Ze(mn(.13,.16,.26,14),13836602,{tint:X1,at:[e*.42,t+1.16,n*.3]}),Ze(mn(.1,.1,.02,16),jn,{at:[-e*.4,t+.43,n*.34]})),kn(a)}var Z1=()=>kn([0,1,2,3].map(i=>Ze(Zt(.86,.03,.13),jn,{tint:un,rot:[0,i*Math.PI/4,0]})).concat(Ze(mn(.1,.1,.07,12),Mn)));function J1(){let e=(t,n,s)=>Array.from({length:8},(r,a)=>Ze(Zt(.085,.07,.03),(a+s)%2?Mn:jn,{at:[-.3+a*.085,n,t*.402]}));return kn([Ze(Yn(1.5,.32,.74,.17,.06),16761876,{tint:un,at:[0,.2,0]}),Ze(Yn(.84,.31,.64,.15,.07),16761876,{tint:un,at:[-.08,.5,0]}),Ze(Zt(.66,.17,.735),da,{tint:Ic,at:[-.08,.65,0]}),Ze(Zt(.935,.17,.48),da,{tint:Ic,at:[-.08,.65,0]}),Ze(Zt(.28,.14,.2),jn,{at:[-.08,.87,0],tint:Ip}),Ze(Zt(1.36,.1,.66),Mn,{at:[0,.17,0]}),...[-1,1].map(t=>Ze(Zt(.07,.09,.7),pi,{tint:Ln,at:[t*.755,.24,0]})),...[-1,1].flatMap(t=>[...e(t,.44,0),...e(t,.37,1),Ze(Zt(.1,.06,.08),16761876,{tint:un,at:[.22,.6,t*.4]}),...[-.46,.46].flatMap(n=>[Ze(mn(.18,.18,.15,18),Mn,{tint:yu,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),Ze(mn(.1,.1,.165,14),pi,{tint:yu,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),Ze(Zt(.17,.045,.17),Mn,{tint:yu,at:[n,.18,t*.33]})]),Ze(Zt(.05,.11,.17),jn,{at:[.78,.39,t*.23],tint:V1}),Ze(Zt(.05,.11,.17),10228264,{at:[-.78,.39,t*.23],tint:H1}),Ze(Zt(.055,.11,.07),14711312,{at:[-.776,.39,t*.345],tint:t<0?wp:Sp}),Ze(Zt(.055,.09,.06),14711312,{at:[.776,.39,t*.35],tint:t<0?wp:Sp})])])}var $1=()=>kn([-1,1].flatMap(i=>[Ze(Yn(2.1,.5,.42,.2),Mn,{at:[0,.02,i*.62]}),...[-.7,-.23,.23,.7].map(e=>Ze(mn(.15,.15,.46,14),jn,{at:[e,.27,i*.62],rot:[Math.PI/2,0,0]})),...Array.from({length:9},(e,t)=>Ze(Zt(.08,.04,.46),pi,{at:[-.84+t*.21,.525,i*.62]}))]).concat(Ze(mn(.42,.46,.16,20),Mn,{at:[0,.52,0]}))),K1=()=>kn([Ze(Yn(1.9,.62,1.25,.2,.07),Rc,{tint:un,at:[-.12,.58,0]}),Ze(Yn(.86,.95,.62,.12,.05),Rc,{tint:un,at:[.22,1.16,.3]}),Ze(Zt(.955,.54,.46),da,{tint:Ic,at:[.22,1.68,.3]}),Ze(Zt(.66,.54,.715),da,{tint:Ic,at:[.24,1.68,.3]}),Ze(Yn(.5,.3,1.16,.1),jn,{tint:un,at:[-.95,.86,0]}),Ze(mn(.07,.07,.5,10),Mn,{at:[-.55,1.4,-.35]}),Ze(mn(.1,.12,.16,12),16742943,{at:[.22,2.18,.3],tint:Ip}),...[0,1,2].map(i=>Ze(Zt(.3,.03,.03),Mn,{at:[-.55,1,.64]})).map((i,e)=>i.translate(0,-e*.09,0))]),bp=(i,e)=>Ze(Ap([0,0,0],[i,0,0],e),Rc,{tint:un}),Ep=i=>Ze(mn(i,i,.34,16),jn,{tint:un,rot:[Math.PI/2,0,0]}),j1=()=>kn([Ze(new hs(.34,.34,.66,16,1,!1,0,Math.PI),fa,{tint:Ln,rot:[Math.PI/2,0,0],at:[.2,-.06,0]}),...[-.24,-.08,.08,.24].map(i=>Ze(new qa(.055,.2,6),jn,{at:[-.02,-.42,i],rot:[0,0,Math.PI*.85]}))]),e_={can:i=>({r:.8,g:[Ze(mn(.54,.54,1.02),i,{tint:un,at:[0,.62,0]}),Ze(mn(.5,.54,.05),i,{tint:un,at:[0,1.155,0]}),Ze(mn(.5,.5,.04),pi,{tint:Ln,at:[0,1.185,0]}),Ze(mn(.505,.54,.07),i,{tint:un,at:[0,.08,0]}),...[0,1].map(e=>Ze(Zt(.72,.012,.05),Mn,{at:[0,1.208,0],rot:[0,Math.PI/4+e*Math.PI/2,0]})),Ze(new hs(.545,.545,.98,8,1,!0,-.35,.7),jn,{at:[0,.62,0]}),...[.3,.56,.82].map(e=>Ze(Zt(.16,.05,.02),Mn,{at:[0,e+.06,.548]})),Ze(mn(.64,.66,.05),Mn,{at:[0,.025,0]})]}),res:()=>({r:.85,g:[Ze(Zt(.92,.3,.6),1905702,{tint:un,at:[0,.19,0]}),...[-1,1].flatMap(i=>[Ze(Zt(.2,.335,.62),pi,{tint:Ln,at:[i*.5,.19,0]}),Ze(new hs(.02,.16,.2,4,1,!1,Math.PI/4),pi,{tint:Ln,scale:[1,1,2.6],at:[i*.62,.1,0]})])]}),cap:()=>({r:.75,g:[Ze(Yn(.7,.4,.56,.06),13208154,{tint:un,at:[0,.03,0]}),...[-1,1].map(i=>Ze(Yn(.2,.44,.6,.05),pi,{tint:Ln,at:[i*.4,.02,0]}))]}),chip:()=>({r:1.5,g:[Ze(Yn(1.8,.42,1.8,.08),2167851,{tint:un,at:[0,.16,0]}),Ze(mn(.1,.1,.012,14),jn,{at:[-.66,.586,.66]}),...[-1,1].flatMap(i=>[-.6,-.2,.2,.6].flatMap(e=>Np(i*.9,.3,e,i,.62)))]}),xtal:()=>({r:1,g:[Ze(Yn(1.4,.4,.6,.29,.07),pi,{tint:Ln,at:[0,.06,0]}),Ze(Yn(1.56,.07,.76,.37,.02),pi,{tint:Ln,at:[0,.02,0]})]}),coil:()=>({r:.95,g:[Ze(new Wi(.46,.17,10,30),3107644,{rot:[Math.PI/2,0,0],at:[0,.27,0]}),...Array.from({length:17},(i,e)=>{let t=e/19*Mi+.5;return Ze(new Wi(.215,.042,6,12),14711354,{tint:Ln,rot:[0,-t,0],at:[Math.cos(t)*.46,.27,Math.sin(t)*.46]})})]})};function bo(i,e=.9){let t=i.map(s=>new Ge(...s)),n=[t[0].clone()];for(let s=1;s<t.length-1;s++){let r=t[s-1],a=t[s],o=t[s+1],l=Math.min(e,r.distanceTo(a)/2,a.distanceTo(o)/2),c=a.clone().lerp(r,l/r.distanceTo(a)),h=a.clone().lerp(o,l/a.distanceTo(o));for(let d=0;d<=8;d++){let u=d/8;n.push(new Ge(c.x*(1-u)**2+2*a.x*u*(1-u)+h.x*u*u,c.y*(1-u)**2+2*a.y*u*(1-u)+h.y*u*u))}}return n.push(t.at(-1).clone()),zp(n)}function zp(i){let e=[0];for(let s=1;s<i.length;s++)e.push(e[s-1]+i[s].distanceTo(i[s-1]));let t=e.at(-1),n=s=>{s=pn(s,0,t);let r=1,a=e.length-1;for(;r<a;){let l=r+a>>1;e[l]<s?r=l+1:a=l}let o=(s-e[r-1])/(e[r]-e[r-1]||1);return[Bn(i[r-1].x,i[r].x,o),Bn(i[r-1].y,i[r].y,o)]};return{out:i,at:e,len:t,pos:n,dir:(s,r=.35)=>{s=pn(s,r,t-r);let a=n(s-r),o=n(s+r);return Math.atan2(-(o[1]-a[1]),o[0]-a[0])}}}var kp=i=>i.map((e,t)=>{let n=i[Math.max(0,t-1)],s=i[Math.min(i.length-1,t+1)],r=t&&t<i.length-1,a=e.clone().sub(n).normalize(),o=s.clone().sub(e).normalize(),l=(r?a.clone().add(o):t?a:o).normalize(),c=1/Math.max(.5,r?l.dot(a):1);return[-l.y*c,l.x*c]}),bu=(i,e,t)=>{let n=kp(i.out),s=i.out.map((r,a)=>new Ge(r.x+n[a][0]*e,r.y+n[a][1]*e));return zp(t?s.reverse():s)};function Eu(i,e,t=[]){let n=[],s=[],r=[],a=[],o=[];i.forEach((c,h)=>{let d=kp(c.out);for(let u=0;u<e.length-1;u++){let[f,g]=e[u],[A,p]=e[u+1],m=Math.hypot(A-f,p-g),w=-(p-g)/m,E=(A-f)/m,y=n.length/3;c.out.forEach((T,b)=>{let[v,M]=d[b];for(let[z,B]of[e[u],e[u+1]])n.push(T.x+v*z,B,T.y+M*z),s.push(v*w,E,M*w),r.push(c.at[b],z),a.push(t[h]||0);b&&o.push(y+2*b-2,y+2*b-1,y+2*b,y+2*b,y+2*b-1,y+2*b+1)})}});let l=new $t().setAttribute("position",new Et(n,3)).setAttribute("normal",new Et(s,3)).setAttribute("a",new Et(r,2)).setAttribute("e",new Et(a,1));return l.setIndex(o),l}var Cc=1.5,Tp=4.7,Tu=2,t_=2.6,ua=9;function Cu({i,o:e,fi:t,fo:n},{every:s,seed:r=0,inside:a=3,fork:o=0,line:l=0}){let c=.03333333333333333,h={i,o:e,fi:t,fo:n},d={};for(let v in h)if(h[v]){let M=h[v],z=Math.ceil(M.len*4),B=Array.from({length:z+1},(L,W)=>{let D=W/4,C=Math.abs(M.dir(D+.45)-M.dir(D-.45))/.9,q=v==="i"||v==="fi"?M.len-D:D;return Math.min(Tp,Math.sqrt(1.9/Math.max(.02,C)),q<3.5?2.5:9)});for(let L=z-1;L>=0;L--)B[L]=Math.min(B[L],Math.sqrt(B[L+1]**2+2*1.7*.25));d[v]=L=>B[pn(Math.round(L*4),0,z)]}let u=(v,M,z)=>{let B=[1e9],L=Array.from({length:Math.ceil(M.len*5)},(W,D)=>M.pos(D/5));for(let W=z;W<v.len;W+=.2){let[D,C]=v.pos(W);L.forEach(([q,K],Z)=>{let le=Math.hypot(D-q,C-K);le<B[0]&&(B=[le,W,Z/5])})}return B},f=1e9,g=-1e9,A=0;if(t){let v=u(t,e,o-3);f=v[1],g=e.len-v[2];for(let M=n.len;M>0;M-=.1){let[z,B]=n.pos(M),L=n.len-M,[W,D]=e.pos(e.len-L);if(Math.hypot(z-W,B-D)>.12){A=L;break}}}let p=Math.round(Tn/s),m=[],w=[],E=[],y=Array.from({length:p},(v,M)=>(M+.5+.22*Math.sin(M*2.4+r))*s),T=[],b=0;for(let v=0;v<Tn*30*4;v++){let M=v*c,z=M%Tn,B=t&&z>mi+.25&&z<qn+.7,L=t&&z>mi+.25&&z<qn-1.2;for(;b<p*4&&y[b%p]+Tn*Math.floor(b/p)<=M;)T.push(0),b++;let W=(D,C)=>m.push({way:D,s:0,v:C,a:0,p:0,q:0,on:0,l:0,r:0,born:M,rec:[],roll:0});T.length&&!m.some(D=>(D.way==="i"||D.way==="fi")&&D.s<3)&&(T.pop(),W("i",Tp));for(let D of w)if(!D.gone&&D.at<=M&&!(D.way==="o"&&t&&z>mi-4&&z<qn+.7)&&!m.some(C=>C.way===D.way&&C.s<3)){D.gone=!0,W(D.way,1);break}for(let D of m){let C=h[D.way],q=D.way==="o"||D.way==="fo",K=C.len-D.s,Z=d[D.way](D.s+.3),le=1e9,te=0,ae=ze=>{ze-D.s-Cc/2<le&&ze>D.s&&(le=ze-D.s-Cc/2,te=D.v)};!q&&t&&(D.way==="i"&&L&&D.s<o-3.2&&(D.way="fi"),D.way==="fi"&&!L&&z>qn-1.2&&D.s<o-5&&(D.way="i"),D.s<o&&z>mi+.25&&z<Li&&(Z=Math.min(Z,2.7)),D.way==="fi"&&z>mi&&z<Li+.1&&D.s<o-2.8&&ae(o-1.95),D.way==="i"&&B&&D.s<l&&ae(l)),D.way==="fi"&&D.s<f-2.4&&m.some(ze=>{let J=h[ze.way].len-ze.s;return ze.way==="o"&&J>g-1.6&&J<g+2.2+(ze.v+1)*1.7})&&ae(f-1.75),D.way==="o"&&K>g+2.2&&m.some(ze=>ze.way==="fi"&&ze.s>f-2.2&&ze.s<f+2)&&ae(C.len-g-1.7),D.way==="fo"&&K>A+2&&m.some(ze=>{let J=h[ze.way].len-ze.s;return ze.way==="o"&&J>A-1.4&&J<A+2+ze.v*1.05})&&ae(C.len-A-1.1);for(let ze of m)if(ze!==D){let J=h[ze.way];if((ze.way==="o"||ze.way==="fo")!==q)continue;let De=ze.way===D.way,Ke=q?K-(J.len-ze.s):ze.s-D.s;if(Ke<=0||!De&&(q?J.len-ze.s>A+.4:ze.s>o+1.3||D.s>o+1.3))continue;Ke-Cc<le&&(le=Ke-Cc,te=D.v-ze.v)}let me=.75+Math.max(0,D.v*.85+D.v*te/(2*Math.sqrt(Tu*t_))),Me=pn(Tu*(1-(D.v/Math.max(.3,Z))**4-(le<900?(me/Math.max(.05,le))**2:0)),-6,Tu);D.a+=(Me-D.a)*.4}for(let D of m){let C=h[D.way],q=Math.max(0,D.v+D.a*c);D.a=(q-D.v)/c,D.s+=(D.v+q)/2*c,D.v=q,D.roll+=q*c,D.q+=((-D.a*.03-D.p)*150-D.q*11)*c,D.p+=D.q*c;let K=D.a<-.55||D.v<.12?1:0,Z=D.way==="i"&&B&&D.s>o&&D.v<1.2&&D.s>l-9;D.on+=(K-D.on)*.36,D.l+=((Z||D.way==="fi"&&D.s<o+2.6?1:0)-D.l)*.5,D.r+=((Z||D.way==="fo"&&C.len-D.s>A-1.5?1:0)-D.r)*.5;{let[le,te]=C.pos(D.s),ae=C.dir(D.s,.5),me=D.rec.length?D.rec.at(-ua+2):ae,Me=ae;for(;Me-me>Math.PI;)Me-=Mi;for(;Me-me<-Math.PI;)Me+=Mi;let ze=pn(C.dir(D.s+.7)-C.dir(D.s-.1),-.6,.6);D.rec.push(le,te,Me,D.on,D.l,D.r,D.p,D.roll,ze*D.v)}}for(let D=m.length;D--;){let C=m[D],q=h[C.way];C.s<q.len-.02||(m.splice(D,1),(C.way==="i"||C.way==="fi")&&w.push({way:C.way==="i"?"o":"fo",at:M+a}),C.born>=Tn*2&&C.born<Tn*3&&E.push(C))}}return E.map(v=>({fresh:v.way[0]==="f",t0:v.born-Tn*2,n:v.rec.length/ua,d:new Float32Array(v.rec)}))}var Pc=2.6,Iu=.3,Zi=Iu+3*Pc,la=[-5,-17.2],n_=[[-4.4,-20.2],[-5.4,-20.4],[-5.9,-20.5]];function Gp(i){let e=new Rn,t=new Rn,n=gs,s=new si,r=new si,a=new $n({colorWrite:!1,side:an});e.add(t);let o=(_,I,V=0,ne=0,ie=n)=>{let we=new It(_,I);return we.position.set(V,ie,ne),we.frustumCulled=!1,t.add(we),we},l=(_,I=0,V=0,ne=n)=>{let ie=new It(_,a);ie.position.set(I,ne,V),ie.frustumCulled=!1,s.add(ie)},c=o(new Yt(900,320),new xt({depthWrite:!1,uniforms:{time:di.time,plain:di.plain,nz:di.nz},vertexShader:q1,fragmentShader:mr(`${Bp}varying vec3 w;void main(){ vec2 a=(w.xy-cameraPosition.xy)/(cameraPosition.z-w.z); vec3 c=mix(rim(a.x),mix(vec3(1.,.13,.45),vec3(1.,.62,.30),smoothstep(-.4,.4,a.x)),smoothstep(0.,.25,a.y));
    float r=length(a-vec2(-.10,.05)), e=fwidth(r); vec3 disc=mix(vec3(1.,.62,.26),vec3(1.,.88,.58),smoothstep(-.03,.11,a.y)); c+=vec3(.42,.24,.06)*exp(-r*7.)+vec3(.5,.25,.05)*exp(-max(0.,r-.084)*42.)*.55; c=mix(c,disc,1.-smoothstep(.0845-e,.0845+e,r));
    if(plain<.5&&a.y>.01&&a.y<.31){ vec2 q=vec2(a.x*3.2-time*.0035,a.y*19.); float f=ns(q)*.55+ns(q*vec2(2.3,2.1)+7.)*.28+ns(q*vec2(5.1,4.3)+time*.01)*.17, k=smoothstep(.50,.78,f)*smoothstep(.015,.06,a.y)*(1.-smoothstep(.17,.30,a.y)), up=smoothstep(.50,.78,ns(q+vec2(0.,-.30))*.55+ns(q*vec2(2.3,2.1)+vec2(7.,6.4))*.28+.085); // thin clouds, burning on the side of the sun
    vec3 cl=mix(vec3(1.,.70,.40),vec3(.93,.25,.44),clamp(up+r*.9,0.,1.)); c=mix(c,cl,k*(r<.0845?.62:.55)); } gl_FragColor=vec4(c,1.); }`)}),0,-240,40);c.renderOrder=.6;let h=o(new $t().setAttribute("position",new Et(new Float32Array(9),3)),new $n({colorWrite:!1,depthWrite:!1}));h.renderOrder=-9,e.add(h),o(new Yt(320,240).rotateX(-Math.PI/2),So(1,{shine:.62}),0,-100).renderOrder=.5;let d=[{x:-9.5,z:-38,k:"1"},{x:1,z:-47,k:"2"},{x:7.6,z:-39,k:"N"}],u={x:-2.9,z:-23.6},f={w:5.2,h:4.6,d:3.6},g={w:3.9,h:3.5,d:2.9,rows:6,body:Rc,trim:jn},A={two:bo([[1,-3],[1,-25],[1,-46.7]],2),one:bo([[-16,-18],[-16,-22],[-9.5,-28.5],[-9.5,-37.7]],2),n:bo([[17,-21],[17,-24],[7.6,-33.4],[7.6,-38.7]],2),fresh:bo([[1,-3],[1,-14.9],[-2.9,-18.8],[-2.9,-23.7]],2.2)},p=11.9,m=A.fresh.len-1.55,w=[...d.map(_=>[_.x,_.z,4.1]),[u.x,u.z,3.6],[...la,1],[-5.5,-20.4,1.9],[-2.7,-12.2,1.2],[-1.1,-11.5,1.1],[-4.4,-14.4,1.2],[-1.5,-14.7,1]],E=(_,I,V)=>w.every(ne=>Math.hypot(ne[0]-_,ne[1]-I)>ne[2]+V);for(let _ of Object.values(A))for(let I=0;I<=_.len;I+=.8)w.push([..._.pos(I),1.75]);let y=[],T=[],b=[],v=(_,I)=>{let V=bo(_,.02),ne=[];for(let ie=0;ie<=V.len;ie+=.6){let we=V.pos(ie);if(!E(...we,I*.15))return;ne.push([...we,I*.15+.1])}w.push(...ne);for(let ie=0;ie<I;ie++){let we=(ie-(I-1)/2)*.3;y.push(bu(V,we)),T.push(cn(0,60));for(let[be,We,rt]of[[0,0,1],[V.len,_.length-2,_.length-1]]){let ht=V.pos(be),Te=Math.atan2(_[rt][1]-_[We][1],_[rt][0]-_[We][0]);b.push([ht[0]-Math.sin(Te)*we,ht[1]+Math.cos(Te)*we])}}};v([[-9,-9],[-5.4,-9],[-4.2,-10.2],[-2.6,-10.2]],4),v([[4.4,-12],[4.4,-19],[8.4,-23],[8.4,-27]],5),v([[-1.6,-28],[-1.6,-33],[-4.4,-35.8],[-4.4,-50]],6),v([[-6.3,-24],[-6.3,-27.6],[-4.7,-29.2],[-4.7,-34]],5),v([[-9.6,-14.6],[-7.6,-14.6],[-7,-15.2],[-7,-18]],3);for(let _=0;_<1300&&y.length<220;_++){let I=cn()**(_<400?3.5:1.2),V=3+Math.floor(cn(0,4)),ne=Math.floor(cn(0,8))*Math.PI/4,ie=ne+(cn()<.5?1:-1)*Math.PI/4,we=cn()<.5?ne:ie,be=[[cn(-1,1)*(8+I*26),-8-I*62]];for(let[We,rt]of[[ne,cn(2,6)],[ie,cn(1.5,4)],[we,cn(1,5)]]){let ht=be.at(-1);be.push([ht[0]+Math.cos(We)*rt,ht[1]+Math.sin(We)*rt])}v(be,V)}o(Eu(y,[[-.055,.004],[-.03,.03],[.03,.03],[.055,.004]],T),So(2,{c:16749977,shine:1.2,metal:.25})),o(kn(b.map(([_,I])=>new io(.055,.15,14).rotateX(-Math.PI/2).translate(_,.034,I))),So(0,{c:16756832,metal:.7}));let M=document.createElement("canvas");M.width=1024,M.height=512;let z=M.getContext("2d"),B=[],L=_=>{let I=B.indexOf(_);return I<0&&(I=B.push(_)-1),I},W=[],D=[],C=(_,I,V,ne,ie,we,be)=>{let We=L(_),rt=new Yt(I,I*(be?.25:.4)),ht=rt.attributes.uv;for(let Te=0;Te<4;Te++)ht.setXY(Te,(We%4+ht.getX(Te))/4,1-(Math.floor(We/4)+1-ht.getY(Te))/8);be||rt.rotateX(-Math.PI/2),D.push(rt.translate(ne,ie,we).applyMatrix4(V))},q=["503","404","200","502","504","429","301","418"],K=["NE555","RAFT","PAXOS","SRE-1"],Z=[3057382,9059824,1911659,3057382],le=0,te=(_,I,V,ne,ie)=>{let we=e_[_](Z[ie%4]),be=new zt().makeRotationY(ne).setPosition(I,0,V),We=Math.abs(ne)>.8?new zt().makeRotationY(0).setPosition(I,0,V):be;return W.push(...we.g.map(rt=>rt.applyMatrix4(be))),_==="res"&&C(q[ie%8],1.05,be,0,.352,0),_==="chip"&&(C(K[ie%4],1.5,be,0,.592,-.12),C("2026",.9,be,.18,.592,.34)),_==="can"&&C("100\xB5F",1,We,0,1.215,0),_==="xtal"&&C("16.000",1.1,be,0,.472,0),C({can:"C",res:"R",cap:"C",chip:"U",xtal:"Y",coil:"L"}[_]+ ++le,.9,new zt().setPosition(I,0,V),_==="chip"?-1:.1,.018,we.r*(_==="chip"?.95:1)+.22),w.push([I,V,we.r]),we.r};te("res",-1.1,-11.5,0,0),te("can",-2.7,-12.2,.4,0),te("cap",-6.2,-11.6,-Math.PI/4,0),te("chip",-9,-21.6,0,0),te("coil",-4.4,-14.4,0,0),te("xtal",-1.5,-14.7,Math.PI/4,0),te("res",3.9,-19.5,0,1);let ae=["res","can","chip","cap","res","coil","cap","xtal","res"];for(let _=0,I=0;_<900&&I<58;_++){let V=cn()**(_<200?3:1.2),ne=-11-V*62,ie=cn(-1,1)*(7+V*30),we=ae[I%9];E(ie,ne,{chip:1.55,can:.85}[we]||1)&&(te(we,ie,ne,Math.floor(cn(-1,2))*Math.PI/4,I+2),I++)}for(let _=0;_<46;_++){let I=_*2.4,V=.09*Math.sqrt(_)*1.25,ne=Math.max(0,.52-V*.75);W.push(Ze(new Hi(.125,9,7),fa,{tint:Ln,at:[la[0]+Math.cos(I)*V,.11+ne,la[1]+Math.sin(I)*V]}))}for(let _=0;_<46;_++){let I=(_-22.5)*4.4+cn(-1.5,1.5),V=-cn(76,104),ne=cn()**2*6+1.4,ie=cn(2.4,5.6);W.push(Ze(Zt(ie,ne,3),4856914,{at:[I,ne/2,V]}),Ze(Zt(ie+.4,.25,3.3),Dp,{at:[I,ne,V]})),_%3===0&&W.push(Ze(mn(.06,.06,3,6),Mn,{at:[I+ie*.3,ne+1.5,V]}))}let me=kn(W);o(me,oa()),l(me);let Me=1.16,ze=(_,I,V,ne)=>{let ie=o(Eu(_,V?[[-.99,I+.1],[-.975,I+.116],[.975,I+.116],[.99,I+.1]]:[[-Me,0],[-Me+.02,I+.07],[-Me+.07,I+.1],[Me-.07,I+.1],[Me-.02,I+.07],[Me,0]]),So(V?4:3,{c:16628844,shine:V?I?.4:.42:1,metal:V?0:1,...ne}));ie.renderOrder=V?.2:.3},J=[A.one,A.two,A.n],Ne={value:m},De={value:0},Ke={value:p-2.3};ze(J,0,0),ze(J,0,1,{skip:{value:new Ge(p-2.4,p+3.4)}}),ze([A.fresh],-.004,0,{head:Ne,from:Ke,hot:De}),ze([A.fresh],-.004,1,{head:Ne,from:Ke,hot:De,skip:{value:new Ge(-9,p+3)}});let Be=(_,I)=>{let V=o(Eu(_,[[-1.62,.01],[-1.16,.01],[1.16,.01],[1.62,.01]]),new xt({side:an,transparent:!0,depthWrite:!1,uniforms:{head:{value:1e4},from:{value:-1},plan:{value:0},...I},vertexShader:"attribute vec2 a;varying vec2 u;varying vec3 w;void main(){u=a;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:mr("varying vec2 u;varying vec3 w;uniform float head,from,plan;void main(){ if(u.x<from) discard; float v=abs(u.y), e=fwidth(u.y); vec4 c=vec4(.10,.0,.06,.62*pow(1.-smoothstep(1.10,1.60,v),1.6)*(1.-smoothstep(40.,80.,-w.z))); if(u.x>head) c=vec4(1.,.88,.78,plan*.85*(1.-smoothstep(.035,.035+e,abs(v-1.05)))*step(.24,abs(fract(u.x/.9)-.5))); gl_FragColor=c; }")}));return V.renderOrder=0,V},qe={value:0};Be(J),Be([A.fresh],{head:Ne,from:Ke,plan:qe});let Ue=(_,I,V,ne,ie)=>{let we=document.createElement("canvas");we.width=512,we.height=Math.round(512*ie/ne);let be=we.getContext("2d"),We=new ai(we);We.colorSpace=on,We.anisotropy=4;let rt=()=>{be.fillStyle=I,be.fillRect(0,0,we.width,we.height),be.strokeStyle=V,be.lineWidth=16,be.strokeRect(18,18,we.width-36,we.height-36),be.fillStyle=V,be.textAlign="center",be.textBaseline="middle",be.font=`700 ${we.height*.66}px Oswald,"Arial Narrow",sans-serif`,be.fillText(_,we.width/2,we.height*.545),We.needsUpdate=!0};return rt(),document.fonts?.load("700 40px Oswald").then(rt,()=>{}),new It(new Yt(ne,ie),new $n({map:We,fog:!1}))},at=new Yt(1,1).rotateX(-Math.PI/2).translate(0,0,.5),_t=Z1(),de=[],Y=(_,I,V,ne,ie,we,be)=>{let We=Y1(I),rt=I.h+1.02,ht=kn([...[-1,1].flatMap(Vt=>[Ze(Zt(.12,.8,.12),Mn,{at:[Vt*ne*.32,I.h+.7,.44]}),Ze(Zt(.07,.9,.07),Mn,{at:[Vt*ne*.32,I.h+.72,.16],rot:[-.42,0,0]})]),Ze(Zt(ne+.08,ie+.08,.1),Mn,{at:[0,rt+ie/2,.435]}),Ze(Zt(ne+.14,.07,.18),pi,{tint:Ln,at:[0,rt+ie+.05,.44]})]),Te=o(We,oa({fl:{value:new O(.66,Op(I),_.x)}}),_.x,_.z),Jt=o(ht,oa(),_.x,_.z),Je=Ue(V,we,be,ne,ie);Je.position.set(_.x,n+rt+ie/2,_.z+.5),Je.frustumCulled=!1,t.add(Je),l(We,_.x,_.z),l(ht,_.x,_.z);let Dt=o(at,new xt({transparent:!0,depthWrite:!1,blending:ea,uniforms:{a:{value:1}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x*2.,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:mr("varying vec2 u;uniform float a;void main(){ float x=abs(u.x)/(.42+u.y*.58); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(1.-smoothstep(.15,1.,x))*pow(1.-u.y,1.7)*smoothstep(0.,.03,u.y),1.); }")}),_.x,_.z+I.d/2+.06,n+.135);Dt.scale.set(I.w*1.25,1,5.2),Dt.renderOrder=1;let Gt=[-1,1].map(Vt=>o(_t,oa(),_.x+Vt*I.w*.24,_.z-.1,n+I.h+.675));return de.push(Gt),{u:Te.material.uniforms,s:Je.material.color,l:Dt.material.uniforms.a}},$=d.map(_=>Y(_,f,_.k,2.3,1.7,"#2B1833","#FFF3E2")),re=Y(u,g,"N+1",2.7,1.4,"#F0357F","#FFF6EA");[...d,u].forEach((_,I)=>C("U"+(I+1)+"0",1.7,new zt,_.x-(I<3?3.9:3),.018,_.z+(I<3?2.4:2.2)));let Ee=new ai(M),_e=()=>{z.clearRect(0,0,1024,512),z.fillStyle="#fff",z.textAlign="center",z.textBaseline="middle",z.font='700 52px "Space Mono",Menlo,monospace',B.forEach((_,I)=>z.fillText(_,I%4*256+128,Math.floor(I/4)*64+34,244)),Ee.needsUpdate=!0};Ee.anisotropy=8;let nt=D.filter(_=>_.attributes.uv.getY(3)>=0);_e(),document.fonts?.load('700 40px "Space Mono"').then(_e,()=>{}),o(kn(nt),So(0,{c:16771542,map:Ee,shine:.3})).renderOrder=1;let Ye=_=>({i:bu(_,.5),o:bu(_,-.5,!0)}),dt=Ye(A.two),Oe=Ye(A.fresh),ct=[Cu({...dt,fi:Oe.i,fo:Oe.o},{every:Tn/12,fork:p,line:A.two.len-4.3}),Cu(Ye(A.one),{every:Tn/6,seed:1,inside:4}),Cu(Ye(A.n),{every:Tn/5,seed:4,inside:5})].flat(),F=34,Ct=J1(),tt=new cs(new Float32Array(F*4),4).setUsage(Fs),mt=new cs(new Float32Array(F*4),4).setUsage(Fs);Ct.setAttribute("ia",tt).setAttribute("ib",mt);let Ie=new Js(Ct,oa({},!0),F);Ie.instanceMatrix.setUsage(Fs),Ie.position.y=n,Ie.frustumCulled=!1,t.add(Ie);let Tt=new Js(Ct,a,F);Tt.instanceMatrix=Ie.instanceMatrix,Tt.position.y=n,Tt.frustumCulled=!1,r.add(Tt);let ot=new Yt(6.4,2.2).rotateX(-Math.PI/2).translate(1.2,.125,0);ot.setAttribute("ia",tt);let st=new Js(ot,new xt({transparent:!0,depthWrite:!1,blending:rr,blendSrc:fs,blendDst:lo,vertexShader:"attribute vec4 ia;varying vec2 u;varying vec4 l;varying float z;void main(){u=position.xz;l=ia;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);z=-w.z;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 u;varying vec4 l;varying float z;void main(){ vec2 d=max(abs(u)-vec2(.66,.27),0.); float s=1.-smoothstep(0.,.26,length(d)); float x=u.x-.75, f=x>0.?exp(-x*.75)*smoothstep(0.,.3,x)*(1.-smoothstep(.10,.42,abs(abs(u.y)-.10)/(.6+x*.35))):0., r=-u.x-.75; float b=r>0.?exp(-r*2.2)*(1.-smoothstep(.2,.9,abs(u.y))):0.; float fog=1.-smoothstep(36.,90.,z)*.8; gl_FragColor=vec4((vec3(1.,.74,.36)*f*.42+vec3(1.,.06,.03)*b*l.x*.85+vec3(1.,.35,.0)*(l.y*step(u.y,0.)+l.z*step(0.,u.y))*(1.-smoothstep(.0,.5,length(vec2(abs(u.x)-.8,abs(u.y)-.5))))*.5)*fog,s*.72*fog); }"}),F);st.instanceMatrix=Ie.instanceMatrix,st.position.y=n,st.frustumCulled=!1,st.renderOrder=1,t.add(st);let P=new Rn,S=oa(),j=[],Ae=(_,I,V=0,ne=0,ie=0)=>{let we=new It(_,S),be=new It(_,a);return we.position.set(V,ne,ie),we.frustumCulled=be.frustumCulled=!1,be.matrixAutoUpdate=be.matrixWorldAutoUpdate=!1,be.matrixWorld=we.matrixWorld,I.add(we),r.add(be),we};Ae($1(),P);let pe=Ae(K1(),P),Ve=Ae(kn([bp(1.75,.15),Ep(.2),Ze(Zt(.9,.1,.1),jn,{tint:un,at:[.95,.17,0]})]),pe,.75,1.15),ke=Ae(kn([bp(1.25,.12),Ep(.17)]),Ve,1.75),ue=Ae(j1(),ke,1.25),he=Ae(kn(Array.from({length:13},(_,I)=>Ze(new Hi(.12,8,6),fa,{tint:Ln,at:[.2+(I%4-1.5)*.13,.02+I%3*.045,(I*5%7-3)*.085]}))),ue),Ce=Ae(Ze(mn(.055,.055,1,10),pi,{tint:Ln}),pe),U=Ae(Ze(mn(.085,.085,1,10),Mn,{tint:un}),pe),ce=.115;P.scale.setScalar(1.05),t.add(P);let fe=(_,I,V)=>{let ne=_/1.05-.75,ie=I/1.05-1.15,we=pn(Math.hypot(ne,ie),.7,2.97),be=1.75,We=1.25,rt=Math.acos(pn((be*be+we*we-We*We)/(2*be*we),-1,1)),ht=Math.acos(pn((be*be+We*We-we*we)/(2*be*We),-1,1)),Te=Math.atan2(ie,ne)+rt;Ve.rotation.z=Te,ke.rotation.z=ht-Math.PI,ue.rotation.z=V-(Te+ht-Math.PI);let Jt=ms(.42,.95,0),Je=ms(.75+Math.cos(Te)*.95+Math.sin(Te)*.05,1.15+Math.sin(Te)*.95-.14,0),Dt=Je.clone().sub(Jt),Gt=Dt.length();Dt.normalize();let Vt=new dn().setFromUnitVectors(ms(0,1,0),Dt);for(let[Ot,Lt,gt]of[[U,.32,.62],[Ce,Gt-.32,.64]])Ot.position.copy(Jt).addScaledVector(Dt,Lt),Ot.quaternion.copy(Vt),Ot.scale.set(1,gt,1)},Re=30,ye=new Float32Array(Re*3),He=new $t().setAttribute("position",new nn(ye,3)),ut=Array.from({length:Re},()=>[cn(-1,1),cn(0,1),cn(-1,1)]),vt=document.createElement("canvas");vt.width=vt.height=32;{let _=vt.getContext("2d"),I=_.createRadialGradient(16,16,0,16,16,16);I.addColorStop(0,"#fff"),I.addColorStop(.55,"rgba(255,255,255,.8)"),I.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=I,_.fillRect(0,0,32,32)}let Le=new ai(vt),R=new ri(He,new Ks({map:Le,color:16758858,size:.24,transparent:!0,depthWrite:!1,fog:!1}));R.frustumCulled=!1,R.renderOrder=3,t.add(R);let ee=46,N=new Float32Array(ee*3),ge=new $t().setAttribute("position",new nn(N,3)),oe=Array.from({length:ee},()=>[cn(-7,5),cn(.2,6.5),cn(-20,-4),cn(0,Mi)]),je=new ri(ge,new Ks({map:Le,color:16767392,size:.055,transparent:!0,opacity:.75,depthWrite:!1,blending:ea,fog:!1}));je.frustumCulled=!1,je.renderOrder=3,t.add(je);let wt=ms(-1,gs,-34),et=[];for(let _=0;_<48;_++){let I=.052*Math.sqrt((_+.5)/48),V=_*2.39996;et.push([Us.clone().add(ms(Math.cos(V)*I,Math.sin(V)*I,0)).normalize(),1,0]);let ne=Math.acos(Math.sqrt(1-(_+.5)/48*.97)),ie=_*2.39996+1;et.push([ms(Math.sin(ne)*Math.cos(ie),Math.cos(ne),Math.sin(ne)*Math.sin(ie)).normalize(),0,1])}let Rt=new us(-1,1,1,-1,0,1),yt=new xt({depthTest:!1,depthWrite:!1,transparent:!0,blending:rr,blendSrc:fs,blendDst:fs,uniforms:{m:{value:null},M:{value:new zt},ch:{value:new Ge}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform highp sampler2DShadow m;uniform mat4 M;uniform vec2 ch;void main(){ vec4 w=vec4(${pr[0]}.+u.x*${pr[2]}.,${gs}.+.02,${pr[1]}.+u.y*${pr[2]}.,1.); vec3 q=(M*w).xyz*.5+.5; float s=1.-texture(m,vec3(q.xy,q.z-.0006)); gl_FragColor=vec4(ch*s*4./255.,0.,0.); }`}),Wt=new si;Wt.add(new It(new Yt(2,2),yt)),Wt.children[0].frustumCulled=!1;let Ut=null,X=null,ve=null,xe=null,se=0,Se=!0,Xe=null,Qe=!1,ft=(_,I,V,ne,ie=!0)=>{_.setRenderTarget(ne),ie&&_.clear(),_.render(I,V)},bt=(_,I)=>{if(!Se&&se>=et.length)return;let V=_.getRenderTarget(),ne=_.autoClear,ie=_.getClearColor(new Mt),we=_.getClearAlpha();if(_.autoClear=!1,_.setClearColor(0,0),!Ut){let be=innerWidth<=860;Ut=Mu("still",be?1024:2048);let We=wu(Us,wt,34,24);ft(_,s,We,Ut),di.s0.value=Ut.depthTexture,di.m0.value.copy(Su(We)),X=Mu("moving",be?768:1280,be?640:1024),Xe=wu(Us,ms(-1,gs,-28),13,10.5),di.s1.value=X.depthTexture,di.m1.value.copy(Su(Xe)),ve=Mu("brush",be?1024:1536),xe=new yn(be?1024:2048,be?1024:2048,{depthBuffer:!1}),_.setRenderTarget(xe),_.clear(),di.lm.value=xe.texture}for(let be=I;be>0&&se<et.length;be--,se++){let[We,rt,ht]=et[se],Te=wu(We,wt,rt?34:44,rt?24:44);ft(_,s,Te,ve),yt.uniforms.m.value=ve.depthTexture,yt.uniforms.M.value.copy(Su(Te)),yt.uniforms.ch.value.set(rt,ht),ft(_,Wt,Rt,xe,!1),di.lk.value=255/4/Math.ceil((se+1)/2),se===et.length-1&&(ve.dispose(),ve.depthTexture.dispose())}Se&&(ft(_,r,Xe,X),Se=!1),_.setRenderTarget(V),_.autoClear=ne,_.setClearColor(ie,we)};h.onBeforeRender=_=>bt(_,Qe?et.length:8);let kt=_=>7.4*(1-pn((_-mi)/G1,0,1.08)+pn((_-qn)/1.9,0,1.08)),jt=_=>6.6*(pn((_-Dc)/1.7,0,1)-pn((_-Du)/2.6,0,1)),lt=_=>{let I=Tn*30,V=new Float32Array(I+1),ne=0,ie=0;for(let be=0;be<I*2;be++)ne+=(_(be%I/30)-ne)/30/1.3,be>=I&&(V[be-I]=ie),be>=I&&(ie+=ne*7/30);let we=Math.round(ie/(Math.PI/4))*(Math.PI/4)/(ie||1);return V[I]=ie,be=>{let We=be*30,rt=Math.min(I-1,Math.floor(We));return Bn(V[rt],V[rt+1],We-rt)*we}},pt=[()=>1,_=>pn(kt(_)/7,0,1),()=>.9,_=>pn(jt(_)/6,0,1)].map(lt),Ht=new dn,x=new xi,G=new O,H=new zt,k=(_,I)=>Math.atan2(-(I[1]-_[1]),I[0]-_[0]),Q=[p+3,p+4.4,p+6,m],Pe=-.75;function $e(_){let I=_-Iu,V=pn(Math.floor(I/Pc),0,2),ne=pn(I/Pc-V,0,1),ie=At=>n_[Math.min(2,At)],we=Bi(ne,.86,1)*(V<2?1:0),be=[0,1].map(At=>Bn(ie(V)[At],ie(V+1)[At],we)),We=_<Zi,rt=Bn(Q[V],Q[V+1],Bi(ne,.5,.84)),ht=A.fresh.pos(Q[V+1]-.55),Te=k(be,ht),Jt=k(be,la),Je=Math.hypot(ht[0]-be[0],ht[1]-be[1])-.25,Dt=Math.hypot(la[0]-be[0],la[1]-be[1])-.15;Ne.value=We?rt:m,De.value=We?yi(_,[0,.5,Iu+.4,.6]):.95*(1-Bi(_,Zi-.2,Zi+4.5)),qe.value=1-Bi(_,Zi-.6,Zi+.4);let Gt=yi(ne,[0,0,.2,0,.46,1,.86,1,1,0]),Vt=yi(ne,[0,Dt,.2,Dt,.33,2.3,.47,Je,.84,Je+.12,1,Dt]),Ot=yi(ne,[0,.95,.07,.42,.17,.5,.34,1.75,.48,1.35,.57,1.15,.63,.42,.68,.85,.74,.4,.79,.75,.84,.42,.9,1.3,1,.95]),Lt=yi(ne,[0,.75,.08,.55,.2,-.45,.46,-.5,.56,.85,.63,.2,1,.75]),gt=Bi(_,Zi-.05,Zi+1.5),en=Math.sin(_*1.1)*.012*gt,sn=Bn(Jt,Te,Gt),Xt=-.62;P.position.set(be[0],n+.02+(We?Math.abs(Math.sin(_*17))*.008:0),be[1]),P.rotation.y=Pe,pe.rotation.y=Bn(sn-Pe,Xt-Pe,gt),pe.position.y=We?.012*Math.sin(_*41):.004*Math.sin(_*33)*(1-Bi(_,Zi+2,Zi+3.5)),fe(Bn(Vt,2.35,gt),Bn(Ot,.4,gt)+en,Bn(Lt,.35,gt)),he.visible=We&&ne>.12&&ne<.58,he.scale.setScalar(Bi(ne,.1,.18)*(1-Bi(ne,.5,.58))+.001);let tn=We&&ne>.47&&ne<.7;if(R.visible=tn,tn){let[At,Wn]=[be[0]+Math.cos(Te)*(Je+.3),be[1]-Math.sin(Te)*(Je+.3)];ut.forEach((Jn,Mr)=>{let es=(ne-.47-Jn[1]*.09)*Pc,wr=1-4.9*es*es*1.2,Hs=Math.max(0,es-.37);ye[Mr*3]=At+Jn[0]*(.16+Hs*1.6),ye[Mr*3+1]=es<0||es>.62?-99:n+.15+(es<.37?Math.max(0,wr):Math.max(0,Hs*1.6-Hs*Hs*7)),ye[Mr*3+2]=Wn+Jn[2]*(.16+Hs*1.6)}),He.attributes.position.needsUpdate=!0}}return{g:e,tick:(_,I)=>{_=Math.max(0,_);let V=_%Tn,ne=_%7200;Qe=!!I,Se=!0,di.time.value=ne,$e(_);let ie=kt(V),we=jt(V),be=1-pn(ie/7.4,0,1);$[1].u.pw.value=ie,$[1].u.dim.value=Bi(be,.1,1),$[1].u.warn.value=V>mi+.5&&V<qn+.8?Math.pow(.5+.5*Math.sin((V-mi-.5)*3.6-1.57),3):0,re.u.pw.value=we,re.u.idle.value=1-Bi(we,0,2);let We=(Je,Dt)=>Je>=1?1:Je<=0?0:Je*(Math.sin(Dt*61)*Math.sin(Dt*37)>-.2?1:.25),rt=We(pn(ie,0,1),V),ht=We(pn(we-.4,0,1),V);$.forEach((Je,Dt)=>{Je.l.value=Dt===1?rt*.95:.95}),re.l.value=ht*1.25,$[1].s.setRGB(1,1,1).lerp(new Mt(.2,.1,.22),1-We(pn(ie-5,0,1),V)),re.s.setRGB(1,1,1).lerp(new Mt(.34,.18,.36),1-We(pn(we-4.6,0,1),V+3)),de.forEach((Je,Dt)=>Je.forEach((Gt,Vt)=>{Gt.rotation.y=(Vt?-1:1)*pt[Dt](V)}));let Te=0,Jt=V*1.5%1<.55?1:0;for(let Je of ct)for(let Dt of[V,V+Tn]){let Gt=(Dt-Je.t0)*30;if(Gt<0||Gt>=Je.n-1||Te>=F||Dt>V&&Je.fresh&&_<Tn)continue;let Vt=Math.floor(Gt),Ot=Gt-Vt,Lt=Je.d,gt=Xt=>Bn(Lt[Vt*ua+Xt],Lt[(Vt+1)*ua+Xt],Ot),en=Math.sin(gt(7)*2.1)*.006;x.set(0,gt(2),0),G.set(gt(0),.116+en,gt(1)),H.compose(G,Ht.setFromEuler(x),k1),Ie.setMatrixAt(Te,H);let sn=(Lt[(Vt+1)*ua+7]-Lt[Vt*ua+7])*30;tt.setXYZW(Te,gt(3),gt(4)*Jt,gt(5)*Jt,0),mt.setXYZW(Te,gt(7)%(Mi*.18*5),sn>.05?gt(8)/sn:0,gt(6),gt(8)*-.055),Te++}Ie.count=st.count=Tt.count=Te,Ie.instanceMatrix.needsUpdate=tt.needsUpdate=mt.needsUpdate=!0,oe.forEach((Je,Dt)=>{N[Dt*3]=Je[0]+Math.sin(ne*.16+Je[3])*1.1,N[Dt*3+1]=n+(Je[1]+ne*.1+Je[3])%6.6,N[Dt*3+2]=Je[2]+Math.cos(ne*.12+Je[3]*2)*.9}),ge.attributes.position.needsUpdate=!0},lite:_=>{di.plain.value=_?1:0}}}var dr=977,ca=2138,Yi=[690,370,287,940],Ns=[850,485],ha=[890,805],Pu=Math.atan2(320,40),Ru=Math.atan2(370,-40),Cp=[[824,427],[850,435],[872,420],[977,500],[977,1262],[875,1250],[847,1263],[812,1286],[786,1290],[777,1281],[780,1260],[798,1230],[801,1200],[801,1157],[796,1212],[785,1229],[769,1236],[758,1228],[765,1200],[774,1162],[779,1145],[798,1115],[819,1096],[829,1062],[831,980],[824,970],[819,950],[816,912],[820,900],[821,875],[820,850],[824,835],[818,815],[816,798],[809,777],[796,735],[784,662],[784,620],[790,555],[804,487],[813,452],[819,437]],Pp=`uniform vec4 neck,pose;uniform vec3 more;uniform float H;
  vec3 live(vec3 p){ float h=p.y/H, a=pose.y*smoothstep(.815,.85,h), t=smoothstep(.80,.845,h); vec2 o=vec2(neck.x,.815*H), q=p.xy-o; float r=exp(-q.x*q.x/.0225)*t; q.x+=sin(more.x)*(r*.062+t*.022); q.y-=more.z*(r*.017+t*.008); p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); // the head turns, nods and tilts
    p.y+=pose.x*smoothstep(.50,.74,h); float c=clamp(h/.815,0.,1.2), tool=(1.-smoothstep(-.275,-.235,p.x))*(1.-smoothstep(.55,.62,h)); p.x+=pose.w*mix(c*c,.55*h/.585,tool)+more.y*mix(exp(-pow((h-.50)/.17,2.))-.35*smoothstep(.62,.80,h),0.,tool); p.y-=abs(more.y)*.16*smoothstep(.12,.45,h)*(1.-tool); return p; }`;function Vp(i,e,t=1.98){let n=t*dr/ca,s=new Rn,r=T=>{let b=document.createElement("canvas");b.width=Yi[2],b.height=Yi[3];let v=b.getContext("2d");v.translate(-Yi[0],-Yi[1]),T(v);let M=new ai(b);return M.colorSpace=on,M.anisotropy=8,M},a=(T,b)=>{T.beginPath(),b.forEach(v=>T.lineTo(...v)),T.closePath()},o=i.image,l=(T,b)=>{T.save(),b(T),T.clip(),a(T,Cp),T.clip(),T.drawImage(o,0,0),T.restore()},c=r(T=>{T.drawImage(o,0,0),T.globalCompositeOperation="destination-out",a(T,Cp),T.fill(),T.lineWidth=2.5,T.stroke(),T.globalCompositeOperation="destination-over";let b=T.createLinearGradient(752,0,815,0);b.addColorStop(0,"#737f88"),b.addColorStop(.62,"#7f8b93"),b.addColorStop(.86,"#59646e"),b.addColorStop(1,"#3a434c"),T.fillStyle=b,a(T,[[748,1062],[790,1062],[797,1118],[803,1180],[809,1240],[813,1296],[748,1300]]),T.fill(),l(T,v=>{v.beginPath(),v.arc(842,482,74,0,Mi)}),T.globalCompositeOperation="source-atop",T.strokeStyle="rgba(38,58,82,.55)",T.lineWidth=5,T.beginPath(),T.arc(842,482,73,-.5,2.2),T.stroke()}),h=r(T=>l(T,b=>{b.beginPath(),b.rect(600,300,500,ha[1]-300),b.arc(...ha,70,0,Mi)})),d=r(T=>l(T,b=>{b.beginPath(),b.rect(600,ha[1],500,600),b.arc(ha[0],ha[1],70,0,Mi)})),u={zm:{value:e},pose:{value:new St},more:{value:new O},neck:{value:new St(.067,0,0,0)},H:{value:t},cut:{value:0},under:{value:c},map:{value:i},warm:{value:0}},f=(T,b,v,M)=>{let z=T?10:90,B=T?30:130,L=new Yt(1,1,z,B),W=L.attributes.position,D=L.attributes.uv;for(let q=0;q<W.count;q++)W.setXY(q,b[0]+D.getX(q)*b[2],b[1]+(1-D.getY(q))*b[3]);let C=new It(L,new xt({transparent:!0,side:an,depthWrite:!T,depthTest:!M,uniforms:{...u,own:{value:T||c},piece:{value:T?1:0},A:{value:new Nt}},vertexShader:`${Pp}varying vec2 u,v;uniform sampler2D zm;uniform mat3 A;void main(){ u=uv; vec2 q=(A*vec3(position.xy,1.)).xy; v=vec2(position.x/${dr}.,1.-position.y/${ca}.); vec3 p=live(vec3((q.x/${dr}.-.5)*${n.toFixed(5)},(1.-q.y/${ca}.)*H,0.)); p.z+=texture2D(zm,v).r*.16; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:mr(`varying vec2 u,v;uniform sampler2D map,under,own;uniform float cut,warm,piece;void main(){ vec4 c; float e,e2; if(piece>.5){ c=texture2D(own,u); e=texture2D(own,u+vec2(-.017,.0050)).a; e2=texture2D(own,u+vec2(-.007,.0066)).a; } else { c=texture2D(map,v); e=texture2D(map,v+vec2(-.0050,.0022)).a; e2=texture2D(map,v+vec2(-.0020,.0030)).a; } vec2 b=(vec2(v.x*${dr}.,(1.-v.y)*${ca}.)-vec2(${Yi[0]}.,${Yi[1]}.))/vec2(${Yi[2]}.,${Yi[3]}.); vec4 d=texture2D(under,vec2(b.x,1.-b.y)); if(piece<.5&&cut>.5&&b.x>.10&&b.x<1.&&b.y>.01&&b.y<.99) c=d; if(c.a<.01) discard;
        // the sun behind him draws his edge: where the drawing ends towards the light
        float r=c.a*(1.-min(e,e2)); vec3 k=c.rgb*vec3(1.03,.965,.985); k=mix(k,vec3(1.,.58,.27),r*.80)+vec3(1.,.42,.12)*r*.30; k+=c.rgb*vec3(.10,.07,.02)*warm*(1.-smoothstep(.08,.40,v.x)); vec2 g=(v-vec2(.514,.8965))/vec2(.078,.0165); float dark=(1.-piece)*(1.-smoothstep(.02,.09,dot(c.rgb,vec3(.33))))*step(abs(g.x),1.)*step(abs(g.y),1.); k+=dark*(vec3(.30,.05,.12)*smoothstep(-.9,.8,g.y)*.26+vec3(1.,.66,.30)*warm*.75*smoothstep(.13,.07,abs(abs(g.x+.10)-.52))*smoothstep(.34,.20,abs(g.y+.05))*step(.35,fract(g.y*3.2))); // what he looks at is in his glasses
        gl_FragColor=vec4(k,c.a); }`)}));return C.frustumCulled=!1,C.renderOrder=v,s.add(C),C},g=f(null,[0,0,dr,ca],2),A=f(h,Yi,1.9),p=f(d,Yi,2.1,!0),m=new It(g.geometry,new xt({transparent:!0,depthWrite:!1,side:an,uniforms:u,vertexShader:`${Pp}varying vec2 v;varying float h;void main(){ v=vec2(position.x/${dr}.,1.-position.y/${ca}.); vec3 p=live(vec3((position.x/${dr}.-.5)*${n.toFixed(5)},v.y*H-.035,0.)); h=p.y; vec4 w=modelMatrix*vec4(p.x+max(0.,p.y)*${(-Us.x/Us.y).toFixed(4)},.006,max(-.02,p.y)*${(-Us.z/Us.y*.8).toFixed(4)},1.); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:mr("varying vec2 v;varying float h;uniform sampler2D map;void main(){ float a=0.; for(int i=0;i<5;i++) a+=texture2D(map,v+vec2(float(i)-2.,0.)*(.003+h*.012),1.5+h*3.).a; gl_FragColor=vec4(.012,.0,.02,a/5.*.62*exp(-h*.75)); }")}));m.frustumCulled=!1,m.renderOrder=1,s.add(m);let w=(T,b,v,M=1,z=0)=>{let B=Math.cos(z),L=Math.sin(z),W=Math.cos(z+b),D=Math.sin(z+b),C=W*M*B+D*L,q=W*M*L-D*B,K=D*M*B-W*L,Z=D*M*L+W*B;return[C,q,v[0]-C*T[0]-q*T[1],K,Z,v[1]-K*T[0]-Z*T[1],0,0,1]},E=(T,b,v)=>{let M=T>5e-4||b>5e-4;if(u.cut.value=M?1:0,A.visible=p.visible=M,!M)return;let z=322*.62,B=372,L=[v[0]-Ns[0],v[1]-Ns[1]],W=Math.min(z+B-1,Math.hypot(...L)),D=Math.atan2(L[1],L[0])+Math.acos(pn((z*z+W*W-B*B)/(2*z*W),-1,1)),C=D>0?D-Mi:D,q=[Ns[0]+z*Math.cos(C),Ns[1]+z*Math.sin(C)],K=Math.atan2(v[1]-q[1],v[0]-q[0]);K<0&&(K+=Mi);let Z=Bn(1,.62,T)-.5*Math.sin(Math.PI*T),le=Bn(Pu,C,T),te=Bn(Ru,K,b),ae=[Ns[0]+322*Z*Math.cos(le),Ns[1]+322*Z*Math.sin(le)];A.material.uniforms.A.value.set(...w(Ns,le-Pu,Ns,Z,Pu)),p.material.uniforms.A.value.set(...w(ha,te-Ru,ae,1-.22*Math.sin(Math.PI*b),Ru))};return{g:s,tick:(T,b)=>{let v=Zi+.7,M=yi(b,[v,0,v+.95,1,v+2.35,1,v+3.5,0]),z=yi(b,[v+.1,0,v+1.05,1,v+2.45,1,v+3.45,0]),B=yi(b,[v+.8,0,v+1.35,1,v+1.8,.1,v+2.3,1.15]);E(M,z,[Bn(596,706,B),Bn(196,176,B)-6*Math.sin(Math.PI*pn(B,0,1))]);let L=yi(b,[mi+.35,0,mi+1.15,1,Li+2.4,1,Li+3.8,.35,qn+.2,.35,qn+1,.9,qn+4,.9,qn+5.6,0]),W=yi(b,[Li+1.1,0,Li+1.42,1,Li+1.85,-.18,Li+2.2,.62,Li+2.75,0,qn+2.3,0,qn+2.65,.75,qn+3.3,0]),D=yi(b,[2.2,0,4,1,v-.2,1,v+1.1,.2,mi+.4,.2,mi+1.5,-.75,Li+4,-.75,Li+6,.6,qn-1,.6,qn+1.4,-.4,Tn-4.5,-.4,Tn-2,0]);u.pose.value.set(.017*(.5-.5*Math.cos(Mi*T/3.9)),.03*Math.sin(T*.61)+.055*M-.035*L+.05*W,.067,.02*Math.sin(T*.47)+.026*D),u.more.value.set(-.55*L+.1*Math.sin(T*.33)*(1-L)+.16*M,.03*D,W+.45*M*(1-z*.3)),u.warm.value=yi(b,[Dc+.4,0,Dc+1.6,1,Du,1,Du+2.4,0])}}}var Hp=(...i)=>`vec3(${i.map(e=>e.toFixed(3)).join()})`,i_=[1,.84,.62],s_=[1,.82,.58],Wp=[.95,.74,1],Xp=[.86,.66,1.12],Bc=Hp(...i_),Qp=Hp(...s_);var qp={sumo:{box:[520,110],step:16,w:28,h:46,data:"9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27PXs9ez17PXs9ez17PTs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez07PTs9Oz07PTs9Oz17PXs9ez17PXs9ez17PXs9ez17Pfs9+z37Pbs9uz27Pbs9uz17PXs9ez07PTs9Ov06/Tr9Oz07PTs9ez17PXs9ez17PXs9ez17PXs9+z37fft9+327fbt9u327fXs9ez07PTs8+vy6/Lq8+vz6/Ts9Oz17PXs9ez17PXs9ez17PXs9ez37fft9+337fft9u327fbt9e317fTs8uzx6/Dr8Orx6vLr8+z07PXs9ez17PXs9ez17PXs9ez17Pft9+337fft9+337fbt9u317fTt8+3w7O7s7uzu7O/s8Ozz7PTs9ez17PXs9ez17PXs9ez17PXs+O347fjt9+337fft9+327fXt9O3z7e/t7u3u7e7t7+3w7PLs9O317fXs9ez17PXs9ez27Pbs9uz47fjt+O347fjt9+337fft9u717vPu7+7u7u7u7+7v7vDu8u307fXt9e317Pbs9uz27Pbs9uz27Pjs+O347fjt+O347fjt9+737vXv8+/w7u/v7+/w7/Hv8e7z7fXt9e327fbt9uz27Pbs9uz26/br+ez57Pns+e357fnt+O747vjw9/H18fLw8fHv8PLx8/L08PXu9u727vbt9u327Pbs9uz26/br9uv57Pns+ez57Pnt+e357vrv+vP69vj19vX0+fP69fr2+Pf2+PP58vnx+O/37fbs9uz26/br9uv26/rs+uz67Prs+u367fru+/D89fv4+vn5+vb79fz2/Pf6+fr7+fz3/PX78vjt9+z26/br9ur26vbq+uz67Prs+uz67Prt++788f30+/n7/Pn89/z2/Pf8+fz7/Pv8/fr9+P32+e/36/br9ur26vbq9un76/vr++v76/vs++z77vvy+/b6+/r9+f33/ff8+f36/fr9+/38/P35/vf67/fr9un26fbp9ej16Pvr++v76/vr++v77Prt+vL5+fn8+P33//X+9f73/ff++P75/vv9/fr99frs9+n25/Xn9eb15vXm/Or86vzq++r76vvr+uz58Pn29fvw/+8C7wLwAvAC8QLzAfX/9/v49Pnr+Ob25PXk9OP04/Ti8+L96f3p/en86fzp++n66vns+PHz+O3+6wXsBe0E7wXvBfEG8f/w8/Hq9uT34vbg9N/z3vLe8t7y3v7o/uj+6P3n/Of75fjk9ef07/P27/rsBOwK7QzwDPIL8Qbt+Ozu8OT23PfZ9dnz2vHa8drx2vDa/+f/5//m/+b+4/vc99r14fXq8vTv+e777f/tAu4D7v/t+ezz6+zs4PHS9cv0zfLV8Njw2PDZ8NkB5gHmAeUB5ADe/9X/1f3c/On18e/37fns+O327vbv9+/07O/m5+Pd6c/ux/DG8M7v1u/X79jv2ALmAuYC5QPjBNsF1AbUBtoG5f/p9+vw8O3x7/Dx8PPy8u3p4uHd3tfkzenG68bsy+7V79fv2O/YA+YD5gPlBOMH3AjXCdUL1w7aCdv/3fXj8ur06/bs9+v14+bT3czbyuLJ58joyerN7dXv2O/Y79gD5gPmBOYF5AjfCdwJ2AzUEs8PzgPU+uD46Pjp+On56fbj5s3bwNvB48bpzOrP7NLu1+/Z79nv2QPnA+cE5wXmB+MI4AndCtkO0grSAtv85fro+en56fnp+Ofx3OXK4sbpzO7T7tfv2fDc8Nzw3PDbA+gD6QTpBeoF6wXpBuUG4gXiA+P/5/3p++n66frp+en56fjn9OLx3fHc8t/y4fPj8+Tz4vPi8+ID6wPrA+wD7QTwA/ED8APsAusA6/7r/ev86/vr++v66vrq+ur56vjp9uj37Pft9uz26/bq9un26QLuAu4C7gLvAvAC8gHyAfEA7//u/u397f3s/Oz87Pvs++z77Pvt++377vvv+vD58Pnw+e/57/nvAvEC8QLxAvEC8QHyAfIA8f/w/+/+7/7u/e797vzu/O787vzu/O/87/3w/vH98fzx+/L78/vz+/MB9gH2AfYB9QL0AfQA8wDy//H/8P7w/u/97/3v/e/97/3v/e/98P3x/vL/9P/0/vX99/33/ff99wH8AfwB/AD9AP0A/QD7//X/8v7x/vD+8P3w/e/97/3w/fD98P3x/fL+9QD8AP3//f/9//z+/P78AP4A/gD/AP8AAAAAAP//+f/z/vL+8f7w/vD98P3w/fD98P3x/fL+8//5AP8AAAAAAP/////+//4A/wD/AAAAAAAAAAAAAAD7//T+8v7x/vH+8P3w/fD98P3x/fH+8v71//sAAAAAAAAAAAAAAP8A/wAAAAAAAAAAAAAAAAAAAPz/9f7z/vL+8f7x/vH98f3x/fH98v7z/vb//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/P/2/vP+8v7x/vH+8f3x/fH98f7y/vP+9v/8AP8AAAAAAAAAAAAAAAAFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEQURBREFEgUSBhIGEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMFEwQTBBIEEgQSBBIEEgQSBBIEEgURBhEGEQYRBhIGEgYSBhIGEgYSBhMFEwUTBRMFEwUTBRMFEwUTBBMEEgQSBBIEEgQSBBIEEgQSBhEGEQYRBhEGEQYSBhIGEgYSBhMGEwYTBRMFEwUTBRMFEwUTBRMEEwQSBBIEEgQSBBIEEgQRBBEGEQYRBhEGEQYRBhEGEgYSBhIGEwYTBhMGEwYUBRQFFAUTBRMEEwQTBBIEEgQSBBIEEQQRBBEEEQYQBhAGEQYRBhEGEQYRBhIGEgYTBhMGEwYUBhQFFAUUBRQFEwQTBBMEEgQSBBIEEQQRBBEEEQQRBhAGEAYQBhAGEQYRBhEGEgYSBhMGEwYUBhUGFQYVBRUFFAUUBBMEEwQSBBIEEQQRBBEEEQMRAxEFEAYQBhAGEAYQBhEGEQYRBhIGEwcTBxUIFwkaCBsGGQUWBRQEEwQTBBIEEgQRBBEDEQMQAxADEAUPBQ8FDwYPBhAGEAYRBhEGEgcTBxQJFwwdDB8LIAcfBRoFFQQTBBIEEgQRAxEDEAMQAxADEAMQBQ4FDgUOBQ8GDwYPBhAGEQYSBxMIFQwaDh0NHQweCh8HHQUWBBMEEgQRAxEDEAMQAxADDwMPAw8FDQUNBQ4FDgUOBQ8GDwYQBhEHEgkVDRoNGw0aDBwLHQkcBhcEEwQSAxEDEAMQAw8DDwMPAw8DDwUMBQwFDAUNBQ0FDgUOBQ8GEAcSCRUNGg4aDRoMGgsbCBwFFwQTAxEDEAMPAw8DDgMOAw4CDgIOBQsFCwULBQsFCwUMBQ0FDgUPBhEIFQwaDRoMGQsZCRoGHAMYAxIDEAMPAw4CDQINAg0CDQIMAgwFCQUJBQkFCQQJBAoDCgMLAw0EDwYUChgMFwsWChUFFQAZ/xYBEAINAgwCDAILAgsCCwILAgsCCwUGBQYFBgQGBAcDBwIIAQgACAAKAg0HDgoLCA0GDQAK/Qv8DP4KAQgBCQEJAQkBCQEJAQkBCQEJBQMFAwUDBAMDBAIEAAX+BfwF/AX+BgMEBwYGCQQK/wb8A/0E/wYBBQEGAQYBBgEGAAYABgAGAAYFAAUABQAEAAMBAQH/AvwE+Qb2A/b9/v4EAAMGAQb9Afz/AP8FAQMEAQUBBAAEAAQABP8D/wP/Awb9Bv0G/QX9A/0B/v7/+QH0A+//7/f29gD3/v3+AAD7//cG9wr6BPoC/QEAAAD/Af8B/gH+Af4BB/oH+gb6BvoE+gL6/fn2+PX08e/t6fLj+uH84QPeCdkJ3gvrDO0I6wbyA/r//f7+/v79/v3//f8I9wj3CPcH9gb2BPUA9Pjt+uLz3e/T9Mf5wv/GCMIOvRDEEtcR3wzgCecE9P77/fz9/Pz9/P38/Qn0CfQJ9AnzCPMH8gXwAOX91vjQ9MD0rfil/akJrg2vELYSxw/UCtUF4v/0/fr8+/z7+/v7/Pv8CvIK8gryCvEK8QnxCPAF6QDX/87+wfin+KH8oweoC6sMsAbGBtMJ2QHs/Pf7+fv6+/r7+/v7+/sL8AvwC/AL8ArwCvAJ8AnwCe0O7gnU/qr8pfqjAKYFrAa0/dP48Pv0+/j7+fv5+/r6+vr6+vr6+gzvDO8M7wzvC+8L8ArxCfMM9xH5DOoCxv69+rP5s/y7AMb85fb49/r6+vv5+/n6+fr6+vr5+vn6De4N7g3uDe4M7gvvCvEN8xf2HPkW/gwBBP8D9wLyAPD97vfz7ffq+PL7+/r6+fn5+fn5+fn6+foO7A7sDuwO7A7sDusO7BjvLPI2+DH8HwMIDQMNAQ0ADfYD4vnZ9t716vf2+Pj4+Pn4+fn5+fn5+Q/rD+sP6hDqEegS5RPkHeUu6T3wOvUn/Q4IBAz/DPoO6wfT89Hv3/Ln8/D19ff2+Pj5+Pn4+fj5D+oP6hDqEOkV4xffGeAf4CrhOeE36CD4DQMDBv4G+Afp/tHsz+nf7ujy7/Py9fT29/n4+fj5+PkP6g/qEOoR6BXhF94Z4BzgJeAx3i3kFfcH/wIB/wH8AfP73u3W5+Tt7PLw8/Pz9PT3+Pj5+fr5+g/rD+sP6hDpE+IU3xTnFOkW6RrqFPEI+wP+Af////7/+/32+e/08fXz9/P49fX19fj5+fr5+vn7DuwO7A7sDuwP6RDqDvEO8A7xC/UH+gP9Av4B/gD+//79/vz9+fz4+/f79/z5/Pr8+/37/fv8+/wM7wzvC/AK8wn3C/oL+gv4CfgG+gP9Av4B/gD+AP7//v7+/f78/vr9+f75Af0E/wT+Af4A/f/9/wf1B/YG9wX6BP4GAAgACP0F/QP9Av4B/gH+AP4A/v/////+//7//f/7Af0GAQgCCAAD/wH/AP8AA/sD/AL9Af7/AwAEAgMDAQL/Av8B/gH+Af8A/wD/AP//////////AP8DAgoDCwQJAQMAAf8B/wEB/gH+Af8AAP0G/Qn+BQABAQAB/wH/Af8A/wD/AP8A/wD/////AAAAAQIECQQMBQkBAwABAAEAAQH/Af8A/wAA/gX9Cf4EAAAAAAH/Af8B/wD/AP8A/wD/AP8AAAAAAAABAQMFAwkDBwECAAEAAQABAP8AAAAAAAAAAf8CAAEAAAAAAAAA/wD/AP8A/wD/AP8A/wAAAAAAAAAAAQEBAgECAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5QPlA+UD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+UD5QPlA+UD5QPlA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPoA+cD5wPnA+cD5wPnA+cD5gPmA+YD5QPlA+UD5QPlA+UD5QPmA+YD5gPnA+cD5wPnA+cD5wPnA+gD6APoA+cD5wPnA+cD5wPmA+YD5QPlA+UD5APkA+QD5QPlA+YD5gPmA+cD5wPnA+cD5wPnA+cD6APoA+gD6APoA+cD5wPnA+YD5gPlA+UD5ALjAuMD4wPkA+UD5gPmA+YD5wPnA+cD5wPoA+gD6APoA+gD6APoA+gD6APnA+cD5gPmA+UD5ALhAd0B3ALeAuMD5QPmA+YD5wPnA+cD6APoA+gD6APoA+gD6APoA+gD6APoA+gD5wPnA+YC5QLjAtwB2AHYAdkC3wLkA+YD5gPnA+cD6APoA+gD6APoA+gD6QPpA+kD6QPoA+gD6APoAucC5gLlAuIB2gHXANcB2QHeAuMD5gPnA+cD6APoA+gD6APoA+gD6APpA+kD6QPpA+kD6QPpAugC6ALnAuUB4QHZAdcB1wDYAN0C4wPmA+cD6APoA+gD6APpA+kD6QPpA+oD6gPqA+oD6gPpAukC6QLpAugC5gHhANkB1gHVAdYB3ALkA+cD6APoA+kD6QPpA+kE6QTpBOkD6gPqA+oD6gPqAuoC6gLqAuoC6gHpAuQB2QHUAdQB1QHcAucD6QPpA+kD6QTpBOkE6QTpBOoE6gPrA+sD6wPrAusC6wLrAuwB7ADuAPEB7gHaAdMB0gLVA+QF8AXuBOsE6gTqBOoE6gTqBOoE6gTqA+sD6wPrAuwC7ALsAuwC7QDx//X+9P/uAN0B0wHSA9UH4wjyB/MF8ATsBOsE6wTqBOoE6gTqBOoD7ALsAuwC7ALsAu0C7QHw//T99P7v/un/3QHVAdME1wjeCOcI7wbyBe8F7ATrBOsE6wTrBOsE6wLtAu0C7QLtAu0C7gLuAfH/9Pvw/Ov85f7cANUC0wbXCNwJ4wrqCO8G8AXtBewF7ATsBOwE7ATsAu0C7QLtAu4C7gLuAu8B8P7x+u366fzi/tr/0wHQA9MH2QviDOkK7wfwBu4F7QXsBewF7ATsBOwC7gLuAu4C7gLuAu4C7wHv/Oz66frk+9v91/3T/s8AzwbUDd8N6AvtCe8H7gbtBe0F7QXtBe0F7QLwAu8C7wLvAu8C7wLu/+j64/jh99f40PzR/dD+zgHMCs4R1RDgDuYL6QjsB+0G7gXuBe4F7wXvAvIC8gLyAvEC8QLwAe/+5PjX9dD0yfXF+cT9xAHEBsQOxhPKFdET2A7hCewH7wbwBvAF8QXxBfEC9wL3AvYC9gL2AfUB9P7w+uT22PXR9sj5wf69BL4JwA3EFNAW2BLhDewJ8gf0BvUG9Qb2BfYF9gIAAv8C/wL/Av8B/gD+//38+/r2+uz90//FBb4JvwzED80T4xL0D/kM/An9CP0H/gb+Bv4G/gb+AgoCCgIKAgoCCwELAQv/DP4M/A38Bf7mAdEHxgzFEM4T2xL6DwsNCwsJCQgICAcIBgcGBwYHBgcCFAIUAhQCFAIVAhYBFwAa/x79HvwV/f7/6wPfDdoT5RL2Dw0MFwsZChQIEAcPBw4GDQYNBg0GDQEaARoCGgIbAhwCHQIgASYAKQAjAhgBD/4CAvUK8wz/CwwIEQcZCiMKIAgVBxIHEQYRBhAGEAYQAR0BHQEeAh4CHwMhAyUAK/st/iMFGAUUAg8DCQYIBgwFEAQUCR4PJQ4kCRkHFAcTBhIGEgYSBhEBHwEfAR8CIAIhAyMDJ/sw8TbyNP0jBhgIFgcSBRAEDwUQDSIVLRgqFSQLGQcUBxQGEwYTBhIGEgEgASABIAIhAiMEJwIt+zX1OfQ69zQDIgkaCBgFFgMTBhUSKBYtFigUJQ4cCBUHFAYUBhMGEwYTASABIAEhASICJgQyATf9OPk3+TT9MAgiChkIFwUVAhQEFw0hESETIBEkDSMIHQYWBhQGFAYTBhMBIAEhASEBIwErATj/Ovw5/DQAKgkhDBwJFwYUBBMCEgASARAHEw4aECMOJgkkBxoGFQUUBRQFEwAgACAAIQAjACz/OP45/DQALAQiBxoHFgYTBRIEEQMQAg8CDgQPCRMNHQwkCiUIHAUVBRQFEwUTACAAIAAhACL/Kf40/TL+KgAiAxkEFQUSBBEEEAMPAw8DDgMOBA8GEQkWCRsIIwcdBRUFEwUTBRMAHwAfAB8AIAAj/ir+Jv8eABcCEwMRAxADDwMPAw4DDgMOAw4DDgUQBxMGFQQbAxcDEwQSBBIEEgEcARwBHAEcAhoAGgAWARIBEQIQAg8CDgIOAg4CDQINAg0CDQINAw0EDgMOAQ//DwEPAhADEAMQARYBFgEVAhMDEAIPAgwCDQINAg0CDQINAg0CDAIMAgwCDAIMAgsBCgEH/wX9Bv0H/woBDAINAg0BDwEPAg4DDQQMAwsCCwILAgsCDAIMAgwCDAILAgsBCwELAQoBCgAJ/wb8A/wE+wX+BwAJAQoBCgEJAQkCCAMIBAgECQMJAgoCCgEKAQsBCwELAQoBCgEKAQoBCQAJAAj+BvsE+wP7BP0F/wYABwAHAQUBBQEFAgQDBAMFAgcCCAEJAQkBCgEKAQoBCgEKAQkBCQEJAAgAB/4G/AT8A/wD/gP/BAAEAAQAAwACAAIBAgEBAQEBAwEGAQgBCAEJAQkBCQEJAQkBCQEJAQgABwAG/wX/A/8B/wH/AQACAAIAAgABAAEAAQAAAAAAAAABAAQBBwEIAQgBCQEJAQkBCQEIAQgACAAHAAYABAABAAAAAAAAAAEAAQABAAEAAQAAAAAAAAAAAAAAAwEGAQcBCAEIAQgBCAEIAQgBCAAHAAcABQADAAEAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAADAQYBBwEHAQgBCAEIAQgBCAEIAAcABgAFAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAMBBQEHAQcBCAEIAQgBCAEIAQcABwAGAAUAAgABAAAAAAAAAAAAAAAAAg4CDgIOAg4BDgEOAQ4BDwEPAQ8BDwAPABAAEAAQAA//D/8P/w//D/8O/w7+Dv4O/g7+Df4N/g0CDgIOAg4CDgEOAQ4BDgEPAQ8BDwEPAQ8AEAAQABAAD/8P/w//D/8P/w7/Dv4O/g7+Dv4N/g3+DQIOAg4CDgIOAg4BDgEOAQ8BDwEPAQ8BEAAQABAAEAAQ/w//D/8P/w//Dv8O/g7+Dv4O/g3+Df4NAg4CDgIOAg4CDgEOAQ4BDwEPAQ8BEAEQABAAEAAQ/xD/EP8P/w//D/8O/g7+Dv4O/g3+Df4N/g0CDgIOAg4CDgIOAg4BDgEPAQ8BDwEQARAAEAARABH/EP8Q/w//D/8P/w7+Dv4O/g7+Df4N/g3+DQIOAg4CDgIOAg4CDgIOAQ8BDwEQARABEQERABIAEv8R/xD/EP8P/w/+Dv4O/g7+Df4N/g3+Df4NAg0CDQIOAg4CDgIOAg4CDwEPARABEAERARMAFP8U/xP+Ef8Q/g/+D/4O/g7+Df4N/g3+Df4N/g0CDQINAg0CDQIOAg4CDgIPAg8BEAERARIBFAAUABT/E/4S/hD+D/4P/g7+Dv4N/g3+Df4N/g3+DQINAg0CDQINAg0CDgIOAg8CDwIQAREBEgETABMAE/8T/hL+EP4P/g7+Dv4N/g3+Df4N/gz+DP4MAg0CDQINAg0CDQINAg4CDgIPAhACEQETARMBEwAT/xP/Ev8Q/g/+Dv4O/g3+Df4N/gz+DP4M/gwDDAMMAwwDDQMNAw0DDgMOAg8CEAIRARMBEwETABMAEv8S/xH+D/4O/g3+Df4M/gz+DP4M/gz+DAMMAwwDDAMMAwwDDQMNAw4DDwMQAxICFAIUARIAEgAS/xL+Ef4P/g7+Df4M/Qz9DP0L/Qv9C/0LAwsDCwMLAwwDDAMMAw0EDQQOAxADEgQUAxMBEQAQ/xD+Ef4Q/g7+Df0M/Qz9C/0L/Qv9C/0L/QsDCwMLAwsDCwMLBAwEDAQNBQ4FDwQQBA8FDAILAQv/Cv0K/wz+Df0M/Qz9C/0L/Qr9Cv0K/Qr9CgMKAwoDCgMKBAoECwULBgwHDQYNBQsFBwYEBAMBAf8A/gL/Bv4J/Qr8CvwK/Ar9Cv0K/Qn9Cf0JAwkDCQMJBAoECgUKBQoHCwgLBwsFCAYDCAAG/gL9AP7/AAAE/wb9CPsI+wn8CfwJ/An9Cf0J/QkDCQMJAwkECQQJBQkGCQgJCAkGCAUEBgAH/gf8A/0B/wABAAP/BPwG+wf7CPwI/Aj8CPwI/Aj9CAMIAwgDCAQIBAgFCAYICAgIBQYDBAAD/AP6A/sC/AL+AAD+Av0D/AX7BvsH+wf8B/wH/Af8B/wHAwgDCAMIAwcEBwQHBQYHBAcBBv4E+wH5AfgB+QL5AvoB+/7+/AH7AfoD+gX7BvwG/Af8B/wH/AcDBwMHAwcDBwMHBAYEBQUCBf4F+wT5AvYB9gH1AfUB9gD2/fn7/fr++gH7BPsF/Ab8BvwG/Ab8BgMHAwcDBwMGAwYDBgMFAwQEAQT9BPoD9AHwAO3/7v7v/PH79/v/+gD7A/sE/AX8BfwG/Ab8BvwGAwYDBgMGAwYDBgMGAwUDBQMEAwID/wP2AfH/7v/u/e/68/r7+gH6AvsE+wT8BfwF/AX8BfwF/AYDBgMGAwYDBgMGAgYCBgIFAgUCBAICA/sB9f7x/PD68vn2+P75AvoD+wT8BfwF/AX8BfwF/AX8BQIGAgYCBgIGAgYCBgIGAgYCBgIGAgQB/v/3/fP68vj0+Pj3//gD+gT7BfwF/AX8BfwF/AX8BfwFAgYCBgIGAgYCBgIGAgYCBwEIAQkBBwAB//v99vv1+Pb4+vgC+Qb7BvwG/AX8BfwF/AX8BfwF/QUCBgIGAgYCBgIGAgYBBwEJ/w/+Ef8L/gX9/v36/Pr6/PsA+wb8C/wL/Aj8BvwF/AX8Bf0F/QT9BAIFAgUCBQIGAgYBBwEI/RD6G/ob/g4AA/7//f38/vz//AL9Bv0O/BH9Df0H/QX9Bf0E/QT9BP0EAgUCBQIFAgUCBgEH/gz5GPcf9xn+CQACAP3+/P38/f3+/wEBAAr9Ev0S/Qr9Bv0F/QT9BP0E/QQCBAIEAgQCBQIFAQb7EPgc+h/6FvwE/v4A+wD5/vn++QH6BP0CDP4Y/hgAD/4G/QT9BP0D/QP9AwMEAwQDBAIEAgQBBPwM/Bv+HgEZ/w3/AAP4Avf+9/35AP0CBf4V/Bv9Gv8P/gX9A/0D/QL9Av0CAwMDAwMDAwIDAgIAAv8GBwkLCw4ECQT8BvYD9//4/Pn+/gIE+QvyCvMF+QL9Af0C/QL9Av0C/QIEAgQCAwIDAQMAA/0F9gz0EfES8AnuCO0F9QH4//j++P3y//L28+rx7fH1+Pv+/AD8AfwB/QH9AQQBBAEEAQQABP8G+QrxDu4S6RDnC+YI6wP2AfgA+f/4/fP77vXt7O7t8fT1+Pr7//wA/AD9AP0ABAEEAQQBBAAF/QnzDu4R8RHuDuwJ8AT2AvkB+gD6//n9+Pv29/Tx9e758fb19fv9/P/9AP0A/QAFAQUBBQAF/wX7CfEP8xH4D/cL9wb5A/oC+wH7APv/+/77/Pv5+/b88f7x+vbz+/v9//3//QD9AAUBBQEFAAX/BPsH9BD6EP8N/gn8BfwD/AL8AfwA/P/8/vz8/fr9+P/0//P4+vT++f3+/f/9AP0ABQEFAQUABQAF/Qf9DgAOAQ0AB/4E/gP+Av4B/gD+//7+/v3++/75//b89ff69/37/f/9//0A/QAFAQUBBQEFAAcCCgcMBQ0BCwEG/wT/Av8B/wH+AP7//v///f/8//n/9vz1+vj9+v79//0A/QD9AAQBBAEFAQUBCQcMDw0IDAIIAQQAA/8C/wH/Af8A/wD////+//3/+//4//f/+P/4//0A/QD+AP4ABAEEAQQBBQELBQ0LDQcKAwUBAwACAAIAAQABAAAAAAD/AP8A/gD9APsB+QL4Afn//QD+AP4A/gADAAMBAwEDAQcCCQQJBQUCAwECAAIAAQABAAEAAAAAAAAA/wD/AP4A/QH8A/sC/QD+AP8A/wD/AAIAAgACAAEAAQACAQICAgECAQEAAQABAAEAAQAAAAAAAAD/AP8A/wD/Af8B/wAAAP8A/wD/AP8AAQABAAEAAAAAAAAAAAAAAAEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAQEBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADAAMAAwADAAQABAAEAAQABAAEAAQABQAFAAUABQAEAAQABAAE/wP/A/8D/wP/A/8D/wP/AgADAAMAAwADAAMABAAEAAQABAAEAAQABAAFAAUABQAFAAQABAAEAAT/A/8D/wP/A/8D/wP/Av8CAAMAAwADAAMAAwAEAAQABAAEAAQABAAFAAUABQAFAAUABQAEAAT/BP8D/wP/A/8D/wP/A/8C/wIAAwADAAMAAwADAAQABAAEAAQABAAEAAUABQAFAAUABQAFAAQABP8E/wP/A/8D/wP/A/8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAEAAUABQAFAAUABQAGAAUABQAE/wT/A/8D/wP/A/8C/wL/Av8CAAMAAwADAAMAAwADAAQABAAEAAQABQAFAAUABQAFAAYABgAFAAT/BP8D/wP/A/8C/wL/Av8C/wIAAwADAAMAAwADAAMABAAEAAQABQAFAAYABgEFAAUABgAGAAX/BP8E/wP/A/8D/wL/Av8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAFAAUABwEHAQYABQAGAAcABv8E/wT/A/8D/wL/Av8C/wL/Av8CAAMAAwADAAMAAwADAAMABAAEAAUABgAIAAgBBwAG/wcACP8G/wT/A/8D/wL/Av8C/wL/Av8C/wIAAwADAAMAAwADAAMAAwAEAAQABQAGAAkBCQEH/wb+B/4J/wb/BP8D/wL/Av8C/wL/Av8B/wH/AQACAAIAAgADAAMAAwADAAT/BP8F/wYACQAJAAP/Af0E/Qf9Bf4D/gL+Av4C/gL/Af8B/wH/Af8BAAIAAgACAAIAAwAD/wP/BP8E/gX+Bf4G/Qb+Af7//gD9Av0C/QL9Av4C/gH+Af4B/wH/Af8B/wEAAgACAAIAAgAC/wP/A/8E/gX9BP0D/QL9Av0B/v/9/vz9/P/8Af0B/QH+Af4B/gH+Af8B/wD/AAACAAIAAgAC/wL/Av8D/gX9Bv0F/QL+AP/+//7+/f37/Pz8//wC/AL9Av0B/gH+AP4A/wD/AP8AAAEAAQAB/wH/Av8C/wP+Bf0H/Qb9Af7/APwA+//6//j+/P0A/AL8AvwC/QH+AP4A/wD/AP8A/wAAAQAB/wH/Af8B/wL/Av4E/Qf9Bv0B/f39+/z6/fr/9//4/vz9//0B/QL9Af4A/gD///////////8A/wD/AP8A/wH/Af8B/gP9A/0B/v79+/z6/Pr8+v74//X/9/76//7+AP4A/v///////////////wD/AP8A/wD/AP8A/wD+//79//sA+v/5/vj+9/73/vX/8//0/vb/+v/9//7//v/+//7//v/+//7/AP8A/wD////////////9APsB+QH4AvUC8wL0AfP/8f/w/vH+9P/4//z//f/+//7//v/+//7//v/////////////////+AP0A+wH5AvcD8wPxA/EB8P/w//D/8f71//kA/AD9AP0A/QD+AP4A/gD+/////////////v/+AP4A/QH8AvoD9wPyA+4C6wHsAO7/8P/y//cA+gD8APwA/QD9AP0A/QD+AP7//////////v/+//4A/gD9AfwC+gP2Au8D7ALrAusB7QDw//QA+QD7APwA/AD9AP0A/QD9AP0A/f/+//7//v/+//7//gD+AP0B/QP7A/YD7wPtAuwC7AHtAPD/9QD6AfwB/AH9Af0A/QD9AP0A/QD9/v7+/v7+//7//v/+AP4A/gH9A/0C+gPzA/AD7gLuAfAB9AH6AfwB/QH9Af0B/QH9Af0B/QH9Af3+/v7+/v7+/v7+//7//gD+Av4C/gH9AfsC+AP2A/YE+AP8Av8B/gH9Af0B/QH9Af0B/QH9Af0B/f7+/v7+/v7+/v7+/v/+AP4C/gL+AP8A/wH+Av0D/gQAAgH/A/4CAf4C/QL9Av0B/QH9Af0B/QH9/f79/v3+/f79/v3+/v7//wH+Af7///8AAQECAQIBAQIAAgAC/QT/AgP/Av4C/QL9Av0B/QH9Af39/v3+/f79/v3+/P78//wA/v/+/v3//wABAQEBAQAAAQEBBAIBBP8FBQEE/gL9Av0C/QL9Av0C/f39/f38/fz+/P77/vr++v/7/vv+/f4BAQMBAQAAAP4B/wMDAQQABf8G/wX+A/4C/QL9Av0C/QL9/P38/fz9/P37/fr9+P34/ff8+v3+/QIAAgAB/wD//wH+AgH/A/4G/gb+Bf4D/gP9Av0C/QL9Av38/fz9/P37/fv9+f32/PX79fv4+/z8//0A/gD+AP4A/wH+Av4F/gb+Bv8F/wP+A/0C/QL9Av0C/fz9/P38/fv9+v34/PT79Pv1+/f7+vv9/P/9AP4A/gD+Af4E/wb/Bv8G/wb/BP4D/QL9Av0C/QL9/P38/fz9+/36/ff89Pv0+/X79vv5/P39//0A/gD+Af4B/gT/Bv8G/wb/Bv4E/gL9Av0C/QL9Av38/fz9/P37/fr99/z0/PT89fz2/Pv8/v3//f/+AP4B/gH+A/8F/wb/Bf4F/gP9Av0C/QL9Af0B/f39/f38/fz9+vz4/Pb89v32/Pj9/P3+/f/9//4A/gD+Af4C/gP/BP8E/gP9A/0C/QH9Af4B/gH+/f39/f39/P37/fn9+P34/fj++v79/v7+//7//gD+AP4B/gH+Av4D/gP+Av0C/QH9Af4B/gH+Af7+/f79/v39/f39+/36/fr++v78/v7+//7//v/+AP4A/gH+Af4B/gL+Av4C/QH9Af4B/gH+Af4B/v7+/v7+/f79/v39/fz9+/78//7+/v7//v/+AP4A/gD+AP4B/gH+Af8B/wH+Af4A/gD+AP4A/gD+//7//v/+//4A/gD+//7+/v7+//7//v/+//4A/gD+AP4A/gD+AP8A/wD/AP8A/v/+AP4A/wD/AP///v/+AP4A/gH/Af8B/wD/AP7//v/+//4A/gD+AP4A/gD+AP8A/wD///////////8A/wD/AP8A/wD/AP8A/wD/Af8C/wL/Af8A/wD+AP4A/gD+AP4A/gD/AP8A/wD/AP///////////wD/AP8A/wD/AP8A/wD/AP8AAAEAAQAA/wD/AP8A/wD/AP4A/wD/AP8A/wD/AP8A/wD//wD/AAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAL/AgACAAIAAgACAAEAAQABAQEBAQEBAgAD/wP/A/4D/gL+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8CAAIAAgACAAIAAQABAAEBAQEBAQECAAMABP8E/gP+A/4C/gH+Af4B/gH+AP4A/gD+AP4A/gAC/wL/AgACAAIAAgACAAEAAQEBAQEBAQIBAwAF/gX+BP4D/gL+Af4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wIAAgACAAIAAQABAQEBAQEBAgIDAAH/AP0C/QP+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8CAAIAAgACAAEBAQEBAQECAQAA/AD9/v/+Av4C/gL+Af4B/gH+AP4A/gD+AP4A/gAC/wL/Av8C/wL/AgACAAIAAgABAQECAQIA/wD6//n//P8C/wL+Av4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wL/Av8C/wIAAgACAAEBAQIBAgAAAPkA+P/8/wL/Av8C/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8C/wL/AgACAAIAAgEBAgADAAIA/AD4////A/8D/wL/Av8B/gH+AP4A/wD/AP8A/wAC/gL+Av8C/wL/Av8C/wIAAgACAQEDAAYABAD9APsA//8F/wX/A/8C/wH/Af8A/wD/AP///////wL+Av4C/gL+Av8C/wL/AgADAAIBAQMABQD/APkB9wH5AQIBBwAG/wT/Av8B/wD/AP//////////Av4C/gL+Av4C/gL+A/8D/wMAAwECAAD7AfQB8QHwAfID+QMCAAb/Bv8D/wH/AP////////////8C/QL9Av0C/gP+A/4D/gT+BP4D/AH3//UA8gDvAO4A8QL3BPwCAP8E/gP/Af8A//////////7//gL9Av0C/QL9A/0D/QP9BPwE+gH1//L+9fz6/Pf89P31AvYE9wP7AAH/Av8A///////+//7//v/+Av0C/QL9A/0D/QP8A/wE+wP3AfL/8P31/QD+9v/tAvEF9AX0BPcB/gAAAAAA/wD+AP4A/gD+AP4C/AL8AvwD/AP8A/wE+wT7AvUB8QDs/+v/8gHoAuQF6AfuBe8D9QH7AP///wD+AP0A/QD9AP0A/QL8AvwC/AL8A/sD+wP7A/gC8gHuAOX/3ADbANsB3QXcB94E5QLxAvYB+wD9AP0A/QD9AP0A/QD9AvwC/AL8AvsC+wL7A/oC9gHwAuwA4v7X/tX/1QHWBNYG2QTiAu4D8wL4AfsB/AH8AfwB/AH8AfwC/AL8AvsC+wL7AvoC+QL2AfAB7P/k/df+1P/SAdIE1QXaBOYD7wLzAvgC+gL7AfsB/AH8AfwB/AL8AvwC+wL7AvsC+gL5AvcB8QDsAOb/2//VANIB0gPWBN0D5wPvA/QC+AL6AvsC+wL8AvwC/AL8AvwC/AL7AvsC+wL6AvkC+AHzAOwA5QDeANcB0gLSA9cE3gTmBO4D9QP4A/oC+wL7AvsC/AL8AvwC/AL8AvwC+wL7AvsC+gH5AfYA7gDkAN0B1wLTAtME1wXcBeQE7gP3A/kD+gP7A/sC+wL8AvwC/AL8AvwC/AL8AvsC+wL6AfoB+ADzAOcA3gHXAtMC0wTVBNsE5QTyBPkE+gP7A/sD+wP8A/wD/AP8AvwC/AL8AvwC/AL7AfsB+gD6APj/8f7o/94A2AHYA9wF5AXwBPgE+gT7BPsD+wP8A/wD/AP8A/wC/QL9Av0C/AL8AvwB+wH7APv/+//5/fL86v7kAeQF6gbyBvsG/gb8BfwE/AT8BPwD/AP8A/wD/AP9Av0C/QL9Av0C/AL8AfwA/AD8AP4A/P31/vAB7gT0BvwHAQgACf4G/QX9BP0E/QT9A/0D/QP9A/4D/gP+A/0C/QL9Av0C/AH8AP0B/gH+AfsB9wL1BPkF/gYBCQEK/wj/Bv4F/QT9BP0D/QP9A/0D/gP+A/4D/gP+Av4C/gL9Av0E/wX/Bv0F/AT5A/gE+QT8AwEIAgsBCQEG/wX+BP4E/gT+A/4D/gP/A/8D/wP/A/8D/wIAAAMCBgUNCAoIBAcABv4E/QX+BQEEBwgKDQgMBggBBf8E/gT+A/4D/gP+BP8E/wT/BP8EAAMAAQP+DP8TABUCEQMFBv8H/wT+Bf4JAQkMDBEPEQ4MCQMF/wT/BP8D/gP+A/4E/wT/BAAEAAQABAEDBAELARIBFAIOBAII/Qf9Bf0F/An+CwkMDg0OCwcHAgUABP8D/wP/A/8D/wUABQAFAAUABQAFAQUEBQcGCQYIBgIH+wf7BvwG/AX6B/gI/Aj/BwEHAgYBBAAD/wP/A/8C/wL/BQAFAAUABgAGAAcBCQMKBAkDCQEI/gf9B/0G/Qb8BvwH+Qf5BvsE/QP/BAAD/wL/Av8C/wL/Av8GAAYABgAGAAcACAELAgwDDAILAgkAB/4G/gb+Bf0F/QX9BvwE/QL+Af4B/gH/Af8B/wH/Af8B/wYABgAGAAcACAAKAAwBDQMMBAsECQEHAAb/Bf8F/gT+BP4E/wMAAQAA///9AP4A/wD/AP8A/wD/BgAGAAYABwAIAAv/DAANAwwFCgQIAgYABgAF/wT/BP8DAAMAAgEAAf4A/f39/P/+//////8A/wAGAAYABwAHAAkACwEMAgwFDAYJBAcCBgEFAAQABAADAAMAAgEBAf8C/QH7/Pv7/f3+/////wD/AAYABgAGAAcACQEMAwwEDAUMBgkEBgIFAQQBBAADAAMBAgEBAQAC/gP8Avr9+vr7/P7//v/+AP4ABgAGAAYABwAKAAwBDQMMBAwFCAMGAgUBBAEDAQMBAgECAQEBAAL9A/oD+P/4+/n8/f/+//4A/gAFAAUABgAHAAr/DQANAwwECgMGAgUBBAEDAQMBAgECAQEBAQEAAv0C9wP1AfX9+P39//4A/gD+AAQABAAFAAYACf8MAA0DCwMHAgUCBAEDAQMBAgECAQEBAQEAAQAB/gL3AvMC9P/4/v3//gD+AP4AAwADAAMABAAGAAgACQIHAgQBAwEDAQMBAgECAQIBAQEBAQABAAH/AfsC9wL3AfoA/QD+AP4A/gACAAIAAgABAAEAAQACAQIBAgECAQIBAgECAQIBAQEBAQEBAAEAAQAB/wH+Af4A/gD/AP8A/wD/AAEAAQABAAAAAAAAAAAAAQECAQIBAgECAQIBAQEBAQEBAQEAAQABAAEAAQAAAAAAAAAA/wD/AP8AAQAAAAAAAAAAAAAAAAAAAAEBAQEBAQIBAQEBAQEBAQEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAA"}};var Fi=(i,e,t)=>i+(e-i)*t,Uu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Yp=-200,Zp=[-106,367],Lc=[-5,30.8],Lu=[-6.2,-91.3],Fu=[-7.5,133.2],ma=Math.hypot(...Lu),r_=Math.hypot(...Fu),Ni=132,Eo=342;function Ou(i,e=0){let t=[Zp[0],Zp[1]+e],n=0,s=0,r,a,o,l=1-.24*Math.sin(Math.PI*Math.min(1,Math.max(0,(i-Ni)/(Eo-Ni)))),c=r_*l;for(let h=0;h<24;h++){n=s/2;let d=Math.cos(n),u=Math.sin(n);r=[Yp+d*Lc[0]-u*Lc[1],i+u*Lc[0]+d*Lc[1]];let f=t[0]-r[0],g=t[1]-r[1],A=Math.min(Math.hypot(f,g),ma+c-.01),p=Math.atan2(g,f)+Math.acos((ma*ma+A*A-c*c)/(2*ma*A));a=[r[0]+ma*Math.cos(p),r[1]+ma*Math.sin(p)],s+=.6*(p-Math.atan2(-Lu[1],-Lu[0])-s)}return o=Math.atan2(a[1]-t[1],a[0]-t[0])-Math.atan2(Fu[1],Fu[0]),{"bench-fist":[Yp,i,n],"bench-fore":[...a,s],"bench-upper":[...t,o,l]}}var To=(...i)=>e=>{let t=0;for(;t<i.length-1&&e>=i[t+1][0];)t++;return e<=i[0][0]||t===i.length-1?i[t][1]:Fi(i[t][1],i[t+1][1],Uu(i[t][0],i[t+1][0],e))},Os=240,Nu=i=>e=>{let t=Math.min(i.length-1.001,Math.max(0,e*Os)),n=t|0;return Fi(i[n],i[n+1],t-n)};function ga(...i){let e=To(...i),t=Math.ceil(i.at(-1)[0]*Os)+1,n=new Float32Array(t);for(let s=1;s<t;s++)n[s]=n[s-1]+e((s-.5)/Os);return Nu(n.map(s=>s/n[t-1]))}function zu(i,e,{g:t,hz:n,damp:s,floor:r=1e9,back:a=0}){let o=Math.ceil(e*Os)+2,l=2*Math.PI*n,c=new Float32Array(o),h=new Float32Array(o),d=[],u=1/Os/4,f=Math.min(r,i(0)+t/l/l),g=0,A=i(0);for(let p=0;p<o;p++){c[p]=f-i(p/Os),h[p]=r-f;for(let m=1;m<=4;m++){let w=i(p/Os+m*u),E=(w-A)/u;A=w,g+=(t-l*l*(f-w)-2*s*l*(g-E))*u,f+=g*u,f>r&&(f=r,g>45?(d.push([p/Os,g]),g*=-a):g=0)}}return{drop:Nu(c),lift:Nu(h),hits:d}}var Jp=(i,e)=>[[452,i],[1051,i],[516,i],[955,i],...e,[598,764],[869,764],[575,812],[888,812]],ku=i=>18*(1-Uu(.3,1,(734.8-i)/208.4)),a_=i=>{let e=(734.8-i)/208.4,t=i-254+ku(i),n=585-72*e-52*e*e;return Jp(i,[[633,i-40],[833,i-40],[641,i-144],[829.5,i-144],[665.5,t],[807,t],[738,t-40-37*e],[687.5,n],[778,n],[607+33*e*e,625-11*e*e],[861-38*e*e,625-11*e*e]])},gr=(i,...e)=>[i,Jp(i,[[e[0],i-40],[e[1],i-40],...e.slice(2)])],va={sumo:{keys:[gr(734.8,652,806,[653,578],[810,593],[667,490],[798,490],[732,447],[683,588],[774,589],[609,627],[856,626]),gr(693.2,652,806,[654,548],[811,550],[667,454],[800,454],[737,415],[689,551],[779,552],[607,625],[862,628]),gr(650.4,632,836,[640,507],[829,507],[665,413],[808,413],[737,359],[685,541],[786,542],[597,627],[870,624]),gr(610,633,833,[641,469],[829,468],[666,367],[807,367],[737,306],[687,524],[782,525],[600,632],[863,634]),gr(565.2,634,832,[641,421],[830,421],[664,317],[808,317],[737,251],[686,483],[785,484],[618,610],[849,611]),gr(549.2,635,832,[642,409],[829,408],[665,298],[809,299],[737,229],[685,476],[785,477],[624,609],[845,609]),gr(526.4,636,832,[643,384],[828,385],[665,271],[808,271],[737,192],[685,461],[784,462],[636,610],[829,611])],path:a_,fade:[.25,.75],end:[.4,.8],flow:qp.sumo,feet:764,shapes:[[8,8,46,8,50],[9,9,46,8,50],[10,10,52,8],[8,9,24,5],[8,11,20,3],[9,12,20,3],[11,12,30,4],[11,13,28,5],[12,14,28,5],[13,15,24,6],[14,16,24,6],[15,17,32,30],[16,18,32,30]]}};function o_({keys:i,path:e,shapes:t},n,s){let r=e(n),a=i[s][1],o=i[s+1][1],l=t.map(([c,h,d,u,f])=>{let g=r[c],A=f?g:r[h],p=v=>[r[v],a[v],o[v]],[m,w,E]=p(c),[y,T,b]=p(f?c:h);return[g[0],g[1],A[0]-g[0],A[1]-g[1],d,u,f||0,w[0]-m[0],w[1]-m[1],T[0]-y[0],T[1]-y[1],E[0]-m[0],E[1]-m[1],b[0]-y[0],b[1]-y[1]]});return(c,h)=>{let d=0,u=0,f=0,g=0,A=0;for(let p of l){let m=c-p[0],w=h-p[1],E=0,y;if(p[6]){let b=Math.hypot(m/p[4],w/p[6]);y=b<=1?0:(b-1)*Math.min(p[4],p[6])}else{let b=p[2]*p[2]+p[3]*p[3];E=b?Math.min(1,Math.max(0,(m*p[2]+w*p[3])/b)):0,y=Math.max(0,Math.hypot(m-E*p[2],w-E*p[3])-p[4])}let T=p[5]/(y*y+40);d+=T,u+=T*Fi(p[7],p[9],E),f+=T*Fi(p[8],p[10],E),g+=T*Fi(p[11],p[13],E),A+=T*Fi(p[12],p[14],E)}return[u/d,f/d,g/d,A/d]}}function l_({box:[i,e],step:t,w:n,h:s,data:r}){let a=atob(r),o=Int8Array.from(a,l=>l.charCodeAt(0));return(l,c,h,d)=>{let u=Math.min(n-1.001,Math.max(0,(c-i)/t)),f=Math.min(s-1.001,Math.max(0,(h-e)/t)),g=u|0,A=f|0,p=u-g,m=f-A,w=2*(l*n*s+A*n+g),E=2*n;for(let y of[0,1])d[y]=Fi(Fi(o[w+y],o[w+y+2],p),Fi(o[w+E+y],o[w+E+y+2],p),m)/4;return d}}function $p(i,e,t,n,s,r,a=52,o=44){let{keys:l,flow:c,feet:h,order:d=2.1,fade:u=[.3,.7],end:f}=i,g=Math.min(...t.map(C=>C[0]))-16,A=Math.min(...t.map(C=>C[1]))-16,p=Math.max(...t.map(C=>C[2]))+24,m=Math.max(...t.map(C=>C[3]))+6,w=new Yt(1,1,a,o),E=w.attributes.position,y=E.count,T=new Float32Array(y),b=new Float32Array(y),v=new Float32Array(y*2),M=new Float32Array(y*2);for(let C=0;C<y;C++)T[C]=Fi(g,p,E.getX(C)+.5),b[C]=Fi(A,m,.5-E.getY(C)),E.setXYZ(C,...n(T[C],b[C]),0);w.setAttribute("ua",new nn(v,2)).setAttribute("ub",new nn(M,2));let z=new xt({transparent:!0,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},m:{value:0},...r.uniforms},vertexShader:"attribute vec2 ua,ub;varying vec2 p,q,w;void main(){p=ua;q=ub;w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(r.glsl+"varying vec2 p,q,w;uniform sampler2D a,b;uniform float m;vec4 s(sampler2D t,vec2 u){ vec4 c=texture2D(t,u); c.a*=step(0.,min(min(u.x,u.y),min(1.-u.x,1.-u.y))); return vec4(c.rgb*c.a,c.a); } void main(){ vec4 c=mix(s(a,p),s(b,q),m); if(c.a<.01)discard; vec2 e=2./vec2(textureSize(a,0)); vec4 n=mix(s(a,p+e)+s(a,p-e)+s(a,p+vec2(e.x,-e.y))+s(a,p-vec2(e.x,-e.y)),s(b,q+e)+s(b,q-e)+s(b,q+vec2(e.x,-e.y))+s(b,q-vec2(e.x,-e.y)),m); gl_FragColor=vec4(alive(c.rgb/c.a,n.rgb/max(.01,n.a),w),c.a); }")}),B=new It(w,z);B.frustumCulled=!1,B.renderOrder=d;let L=null;B.other={};let W=c?.data&&l_(c),D=[0,0];return B.pose=(C,q)=>{let K=C+(q?1e4:0),Z=J=>q&&B.other[J]||e[J];if(K===L)return;L=K;let le=0;for(;le<l.length-2&&(C-l[le+1][0])*(l[1][0]-l[0][0])>0;)le++;let te=t[le],ae=t[le+1],me=o_(i,C,le),Me=(C-l[le][0])/(l[le+1][0]-l[le][0]),ze=C-(l[le][0]+l[le+1][0])/2;z.uniforms.a.value=Z(le),z.uniforms.b.value=Z(le+1),z.uniforms.m.value=Uu(...le===l.length-2&&f||u,Me);for(let J=0;J<y;J++){let Ne=T[J],De=b[J],[Ke,Be,qe,Ue]=me(Ne,De);W&&W(le,Ne,De-ze*(h?Math.min(1,Math.max(0,(h-De)/214)):1),D);let at=Me*D[0],_t=Me*D[1],de=(1-Me)*D[0],Y=(1-Me)*D[1];v[J*2]=(Ne+Ke-at-te[0])/(te[2]-te[0]),v[J*2+1]=1-(De+Be-_t-te[1])/(te[3]-te[1]),M[J*2]=(Ne+qe+de-ae[0])/(ae[2]-ae[0]),M[J*2+1]=1-(De+Ue+Y-ae[1])/(ae[3]-ae[1])}w.attributes.ua.needsUpdate=w.attributes.ub.needsUpdate=!0},B}var zs={"bench-body":[275,70,876,837],"bench-legs":[332,449,819,641],"bench-chest":[465,304,687,437],"bench-bar":[21,705,1130,957],"bench-fist":[543.7,809.4,614.9,874.1],"bench-fore":[540.1,737.6,604.1,859.2],"bench-upper":[530.3,811.2,623.1,990.4],sumo0:[543.2,369.6,928.8,831.2],sumo1:[543.2,332,928.8,831.2],sumo2:[543.2,288,928.8,831.2],sumo3:[543.2,227.2,928.8,831.2],sumo4:[543.2,178.4,928.8,831.2],sumo5:[543.2,158.4,928.8,831.2],sumo6:[543.2,124,928.8,831.2],sarm:[618.4,333.6,860.8,518.4],sbar:[420,652.8,1052,816.8],sl:[640,693.6,691.2,756],sr:[780.8,693.6,835.2,756],coach0:[176,64,452.8,838.4],coach1:[176.8,64,460,838.4],coach2:[176,64,452.8,838.4],desk:[178,88,975,836],...Object.fromEntries([0,1,2,3,4].map(i=>["turn"+i,[612,92,944,432]]))},c_=[[276,102],[587,122],[599,329],[290,366]],Xu=["bench-body","bench-upper","bench-chest","bench-fore","bench-legs","bench-bar","bench-fist"],jp=["gym",...Xu.map(i=>"gym-"+i)],h_=[...Object.keys(zs).filter(i=>!Xu.includes(i)).map(i=>"gym-"+i),...[1,2,3,4].map(i=>"gym-down"+i),"gym-icon","gym-app"],ks=9.3,Aa=10,em=10.2,u_=ks+Aa+em,f_=1.1,Gu=.3,Ji=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Bt=(i,e,t)=>{let n=Ji((t-i)/(e-i));return n*n*(3-2*n)},hn=(i,e,t)=>i+(e-i)*t,wi=(i,e,t)=>i>0?Math.exp(-i/t)*Math.sin(2*Math.PI*i/e):0,Ar=1,zc=2.8,gi=3.6,gn=6.85,d_=ga([0,0],[.45,.8],[1.1,1],[1.55,.45],[zc-Ar,0]),p_=ga([0,0],[.24,.8],[.62,.36],[.95,.09],[1.55,.07],[2.05,.36],[2.55,.72],[2.95,.34],[gn-gi,0]),Uc=i=>Bt(4.3,4.7,i)*(1-Bt(5.5,6.1,i))*(.8*Math.sin(i*57)+.5*Math.sin(i*83+1)),Hu=i=>i<Ar?Ni:i<gi?hn(Ni,Eo,d_(i-Ar)):hn(Eo,Ni,p_(i-gi))+Uc(i),m_=zu(Hu,ks,{g:5160,hz:4.1,damp:.07}),g_=To([0,.12],[Ar,.25],[zc,.55],[gi,.62],[4.4,1],[5.6,1],[gn,.72],[gn+1.9,.28]),v_=To([Ar,0],[zc,.22],[gi,.22],[gi+.3,.5],[4.6,.62],[5.7,.45],[gn,.08],[gn+1.2,0]),xa=.65,xr=3,Co=3.92,Si=5.1,Vn=7.95,Fc=8.1,Nc=8.42,A_=ga([0,0],[.28,.11],[.5,.13],[.9,.62],[1.25,.72],[1.6,.36],[1.8,0]),x_=ga([0,0],[.35,.09],[.8,.09],[1.25,.3],[1.75,.6],[2.1,.4],[2.4,.26],[2.65,.24],[Vn-Si,0]),__=ga([0,0],[.35,.62],[.66,1],[Co-xr,.92]),tm=i=>i<xa?0:i<xr?A_(i-xa):i<Si?1-__(i-xr):x_(i-Si),Oc=va.sumo.keys[0][0],y_=va.sumo.keys.at(-1)[0],nm=i=>hn(Oc,y_,tm(i))+(i<Si?7*wi(i-Co,.3,.12):0),Wu=zu(nm,Aa,{g:4360,hz:2.9,damp:.08,floor:Oc,back:.3}),Kp=Wu.hits.filter(i=>i[0]>xr),M_=To([0,.1],[xa,.35],[1.4,.75],[2.4,.35],[xr,.25],[Co,.5],[4.5,.2],[Si,.4],[6.2,1],[7.4,1],[Vn,.75],[Vn+1.6,.3]),w_=5.32,vr=5.5,S_=6.05,Vu=`uniform vec4 heat,lamp;uniform vec3 amb,lampc;float rnd2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
vec3 alive(vec3 c,vec3 near,vec2 w){ float l=dot(c,vec3(.3,.6,.1)), s=smoothstep(.08,.24,c.r-c.b)*smoothstep(.08,.20,c.b/max(c.r,.01))*smoothstep(.12,.32,c.r), b=exp(-pow((w.x*.5+w.y-heat.y)/.15,2.));
  c=max(vec3(0.),c+(c-near)*s*(heat.x*1.9-.5)); c.gb*=1.-heat.z*vec2(.15,.18)*s; c+=${Bc}*(s*smoothstep(.30,.62,l)*heat.x*(.06+.50*b)+(1.-s)*l*b*.35);
  float f=lamp.z/(1.+pow(distance(w,lamp.xy)/.55,2.)); return c*amb+(c*1.7+.012)*lampc*f; }`,b_="uniform vec4 abc;uniform float drop;vec2 bow(vec2 p){ float x=abs(p.x), a=abc.x, L=abc.z-a, k=drop/(a*L+L*L/3.); if(x<a) return vec2(p.x,p.y+k*(a*a-x*x)*.5); float t=min(x,abc.y)-a, w=-k*(a*t+t*t*.5-t*t*t/(6.*L)); if(x<abc.y) return vec2(p.x,p.y+w); float e=atan(k*(a+t-t*t/(2.*L))), d=x-abc.y; return vec2(sign(p.x)*(abc.y+d*cos(e)-p.y*sin(e)),w+p.y*cos(e)-d*sin(e)); }",E_={"bench-bar":{n:3,arc:[135,108.6,82],rx:33,cy:126,ry:123,hub:[190,221,103,154],abc:[200,350,384],R:121},sbar:{n:2,arc:[101,78.6,0],rx:27,cy:103,ry:99,hub:[138,159,83,122],abc:[71,190,232],R:78}};function im(i,{projector:e,shadow:t,quad:n,frag:s,rnd:r,LIVE:a,breath:o}){let l=[{fit:1.08,y:[1.04,.82],x:[0,0],z:4.75,pz:5.6,flip:1,off:0},{fit:1.06,y:[1.06,.9],x:[-.22,.02],z:4.75,pz:5.5,flip:-1,off:-.28},{fit:.78,y:[1.14,.86],x:[.3,.04],z:4.7,pz:4.25,flip:1,off:1.35}],c=new Rn,h=e(i.gym,{src:[0,.9,4],f:1.0164,hy:.4814,far:16228990,back:-3.4,rim:1}),d=14,u=-3.4,f=h.uniforms;Object.assign(f,{blur:{value:.5},dim:{value:new O(1,1,1)},pool:{value:new St(0,1.2,1.5,0)},gloss:{value:new Ge(0,0)},lite:{value:0}}),h.fragmentShader=`uniform float blur,lite;uniform vec3 dim;uniform vec4 pool;uniform vec2 gloss;
`+h.fragmentShader.replace("vec3 c=texture2D(map,uv).rgb;",`vec3 c=texture2D(map,uv).rgb; float soft=blur*(al>.5?smoothstep(.2,3.,-w.z)+.4*smoothstep(1.6,3.4,w.z):1.); vec2 ux=dFdx(uv)*2048., uy=dFdy(uv)*2048.;
      if(soft>.02){ float lod=max(0.,.5*log2(max(dot(ux,ux),dot(uy,uy)))); vec3 wide=vec3(0.); if(lite>.5) wide=textureLod(map,uv,lod+soft*2.8).rgb; else for(int i=0;i<8;i++){ float n=float(i), q=sqrt((n+.5)*.125); wide+=textureLod(map,uv+vec2(cos(n*2.4),sin(n*2.4))*q*soft*.0062,lod+soft*1.8).rgb*.125; } c=mix(c,wide,min(1.,soft*5.)); } float wood=al>.5?smoothstep(.16,.34,c.r-c.b):0.;`).replace("gl_FragColor=vec4(c*gain,1.);","c+=wood*gloss.y*exp(-pow((w.x-gloss.x-w.z*.16)/.26,2.))*smoothstep(.02,.34,c.g)*vec3(1.,.84,.58); vec2 o2=vec2(w.x-pool.x,al>.5?(w.z<0.?w.z*pool.y/-3.4:w.z*.6):w.y-pool.y)*.8; float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.+(1.-dim.g)*(.9-wood)); c*=mix(dim,vec3(1.10,1.02,.90),pool.w*exp(-dot(o2,o2)/(pool.z*pool.z))); gl_FragColor=vec4(c*gain,1.);");let g=[n([-d,0,u],[d,0,u],[d,0,6],[-d,0,6],h,48),n([-d,0,u],[d,0,u],[d,8,u],[-d,8,u],h,48)];c.add(...g);let A=0;for(let R of g)R.onBeforeRender=(ee,N,ge)=>{let oe=ge.view;A=oe?.enabled?Math.min(1,oe.offsetX/oe.fullWidth/.255+oe.offsetY/oe.fullHeight/.27):0};let p=[0,1,2].map(R=>{let ee=new Rn;return ee.visible=!R,c.add(ee),ee}),m={},w=[[.0019,576],[.00225,655],[.00206,560]],E=834,y={b:0,c:1,s:1,d:2,t:2},T=45,b={value:1},v=[0,1,2].map(()=>({heat:{value:new St(0,-9,0,0)},lamp:{value:new St(-.25,1.24,0,0)},amb:{value:new O(1,1,1)},lampc:{value:new Mt(1,1,1)}})),M={value:new Ge},z={value:[0,1,2].map(()=>new St)},B={value:[0,1,2].map(()=>new St)},L={value:new St},W=R=>(ee,N)=>[(ee-w[R][1])*w[R][0],(E-N)*w[R][0]];function D(R,ee){let N=y[R[0]],[ge,oe,je,wt]=zs[R],[et,Rt]=W(N)(ge,oe),[yt,Wt]=W(N)(je,wt),Ut=new Yt(yt-et,Rt-Wt,.../[ctd]/.test(R[0])?[48,80]:/body|legs/.test(R)?[30,40]:[1,1]);Ut.translate((et+yt)/2,(Rt+Wt)/2,0);let X=new It(Ut,new xt({transparent:!0,depthWrite:!1,side:an,uniforms:{map:{value:ee},glow:b,cut:{value:0},pen:{value:R[0]==="d"?new St(.035,.835,0,0):new St(-.69,1.13,0,0)},from:{value:R[0]==="t"?.33:-9},body:{value:R[0]==="t"?new St(.9,1.16,1.19,1.27):new St(.95,1.34,1.4,1.47)},pose:{value:new St(0,0,R[0]==="t"?.55:-.79,0)},give:/body|legs/.test(R)?M:{value:new Ge},...v[N],...R[0]==="c"?{heat:L}:{},see:R[0]==="t"?z:B},vertexShader:a+"varying vec2 u,w;uniform vec4 pen;uniform vec2 give;uniform float from;void main(){u=uv;vec3 p=mix(position,live(position),smoothstep(from-.04,from+.04,position.x));vec2 h=(position.xy-pen.xy)/.085;p.xy+=pen.zw*exp(-dot(h,h)); float x=abs(position.x),y=position.y; p.y-=give.x*smoothstep(.37,.54,y)*(1.-smoothstep(mix(.19,.33,smoothstep(.55,.62,y)),mix(.25,.42,smoothstep(.55,.62,y)),x)); p.y-=give.y*smoothstep(.06,.13,y)*(1.-smoothstep(.13,.5,y))*step(.25,x); w=p.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:s(Vu+"varying vec2 u,w;uniform sampler2D map;uniform float glow,cut;uniform vec4 see[3];void main(){vec4 c=texture2D(map,u);float q=texture2D(map,u+vec2(0.,cut)).a*step(u.y+cut,1.);c.a=min(c.a,mix(c.a,q,step(.0001,cut)*smoothstep(.62,.74,u.y)));if(c.a<.01)discard;vec2 e=2./vec2(textureSize(map,0));vec3 near=(texture2D(map,u+e).rgb+texture2D(map,u-e).rgb+texture2D(map,u+vec2(e.x,-e.y)).rgb+texture2D(map,u-vec2(e.x,-e.y)).rgb)*.25; float rim=0.; if(lamp.w>0.){ float a=texture2D(map,u-vec2(e.x*2.2,e.y*1.5)).a+texture2D(map,u-vec2(e.x*2.2,-e.y*1.5)).a; rim=max(0.,c.a-a)*lamp.w/(.4+pow(distance(w,lamp.xy)/.5,2.))*smoothstep(.31,.42,w.x)*step(w.x,.76); } c.rgb*=mix(1.,glow,smoothstep(.60,.80,c.r-c.b)); float dark=1.-smoothstep(.02,.09,c.g); c.rgb=alive(c.rgb,near,w)+lampc*rim; if(see[0].z>0.){ vec2 q=vec2(u.x,1.-u.y)*vec2(textureSize(map,0)); for(int i=0;i<2;i++){ vec4 z=see[i]; vec2 d=q-z.xy; d.y+=d.x*.14; float row=floor((q.y+see[2].x)/2.6), on=mix(step(.4,fract((q.y+see[2].x)/2.6))*step(d.x,z.z*(rnd2(vec2(row,3.))*1.5-.4)),.5*smoothstep(1.6,-.9,d.y/z.w+d.x/z.z),see[2].y); c.rgb+=lampc*dark*on*see[2].z*(1.-smoothstep(z.z-.6,z.z+.4,abs(d.x)))*(1.-smoothstep(z.w-.6,z.w+.4,abs(d.y))); } } gl_FragColor=c;}")}));return X.renderOrder=2,X.frustumCulled=!1,X.visible=!1,p[N].add(X),m[R]=X}function C(R,ee){let N=y[R[0]],ge=E_[R],[oe,je,wt,et]=zs[R],Rt=w[N][0],yt=N?T:0,[Wt,Ut]=W(N)(oe+yt,je),[X,ve]=W(N)(wt+yt,et),xe=N?[(oe+wt)/2+yt-w[1][1],E-Oc]:[0,0],se=new Yt(X-Wt,Ut-ve,96,2);se.translate((Wt+X)/2-xe[0]*Rt,(Ut+ve)/2-xe[1]*Rt,0);let Se=new It(se,new xt({transparent:!0,depthWrite:!1,uniforms:{map:{value:ee},abc:{value:new St(...ge.abc,Rt)},drop:{value:0},left:{value:new O},right:{value:new O},arc:{value:new O(...ge.arc)},disc:{value:new St(ge.rx,ge.cy,ge.ry,ge.hub[1]+(N?8:10))},hub:{value:new St(...ge.hub)},...v[N]},vertexShader:b_+"varying vec2 u,w;void main(){u=uv;vec2 p=bow(position.xy/abc.w)*abc.w;vec4 q=modelMatrix*vec4(p,0.,1.);w=q.xy;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:s(Vu+`varying vec2 u,w;uniform sampler2D map;uniform vec3 left,right,arc;uniform vec4 disc,hub;void main(){ vec2 S=vec2(textureSize(map,0)), q=vec2(u.x*S.x,(1.-u.y)*S.y); bool r=q.x>S.x*.5; float X=r?S.x-q.x:q.x, y=q.y, on=1.; vec3 o=r?right:left;
        if(X<disc.w&&!(X>hub.x&&y>hub.z&&y<hub.w)){ on=0.; for(int i=0;i<${ge.n};i++){ float v=q.y-o[i], e=1.-pow((v-disc.y)/disc.z,2.); if(e>0.&&X>arc[i]+disc.x*(1.-sqrt(e))-3.){ y=v; on=1.; break; } } if(on<.5&&X<arc[${ge.n-1}]+8.&&abs(y-disc.y)<48.) on=1.; }
        vec4 c=textureGrad(map,vec2(u.x,1.-y/S.y),dFdx(u),dFdy(u)); c.a*=on; if(c.a<.01)discard; gl_FragColor=vec4(alive(c.rgb,c.rgb,w),c.a); }`)}));return Se.frustumCulled=!1,Se.userData.mid=xe,Se.position.set(xe[0]*Rt,xe[1]*Rt,0),p[N].add(Se),m[R]=Se}let q=(R,ee)=>[R.material.uniforms.left,R.material.uniforms.right].forEach((N,ge)=>N.value.set(...[0,1,2].map(oe=>ee((2-oe)*.045+ge*.018,oe))));Xu.forEach((R,ee)=>{let N=(R==="bench-bar"?C:D)(R,i["gym-"+R]);N.visible=!0,N.renderOrder=2+ee*.01});let K={},Z=new Rn;Z.scale.x=-1,p[0].add(Z);for(let R of["bench-upper","bench-fore","bench-fist"]){let ee=K[R]=new It(m[R].geometry,m[R].material);ee.renderOrder=m[R].renderOrder,ee.frustumCulled=!1,Z.add(ee)}function le(R,ee,N=600,ge=264){let oe=document.createElement("canvas");oe.width=1152/2,oe.height=ge/2;let je=oe.getContext("2d");je.scale(.5,.5),je.translate(0,-N);for(let[ve,xe,se,Se,Xe,Qe]of ee){let ft=Math.max(1,Math.round(Math.hypot(se-ve,Se-xe)/(Xe*.6))+1);for(let bt=0;bt<ft;bt++){let kt=ft>1?bt/(ft-1):0;je.save(),je.translate(hn(ve,se,kt),hn(xe,Se,kt)),je.scale(1,.26);let jt=je.createRadialGradient(0,0,0,0,0,Xe);jt.addColorStop(0,`rgba(30,14,12,${Qe})`),jt.addColorStop(.5,`rgba(30,14,12,${Qe*.45})`),jt.addColorStop(1,"rgba(30,14,12,0)"),je.fillStyle=jt,je.fillRect(-Xe,-Xe,2*Xe,2*Xe),je.restore()}}let wt=new ai(oe);wt.colorSpace=on;let[et,Rt]=W(R)(0,N),[yt,Wt]=W(R)(1152,N+ge),Ut=new Yt(yt-et,Rt-Wt);Ut.translate((et+yt)/2,(Rt+Wt)/2,-.002);let X=new It(Ut,new $n({map:wt,transparent:!0,depthWrite:!1,fog:!1}));return X.renderOrder=1,X.frustumCulled=!1,p[R].add(X),X}le(0,[[330,806,822,806,190,.07],[322,792,408,786,36,.5],[744,786,830,792,36,.5],[300,648,304,648,36,.42],[848,648,852,648,36,.42],[500,828,652,828,38,.55]]),le(1,[[240,826,420,806,120,.12],[210,812,282,828,36,.5],[342,786,436,799,34,.46],[600,822,960,822,120,.07],[600,820,666,800,34,.48],[898,800,966,820,34,.48]]),le(2,[[300,800,860,800,200,.07],[222,744,222,744,30,.5],[378,824,462,824,46,.5],[583,639,583,639,24,.4],[556,762,650,764,36,.5],[690,710,740,710,28,.4],[702,757,702,757,22,.45],[808,794,808,794,22,.45],[930,768,930,768,22,.45],[897,721,897,721,18,.35],[808,772,808,772,120,.22]]);let te=le(1,[[561,806,561,806,52,.75],[1e3,806,1e3,806,52,.75]]),ae=le(0,[[150,818,230,818,60,.42],[922,818,1002,818,60,.42],[230,816,922,816,26,.1]]),me={value:new St},Me={value:new St},ze="uniform vec4 beam,back;float ray(vec2 p,vec4 b){ float u=clamp((b.y-p.y)/b.y,0.,1.); return exp(-1.4*pow((p.x-mix(b.x,b.z,u))/mix(.12,b.w,u),2.)); }",J=R=>(R.onBeforeRender=(ee,N,ge)=>{let oe=ee.getRenderTarget();R.material.uniforms.H.value=(oe?oe.height:ee.domElement.height)*.5,R.material.uniformsNeedUpdate=!0},R.frustumCulled=!1,R),Ne={value:1},De={value:0},Ke=[[-1.1,1,1.2],[.55,.24,3.2]].map(([R,ee,N])=>{let ge=new It(new Yt(7,3.9).translate(0,1.95,0),new xt({transparent:!0,depthWrite:!1,uniforms:{beam:me,back:Me,air:Ne,sec:De,a:{value:ee}},vertexShader:"varying vec2 w;void main(){w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(ze+`varying vec2 w;uniform float air,sec,a;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ if(ray(w,beam)+ray(w,back)<.004)discard; vec2 q=w*vec2(1.5,.9)+vec2(sec*.05,-sec*.035); float n=ns(q+ns(q*1.7+sec*.04)*1.1)*.65+ns(q*2.9-sec*.06)*.35, f=smoothstep(0.,.5,w.y)*(1.-.45*smoothstep(1.2,3.4,w.y)), r=ray(w,beam), p=ray(w,back)*.55; float k=a*air*f*(.45+.75*n)*(r+p); if(k<.003)discard; gl_FragColor=vec4(mix(vec3(1.,.50,.60),${Qp},r/(r+p+.001)),min(.85,k)); }`)}));return ge.position.z=R,ge.renderOrder=N,ge.frustumCulled=!1,c.add(ge),ge}),Be=170,qe=new $t().setAttribute("position",new Et(Array.from({length:Be},()=>[r(-1.7,1.7),r(0,2.9),r(-1,1.2)]).flat(),3)).setAttribute("v",new Et(Array.from({length:Be},()=>[r(.015,.06),r(0,6.3),r(.007,.019)]).flat(),3)),Ue={value:new O},at=J(new ri(qe,new xt({transparent:!0,depthWrite:!1,uniforms:{beam:me,back:Me,sec:De,air:Ne,kick:Ue,H:{value:1}},vertexShader:ze+"attribute vec3 v;uniform float sec,H,air;uniform vec3 kick;varying float o;void main(){ vec3 p=position; p.y=mod(p.y+v.x*sec,2.9); p.x+=.05*sin(sec*.37+v.y)+.02*sin(sec*1.1+v.y*3.); vec2 d=p.xy-kick.xy; p.xy+=normalize(d+.001)*kick.z*exp(-dot(d,d)*1.2); o=(.10+.95*air*max(ray(p.xy,beam),.6*ray(p.xy,back)))*(.55+.45*sin(sec*1.7*(.5+v.x*9.)+v.y))*smoothstep(0.,.2,p.y)*(1.-smoothstep(2.5,2.9,p.y)); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.6,v.z*projectionMatrix[1][1]*H/-q.z); }",fragmentShader:s("varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.86,o*(1.-d*d));}")})));at.renderOrder=3,c.add(at);let _t=[0,1,2].map(()=>({value:0}));function de(R,ee){let N=(je,wt)=>new Et(ee.flatMap(wt),je),ge=new $t().setAttribute("position",N(3,je=>je.slice(0,3))).setAttribute("v",N(3,je=>je.slice(3,6))).setAttribute("q",N(4,je=>je.slice(6,10))).setAttribute("f",N(4,je=>je.slice(10,14))),oe=J(new ri(ge,new xt({transparent:!0,depthWrite:!1,uniforms:{sec:_t[R],H:{value:1}},vertexShader:"attribute vec3 v;attribute vec4 q,f;uniform float sec,H;varying float o,r;void main(){ float t=sec-q.x, u=t/q.y; o=0.; gl_Position=vec4(9.); gl_PointSize=1.; if(u>0.&&u<1.){ r=position.x*91.+v.x*57.+q.x*13.; vec3 p=position+v*(1.-exp(-f.x*t))/f.x; p.y=max(.012,p.y-f.y*t-f.z*t*t); p.x+=sin(t*1.7+r)*.03*u*step(.05,q.w); vec4 e=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*e; o=f.w*smoothstep(0.,.06,u)*pow(1.-u,1.4); gl_PointSize=max(1.8,mix(q.z,q.w,1.-pow(1.-u,2.5))*projectionMatrix[1][1]*H/-e.z); } }",fragmentShader:s("varying float o,r;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec2 p=gl_PointCoord-.5; float d=length(p)*2., a=o*smoothstep(1.,.1,d+.32*ns(p*3.2+r)-.16); if(a<.004)discard; gl_FragColor=vec4(vec3(.97,.90,.82)*(1.05-.22*d*ns(p*3.-r)),a); }")})));oe.renderOrder=3,p[R].add(oe)}let Y=(R,ee)=>Array.from({length:R},(N,ge)=>ee(ge,r(0,2*Math.PI),r())),$=R=>(E-R)*w[0][0],re=Ou(Hu(5.2))["bench-fore"];de(0,[...Y(70,(R,ee,N)=>[(R%2?1:-1)*(.38+.05*Math.cos(ee)),$(Ni)-.02+.03*Math.sin(ee),R%3?-.03:.05,(.1+.34*N)*Math.cos(ee),.16*Math.sin(ee)-.03,.1*N,.22+.45*N,1.6+1.9*N,.02,.14+.2*N,2.4,.06+.12*N,0,.1+.16*r()**2]),...Y(40,(R,ee,N)=>[(R%2?1:-1)*(.38+.04*Math.cos(ee)),$(Ni)-.02,R%3?-.03:.05,(.1+.3*N)*Math.cos(ee),.14*Math.sin(ee),.1*N,gn-.12+.2*N,1.3+1.4*N,.02,.12+.16*N,2.6,.07+.1*N,0,.1+.14*r()**2]),...Y(15,(R,ee,N)=>[.02*Math.cos(ee),$(292),.06,.1*Math.cos(ee),.42+.25*N,.25,gn+.42+.35*R/15,.9+.7*N,.03,.2+.14*N,2.6,-.03,0,.24]),[re[0]*w[0][0],$(re[1])-.02,.03,0,0,0,5.2,Math.sqrt($(re[1])/4.9),.017,.017,1,0,4.9,1],...Y(7,(R,ee,N)=>[re[0]*w[0][0],.015,.03,.35*Math.cos(ee),0,.1,5.2+Math.sqrt($(re[1])/4.9),.22+.1*N,.009,.007,1,-.5-.4*N,2.4,.95])]);let Ee=R=>W(1)(R%2?1e3:561,0)[0],[[_e],[nt]=[Co+.2]]=Kp;de(1,[...Y(18,(R,ee,N)=>[W(1)(R%2?853:711,0)[0],(E-Oc)*w[1][0],.05,.12*Math.cos(ee),.1*Math.sin(ee),.1*N,.12+.2*N,1.1+N,.02,.1+.08*N,3,.06+.05*N,0,.3]),...Y(92,(R,ee,N)=>[Ee(R)+.05*Math.cos(ee),.03,.06*Math.sin(ee),(.35+1.5*N)*Math.cos(ee),.1+.32*r()**2,(.2+.8*N)*Math.sin(ee),_e+.03*N,1+1.5*N,.05,.18+.24*N,3.6,-.012,0,.36]),...Y(60,(R,ee,N)=>[r(-.75,1.25),.012,r(-.2,.5),.1*Math.cos(ee),.35+.65*N,0,_e+.02*N,.55,.009,.006,.6,0,3.4,.9]),...Y(26,(R,ee,N)=>[Ee(R),.03,0,(.2+.7*N)*Math.cos(ee),.1+.2*N,.4*Math.sin(ee),nt+.02*N,.8+N,.04,.14+.14*N,3.8,0,0,.17]),...Y(20,(R,ee,N)=>[-.42+.17*Math.cos(ee),1.76+.14*Math.sin(ee),.03,(.5+.4*N)*Math.cos(ee),(.4+.4*N)*Math.sin(ee),0,Nc,.45+.4*N,.02,.07+.05*N,5,.05,0,.6])]),de(2,Y(46,(R,ee,N)=>[-.247+.022*Math.cos(ee),.85,.01,.02*Math.cos(ee),.16+.07*N,0,-2+R*.27,2.1+N,.02,.09+.05*N,.55,0,0,.24]));let Ye=(R,ee,N)=>{let ge=document.createElement("canvas");ge.width=R,ge.height=ee;let oe=ge.getContext("2d");N(oe);let je=new ai(ge);return je.colorSpace=on,{x:oe,tx:je}},dt="#1B1712",Oe=Ye(256,256,R=>{R.lineJoin=R.lineCap="round",R.fillStyle="#fff",R.strokeStyle=dt,R.lineWidth=11,R.beginPath(),R.ellipse(128,108,108,90,0,2.35,2.35+5.7),R.lineTo(34,238),R.closePath(),R.fill(),R.stroke()}),ct=Ye(256,256,R=>{R.lineJoin=R.lineCap="round";for(let[ee,N,ge]of[["rgba(120,10,50,.28)",28,7],["#F0357F",28,0],["#FF7FB0",7,-6]])R.strokeStyle=ee,R.lineWidth=N,R.beginPath(),R.moveTo(82,110+ge),R.lineTo(115,143+ge),R.lineTo(176,76+ge),R.stroke()}),[F,Ct]=[Oe,ct].map(({tx:R},ee)=>{let N=new It(new Yt(.46,.46).translate(ee?0:.23,ee?-.036:.23,0),new $n({map:R,transparent:!0,depthWrite:!1,fog:!1}));return N.position.set(ee?.23:-.66,ee?.266:1.5,.02),N.renderOrder=4+ee*.1,N});F.add(Ct),F.visible=!1,p[1].add(F);let tt=720,mt=450,Ie=Ye(tt,mt,()=>{}),[Tt,ot]=w[2],st=c_.map(([R,ee])=>[(R-ot)*Tt,(E-ee)*Tt]);{let R=new Yt(1,1,20,14),ee=R.attributes.position,[N,ge,oe,je]=st,wt=ge[0]-oe[0],et=je[0]-oe[0],Rt=ge[1]-oe[1],yt=je[1]-oe[1],Wt=N[0]-ge[0]+oe[0]-je[0],Ut=N[1]-ge[1]+oe[1]-je[1],X=wt*yt-et*Rt,ve=(Wt*yt-et*Ut)/X,xe=(wt*Ut-Wt*Rt)/X;for(let Se=0;Se<ee.count;Se++){let Xe=ee.getX(Se)+.5,Qe=.5-ee.getY(Se),ft=ve*Xe+xe*Qe+1;ee.setXYZ(Se,((ge[0]-N[0]+ve*ge[0])*Xe+(je[0]-N[0]+xe*je[0])*Qe+N[0])/ft,((ge[1]-N[1]+ve*ge[1])*Xe+(je[1]-N[1]+xe*je[1])*Qe+N[1])/ft,0)}let se=new It(R,new $n({map:Ie.tx,fog:!1,depthWrite:!1,transparent:!0}));se.renderOrder=1.5,se.frustumCulled=!1,p[2].add(se)}let P=new It(new Yt(3.4,2.8),new xt({transparent:!0,depthWrite:!1,uniforms:{lampc:v[2].lampc,k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s("varying vec2 u;uniform vec3 lampc;uniform float k;void main(){float d=length(u*vec2(1.,1.1));gl_FragColor=vec4(lampc*1.3+.05,k*pow(max(0.,1.-d),1.5));}")}));P.position.set(-.25,1.24,-.2),P.renderOrder=1.1,P.frustumCulled=!1,p[2].add(P);let S=["#FF7A33","#F0357F","#FFC46B","#2EA6E6","#EFE3D2"],j=Array.from({length:40},(R,ee)=>{let N=[0,1,1,2,2,3,2,1][ee%8],ge=1+Math.floor(r(1,4));return{ind:N,bits:Array.from({length:ge},()=>[r(34,130),S[Math.floor(r(0,5))]])}}),Ae=-1;function pe(R){let ee=Math.min(26,R*6.4),N=R-5.5,ge=N<0?Math.floor(ee*4)+(R>4.1?Math.floor((R-4.1)*30):0):N<2.9?1e3+Math.floor(N*40):9999;if(ge===Ae)return;Ae=ge;let oe=Ie.x;oe.setTransform(1,0,0,1,0,0),oe.fillStyle="#1E1821",oe.fillRect(0,0,tt,mt),oe.fillStyle="#2B2230",oe.fillRect(0,0,tt,34),["#FF5F57","#FEBC2E","#28C840"].forEach((wt,et)=>{oe.fillStyle=wt,oe.beginPath(),oe.arc(24+et*24,17,7,0,7),oe.fill()});let je=Math.max(0,ee-12);for(let wt=Math.floor(je);wt<ee;wt++){let et=j[wt%40],Rt=60+(wt-je)*31;if(Rt<40)continue;oe.globalAlpha=1-Bt(-.05,.22,N);let yt=Bt(0,.16,R-4.25-(wt-je)*.065);oe.fillStyle="#6B5C72",yt<1&&oe.fillRect(22,Rt+3,14,7),yt>0&&(oe.strokeStyle="#3DDC84",oe.lineWidth=5,oe.lineCap=oe.lineJoin="round",oe.beginPath(),oe.moveTo(29-9*yt,Rt+7),oe.lineTo(29-2*yt,Rt+7+7*yt),oe.lineTo(29+10*yt,Rt+7-8*yt),oe.stroke());let Wt=58+et.ind*34,Ut=(ee-wt)*et.bits.reduce((X,ve)=>X+ve[0]+12,0);for(let[X,ve]of et.bits){let xe=Ji(Ut,0,X);if(xe>3&&(oe.fillStyle=ve,oe.beginPath(),oe.roundRect(Wt,Rt,xe,14,7),oe.fill()),Wt+=X+12,Ut-=X+12,Ut<=0)break}wt+1>=ee&&N<0&&Math.floor(R*3)%2===0&&(oe.fillStyle="#fff",oe.fillRect(Wt,Rt-4,4,22)),oe.globalAlpha=1}if(N>.1){let wt=.65+.38*Bt(.1,.36,N)-.03*Bt(.36,.5,N),et=Bt(1,1.45,N),Rt=Bt(1.25,1.95,N),yt=hn(320,200,et)*wt,Wt=hn(tt/2,tt*.225,et),Ut=242;if(oe.save(),oe.globalAlpha=Bt(.1,.28,N),oe.translate(Wt,Ut),oe.beginPath(),oe.roundRect(-yt/2,-yt/2,yt,yt,yt*.22),oe.shadowColor="rgba(255,122,51,.9)",oe.shadowBlur=46,oe.fillStyle="#000",oe.fill(),oe.shadowBlur=0,oe.clip(),oe.drawImage(i["gym-icon"].image,-yt/2,-yt/2,yt,yt),oe.restore(),Rt>0){let X=i["gym-app"].image,ve=700,xe=ve*X.width/X.height,se=tt*.45,Se=hn(mt+10,54,Rt);oe.save(),oe.beginPath(),oe.roundRect(se,Se,xe,ve,24),oe.fillStyle="#000",oe.fill(),oe.lineWidth=9,oe.strokeStyle="#4A4048",oe.stroke(),oe.clip(),oe.drawImage(X,se,Se,xe,ve),oe.restore()}}Ie.tx.needsUpdate=!0}pe(0);let Ve=new It(new Yt(2,2),new xt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},span:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:s(`varying vec2 u;uniform float k,span;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){ float n=floor(u.y*11.+.15*u.x), d=h(n)*.30, a=clamp((k*1.9-d)/.62,0.,1.), b=clamp((k*1.9-.98-d)/.62,0.,1.), x=u.x/span; a=mix(a,a*a*(3.-2.*a),.5); b=mix(b,b*b*(3.-2.*b),.5); if(x>a||x<b) discard; float c=mod(n*2.+floor(n/3.),6.)+.5; vec3 v=c<1.?vec3(.96,.21,.50):c<2.?vec3(1.,.48,.20):c<3.?vec3(1.,.77,.42):c<4.?vec3(.77,.16,.28):c<5.?vec3(1.,.95,.90):vec3(1.,.36,.30); gl_FragColor=vec4(pow(v,vec3(2.2)),1.); }`)}));Ve.renderOrder=20,Ve.frustumCulled=!1,Ve.visible=!1,c.add(Ve);let ke=!1,ue=null,he=-1,Ce={g:c,smooth:!0,arrive:1.1,pose:0,glimpse:0,fit:.96,wide:62,bg:16228990,cam:[[.3,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5],[0,.96,0],49],pre:[[.15,1.1,4],[0,1.05,0],27]},U=(R,ee)=>hn(va[R].keys[0][0],va[R].keys.at(-1)[0],ee);function ce(R,ee=0){let N=w[0][0],ge=Ou(R,ee);m["bench-bar"].position.y=(E-R)*N;for(let oe in ge)for(let je of[m[oe],K[oe]])je.position.set(ge[oe][0]*N,(E-ge[oe][1])*N,0),je.rotation.z=-ge[oe][2],je.scale.y=ge[oe][3]||1}ce(Ni);function fe(R,ee){let N=w[1][0];m.pull.pose(R,ee),m.sarm.material.uniforms.cut.value=ku(R)/(zs.sarm[3]-zs.sarm[1]);for(let[ge,oe,je]of[["sarm",0,526.4],["sl",-19,734.8],["sr",27,734.8]])m[ge].position.set((T+oe)*N,(je-R)*N,0);m.sbar.position.y=(E-R)*N}let Re=0;function ye(R,ee,N,ge,oe=Wp,je=.3){ge*=Re;let wt=v[R];wt.heat.value.set(ee,N,ee*.9,0),L.value.set(.22,N-.5,0,0),f.dim.value.set(...oe.map(et=>hn(1,et,Math.min(1,ge*2))*(1-ge))),wt.amb.value.set(...oe.map(et=>1-ge*je*(2-et))),f.pool.value.w=Math.min(1,ge*2.2),f.blur.value=.45+.75*Math.min(1,ge*1.6),Ne.value=.35+1.15*ge}function He(R){let ee=Hu(R),N=g_(R),ge=m_.drop(R),oe=Ji((ee-Ni)/(Eo-Ni)),je=R>gi?Bt(gi,gi+.15,R)*(1-Bt(gn-.5,gn+.2,R)):0,wt=2.2+1.6*(ge/7.8-1)+1.8*je;ce(ee,wt),M.value.set(wt*w[0][0],(1.2+3.4*je)*w[0][0]);let et=m["bench-bar"].material.uniforms;et.drop.value=ge,q(m["bench-bar"],ve=>1.5*wi(R-gi-.1-ve,.12,.13)+2.6*wi(R-gn+.12-ve,.13,.2)),ae.material.opacity=.35+.65*oe;let Rt=o(R,2.3),yt=Bt(.25,Ar,R)*(1-Bt(5.6,gn+.55,R)),Wt=m["bench-chest"],Ut=1+.08*yt-.035*Bt(.93,1,oe)+.022*Rt*(1-yt);Wt.scale.y=Ut,Wt.position.y=W(0)(0,437)[1]*(1-Ut)-wt*w[0][0];for(let ve of["bench-fore","bench-upper"])m[ve].scale.x=K[ve].scale.x=1+.045*N;b.value=.72+v_(R)+.03*Uc(R);let X=Bt(gn-.1,gn+.7,R);return ye(0,N,R<gi?hn(-.4,2.2,Bt(zc-.5,gi+.2,R)):R<gn?hn(.35,1.75,Bt(gi+.6,gn-.3,R)):hn(-.2,2.6,Bt(gn,gn+1.1,R)),(.2+.44*N)*(1-.38*X)),f.pool.value.set(0,1.15,1.05+.55*X,f.pool.value.w),f.gloss.value.set(hn(-1,1,Bt(.2,ks-.4,R)),.34+.55*X),Ne.value+=.7*X*(1-Bt(gn+.7,gn+2.3,R)),me.value.set(1.45,3.5,.16+.02*Math.sin(R*.7),.52+.16*X),Me.value.set(-1.5,3.3,-.72,.46),Ue.value.set(0,$(ee),.05*X),[.0011*Uc(R),.0016*Uc(R+.4)+.004*wi(R-gn,.5,.35),-.01+.035*Bt(Ar,5.2,R)-.035*Bt(5.9,gn+.9,R)]}function ut(R){let ee=M_(R),N=R>Fc,ge=R>4.18&&R<Si-.1,oe=Bt(4,4.18,R)*(1-Bt(Si-.1,Si+.08,R)),je=R>Vn?R-Vn:R>xa+1.8&&R<xr?R-xa-1.8:0,wt=tm(R);fe(nm(R)+1.4*(je?o(je,2.4):0),R>=xr&&R<Co+.2),m.coach0.visible=!N&&!ge,m.coach1.visible=N,m.coach2.visible=ge;let et=ge?.007*Math.sin(R*23)*Math.sin(R*7.3):0;m.coach2.material.uniforms.pen.value.set(-.69,1.13,et,et*.35);let Rt=Wu.lift(R);te.material.opacity=1-.85*Bt(0,80,Rt),m.sbar.material.uniforms.drop.value=Wu.drop(R),q(m.sbar,(Xe,Qe)=>{let ft=R-_e-Xe;return(ft>0?-6.5*Math.exp(-ft/.17)*Math.abs(Math.sin(Math.PI*ft/.15)):0)+1.6*wi(R-Vn+.1-Xe,.13,.2)+1.2*wi(R-xa-.62-Xe,.12,.14)});let yt=R-Fc-.08,Wt=R-Nc;F.visible=yt>0,yt>0&&(F.scale.setScalar(Math.max(.01,1.08*Bt(0,.16,yt)-.08*Bt(.16,.28,yt))+.006*Math.sin(yt*3)-.13*wi(Wt+.02,.26,.14)),Ct.visible=Wt>-.16,Ct.scale.setScalar(1+2.2*Ji(-Wt/.16)**1.6-.16*wi(Wt,.22,.12)),Ct.rotation.z=.35*Ji(-Wt/.16),Ct.material.opacity=Bt(-.16,-.06,Wt));let Ut=Bt(0,.05,R-_e)*Math.exp(-Math.max(0,R-_e)/.22),X=wi(R-Nc,.3,.14);for(let Xe of["coach0","coach1","coach2"])m[Xe].material.uniforms.pose.value.set(.02*o(R,2.6)-.01*Ut,(N?-.05*Bt(Fc,Fc+.2,R)+.09*Math.sin(Math.PI*Ji((R-Nc-.05)/.5)):ge?.06*Bt(4.18,4.4,R)*(1-Bt(Si-.32,Si-.1,R))-.07:.13*(1-wt)-.03+.12*oe)-.05*Ut,-.79,.03*(o(R,5.3)-.5));let ve=Bt(Vn-.1,Vn+.7,R);ye(1,ee,R<Si?hn(-.6,2.4,Bt(1.5,3,R)):R<Vn?hn(.1,1.7,Bt(5.8,Vn-.2,R)):hn(-.4,2.6,Bt(Vn,Vn+1.2,R)),(.2+.4*ee)*(1-.38*ve));let xe=.1*wi(R-_e,1.35,1.3);f.pool.value.set(.18+xe*.6,1.1,1.25+.4*ve,f.pool.value.w),f.gloss.value.set(hn(-.5,1.5,Bt(.3,Aa-.5,R))+xe,.32+.5*ve),Ne.value+=.7*ve*(1-Bt(Vn+.7,Vn+2.1,R)),me.value.set(-1.05+xe*.2,3.5,.24+xe,.56+.14*ve),Me.value.set(1.9,3.3,1.1-xe,.44);let se=Math.max(0,R-_e);Ue.value.set(.18,.05,R>_e?.42*(1-Math.exp(-se*5))*Math.exp(-se/1.6):0);let Se=0;for(let[Xe,Qe]of Kp)Se-=.02*(Qe/330)*wi(R-Xe,.115,.13);return[.004*wi(R-_e,.09,.12),Se-.004*X,.045*Bt(Si,7.2,R)-.03*Bt(Vn-.2,Vn+.8,R)]}let vt=R=>R<4.1?Math.max(0,Math.sin(R*31)*Math.sin(R*11.3+1))*.6+.5*Math.max(0,Math.sin(R*47)*Math.sin(R*4.1)):0;function Le(R){let ee=R-S_,N=ee<0?0:ee<.1?1:ee<.21?2:ee<.34?3:4,ge=ee>.9?.075*Math.sin(Math.PI*Ji((ee-.9)/.42))+.05*Math.sin(Math.PI*Ji((ee-1.34)/.42)):0,oe=o(R,3.4),je=Math.sin(Math.PI*Ji((R-w_+.22)/.34));for(let Se=0;Se<5;Se++)m["turn"+Se].visible=Se===N;m.desk.visible=!0,pe(R),m.desk.material.uniforms.pen.value.set(.035,.835,.001*vt(R+2),-.006*vt(R)+.016*je),m["turn"+N].material.uniforms.pose.value.set(.01*oe,N?-ge-.02*o(ee,3.1):-.035*o(R,2.9)-.05*Bt(5.65,5.95,R),.55,0);let wt=Bt(4.2,4.6,R)*(1-Bt(5.3,5.5,R)),et=Bt(vr+.05,vr+.35,R),Rt=Bt(vr+.1,vr+1.5,R),yt=et*Math.exp(-Math.max(0,R-vr-.35)/.8),Wt=hn(.74,.1,Rt),Ut=v[2];ye(2,0,-9,Wt,Xp,.62),f.blur.value=1.05-.35*Rt,f.pool.value.set(-.25,1.24,.35+2.4*Rt,Rt),Ne.value=.22+.35*Rt,f.gloss.value.set(-1.4,.1+.35*Rt),me.value.set(1.6,3.5,.55,.6),Me.value.set(-1.7,3.3,-.9,.5),Ue.value.set(-.25,1.24,.25*yt),Ut.lampc.value.setRGB(hn(hn(.6,.26,wt),1,et),hn(hn(.62,.92,wt),.5,et),hn(hn(1.05,.58,wt),.26,et));let X=(.8+.06*vt(R*.7)+.05*wt)*(1-.5*Rt)+1*yt;Ut.lamp.value.set(-.25,1.24,X*.9,1.1*X);let[ve,xe,se]=z.value;return N?(ve.set(146,100,5.5,6),xe.set(184,97,7,5.5)):(ve.set(146,100,3.6,8),xe.set(-99,0,1,1)),se.set(Math.floor(R*6.4)*2.6,et,(.9+.8*yt)*(1-.45*Rt),0),P.material.uniforms.k.value=Math.min(.8,.95*X),[0,0,.03*Bt(0,5,R)+.03*Bt(vr,vr+.5,R)]}return Ce.lite=R=>{f.lite.value=R?1:0,Ke[1].visible=!R},Ce.tick=(R,ee,N)=>{De.value=R,Re=N>0?Bt(0,1.6,ee)*Bt(.1,1,A):0,ke&&(ue===null||N<he-.5)&&(ue=Math.max(f_,N)),he=N;let ge=ke?Math.max(0,N-ue)%u_:0,oe=ge<ks?0:ge<ks+Aa?1:2,je=ge-[0,ks,ks+Aa][oe],wt=[ks,Aa,em][oe],et=l[oe];p.forEach((se,Se)=>se.visible=Se===oe),_t[oe].value=ke?je:-1;let[Rt,yt,Wt]=[He,ut,Le][oe](je),Ut=1-.03*je/wt-Wt,X=Math.min(je,wt-je),ve=je<wt/2?.5+je/Gu/2:.5-(wt-je)/Gu/2,xe=N-ue<wt/2;Ve.visible=ke&&X<Gu&&!xe,Ve.material.uniforms.span.value=Ce.span||1,Ve.material.uniforms.k.value=Ji(ve),h.uniforms.flip.value=et.flip,h.uniforms.off.value=et.off,Ce.fit=et.fit*Ut;for(let[se,Se]of[[Ce.cam,et.z],[Ce.phone,et.pz]])se[0][0]=et.x[0]+Rt,se[0][1]=et.y[0]+yt,se[0][2]=Se*Ut,se[1][0]=et.x[1]+Rt,se[1][1]=et.y[1]+yt},Ce.later=h_,Ce.arrived=R=>{Object.assign(i,R);for(let N in zs)!m[N]&&!/^sumo\d/.test(N)&&(N==="sbar"?C:D)(N,i["gym-"+N]);let ee=Object.keys(zs).filter(N=>/^sumo\d/.test(N));m.pull=$p(va.sumo,ee.map(N=>i["gym-"+N]),ee.map(N=>zs[N]),(N,ge)=>W(1)(N+T,ge),s,{glsl:Vu,uniforms:v[1]});for(let N of[1,2,3,4])m.pull.other[N]=i["gym-down"+N];p[1].add(m.pull),["sarm","sbar","sl","sr"].forEach((N,ge)=>{m[N].visible=!0,m[N].renderOrder=2.11+ge*.01}),pe(0),ke=!0},Ce}var _r={cyan:3057382,pink:15742335,navy:1319739,paper:16774118,card:16776440,brass:13013036,iron:1380877,ink:1775378},om=(()=>{let i=11;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),Sn=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),Vc="uniform vec4 body;uniform vec4 pose;vec3 live(vec3 p){ float a=pose.y*smoothstep(body.z,body.w,p.y); vec2 o=vec2(pose.z,body.z), q=p.xy-o; p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); p.y+=pose.x*smoothstep(body.x,body.y,p.y); float h=clamp(p.y/body.z,0.,1.2); p.x+=pose.w*h*h; return p; }",Gc=(i,e)=>.5-.5*Math.cos(2*Math.PI*i/e);function T_(i,{src:e,f:t,hy:n,far:s,back:r,rim:a=0}){return i.wrapS=i.wrapT=Zs,new xt({side:an,uniforms:{map:{value:i},src:{value:new O(...e)},f:{value:t},hy:{value:n},asp:{value:i.image.width/i.image.height},far:{value:new Mt(s)},gain:{value:1},flip:{value:1},off:{value:0},back:{value:r},rim:{value:a}},vertexShader:"attribute float along;varying vec3 w;varying float al;void main(){al=along;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Sn(`varying vec3 w;varying float al;uniform sampler2D map;uniform vec3 src,far;uniform float f,hy,asp,gain,flip,off,back,rim;
    void main(){ vec3 d=w-src; d.x=(d.x+off)*flip; // the same picture, mirrored or from a step aside: another corner of the room
      float z=-d.z;
      // closer than the picture reaches: mirror in world space, so floor boards and racks run on straight
      if(al>.5){ float e=f*max(abs(d.y)/(d.y<0.?hy:1.-hy),abs(d.x)/(.5*asp)); if(z<e) z=2.*e-z; }
      z=max(.35,z); vec2 uv=vec2(.5+d.x/z*f/asp,hy+d.y/z*f); vec3 c=texture2D(map,uv).rgb;
      vec2 o=max(vec2(0.),abs(uv-.5)-.5); if(al>.5) o.x=max(0.,abs(d.x/(src.z-back)*f/asp)-.5)*(1.-smoothstep(0.,4.,w.z-back)); // the haze of the wall runs out over the floor
      c=mix(c,far,.7*smoothstep(0.,.42,max(o.x,o.y)));
      // rim: light floods in where the picture ends, so its mirrored copies never show
      float m=al>.5?(abs(d.x)-1.1-.345*max(0.,-d.z))*.14:max(abs(uv.x-.5)-.5,(uv.y-1.)*2.); c=mix(c,vec3(1.,.90,.80)/gain,rim*smoothstep(-.12,.20,m)); vec2 g=floor(gl_FragCoord.xy*.75); c*=1.+(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5)-.5)*.10; gl_FragColor=vec4(c*gain,1.); }`)})}function C_(i,e,{height:t=1.85,y:n=0,turn:s=0,fade:r=0,deep:a=.16,neck:o=0}){let l=i.image.width/i.image.height,c=new Yt(t*l,t,Math.round(90*Math.max(1,l)),130);c.translate(0,t/2,0);let h=new xt({transparent:!0,side:an,uniforms:{map:{value:i},zm:{value:e},deep:{value:a},gain:{value:1},fade:{value:r},body:{value:new St(.5,.74,.815,.85).multiplyScalar(t)},pose:{value:new St(0,0,o,0)}},vertexShader:Vc+"varying vec2 u;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Sn("varying vec2 u;uniform sampler2D map;uniform float gain,fade;void main(){vec4 c=texture2D(map,u);c.a*=fade>0.?smoothstep(.01,fade,u.y):1.;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*gain,c.a);}")}),d=new It(c,h);return d.position.y=n,d.rotation.y=s,d.renderOrder=2,d.frustumCulled=!1,d}var $i=(i,e,t,n=0,s=0,r=.004)=>{let a=new It(new Yt(i,e),new xt({transparent:!0,depthWrite:!1,uniforms:{a:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Sn("varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(.005,.0035,.0023,a*pow(max(0.,1.-length(u)),1.5));}")}));return a.rotation.x=-Math.PI/2,a.position.set(n,r,s),a.renderOrder=1,a},P_=(i,e,t,n,s,r=24)=>{let a=new Yt(1,1,r,r),o=a.attributes.position,l=new O(...i),c=new O(...e),h=new O(...t),d=new O(...n),u=new O,f=new O;for(let A=0;A<o.count;A++){let p=o.getX(A)+.5,m=o.getY(A)+.5;u.lerpVectors(l,c,p),f.lerpVectors(d,h,p),u.lerp(f,m),o.setXYZ(A,u.x,u.y,u.z)}a.setAttribute("along",new Et(new Float32Array(o.count).fill(Math.abs(i[2]-t[2])>.1?1:0),1));let g=new It(a,s);return g.frustumCulled=!1,g};function R_(i){let{g:e,tick:t,lite:n}=Gp($i),s=new It(new oi(16,-gs,6.2),new xt({vertexShader:"varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Sn(`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float e=w.z+.85; vec3 c=mix(vec3(.055,.018,.07),vec3(.12,.042,.095),smoothstep(-2.5,3.,w.x)); c*=1.+(h(floor(w.xz*70.))-.5)*.20+(ns(w.xz*5.)-.5)*.16;
      c+=vec3(1.,.42,.20)*(.085*exp(-max(e,0.)*2.2)+.018)*(.75+.5*ns(vec2(w.x*2.,w.z*24.))); // the low sun runs over the moulded top
      vec2 q=w.xz*70.,i=floor(q); c+=vec3(1.,.70,.42)*step(.997,h(i))*(1.-smoothstep(.1,.45,length(fract(q)-.5)))*.5*h(i+4.);
      c=mix(c,vec3(1.,.60,.28),(1.-smoothstep(.0,.035,e))*.95); c=mix(c,vec3(.95,.84,.72),(1.-smoothstep(.012,.022,abs(e-.22)))*.70);
      float d=length(w.xz-vec2(-1.12,-.10)); c*=1.-.45*(1.-smoothstep(.0,.13,d)); c=mix(c,vec3(1.,.86,.70),(1.-smoothstep(.010,.022,abs(d-.13)))*.85); if(n.y<.5) c*=.6; gl_FragColor=vec4(c,1.); }`)}));s.position.set(0,gs/2,2.25),s.renderOrder=-1,s.frustumCulled=!1,e.add(s);let r=Vp(i["me-engineer"],i["me-engineer-z"]);r.g.position.set(.8,0,0),e.add($i(1.1,.34,.55,.8,-.05),$i(.4,.13,1.5,.67,-.07),$i(.28,.12,1.5,1.07,-.01),$i(.26,.1,1.4,.42,-.08),r.g);let a=[[0,2.7,4.55],[0,1.72,0],42],o=[[0,2.7,4.5],[0,1.82,0],62];return{g:e,tick:(c,h,d)=>{let u=d===Bu&&h===9,f=Math.max(0,d)%Tn;t(d,u),r.tick(u?0:Math.max(0,d),f);let g=u?0:.11*Math.sin(2*Math.PI*f/Tn);for(let A of[a,o])A[0][0]=g,A[1][0]=g*.1},lite:n,smooth:!0,pose:Bu,fit:.75,bg:Rp,cam:a,phone:o,pre:[[.1,2.5,4.2],[.2,1.6,0],44]}}var Cn=19.6,As=4.6,Yu=2.15,kc=Cn+As+Yu,sm=.84,wn=60,qu=9.8,vs=[16761370,2002918,9059824,16738835,1027735,13111342],rm=[{turn:7.4,wide:.95,low:.62,open:.15,hop:.4,look:{long:.82,belly:1.06,lens:3065318}},{turn:9.5,wide:1.05,low:.42,open:.55,hop:.62,spin:1,look:{left:!0,braid:!0}},{turn:10.5,wide:1.25,low:.5,open:.1,hop:0,drag:1,look:{long:1.32,belly:.9,beard:1.25,lens:15742335}},{turn:9,wide:1.15,low:.55,open:.75,hop:.56,look:{left:!0,belly:1.12,lens:9236680}},{turn:8,wide:.7,low:.2,open:1.05,hop:0,shy:1,look:{eyes:!0,mitt:1.32,long:.95,beard:.75}},{turn:12,wide:1.15,low:.28,open:-.25,hop:0,look:{left:!0,pack:!0,beard:1.7,long:1.1}}],Zu=-2,D_=_u(0,Zu),ei=(i,e)=>{let t=e-Zu,n=Zu+.5*(t-Math.sqrt(t*t+1.2)),s=In.smoothstep(-e,100,122),r=In.smoothstep(Math.abs(i),18,60);return _u(i,n)-D_+s*(4.4*Math.abs(Math.sin(i*.05+.9+e*.03))+2.2*Math.abs(Math.sin(i*.105+e*.17))+1*Math.abs(Math.sin(i*.27-e*.25))-3.2)+r*(1.8*Math.sin(i*.13+e*.09)+1.1*Math.sin(e*.21-i*.07))},_a=(i,e,t,n)=>n.set(ei(i-t,e)-ei(i+t,e),2*t,ei(i,e-t)-ei(i,e+t)).normalize();function I_(){let n=new Uint8Array(262144),s=c=>Float32Array.from({length:4096},(h,d)=>{let u=Math.sin(d*127.1+c*311.7+(d>>6)*74.7)*43758.5453;return u-Math.floor(u)}),r=s(1),a=s(2),o=(c,h,d)=>{let u=Math.floor(h),f=Math.floor(d),g=h-u,A=d-f,p=g*g*(3-2*g),m=A*A*(3-2*A),w=(z,B)=>c[(B&63)*64+(z&63)],E=w(u,f),y=w(u+1,f),T=w(u,f+1),b=w(u+1,f+1),v=E+(y-E)*p,M=T+(b-T)*p;return[v+(M-v)*m,((y-E)*(1-m)+(b-T)*m)*6*g*(1-g),(M-v)*6*A*(1-A)]};for(let c=0;c<256;c++)for(let h=0;h<256;h++){let[d,u,f]=o(r,(h+.5)/4,(c+.5)/4),g=(c*256+h)*4;n[g]=d*255,n[g+1]=(u/3+.5)*255,n[g+2]=(f/3+.5)*255,n[g+3]=o(a,(h+.5)/4,(c+.5)/4)[0]*255}let l=new Vi(n,256,256);return l.wrapS=l.wrapT=Ts,l.magFilter=_n,l.minFilter=Qn,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var Zn=`const vec3 SUN=vec3(.8457,.4440,.2960);uniform sampler2D nz;uniform float T,eve;
  vec4 tn(vec2 p){return texture2D(nz,p/64.);}
  float dusk(vec2 q){float r=4.6*abs(sin(q.x*.13+1.1))+2.4*abs(sin(q.x*.31+.5))+.9*abs(sin(q.x*.83));return smoothstep(-2.2,2.2,q.y+9.+58.*eve+r);}
  float cloud(vec2 q){return smoothstep(.46,.76,tn(q*vec2(.045,.060)-vec2(T*.115,T*.012)).r*.72+tn(q*.13-vec2(T*.33,0.)).a*.28);}
  float sunlit(vec2 q){return (1.-.62*cloud(q))*(1.-.88*dusk(q));}
  vec3 haze(float a){return mix(vec3(.86,.36,.56),vec3(1.,.56,.32),smoothstep(-.45,.45,a));}
  vec3 far_(vec3 c,vec3 w){return mix(c,haze(w.x/max(12.,-w.z)),smoothstep(45.,190.,length(w-cameraPosition))*.62);}
  vec3 dark(vec3 w){return far_(mix(vec3(.60,.32,.58),vec3(.50,.29,.60),dusk(w.xz))*(.94+.12*tn(w.xz*2.1).r),w);}
`,am=`uniform float gust,plain,rep[6];uniform vec4 pt,seg[6];uniform vec3 col[6];
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float wisps(vec2 q){ float g=smoothstep(.40,.75,tn(q*vec2(.035,.05)-vec2(T*.21,0.)).a+.35*(gust-1.)); return smoothstep(.50,.92,tn(vec2(q.x*.42-T*2.9,q.y*1.9+sin(q.x*.5-T*1.3)*.35)).r*.62+tn(vec2(q.x*.95-T*7.,q.y*4.3)).a*.38)*g; }
  vec3 snow(vec3 w,vec3 n,float open,float lines){ vec2 q=w.xz; float d=length(w-cameraPosition);
    vec4 A=tn(q*vec2(.16,.10)), B=tn(q*vec2(.9,.6)+7.), C=tn(q*4.1+3.); vec2 s=(A.gb-.5)*vec2(.72,.45)+(B.gb-.5)*vec2(.54,.36)+(C.gb-.5)*.62; if(plain<.5) s+=(tn(q*13.).gb-.5)*.47;
    s+=(tn(vec2(q.x*.55+q.y*.2,q.y*2.6-q.x*.3)+B.a*1.3).gb-.5)*vec2(.22,.95)*smoothstep(.35,.7,A.a); // ridges left by the wind
    vec3 N=normalize(n-vec3(s.x,0.,s.y)*.40); float day=sunlit(q)*open, dk=dusk(q), sun=clamp(dot(N,SUN),0.,1.), lit=smoothstep(.16,.80,sun);
    vec3 c=mix(mix(vec3(.62,.33,.57),vec3(.52,.31,.63),dk)*(.90+.20*lit),mix(vec3(.66,.36,.57),${Bc},lit),day); c+=vec3(.17,.12,.07)*smoothstep(.72,.98,sun)*day;
    float l=w.y/1.5, g=fwidth(l), wi=wisps(q)*(1.-smoothstep(60.,110.,d)); c=mix(c,vec3(.62,.07,.26),(1.-smoothstep(g*.6,g*1.5,abs(fract(l+.5)-.5)))*.42*lines*(1.-.8*wi)*smoothstep(-2.5,-7.,w.z)*smoothstep(-112.,-88.,w.z)*(1.-smoothstep(.25,.6,g)));
    // under the snow: the shared point, the ring that leaves it with every report, and the reports themselves
    float grain=.72+.56*C.r, a=length(q-pt.xz), k=pt.w*(.60*exp(-a*a*.10)+.75*exp(-a*1.5));
    vec3 add=vec3(0.);
    for(int i=0;i<6;i++){ float t=rep[i]; if(t>1.2) continue; float back=t-.20, end=1.-smoothstep(.9,1.2,t); vec2 o=seg[i].xy, ab=seg[i].zw-o; float L=length(ab)+.001, u=clamp(dot(q-o,ab)/(L*L),0.,1.), e=length(q-o-ab*u), wd=.16+.006*d;
      float out_=t/.20, go=smoothstep(u-.02,u+.10,out_)*exp(-max(0.,out_-u)*.9), ho=smoothstep(-.02,.12,back/.20-(1.-u))*exp(-max(0.,back/.20-(1.-u))*.8);
      float line=exp(-e*e/(wd*wd))+.35*exp(-e*e/(wd*wd*9.)); add+=col[i]*line*go*1.5+vec3(1.,.09,.34)*line*ho*1.1*end;
      if(back>0.){ float R=.6+back*6.5, z=(a-R)/(.30+back*.5); k+=exp(-z*z)*exp(-back*2.6)*.42*pt.w*end; } }
    k=min(1.,k*grain); c=mix(c,vec3(1.,.13,.40)*(.80+.35*lit),k*.86); c+=vec3(1.,.55,.52)*k*k*.35; float m=min(1.,max(add.r,max(add.g,add.b))); c=mix(c,add*grain,m*.85)+add*.12;
    // powder: every grain is a small mirror, and it answers one angle only
    float px=exp2(ceil(log2(max(d*.0030,.008)))); vec3 V=normalize(cameraPosition-w); if(d<80.&&plain<.5) for(int i=0;i<2;i++){ vec2 id=floor(q/px)+float(i)*37., f=fract(q/px)-.5; float r=hs(id), r2=hs(id+19.7); float on=smoothstep(.970,1.,sin(r*6.283+dot(V.xz,vec2(31.,17.))*(1.+r2)+T*(.35+.5*r2))); c+=vec3(1.,.90,.78)*on*(1.-smoothstep(.10,.34,length(f-.3*(vec2(r2,r)-.5))))*(.07+.85*day*lit)*(1.-smoothstep(26.,80.,d))*.8; px*=2.; }
    c=mix(c,mix(vec3(.80,.60,.80),vec3(1.,.93,.86),day),wi*.55);
    return far_(c,w); }
`;function B_(i){let e=new Rn,t=new O,n=new Mt(_r.pink),s=X=>{let ve=new Mt(X);return new O(ve.r,ve.g,ve.b)},r=(()=>{let X=7;return(ve=0,xe=1)=>(X=X*16807%2147483647,ve+(xe-ve)*(X/2147483647))})();for(let X=0;X<288;X++)om();let a=(...X)=>({value:X.length?X[0]:0}),o=a(),l=a(-99),c={plain:a(0),nz:a(I_()),T:a(),eve:a(),gust:a(1),pt:a(new St),seg:a(vs.map(()=>new St)),col:a(vs.map(s)),rep:a(vs.map(()=>9)),now:o,wipe:l},h="uniform float wipe;float kept(vec2 q){return smoothstep(-1.6,1.6,q.x-wipe+(tn(q*.5).r-.5)*7.);}",d=new Yt(1,1,170,230),u=d.attributes.position,f=[];for(let X=0;X<u.count;X++){let ve=u.getX(X)*2,xe=u.getY(X)+.5,se=Math.sign(ve)*Math.pow(Math.abs(ve),1.5)*95-2,Se=7-Math.pow(xe,1.35)*133;u.setXYZ(X,se,ei(se,Se),Se),_a(se,Se,.15,t),f.push(t.x,t.y,t.z)}d.setAttribute("normal",new Et(f,3));let g=new It(d,new xt({side:an,uniforms:c,vertexShader:"varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Sn(`${Zn}${am}varying vec3 w,n;void main(){gl_FragColor=vec4(snow(w,normalize(n),1.,1.),1.);}`)}));g.frustumCulled=!1,e.add(g),i.peaks.wrapS=i.peaks.wrapT=Zs;let A=new It(new Yt(1200,420),new xt({depthWrite:!1,uniforms:{...c,map:{value:i.peaks}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x/204.+.42,position.y/115.+.16);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Sn(`${Zn}varying vec2 u;uniform sampler2D map;uniform float gust;
    float plume(vec2 p,vec2 o,float s){ vec2 d=(p-o)/s; if(d.x<0.||d.x>1.) return 0.; float y=d.y-.10*sqrt(d.x)-.05*(tn(vec2(d.x*4.-T*.7,o.x*50.)).r-.5), h=.02+.20*d.x; return exp(-y*y/(h*h))*(1.-d.x)*smoothstep(0.,.05,d.x)*smoothstep(.25,.75,tn(vec2(d.x*7.-T*1.1,d.y*16.+o.x*90.)).r*.7+tn(vec2(d.x*19.-T*2.3,d.y*30.)).a*.4); }
    void main(){ vec3 c=texture2D(map,vec2(u.x,min(u.y,.97))).rgb*1.12; float rock=1.-smoothstep(.50,.575,u.y), low=smoothstep(.06,-.06,u.y-.34-.16*eve-.03*sin(u.x*23.)-.02*sin(u.x*61.)); c=mix(c,c*vec3(.72,.62,.92)+vec3(.02,.0,.05),rock*low*.8);
      c+=vec3(1.,.72,.60)*.42*min(1.,plume(u,vec2(.237,.574),.13)+plume(u,vec2(.655,.545),.12)+plume(u,vec2(.832,.578),.14)+plume(u,vec2(.555,.562),.09))*(.6+.4*gust);
      float ci=smoothstep(.45,.85,tn(vec2(u.x*7.-T*.020,u.y*26.+u.x*5.)).r*.6+tn(vec2(u.x*19.-T*.05,u.y*60.+u.x*16.)).a*.4)*smoothstep(.56,.72,u.y); c=mix(c,vec3(1.,.70,.62),ci*.30); gl_FragColor=vec4(c,1.); }`)}));A.position.set(0,42,-300),A.renderOrder=-1,e.add(A);let{rides:p,shared:m,link:w}=dp(Cn),E=Cn*wn+1,y=(X,ve)=>{let xe=Math.ceil(ve*wn*3),se=Array.from({length:2*xe+1},(Qe,ft)=>Math.exp(-.5*((ft-xe)/(ve*wn))**2)),Se=se.reduce((Qe,ft)=>Qe+ft),Xe=Array.from({length:E},(Qe,ft)=>X(ft/wn));return Xe.map((Qe,ft)=>[0,1].map(bt=>se.reduce((kt,jt,lt)=>kt+jt*Xe[Math.min(E-1,Math.max(0,ft+lt-xe))][bt],0)/Se))},T=new O(0,2.35,4.4),b=X=>Math.max(1,Math.hypot(X.x-T.x,X.z-T.z)/42),v=X=>2.35*Math.pow(b(X),.75),M=In.smoothstep,z=p.map((X,ve)=>{let xe=rm[ve],se=y(lt=>{let pt=X.findLast(x=>x.t0<=lt)||X[0],Ht=In.clamp((lt-pt.t0)/(pt.t1-pt.t0),0,1);return[pt.a[0]+(pt.b[0]-pt.a[0])*Ht,pt.a[1]+(pt.b[1]-pt.a[1])*Ht]},.5),Se=[],Xe=ve*.37,Qe=0,ft=1;se.forEach((lt,pt)=>{let Ht=se[Math.max(0,pt-1)],x=se[Math.min(E-1,pt+1)],G=(x[0]-Ht[0])*wn/2,H=(x[1]-Ht[1])*wn/2,k=Math.hypot(G,H);Xe+=k/wn/xe.turn;let Q=Math.min(1.35,k*.26)*xe.wide*Math.sin(2*Math.PI*Xe),Pe=k>.05?1/k:0;Se.push({x:lt[0]-H*Pe*Q,z:lt[1]+G*Pe*Q,t:pt/wn})});let bt=lt=>Se[Math.min(E-1,Math.max(0,lt))],kt=6,jt=Se.map((lt,pt)=>[0,1].map(Ht=>{let x=Ht?"z":"x";return(bt(pt+kt)[x]-2*lt[x]+bt(pt-kt)[x])*(wn/kt)**2}));if(Se.forEach((lt,pt)=>{let Ht=bt(pt-1),x=bt(pt+1),G=x.x-Ht.x,H=x.z-Ht.z,k=Math.hypot(G,H)*wn/2,Q=Math.min(1,k/1.2)*.2;if(k>.05){Qe+=(G/(k/wn*2)-Qe)*Q,ft+=(H/(k/wn*2)-ft)*Q;let _=Math.hypot(Qe,ft)||1;Qe/=_,ft/=_}let Pe=0,$e=0;for(let _=-4;_<=4;_++){let I=jt[Math.min(E-1,Math.max(0,pt+_))];Pe+=I[0]/9,$e+=I[1]/9}let Fe=Math.min(1,(xe.shy?6:4+5.2*M(pt/wn,.3,2.4))/(Math.hypot(Pe,$e)||1));Object.assign(lt,{v:k,hx:Qe,hz:ft,ax:Pe*Fe,az:$e*Fe,y:ei(lt.x,lt.z),air:0,low:0,spin:0}),lt.lean=Math.atan2(lt.az*lt.hx-lt.ax*lt.hz,qu)}),xe.hop)for(let lt=Math.round((2.2+ve*.6)*wn),pt=xe.spin?1:3;lt<E-3*wn&&pt;lt++){let Ht=Se[lt],x=Math.round(xe.hop*wn);if(Math.abs(Ht.lean)>.12||Ht.v<2.6||Se[lt+x].v<2)continue;let G=(xe.spin?1.15:.95)*qu*xe.hop**2/8*1.6;for(let H=-22;H<x+34;H++){let k=bt(lt+H),Q=H/x;if(H>=0&&H<=x)k.air=4*G*Q*(1-Q),k.low=Math.max(k.low,.85*Math.sin(Math.PI*Q)),xe.spin&&(k.spin=2*Math.PI*Q*Q*(3-2*Q));else if(H<0)k.low=Math.max(k.low,1.05*M(H,-22,-7)*(1-M(H,-6,1)));else{let Pe=(H-x)/34;k.low=Math.max(k.low,1.25*Math.min(1,Pe*9)*(1-M(Pe,.12,1)))}}Se[lt+x].land=1,pt--,lt+=Math.round(wn*(3.4+ve*.5))}return Se}),B=["x","z","t","v","hx","hz","ax","az","y","air","low","spin","lean"],L=(X,ve,xe,se=B)=>{let Se=In.clamp(ve*wn,0,E-1),Xe=Math.min(E-2,Math.floor(Se)),Qe=Se-Xe,ft=X[Xe],bt=X[Xe+1];for(let kt of se)xe[kt]=ft[kt]+(bt[kt]-ft[kt])*Qe;return xe},W=(X,ve,xe)=>{let se=new It(X,ve);return se.frustumCulled=!1,se.renderOrder=xe,e.add(se),se};function D(X,ve,xe,se,Se){let Xe=[],Qe=[],ft=[],bt=[],kt=[],jt=X.filter((H,k,Q)=>k%2===0),lt=null,pt=0,Ht=jt.filter(H=>lt&&Math.hypot(H.x-lt.x,H.z-lt.z)<.1?!1:(lt=H,!0));Ht.forEach((H,k)=>{let Q=Ht[Math.max(0,k-1)],Pe=Ht[Math.min(Ht.length-1,k+1)],$e=Pe.x-Q.x,Fe=Pe.z-Q.z,_=Math.hypot($e,Fe)||1,I=ve*(Se?b(H):v(H));pt+=Math.hypot(H.x-Q.x,H.z-Q.z),_a(H.x,H.z,.2,t);for(let V of[-1,1]){let ne=H.x-Fe/_*V*I,ie=H.z+$e/_*V*I;Xe.push(ne,ei(ne,ie)+.1,ie),Qe.push(H.t,V,H.lean||0,Math.min(1,(H.air||0)*7)),ft.push(-Fe/_,$e/_,pt),bt.push(t.x,t.y,t.z)}k&&kt.push(2*k-2,2*k-1,2*k,2*k,2*k-1,2*k+1)});let x=(H,k)=>new Et(H,k),G=new $t().setAttribute("position",x(Xe,3)).setAttribute("normal",x(bt,3)).setAttribute("a",x(Qe,4)).setAttribute("b",x(ft,3));G.setIndex(kt),W(G,new xt({transparent:!0,depthWrite:!1,side:an,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{...c,c:{value:new Mt(xe)}},vertexShader:"attribute vec4 a;attribute vec3 b;varying vec4 u;varying vec3 w,n,r;void main(){u=a;r=b;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Sn(`${Zn}${am}${h}varying vec4 u;varying vec3 w,n,r;uniform float now;uniform vec3 c;
      const float GW=${Se?".46":".36"};
      float cut(float s,float l,float k){ float x=abs(s-l*.10), g=GW*(1.-.22*abs(l)), side=s>l*.10?1.:-1., e=(x-g*1.62)/.17; return ${Se?"-pow(max(0.,1.-x*x/(g*g*1.5)),.8)":"-(1.-smoothstep(g*.62,g*1.18,x))"}+exp(-e*e)*(.10+.80*max(0.,-side*l))*k; }
      void main(){ float age=now-u.x; if(age<0.) discard; float s=u.y, l=clamp(u.z*1.4,-1.,1.), fine=1.-smoothstep(.16,.62,fwidth(s)), x=abs(s-l*.10), g=GW*(1.-.22*abs(l));
        float k=.25+1.5*tn(vec2(r.z*3.4,s*5.+9.)).r, dh=(cut(s+.07,l,k)-cut(s-.07,l,k))/.14, fl=1.-smoothstep(g*.70,g*1.20,x), e=(x-g*1.62)/.26, body=max(fl,exp(-e*e)*(.10+.85*max(0.,-sign(s-l*.10)*l))*k*(1.-smoothstep(.78,1.,abs(s))));
        vec3 N=normalize(n-vec3(r.x,0.,r.y)*dh*.62*fine), S=snow(w,N,1.-.35*fl*fine,0.); float day=sunlit(w.xz), old=smoothstep(0.,9.,age);
        float side=dot(vec2(r.x,r.y),SUN.xz)>0.?1.:-1., wall=smoothstep(.02,.22,side*(s-l*.10)/g), lee=smoothstep(.45,.95,-side*(s-l*.10)/g); // the wall next to the sun throws its shadow on the floor
        vec3 T_=c*mix(vec3(.50,.36,.66),vec3(1.16,1.05,.96),day*(1.-wall*fine))*(.80+.42*tn(vec2(r.z*7.,s*9.)).r); T_=mix(T_,vec3(1.,.86,.76),lee*fine*(.20+.45*day)); S=mix(S,far_(T_,w),mix(1.-smoothstep(.40,.95,abs(s)),fl,fine)*mix(${se[0].toFixed(2)},${se[1].toFixed(2)},old));
        ${Se?"S+=vec3(1.,.20,.42)*fl*(.10+.9*exp(-age*1.6)*pt.w);":""}
        gl_FragColor=vec4(S,body*(1.-smoothstep(.02,.6,u.w))*kept(w.xz)*(1.-.25*old)); }`)}),1)}z.forEach((X,ve)=>D(X,.31,vs[ve],[.95,.8]));let C=y(X=>(m.findLast(ve=>ve.t<=X)||m[0]).p,.28).map((X,ve)=>({x:X[0],z:X[1],t:ve/wn,y:ei(...X)}));D(C.filter((X,ve,xe)=>!ve||Math.hypot(X.x-xe[ve-1].x,X.z-xe[ve-1].z)>.004),.86,_r.pink,[.95,.88],!0);let q=[new dn];for(let X=1;X<E;X++){let ve=C[X-1],xe=C[X],se=xe.x-ve.x,Se=xe.z-ve.z,Xe=Math.hypot(se,Se);q.push(Xe<1e-6?q[X-1]:new dn().setFromAxisAngle(t.set(Se/Xe,0,-se/Xe),Xe/(.7*b(xe))).multiply(q[X-1]))}let K=X=>Math.min(1.25,m.reduce((ve,xe)=>{let se=X-xe.t;return xe.i>=0&&se>0&&se<2.5?ve+Math.min(1,se/.07)*Math.exp(-se*5.2):ve},0)),Z={...c,show:a(1),power:a(0)},le=W(new Hi(1,40,28),new xt({transparent:!0,uniforms:Z,vertexShader:"varying vec3 o,w,n;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Sn(`${Zn}varying vec3 o,w,n;uniform vec3 col[6];uniform float show,power,rep[6];void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w); float f=max(0.,dot(N,V)), day=sunlit(w.xz);
      float a=(atan(o.z,o.x)/6.2832+.5)*6.+o.y*1.7+(tn(o.xy*3.+o.z*2.).r-.5)*1.3, id=mod(floor(a),6.), e=abs(fract(a)-.5), band=(1.-smoothstep(.07,.17,e))*(1.-smoothstep(.80,.98,abs(o.y))); vec3 q=vec3(0.); float hot=0.; for(int i=0;i<6;i++) if(abs(float(i)-id)<.5){ q=col[i]; hot=rep[i]<.2?0.:exp(-(rep[i]-.2)*2.6); }
      vec3 c=mix(vec3(.93,.05,.30),q*1.05+.03,band*(.55+.45*hot)); c*=.62+.55*(dot(N,SUN)*.5+.5)*(.5+.5*day); c+=q*hot*band*.7;
      c=mix(c,vec3(1.,.93,.84),min(1.,smoothstep(.80,1.,f)*(.34+.42*power)+.10*power*f)); c+=vec3(1.,.62,.70)*pow(1.-f,2.6)*.85; c+=vec3(1.)*pow(max(0.,dot(reflect(-SUN,N),V)),60.)*(.4+.6*day); float sheen=smoothstep(.90,.99,dot(N,normalize(V+vec3(-.75,.95,.1)))); c=mix(min(c,vec3(1.)),vec3(1.,.97,.95),sheen*.32); gl_FragColor=vec4(c,show); }`)}),2),te=new Yt(1,1,1,1);te.translate(0,.5,0);let ae=W(te,new xt({transparent:!0,depthWrite:!1,uniforms:{...c,c:{value:n},a:{value:1},ph:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Sn(`${Zn}varying vec2 u;uniform vec3 c;uniform float a,ph;void main(){float x=abs(u.x*2.-1.),e=(u.y-ph)/.16;gl_FragColor=vec4(mix(c,vec3(1.,.75,.78),.55*exp(-x*x*30.)),a*pow(1.-u.y,1.5)*(exp(-x*x*5.)*(1.-x))*(.62+.5*tn(vec2(u.x*3.,u.y*7.-T*.9)).r+.8*exp(-e*e)));}`)}),2),me=vs.map((X,ve)=>{let xe=rm[ve],se=!!xe.look.left,Se=xp(xe.look),Xe=yp(X,se,c,Zn,Sn),Qe=W(Se,Xe.skin,3),ft=W(Se,Xe.shade,1.5);return ft.matrixAutoUpdate=!1,ft.matrix=Qe.matrix,ft.matrixWorldAutoUpdate=!1,ft.matrixWorld=Qe.matrixWorld,{m:Qe,sh:ft,u:Xe.uniforms,who:xe,side:se?-1:1,X:new O(1,0,0),Y:new O(0,1,0),Z:new O,up:new O,neck:new O,tip:new O,tv:new O,q:{},L:[]}}),Me=10,ze=new Float32Array(6*Me*2*3),J=new Float32Array(6*Me*2*3),Ne=[],De=[];vs.forEach((X,ve)=>{let xe=new Mt(X),se=new Mt(16774114);for(let Se=0;Se<Me;Se++){let Xe=Se%4<2?xe:se;if(Ne.push(Xe.r,Xe.g,Xe.b,Xe.r,Xe.g,Xe.b),Se){let Qe=(ve*Me+Se)*2;De.push(Qe-2,Qe-1,Qe,Qe,Qe-1,Qe+1)}}});let Ke=new $t().setAttribute("position",new nn(ze,3)).setAttribute("normal",new nn(J,3)).setAttribute("color",new Et(Ne,3));Ke.setIndex(De);let Be=W(Ke,Mp(c,Zn,Sn),3),qe=new O(0,1,0),Ue=new O,at=new zt,_t=new O,de=new O,Y=()=>(3.6+1.3*Math.sin(c.T.value*.9)*Math.sin(c.T.value*.37+1))*c.gust.value;function $(X,ve,xe){let se=L(ve,xe,X.q),Se=X.H=v(se);_a(se.x,se.z,.3*Se/2.35,X.Y);let Xe=se.air>.01?Math.min(1,se.air*2):0;X.Y.lerp(qe,Xe*.55).normalize(),X.X.set(se.hx,0,se.hz),se.spin&&X.X.applyAxisAngle(qe,-se.spin*X.side),X.X.addScaledVector(X.Y,-X.X.dot(X.Y)).normalize(),X.Z.crossVectors(X.X,X.Y),Ue.set(se.ax*(1-Xe),qu,se.az*(1-Xe)).normalize(),X.up.set(Ue.dot(X.X),Ue.dot(X.Y),Ue.dot(X.Z)),X.edge=Math.atan2(X.up.z,X.up.y)*1.12*(1-Xe);let Qe=Math.min(1,Math.abs(se.lean)/.8),ft=1-M(se.v,.3,1.6);X.low=In.clamp((X.who.low*(1-ft)+.12*ft)*(.55+.75*Qe)+se.low,0,1.25),X.pos=X.m.position.set(se.x,se.y+.04+se.air,se.z);let bt=.115*In.clamp(X.edge*8,-1,1),kt=.545+.07-.15*X.low,jt=X.low*.4;return Ue.set(Math.sin(.5)*jt*.28,kt-.02,Math.cos(.5)*X.side*(jt*.28-X.low*.07)-bt),_t.set(X.up.z,0,-X.up.x),de.crossVectors(_t,Ue),Ue.addScaledVector(de,1),de.cross(_t).multiplyScalar(-1/(1+X.up.y)),Ue.add(de),Ue.z+=bt,X.neck.copy(X.pos).addScaledVector(X.X,Ue.x*Se).addScaledVector(X.Y,Ue.y*Se).addScaledVector(X.Z,Ue.z*Se),X}let re=-99,Ee=new O;function _e(X){let ve=X-re;(ve<0||ve>.35)&&(re=X-1.1,ve=1.1,me.forEach((Xe,Qe)=>{$(Xe,z[Qe],re),Xe.L=Array.from({length:Me},(ft,bt)=>({p:Xe.neck.clone().add(t.set(.03*bt,-.05*bt,0)),v:new O})),Xe.was=Xe.neck.clone(),Xe.tip.set(0,0,0),Xe.tv.set(0,0,0),Xe.vel=new O}));let xe=Math.max(1,Math.ceil(ve*60-.2)),se=ve/xe;if(ve<=0)return;let Se=Y();for(let Xe=1;Xe<=xe;Xe++)me.forEach((Qe,ft)=>{let bt=re+se*Xe;$(Qe,z[ft],bt);let kt=Qe.H,jt=.098*kt;Ee.subVectors(Qe.neck,Qe.was).divideScalar(se),Ee.length()>25&&Ee.set(0,0,0),Qe.was.copy(Qe.neck),Ue.set(Se,0,0).sub(Ee).multiplyScalar(.17),Ue.addScaledVector(t.subVectors(Ee,Qe.vel),-.35/Math.max(se*60,.5)),Qe.vel.copy(Ee),Ue.y=Ue.y*.6,Ue.clampLength(0,1.7),Qe.tv.addScaledVector(t.subVectors(Ue,Qe.tip),110*se).multiplyScalar(Math.exp(-7.5*se)),Qe.tip.addScaledVector(Qe.tv,se),Qe.L.forEach((lt,pt)=>{if(!pt){lt.p.copy(Qe.neck);return}let Ht=Math.sin(bt*13+pt*1.15+ft*2)*(.8+.25*Se);lt.o??=new O,lt.o.copy(lt.p),lt.v.y-=7.5*se,t.set(Se,0,0).sub(lt.v),lt.v.addScaledVector(t,Math.min(1,5.5*se)),lt.v.y+=Ht*se*9,lt.v.z+=Math.cos(bt*10.4+pt*.9+ft)*se*7*(.6+.1*Se),lt.p.addScaledVector(lt.v,se)});for(let lt=0;lt<4;lt++)for(let pt=1;pt<Me;pt++){let Ht=Qe.L[pt-1].p,x=Qe.L[pt].p;t.subVectors(x,Ht);let G=t.length()||1;if(pt===1)x.copy(Ht).addScaledVector(t,jt/G);else{let H=(G-jt)/G*.5;pt>1&&Ht.addScaledVector(t,pt===1?0:H),x.addScaledVector(t,-H)}Qe.L[0].p.copy(Qe.neck)}for(let lt=1;lt<Me;lt++){let pt=Qe.L[lt];pt.p.y=Math.max(pt.p.y,Qe.q.y-.5),pt.v.subVectors(pt.p,pt.o).divideScalar(se).clampLength(0,18)}});re=X}let nt={o:[],v:[],b:[]},Ye=(X,ve,xe,se,Se,Xe)=>{nt.o.push(...X),nt.v.push(...ve),nt.b.push(xe,se,Se,Xe)},dt=(X,ve,xe,se,Se,Xe,Qe,ft)=>{let bt=.06;for(;bt<1.6&&!(ve+Se*bt-3.5*bt*bt<ei(X+se*bt,xe+Xe*bt)+.02);bt+=.05);Ye([X,ve,xe],[se,Se,Xe],Qe,bt,ft,r(0,.45))};z.forEach((X,ve)=>{let xe=0,se=0;X.forEach((Se,Xe)=>{let Qe=v(Se)/2.35,ft=Math.abs(Se.lean),bt=Math.max(0,-(Se.ax*Se.hx+Se.az*Se.hz))*.05,kt=Se.air>.02?0:(Math.min(1,ft*1.5)**1.4+bt)*Math.min(1,Se.v/3.2),jt=Math.sign(Se.lean)||1,lt=-Se.hz,pt=Se.hx,Ht=(x,G)=>{let H=r(),k=r(-.5,.5),Q=Se.x+lt*jt*.2*Qe+Se.hx*k*Qe,Pe=Se.z+pt*jt*.2*Qe+Se.hz*k*Qe,$e=G?r(-2.2,2.2):-jt*(.7+2.6*H)*(.5+ft),Fe=Se.v*(G?.7:r(.25,.75)),_=lt*$e+Se.hx*Fe+r(-.4,.4),I=pt*$e+Se.hz*Fe+r(-.4,.4),V=(G?r(1,2.6):r(.9,1.2+2.6*ft))*Math.sqrt(Qe),ne=ei(Q,Pe)+.06;x?Ye([Q,ne+.1,Pe],[_*.9,V*.62,I*.9],Se.t+r(0,.016),r(.7,1.5),r(.7,1.5)*Qe,1+r(0,.9)):dt(Q,ne,Pe,_,V,I,Se.t+r(0,.016),r(.05,.16)*Qe)};for(xe+=kt*2.6;xe>1;xe--)Ht(!1);for(se+=kt*.95;se>1;se--)Ht(!0);if(Se.land)for(let x=0;x<34;x++)Ht(x%3===0,!0)})});let Oe=X=>-46+92*In.clamp((X-Cn-As)/(Yu-.5),0,1.2),ct=X=>Cn+As+(X+46)/92*(Yu-.5);for(let X=0;X<430;X++){let ve=-5-92*Math.pow(r(),1.25),xe=r(-1,1)*(4.5+.42*-ve)-1,se=(1.3+.05*-ve)*r(.7,1.5);Ye([xe-5,ei(xe,ve)+r(.1,.9)*se,ve],[r(9,17),r(.2,1.4),r(-.5,1.4)],ct(xe)-r(.25,.6),r(1,1.7),se,2+r(0,.9))}z.forEach((X,ve)=>{let xe=X[E-1];for(let se=0;se<16;se++)Ye([xe.x-4.5+r(-1,1),xe.y+r(.1,1.9),xe.z+r(.2,1.6)],[r(9,14),r(0,1),r(-.4,.4)],ct(xe.x)-r(.3,.55),r(.9,1.4),r(2.2,3.6),2+r(0,.9))});for(let X=0;X<34;X++)Ye([3+r(-3.4,3.4),ei(3,-100)+r(.2,2),-100+r(-1,2.5)],[r(-3,5),r(.3,2),r(0,6)],r(-.35,.25),r(1.1,1.9),r(2.4,4.6),2+r(0,.9));let F=(X,ve)=>new Et(X,ve),Ct=new $t().setAttribute("position",F(nt.o,3)).setAttribute("v",F(nt.v,3)).setAttribute("b",F(nt.b,4)),tt=a(900),mt={transparent:!0,depthWrite:!1},Ie=X=>(X.onBeforeRender=ve=>{let xe=ve.getRenderTarget();tt.value=xe?xe.height:ve.domElement.height,X.material.uniformsNeedUpdate=!0},X),Tt=(X,ve,xe)=>{let se=Ie(new ri(X,ve));return se.frustumCulled=!1,se.renderOrder=xe,e.add(se),se};Tt(Ct,new xt({...mt,uniforms:{...c,high:tt},vertexShader:`${Zn}attribute vec3 v;attribute vec4 b;uniform float now,high,gust;varying vec4 o;varying float day;
    void main(){ float age=now-b.x, f=0.; vec3 p=position; gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); o=vec4(0.); day=0.; float end=b.w<1.?b.y+1.5:b.y; if(age<0.||age>end) return; float sz=b.z;
      if(b.w<1.){ float t=min(age,b.y); p+=v*t; p.y-=3.5*t*t; f=smoothstep(0.,.03,age)*(1.-smoothstep(b.y+.2,end,age)); if(age>b.y) sz*=1.-.3*smoothstep(b.y,end,age); }
      else { float u=age/b.y; p+=v*(1.-exp(-2.6*age))/2.6; p.x+=1.6*gust*age*age*.5; p.y+=.18*age; sz*=.45+1.1*sqrt(u); f=smoothstep(0.,b.w<2.?.10:.30,u)*pow(1.-u,1.4)*(b.w<2.?.62:.80); }
      day=sunlit(p.xz); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float s=projectionMatrix[1][1]*sz*high*.5/-q.z; o=vec4(f*min(1.,s/1.6),b.w,clamp((p.y-position.y)*.4+.55,0.,1.),1.); gl_PointSize=clamp(s,1.6,420.); }`,fragmentShader:Sn(`${Zn}varying vec4 o;varying float day;void main(){ vec2 c=gl_PointCoord-.5; float d=length(c)*2.; if(d>1.) discard; vec3 lit=mix(vec3(.74,.52,.78),vec3(1.,.93,.85),clamp(day*(.55+.6*(c.x-c.y))+.12,0.,1.)); float a=o.x;
      if(o.y<1.) a*=smoothstep(1.,.55,d)*.95; else a*=(1.-d*d)*(1.-d*d)*smoothstep(.18,.72,tn(c*2.6+o.y*41.).r*.65+tn(c*6.+o.y*17.).a*.35+.18*(1.-d)); gl_FragColor=vec4(lit,a); }`)}),4);let ot=[],st=[];for(let X=0;X<230;X++)ot.push(r(-7,7),r(-.8,6.5),1.2-26*r()**1.4),st.push(r(),r(.5,1.4),r(.01,.022));Tt(new $t().setAttribute("position",F(ot,3)).setAttribute("b",F(st,3)),new xt({...mt,uniforms:{...c,high:tt},vertexShader:"attribute vec3 b;uniform float T,high,gust;varying float a;void main(){ vec3 p=position; float w=7.+.35*max(0.,-p.z); p.x=mod(p.x+T*b.y*.55+w,2.*w)-w; p.y=mod(p.y-T*.13*b.y+.3*sin(T*.5*b.y+b.x*40.)+1.,7.5)-1.; p.z+=.4*sin(T*.3+b.x*20.); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.4,projectionMatrix[1][1]*b.z*high*.5/-q.z); a=(.16+.84*pow(max(0.,sin(T*(.8+1.6*b.y)+b.x*50.)),10.))*smoothstep(.6,2.,-q.z); }",fragmentShader:Sn("varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.88,a*(1.-d*d)*.9);}")}),4);let P=[],S=[],j=[],Ae=[],pe=[],Ve=a(vs.map(()=>0));p.forEach((X,ve)=>{let xe=X[X.length-1].b,se=xe[0]+1.1,Se=xe[1]-.8,Xe=ei(se,Se)-.05,Qe=2.05,ft=new Mt(vs[ve]),bt=new Mt(_r.ink),kt=_a(se,Se,.3,new O),jt=(x,G,H,k,Q)=>(P.push(x,G,H),S.push(k.r,k.g,k.b),j.push(se,Xe,Se,ve),Ae.push(Q,kt.x,kt.y,kt.z),P.length/3-1);for(let x=0;x<6;x++){let[G,H]=[x,x+1].map(Q=>Q/6*Math.PI*2),k=[[G,0],[H,0],[G,Qe],[H,Qe]].map(([Q,Pe])=>jt(Math.cos(Q)*.045,Pe,Math.sin(Q)*.045,bt,0));pe.push(k[0],k[2],k[1],k[1],k[2],k[3])}let lt=12,pt=3,Ht=P.length/3;for(let x=0;x<=lt;x++)for(let G=0;G<=pt;G++){let H=x/lt;if(jt(H*1.08,Qe-.02-.7*(G/pt*(1-H)+H*.5),0,ft,H+.001),x&&G){let k=Ht+x*(pt+1)+G;pe.push(k,k-1,k-pt-1,k-1,k-pt-2,k-pt-1)}}});let ke=new $t().setAttribute("position",F(P,3)).setAttribute("color",F(S,3)).setAttribute("o",F(j,4)).setAttribute("e",F(Ae,4));ke.setIndex(pe);let ue=`${Zn}attribute vec3 color;attribute vec4 o,e;uniform float gust,kick[6];vec3 fly(out float f){ vec3 p=position; float k=0.; for(int i=0;i<6;i++) if(abs(float(i)-o.w)<.5) k=kick[i]; float g=gust*(.82+.18*sin(T*.9+o.w))+k*.7, a=e.x, t=T*(5.+3.*g)+o.w*1.7; f=cos(a*7.-t); p.z+=a*(.10+.13*g)*sin(a*7.-t); p.y-=a*a*.34*max(0.,1.25-g)-a*.05*sin(a*5.-t*1.1); p.x*=1.-.10*a*abs(f); float b=.012*p.y*p.y*(g+1.6*k*sin(T*19.)); p.x+=b; return p+o.xyz; }`;W(ke,new xt({side:an,uniforms:{...c,kick:Ve},vertexShader:`${ue}varying vec3 k;varying float s;void main(){ float f; vec3 p=fly(f); float day=sunlit(p.xz); k=color*mix(vec3(.66,.52,.80),vec3(1.12,1.04,.98),day); s=e.x*f; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:Sn("varying vec3 k;varying float s;void main(){gl_FragColor=vec4(k*(1.+.30*s)+.05*max(0.,s),1.);}")}),0),W(ke,new xt({...Tc,uniforms:{...c,kick:Ve},vertexShader:`${ue}varying vec3 w;void main(){ float f; vec3 p=fly(f), n=e.yzw; w=p-SUN*(dot(p-o.xyz,n)/dot(SUN,n)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:Sn(`${Zn}varying vec3 w;void main(){gl_FragColor=vec4(dark(w),1.);}`)}),1.5);let he=C_(i["me-researcher"],i["me-researcher-z"],{height:1.5,neck:-.05}),Ce=ei(.5,0);he.position.set(.86,Ce-.02,0),e.add($i(1.05,.49,.38,.93,-.1,Ce+.02),$i(.33,.2,.4,.67,-.05,Ce+.03),$i(.33,.2,.4,.96,-.05,Ce+.03),$i(.24,.16,.5,1.19,-.02,Ce+.03),he);let U=he.material.uniforms={...he.material.uniforms,...c,see:a(new St)};he.renderOrder=5;let ce=`uniform float gust;vec2 blown(vec2 u){ float a=sin(T*2.1+u.y*30.)*.5+sin(T*5.3+u.x*24.+u.y*17.)*.32+sin(T*8.7-u.x*41.)*.18, g=min(gust,1.75), hair=smoothstep(.948,.992,u.y)*smoothstep(.26,.36,u.x);
    float L=smoothstep(.565,.485,u.y)*smoothstep(.462,.474,u.y)*smoothstep(.02,.07,u.x)*smoothstep(.27,.17,u.x), R=smoothstep(.76,.52,u.y)*smoothstep(.455,.505,u.y)*smoothstep(.53,.62,u.x)*(1.-smoothstep(.655,.69,u.x)), hood=smoothstep(.835,.862,u.y)*smoothstep(.905,.885,u.y)*smoothstep(.17,.21,u.x)*smoothstep(.33,.27,u.x);
    vec2 d=vec2(hair*(.010+.010*a+.0035*sin(u.x*170.+T*11.)),hair*(.0012*a-.0012)); d+=L*vec2(.010*a+.004,.0030*sin(T*6.1+u.x*30.))+R*vec2(.009*a+.006,.0025*sin(T*7.3+1.))+hood*vec2(.006*a,.003*sin(T*4.7)); return u-d*g; }`;he.material.vertexShader=Vc+"varying vec2 u;varying vec3 w;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;w=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",he.material.fragmentShader=Sn(`${Zn}${ce}varying vec2 u;varying vec3 w;uniform sampler2D map;uniform float gain;uniform vec4 pt,see;
    void main(){ vec2 q=blown(u); vec4 c=texture2D(map,q); if(c.a<.01) discard; float shade=1.-(1.-.62*cloud(vec2(.86,0.)))*(1.-.45*eve), coat=smoothstep(.10,.34,c.r-c.g)*smoothstep(.01,.06,c.b-c.g);
      float f=tn(vec2(q.x*9.-T*1.5*gust,q.y*15.+q.x*6.)).r*.65+tn(vec2(q.x*20.-T*3.1,q.y*30.)).a*.35; c.rgb*=1.+coat*(f-.5)*.55; // folds that run through the jacket
      c.rgb*=mix(vec3(1.05,1.02,.98),vec3(.86,.82,.94),shade); float rim=c.a-texture2D(map,q+vec2(.016,.004)).a, cold=c.a-texture2D(map,q+vec2(-.007,.001)).a; c.rgb+=vec3(1.,.62,.36)*max(0.,rim)*.55*(1.-shade)+vec3(1.,.10,.34)*max(0.,cold)*see.w*.35;
      vec2 a=(q-vec2(.449,.9315))*vec2(.4504,1.), b=(q-vec2(.532,.9285))*vec2(.4504,1.); float l=1.-smoothstep(.02,.10,max(c.r,max(c.g,c.b))), in_=l*max(1.-smoothstep(.0145,.0165,length(a*vec2(.95,1.15))),1.-smoothstep(.0135,.0155,length(b*vec2(1.05,1.15)))); // the glasses: sky, snow, and the pink point on its way down
      vec2 e=abs(a.x)<abs(b.x)?a:b; vec3 sky=mix(vec3(.55,.18,.34),vec3(1.,.50,.24),smoothstep(.002,.013,e.y)); c.rgb+=in_*(sky*(.07*smoothstep(-.003,.004,e.y)+.015)+vec3(1.,.12,.40)*see.z*1.6*exp(-dot(e-see.xy,e-see.xy)*180000.)+vec3(1.,.7,.6)*.16*exp(-pow((e.x*.8+e.y-.004+.010*sin(T*.21))*420.,2.)));
      gl_FragColor=vec4(c.rgb*gain,c.a); }`),_a(.86,-.6,.6,t),W(he.geometry,new xt({...Tc,uniforms:{...U,flat_:a(t.clone()),foot:a(he.position.clone())},vertexShader:`${Zn}${Vc}uniform vec3 flat_,foot;varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=(modelMatrix*vec4(live(position),1.)).xyz;w=p-SUN*(dot(p-foot,flat_)/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:Sn(`${Zn}${ce}varying vec2 u;varying vec3 w;uniform sampler2D map;void main(){float a=texture2D(map,blown(u)).a;if(a<.5)discard;gl_FragColor=vec4(mix(vec3(1.),dark(w),.55*sunlit(vec2(.86,0.))+.25),1.);}`)}),1.4).position.copy(he.position);let fe=[];for(let X=0;X<26;X++)fe.push(X/26,r(),r(-1,1));Tt(new $t().setAttribute("position",F(fe,3)),new xt({...mt,uniforms:{...c,high:tt,at:a(new O(.86-.012,Ce+1.335,.17))},vertexShader:`uniform float T,high,gust;uniform vec3 at;varying vec2 o;void main(){ float c=T/4.2+.0, t0=.50+position.x*.26, age=(fract(c)-t0)*4.2; if(age<0.) age+=4.2; float life=1.5+.7*position.y, u=age/life; o=vec2(0.); gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); if(u>1.) return;
      float s=(1.-exp(-3.*age))/3.; vec3 p=at+vec3(.62,-.10,.34)*s*(1.1-.5*position.x)+vec3(.10*gust,.045,0.)*age*age*.8+vec3(.02,.03,.02)*position.z*(.3+age); vec4 q=viewMatrix*modelMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=projectionMatrix[1][1]*(.035+.21*sqrt(u))*high*.5/-q.z; o=vec2(smoothstep(0.,.08,u)*pow(1.-u,1.6)*(1.-.5*position.x),position.y); }`,fragmentShader:Sn(`${Zn}varying vec2 o;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;gl_FragColor=vec4(mix(vec3(.92,.80,.90),vec3(1.,.95,.90),.5+c.x-c.y),o.x*(1.-d*d)*(1.-d*d)*.34*smoothstep(.15,.75,tn(c*2.4+o.y*31.+vec2(0.,T*.25)).r*.7+tn(c*5.5+o.y*13.).a*.3+.15));}`)}),6);let Re=document.createElement("canvas");Re.width=1150+Cn*130,Re.height=220;let ye=Re.getContext("2d"),He=new ai(Re);He.colorSpace=on;let ut=X=>"#"+X.toString(16).padStart(6,"0"),vt=130,Le=1150,R=Le+Cn*vt,ee=198,N=X=>Le+X*vt,ge=X=>14+X*28;ye.lineWidth=2,ye.strokeStyle="rgba(255,255,255,.45)";for(let X=0;X<6;X++)ye.beginPath(),ye.moveTo(0,ge(X)),ye.lineTo(R,ge(X)),ye.stroke();p.forEach((X,ve)=>X.forEach(xe=>{ye.strokeStyle="rgba(255,255,255,.8)",ye.beginPath(),ye.moveTo(N(xe.t1),ge(ve)),ye.lineTo(N(xe.t1),ee),ye.stroke(),ye.fillStyle=ut(vs[ve]),ye.beginPath(),ye.roundRect(N(xe.t0),ge(ve)-9,N(xe.t1)-N(xe.t0),18,5),ye.fill()})),ye.fillStyle="#FFF6EA";for(let X of m)X.i>=0&&(ye.beginPath(),ye.arc(N(X.t-w/2),ee,8,0,7),ye.fill());He.anisotropy=4;let oe={...c,map:{value:He},off:a(),show:a(1)},je=new It(new Yt(4.9,.9*250/220),new xt({transparent:!0,depthWrite:!1,uniforms:oe,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Sn(`varying vec2 u;uniform sampler2D map;uniform float off,show,rep[6];uniform vec3 col[6];uniform vec4 pt;void main(){ vec2 p=vec2(u.x*${Le}.,(1.-u.y)*250.-15.); float r=${Le}.-p.x, wave=0., glow=0., lane=clamp(floor(p.y/28.),0.,5.), y=p.y; vec4 bead=vec4(0.);
      for(int i=0;i<6;i++){ float t=rep[i]; if(t>4.) continue; float k=float(i), age=max(0.,t-.2); wave+=t>.2?sin((r-age*520.)*.045)*exp(-abs(r-age*520.)*.012)*exp(-age*1.7)*7.:0.; glow+=t>.2?exp(-pow((r-age*520.)/60.,2.))*exp(-age*1.5):0.;
        if(abs(k-lane)<.5){ float c=14.+28.*k, s=exp(-t*4.)*exp(-max(0.,r-t*${vt}.)*.006); y=c+(p.y-c)/(1.+.42*s); }
        float f=min(1.,t/.2), by=mix(14.+28.*k,${ee}.,f*f), d=length(vec2(r-t*${vt}.,p.y-by)); if(t<.45) bead=max(bead,vec4(mix(col[i],vec3(1.),.45),(1.-smoothstep(7.,10.,d)+.5*exp(-d*d*.004))*(1.-smoothstep(.2,.45,t)))); }
      if(p.y>168.) y=p.y-wave; vec4 c=texture2D(map,vec2((off+p.x)/${R.toFixed(1)},1.-y/220.)); if(y<0.||y>220.) c=vec4(0.);
      if(c.a>.01) c.rgb/=c.a; float l=(1.-smoothstep(3.2,5.,abs(p.y-wave-${ee}.))), dot_=step(.72,min(c.r,min(c.g,c.b)))*c.a*step(180.,p.y); c=mix(c,vec4(vec3(.871,.036,.212)+vec3(.3,.35,.35)*glow,1.),l*(1.-dot_)); c.rgb+=vec3(.5,.25,.3)*glow*exp(-abs(p.y-${ee}.)*.10); c.a=max(c.a,.45*glow*exp(-abs(p.y-${ee}.)*.10));
      c.rgb+=.35*exp(-r*.035)*c.a; c=mix(c,vec4(bead.rgb,1.),min(1.,bead.a)); gl_FragColor=vec4(c.rgb,c.a*show*smoothstep(0.,110.,p.x)); }`)}));je.position.set(0,5.14,-5.6),je.renderOrder=1,e.add(je);let wt=W(new Yt(.018,.87),new $n({color:16774890,fog:!1,transparent:!0}),1);wt.position.set(2.45,5.14,-5.59);let et={},Rt=["x","z","y"],yt={},Wt=p.map((X,ve)=>X.map(xe=>L(z[ve],xe.t1+.06,{},["x","z"])));return{g:e,tick:(X,ve,xe)=>{let se=Math.max(0,xe*sm)%kc,Se=M(se,Cn+As-.7,Cn+As+.5)*(1-M(se,kc-.9,kc)),Xe=M(se,0,.45);o.value=se,c.T.value=X%3600,c.eve.value=1-Math.exp(-Math.max(0,ve)/34),c.gust.value=(.95+.35*Math.sin(X*.53)*Math.sin(X*.31+2)+.2*Math.sin(X*1.7))*(1+1.9*Se);let Qe=l.value=se>Cn+As?Oe(se):-99;U.pose.value.set(.016*Gc(X,4.2),.09*(Gc(X,8)-.5),-.05,.04*(Gc(X,9.7)-.5)+.012*Se),L(C,se,et,Rt);let ft=b(et),bt=K(se),kt=Xe*(se>Cn+As?M(et.x-Qe,-3,1):1),jt=.1*(1+Math.sin(X*1.5))*M(se,Cn,Cn+1),lt=.62*ft*(1+.13*bt);le.position.set(et.x,et.y+lt*.8,et.z);let pt=Math.min(E-1,se*wn),Ht=Math.min(E-2,Math.floor(pt));le.quaternion.copy(q[Ht]).slerp(q[Ht+1],pt-Ht),le.scale.setScalar(lt),Z.show.value=kt,Z.power.value=bt+jt,le.visible=kt>.01,c.pt.value.set(et.x,et.y+lt,et.z,(.42+.62*bt+jt)*kt),ae.position.set(et.x,et.y+lt,et.z),ae.rotation.y=Math.atan2(T.x-et.x,T.z-et.z),ae.scale.set((1.5+.5*bt)*ft,(11+2*bt)*ft,1);let x=m.findLast(H=>H.i>=0&&H.t<=se);ae.material.uniforms.a.value=(.34+.42*bt+jt)*kt,ae.material.uniforms.ph.value=x?(se-x.t)*1.7:9,_e(se),me.forEach((H,k)=>{$(H,z[k],se);let{q:Q,H:Pe,who:$e,u:Fe}=H,_=L(z[k],se+.42,yt,["x","z","hx","hz","v"]),I=1-M(Q.v,.25,1.4),V=M(se,Cn-.4,Cn+.8),ne=se-Cn+k*.7,ie=kt&&Xe*(se>Cn+As?M(Q.x-Qe,-3,1):1);H.m.visible=H.sh.visible=ie>.01,Fe.show.value=ie,Be.material.uniforms.show.value=Math.min(1,Xe),H.m.quaternion.setFromRotationMatrix(at.makeBasis(H.X,H.Y,H.Z)),H.m.scale.setScalar(Pe),H.m.updateMatrix(),H.m.updateMatrixWorld(!0);let we=Math.asin(In.clamp(-(Q.hx*_.hz-Q.hz*_.hx),-1,1))*1.15*(1-I);if(I>0){let Ot=et.x-Q.x,Lt=et.z-Q.z;we+=I*In.clamp(-Math.atan2(Q.hx*Lt-Q.hz*Ot,Q.hx*Ot+Q.hz*Lt)+.55*H.side,-1.2,1.2)}let be=$e.open+.55*Math.min(1,Math.abs(Q.lean))+Q.air*.55,We=$e.shy?Math.sin(se*7.3)*.22*(1-I)+Math.sin(se*11.1)*.1*(1-I):0,rt=$e.drag?Math.min(1,Math.max(0,Q.lean*H.side)*1.7):0,ht=[be+We+Math.sin(se*3.1+k)*.06,be-We-rt*1.9+Math.cos(se*2.7+k)*.06,.25*Q.lean,-.25*Q.lean],Te=H.low,Jt=.1*(1-I)+.05*Math.sin(se*2.2+k),Je=0;if(V>0){let Ot=Math.max(0,Math.sin(ne*2.4)),Lt=gt=>gt*V;k===0&&(Je=.1*Math.abs(Math.sin(ne*5.2))*V*(Math.sin(ne*1.3)>0?1:0),Te+=Lt(.25*Math.abs(Math.cos(ne*5.2))*(Math.sin(ne*1.3)>0?1:0))),k===1&&(ht[0]+=Lt(1.25+.35*Math.sin(ne*8)*Ot)),k===2&&(ht[0]+=Lt(-.95),ht[1]+=Lt(-.95)),k===3&&(ht[0]+=Lt(1.1*Ot),ht[1]+=Lt(1.1*Ot),Te+=Lt(.35*(1-Ot)*Math.abs(Math.sin(ne*2.4)))),k===4&&(Te+=Lt(.55+.12*Math.sin(ne*4.4)),ht[0]+=Lt(-1.5),ht[1]+=Lt(-1.5),Jt+=Lt(.3)),k===5&&(Jt+=Lt(.16*Math.sin(ne*1.1)),ht[0]+=Lt(-.45),ht[2]+=Lt(1))}Je&&(H.m.position.y+=Je*Pe*.4,H.m.updateMatrix(),H.m.updateMatrixWorld(!0)),Fe.pose.value.set(H.edge,Te,we*.45,we),Fe.up.value.copy(H.up),Fe.arms.value.fromArray(ht),Fe.nod.value=Jt,Fe.foot.value.set(Q.x,Q.y+.03,Q.z),_a(Q.x,Q.z,.6,Fe.flat_.value),Fe.tip.value.set(H.tip.dot(H.X),H.tip.y*.6,H.tip.dot(H.Z));for(let Ot=0;Ot<Me;Ot++){let Lt=H.L[Ot].p,gt=H.L[Math.min(Me-1,Ot+1)].p,en=H.L[Math.max(0,Ot-1)].p,sn=(k*Me+Ot)*6,Xt=.058*Pe*(Ot?1:.7)*ie;t.subVectors(gt,en).normalize(),Ue.copy(H.Y).addScaledVector(t,-H.Y.dot(t)),Ue.lengthSq()<.02&&Ue.copy(H.Z),Ue.normalize().applyAxisAngle(t,.5*Math.sin(se*4+Ot*.5+k)),de.crossVectors(t,Ue);for(let tn of[0,1]){let At=tn?Xt:-Xt;ze[sn+tn*3]=Lt.x+Ue.x*At,ze[sn+tn*3+1]=Lt.y+Ue.y*At,ze[sn+tn*3+2]=Lt.z+Ue.z*At,J[sn+tn*3]=de.x,J[sn+tn*3+1]=de.y,J[sn+tn*3+2]=de.z}}let Dt=p[k].findLastIndex(Ot=>Ot.t1<=se),Gt=Dt<0?9:se-p[k][Dt].t1;c.rep.value[k]=Gt,Gt<2&&c.seg.value[k].set(Wt[k][Dt].x,Wt[k][Dt].z,et.x,et.z);let Vt=p[k][p[k].length-1].b;Ve.value[k]=Math.exp(-((Q.x-Vt[0]-1.1)**2+(Q.z-Vt[1]+.8)**2)/5)*Math.min(1,Q.v/1.8)}),Ke.attributes.position.needsUpdate=Ke.attributes.normal.needsUpdate=!0;let G=1-Math.min(1,(-et.z-34)/66);U.see.value.set(-.005+et.x*.0012,.006-.013*G,(.55+.45*bt)*kt,G*G*(.35+.65*bt)*kt),oe.off.value=Math.min(se,Cn)*vt,oe.show.value=Xe*(1-M(se,Cn+As+.2,kc-.5)),wt.material.opacity=oe.show.value},lite:X=>{c.plain.value=X?1:0},smooth:!0,pose:12.5/sm,fit:.75,bg:16229774,cam:[[0,2.35,4.4],[0,2.22,0],42],phone:[[0,2.35,3.6],[0,2.3,0],80],pre:[[.1,2.15,3.4],[.1,2.26,0],38]}}var Ju=["peaks","me-engineer","me-engineer-z","me-researcher","me-researcher-z",...jp],lm=i=>[["engineer",()=>R_(i)],["researcher",()=>B_(i)],["powerlifter",()=>im(i,{projector:T_,shadow:$i,quad:P_,frag:Sn,rnd:om,LIVE:Vc,breath:Gc})]];var Ki=-343/256,Gs=3.125,_s=384,Wc=i=>Ki+i/_s,$u=i=>1-i/_s,xs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),cm=(i,e,t)=>{let n=xs((t-i)/(e-i));return n*n*(3-2*n)},L_=.09,hm=-.54,F_=[Wc(480),$u(505),-.27],N_=-.73,U_=i=>i.toFixed(4),Hc=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),Hn=(i=>(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647)))(77),um=`uniform vec3 eye;uniform vec3 turn;uniform vec2 air;
vec3 ray(vec3 p){ return vec3(eye.xy+(p.xy-eye.xy)*(eye.z-p.z)/eye.z,p.z); }
vec3 posed(vec3 p,float w){ p=ray(p); vec3 o=vec3(${F_.map(U_).join()}), q=p-o; vec3 a=turn*w; float c=cos(a.x),s=sin(a.x); q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x); c=cos(a.y);s=sin(a.y); q=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z); c=cos(a.z);s=sin(a.z); q=vec3(c*q.x-s*q.y,s*q.x+c*q.y,q.z); return o+q+vec3(0.,air.x*w+air.y*(1.-w)*smoothstep(-1.,-.62,p.y),0.); }`,O_=[[0,24,38,51,64,88,112,127,136,144,160,178,204,217,224,237,246,261,270,295,308,321,341,351,360,383,395,409,428,440,448,458,475,490,498,524,545,572,602,640,690,768],[0,14,32,54,70,86,102,120,138,164,192,204,220,232,250,258,281,310,324,332,340,352,359,374,395,404,419,433,444,468,478,498,518,538,550,561,568,575,582,589,608,629,659,681,688,705,712,729,768]],z_=[[262,51,382,64,.34],[186,295,284,308,.52],[205,224,300,237,.2],[230,140,328,145,.62],[94,112,300,116,.1],[120,458,186,475,.44],[202,395,262,409,.24],[196,440,262,458,.7],[828,83,908,88,.46],[868,250,932,258,.26],[968,332,1053,337,.6],[720,540,790,558,.16],[806,358,890,362,.34],[800,433,858,439,.55],[896,204,968,220,.3],[784,192,830,204,.12]];function fm({tex:i,mask:e,relief:t,shapes:n,paper:s}){let r=new si,a=new Mt(s);r.background=a;let o={eye:{value:new O(0,0,4)},turn:{value:new O},air:{value:new Ge},life:{value:0},time:{value:0},sun:{value:new O(.6,.4,.7)},sunAt:{value:new O(Wc(905),$u(300),.19)},smear:{value:new O},wind:{value:new Ge},t:{value:i},m:{value:e},paper:{value:a}},l=new yn(1200,768,{generateMipmaps:!0,minFilter:Qn,depthBuffer:!1});l.texture.colorSpace=on,l.texture.anisotropy=4;function c(de){let Y=new us(-1,1,1,-1,0,1),$=new si,re=new It(new Yt(2,2),new xt({depthTest:!1,uniforms:{t:o.t,m:o.m,paper:o.paper},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Hc(`varying vec2 v;uniform sampler2D t,m;uniform vec3 paper;float him(float x){return textureLod(m,vec2(x,v.y),0.).r;}
      void main(){ float d=2./1200., r=2., l=2.; if(him(v.x)>.02){ for(float i=1.;i<330.;i++){ if(l>1.&&v.x-i*d>0.&&him(v.x-i*d)<.02) l=i*d+3.*d; if(r>1.&&v.x+i*d<1.&&him(v.x+i*d)<.02) r=i*d+3.*d; if(l<1.||r<1.) break; } }
        float x=l>1.&&r>1.?v.x:l<r?v.x-2.*l:v.x+2.*r; vec3 c=l>1.&&r>1.&&him(v.x)>.02?paper:textureLod(t,vec2(x,v.y),0.).rgb; gl_FragColor=vec4(c,1.); }`)}));$.add(re),de.setRenderTarget(l),de.render($,Y),de.setRenderTarget(null),re.geometry.dispose(),re.material.dispose()}let h=[{x0:0,x1:1200,y0:0,y1:768,z:-.78,still:1}];O_.forEach((de,Y)=>{for(let $=0;$<de.length-1;$++)h.push({x0:Y?560:0,x1:Y?1200:640,y0:de[$],y1:de[$+1],z:-Hn(.14,.7),side:Y*2-1})}),h.sort((de,Y)=>de.z-Y.z),z_.forEach(([de,Y,$,re,Ee])=>h.push({x0:de,x1:$,y0:Y,y1:re,z:Ee,loose:1,side:de>560?1:-1}));for(let de of h)Object.assign(de,{x:0,v:0,l:0,lift:0,w:Hn(6.5,12),d:Hn(.26,.42),f:[Hn(.17,.5),Hn(.6,1.1),Hn(0,9),Hn(0,9)],g:Hn(.6,1.4)});let d=h.length,u=new Float32Array(d*12),f=new Float32Array(d*8),g=new Float32Array(d*16),A=new Float32Array(d*8),p=[];h.forEach((de,Y)=>{for(let $=0;$<4;$++){let re=$&1,Ee=$>>1,_e=de.still||de.loose?0:.8,nt=Ee?de.y1+_e:de.y0-_e;f.set([(re?de.x1:de.x0)/1200,1-nt/768],Y*8+$*2),g.set([Ee,de.y1-de.y0,de.loose?1:0,re],Y*16+$*4)}p.push(Y*4,Y*4+2,Y*4+1,Y*4+1,Y*4+2,Y*4+3)});let m=new $t().setAttribute("position",new nn(u,3).setUsage(Fs)).setAttribute("uv",new nn(f,2)).setAttribute("box",new nn(g,4)).setAttribute("lit",new nn(A,2).setUsage(Fs));m.setIndex(p);let w=new It(m,new xt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...o,t:{value:l.texture}},vertexShader:"attribute vec4 box;attribute vec2 lit;varying vec4 b;varying vec2 v,l;varying vec3 w;void main(){v=uv;b=box;l=lit;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Hc(`varying vec4 b;varying vec2 v,l;varying vec3 w;uniform sampler2D t;uniform vec3 paper,sunAt,sun;uniform float life,time;
    void main(){ float k=l.y*.0014; vec3 c=texture2D(t,v).rgb; if(abs(l.y)>.02) c=vec3(texture2D(t,v+vec2(k,0.)).r,c.g,texture2D(t,v-vec2(k,0.)).b); float ink=smoothstep(.08,.40,distance(c,paper)); // how much of a strip there is here
      // the sun stands behind the bars and shows through what is light
      float r=length(vec2(w.x,w.y)-sunAt.xy)/sunAt.z, white=smoothstep(.38,.80,min(c.b,c.g)); c=mix(c,mix(vec3(1.,.80,.46),vec3(1.,.60,.30),smoothstep(-.8,.9,(sunAt.y-w.y)/sunAt.z)),(1.-smoothstep(.975,1.,r))*white*life*.9); c=mix(c,c*vec3(1.,.90,.74),exp(-r*.75)*white*life*.9); c+=vec3(.22,.08,.01)*exp(-r*1.3)*ink*life*.40;
      // a slice has an edge that takes the light and one that is in shade; they show as it moves
      float px=b.x*b.y, e=smoothstep(1.7,.2,px), s=smoothstep(2.6,.2,b.y-px), a=clamp(abs(l.x)*1.6,0.,1.)*life; c+=vec3(1.,.72,.50)*e*a*.34*ink; c*=1.-s*a*.42*ink;
      vec2 q=min(v,1.-v)*vec2(1200.,768.); c=mix(c,paper,(1.-ink)*life*(1.-smoothstep(0.,90.,min(q.x,q.y+40.*step(.5,1.-v.y))))); // the picture's own edge melts into the page
      float sheen=exp(-pow((w.x-sun.x*1.5-w.y*.35)/.34,2.)); c+=c*vec3(1.,.72,.62)*sheen*ink*life*(.10+.42*a);
      float o=b.z>.5?smoothstep(.0,.04,a)*smoothstep(.06,.3,ink):1.; gl_FragColor=vec4(c,o); }`)}));w.frustumCulled=!1,w.renderOrder=0,r.add(w);let E=document.createElement("canvas"),y=[t.width/3,t.height];E.width=t.width,E.height=t.height;let T=E.getContext("2d",{willReadFrequently:!0});T.drawImage(t,0,0);let b=T.getImageData(0,0,E.width,E.height).data,v=(de,Y,$)=>{Y=xs(Y,0,y[0]-1),$=xs($,0,y[1]-1);let re=Math.min(y[0]-2,Y|0),Ee=Math.min(y[1]-2,$|0),_e=Y-re,nt=$-Ee,Ye=(dt,Oe)=>b[((Ee+Oe)*E.width+de*y[0]+re+dt)*4];return((Ye(0,0)*(1-_e)+Ye(1,0)*_e)*(1-nt)+(Ye(0,1)*(1-_e)+Ye(1,1)*_e)*nt)/255},M=[()=>.004,de=>-.085+N_*(de-Wc(716))],z=n.map(de=>{let Y=de.map(re=>re.x),$=de.map(re=>re.y);return[Math.min(...Y),Math.max(...Y),Math.min(...$),Math.max(...$)]}),B=150,L=96,W=new Yt(Gs,2,B,L),D=W.attributes.position,C=new Float32Array(D.count*4),q=new Float32Array(D.count*3),K=new O;W.translate(Ki+Gs/2,0,0);let Z=(de,Y)=>{let $=0;for(let[re,Ee]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])$+=v(0,de+re,Y+Ee);return hm+(L_-hm)*$/5};for(let de=0;de<D.count;de++){let Y=D.getX(de),$=D.getY(de),re=(Y-Ki)/Gs*y[0]-.5,Ee=(1-$)/2*y[1]-.5,_e=y[0]/Gs,nt=Z(re,Ee);K.set(-(Z(re+2,Ee)-Z(re-2,Ee))/4*_e,(Z(re,Ee+2)-Z(re,Ee-2))/4*_e,1).normalize(),q.set([K.x,K.y,K.z],de*3),z.forEach((Oe,ct)=>{let F=cm(.07,.02,Math.max(Oe[0]-Y,Y-Oe[1],Oe[2]-$,$-Oe[3]));nt=Math.min(nt,nt+(M[ct](Y)-.014-nt)*F)}),D.setZ(de,nt);let Ye=(1-$)*_s,dt=(Y-Ki)*_s;C.set([1-cm(395,585,Ye+(dt-480)*.1),v(1,re,Ee),v(2,re,Ee),0],de*4)}W.setAttribute("normal",new nn(q,3)),W.setAttribute("ex",new nn(C,4));let le=new It(W,new xt({transparent:!0,uniforms:o,vertexShader:um+"attribute vec4 ex;varying vec2 v;varying vec3 N,w;varying vec4 e;void main(){v=uv;e=ex;N=normal;vec3 p=posed(position,ex.x);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Hc(`varying vec2 v;varying vec3 N,w;varying vec4 e;uniform sampler2D t,m;uniform vec3 sun,smear;uniform float life,time;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){ vec2 d=(v-smear.xy)*smear.z; float j=h(gl_FragCoord.xy)-.5; vec4 q=vec4(0.); if(smear.z>.001){ for(float i=-3.;i<4.;i++){ vec2 p=v-d*(i+j)/6.; float a=texture2D(m,p).r; q+=vec4(texture2D(t,p).rgb*a,a); } q/=7.; q.rgb/=max(.001,q.a); } else q=vec4(texture2D(t,v).rgb,texture2D(m,v).r); // what rushes past the camera is smeared
      if(q.a<.004) discard; vec3 c=q.rgb, soft=textureLod(t,v,3.2).rgb; float fine=dot(c-soft,vec3(.4,.45,.15)), y=dot(c,vec3(.3,.55,.15));
      vec3 n=normalize(N), L=normalize(sun), L0=normalize(vec3(.62,.42,.66)); float g=dot(n,L)-dot(n,L0); c*=1.+life*clamp(g*1.15,-.24,.34)*vec3(1.,.90,.80);
      // a slow light runs through the hair and the beard: only strands that already shine take it
      float a=n.x*.80+n.y*.55+n.z*.25, b=dot(L,vec3(.80,.55,.25)), band=exp(-pow((a-b*1.15+.42)/.20,2.)); c+=life*(e.y*band*(max(fine,0.)*1.35+y*.20)*vec3(1.,.74,.44)+e.z*exp(-pow((a-b*1.15+.30)/.26,2.))*max(fine,0.)*1.3*vec3(1.,.70,.42));
      float skin=(1.-e.y)*(1.-e.z)*smoothstep(.02,.10,c.r-c.b)*e.x; vec3 V=normalize(cameraPosition-w); c+=life*skin*vec3(1.,.66,.48)*pow(max(0.,dot(reflect(-L,n),V)),9.)*.13;
      gl_FragColor=vec4(c,q.a); }`)}));le.frustumCulled=!1,le.renderOrder=1,r.add(le);let te=130,ae=new Float32Array(te*3),me=new Float32Array(te*4);for(let de=0;de<te;de++){let Y=de%3?Hn(-.55,.35):Hn(.35,1.9),$=(4-Y)/4;ae.set([(.06+Hn(-1.7,1.7))*$,Hn(-1.05,.95)*$,Y],de*3),me.set([Hn(),Hn(),Hn(),Hn()],de*4)}let Me=new ri(new $t().setAttribute("position",new nn(ae,3)).setAttribute("s",new nn(me,4)),new xt({transparent:!0,depthWrite:!1,uniforms:{...o,scale:{value:900}},vertexShader:`attribute vec4 s;uniform float time,scale;uniform vec2 wind;varying float o;varying vec3 c;varying float k;void main(){ float life=fract(time*(.018+.02*s.x)+s.y); vec3 p=position; p+=vec3(.16*sin(time*(.11+.13*s.z)+s.w*40.)+.07*sin(time*(.31+.2*s.x)+s.y*30.),-.10+.34*life+.05*sin(time*(.23+.2*s.w)+s.z*20.),.05*sin(time*.2+s.x*30.)); p.xy+=wind*(.35+p.z*.5);
      vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float blur=abs(p.z)*.006; gl_PointSize=scale*(.0045+.006*s.w*s.w+blur)/max(.05,-q.z)*2.; k=.0045/(.0045+blur*1.6); float tw=.55+.45*sin(time*(.5+s.x)+s.z*50.); o=sin(3.1416*life)*tw*smoothstep(.1,.6,-q.z); c=s.x>.62?vec3(1.,.42,.10):s.x>.5?vec3(.90,.10,.32):vec3(1.,.93,.82); }`,fragmentShader:Hc("uniform float life;varying float o,k;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c,life*o*k*.85*(1.-smoothstep(1.-k*.2-.55,1.,d)));}")}));Me.frustumCulled=!1,Me.renderOrder=4,r.add(Me);let ze=[0,.35,.6,.78,.88,.94,.975,1],J=n.map((de,Y)=>{let $=de.slice(0,-1),re=$.length,Ee=Math.sign($.reduce((ct,F,Ct)=>{let tt=$[(Ct+1)%re];return ct+F.x*tt.y-tt.x*F.y},0)),_e=$.reduce((ct,F)=>[ct[0]+F.x/re,ct[1]+F.y/re],[0,0]),nt=new $t,Ye=[],dt=[],Oe=[];return ze.forEach((ct,F)=>$.forEach((Ct,tt)=>{let mt=_e[0]+(Ct.x-_e[0])*ct,Ie=_e[1]+(Ct.y-_e[1])*ct,Tt=$[(tt+re-1)%re],ot=$[(tt+1)%re],st=(ot.y-Tt.y)*Ee,P=(Tt.x-ot.x)*Ee,S=Math.hypot(st,P)||1;if(Ye.push(mt,Ie,M[Y](mt)),dt.push(st/S,P/S,ct),F){let j=F*re+tt,Ae=F*re+(tt+1)%re;Oe.push(j-re,j,Ae,j-re,Ae,Ae-re)}})),nt.setAttribute("position",new Et(Ye,3)).setAttribute("e",new Et(dt,3)),nt.setIndex(Oe),{geo:nt,box:z[Y],mid:_e}}),Ne=um+"attribute vec3 e;varying vec2 p;varying vec3 r,w;void main(){p=position.xy;r=e;vec3 q=posed(position,1.);w=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",De={x:0,y:0,vx:0,vy:0,near:0},Ke=[],Be={yaw:0,pitch:0,roll:0,vy:0,vp:0,vr:0},qe=0,Ue=0,at=(de,Y=[675,322])=>Ke.push({t:0,s:de,at:Y,hit:new Uint8Array(d)});function _t(de,{calm:Y,flight:$,life:re}){for(let Oe of Ke)Oe.t+=de;for(;Ke.length&&Ke[0].t>1.4;)Ke.shift();let Ee=De.near*Y;h.forEach((Oe,ct)=>{if(Oe.still)return;let F=(Oe.y0+Oe.y1)/2,Ct=(F-De.y)/(Oe.loose?120:80),tt=Math.exp(-Ct*Ct)*Ee,mt=Oe.loose?1.6:1,Tt=(mt*re*(.01*Math.sin(qe*Oe.f[0]+Oe.f[2])+.006*Math.sin(qe*Oe.f[1]+Oe.f[3]))+Oe.side*tt*.034*Oe.g*mt+Oe.side*$*(.16+.42*Oe.g)*mt-Oe.x)*Oe.w*Oe.w-2*Oe.d*Oe.w*Oe.v+De.vx*tt*Oe.g*13*mt;for(let st of Ke){let P=Math.hypot(F-st.at[1],((Oe.x0+Oe.x1)/2-st.at[0])*.35)/620;!st.hit[ct]&&st.t>P*.42&&(st.hit[ct]=1,Oe.v+=Oe.side*st.s*Oe.g*(1.15-P)*mt)}Oe.v+=Tt*de,Oe.x+=Oe.v*de;let ot=xs(Math.abs(Oe.v)*1.3+Math.abs(Oe.x)*1.6+tt*.35);Oe.l+=(ot-Oe.l)*Math.min(1,de*(ot>Oe.l?14:3.2)),Oe.lift+=(tt*.1*Oe.g-Oe.lift)*Math.min(1,de*5)});let _e=De.near*Y*xs((De.x-600)/900,-1,1)*.05,nt=De.near*Y*xs((De.y-330)/700,-1,1)*.034,Ye=re*Y,dt=(Oe,ct,F,Ct,tt)=>{Be[ct]+=((F-Be[Oe])*Ct*Ct-2*tt*Ct*Be[ct])*de,Be[Oe]+=Be[ct]*de};dt("yaw","vy",_e+Ye*.007*Math.sin(qe*.31),4.2,.62),dt("pitch","vp",nt+Ye*.006*Math.sin(qe*.23+1),4.2,.62),dt("roll","vr",-_e*.25+Ye*.003*Math.sin(qe*.19+2),3.4,.6),De.vx*=Math.exp(-de*9),De.vy*=Math.exp(-de*9),o.wind.value.x+=(De.vx*.05*Ee-o.wind.value.x*1.2)*de,o.wind.value.y+=(-De.vy*.05*Ee-o.wind.value.y*1.2)*de}return{S:r,u:o,glass:J,GLASS:Ne,M:De,wave:at,bake:c,head:Be,plate:l,dust:de=>{Me.material.uniforms.scale.value=de},nudge(de){Be.vp+=de},tick(de,Y){let $=Y.life;qe+=de;for(let ct=Math.max(1,Math.ceil(de/.0085)),F=0;F<ct;F++)_t(de/ct,Y);let re=o.eye.value;h.forEach((ct,F)=>{let Ct=ct.z+ct.lift,tt=(re.z-Ct)/re.z;for(let mt=0;mt<4;mt++){let Ie=Ki+f[F*8+mt*2]*Gs+ct.x,Tt=f[F*8+mt*2+1]*2-1;u[F*12+mt*3]=re.x+(Ie-re.x)*tt,u[F*12+mt*3+1]=re.y+(Tt-re.y)*tt,u[F*12+mt*3+2]=Ct,A[F*8+mt*2]=ct.l,A[F*8+mt*2+1]=xs(ct.v*1.6,-1,1)}}),m.attributes.position.needsUpdate=m.attributes.lit.needsUpdate=!0,o.turn.value.set(Be.yaw,Be.pitch,Be.roll);let Ee=.5-.5*Math.cos(qe*2*Math.PI/4.6);o.air.value.set($*.0035*Ee,$*.0075*Ee),o.life.value=$,o.time.value=qe;let _e=qe*2*Math.PI/88,nt=De.near*Y.calm*xs((De.x-600)/900,-1,1),Ye=De.near*Y.calm*xs((De.y-330)/700,-1,1);o.sunAt.value.set(Wc(905)+.05*Math.sin(_e*.7)*$,$u(312)+.07*Math.sin(_e)*$,.19);let dt=o.sun.value,Oe=Math.min(1,de*2.2);dt.x+=(.62+$*(.3*Math.sin(_e*2.3)+.75*nt)-dt.x)*Oe,dt.y+=(.42+$*(.22*Math.sin(_e*1.7+.6)-.45*Ye)-dt.y)*Oe,dt.z=.66},rest(){qe=0,h.forEach(de=>{de.x=de.v=de.l=de.lift=0});for(let de in Be)Be[de]=0;Ke.length=0},busy:()=>Ke.length>0}}var ya=["engineer","researcher","powerlifter"],yr=(i,e,t)=>i+(e-i)*t,An=(i,e,t)=>new O(i,e,t),Ui=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vn=(i,e,t)=>{let n=Ui((t-i)/(e-i));return n*n*(3-2*n)},Xc=0,dm=0,gm=i=>(i-Xc>.25&&(dm+=i-Xc-.016),Xc=Math.max(Xc,i),i-dm),ji=()=>gm(performance.now()/1e3),k_=(i,e,t,n,s,r)=>{let a=r*r*r,o=a*r,l=o*r;return i+e*s*(r-6*a+8*o-3*l)+(t-i)*(10*a-15*o+6*l)+n*s*(-4*a+7*o-3*l)},G_=(i,e,t,n,s)=>{let r=1-s;return i.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(n,s*s*s)},Qc=(i,e)=>new dn().setFromRotationMatrix(new zt().lookAt(i,e,An(0,1,0))),V_=An(1,1,1),Ku=2,Vs=.6,pm=(i,e)=>[(590+i/5-571)/256,(256-(140+e/5))/256],H_=[[[340,270],[420,253],[500,261],[566,288],[586,314],[560,365],[510,430],[455,472],[390,488],[325,478],[303,440],[306,360],[320,295]],[[650,326],[662,290],[700,256],[760,238],[810,240],[818,262],[795,330],[760,395],[715,442],[674,458],[656,420],[645,370]]],W_=1.75,X_=7e6,ju=[1,.82,.66,.52],Q_=2,mm={wide:.48,tall:.6},ef=900/620,tf=[[0,"#FFC46B"],[24,"#FFF3E6"],[7,"#FF7A33"],[13,"#F0357F"],[26,"#C42848"],[4,"#FF5C4D"],[20,"#FFC46B"],[10,"#FFF3E6"],[29,"#F0357F"],[16,"#FF7A33"]],Yc=100/tf.length,q_="linear-gradient("+tf.map(([,i],e)=>`${i} ${e*Yc}% ${(e+1)*Yc}%`).join()+")",qc=(i,e)=>({opacity:1,clipPath:`polygon(${tf.flatMap(([t],n)=>[`${i+t}% ${n*Yc}%`,`${i+t}% ${(n+1)*Yc+.1}%`]).join()},${e}% 100%,${e}% 0%)`});async function SS(i){let e=new wc({canvas:i.canvas,antialias:!0,powerPreference:"high-performance"}),t={};try{return await Y_(e,t,i)}catch(n){throw t.kill?.(),e.getContext().isContextLost()||e.forceContextLoss(),n}}async function Y_(i,e,{canvas:t,veil:n,hub:s,nodes:r,base:a,still:o,fine:l,onLost:c,first:h}){let d=new AbortController,u=(_,I,V)=>_.addEventListener(I,V,{signal:d.signal}),f=!1,g=!1,A=0,p=()=>{},m=()=>n.getAnimations().forEach(_=>_.cancel()),w=e.kill=()=>{f||(f=!0,A++,d.abort(),m(),p(),i.dispose())};u(t,"webglcontextlost",()=>{w(),g&&c()});let E=async _=>{let I=await new ro().loadAsync(a+_+".webp"+(_==="portrait"?"":"?v=4898a8a4"));return/-[mz]$/.test(_)||(I.colorSpace=on),I.anisotropy=8,I},[y,T,b,...v]=await Promise.all(["portrait","portrait-m","portrait-z",...Ju].map(E)),M=async()=>{if(await new Promise(_=>setTimeout(_,0)),f)throw new Error("WebGL context lost while loading")};await M();let z=Object.fromEntries(Ju.map((_,I)=>[_,v[I]])),B=1,L=1,W=1,D=()=>B<=860,C=new Un(35,1,.01,500),q=new Un(35,1,.01,500),K=new Ge,Z=new si;Z.background=new Mt(_r.paper),Z.fog=new ka(_r.paper,8,30);let le=(_,I,V=4)=>{let ne=new yn(_,I,{samples:V});return ne.texture.colorSpace=on,ne},te=le(900,620),ae=le(4,4,2),me=Object.fromEntries(ya.map(_=>{let I=le(4,4),V=I.texture;return V.generateMipmaps=!0,V.minFilter=Qn,[_,I]})),Me={};for(let[_,I]of lm(z))Me[_]=I(),Z.add(Me[_].g),await M();for(let _ of[y,T,...v])i.initTexture(_),await M();let ze=H_.map(_=>new er([..._,_[0]].map(I=>new Ge(...pm(...I)))).getPoints(60)),J=fm({tex:y,mask:T,relief:b.image,shapes:ze,paper:_r.paper}),Ne=J.S;J.bake(i);let De=J.glass.map(({geo:_,box:[I,V,ne,ie]},we)=>{let be=V-I,We=ie-ne,rt=new xt({transparent:!0,side:an,uniforms:{...J.u,A:{value:null},B:{value:null},mixv:{value:0},on:{value:0},gain:{value:0},side:{value:we?.42:0},shift:{value:new Ge},flown:{value:0},map:{value:ae.texture},pre:{value:te.texture},go:{value:0},bb:{value:new St(I-be*.02,ne-We*.02,be*1.04,We*1.04)},res:{value:new Ge(1,1)},thru:{value:0},a:{value:new St},b:{value:new St},f:{value:new St(1,1,1,1)}},vertexShader:J.GLASS,fragmentShader:`varying vec2 p;varying vec3 r,w;uniform sampler2D A,B,map,pre,t;uniform vec4 bb,a,b,f;uniform vec2 res,shift;uniform vec3 sun;uniform float mixv,on,gain,side,flown,go,thru,life;
      float h(float n){return fract(sin(n*91.7+13.1)*4375.5);}
      vec3 seen(vec2 q){ vec2 d=q-b.xy, uv=clamp((q-bb.xy)/bb.zw+shift,.004,.996); float row=h(floor(p.y*52.)), e=smoothstep(0.,.35,mixv*1.35-row), g=smoothstep(0.,.35,go*1.35-row); vec3 c=vec3(0.);
        if(g<1.){ if(e<1.) c+=texture2D(A,uv).rgb*(1.-e); if(e>0.) c+=texture2D(B,uv).rgb*e; }
        if(g>0.){ float s=smoothstep(0.,.14,thru*1.14-row); vec3 z=vec3(0.); if(s<1.) z+=texture2D(pre,(a.xy+d*f.xy-bb.xy)/bb.zw+shift*(1.-thru)).rgb*(1.-s); if(s>0.) z+=texture2D(map,(gl_FragCoord.xy+(a.zw+d*f.zw-p)*b.zw)/res).rgb*s; c=mix(c,z,g); } return c; }
      void main(){ vec2 n=r.xy; float q=r.z; vec3 glass=texture2D(t,vec2((p.x-(${Ki.toFixed(5)}))/${Gs.toFixed(3)},p.y/2.+.5)).rgb, V=normalize(cameraPosition-w);
        vec2 lean=V.xy/max(.25,V.z); float wall=smoothstep(.985,1.015,q-dot(n,lean)*.17); vec2 bend=-n*bb.zw*(.055*pow(q,8.)+wall*.20);
        float split=.14*(1.-wall*.85); vec3 room=vec3(seen(p+bend*(1.-split)).r,seen(p+bend).g,seen(p+bend*(1.+split)).b);
        vec3 dim=glass*.75+room*vec3(.66,.42,.50), awake=room*1.06+glass*.10, c=mix(glass,mix(dim,awake,on),gain);
        c*=1.-gain*.60*smoothstep(.74,1.,q)*clamp(n.y*.75+.42,0.,1.)*(1.-.5*flown); // the frame's shadow on the glass
        // what the glass mirrors: the low sun as a streak, a soft sky; the surface is a little domed
        vec3 N=normalize(vec3(n*q*q*.30+vec2(side*.55,.02),1.)), L=normalize(sun), O=reflect(-V,N); float s=max(0.,dot(O,normalize(L+vec3(-.25,.05,.55)))), fr=pow(1.-max(0.,dot(N,V)),3.);
        c+=life*(vec3(1.,.86,.70)*(pow(s,420.)*1.3+pow(s,60.)*.16)+vec3(1.,.45,.62)*(fr*.35+smoothstep(.10,.55,O.y)*.05)*(1.-.4*on));
        c=mix(c,c*vec3(1.,.74,.76)+vec3(.20,.07,.08),wall*.7*gain); // the side wall
        float line=smoothstep(.945,.972,q)*(1.-smoothstep(.985,1.,q)); c+=gain*line*vec3(1.,.72,.62)*(.10+.75*pow(max(0.,dot(n,normalize(L.xy))),3.))*(.45+.55*on);
        gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),ht=new It(_,rt);return ht.frustumCulled=!1,ht.renderOrder=2,Ne.add(ht),rt}),Ke=new si,Be=new It(new Yt(2,2),new xt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},rim:{value:0},asp:{value:1}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float k,rim,asp;void main(){ vec2 p=vec2(v.x*asp,v.y); float d=length(v*vec2(.86,1.)), s=(v.x*.8+v.y*.6-(1.-rim)*2.6+1.1)/.42, streak=exp(-s*s), a=k*(.35+.65*streak)+rim*smoothstep(.80,1.35,d)*.8; gl_FragColor=vec4(mix(vec3(1.,.62,.50),vec3(1.,.95,.86),streak),clamp(a,0.,1.));
#include <colorspace_fragment>
}`}));Be.frustumCulled=!1,Ke.add(Be);let qe=An(...pm(440,372),0),Ue=null,at="engineer",_t=null,de=null,Y=0,$=0,re=0,Ee=0,_e=0,nt=0,Ye=0,dt=1,Oe=ji(),ct=0,F=null,Ct=-9,tt=4,mt=ji(),Ie=!1,Tt=0,ot=null,st=null,P=1,S=0,j=0,Ae=0,pe=null,Ve=0,ke=[{cur:"engineer",next:null,k:0,on:0,till:7},{cur:"researcher",next:null,k:0,on:0,till:3.6}],ue={engineer:0,researcher:11,powerlifter:0},he=!1,Ce=0,U={in:0,inV:0,back:0,backV:0},ce={x:0,y:0,sx:0,sy:0},fe=_=>{let I=D()?Me[_].phone:Me[_].cam,V=An(...I[0]),ne=An(...I[1]),ie=B*.47/L,we=Me[_].fit,be=!D()&&we>ie?Math.min(Me[_].wide||90,360/Math.PI*Math.atan(Math.tan(I[2]*Math.PI/360)*we/ie)):I[2];return{pos:V,q:Qc(V,ne),fov:be}},Re=()=>{tt=4,mt=ji()},ye=_=>{for(let I of ya)Me[I].g.visible=I===_};function He(){ye(Ue||at),Re()}p=()=>{let _=F;F=null,_?.()};let ut=()=>_t||de,vt=()=>{let _=$!==Y?Math.min(1,Math.sqrt(21e5/(K.x*K.y))):0;ae.setSize(Math.max(4,Math.round(K.x*_)),Math.max(4,Math.round(K.y*_)))};function Le(){$=Y,Ct=ji();let _=Ee;Ee=0,o||($?U.inV+=_*Ku*.5/(1-Vs):(U.backV-=_*9,J.wave(.75),J.nudge(-.1))),!$&&Ue&&(ue[Ue]=Math.max(0,ji()-Oe),ke.forEach((I,V)=>{I.cur=Ue,I.next=null,I.k=0,I.till=Ce+(V?1.4:5)}),at=Ue,Ue=null),vt(),He(),p()}function R(_){Ue=_,_&&(at=_),Y=_?1:0,Ee=0,Ae=_?1:0,U.in=U.inV=U.back=U.backV=0,Oe=Ct=ji(),$=Y,$||(Ue=null),vt(),He(),p()}function ee(_,I){return p(),Y=_,re=$,_e=_&&!$?.16:Ee,nt=_?.34:-.42,Ye=ji(),dt=I,o||$===_?(Le(),Promise.resolve()):(_&&J.wave(-.55),vt(),Re(),new Promise(V=>{F=V}))}let N={async open(_){let I=++A;if(m(),!(!Q&&(await Promise.race([Pe,new Promise(V=>setTimeout(V,1200))]),I!==A||f)))return Ue!==_&&(Oe=ji(),Ae=0),Ue=at=_,He(),ee(1,ct++?1.45:2)},close(){return A++,m(),Ue?ee(0,1.25):Promise.resolve()},set(_){A++,m(),R(_)},async swap(_,I){let V=++A;if(m(),o){R(_),I();return}n.style.background=q_;try{await n.animate([qc(-30,-40),qc(100,-40)],{duration:230,easing:"cubic-bezier(.45,0,.7,1)",fill:"forwards"}).finished}catch{return}V!==A||f||(m(),R(_),I(),n.animate([qc(-30,140),qc(100,140)],{duration:300,easing:"cubic-bezier(.3,0,.5,1)"}))},cancel(){A++,m()},still(_){o=_,_&&(ce.x=ce.y=ce.sx=ce.sy=0,J.rest(),Tt=0,S=j=0,U.in=U.inV=U.back=U.backV=0,$!==Y&&R(Y?Ue:null)),Re()},rest(_){Ie&&!_&&Re(),Ie=_},flying:()=>$!==Y,skip(){$!==Y&&(Ye=-99)},state:()=>({area:Ue,shown:at,p:$,target:Y,ratio:W,q:Xe,warm:Q,cover:Qe,world:Ue||(ut()===at?at:null),eyes:ke.map(_=>_.next||_.cur),life:Tt,portal:[ae.width,ae.height]}),freeze(_){$=Y=re=_,Ae=1,Re()}},ge=An(0,0,4),oe=An(0,0,4);function je(_){let I=B/L,V=D()?An(.16,.13,0):An(.06,.28,0);ge.copy(V);let ne=Math.min(B/1.22,L*.3447,L>520?(L*.5-172)/.81:1e9);ge.z=D()?L/2/Math.tan(35*Math.PI/360)/ne:3.98,J.u.eye.value.copy(ge),oe.copy(ge);let ie=1-Math.exp(-_*4);ce.sx+=(ce.x-ce.sx)*ie,ce.sy+=(ce.y-ce.sy)*ie;let we=(Gt,Vt,Ot,Lt,gt)=>{for(let en=0,sn=Math.max(1,Math.ceil(_/.01)),Xt=_/sn;en<sn;en++)Vt+=((Ot-Gt)*Lt*Lt-2*gt*Lt*Vt)*Xt,Gt+=Vt*Xt;return[Gt,Vt]};[S,j]=we(S,j,!Ue&&!o&&(ut()||pe!==null)?1:0,5.2,.72),[U.in,U.inV]=we(U.in,U.inV,0,7.5,.52),[U.back,U.backV]=we(U.back,U.backV,0,6.8,.5);let be=1-vn(0,.3,$);oe.x+=(ce.sx*.2+Tt*.03*Math.sin(Ce*.27))*be,oe.y-=(ce.sy*.1+Tt*.016*Math.sin(Ce*.21+1))*be,oe.lerp(qe,S*.05),oe.z+=U.back;let We=Ui($),rt=Qc(oe,V.clone().lerp(qe,S*.05)),ht=oe,Te=rt,Jt=35,Je=!1,Dt=0;if(Ue&&We>0){let Gt=fe(Ue);if(We<Vs){let Vt=We/Vs;ht=G_(oe,An(yr(oe.x,qe.x,.55)-.55,qe.y-.36,yr(oe.z,0,.52)),qe.clone().add(An(-.03,-.01,.62)),qe.clone().setZ(.012),Vt);let Ot=Qc(ht,qe.clone().setZ(Math.min(-.02,ht.z-.6)).lerp(qe,1-vn(.55,.95,Vt)));Te=rt.clone().slerp(Ot,vn(0,.55,Vt)).slerp(new dn,vn(.62,1,Vt)),Te.multiply(new dn().setFromAxisAngle(An(0,0,1),-.075*Math.sin(Math.PI*vn(.05,1,Vt)))),Jt=yr(35,Gt.fov,vn(.15,1,Vt))}else{let Vt=(We-Vs)/(1-Vs),Ot=.8,Lt=.5,gt=Vt*(Ot+Vt*(3-2*Ot-Lt+Vt*(Ot+Lt-2)));ht=Gt.pos.clone().add(An(0,-.35*U.in,Ku*(1-gt)-U.in).applyQuaternion(Gt.q)),Te=Gt.q.clone().multiply(new dn().setFromAxisAngle(An(1,0,0),-.05*U.in)),Jt=Gt.fov+Math.sin(Math.PI*Vt)*(D()?3:9),Je=!0,Dt=vn(.2,1,Vt)}l&&!o&&Je&&(ht=ht.clone().add(An(ce.sx*.22,-ce.sy*.1,0).multiplyScalar(vn(.9,1,We)).applyQuaternion(Te)))}return C.position.copy(ht),C.quaternion.copy(Te),C.fov=Jt,C.aspect=I,C.near=Je?.15:.004,Dt>0?D()?C.setViewOffset(B,L,0,L*.27*Dt,B,L):C.setViewOffset(B,L,B*.255*Dt,0,B,L):C.clearViewOffset(),C.updateProjectionMatrix(),C.updateMatrixWorld(!0),{e:We,inside:Je}}let wt=_=>{Z.background.set(_.bg),Z.fog.color.set(_.bg),[Z.fog.near,Z.fog.far]=_.fog||[50,90]},et=(_,I)=>{i.setRenderTarget(_),i.render(Z,I),i.setRenderTarget(null)};function Rt(_,I=1){let V=1.7*I,ne=Ui((C.position.x-ge.x)*V,-.7,.7),ie=Ui((C.position.y-ge.y)*V,-.35,.35);q.clearViewOffset(),q.position.set(..._.pre[0]),q.position.x+=ne,q.position.y+=ie,q.quaternion.copy(Qc(q.position,An(..._.pre[1]))),q.fov=_.pre[2],q.aspect=ef,q.near=.15,q.updateProjectionMatrix(),q.updateMatrixWorld(!0)}function yt(_,I){let V=Me[_];ye(_),V.span=1,V.tick(o?6:I,9,o?V.pose:_==="powerlifter"&&!he?0:ue[_]),wt(V),Rt(V),et(me[_],q)}function Wt(_,I){ke.forEach((V,ne)=>{let ie=ke[1-ne];if(V.next)V.k+=_/(I?.38:.95),V.k>=1&&(V.cur=V.next,V.next=null,V.k=0,V.till=Ce+7);else if(!Ue){let be=null;I?be=I:!o&&pe!==ne&&Ce>V.till&&!ie.next?be=ya.find(We=>We!==V.cur&&We!==ie.cur):ne&&!o&&V.cur===ie.cur&&pe===null&&Ce>V.till&&(be=ya.find(We=>We!==ie.cur)),be&&be!==V.cur&&(o?V.cur=be:(V.next=be,V.k=0))}let we=Ue||I||pe===ne?1:0;V.on+=(we-V.on)*(o?1:1-Math.exp(-_*(we?9:4)))})}let Ut=0,X=0,ve=0,xe=0,se=0,Se=0,Xe=0,Qe=0,ft=_=>{Xe=Ui(_,0,ju.length-1),ya.forEach(I=>Me[I].lite(Xe>=Q_)),kt()};function bt(_){if(f||(requestAnimationFrame(bt),document.hidden||!t.clientWidth))return;(t.clientWidth!==B||t.clientHeight!==L)&&kt();let I=$!==Y;if(Ie&&!I||o&&tt<=0)return;let V=_?gm(_/1e3):ji();st??=V;let ne=ut(),ie=!I&&V-mt>2.5&&!J.busy();if(!Ue&&P<=0&&ie&&tt<=0)return;let we=Ue?ie&&V-Oe>4&&!Me[Ue].smooth:ie&&!ne;if(V-Ut<(we?.03:.007))return;let be=V-Ut,We=Math.min(.05,be);if(Ut=V,tt--,Se++,!we&&be<.12&&V-st>2){if(X+=be,++ve===(I?24:60)){let At=X/ve;X=ve=0,At>(I?.026:.022)?(xe=0,Xe<ju.length-1&&ft(Xe+1)):Xe&&!I&&At<.0175&&++xe>=10&&se<2&&(se++,xe=0,ft(Xe-1))}}else X=ve=0;if(I){let At=dt?Ui((V-Ye)/dt):1,Wn=$;$=k_(re,_e,Y,nt,dt,At),be>0&&(Ee=($-Wn)/be),At>=1?(Ee=nt,Le()):Y&&At>.84&&p()}P=Ui(P+(V-mt>60&&!Ue?-We/3:We*2));let rt=We*P;if(Ce+=rt,!o&&!Ue){ot??=V;let At=Tt;Tt=vn(.25,2.2,V-ot),!At&&Tt&&J.wave(.55)}Wt(We,ne),Ae=Ui(Ae+We/.42*(Ue?1:-1)),o&&(Ae=Ue?1:0);let ht=Ue||at,Te=Me[ht],Jt=o?6:Math.max(0,V-Oe);Ue&&(ye(ht),Te.span=D()?1:.47,Te.tick(o?6:V,o?9:Jt-(Te.arrive||0),o?Te.pose:Jt));let{e:Je,inside:Dt}=je(We);Ue&&wt(Te),(Ue||s.style.opacity)&&(s.style.opacity=Ue?1-vn(.02,.17,Je):"",s.style.setProperty("--go",Ue?vn(0,.22,Je).toFixed(3):0));let Gt=(Je-Vs)/.05,Vt=Ue&&!o&&I?Math.exp(-Gt*Gt):0,Ot=Ue&&!o&&Dt?1-vn(0,.16,Je-Vs):0;Be.material.uniforms.k.value=Vt*.62,Be.material.uniforms.rim.value=Dt?Ot:1,Be.material.uniforms.asp.value=B/L;let Lt=()=>{Vt<.004&&Ot<.004||(i.autoClear=!1,i.render(Ke,C),i.autoClear=!0)};if(J.M.near+=((o||!J.M.on?0:V-mt<1.6?1:.35)-J.M.near)*(1-Math.exp(-We*2.6)),Dt||J.tick(rt,{calm:1-vn(0,.25,Je),flight:Ue?vn(.05,.9,Je/Vs):0,life:o?0:Tt}),Dt){if(Qe=I?0:o?1:vn(.45,1.05,V-Ct),Qe){let At=D();if(i.setScissor(0,0,At?B:B*yr(1,mm.wide,Qe),L),At){let Wn=L*yr(1,mm.tall,Qe);i.setScissor(0,L-Wn,B,Wn)}}i.setScissorTest(Qe>0),i.render(Z,C),i.setScissorTest(!1),Lt();return}let gt=[...new Set(ke.flatMap(At=>[At.cur,At.next]))].filter(Boolean),en=null,sn=null;Ae<1&&gt.forEach((At,Wn)=>{o||(ue[At]+=rt),(o||tt>0||I||(Se+Wn)%(Math.max(gt.length,2)*(Xe?2:1))===0)&&yt(At,V)}),Ue&&(ye(ht),wt(Te),Ae<1&&ht!=="powerlifter"&&Te.tick(o?6:V,o?9:Jt-(Te.arrive||0),o?Te.pose:Jt),Rt(Te,1-vn(.05,.3,Je)),Je<.52&&et(te,q),sn=[0,.4].map(At=>An(...Te.pre[1]).add(An(0,At,0))),en=sn.map(At=>At.clone().project(q)));let Xt=Ue?vn(.35,.52,Je):0;if(Xt>0){let At=fe(Ue);new zt().compose(At.pos.clone().add(An(0,0,Ku).applyQuaternion(At.q)),At.q,V_).multiply(new zt().makeTranslation(-qe.x,-qe.y,-qe.z)).multiply(C.matrixWorld).decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),q.updateMatrixWorld(!0),et(ae,q);let Jn=qe.clone().project(C),Mr=qe.clone().add(An(.01,0,0)).project(C).sub(Jn).x*100,es=qe.clone().add(An(0,.01,0)).project(C).sub(Jn).y*100,[wr,Hs]=sn.map(Sr=>{let bi=Sr.clone().project(q);return[qe.x+(bi.x-Jn.x)/Mr,qe.y+(bi.y-Jn.y)/es]});De.forEach(({uniforms:Sr})=>{let bi=Sr.bb.value,[nf,Zc,vm]=[bi.x+(en[0].x+1)/2*bi.z,bi.y+(en[0].y+1)/2*bi.w,bi.y+(en[1].y+1)/2*bi.w],Jc=vm-Zc,$c=Hs[1]-wr[1],Po=Jc**(1-Xt)*$c**Xt,sf=bi.z/bi.w/ef;Sr.a.value.set(nf,Zc,...wr),Sr.b.value.set(yr(nf,wr[0],Xt),yr(Zc,wr[1],Xt),Mr*K.x/2,es*K.y/2),Sr.f.value.set(Jc/Po*sf**Xt,Jc/Po,$c/Po*sf**(Xt-1),$c/Po)})}else De.forEach(({uniforms:At})=>{At.a.value.set(0,0,0,0),At.b.value.set(0,0,0,0),At.f.value.set(1,1,1,1)});De.forEach(({uniforms:At},Wn)=>{let Jn=ke[Wn];At.A.value=me[Jn.cur].texture,At.B.value=me[Jn.next||Jn.cur].texture,At.mixv.value=Jn.k,At.on.value=Jn.on,At.gain.value=o?1:vn(.15,.8,Ue?1:Tt),At.go.value=Ae,At.thru.value=Xt,At.flown.value=vn(.1,.5,Je),At.shift.value.x=(Wn?-.03:.03)*(1-vn(.05,.3,Je))});let tn=vn(.24,.56,Je);J.u.smear.value.set((qe.x-Ki)/Gs,qe.y/2+.5,I?Math.min(.16,Math.abs(Ee)*tn*.13):0),J.dust(K.y/2/Math.tan(C.fov*Math.PI/360)),i.render(Ne,C),Lt()}function kt(){B=t.clientWidth||innerWidth,L=t.clientHeight||innerHeight;let _=Math.min(devicePixelRatio,W_,Math.sqrt(X_/(B*L)));W=Math.max(Math.min(_,.75),_*ju[Xe]),i.setPixelRatio(W),i.setSize(B,L,!1),i.getDrawingBufferSize(K),vt();let I=(D()?Math.min(B/1.22,L*.3447):L*.3984)*W,V=Math.round(Ui(I*.24*2.2,160,600));for(let ne of ya)me[ne].setSize(V,Math.round(V/ef));De.forEach(ne=>ne.uniforms.res.value.copy(K)),Re()}kt();let jt=_=>{let I=Math.tan(35*Math.PI/360)*ge.z,V=t.getBoundingClientRect();return new Ge(ge.x+((_.clientX-V.left)/B*2-1)*I*B/L,ge.y-((_.clientY-V.top)/L*2-1)*I)},lt=_=>{let I=ze.findIndex(V=>{let ne=!1;for(let ie=0,we=V.length-1;ie<V.length;we=ie++)V[ie].y>_.y!=V[we].y>_.y&&_.x<(V[we].x-V[ie].x)*(_.y-V[ie].y)/(V[we].y-V[ie].y)+V[ie].x&&(ne=!ne);return ne});return I<0?null:I},pt=_=>ke[_].next||ke[_].cur,Ht=_=>{if(_===pe)return;pe=_,s.style.cursor=_===null?"":"pointer";let I=_===null?null:pt(_);r.forEach(V=>{let ne=V.dataset.area===I;ne!==V.classList.contains("wake")&&(V.classList.toggle("wake",ne),V.dispatchEvent(new CustomEvent("lens",{detail:ne})))}),Re()};if(u(s,"click",_=>{if(Ue||$!==Y||_.target.closest("a"))return;let I=jt(_),V=lt(I);if(V!==null){let ne=pt(V);Ht(null),location.hash=ne}else o||(J.wave(.8,[(I.x-Ki)*_s,(1-I.y)*_s]),Re())}),r.forEach(_=>{let I=_.dataset.area,V=()=>{_.matches(":focus-visible")&&(de=I),Re()};u(_,"pointerenter",()=>{_t=I,Re()}),u(_,"pointerleave",()=>{_t===I&&(_t=null),Re()}),u(_,"focus",V),u(_,"blur",()=>{de===I&&(de=null),Re()}),l&&_.matches(":hover")&&(_t=I),_===document.activeElement&&V()}),l){let _=null;u(window,"pointermove",I=>{if(Ue||$!==Y)_=null,Ht(null);else{let V=jt(I),ne=J.M;Ht(I.target.closest?.("a")?null:lt(V)),_&&!o&&(ne.vx=Ui(ne.vx+(V.x-_.x)*5,-1.4,1.4),ne.vy=Ui(ne.vy+(V.y-_.y)*-5,-1.4,1.4)),_=V,ne.on=!0,ne.x=(V.x-Ki)*_s,ne.y=(1-V.y)*_s}o||(ce.x=I.clientX/innerWidth*2-1,ce.y=I.clientY/innerHeight*2-1,mt=ji())}),u(document.documentElement,"pointerleave",()=>{_=null,ce.x=ce.y=0,J.M.on=!1,Ht(null)})}let x=async(_,...I)=>{i.setRenderTarget(_);let V=I.map(ne=>i.compileAsync(ne,C));if(i.setRenderTarget(null),await Promise.all(V),f)throw new Error("WebGL context lost while compiling")},G=()=>x(null,Ne,Ke),H=()=>x(me.engineer,Z),k=()=>x(null,Z),Q=!1;h?await k():(await G(),await H());let Pe=(async()=>{h?(await G(),await H()):await k(),Q=!0})().catch(()=>{});He(),bt(),g=!0;let $e=()=>new Promise(_=>(window.requestIdleCallback||(I=>setTimeout(I,60)))(_)),Fe=Me.powerlifter;return(async()=>{await $e();let _={};await Promise.all(Fe.later.map(async I=>{_[I]=await E(I)}));for(let I in _){do await $e();while($!==Y&&!f);if(f)return;i.initTexture(_[I])}Fe.arrived(_),await H(),await k(),he=!0,ue.powerlifter=0,Re()})().catch(_=>console.warn("The gym story is off:",_?.message||"a picture did not load")),N}export{SS as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
