var Cf=0,wh=1,Pf=2;var io=1,Rf=2,Qr=3,Rs=0,Wn=1,nn=2,er=0,qr=1,Yr=2,Sh=3,bh=4,tr=5;var nr=100,Df=101,If=102,Rl=103,Bf=104,Lf=200,ls=201,Ff=202,Nf=203,Th=204,so=205,Uf=206,Of=207,zf=208,kf=209,Gf=210,Vf=211,Hf=212,Wf=213,Xf=214,el=0,tl=1,nl=2,Fr=3,il=4,sl=5,rl=6,al=7,Eh=0,Qf=1,qf=2,Vi=0,Ch=1,Ph=2,Rh=3,Dh=4,Ih=5,Bh=6,Lh=7;var Fh=300,ir=301,Zr=302,Dl=303,Il=304,Ss=1e3,Ni=1001,Xs=1002,In=1003,Yf=1004;var ro=1005;var xn=1006,Bl=1007;var Xn=1008;var li=1009,Nh=1010,Uh=1011,Jr=1012,Ll=1013,ci=1014,Ai=1015,Ci=1016,Fl=1017,Nl=1018,sr=1020,Oh=35902,zh=35899,kh=1021,Gh=1022,Pi=1023,is=1026,cs=1027,$r=1028,Ul=1029,Ds=1030,Ol=1031;var zl=1033,ao=33776,oo=33777,lo=33778,co=33779,kl=35840,Gl=35841,Vl=35842,Hl=35843,Wl=36196,Xl=37492,Ql=37496,ql=37488,Yl=37489,ho=37490,Zl=37491,Jl=37808,$l=37809,Kl=37810,jl=37811,ec=37812,tc=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,uo=36285,mc=36286;var Ra=2300,ol=2301,$o=2302,dh=2303,ph=2400,mh=2401,gh=2402;var Zf=3200;var Vh=0,Jf=1,hs="",rn="srgb",Da="srgb-linear",Ia="linear",tn="srgb";var Ko=7680;var $f=519,Kf=512,jf=513,ed=514,fo=515,td=516,nd=517,Hh=518,Wh=519,id=35044,Is=35048;var Xh="300 es",gi=2e3,Ba=2001;function nm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Nr("canvas");return i.style.display="block",i}var Yu={},Ur=null;function Qh(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function rd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=rd(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function kt(...i){i=rd(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ba(...i){let e=i.join(" ");e in Yu||(Yu[e]=!0,Nt(...i))}function ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var od={[el]:el,[nl]:rl,[il]:il,[Fr]:sl,[tl]:tl,[rl]:nl,[al]:al,[sl]:Fr},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Ta=Math.PI/180,Or=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function qh(i,e){return(i%e+e)%e}function sm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ea(i,e,t){return(1-t)*i+t*e}function am(i,e,t,n){return Ea(i,e,1-Math.exp(-t*n))}function om(i,e=1){return e-Math.abs(qh(i,e*2)-e)}function lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function um(i,e){return i+Math.random()*(e-i)}function fm(i){return i*(.5-Math.random())}function dm(i){i!==void 0&&(Zu=i);let e=Zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(i){return i*Ta}function mm(i){return i*Or}function gm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Am(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(i,e){if(e.constructor===Float32Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cd(i,e){if(e.constructor===Float32Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bn={DEG2RAD:Ta,RAD2DEG:Or,generateUUID:rr,clamp:qt,euclideanModulo:qh,mapLinear:sm,inverseLerp:rm,lerp:Ea,damp:am,pingpong:om,smoothstep:lm,smootherstep:cm,randInt:hm,randFloat:um,randFloatSpread:fm,seededRandom:dm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:vm,floorPowerOfTwo:Yh,setQuaternionFromProperEuler:Am,normalize:cd,denormalize:ld},Ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],A=r[a+3];if(f!==A||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*A;p<0&&(u=-u,d=-d,g=-g,A=-A,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),b=Math.sin(M);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b,l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+A*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+A*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new N,Ju=new fn,Gt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],A=s[0],p=s[3],m=s[6],M=s[1],b=s[4],y=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*A+o*M+l*T,r[3]=a*p+o*b+l*S,r[6]=a*m+o*y+l*v,r[1]=c*A+h*M+f*T,r[4]=c*p+h*b+f*S,r[7]=c*m+h*y+f*v,r[2]=u*A+d*M+g*T,r[5]=u*p+d*b+g*S,r[8]=u*m+d*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=f*A,e[1]=(s*c-h*n)*A,e[2]=(o*n-s*a)*A,e[3]=u*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=d*A,e[7]=(n*l-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new Gt,$u=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tn&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tn&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Da]:{primaries:e,whitePoint:n,transfer:Ia,toXYZ:$u,fromXYZ:Ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:$u,fromXYZ:Ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var jt=xm();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Nr("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_m=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var ym=0,Yc=new N,On=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=xn,a=Xn,o=Pi,l=li,c=i.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=rr(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Fh;On.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],A=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-A)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+A)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,T=(m+1)/2,S=(h+u)/4,v=(f+A)/4,_=(g+p)/4;return b>y&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=v/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(f-A)*(f-A)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-A)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this.w=qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this.w=qt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},La=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=A,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,A=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-A*c,t[9]=-o*l,t[2]=A-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,A=c*f;t[0]=u+A*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=A+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,A=c*f;t[0]=u-A*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=A-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,A=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+A,t[1]=l*f,t[5]=A*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=A-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-A*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+A,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=A*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,wm)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),As.crossVectors(n,jn),As.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),As.crossVectors(n,jn)),As.normalize(),To.crossVectors(jn,As),s[0]=As.x,s[4]=To.x,s[8]=jn.x,s[1]=As.y,s[5]=To.y,s[9]=jn.y,s[2]=As.z,s[6]=To.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],A=n[6],p=n[10],m=n[14],M=n[3],b=n[7],y=n[11],T=n[15],S=s[0],v=s[4],_=s[8],I=s[12],D=s[1],O=s[5],U=s[9],R=s[13],P=s[2],W=s[6],j=s[10],Z=s[14],oe=s[3],$=s[7],re=s[11],de=s[15];return r[0]=a*S+o*D+l*P+c*oe,r[4]=a*v+o*O+l*W+c*$,r[8]=a*_+o*U+l*j+c*re,r[12]=a*I+o*R+l*Z+c*de,r[1]=h*S+f*D+u*P+d*oe,r[5]=h*v+f*O+u*W+d*$,r[9]=h*_+f*U+u*j+d*re,r[13]=h*I+f*R+u*Z+d*de,r[2]=g*S+A*D+p*P+m*oe,r[6]=g*v+A*O+p*W+m*$,r[10]=g*_+A*U+p*j+m*re,r[14]=g*I+A*R+p*Z+m*de,r[3]=M*S+b*D+y*P+T*oe,r[7]=M*v+b*O+y*W+T*$,r[11]=M*_+b*U+y*j+T*re,r[15]=M*I+b*R+y*Z+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],A=e[7],p=e[11],m=e[15],M=l*d-c*u,b=o*d-c*f,y=o*u-l*f,T=a*d-c*h,S=a*u-l*h,v=a*f-o*h;return t*(A*M-p*b+m*y)-n*(g*M-p*T+m*S)+s*(g*b-A*T+m*v)-r*(g*y-A*S+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],A=e[13],p=e[14],m=e[15],M=t*o-n*a,b=t*l-s*a,y=t*c-r*a,T=n*l-s*o,S=n*c-r*o,v=s*c-r*l,_=h*A-f*g,I=h*p-u*g,D=h*m-d*g,O=f*p-u*A,U=f*m-d*A,R=u*m-d*p,P=M*R-b*U+y*O+T*D-S*I+v*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/P;return e[0]=(o*R-l*U+c*O)*W,e[1]=(s*U-n*R-r*O)*W,e[2]=(A*v-p*S+m*T)*W,e[3]=(u*S-f*v-d*T)*W,e[4]=(l*D-a*R-c*I)*W,e[5]=(t*R-s*D+r*I)*W,e[6]=(p*y-g*v-m*b)*W,e[7]=(h*v-u*y+d*b)*W,e[8]=(a*U-o*D+c*_)*W,e[9]=(n*D-t*U-r*_)*W,e[10]=(g*S-A*y+m*M)*W,e[11]=(f*y-h*S-d*M)*W,e[12]=(o*I-a*O-l*_)*W,e[13]=(t*O-n*I+s*_)*W,e[14]=(A*b-g*T-p*M)*W,e[15]=(h*T-f*b+u*M)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,A=a*h,p=a*f,m=o*f,M=l*c,b=l*h,y=l*f,T=n.x,S=n.y,v=n.z;return s[0]=(1-(A+m))*T,s[1]=(d+y)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+m))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(g+b)*v,s[9]=(p-M)*v,s[10]=(1-(u+A))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,f=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,A;if(l)g=r/(a-r),A=a*r/(a-r);else if(o===gi)g=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Ba)g=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,A;if(l)g=1/(a-r),A=a/(a-r);else if(o===gi)g=-2/(a-r),A=-(a+r)/(a-r);else if(o===Ba)g=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new N,wi=new Vt,Mm=new N(0,0,0),wm=new N(1,1,1),As=new N,To=new N,jn=new N,ju=new Vt,ef=new fn,vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,tf=new N,yr=new fn,$i=new Vt,Eo=new N,Aa=new N,bm=new N,Tm=new fn,nf=new N(1,0,0),sf=new N(0,1,0),rf=new N(0,0,1),af={type:"added"},Em={type:"removed"},Mr={type:"childadded",child:null},Zc={type:"childremoved",child:null},ti=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new vi,n=new fn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Gt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Aa,Eo,this.up):$i.lookAt(Eo,Aa,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),yr.setFromRotationMatrix($i),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(kt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(af),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(af),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ti.DEFAULT_UP=new N(0,1,0);ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cm={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let p=t.getJointPose(A,n),m=this._getHandJoint(c,A);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Co={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=jt.workingColorSpace){if(e=qh(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jc(a,r,e+1/3),this.g=Jc(a,r,e),this.b=Jc(a,r,e-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return jt.workingToColorSpace(Nn.copy(this),e),Math.round(qt(Nn.r*255,0,255))*65536+Math.round(qt(Nn.g*255,0,255))*256+Math.round(qt(Nn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=jt.workingColorSpace){return jt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=rn){jt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Co);let n=Ea(xs.h,Co.h,t),s=Ea(xs.s,Co.s,t),r=Ea(xs.l,Co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ct;Ct.NAMES=hd;var Na=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ni=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new N,Ki=new N,$c=new N,ji=new N,wr=new N,Sr=new N,of=new N,Kc=new N,jc=new N,eh=new N,th=new Rt,nh=new Rt,ih=new Rt,ws=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),Ki.subVectors(n,t),$c.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ki),l=Si.dot($c),c=Ki.dot(Ki),h=Ki.dot($c),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),Ki.subVectors(e,t),Si.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Si.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,n),Sr.subVectors(r,n),Kc.subVectors(e,n);let l=wr.dot(Kc),c=Sr.dot(Kc);if(l<=0&&c<=0)return t.copy(n);jc.subVectors(e,s);let h=wr.dot(jc),f=Sr.dot(jc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(wr,a);eh.subVectors(e,r);let d=wr.dot(eh),g=Sr.dot(eh);if(g>=0&&d<=g)return t.copy(r);let A=d*c-l*g;if(A<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Sr,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return of.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(of,o);let m=1/(p+A+u);return a=A*m,o=u*m,t.copy(n).addScaledVector(wr,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),Ro.subVectors(this.max,xa),br.subVectors(e.a,xa),Tr.subVectors(e.b,xa),Er.subVectors(e.c,xa),_s.subVectors(Tr,br),ys.subVectors(Er,Tr),ks.subVectors(br,Er);let t=[0,-_s.z,_s.y,0,-ys.z,ys.y,0,-ks.z,ks.y,_s.z,0,-_s.x,ys.z,0,-ys.x,ks.z,0,-ks.x,-_s.y,_s.x,0,-ys.y,ys.x,0,-ks.y,ks.x,0];return!sh(t,br,Tr,Er,Ro)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,br,Tr,Er,Ro))?!1:(Do.crossVectors(_s,ys),t=[Do.x,Do.y,Do.z],sh(t,br,Tr,Er,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new N,new N,new N,new N,new N,new N,new N,new N],bi=new N,Po=new Oi,br=new N,Tr=new N,Er=new N,_s=new N,ys=new N,ks=new N,xa=new N,Ro=new N,Do=new N,Gs=new N;function sh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gs.fromArray(i,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var An=new N,Io=new Ve,Pm=0,en=class extends Ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?Zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.array)}};var Ua=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oa=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rm=new Oi,_a=new N,rh=new N,ss=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(rh)),this.expandByPoint(_a.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dm=0,mi=new Vt,ah=new ti,Cr=new N,ei=new Oi,ya=new Oi,Rn=new N,Kt=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nm(e)?Oa:Ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(ei.min,ya.min),ei.expandByPoint(Rn),Rn.addVectors(ei.max,ya.max),ei.expandByPoint(Rn)):(ei.expandByPoint(ya.min),ei.expandByPoint(ya.max))}ei.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(Cr.fromBufferAttribute(e,c),Rn.add(Cr)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,f=new N,u=new N,d=new Ve,g=new Ve,A=new Ve,p=new N,m=new N;function M(I,D,O){c[I]=c[D]=c[O]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,D),u.fromBufferAttribute(n,O),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,D),A.fromBufferAttribute(r,O),f.sub(h),u.sub(h),g.sub(d),A.sub(d);let U=1/(g.x*A.y-A.x*g.y);isFinite(U)&&(p.copy(f).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(U),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-A.x).multiplyScalar(U),o[I].add(p),o[D].add(p),o[O].add(p),l[I].add(m),l[D].add(m),l[O].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,D=b.length;I<D;++I){let O=b[I],U=O.start,R=O.count;for(let P=U,W=U+R;P<W;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new N,T=new N,S=new N,v=new N;function _(I){S.fromBufferAttribute(s,I),v.copy(S);let D=o[I];y.copy(D),y.sub(S.multiplyScalar(S.dot(D))).normalize(),T.crossVectors(v,D);let U=T.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,U)}for(let I=0,D=n.count;I<D;++I)c[I]&&_(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),A=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let A=0,p=l.length;A<p;A++){o.isInterleavedBufferAttribute?d=l[A]*o.data.stride+o.offset:d=l[A]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new en(u,h,f)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new N,Im=new N,Bm=new Gt,Ti=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oh.subVectors(n,t).cross(Im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bm.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lm=0,bs=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=qr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=so,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new N,lh=new N,Bo=new N,Lo=new N,za=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),Lo.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bo),o=Lo.dot(this.direction),l=-Lo.dot(Bo),c=Lo.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let A=1/h;f*=A,u*=A,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lh).addScaledVector(Bo,u),d}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,A=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,b=n.z-a.z,y=Math.abs(l),T=Math.abs(c),S=Math.abs(h),v,_,I,D,O,U,R,P,W,j,Z,oe;if(y>=T&&y>=S?(I=l,U=f,W=g,oe=m,l>=0?(v=c,_=h,D=u,O=d,R=A,P=p,j=M,Z=b):(v=h,_=c,D=d,O=u,R=p,P=A,j=b,Z=M)):T>=S?(I=c,U=u,W=A,oe=M,c>=0?(v=h,_=l,D=d,O=f,R=p,P=g,j=b,Z=m):(v=l,_=h,D=f,O=d,R=g,P=p,j=m,Z=b)):(I=h,U=d,W=p,oe=b,h>=0?(v=l,_=c,D=f,O=u,R=g,P=A,j=m,Z=M):(v=c,_=l,D=u,O=f,R=A,P=g,j=M,Z=m)),I===0)return null;let $=v/I,re=_/I,de=1/I,ve=D-$*U,He=O-re*U,ee=R-$*W,We=P-re*W,Oe=j-$*oe,Je=Z-re*oe,ue=Oe*We-Je*ee,it=ve*Je-He*Oe,pt=ee*He-We*ve;if(s){if(ue<0||it<0||pt<0)return null}else if((ue<0||it<0||pt<0)&&(ue>0||it>0||pt>0))return null;let mt=ue+it+pt;if(mt===0)return null;let ft=de*(ue*U+it*W+pt*oe);return(mt>0?ft<0:ft>0)?null:this.at(ft/mt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lf=new Vt,Vs=new za,Fo=new ss,cf=new N,No=new N,Uo=new N,Oo=new N,ch=new N,zo=new N,hf=new N,ko=new N,Ut=class extends ti{constructor(e=new Kt,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(ch.fromBufferAttribute(f,e),a?zo.addScaledVector(ch,h):zo.addScaledVector(ch.sub(t),h))}t.add(zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(Fo.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Fo,cf)===null||Vs.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(lf.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(lf),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,T=b;y<T;y+=3){let S=o.getX(y),v=o.getX(y+1),_=o.getX(y+2);s=Go(this,m,e,n,c,h,f,S,v,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(o.count,d.start+d.count);for(let p=g,m=A;p<m;p+=3){let M=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=Go(this,a,e,n,c,h,f,M,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,T=b;y<T;y+=3){let S=y,v=y+1,_=y+2;s=Go(this,m,e,n,c,h,f,S,v,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let p=g,m=A;p<m;p+=3){let M=p,b=p+1,y=p+2;s=Go(this,a,e,n,c,h,f,M,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Fm(i,e,t,n,s,r,a,o){let l;if(e.side===Wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Rs,o),l===null)return null;ko.copy(o),ko.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:i}}function Go(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,No),i.getVertexPosition(l,Uo),i.getVertexPosition(c,Oo);let h=Fm(i,e,t,n,No,Uo,Oo,hf);if(h){let f=new N;ws.getBarycoord(hf,No,Uo,Oo,f),s&&(h.uv=ws.getInterpolatedAttribute(s,o,l,c,f,new Ve)),r&&(h.uv1=ws.getInterpolatedAttribute(r,o,l,c,f,new Ve)),a&&(h.normal=ws.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};ws.getNormal(No,Uo,Oo,u.normal),h.face=u,h.barycoord=f}return h}var zi=class extends On{constructor(e=null,t=1,n=1,s,r,a,o,l,c=In,h=In,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Vt,uf=new Vt,Vo=[],ff=new Oi,Nm=new Vt,Ma=new Ut,wa=new ss,Qs=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),ff.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),wa.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),uf.multiplyMatrices(n,Pr),Ma.matrixWorld=uf,Ma.raycast(e,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,t.push(l)}Vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(s*this.count),s,this.count,$r,Ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new ss,Um=new Ve(.5,.5),Ho=new N,qs=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],A=r[9],p=r[10],m=r[11],M=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,m-g,T-M).normalize(),s[1].setComponents(c+a,d+h,m+g,T+M).normalize(),s[2].setComponents(c+o,d+f,m+A,T+b).normalize(),s[3].setComponents(c-o,d-f,m-A,T-b).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,d-u,m-p,T-y).normalize();else if(s[4].setComponents(c-l,d-u,m-p,T-y).normalize(),t===gi)s[5].setComponents(c+l,d+u,m+p,T+y).normalize();else if(t===Ba)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=Um.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},df=new Vt,ul=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(df,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ys=class extends bs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pf=new Vt,vh=new za,Wo=new ss,Xo=new N,ii=class extends ti{constructor(e=new Kt,t=new Ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;pf.copy(s).invert(),vh.copy(e.ray).applyMatrix4(pf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,A=d;g<A;g++){let p=c.getX(g);Xo.fromBufferAttribute(f,p),mf(Xo,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,A=d;g<A;g++)Xo.fromBufferAttribute(f,g),mf(Xo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mf(i,e,t,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<t){let l=new N;vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ka=class extends On{constructor(e=[],t=ir,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},si=class extends On{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends On{constructor(e,t,n=ci,s,r,a,o=In,l=In,c,h=is,f=1){if(h!==is&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ga=class extends Ei{constructor(e,t=ci,n=ir,s,r,a=In,o=In,l,c=is){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function g(A,p,m,M,b,y,T,S,v,_,I){let D=y/v,O=T/_,U=y/2,R=T/2,P=S/2,W=v+1,j=_+1,Z=0,oe=0,$=new N;for(let re=0;re<j;re++){let de=re*O-R;for(let ve=0;ve<W;ve++){let He=ve*D-U;$[A]=He*M,$[p]=de*b,$[m]=P,c.push($.x,$.y,$.z),$[A]=0,$[p]=0,$[m]=S>0?1:-1,h.push($.x,$.y,$.z),f.push(ve/v),f.push(1-re/_),Z+=1}}for(let re=0;re<_;re++)for(let de=0;de<v;de++){let ve=u+de+W*re,He=u+de+W*(re+1),ee=u+(de+1)+W*(re+1),We=u+(de+1)+W*re;l.push(ve,He,We),l.push(He,ee,We),oe+=6}o.addGroup(d,oe,I),d+=oe,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var as=class i extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,A=[],p=n/2,m=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function M(){let y=new N,T=new N,S=0,v=(t-e)/n;for(let _=0;_<=r;_++){let I=[],D=_/r,O=D*(t-e)+e;for(let U=0;U<=s;U++){let R=U/s,P=R*l+o,W=Math.sin(P),j=Math.cos(P);T.x=O*W,T.y=-D*n+p,T.z=O*j,f.push(T.x,T.y,T.z),y.set(W,v,j).normalize(),u.push(y.x,y.y,y.z),d.push(R,1-D),I.push(g++)}A.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let D=A[I][_],O=A[I+1][_],U=A[I+1][_+1],R=A[I][_+1];(e>0||I!==0)&&(h.push(D,O,R),S+=3),(t>0||I!==r-1)&&(h.push(O,U,R),S+=3)}c.addGroup(m,S,0),m+=S}function b(y){let T=g,S=new Ve,v=new N,_=0,I=y===!0?e:t,D=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*D,0),u.push(0,D,0),d.push(.5,.5),g++;let O=g;for(let U=0;U<=s;U++){let P=U/s*l+o,W=Math.cos(P),j=Math.sin(P);v.x=I*j,v.y=p*D,v.z=I*W,f.push(v.x,v.y,v.z),u.push(0,D,0),S.x=W*.5+.5,S.y=j*.5*D+.5,d.push(S.x,S.y),g++}for(let U=0;U<s;U++){let R=T+U,P=O+U;y===!0?h.push(P,P+1,R):h.push(P+1,P,R),_+=3}c.addGroup(m,_,y===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class i extends as{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ve:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Vt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends Gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var gf=new N,vf=new N,hh=new Jh,uh=new Jh,fh=new Jh,Vr=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);A<1e-4&&(A=1),g<1e-4&&(g=A),p<1e-4&&(p=A),hh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,A,p),uh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,A,p),fh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,A,p)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),uh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),fh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(hh.calc(l),uh.calc(l),fh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Af(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Om(i,e){let t=1-i;return t*t*e}function zm(i,e){return 2*(1-i)*i*e}function km(i,e){return i*i*e}function Ca(i,e,t,n){return Om(i,e)+zm(i,t)+km(i,n)}function Gm(i,e){let t=1-i;return t*t*t*e}function Vm(i,e){let t=1-i;return 3*t*t*i*e}function Hm(i,e){return 3*(1-i)*i*i*e}function Wm(i,e){return i*i*i*e}function Pa(i,e,t,n,s){return Gm(i,e)+Vm(i,t)+Hm(i,n)+Wm(i,s)}var Wa=class extends ai{constructor(e=new Ve,t=new Ve,n=new Ve,s=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pa(e,s.x,r.x,a.x,o.x),Pa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends ai{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pa(e,s.x,r.x,a.x,o.x),Pa(e,s.y,r.y,a.y,o.y),Pa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends ai{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends ai{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends ai{constructor(e=new Ve,t=new Ve,n=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends ai{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y),Ca(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Af(o,l.x,c.x,h.x,f.x),Af(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ve().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:Vr,CubicBezierCurve:Wa,CubicBezierCurve3:dl,EllipseCurve:Gr,LineCurve:Xa,LineCurve3:Zs,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:qa,SplineCurve:Js}),ml=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new pl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ya=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new Ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xa(this.currentPoint.clone(),new Ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Qa(this.currentPoint.clone(),new Ve(e,t),new Ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wa(this.currentPoint.clone(),new Ve(e,t),new Ve(n,s),new Ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Js(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ts=class extends Ya{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ya().fromJSON(s))}return this}};function Xm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ud(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Za(r,a,t,o,l,c,0),a}function ud(i,e,t,n,s){let r;if(s===o0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xf(a/n|0,i[a],i[a+1],r);return r&&Hr(r,r.next)&&($a(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hr(t,t.next)||un(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Za(i,e,t,n,s,r,a){if(!i)return;!a&&r&&t0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?qm(i,n,s,r):Qm(i)){e.push(l.i,i.i,c.i),$a(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ym($s(i),e),Za(i,e,t,n,s,r,2)):a===2&&Zm(i,e,t,n,s,r):Za($s(i),e,t,n,s,r,1);break}}}function Qm(i){let e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Sa(s,o,r,l,a,c,g.x,g.y)&&un(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(un(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),A=Math.max(o,l,c),p=Math.max(h,f,u),m=Ah(d,g,e,t,n),M=Ah(A,p,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=M;){if(b.x>=d&&b.x<=A&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Sa(o,h,l,f,c,u,b.x,b.y)&&un(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=A&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Sa(o,h,l,f,c,u,y.x,y.y)&&un(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=A&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Sa(o,h,l,f,c,u,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=A&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Sa(o,h,l,f,c,u,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ym(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Hr(n,s)&&dd(n,t,t.next,s)&&Ja(n,s)&&Ja(s,n)&&(e.push(n.i,t.i,s.i),$a(t),$a(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function Zm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s0(a,o)){let l=pd(a,o);a=$s(a,a.next),l=$s(l,l.next),Za(a,e,t,n,s,r,0),Za(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=ud(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(i0(c))}s.sort($m);for(let r=0;r<s.length;r++)t=Km(s[r],t);return t}function $m(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Km(i,e){let t=jm(i,e);if(!t)return e;let n=pd(t,i);return $s(n,n.next),$s(t,t.next)}function jm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Hr(i,t))return t;do{if(Hr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Ja(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&e0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function e0(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function t0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ah(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n0(s)}function n0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ah(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function i0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Sa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&fd(i,e,t,n,s,r,a,o)}function s0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!r0(i,e)&&(Ja(i,e)&&Ja(e,i)&&a0(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||Hr(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hr(i,e){return i.x===e.x&&i.y===e.y}function dd(i,e,t,n){let s=qo(un(i,e,t)),r=qo(un(i,e,n)),a=qo(un(t,n,i)),o=qo(un(t,n,e));return!!(s!==r&&a!==o||s===0&&Qo(i,t,e)||r===0&&Qo(i,n,e)||a===0&&Qo(t,i,n)||o===0&&Qo(t,e,n))}function Qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qo(i){return i>0?1:i<0?-1:0}function r0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ja(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function a0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pd(i,e){let t=xh(i.i,i.x,i.y),n=xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xf(i,e,t,n){let s=xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _h=class{static triangulate(e,t,n=2){return Xm(e,t,n)}},Ws=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_f(e),yf(n,e);let a=e.length;t.forEach(_f);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,yf(n,t[l]);let o=_h.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _f(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ks=class i extends Kt{constructor(e=new Ts([new Ve(.5,.5),new Ve(-.5,.5),new Ve(-.5,-.5),new Ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:l0,b,y=!1,T,S,v,_;if(m){b=m.getSpacedPoints(h),y=!0,u=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,Y),S=new N,v=new N,_=new N}u||(p=0,d=0,g=0,A=0);let I=o.extractPoints(c),D=I.shape,O=I.holes;if(!Ws.isClockWise(D)){D=D.reverse();for(let Y=0,ne=O.length;Y<ne;Y++){let ae=O[Y];Ws.isClockWise(ae)&&(O[Y]=ae.reverse())}}function R(Y){let ae=10000000000000001e-36,De=Y[0];for(let _e=1;_e<=Y.length;_e++){let ot=_e%Y.length,Ke=Y[ot],_t=Ke.x-De.x,Xe=Ke.y-De.y,ht=_t*_t+Xe*Xe,F=Math.max(Math.abs(Ke.x),Math.abs(Ke.y),Math.abs(De.x),Math.abs(De.y)),Ft=ae*F*F;if(ht<=Ft){Y.splice(ot,1),_e--;continue}De=Ke}}R(D),O.forEach(R);let P=O.length,W=D;for(let Y=0;Y<P;Y++){let ne=O[Y];D=D.concat(ne)}function j(Y,ne,ae){return ne||kt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ne,ae)}let Z=D.length;function oe(Y,ne,ae){let De,_e,ot,Ke=Y.x-ne.x,_t=Y.y-ne.y,Xe=ae.x-Y.x,ht=ae.y-Y.y,F=Ke*Ke+_t*_t,Ft=Ke*ht-_t*Xe;if(Math.abs(Ft)>Number.EPSILON){let st=Math.sqrt(F),yt=Math.sqrt(Xe*Xe+ht*ht),ze=ne.x-_t/st,zt=ne.y+Ke/st,ut=ae.x-ht/yt,at=ae.y+Xe/yt,C=((ut-ze)*ht-(at-zt)*Xe)/(Ke*ht-_t*Xe);De=ze+Ke*C-Y.x,_e=zt+_t*C-Y.y;let w=De*De+_e*_e;if(w<=2)return new Ve(De,_e);ot=Math.sqrt(w/2)}else{let st=!1;Ke>Number.EPSILON?Xe>Number.EPSILON&&(st=!0):Ke<-Number.EPSILON?Xe<-Number.EPSILON&&(st=!0):Math.sign(_t)===Math.sign(ht)&&(st=!0),st?(De=-_t,_e=Ke,ot=Math.sqrt(F)):(De=Ke,_e=_t,ot=Math.sqrt(F/2))}return new Ve(De/ot,_e/ot)}let $=[];for(let Y=0,ne=W.length,ae=ne-1,De=Y+1;Y<ne;Y++,ae++,De++)ae===ne&&(ae=0),De===ne&&(De=0),$[Y]=oe(W[Y],W[ae],W[De]);let re=[],de,ve=$.concat();for(let Y=0,ne=P;Y<ne;Y++){let ae=O[Y];de=[];for(let De=0,_e=ae.length,ot=_e-1,Ke=De+1;De<_e;De++,ot++,Ke++)ot===_e&&(ot=0),Ke===_e&&(Ke=0),de[De]=oe(ae[De],ae[ot],ae[Ke]);re.push(de),ve=ve.concat(de)}let He;if(p===0)He=Ws.triangulateShape(W,O);else{let Y=[],ne=[];for(let ae=0;ae<p;ae++){let De=ae/p,_e=d*Math.cos(De*Math.PI/2),ot=g*Math.sin(De*Math.PI/2)+A;for(let Ke=0,_t=W.length;Ke<_t;Ke++){let Xe=j(W[Ke],$[Ke],ot);it(Xe.x,Xe.y,-_e),De===0&&Y.push(Xe)}for(let Ke=0,_t=P;Ke<_t;Ke++){let Xe=O[Ke];de=re[Ke];let ht=[];for(let F=0,Ft=Xe.length;F<Ft;F++){let st=j(Xe[F],de[F],ot);it(st.x,st.y,-_e),De===0&&ht.push(st)}De===0&&ne.push(ht)}}He=Ws.triangulateShape(Y,ne)}let ee=He.length,We=g+A;for(let Y=0;Y<Z;Y++){let ne=u?j(D[Y],ve[Y],We):D[Y];y?(v.copy(T.normals[0]).multiplyScalar(ne.x),S.copy(T.binormals[0]).multiplyScalar(ne.y),_.copy(b[0]).add(v).add(S),it(_.x,_.y,_.z)):it(ne.x,ne.y,0)}for(let Y=1;Y<=h;Y++)for(let ne=0;ne<Z;ne++){let ae=u?j(D[ne],ve[ne],We):D[ne];y?(v.copy(T.normals[Y]).multiplyScalar(ae.x),S.copy(T.binormals[Y]).multiplyScalar(ae.y),_.copy(b[Y]).add(v).add(S),it(_.x,_.y,_.z)):it(ae.x,ae.y,f/h*Y)}for(let Y=p-1;Y>=0;Y--){let ne=Y/p,ae=d*Math.cos(ne*Math.PI/2),De=g*Math.sin(ne*Math.PI/2)+A;for(let _e=0,ot=W.length;_e<ot;_e++){let Ke=j(W[_e],$[_e],De);it(Ke.x,Ke.y,f+ae)}for(let _e=0,ot=O.length;_e<ot;_e++){let Ke=O[_e];de=re[_e];for(let _t=0,Xe=Ke.length;_t<Xe;_t++){let ht=j(Ke[_t],de[_t],De);y?it(ht.x,ht.y+b[h-1].y,b[h-1].x+ae):it(ht.x,ht.y,f+ae)}}}Oe(),Je();function Oe(){let Y=s.length/3;if(u){let ne=0,ae=Z*ne;for(let De=0;De<ee;De++){let _e=He[De];pt(_e[2]+ae,_e[1]+ae,_e[0]+ae)}ne=h+p*2,ae=Z*ne;for(let De=0;De<ee;De++){let _e=He[De];pt(_e[0]+ae,_e[1]+ae,_e[2]+ae)}}else{for(let ne=0;ne<ee;ne++){let ae=He[ne];pt(ae[2],ae[1],ae[0])}for(let ne=0;ne<ee;ne++){let ae=He[ne];pt(ae[0]+Z*h,ae[1]+Z*h,ae[2]+Z*h)}}n.addGroup(Y,s.length/3-Y,0)}function Je(){let Y=s.length/3,ne=0;ue(W,ne),ne+=W.length;for(let ae=0,De=O.length;ae<De;ae++){let _e=O[ae];ue(_e,ne),ne+=_e.length}n.addGroup(Y,s.length/3-Y,1)}function ue(Y,ne){let ae=Y.length;for(;--ae>=0;){let De=ae,_e=ae-1;_e<0&&(_e=Y.length-1);for(let ot=0,Ke=h+p*2;ot<Ke;ot++){let _t=Z*ot,Xe=Z*(ot+1),ht=ne+De+_t,F=ne+_e+_t,Ft=ne+_e+Xe,st=ne+De+Xe;mt(ht,F,Ft,st)}}}function it(Y,ne,ae){l.push(Y),l.push(ne),l.push(ae)}function pt(Y,ne,ae){ft(Y),ft(ne),ft(ae);let De=s.length/3,_e=M.generateTopUV(n,s,De-3,De-2,De-1);ie(_e[0]),ie(_e[1]),ie(_e[2])}function mt(Y,ne,ae,De){ft(Y),ft(ne),ft(De),ft(ne),ft(ae),ft(De);let _e=s.length/3,ot=M.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);ie(ot[0]),ie(ot[1]),ie(ot[3]),ie(ot[1]),ie(ot[2]),ie(ot[3])}function ft(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function ie(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return c0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,e.options)}},l0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ve(r,a),new Ve(o,l),new Ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],A=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ve(a,1-l),new Ve(c,1-f),new Ve(u,1-g),new Ve(A,1-m)]:[new Ve(o,1-l),new Ve(h,1-f),new Ve(d,1-g),new Ve(p,1-m)]}};function c0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ka=class i extends Kt{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new N,u=new Ve,d=new N,g=new N,A=new N,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,A.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),l.push(d.x,d.y,d.z),A.copy(g)}for(let M=0;M<=t;M++){let b=n+M*h*s,y=Math.sin(b),T=Math.cos(b);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*y,f.y=e[S].y,f.z=e[S].x*T,a.push(f.x,f.y,f.z),u.x=M/t,u.y=S/(e.length-1),o.push(u.x,u.y);let v=l[3*S+0]*y,_=l[3*S+1],I=l[3*S+0]*T;c.push(v,_,I)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let y=b+M*e.length,T=y,S=y+e.length,v=y+e.length+1,_=y+1;r.push(T,S,_),r.push(v,_,S)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yt=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],A=[],p=[];for(let m=0;m<h;m++){let M=m*u-a;for(let b=0;b<c;b++){let y=b*f-r;g.push(y,-M,0),A.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let b=M+c*m,y=M+c*(m+1),T=M+1+c*(m+1),S=M+1+c*m;d.push(b,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(A,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ja=class i extends Kt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new N,g=new Ve;for(let A=0;A<=s;A++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let A=0;A<s;A++){let p=A*(n+1);for(let m=0;m<n;m++){let M=m+p,b=M,y=M+n+1,T=M+n+2,S=M+1;o.push(b,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ki=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,d=[],g=[],A=[],p=[];for(let m=0;m<=n;m++){let M=[],b=m/n,y=a+b*o,T=e*Math.cos(y),S=Math.sqrt(e*e-T*T),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let I=_/t,D=s+I*r;f.x=-S*Math.cos(D),f.y=T,f.z=S*Math.sin(D),g.push(f.x,f.y,f.z),u.copy(f).normalize(),A.push(u.x,u.y,u.z),p.push(I+v,1-b),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let b=h[m][M+1],y=h[m][M],T=h[m+1][M],S=h[m+1][M+1];(m!==0||a>0)&&d.push(b,y,S),(m!==n-1||l<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(A,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gi=class i extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,d=new N,g=new N;for(let A=0;A<=n;A++){let p=a+A/n*o;for(let m=0;m<=s;m++){let M=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(M),d.y=(e+t*Math.cos(p))*Math.sin(M),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(A/n)}}for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let m=(s+1)*A+p-1,M=(s+1)*(A-1)+p-1,b=(s+1)*(A-1)+p,y=(s+1)*A+p;l.push(m,M,y),l.push(M,b,y)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var js=class i extends Kt{constructor(e=new qa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Ve,h=new N,f=[],u=[],d=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function A(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),M(),m()}function p(b){h=e.getPointAt(b/t,h);let y=a.normals[b],T=a.binormals[b];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,_=Math.sin(v),I=-Math.cos(v);l.x=I*y.x+_*T.x,l.y=I*y.y+_*T.y,l.z=I*y.z+_*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let T=(s+1)*(b-1)+(y-1),S=(s+1)*b+(y-1),v=(s+1)*b+y,_=(s+1)*(b-1)+y;g.push(T,S,_),g.push(S,v,_)}}function M(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)c.x=b/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new pl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mf(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=ar(i[t]);for(let s in n)e[s]=n[s]}return e}function Mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function h0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jt.workingColorSpace}var md={clone:ar,merge:zn},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=h0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gl=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vl=class extends bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=e,o=2*t-n;break;case gh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,l=2*n-t;break;case gh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),A=g*g,p=A*g,m=-u*p+2*u*A-u*g,M=(1+u)*p+(-1.5-2*u)*A+(-.5+u)*g+1,b=(-1-d)*p+(1.5+d)*A+.5*g,y=d*p-d*A;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+M*a[c+T]+b*a[l+T]+y*a[f+T];return r}},_l=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},yl=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ml=class extends Es{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),A=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*A+a[l+p]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let A=a[c+g],p=a[l+g],m=d*u+g*2,M=f[m],b=f[m+1],y=e*u+g*2,T=h[y],S=h[y+1],v=p0(n,t,M,T,s);r[g]=gd(v,A,b,S,p)}return r}};function gd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function d0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function p0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=gd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=d0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yo(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break;case dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yo(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yo(this.settings)&&(Sf(this.settings.inTangents,e),Sf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&im(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$o,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let A=t[f+g];if(A!==t[u+g]||A!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=ol;var Cs=class extends oi{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ra;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};wl.prototype.ValueTypeName="color";var Sl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Sl.prototype.ValueTypeName="number";var bl=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},eo=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends oi{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ra;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Tl.prototype.ValueTypeName="vector";var jo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var El=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new El,Wr=class{constructor(e){this.manager=e!==void 0?e:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,Cl=class extends Wr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Dr.get(a);f===void 0&&(f=[],Dr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Nr("img");function l(){h(),t&&t(this);let f=Dr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),jo.remove(`image:${e}`);let u=Dr.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var to=class extends Wr{constructor(e){super(e)}load(e,t,n,s){let r=new On,a=new Cl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Zo=new N,Jo=new fn,Fi=new N,no=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,Jo,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zo,Jo,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new N,Tf=new Ve,Ef=new Ve,Un=class extends no{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Ef),t.subVectors(Ef,Tf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var os=class extends no{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ir=-90,Br=1,Xr=class extends ti{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Ir,Br,e,t);s.layers=this.layers,this.add(s);let r=new Un(Ir,Br,e,t);r.layers=this.layers,this.add(r);let a=new Un(Ir,Br,e,t);a.layers=this.layers,this.add(a);let o=new Un(Ir,Br,e,t);o.layers=this.layers,this.add(o);let l=new Un(Ir,Br,e,t);l.layers=this.layers,this.add(l);let c=new Un(Ir,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Pl=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",m0=new RegExp("["+Kh+"]","g"),jh="[^"+Kh+"]",g0="[^"+Kh.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",jh),A0=/(WCOD+)?/.source.replace("WCOD",g0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),y0=new RegExp("^"+v0+A0+x0+_0+"$"),M0=["material","materials","bones","map"],yh=class{constructor(e,t,n){let s=n||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},an=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=yh;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);var Mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function eu(i,e,t,n){let s=w0(n);switch(t){case kh:return i*e;case $r:return i*e/s.components*s.byteLength;case Ul:return i*e/s.components*s.byteLength;case Ds:return i*e*2/s.components*s.byteLength;case Ol:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case Pi:return i*e*4/s.components*s.byteLength;case zl:return i*e*4/s.components*s.byteLength;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Hl:return Math.max(i,16)*Math.max(e,8)/4;case kl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case Wl:case Xl:case ql:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:case ho:case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hc:case uc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uo:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(i){switch(i){case li:case Nh:return{byteLength:1,components:1};case Jr:case Uh:case Ci:return{byteLength:2,components:1};case Fl:case Nl:return{byteLength:2,components:4};case ci:case Ll:case Ai:return{byteLength:4,components:1};case Oh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function R0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],A=f[d];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++u,f[u]=A)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let A=f[d];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,_v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Dv=`uniform sampler2D t2D;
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
}`,Bv=`uniform float backgroundBlurriness;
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
}`,Fv=`uniform samplerCube tCube;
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
}`,Ov=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Qv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Zv=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,$v=`#define NORMAL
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
}`,Kv=`#define PHONG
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
}`,jv=`#define PHONG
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
}`,eA=`#define STANDARD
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
}`,tA=`#define STANDARD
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
}`,nA=`#define TOON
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
}`,iA=`#define TOON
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
}`,sA=`uniform float size;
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
}`,rA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,oA=`uniform vec3 color;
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
}`,lA=`uniform float rotation;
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
}`,cA=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:D0,alphahash_pars_fragment:I0,alphamap_fragment:B0,alphamap_pars_fragment:L0,alphatest_fragment:F0,alphatest_pars_fragment:N0,aomap_fragment:U0,aomap_pars_fragment:O0,batching_pars_vertex:z0,batching_vertex:k0,begin_vertex:G0,beginnormal_vertex:V0,bsdfs:H0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:Z0,color_fragment:J0,color_pars_fragment:$0,color_pars_vertex:K0,color_vertex:j0,common:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:Ag,lights_lambert_fragment:xg,lights_lambert_pars_fragment:_g,lights_pars_begin:yg,lights_toon_fragment:wg,lights_toon_pars_fragment:Sg,lights_phong_fragment:bg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Rg,lights_fragment_end:Dg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Og,map_particle_fragment:zg,map_particle_pars_fragment:kg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:Qg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Zg,normal_pars_fragment:Jg,normal_pars_vertex:$g,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:ev,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:av,project_vertex:ov,dithering_fragment:lv,dithering_pars_fragment:cv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:dv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:vv,skinning_vertex:Av,skinnormal_vertex:xv,specularmap_fragment:_v,specularmap_pars_fragment:yv,tonemapping_fragment:Mv,tonemapping_pars_fragment:wv,transmission_fragment:Sv,transmission_pars_fragment:bv,uv_pars_fragment:Tv,uv_pars_vertex:Ev,uv_vertex:Cv,worldpos_vertex:Pv,background_vert:Rv,background_frag:Dv,backgroundCube_vert:Iv,backgroundCube_frag:Bv,cube_vert:Lv,cube_frag:Fv,depth_vert:Nv,depth_frag:Uv,distance_vert:Ov,distance_frag:zv,equirect_vert:kv,equirect_frag:Gv,linedashed_vert:Vv,linedashed_frag:Hv,meshbasic_vert:Wv,meshbasic_frag:Xv,meshlambert_vert:Qv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:Zv,meshnormal_vert:Jv,meshnormal_frag:$v,meshphong_vert:Kv,meshphong_frag:jv,meshphysical_vert:eA,meshphysical_frag:tA,meshtoon_vert:nA,meshtoon_frag:iA,points_vert:sA,points_frag:rA,shadow_vert:aA,shadow_frag:oA,sprite_vert:lA,sprite_frag:cA},ct={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Wi={basic:{uniforms:zn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:zn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:zn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:zn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:zn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:zn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:zn([ct.points,ct.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:zn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:zn([ct.common,ct.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:zn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:zn([ct.sprite,ct.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:zn([ct.common,ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:zn([ct.lights,ct.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Wi.physical={uniforms:zn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var gc={r:0,b:0,g:0},hA=new Vt,kd=new Gt;kd.set(-1,0,0,0,1,0,0,0,1);function uA(i,e,t,n,s,r){let a=new Ct(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let y=M.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(M){let b=!1,y=d(M);y===null?p(a,o):y&&y.isColor&&(p(y,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(M,b){let y=d(b);y&&y.isCubeTexture?(c===void 0&&(c=new Ut(new ri(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:ar(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hA.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kd),c.material.toneMapped=jt.getTransfer(y.colorSpace)!==tn,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ut(new Yt(2,2),new bt({name:"BackgroundMaterial",uniforms:ar(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=jt.getTransfer(y.colorSpace)!==tn,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,b){M.getRGB(gc,$h(i)),t.buffers.color.setClear(gc.r,gc.g,gc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:g,addToRenderList:A,dispose:m}}function fA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(O,U,R,P,W){let j=!1,Z=f(O,P,R,U);r!==Z&&(r=Z,c(r.object)),j=d(O,P,R,W),j&&g(O,P,R,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(O,U,R,P),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function f(O,U,R,P){let W=P.wireframe===!0,j=n[U.id];j===void 0&&(j={},n[U.id]=j);let Z=O.isInstancedMesh===!0?O.id:0,oe=j[Z];oe===void 0&&(oe={},j[Z]=oe);let $=oe[R.id];$===void 0&&($={},oe[R.id]=$);let re=$[W];return re===void 0&&(re=u(l()),$[W]=re),re}function u(O){let U=[],R=[],P=[];for(let W=0;W<t;W++)U[W]=0,R[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:R,attributeDivisors:P,object:O,attributes:{},index:null}}function d(O,U,R,P){let W=r.attributes,j=U.attributes,Z=0,oe=R.getAttributes();for(let $ in oe)if(oe[$].location>=0){let de=W[$],ve=j[$];if(ve===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(ve=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(ve=O.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function g(O,U,R,P){let W={},j=U.attributes,Z=0,oe=R.getAttributes();for(let $ in oe)if(oe[$].location>=0){let de=j[$];de===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(de=O.instanceColor));let ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),W[$]=ve,Z++}r.attributes=W,r.attributesNum=Z,r.index=P}function A(){let O=r.newAttributes;for(let U=0,R=O.length;U<R;U++)O[U]=0}function p(O){m(O,0)}function m(O,U){let R=r.newAttributes,P=r.enabledAttributes,W=r.attributeDivisors;R[O]=1,P[O]===0&&(i.enableVertexAttribArray(O),P[O]=1),W[O]!==U&&(i.vertexAttribDivisor(O,U),W[O]=U)}function M(){let O=r.newAttributes,U=r.enabledAttributes;for(let R=0,P=U.length;R<P;R++)U[R]!==O[R]&&(i.disableVertexAttribArray(R),U[R]=0)}function b(O,U,R,P,W,j,Z){Z===!0?i.vertexAttribIPointer(O,U,R,W,j):i.vertexAttribPointer(O,U,R,P,W,j)}function y(O,U,R,P){A();let W=P.attributes,j=R.getAttributes(),Z=U.defaultAttributeValues;for(let oe in j){let $=j[oe];if($.location>=0){let re=W[oe];if(re===void 0&&(oe==="instanceMatrix"&&O.instanceMatrix&&(re=O.instanceMatrix),oe==="instanceColor"&&O.instanceColor&&(re=O.instanceColor)),re!==void 0){let de=re.normalized,ve=re.itemSize,He=e.get(re);if(He===void 0)continue;let ee=He.buffer,We=He.type,Oe=He.bytesPerElement,Je=We===i.INT||We===i.UNSIGNED_INT||re.gpuType===Ll;if(re.isInterleavedBufferAttribute){let ue=re.data,it=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,pt=re.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let mt=0;mt<$.locationSize;mt++)m($.location+mt,ue.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let mt=0;mt<$.locationSize;mt++)p($.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let mt=0;mt<$.locationSize;mt++)b($.location+mt,ve/$.locationSize,We,de,it*Oe,(pt+ve/$.locationSize*mt)*Oe,Je)}else{if(re.isInstancedBufferAttribute){for(let ue=0;ue<$.locationSize;ue++)m($.location+ue,re.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ue=0;ue<$.locationSize;ue++)p($.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ue=0;ue<$.locationSize;ue++)b($.location+ue,ve/$.locationSize,We,de,ve*Oe,ve/$.locationSize*ue*Oe,Je)}}else if(Z!==void 0){let de=Z[oe];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv($.location,de);break;case 3:i.vertexAttrib3fv($.location,de);break;case 4:i.vertexAttrib4fv($.location,de);break;default:i.vertexAttrib1fv($.location,de)}}}}M()}function T(){I();for(let O in n){let U=n[O];for(let R in U){let P=U[R];for(let W in P){let j=P[W];for(let Z in j)h(j[Z].object),delete j[Z];delete P[W]}}delete n[O]}}function S(O){if(n[O.id]===void 0)return;let U=n[O.id];for(let R in U){let P=U[R];for(let W in P){let j=P[W];for(let Z in j)h(j[Z].object),delete j[Z];delete P[W]}}delete n[O.id]}function v(O){for(let U in n){let R=n[U];for(let P in R){let W=R[P];if(W[O.id]===void 0)continue;let j=W[O.id];for(let Z in j)h(j[Z].object),delete j[Z];delete W[O.id]}}}function _(O){for(let U in n){let R=n[U],P=O.isInstancedMesh===!0?O.id:0,W=R[P];if(W!==void 0){for(let j in W){let Z=W[j];for(let oe in Z)h(Z[oe].object),delete Z[oe];delete W[j]}delete R[P],Object.keys(R).length===0&&delete n[U]}}}function I(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:A,enableAttribute:p,disableUnusedAttributes:M}}function dA(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pA(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Pi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==li&&v!==Ai&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:S}}function mA(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ti,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,A=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,b=M*4,y=m.clippingState||null;l.value=y,y=h(g,u,b,d);for(let T=0;T!==b;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let A=f!==null?f.length:0,p=null;if(A!==0){if(p=l.value,g!==!0||p===null){let m=d+A*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=d;b!==A;++b,y+=4)a.copy(f[b]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,p}}var go=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:er});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=xn),new Xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ad=256,gA=3,vA=20,Gd=256,Vd=16,AA=3,xA=new N,_A=new Ct,Ac=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new Ut(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=xA}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(_A));let p=new Xr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=A,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ad,Yh(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Zr?this._setSize(e.image.length===0?Ad:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xd(e,!1,!1),n=Math.log2(e)-gA;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ir||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yA(),this._integrationMaterial=MA());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-AA)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xd(i,e,t){return new go(i,{minFilter:Xn,generateMipmaps:e,type:Ci,colorSpace:Da,depthBuffer:t})}function vo(i,e,t){return new bt({name:i,uniforms:e,vertexShader:Qt.cube_vert,fragmentShader:t,side:Wn,blending:er,depthTest:!1,depthWrite:!1})}function yA(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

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
	`)}function MA(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vd}},`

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
	`)}function wA(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vA}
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
	`)}function _d(){return vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yd(){return vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function SA(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Dl||d===Il)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let A=new go(g.height);return A.fromEquirectangularTexture(i,u),e.set(u,A),u.addEventListener("dispose",c),o(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Dl||d===Il,A=d===ir||d===Zr;if(g||A){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ac(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||A&&M&&l(M)?(n===null&&(n=new Ac(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Dl?u.mapping=ir:d===Il&&(u.mapping=Zr),u}function l(u){let d=0,g=6;for(let A=0;A<g;A++)u[A]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function bA(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ba("WebGLRenderer: "+n+" extension not supported."),s}}}function TA(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let A=r.get(g);A&&(e.remove(A),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function h(g){let A=g.attributes;for(let p in A)e.update(A[p],i.ARRAY_BUFFER)}function f(g){let A=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=A!==null?A.array.length:p.array.length/3-1,b=p.count>=65535?Oa:Ua,y=new b(Math.ceil(M/3)*6,1),T=y.array;if(A!==null){let v=A.array;m=A.version;for(let _=0,I=0;_<M;_+=3){let D=v[_+0],O=v[_+1],U=v[_+2];T[I++]=D,T[I++]=O,T[I++]=O,T[I++]=U,T[I++]=U,T[I++]=D}}else{m=p.version;for(let v=0,_=0;v<M;v+=3){let I=v+0,D=v+1,O=v+2;T[_++]=I,T[_++]=D,T[_++]=D,T[_++]=O,T[_++]=O,T[_++]=I}}y.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,y)}function u(g){let A=r.get(g);if(A){let p=g.index;p!==null&&A.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let A=s[g].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function EA(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let A=0;for(let p=0;p<d;p++)A+=u[p];t.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function CA(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function PA(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),A===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*f),v=new La(S,y,T,f);v.type=Ai,v.needsUpdate=!0;let _=b*4;for(let D=0;D<f;D++){let O=p[D],U=m[D],R=M[D],P=y*T*4*D;for(let W=0;W<O.count;W++){let j=W*_;d===!0&&(s.fromBufferAttribute(O,W),S[P+j+0]=s.x,S[P+j+1]=s.y,S[P+j+2]=s.z,S[P+j+3]=0),g===!0&&(s.fromBufferAttribute(U,W),S[P+j+4]=s.x,S[P+j+5]=s.y,S[P+j+6]=s.z,S[P+j+7]=0),A===!0&&(s.fromBufferAttribute(R,W),S[P+j+8]=s.x,S[P+j+9]=s.y,S[P+j+10]=s.z,S[P+j+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Ve(y,T)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function RA(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var DA={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Dh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function IA(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Kt;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let f=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ut(h,f),d=new os(-1,1,1,-1,0,1),g=null,A=null,p=!1,m,M=null,b=[],y=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),l!==null&&l.setSize(T,S);for(let v=0;v<b.length;v++){let _=b[v];_.setSize&&_.setSize(T,S)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;let S=a.width,v=a.height;b.length>0&&o===null&&(o=new _n(S,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new _n(S,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&b.some(I=>I.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new Ei(S,v),r===!0&&(c.format=cs,c.type=sr)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let I=0;I<b.length;I++){let D=b[I];D.setSize&&D.setSize(S,v),_&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===Vi&&b.length===0)return!1;if(M=S,S!==null){let v=S.width,_=S.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Vi,!0},this.hasRenderPass=function(){return y},this.end=function(T,S){T.toneMapping=m,p=!0;let v=a,_=o;for(let I=0;I<b.length;I++){let D=b[I];D.enabled!==!1&&(D.render(T,_,v,S),D.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(g!==T.outputColorSpace||A!==T.toneMapping){g=T.outputColorSpace,A=T.toneMapping,f.defines={},jt.getTransfer(g)===tn&&(f.defines.SRGB_TRANSFER="");let I=DA[A];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(M),T.render(u,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Hd=new On,Wd=new Ei(1,1),Xd=new Ga(1),Qd=new La,qd=new hl,Yd=new ka,Md=[],wd=[],Sd=new Float32Array(16),bd=new Float32Array(9),Td=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function BA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function LA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function FA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function NA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function UA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Td.set(n),i.uniformMatrix2fv(this.addr,!1,Td),En(t,n)}}function OA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),En(t,n)}}function zA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Sd.set(n),i.uniformMatrix4fv(this.addr,!1,Sd),En(t,n)}}function kA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function GA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function VA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function HA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function WA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function XA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function QA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function qA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function yc(i){return i.version===0&&(i.compareFunction=Wh,i.needsUpdate=!0),i}function YA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(Wd):r=Hd,t.setTexture2D(e||r,s)}function ZA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qd,s)}function JA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(Xd):r=Yd,t.setTextureCube(e||r,s)}function $A(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qd,s)}function KA(i){switch(i){case 5126:return BA;case 35664:return LA;case 35665:return FA;case 35666:return NA;case 35674:return UA;case 35675:return OA;case 35676:return zA;case 5124:case 35670:return kA;case 35667:case 35671:return GA;case 35668:case 35672:return VA;case 35669:case 35673:return HA;case 5125:return WA;case 36294:return XA;case 36295:return QA;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return YA;case 35679:case 36299:case 36307:return ZA;case 35680:case 36300:case 36308:case 36293:return JA;case 36289:case 36303:case 36311:case 36292:return $A}}function jA(i,e){i.uniform1fv(this.addr,e)}function ex(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function tx(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function nx(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function ix(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sx(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rx(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ax(i,e){i.uniform1iv(this.addr,e)}function ox(i,e){i.uniform2iv(this.addr,e)}function lx(i,e){i.uniform3iv(this.addr,e)}function cx(i,e){i.uniform4iv(this.addr,e)}function hx(i,e){i.uniform1uiv(this.addr,e)}function ux(i,e){i.uniform2uiv(this.addr,e)}function fx(i,e){i.uniform3uiv(this.addr,e)}function dx(i,e){i.uniform4uiv(this.addr,e)}function px(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yc(Wd):a=Hd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function mx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qd,r[a])}function gx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yc(Xd):a=Yd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qd,r[a])}function Ax(i){switch(i){case 5126:return jA;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return vx}}var iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=KA(t.type)}},su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Ed(i,e){i.seq.push(e),i.map[e.id]=e}function xx(i,e,t){let n=i.name,s=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),a=tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ed(t,c===void 0?new iu(o,i,e):new su(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ru(o),Ed(t,f)),t=f}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);xx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Cd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _x=37297,yx=0;function Mx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pd=new Gt;function wx(i){jt._getMatrix(Pd,jt.workingColorSpace,i);let e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(jt.getTransfer(i)){case Ia:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Mx(i.getShaderSource(e),o)}else return r}function Sx(i,e){let t=wx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bx={[Ch]:"Linear",[Ph]:"Reinhard",[Rh]:"Cineon",[Dh]:"ACESFilmic",[Bh]:"AgX",[Lh]:"Neutral",[Ih]:"Custom"};function Tx(i,e){let t=bx[e];return t===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vc=new N;function Ex(){jt.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Px(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function mo(i){return i!==""}function Dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(i){return i.replace(Dx,Ix)}function Ix(i,e){let t=Qt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return au(t)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(Bx,Lx)}function Lx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ld(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Fx={[io]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function Nx(i){return Fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ux={[Zr]:"ENVMAP_MODE_REFRACTION"};function Ox(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zx={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[qf]:"ENVMAP_BLENDING_ADD"};function kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Nx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ox(t),f=kx(t),u=Cx(t),d=Px(r),g=s.createProgram(),A,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(mo).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(A=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Qt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Sx("linearToOutputTexel",t.outputColorSpace),Ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=au(a),a=Dd(a,t),a=Id(a,t),o=au(o),o=Dd(o,t),o=Id(o,t),a=Bd(a),o=Bd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+A+a,b=m+p+o,y=Cd(s,s.VERTEX_SHADER,M),T=Cd(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(T)||"",P=O.trim(),W=U.trim(),j=R.trim(),Z=!0,oe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let $=Rd(s,y,"vertex"),re=Rd(s,T,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+$+`
`+re)}else P!==""?Nt("WebGLProgram: Program Info Log:",P):(W===""||j==="")&&(oe=!1);oe&&(D.diagnostics={runnable:Z,programLog:P,vertexShader:{log:W,prefix:A},fragmentShader:{log:j,prefix:p}})}s.deleteShader(y),s.deleteShader(T),v=new Kr(s,g),_=Rx(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,_x)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var Vx=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lu(e),t.set(e,n)),n}},lu=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};function Hx(i){return i===Ds||i===ho||i===uo}function Wx(i,e,t,n,s,r){let a=new Fa,o=new ou,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,_,I,D,O,U){let R=D.fog,P=O.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Z=e.get(v.envMap||W,j),oe=u[v.type],$=n.precision;v.precision!==null&&($=n.getMaxPrecision(v.precision),$!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let re=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,de=re!==void 0?re.length:0,ve=0;P.morphAttributes.position!==void 0&&(ve=1),P.morphAttributes.normal!==void 0&&(ve=2),P.morphAttributes.color!==void 0&&(ve=3);let He,ee,We,Oe;if(oe){let E=Wi[oe];He=E.vertexShader,ee=E.fragmentShader}else{He=v.vertexShader,ee=v.fragmentShader;let E=o.getVertexShaderStage(v),te=o.getFragmentShaderStage(v);o.update(v,E,te),We=E.id,Oe=te.id}let Je=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),it=O.isInstancedMesh===!0,pt=O.isBatchedMesh===!0,mt=!!v.map,ft=!!v.matcap,ie=!!Z,Y=ie&&Z.isPMREMTexture===!0,ne=!!v.aoMap,ae=!!v.lightMap,De=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,ot=!!v.displacementMap,Ke=!!v.emissiveMap,_t=!!v.metalnessMap,Xe=!!v.roughnessMap,ht=v.anisotropy>0,F=v.clearcoat>0,Ft=v.diffuseRoughness>0,st=v.dispersion>0,yt=v.retroreflectivity>0,ze=v.iridescence>0,zt=v.sheen>0,ut=v.transmission>0,at=ht&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,w=F&&!!v.clearcoatNormalMap,J=F&&!!v.clearcoatRoughnessMap,we=Ft&&!!v.diffuseRoughnessMap,pe=ze&&!!v.iridescenceMap,ke=ze&&!!v.iridescenceThicknessMap,Ce=zt&&!!v.sheenColorMap,se=zt&&!!v.sheenRoughnessMap,he=!!v.specularMap,Be=!!v.specularColorMap,z=!!v.specularIntensityMap,ge=ut&&!!v.transmissionMap,ce=ut&&!!v.thicknessMap,$e=!!v.gradientMap,Se=!!v.alphaMap,Qe=v.alphaTest>0,At=!!v.alphaHash,Lt=!!v.extensions,Ie=Vi;v.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let lt=Y?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Tt={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:He,fragmentShader:ee,defines:v.defines,customVertexShaderID:We,customFragmentShaderID:Oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:pt,batchingColor:pt&&O._colorsTexture!==null,instancing:it,instancingColor:it&&O.instanceColor!==null,instancingMorph:it&&O.morphTexture!==null,outputColorSpace:Je===null?i.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:mt,matcap:ft,envMap:ie,envMapMode:ie&&Z.mapping,envMapPMREM:Y,envMapMaxLod:Y?lt.length-1:null,envMapSize:Y?lt[0].width:null,aoMap:ne,lightMap:ae,bumpMap:De,normalMap:_e,displacementMap:ot,emissiveMap:Ke,normalMapObjectSpace:_e&&v.normalMapType===Jf,normalMapTangentSpace:_e&&v.normalMapType===Vh,packedNormalMap:_e&&v.normalMapType===Vh&&Hx(v.normalMap.format),metalnessMap:_t,roughnessMap:Xe,anisotropy:ht,anisotropyMap:at,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:Ft,diffuseRoughnessMap:we,dispersion:st,retroreflection:yt,iridescence:ze,iridescenceMap:pe,iridescenceThicknessMap:ke,sheen:zt,sheenColorMap:Ce,sheenRoughnessMap:se,specularMap:he,specularColorMap:Be,specularIntensityMap:z,transmission:ut,transmissionMap:ge,thicknessMap:ce,gradientMap:$e,opaque:v.transparent===!1&&v.blending===qr&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Qe,alphaHash:At,combine:v.combine,mapUv:mt&&d(v.map.channel),aoMapUv:ne&&d(v.aoMap.channel),lightMapUv:ae&&d(v.lightMap.channel),bumpMapUv:De&&d(v.bumpMap.channel),normalMapUv:_e&&d(v.normalMap.channel),displacementMapUv:ot&&d(v.displacementMap.channel),emissiveMapUv:Ke&&d(v.emissiveMap.channel),metalnessMapUv:_t&&d(v.metalnessMap.channel),roughnessMapUv:Xe&&d(v.roughnessMap.channel),anisotropyMapUv:at&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(v.sheenRoughnessMap.channel),specularMapUv:he&&d(v.specularMap.channel),specularColorMapUv:Be&&d(v.specularColorMap.channel),specularIntensityMapUv:z&&d(v.specularIntensityMap.channel),transmissionMapUv:ge&&d(v.transmissionMap.channel),thicknessMapUv:ce&&d(v.thicknessMap.channel),alphaMapUv:Se&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_e||ht),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!P.attributes.uv&&(mt||Se),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ve,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:U.filter(E=>E.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:mt&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===tn,decodeVideoTextureEmissive:Ke&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===tn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nn,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function A(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)_.push(I),_.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(_,v),m(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function p(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function m(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let _=u[v.type],I;if(_){let D=Wi[_];I=md.clone(D.uniforms)}else I=v.uniforms;return I}function b(v,_){let I=h.get(_);return I!==void 0?++I.usedTimes:(I=new Gx(i,_,v,s),c.push(I),h.set(_,I)),I}function y(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:M,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:S}}function Xx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,A,p,m){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:p,group:m},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=a(u),M.groupOrder=A,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function l(u,d,g,A,p,m,M){M.reversedDepth===!0&&(p=-p);let b=o(u,d,g,A,p,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(u,d,g,A,p,m){let M=o(u,d,g,A,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||Qx),n.length>1&&n.sort(d||Fd),s.length>1&&s.sort(d||Fd)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function qx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Nd,i.set(n,[a])):s>=r.length?(a=new Nd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ct};break;case"SpotLight":t={position:new N,direction:new N,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Jx=0;function $x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kx(i){let e=new Yx,t=Zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Vt,a=new Vt;function o(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,A=0,p=0,m=0,M=0,b=0,y=0,T=0,S=0,v=0,_=0,I=0,D=0;c.sort($x);for(let U=0,R=c.length;U<R;U++){let P=c[U],W=P.color,j=P.intensity,Z=P.distance,oe=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ds?oe=P.shadow.map.texture:oe=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=W.r*j,f+=W.g*j,u+=W.b*j;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],j);D++}else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,de=t.get(P);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=de,n.sunShadowMap[g]=oe;let ve=re.getViewportCount();for(let He=0;He<ve;He++)n.sunShadowMatrix[A+He]=re.getMatrix(He),n.sunShadowCascade[A+He]=re._cascadeData[He];A+=ve,g++}n.sun[d]=$,d++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,de=t.get(P);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,n.directionalShadow[p]=de,n.directionalShadowMap[p]=oe,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=$,p++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(W).multiplyScalar(j),$.distance=Z,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[M]=$;let re=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,re.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[M]=re.matrix,P.castShadow){let de=t.get(P);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,n.spotShadow[M]=de,n.spotShadowMap[M]=oe,v++}M++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(W).multiplyScalar(j),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=$,b++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let re=P.shadow,de=t.get(P);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,de.shadowCameraNear=re.camera.near,de.shadowCameraFar=re.camera.far,n.pointShadow[m]=de,n.pointShadowMap[m]=oe,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=$,m++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(j),$.groundColor.copy(P.groundColor).multiplyScalar(j),n.hemi[y]=$,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let O=n.hash;(O.sunLength!==d||O.directionalLength!==p||O.pointLength!==m||O.spotLength!==M||O.rectAreaLength!==b||O.hemiLength!==y||O.numSunShadows!==g||O.numDirectionalShadows!==T||O.numPointShadows!==S||O.numSpotShadows!==v||O.numSpotMaps!==_||O.numLightProbes!==D)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=b,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=D,O.sunLength=d,O.directionalLength=p,O.pointLength=m,O.spotLength=M,O.rectAreaLength=b,O.hemiLength=y,O.numSunShadows=g,O.numDirectionalShadows=T,O.numPointShadows=S,O.numSpotShadows=v,O.numSpotMaps=_,O.numLightProbes=D,n.version=Jx++)}function l(c,h){let f=0,u=0,d=0,g=0,A=0,p=0,m=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let y=c[M];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=n.rectArea[A];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),A++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Ud(i){let e=new Kx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ud(i),e.set(s,[o])):r>=a.length?(o=new Ud(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,n1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],i1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Od=new Vt,po=new N,nu=new N;function s1(i,e,t){let n=new qs,s=new Ve,r=new Ve,a=new Rt,o=new vl,l=new Al,c={},h=t.maxTextureSize,f={[Rs]:Wn,[Wn]:Rs,[nn]:nn},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:e1,fragmentShader:t1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ut(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let m=this.type;this.render=function(S,v,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Rf&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let I=i.getRenderTarget(),D=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),U=i.state;U.setBlending(er),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let R=m!==this.type;R&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=S.length;P<W;P++){let j=S[P],Z=j.shadow;if(Z===void 0){Nt("WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let oe=Z.getFrameExtents();s.multiply(oe),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,Z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=$,Z.map===null||R===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Qr){if(j.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new _n(s.x,s.y,{format:Ds,type:Ci,minFilter:xn,magFilter:xn,generateMipmaps:!1}),Z.map.texture.name=j.name+".shadowMap",Z.map.depthTexture=new Ei(s.x,s.y,Ai),Z.map.depthTexture.name=j.name+".shadowMapDepth",Z.map.depthTexture.format=is,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=In,Z.map.depthTexture.magFilter=In}else j.isPointLight?(Z.map=new go(s.x),Z.map.depthTexture=new Ga(s.x,ci)):(Z.map=new _n(s.x,s.y),Z.map.depthTexture=new Ei(s.x,s.y,ci)),Z.map.depthTexture.name=j.name+".shadowMap",Z.map.depthTexture.format=is,this.type===io?(Z.map.depthTexture.compareFunction=$?Hh:fo,Z.map.depthTexture.minFilter=xn,Z.map.depthTexture.magFilter=xn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=In,Z.map.depthTexture.magFilter=In);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let re=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();j.isPointLight!==!0&&Z.updateMatrices(j,_);let de=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:_.layers;for(let ve=0;ve<re;ve++){let He=Z.getCamera(ve);if(j.isPointLight){let ee=Z.camera,We=Z.matrix,Oe=j.distance||ee.far;Oe!==ee.far&&(ee.far=Oe,ee.updateProjectionMatrix()),po.setFromMatrixPosition(j.matrixWorld),ee.position.copy(po),nu.copy(ee.position),nu.add(n1[ve]),ee.up.copy(i1[ve]),ee.lookAt(nu),ee.updateMatrixWorld(),We.makeTranslation(-po.x,-po.y,-po.z),Od.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Od,ee.coordinateSystem,ee.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(Z.map),i.clear());let ee=Z.getViewport(ve);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),U.viewport(a)}n=Z.getFrustum(ve),y(v,_,He,j,de,this.type)}Z.isPointLightShadow!==!0&&this.type===Qr&&M(Z,_),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,D,O)};function M(S,v){let _=e.update(A);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:Ds,type:Ci}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,_,u,A,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,_,d,A,null)}function b(S,v,_,I){let D=null,O=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)D=O;else if(D=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=D.uuid,R=v.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let W=P[R];W===void 0&&(W=D.clone(),P[R]=W,v.addEventListener("dispose",T)),D=W}if(D.visible=v.visible,D.wireframe=v.wireframe,I===Qr?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:f[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,_.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let U=i.properties.get(D);U.light=_}return D}function y(S,v,_,I,D,O){if(S.visible===!1)return;if(S.layers.test(D)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===Qr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let P=e.update(S),W=S.material;if(Array.isArray(W)){let j=P.groups;for(let Z=0,oe=j.length;Z<oe;Z++){let $=j[Z],re=W[$.materialIndex];if(re&&re.visible){let de=b(S,re,I,O);S.onBeforeShadow(i,S,v,_,P,de,$),i.renderBufferDirect(_,null,P,de,S,$),S.onAfterShadow(i,S,v,_,P,de,$)}}}else if(W.visible){let j=b(S,W,I,O);S.onBeforeShadow(i,S,v,_,P,j,null),i.renderBufferDirect(_,null,P,j,S,null),S.onAfterShadow(i,S,v,_,P,j,null)}}let R=S.children;for(let P=0,W=R.length;P<W;P++)y(R[P],v,_,I,D,O)}function T(S){S.target.removeEventListener("dispose",T);for(let _ in c){let I=c[_],D=S.target.uuid;D in I&&(I[D].dispose(),delete I[D])}}}function r1(i,e){function t(){let z=!1,ge=new Rt,ce=null,$e=new Rt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!z&&(i.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){z=Se},setClear:function(Se,Qe,At,Lt,Ie){Ie===!0&&(Se*=Lt,Qe*=Lt,At*=Lt),ge.set(Se,Qe,At,Lt),$e.equals(ge)===!1&&(i.clearColor(Se,Qe,At,Lt),$e.copy(ge))},reset:function(){z=!1,ce=null,$e.set(-1,0,0,0)}}}function n(){let z=!1,ge=!1,ce=null,$e=null,Se=null;return{setReversed:function(Qe){if(ge!==Qe){let At=e.get("EXT_clip_control");Qe?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ge=Qe;let Lt=Se;Se=null,this.setClear(Lt)}},getReversed:function(){return ge},setTest:function(Qe){Qe?ue(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Qe){ce!==Qe&&!z&&(i.depthMask(Qe),ce=Qe)},setFunc:function(Qe){if(ge&&(Qe=od[Qe]),$e!==Qe){switch(Qe){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$e=Qe}},setLocked:function(Qe){z=Qe},setClear:function(Qe){Se!==Qe&&(Se=Qe,ge&&(Qe=1-Qe),i.clearDepth(Qe))},reset:function(){z=!1,ce=null,$e=null,Se=null,ge=!1}}}function s(){let z=!1,ge=null,ce=null,$e=null,Se=null,Qe=null,At=null,Lt=null,Ie=null;return{setTest:function(lt){z||(lt?ue(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(lt){ge!==lt&&!z&&(i.stencilMask(lt),ge=lt)},setFunc:function(lt,Tt,E){(ce!==lt||$e!==Tt||Se!==E)&&(i.stencilFunc(lt,Tt,E),ce=lt,$e=Tt,Se=E)},setOp:function(lt,Tt,E){(Qe!==lt||At!==Tt||Lt!==E)&&(i.stencilOp(lt,Tt,E),Qe=lt,At=Tt,Lt=E)},setLocked:function(lt){z=lt},setClear:function(lt){Ie!==lt&&(i.clearStencil(lt),Ie=lt)},reset:function(){z=!1,ge=null,ce=null,$e=null,Se=null,Qe=null,At=null,Lt=null,Ie=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],A=null,p=!1,m=null,M=null,b=null,y=null,T=null,S=null,v=null,_=new Ct(0,0,0),I=0,D=!1,O=null,U=null,R=null,P=null,W=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,oe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=oe>=2);let re=null,de={},ve=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),ee=new Rt().fromArray(ve),We=new Rt().fromArray(He);function Oe(z,ge,ce,$e){let Se=new Uint8Array(4),Qe=i.createTexture();i.bindTexture(z,Qe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<ce;At++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,$e,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ge+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Qe}let Je={};Je[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Je[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Je[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Fr),De(!1),_e(wh),ue(i.CULL_FACE),ne(er);function ue(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function it(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function pt(z,ge){return u[z]!==ge?(i.bindFramebuffer(z,ge),u[z]=ge,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function mt(z,ge){let ce=g,$e=!1;if(z){ce=d.get(ge),ce===void 0&&(ce=[],d.set(ge,ce));let Se=z.textures;if(ce.length!==Se.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Qe=0,At=Se.length;Qe<At;Qe++)ce[Qe]=i.COLOR_ATTACHMENT0+Qe;ce.length=Se.length,$e=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,$e=!0);$e&&i.drawBuffers(ce)}function ft(z){return A!==z?(i.useProgram(z),A=z,!0):!1}let ie={[nr]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[If]:i.FUNC_REVERSE_SUBTRACT};ie[Rl]=i.MIN,ie[Bf]=i.MAX;let Y={[Lf]:i.ZERO,[ls]:i.ONE,[Ff]:i.SRC_COLOR,[Th]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[kf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(z,ge,ce,$e,Se,Qe,At,Lt,Ie,lt){if(z===er){p===!0&&(it(i.BLEND),p=!1);return}if(p===!1&&(ue(i.BLEND),p=!0),z!==tr){if(z!==m||lt!==D){if((M!==nr||T!==nr)&&(i.blendEquation(i.FUNC_ADD),M=nr,T=nr),lt)switch(z){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFunc(i.ONE,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",z);break}else switch(z){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sh:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",z);break}b=null,y=null,S=null,v=null,_.set(0,0,0),I=0,m=z,D=lt}return}Se=Se||ge,Qe=Qe||ce,At=At||$e,(ge!==M||Se!==T)&&(i.blendEquationSeparate(ie[ge],ie[Se]),M=ge,T=Se),(ce!==b||$e!==y||Qe!==S||At!==v)&&(i.blendFuncSeparate(Y[ce],Y[$e],Y[Qe],Y[At]),b=ce,y=$e,S=Qe,v=At),(Lt.equals(_)===!1||Ie!==I)&&(i.blendColor(Lt.r,Lt.g,Lt.b,Ie),_.copy(Lt),I=Ie),m=z,D=!1}function ae(z,ge){z.side===nn?it(i.CULL_FACE):ue(i.CULL_FACE);let ce=z.side===Wn;ge&&(ce=!ce),De(ce),z.blending===qr&&z.transparent===!1?ne(er):ne(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let $e=z.stencilWrite;o.setTest($e),$e&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ke(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(z){O!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),O=z)}function _e(z){z!==Cf?(ue(i.CULL_FACE),z!==U&&(z===wh?i.cullFace(i.BACK):z===Pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),U=z}function ot(z){z!==R&&(Z&&i.lineWidth(z),R=z)}function Ke(z,ge,ce){z?(ue(i.POLYGON_OFFSET_FILL),(P!==ge||W!==ce)&&(P=ge,W=ce,a.getReversed()&&(ge=-ge,ce=-ce),i.polygonOffset(ge,ce))):it(i.POLYGON_OFFSET_FILL)}function _t(z){z?ue(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Xe(z){z===void 0&&(z=i.TEXTURE0+j-1),re!==z&&(i.activeTexture(z),re=z)}function ht(z,ge,ce){ce===void 0&&(re===null?ce=i.TEXTURE0+j-1:ce=re);let $e=de[ce];$e===void 0&&($e={type:void 0,texture:void 0},de[ce]=$e),($e.type!==z||$e.texture!==ge)&&(re!==ce&&(i.activeTexture(ce),re=ce),i.bindTexture(z,ge||Je[z]),$e.type=z,$e.texture=ge)}function F(){let z=de[re];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function yt(){try{i.texSubImage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function ze(){try{i.texSubImage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function at(){try{i.texStorage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function C(){try{i.texStorage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function w(){try{i.texImage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function J(){try{i.texImage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function we(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function pe(z,ge){f[z]!==ge&&(i.pixelStorei(z,ge),f[z]=ge)}function ke(z){ee.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ee.copy(z))}function Ce(z){We.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),We.copy(z))}function se(z,ge){let ce=c.get(ge);ce===void 0&&(ce=new WeakMap,c.set(ge,ce));let $e=ce.get(z);$e===void 0&&($e=i.getUniformBlockIndex(ge,z.name),i.uniformBlockBinding(ge,$e,$e),ce.set(z,$e))}function he(z,ge,ce){let Se=c.get(ge).get(z);l[Se]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},re=null,de={},u={},l={},d=new WeakMap,g=[],A=null,p=!1,m=null,M=null,b=null,y=null,T=null,S=null,v=null,_=new Ct(0,0,0),I=0,D=!1,O=null,U=null,R=null,P=null,W=null,ee.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:it,bindFramebuffer:pt,drawBuffers:mt,useProgram:ft,setBlending:ne,setMaterial:ae,setFlipSided:De,setCullFace:_e,setLineWidth:ot,setPolygonOffset:Ke,setScissorTest:_t,activeTexture:Xe,bindTexture:ht,unbindTexture:F,compressedTexImage2D:Ft,compressedTexImage3D:st,texImage2D:w,texImage3D:J,pixelStorei:pe,getParameter:we,updateUBOMapping:se,uniformBlockBinding:he,texStorage2D:at,texStorage3D:C,texSubImage2D:yt,texSubImage3D:ze,compressedTexSubImage2D:zt,compressedTexSubImage3D:ut,scissor:ke,viewport:Ce,reset:Be}}function a1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,A=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return p?new OffscreenCanvas(C,w):Nr("canvas")}function M(C,w,J){let we=1,pe=at(C);if((pe.width>J||pe.height>J)&&(we=J/Math.max(pe.width,pe.height)),we<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ke=Math.floor(we*pe.width),Ce=Math.floor(we*pe.height);u===void 0&&(u=m(ke,Ce));let se=w?m(ke,Ce):u;return se.width=ke,se.height=Ce,se.getContext("2d").drawImage(C,0,0,ke,Ce),Nt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ke+"x"+Ce+")."),se}else return"data"in C&&Nt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),C;return C}function b(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,J,we,pe,ke=!1){if(C!==null){if(i[C]!==void 0)return i[C];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ce;we&&(Ce=e.get("EXT_texture_norm16"),Ce||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===i.RED&&(J===i.FLOAT&&(se=i.R32F),J===i.HALF_FLOAT&&(se=i.R16F),J===i.UNSIGNED_BYTE&&(se=i.R8),J===i.UNSIGNED_SHORT&&Ce&&(se=Ce.R16_EXT),J===i.SHORT&&Ce&&(se=Ce.R16_SNORM_EXT)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.R8UI),J===i.UNSIGNED_SHORT&&(se=i.R16UI),J===i.UNSIGNED_INT&&(se=i.R32UI),J===i.BYTE&&(se=i.R8I),J===i.SHORT&&(se=i.R16I),J===i.INT&&(se=i.R32I)),w===i.RG&&(J===i.FLOAT&&(se=i.RG32F),J===i.HALF_FLOAT&&(se=i.RG16F),J===i.UNSIGNED_BYTE&&(se=i.RG8),J===i.UNSIGNED_SHORT&&Ce&&(se=Ce.RG16_EXT),J===i.SHORT&&Ce&&(se=Ce.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RG8UI),J===i.UNSIGNED_SHORT&&(se=i.RG16UI),J===i.UNSIGNED_INT&&(se=i.RG32UI),J===i.BYTE&&(se=i.RG8I),J===i.SHORT&&(se=i.RG16I),J===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RGB8UI),J===i.UNSIGNED_SHORT&&(se=i.RGB16UI),J===i.UNSIGNED_INT&&(se=i.RGB32UI),J===i.BYTE&&(se=i.RGB8I),J===i.SHORT&&(se=i.RGB16I),J===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),J===i.UNSIGNED_INT&&(se=i.RGBA32UI),J===i.BYTE&&(se=i.RGBA8I),J===i.SHORT&&(se=i.RGBA16I),J===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_SHORT&&Ce&&(se=Ce.RGB16_EXT),J===i.SHORT&&Ce&&(se=Ce.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){let he=ke?Ia:jt.getTransfer(pe);J===i.FLOAT&&(se=i.RGBA32F),J===i.HALF_FLOAT&&(se=i.RGBA16F),J===i.UNSIGNED_BYTE&&(se=he===tn?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ce&&(se=Ce.RGBA16_EXT),J===i.SHORT&&Ce&&(se=Ce.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(C,w){let J;return C?w===null||w===ci||w===sr?J=i.DEPTH24_STENCIL8:w===Ai?J=i.DEPTH32F_STENCIL8:w===Jr&&(J=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ci||w===sr?J=i.DEPTH_COMPONENT24:w===Ai?J=i.DEPTH_COMPONENT32F:w===Jr&&(J=i.DEPTH_COMPONENT16),J}function _(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function I(C){let w=new WeakRef(C);n.get(C).__ref=w,g.add(w),A.register(C,w,w)}function D(C){let w=n.get(C).__ref;w!==void 0&&(g.delete(w),A.unregister(w))}function O(C){R(C.target)}function U(C){P(C.target)}function R(C){C.removeEventListener("dispose",O),D(C),j(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function P(C){C.removeEventListener("dispose",U),D(C),oe(C)}function W(){for(let C of g){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):R(w))}g.clear(),f.clear()}function j(C){let w=n.get(C);if(w.__webglInit===void 0)return;let J=C.source,we=d.get(J);if(we){let pe=we[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&Z(C),Object.keys(we).length===0&&d.delete(J)}n.remove(C)}function Z(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let J=C.source,we=d.get(J);delete we[w.__cacheKey],a.memory.textures--}function oe(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&R(J),C.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(w.__webglFramebuffer[pe]))for(let ke=0;ke<w.__webglFramebuffer[pe].length;ke++)i.deleteFramebuffer(w.__webglFramebuffer[pe][ke]);else i.deleteFramebuffer(w.__webglFramebuffer[pe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[pe])}else{if(Array.isArray(w.__webglFramebuffer))for(let pe=0;pe<w.__webglFramebuffer.length;pe++)i.deleteFramebuffer(w.__webglFramebuffer[pe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pe=0;pe<w.__webglColorRenderbuffer.length;pe++)w.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[pe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let we=C.textures;for(let pe=0,ke=we.length;pe<ke;pe++){let Ce=n.get(we[pe]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(we[pe])}n.remove(C)}let $=0;function re(){$=0}function de(){return $}function ve(C){$=C}function He(){let C=$;return C>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function ee(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function We(C,w){let J=n.get(C);if(C.isVideoTexture&&zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let we=C.image;if(we===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(J,C,w);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function Oe(C,w){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){ae(J,C,w);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function Je(C,w){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){ae(J,C,w);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function ue(C,w){let J=n.get(C);if(C.version>0&&J.__version!==C.version){De(J,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let it={[Ss]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Xs]:i.MIRRORED_REPEAT},pt={[In]:i.NEAREST,[Yf]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},mt={[Kf]:i.NEVER,[Wh]:i.ALWAYS,[jf]:i.LESS,[fo]:i.LEQUAL,[ed]:i.EQUAL,[Hh]:i.GEQUAL,[td]:i.GREATER,[nd]:i.NOTEQUAL};function ft(C,w){if(w.type===Ai&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===Bl||w.magFilter===ro||w.magFilter===Xn||w.minFilter===xn||w.minFilter===Bl||w.minFilter===ro||w.minFilter===Xn)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,it[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,it[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,it[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pt[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pt[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,mt[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===In||w.minFilter!==ro&&w.minFilter!==Xn||w.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ie(C,w){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",O),I(w));let we=w.source,pe=d.get(we);pe===void 0&&(pe={},d.set(we,pe));let ke=ee(w);if(ke!==C.__cacheKey){pe[ke]===void 0&&(pe[ke]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),pe[ke].usedTimes++;let Ce=pe[C.__cacheKey];Ce!==void 0&&(pe[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&Z(w)),C.__cacheKey=ke,C.__webglTexture=pe[ke].texture}return J}function Y(C,w,J){return Math.floor(Math.floor(C/J)/w)}function ne(C,w,J,we){let ke=C.updateRanges;if(ke.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,we,w.data);else{ke.sort((z,ge)=>z.start-ge.start);let Ce=0;for(let z=1;z<ke.length;z++){let ge=ke[Ce],ce=ke[z],$e=ge.start+ge.count,Se=Y(ce.start,w.width,4),Qe=Y(ge.start,w.width,4);ce.start<=$e+1&&Se===Qe&&Y(ce.start+ce.count-1,w.width,4)===Se?ge.count=Math.max(ge.count,ce.start+ce.count-ge.start):(++Ce,ke[Ce]=ce)}ke.length=Ce+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let z=0,ge=ke.length;z<ge;z++){let ce=ke[z],$e=Math.floor(ce.start/4),Se=Math.ceil(ce.count/4),Qe=$e%w.width,At=Math.floor($e/w.width),Lt=Se,Ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,At),t.texSubImage2D(i.TEXTURE_2D,0,Qe,At,Lt,Ie,J,we,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function ae(C,w,J){let we=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(we=i.TEXTURE_3D);let pe=ie(C,w),ke=w.source;t.bindTexture(we,C.__webglTexture,i.TEXTURE0+J);let Ce=n.get(ke);if(ke.version!==Ce.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Ie=jt.getPrimaries(jt.workingColorSpace),lt=w.colorSpace===hs?null:jt.getPrimaries(w.colorSpace),Tt=w.colorSpace===hs||Ie===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let he=M(w.image,!1,s.maxTextureSize);he=ut(w,he);let Be=r.convert(w.format,w.colorSpace),z=r.convert(w.type),ge=S(w.internalFormat,Be,z,w.normalized,w.colorSpace,w.isVideoTexture);ft(we,w);let ce,$e=w.mipmaps,Se=w.isVideoTexture!==!0,Qe=Ce.__version===void 0||pe===!0,At=ke.dataReady,Lt=_(w,he);if(w.isDepthTexture)ge=v(w.format===cs,w.type),Qe&&(Se?t.texStorage2D(i.TEXTURE_2D,1,ge,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ge,he.width,he.height,0,Be,z,null));else if(w.isDataTexture)if($e.length>0){Se&&Qe&&t.texStorage2D(i.TEXTURE_2D,Lt,ge,$e[0].width,$e[0].height);for(let Ie=0,lt=$e.length;Ie<lt;Ie++)ce=$e[Ie],Se?At&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ce.width,ce.height,Be,z,ce.data):t.texImage2D(i.TEXTURE_2D,Ie,ge,ce.width,ce.height,0,Be,z,ce.data);w.generateMipmaps=!1}else Se?(Qe&&t.texStorage2D(i.TEXTURE_2D,Lt,ge,he.width,he.height),At&&ne(w,he,Be,z)):t.texImage2D(i.TEXTURE_2D,0,ge,he.width,he.height,0,Be,z,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,ge,$e[0].width,$e[0].height,he.depth);for(let Ie=0,lt=$e.length;Ie<lt;Ie++)if(ce=$e[Ie],w.format!==Pi)if(Be!==null)if(Se){if(At)if(w.layerUpdates.size>0){let Tt=eu(ce.width,ce.height,w.format,w.type);for(let E of w.layerUpdates){let te=ce.data.subarray(E*Tt/ce.data.BYTES_PER_ELEMENT,(E+1)*Tt/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,E,ce.width,ce.height,1,Be,te)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,ce.width,ce.height,he.depth,Be,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,ge,ce.width,ce.height,he.depth,0,ce.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?At&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,ce.width,ce.height,he.depth,Be,z,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,ge,ce.width,ce.height,he.depth,0,Be,z,ce.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Se&&Qe&&t.texStorage2D(i.TEXTURE_2D,Lt,ge,$e[0].width,$e[0].height);for(let Ie=0,lt=$e.length;Ie<lt;Ie++)ce=$e[Ie],w.format!==Pi?Be!==null?Se?At&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,ce.width,ce.height,Be,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,ge,ce.width,ce.height,0,ce.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?At&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ce.width,ce.height,Be,z,ce.data):t.texImage2D(i.TEXTURE_2D,Ie,ge,ce.width,ce.height,0,Be,z,ce.data)}else if(w.isDataArrayTexture)if(Se){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,ge,he.width,he.height,he.depth),At)if(w.layerUpdates.size>0){let Ie=eu(he.width,he.height,w.format,w.type);for(let lt of w.layerUpdates){let Tt=he.data.subarray(lt*Ie/he.data.BYTES_PER_ELEMENT,(lt+1)*Ie/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,he.width,he.height,1,Be,z,Tt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Be,z,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,he.width,he.height,he.depth,0,Be,z,he.data);else if(w.isData3DTexture)Se?(Qe&&t.texStorage3D(i.TEXTURE_3D,Lt,ge,he.width,he.height,he.depth),At&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Be,z,he.data)):t.texImage3D(i.TEXTURE_3D,0,ge,he.width,he.height,he.depth,0,Be,z,he.data);else if(w.isFramebufferTexture){if(Qe)if(Se)t.texStorage2D(i.TEXTURE_2D,Lt,ge,he.width,he.height);else{let Ie=he.width,lt=he.height;for(let Tt=0;Tt<Lt;Tt++)t.texImage2D(i.TEXTURE_2D,Tt,ge,Ie,lt,0,Be,z,null),Ie>>=1,lt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Ie=i.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),he.parentNode!==Ie){Ie.appendChild(he),f.add(w),Ie.onpaint=lt=>{let Tt=lt.changedElements;for(let E of f)Tt.includes(E.image)&&(E.needsUpdate=!0)},Ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let Tt=i.RGBA,E=i.RGBA,te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Tt,E,te,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if($e.length>0){if(Se&&Qe){let Ie=at($e[0]);t.texStorage2D(i.TEXTURE_2D,Lt,ge,Ie.width,Ie.height)}for(let Ie=0,lt=$e.length;Ie<lt;Ie++)ce=$e[Ie],Se?At&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,Be,z,ce):t.texImage2D(i.TEXTURE_2D,Ie,ge,Be,z,ce);w.generateMipmaps=!1}else if(Se){if(Qe){let Ie=at(he);t.texStorage2D(i.TEXTURE_2D,Lt,ge,Ie.width,Ie.height)}At&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,z,he)}else t.texImage2D(i.TEXTURE_2D,0,ge,Be,z,he);b(w)&&w.mipmapsAutoUpdate===!0&&y(we),Ce.__version=ke.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function De(C,w,J){if(w.image.length!==6)return;let we=ie(C,w),pe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let ke=n.get(pe);if(pe.version!==ke.__version||we===!0){t.activeTexture(i.TEXTURE0+J);let Ce=jt.getPrimaries(jt.workingColorSpace),se=w.colorSpace===hs?null:jt.getPrimaries(w.colorSpace),he=w.colorSpace===hs||Ce===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Be=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,ge=[];for(let E=0;E<6;E++)!Be&&!z?ge[E]=M(w.image[E],!0,s.maxCubemapSize):ge[E]=z?w.image[E].image:w.image[E],ge[E]=ut(w,ge[E]);let ce=ge[0],$e=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),Qe=S(w.internalFormat,$e,Se,w.normalized,w.colorSpace),At=w.isVideoTexture!==!0,Lt=ke.__version===void 0||we===!0,Ie=pe.dataReady,lt=_(w,ce);ft(i.TEXTURE_CUBE_MAP,w);let Tt;if(w.isDepthTexture){if(Qe=v(w.format===cs,w.type),Lt)if(At)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Qe,ce.width,ce.height);else for(let E=0;E<6;E++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Qe,ce.width,ce.height,0,$e,Se,null)}else if(Be){At&&Lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Qe,ce.width,ce.height);for(let E=0;E<6;E++){Tt=ge[E].mipmaps;for(let te=0;te<Tt.length;te++){let Q=Tt[te];w.format!==Pi?$e!==null?At?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,te,0,0,Q.width,Q.height,$e,Q.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,te,Qe,Q.width,Q.height,0,Q.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,te,0,0,Q.width,Q.height,$e,Se,Q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,te,Qe,Q.width,Q.height,0,$e,Se,Q.data)}}}else{if(Tt=w.mipmaps,At&&Lt){Tt.length>0&&lt++;let E=at(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Qe,E.width,E.height)}for(let E=0;E<6;E++)if(z){At?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,ge[E].width,ge[E].height,$e,Se,ge[E].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Qe,ge[E].width,ge[E].height,0,$e,Se,ge[E].data);for(let te=0;te<Tt.length;te++){let Ge=Tt[te].image[E].image;At?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,te+1,0,0,Ge.width,Ge.height,$e,Se,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,te+1,Qe,Ge.width,Ge.height,0,$e,Se,Ge.data)}}else{At?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,$e,Se,ge[E]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Qe,$e,Se,ge[E]);for(let te=0;te<Tt.length;te++){let Q=Tt[te];At?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,te+1,0,0,$e,Se,Q.image[E]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,te+1,Qe,$e,Se,Q.image[E])}}}b(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ke.__version=pe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function _e(C,w,J,we,pe,ke){let Ce=r.convert(J.format,J.colorSpace),se=r.convert(J.type),he=S(J.internalFormat,Ce,se,J.normalized,J.colorSpace),Be=n.get(w),z=n.get(J);if(z.__renderTarget=w,!Be.__hasExternalTextures){let ge=Math.max(1,w.width>>ke),ce=Math.max(1,w.height>>ke);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ke,he,ge,ce,w.depth,0,Ce,se,null):t.texImage2D(pe,ke,he,ge,ce,0,Ce,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ze(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,pe,z.__webglTexture,0,yt(w)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,pe,z.__webglTexture,ke),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let we=w.depthTexture,pe=we&&we.isDepthTexture?we.type:null,ke=v(w.stencilBuffer,pe),Ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ze(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(w),ke,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(w),ke,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ke,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{let we=w.textures;for(let pe=0;pe<we.length;pe++){let ke=we[pe],Ce=r.convert(ke.format,ke.colorSpace),se=r.convert(ke.type),he=S(ke.internalFormat,Ce,se,ke.normalized,ke.colorSpace);ze(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(w),he,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(w),he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(C,w,J){let we=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(w.depthTexture);pe.__renderTarget=w;let ke=we?w.depthTexture.image[0]:w.depthTexture.image;(!pe.__webglTexture||ke.width!==w.width||ke.height!==w.height)&&(ke.width=w.width,ke.height=w.height,w.depthTexture.needsUpdate=!0),we?ue(w.depthTexture,0):We(w.depthTexture,0);let Ce=pe.__webglTexture,se=yt(w),he=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Be=w.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===is)ze(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,he,Ce,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Be,he,Ce,0);else if(w.depthTexture.format===cs)ze(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,he,Ce,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Be,he,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(C){let w=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let we=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),we){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,we.removeEventListener("dispose",pe)};we.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=we}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let we=0;we<6;we++)Ke(w.__webglFramebuffer[we],C,we);else C.texture.mipmaps.length>0?Ke(w.__webglFramebuffer[0],C,0):Ke(w.__webglFramebuffer,C,0);else if(J){w.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[we]),w.__webglDepthbuffer[we]===void 0)w.__webglDepthbuffer[we]=i.createRenderbuffer(),ot(w.__webglDepthbuffer[we],C,!1);else{let pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=w.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ke)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ot(w.__webglDepthbuffer,C,!1);else{let pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ke)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(C,w,J){let we=n.get(C);w!==void 0&&_e(we.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&_t(C)}function ht(C){let w=C.texture,J=n.get(C),we=n.get(w);C.addEventListener("dispose",U),I(C);let pe=C.textures,ke=C.isWebGLCubeRenderTarget===!0,Ce=pe.length>1;if(Ce||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=w.version,a.memory.textures++),ke){J.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){J.__webglFramebuffer[se]=[];for(let he=0;he<w.mipmaps.length;he++)J.__webglFramebuffer[se][he]=i.createFramebuffer()}else J.__webglFramebuffer[se]=i.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)J.__webglFramebuffer[se]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let se=0,he=pe.length;se<he;se++){let Be=n.get(pe[se]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ze(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let se=0;se<pe.length;se++){let he=pe[se];J.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[se]);let Be=r.convert(he.format,he.colorSpace),z=r.convert(he.type),ge=S(he.internalFormat,Be,z,he.normalized,he.colorSpace,C.isXRRenderTarget===!0),ce=yt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,ge,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,J.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ke){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),ft(i.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)_e(J.__webglFramebuffer[se][he],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,he);else _e(J.__webglFramebuffer[se],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);b(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let se=0,he=pe.length;se<he;se++){let Be=pe[se],z=n.get(Be),ge=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,z.__webglTexture),ft(ge,Be),_e(J.__webglFramebuffer,C,Be,i.COLOR_ATTACHMENT0+se,ge,0),b(Be)&&y(ge)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,we.__webglTexture),ft(se,w),w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)_e(J.__webglFramebuffer[he],C,w,i.COLOR_ATTACHMENT0,se,he);else _e(J.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,se,0);b(w)?y(se):w.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&_t(C)}function F(C){let w=C.textures;for(let J=0,we=w.length;J<we;J++){let pe=w[J];if(b(pe)&&pe.mipmapsAutoUpdate===!0){let ke=T(C),Ce=n.get(pe).__webglTexture;t.bindTexture(ke,Ce),y(ke),t.unbindTexture()}}}let Ft=[];function st(C){if(C.samples>0){if(ze(C)===!1){let w=C.textures,J=C.width,we=C.height,pe=i.COLOR_BUFFER_BIT,ke=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),se=w.length>1;if(se)for(let Be=0;Be<w.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Be=0;Be<w.length;Be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Be]);let z=n.get(w[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,J,we,0,0,J,we,pe,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+Be),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ft.push(ke),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Be=0;Be<w.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Be]);let z=n.get(w[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function yt(C){return Math.min(s.maxSamples,C.samples)}function ze(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function zt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function ut(C,w){let J=C.colorSpace,we=C.format,pe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Da&&J!==hs&&(jt.getTransfer(J)===tn?(we!==Pi||pe!==li)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",J)),w}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=re,this.getTextureUnits=de,this.setTextureUnits=ve,this.setTexture2D=We,this.setTexture2DArray=Oe,this.setTexture3D=Je,this.setTextureCube=ue,this.rebindTextures=Xe,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ze,this.dispose=W}function o1(i,e){function t(n,s=hs){let r,a=jt.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===Pi)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===$r)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===ao||n===oo||n===lo||n===co)if(a===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Gl||n===Vl||n===Hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Xl||n===Ql||n===ql||n===Yl||n===ho||n===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Xl)return a===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jl||n===$l||n===Kl||n===jl||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return a===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===uo||n===mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,A=typeof XRWebGLBinding<"u",p=new cu,m={},M=t.getContextAttributes(),b=null,y=null,T=[],S=[],v=new Ve,_=null,I=null,D=new Un;D.viewport=new Rt;let O=new Un;O.viewport=new Rt;let U=[D,O],R=new Pl,P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let We=T[ee];return We===void 0&&(We=new kr,T[ee]=We),We.getTargetRaySpace()},this.getControllerGrip=function(ee){let We=T[ee];return We===void 0&&(We=new kr,T[ee]=We),We.getGripSpace()},this.getHand=function(ee){let We=T[ee];return We===void 0&&(We=new kr,T[ee]=We),We.getHandSpace()};function j(ee){let We=S.indexOf(ee.inputSource);if(We===-1)return;let Oe=T[We];Oe!==void 0&&(Oe.update(ee.inputSource,ee.frame,c||a),Oe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Z(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",oe);for(let ee=0;ee<T.length;ee++){let We=S[ee];We!==null&&(S[ee]=null,T[ee].disconnect(We))}P=null,W=null,p.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(b),d=null,u=null,f=null,s=null,y=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",oe),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Je=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=M.stencil?cs:is,Je=M.stencil?sr:ci);let it={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(it),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new _n(u.textureWidth,u.textureHeight,{format:Pi,type:li,depthTexture:new Ei(u.textureWidth,u.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Oe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new _n(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function oe(ee){for(let We=0;We<ee.removed.length;We++){let Oe=ee.removed[We],Je=S.indexOf(Oe);Je>=0&&(S[Je]=null,T[Je].disconnect(Oe))}for(let We=0;We<ee.added.length;We++){let Oe=ee.added[We],Je=S.indexOf(Oe);if(Je===-1){for(let it=0;it<T.length;it++)if(it>=S.length){S.push(Oe),Je=it;break}else if(S[it]===null){S[it]=Oe,Je=it;break}if(Je===-1)break}let ue=T[Je];ue&&ue.connect(Oe)}}function $(ee,We){We===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(We.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let We=ee.near,Oe=ee.far;p.texture!==null&&(p.depthNear>0&&(We=p.depthNear),p.depthFar>0&&(Oe=p.depthFar)),R.near=O.near=D.near=We,R.far=O.far=D.far=Oe,(P!==R.near||W!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,W=R.far),R.layers.mask=ee.layers.mask|6,D.layers.mask=R.layers.mask&-5,O.layers.mask=R.layers.mask&-3;let Je=ee.parent,ue=R.cameras;$(R,Je);for(let it=0;it<ue.length;it++)$(ue[it],Je);R.projectionMatrix.copy(D.projectionMatrix),R.projectionMatrixInverse.copy(D.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),re(ee,R,Je)};function re(ee,We,Oe){Oe===null?ee.matrix.copy(We.matrixWorld):(ee.matrix.copy(Oe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(We.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(We.projectionMatrix),ee.projectionMatrixInverse.copy(We.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Or*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(ee){return m[ee]};let de=null;function ve(ee,We){if(h=We.getViewerPose(c||a),g=We,h!==null){let Oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Je=!1;Oe.length!==R.cameras.length&&(R.cameras.length=0,Je=!0);for(let mt=0;mt<Oe.length;mt++){let ft=Oe[mt],ie=null;if(d!==null)ie=d.getViewport(ft);else{let ne=f.getViewSubImage(u,ft);ie=ne.viewport,mt===0&&(e.setRenderTargetTextures(y,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(y))}let Y=U[mt];Y===void 0&&(Y=new Un,Y.layers.enable(mt),Y.viewport=new Rt,U[mt]=Y),Y.matrix.fromArray(ft.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ft.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ie.x,ie.y,ie.width,ie.height),mt===0&&(R.matrix.copy(Y.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Je===!0&&R.cameras.push(Y)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let mt=f.getDepthInformation(Oe[0]);mt&&mt.isValid&&mt.texture&&p.init(mt,s.renderState)}if(ue&&ue.includes("camera-access")&&A){e.state.unbindTexture(),f=n.getBinding();for(let mt=0;mt<Oe.length;mt++){let ft=Oe[mt].camera;if(ft){let ie=m[ft];ie||(ie=new Va,m[ft]=ie);let Y=f.getCameraImage(ft);ie.sourceTexture=Y}}}}for(let Oe=0;Oe<T.length;Oe++){let Je=S[Oe],ue=T[Oe];Je!==null&&ue!==void 0&&ue.update(Je,We,c||a)}de&&de(ee,We),We.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:We}),g=null}let He=new zd;He.setAnimationLoop(ve),this.setAnimationLoop=function(ee){de=ee},this.dispose=function(){}}},h1=new Vt,Zd=new Gt;Zd.set(-1,0,0,0,1,0,0,0,1);function u1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,$h(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),A(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),b=M.envMap,y=M.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function A(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f1(i,e,t,n){let s={},r={};function a(M,b){let y=b.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,b){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",p));let T=b.program;n.updateUBOMapping(M,T);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let b=i.createBuffer(),y=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],y=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,v=y.length;S<v;S++){let _=y[S];if(Array.isArray(_))for(let I=0,D=_.length;I<D;I++)h(_[I],S,I,T);else h(_,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,y,T){if(u(M,b,y,T)===!0){let S=M.__offset,v=M.value;if(Array.isArray(v)){let _=0;for(let I=0;I<v.length;I++){let D=v[I],O=A(D,!0);f(D,M.__data,_),_+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function f(M,b,y){typeof M=="number"||typeof M=="boolean"?b[y]=M:M.isMatrix3?(b[y]=M.elements[0],b[y+1]=M.elements[1],b[y+2]=M.elements[2],b[y+3]=0,b[y+4]=M.elements[3],b[y+5]=M.elements[4],b[y+6]=M.elements[5],b[y+7]=0,b[y+8]=M.elements[6],b[y+9]=M.elements[7],b[y+10]=M.elements[8],b[y+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-y),y):M.toArray(b,y)}function u(M,b,y,T){let S=M.value,v=b+"_"+y;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let _=T[v],I=!1;for(let D=0;D<S.length;D++)d(S[D],_,D)===!0&&(I=!0);return I}return d(S,T,v)}function d(M,b,y){if(b[y]===void 0)return typeof M=="number"||typeof M=="boolean"?b[y]=M:ArrayBuffer.isView(M)?b[y]=M.slice():b[y]=M.clone(),!0;{let T=b[y];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return b[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let b=M.uniforms,y=0,T=16;for(let v=0,_=b.length;v<_;v++){let I=Array.isArray(b[v])?b[v]:[b[v]];for(let D=0,O=I.length;D<O;D++){let U=I[D],R=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(b[v])||Array.isArray(U.value),W=y;for(let Z=0,oe=R.length;Z<oe;Z++){let $=R[Z],re=A($,P),de=y%T,ve=de%re.boundary,He=de+ve;y+=ve,He!==0&&T-He<re.storage&&(y+=T-He),Z===0&&(W=y),y+=re.storage}let j=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new j((y-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let S=y%T;return S>0&&(y+=T-S),M.__size=y,M.__cache={},this}function A(M,b){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(M){let b=M.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function p1(){return Hi===null&&(Hi=new zi(d1,16,16,Ds,Ci),Hi.name="DFG_LUT",Hi.minFilter=xn,Hi.magFilter=xn,Hi.wrapS=Ni,Hi.wrapT=Ni,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var xc=class{constructor(e={}){let{canvas:t=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=li}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let A=d,p=new Set([zl,Ol,Ul]),m=new Set([li,ci,Jr,sr,Fl,Nl]),M=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,S=null,v=[],_=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,U=null,R=null,P=null,W=null;this._outputColorSpace=rn;let j=0,Z=0,oe=null,$=-1,re=null,de=new Rt,ve=new Rt,He=null,ee=new Ct(0),We=0,Oe=t.width,Je=t.height,ue=1,it=null,pt=null,mt=new Rt(0,0,Oe,Je),ft=new Rt(0,0,Oe,Je),ie=!1,Y=new qs,ne=new ul,ae=!1,De=!1,_e=new Vt,ot=new N,Ke=new Rt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function ht(){return oe===null?ue:1}let F=n;function Ft(x,B){return t.getContext(x,B)}let st,yt,ze,zt,ut,at,C,w,J,we,pe,ke,Ce,se,he,Be,z,ge,ce,$e,Se,Qe,At;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",E,!1),F===null){let B="webgl2";if(F=Ft(B,x),F===null)throw Ft(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(x){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",E,!1),kt("WebGLRenderer: "+x.message),x}function Lt(){st=new bA(F),st.init(),Se=new o1(F,st),yt=new pA(F,st,e,Se),ze=new r1(F,st),yt.reversedDepthBuffer&&u&&ze.buffers.depth.setReversed(!0),R=F.createFramebuffer(),P=F.createFramebuffer(),W=F.createFramebuffer(),zt=new CA(F),ut=new Xx,at=new a1(F,st,ze,ut,yt,Se,zt),C=new SA(D),w=new R0(F),Qe=new fA(F,w),J=new TA(F,w,zt,Qe),we=new RA(F,J,w,Qe,zt),ge=new PA(F,yt,at),he=new mA(ut),pe=new Wx(D,C,st,yt,Qe,he),ke=new u1(D,ut),Ce=new qx,se=new jx(st),z=new uA(D,C,ze,we,g,l),Be=new s1(D,we,yt),At=new f1(F,zt,yt,ze),ce=new dA(F,st,zt),$e=new EA(F,st,zt),zt.programs=pe.programs,D.capabilities=yt,D.extensions=st,D.properties=ut,D.renderLists=Ce,D.shadowMap=Be,D.state=ze,D.info=zt}A!==li&&(I=new IA(A,t.width,t.height,o,s,r));let Ie=new hu(D,F);this.xr=Ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let x=st.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=st.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(x){x!==void 0&&(ue=x,this.setSize(Oe,Je,!1))},this.getSize=function(x){return x.set(Oe,Je)},this.setSize=function(x,B,k=!0){if(Ie.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=x,Je=B,t.width=Math.floor(x*ue),t.height=Math.floor(B*ue),k===!0&&(t.style.width=x+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.getDrawingBufferSize=function(x){return x.set(Oe*ue,Je*ue).floor()},this.setDrawingBufferSize=function(x,B,k){Oe=x,Je=B,ue=k,t.width=Math.floor(x*k),t.height=Math.floor(B*k),this.setViewport(0,0,x,B)},this.setEffects=function(x){if(A===li){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let B=0;B<x.length;B++)if(x[B].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(de)},this.getViewport=function(x){return x.copy(mt)},this.setViewport=function(x,B,k,L){x.isVector4?mt.set(x.x,x.y,x.z,x.w):mt.set(x,B,k,L),ze.viewport(de.copy(mt).multiplyScalar(ht()).round())},this.getScissor=function(x){return x.copy(ft)},this.setScissor=function(x,B,k,L){x.isVector4?ft.set(x.x,x.y,x.z,x.w):ft.set(x,B,k,L),ze.scissor(ve.copy(ft).multiplyScalar(ht()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(x){ze.setScissorTest(ie=x)},this.setOpaqueSort=function(x){it=x},this.setTransparentSort=function(x){pt=x},this.getClearColor=function(x){return x.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(x=!0,B=!0,k=!0){let L=0;if(x){let G=!1;if(oe!==null){let Pe=oe.texture.format;G=p.has(Pe)}if(G){let Pe=oe.texture.type,Ye=m.has(Pe),Re=z.getClearColor(),Ne=z.getClearAlpha(),Ze=Re.r,gt=Re.g,V=Re.b;Ye?(M[0]=Ze,M[1]=gt,M[2]=V,M[3]=Ne,F.clearBufferuiv(F.COLOR,0,M)):(b[0]=Ze,b[1]=gt,b[2]=V,b[3]=Ne,F.clearBufferiv(F.COLOR,0,b))}else L|=F.COLOR_BUFFER_BIT}B&&(L|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(L|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&F.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),U=x},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",E,!1),z.dispose(),Ce.dispose(),se.dispose(),at.dispose(),ut.dispose(),C.dispose(),we.dispose(),J.dispose(),Qe.dispose(),At.dispose(),pe.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Et),Ie.removeEventListener("sessionend",Pt),dt.stop()};function lt(x){x.preventDefault(),Qh("WebGLRenderer: Context Lost."),O=!0}function Tt(){Qh("WebGLRenderer: Context Restored."),O=!1;let x=zt.autoReset,B=Be.enabled,k=Be.autoUpdate,L=Be.needsUpdate,G=Be.type;Lt(),zt.autoReset=x,Be.enabled=B,Be.autoUpdate=k,Be.needsUpdate=L,Be.type=G}function E(x){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function te(x){let B=x.target;B.removeEventListener("dispose",te),Q(B)}function Q(x){Ge(x),ut.remove(x)}function Ge(x){let B=ut.get(x).programs;B!==void 0&&(B.forEach(function(k){pe.releaseProgram(k)}),x.isShaderMaterial&&pe.releaseShaderCache(x))}this.renderBufferDirect=function(x,B,k,L,G,Pe){B===null&&(B=_t);let Ye=G.isMesh&&G.matrixWorld.determinantAffine()<0,Re=xe(x,B,k,L,G);ze.setMaterial(L,Ye);let Ne=k.index,Ze=1;if(L.wireframe===!0){if(Ne=J.getWireframeAttribute(k),Ne===void 0)return;Ze=2}let gt=k.drawRange,V=k.attributes.position,q=gt.start*Ze,ye=(gt.start+gt.count)*Ze;Pe!==null&&(q=Math.max(q,Pe.start*Ze),ye=Math.min(ye,(Pe.start+Pe.count)*Ze)),Ne!==null?(q=Math.max(q,0),ye=Math.min(ye,Ne.count)):V!=null&&(q=Math.max(q,0),ye=Math.min(ye,V.count));let Me=ye-q;if(Me<0||Me===1/0)return;Qe.setup(G,L,Re,k,Ne);let Ue,et=ce;if(Ne!==null&&(Ue=w.get(Ne),et=$e,et.setIndex(Ue)),G.isMesh)L.wireframe===!0?(ze.setLineWidth(L.wireframeLinewidth*ht()),et.setMode(F.LINES)):et.setMode(F.TRIANGLES);else if(G.isLine){let fe=L.linewidth;fe===void 0&&(fe=1),ze.setLineWidth(fe*ht()),G.isLineSegments?et.setMode(F.LINES):G.isLineLoop?et.setMode(F.LINE_LOOP):et.setMode(F.LINE_STRIP)}else G.isPoints?et.setMode(F.POINTS):G.isSprite&&et.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(st.get("WEBGL_multi_draw"))et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let fe=G._multiDrawStarts,Ee=G._multiDrawCounts,xt=G._multiDrawCount,Mt=Ne?w.get(Ne).bytesPerElement:1,Xt=ut.get(L).currentProgram.getUniforms();for(let Jt=0;Jt<xt;Jt++)Xt.setValue(F,"_gl_DrawID",Jt),et.render(fe[Jt]/Mt,Ee[Jt])}else if(G.isInstancedMesh)et.renderInstances(q,Me,G.count);else if(k.isInstancedBufferGeometry){let fe=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ee=Math.min(k.instanceCount,fe);et.renderInstances(q,Me,Ee)}else et.render(q,Me)};function be(x,B,k,L){U!==null&&x.isNodeMaterial&&U.setObject(L,x),ae===!0&&he.setState(x,k,!1),x.transparent===!0&&x.side===nn&&x.forceSinglePass===!1?(x.side=Wn,x.needsUpdate=!0,Fe(x,B,L),x.side=Rs,x.needsUpdate=!0,Fe(x,B,L),x.side=nn):Fe(x,B,L)}this.compile=function(x,B,k=null){k===null&&(k=x),U!==null&&U.renderStart(x,B,k),S=se.get(k),S.init(B),_.push(S),k.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),x!==k&&x.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),De=this.localClippingEnabled,ae=he.init(this.clippingPlanes,De),ae===!0&&he.setGlobalState(this.clippingPlanes,B),U!==null&&Be.render(S.state.shadowsArray,k,B);let L=new Set;return x.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Pe=G.material;if(Pe)if(Array.isArray(Pe))for(let Ye=0;Ye<Pe.length;Ye++){let Re=Pe[Ye];be(Re,k,B,G),L.add(Re)}else be(Pe,k,B,G),L.add(Pe)}),S=_.pop(),U!==null&&U.renderEnd(),L},this.compileAsync=function(x,B,k=null){let L=this.compile(x,B,k);return new Promise(G=>{function Pe(){if(L.forEach(function(Ye){let Ne=ut.get(Ye).currentProgram;(Ne===void 0||Ne.isReady())&&L.delete(Ye)}),L.size===0){G(x);return}setTimeout(Pe,10)}st.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let qe=null;function Dt(x){qe&&qe(x)}function Et(){dt.stop()}function Pt(){dt.start()}let dt=new zd;dt.setAnimationLoop(Dt),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(x){qe=x,Ie.setAnimationLoop(x),x===null?dt.stop():dt.start()},Ie.addEventListener("sessionstart",Et),Ie.addEventListener("sessionend",Pt),this.render=function(x,B){if(B!==void 0&&B.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;U!==null&&U.renderStart(x,B);let k=Ie.enabled===!0&&Ie.isPresenting===!0,L=I!==null&&(oe===null||k)&&I.begin(D,oe);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(B),B=Ie.getCamera()),x.isScene===!0&&x.onBeforeRender(D,x,B,oe),S=se.get(x,_.length),S.init(B),S.state.textureUnits=at.getTextureUnits(),_.push(S),_e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ne.setFromArrayCamera(B):Y.setFromProjectionMatrix(_e,gi,B.reversedDepth),De=this.localClippingEnabled,ae=he.init(this.clippingPlanes,De),T=Ce.get(x,v.length),T.init(),v.push(T),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let Ye=D.xr.getDepthSensingMesh();Ye!==null&&H(Ye,B,-1/0,D.sortObjects)}H(x,B,0,D.sortObjects),T.finish(),U!==null&&U.updateLights(S.state.lightsArray),D.sortObjects===!0&&T.sort(it,pt),Xe=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Xe&&z.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),ae===!0&&he.beginShadows();let G=S.state.shadowsArray;if(Be.render(G,x,B),ae===!0&&he.endShadows(),(L&&I.hasRenderPass())===!1){let Ye=T.opaque,Re=T.transmissive;if(S.setupLights(),B.isArrayCamera){let Ne=B.cameras;if(Re.length>0)for(let Ze=0,gt=Ne.length;Ze<gt;Ze++){let V=Ne[Ze];me(Ye,Re,x,V)}Xe&&z.render(x);for(let Ze=0,gt=Ne.length;Ze<gt;Ze++){let V=Ne[Ze];Ae(T,x,V,V.viewport)}}else Re.length>0&&me(Ye,Re,x,B),Xe&&z.render(x),Ae(T,x,B)}oe!==null&&Z===0&&(at.updateMultisampleRenderTarget(oe),at.updateRenderTargetMipmap(oe)),L&&I.end(D),x.isScene===!0&&x.onAfterRender(D,x,B),Qe.resetDefaultState(),$=-1,re=null,_.pop(),_.length>0?(S=_[_.length-1],at.setTextureUnits(S.state.textureUnits),ae===!0&&he.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,U!==null&&U.renderEnd()};function H(x,B,k,L){if(x.visible===!1)return;if(x.layers.test(B.layers)){if(x.isGroup)k=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(B);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let Ye=B.isArrayCamera?ne:Y;if(!x.frustumCulled||x.intersectsFrustum(Ye)){L&&Ke.setFromMatrixPosition(x.matrixWorld).applyMatrix4(_e);let Re=we.update(x),Ne=x.material;Ne.visible&&T.push(x,Re,Ne,k,Ke.z,null,B)}}else if(x.isMesh||x.isLine||x.isPoints){let Ye=B.isArrayCamera?ne:Y;if(!x.frustumCulled||x.intersectsFrustum(Ye)){let Re=we.update(x),Ne=x.material;if(L&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ke.copy(x.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ke.copy(Re.boundingSphere.center)),Ke.applyMatrix4(x.matrixWorld).applyMatrix4(_e)),Array.isArray(Ne)){let Ze=Re.groups;for(let gt=0,V=Ze.length;gt<V;gt++){let q=Ze[gt],ye=Ne[q.materialIndex];ye&&ye.visible&&T.push(x,Re,ye,k,Ke.z,q,B)}}else Ne.visible&&T.push(x,Re,Ne,k,Ke.z,null,B)}}}let Pe=x.children;for(let Ye=0,Re=Pe.length;Ye<Re;Ye++)H(Pe[Ye],B,k,L)}function Ae(x,B,k,L){let{opaque:G,transmissive:Pe,transparent:Ye}=x;S.setupLightsView(k),ae===!0&&he.setGlobalState(D.clippingPlanes,k),L&&ze.viewport(de.copy(L)),G.length>0&&K(G,B,k),Pe.length>0&&K(Pe,B,k),Ye.length>0&&K(Ye,B,k),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function me(x,B,k,L){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[L.id]===void 0){let q=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[L.id]=new _n(1,1,{generateMipmaps:!0,type:q?Ci:li,minFilter:Xn,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let Pe=S.state.transmissionRenderTarget[L.id],Ye=L.viewport||de;Pe.setSize(Ye.z*D.transmissionResolutionScale,Ye.w*D.transmissionResolutionScale);let Re=D.getRenderTarget(),Ne=D.getActiveCubeFace(),Ze=D.getActiveMipmapLevel();D.setRenderTarget(Pe),D.getClearColor(ee),We=D.getClearAlpha(),We<1&&D.setClearColor(16777215,.5),D.clear(),Xe&&z.render(k);let gt=D.toneMapping;D.toneMapping=Vi;let V=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),S.setupLightsView(L),ae===!0&&he.setGlobalState(D.clippingPlanes,L),K(x,k,L),at.updateMultisampleRenderTarget(Pe),at.updateRenderTargetMipmap(Pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let q=!1;for(let ye=0,Me=B.length;ye<Me;ye++){let Ue=B[ye],{object:et,geometry:fe,material:Ee,group:xt}=Ue;if(Ee.side===nn&&et.layers.test(L.layers)){let Mt=Ee.side;Ee.side=Wn,Ee.needsUpdate=!0,Te(et,k,L,fe,Ee,xt),Ee.side=Mt,Ee.needsUpdate=!0,q=!0}}q===!0&&(at.updateMultisampleRenderTarget(Pe),at.updateRenderTargetMipmap(Pe))}D.setRenderTarget(Re,Ne,Ze),D.setClearColor(ee,We),V!==void 0&&(L.viewport=V),D.toneMapping=gt}function K(x,B,k){let L=B.isScene===!0?B.overrideMaterial:null;for(let G=0,Pe=x.length;G<Pe;G++){let Ye=x[G],{object:Re,geometry:Ne,group:Ze}=Ye,gt=Ye.material;gt.allowOverride===!0&&L!==null&&(gt=L),Re.layers.test(k.layers)&&Te(Re,B,k,Ne,gt,Ze)}}function Te(x,B,k,L,G,Pe){U!==null&&G.isNodeMaterial&&U.setObject(x,G),x.onBeforeRender(D,B,k,L,G,Pe),x.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),G.onBeforeRender(D,B,k,L,x,Pe),G.transparent===!0&&G.side===nn&&G.forceSinglePass===!1?(G.side=Wn,G.needsUpdate=!0,D.renderBufferDirect(k,B,L,G,x,Pe),G.side=Rs,G.needsUpdate=!0,D.renderBufferDirect(k,B,L,G,x,Pe),G.side=nn):D.renderBufferDirect(k,B,L,G,x,Pe),x.onAfterRender(D,B,k,L,G,Pe)}function nt(x){let B=0;for(let k of x)k.texture!==null&&B++;return B}function Fe(x,B,k){B.isScene!==!0&&(B=_t);let L=ut.get(x),G=S.state.lights,Pe=S.state.shadowsArray,Ye=G.state.version,Re=pe.getParameters(x,G.state,Pe,B,k,S.state.lightProbeGridArray),Ne=pe.getProgramCacheKey(Re),Ze=L.programs;L.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,L.fog=B.fog;let gt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;L.envMap=C.get(x.envMap||L.environment,gt),L.envMapRotation=L.environment!==null&&x.envMap===null?B.environmentRotation:x.envMapRotation,Ze===void 0&&(x.addEventListener("dispose",te),Ze=new Map,L.programs=Ze,L.programVariants=new Map);let V=Ze.get(Ne);if(V!==void 0){if(L.currentProgram===V&&L.lightsStateVersion===Ye)return le(x,Re),V}else Re.uniforms=pe.getUniforms(x),U!==null&&x.isNodeMaterial&&U.build(x,k,Re),x.onBeforeCompile(Re,D),V=pe.acquireProgram(Re,Ne),Ze.set(Ne,V),L.uniforms=Re.uniforms;let q=L.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(q.clippingPlanes=he.uniform),le(x,Re),L.needsLights=je(x),L.lightsStateVersion=Ye,L.needsLights&&(q.ambientLightColor.value=G.state.ambient,q.lightProbe.value=G.state.probe,q.sunLights.value=G.state.sun,q.sunLightShadows.value=G.state.sunShadow,q.directionalLights.value=G.state.directional,q.directionalLightShadows.value=G.state.directionalShadow,q.spotLights.value=G.state.spot,q.spotLightShadows.value=G.state.spotShadow,q.rectAreaLights.value=G.state.rectArea,q.ltc_1.value=G.state.rectAreaLTC1,q.ltc_2.value=G.state.rectAreaLTC2,q.pointLights.value=G.state.point,q.pointLightShadows.value=G.state.pointShadow,q.hemisphereLights.value=G.state.hemi,q.sunShadowMatrix.value=G.state.sunShadowMatrix,q.sunShadowCascade.value=G.state.sunShadowCascade,q.directionalShadowMatrix.value=G.state.directionalShadowMatrix,q.spotLightMatrix.value=G.state.spotLightMatrix,q.spotLightMap.value=G.state.spotLightMap,q.pointShadowMatrix.value=G.state.pointShadowMatrix),L.numLightProbeGrids=nt(S.state.lightProbeGridArray),L.currentProgram=V,L.uniformsList=null,V}function rt(x,B,k,L,G){let Pe=ut.get(x),Ye=Pe.currentProgram.id+","+L+","+G,Re=Pe.programVariants.get(Ye);return Re===void 0?(Re=Fe(x,B,k),Pe.programVariants.set(Ye,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=L,Pe.toneMapping=G),Re}function X(x){if(x.uniformsList===null){let B=x.currentProgram.getUniforms();x.uniformsList=Kr.seqWithValue(B.seq,x.uniforms)}return x.uniformsList}function le(x,B){let k=ut.get(x);k.outputColorSpace=B.outputColorSpace,k.batching=B.batching,k.batchingColor=B.batchingColor,k.instancing=B.instancing,k.instancingColor=B.instancingColor,k.instancingMorph=B.instancingMorph,k.skinning=B.skinning,k.morphTargets=B.morphTargets,k.morphNormals=B.morphNormals,k.morphColors=B.morphColors,k.morphTargetsCount=B.morphTargetsCount,k.numClippingPlanes=B.numClippingPlanes,k.numIntersection=B.numClipIntersection,k.vertexAlphas=B.vertexAlphas,k.vertexTangents=B.vertexTangents,k.toneMapping=B.toneMapping}function xe(x,B,k,L,G){B.isScene!==!0&&(B=_t),at.resetTextureUnits();let Pe=B.fog,Ye=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?B.environment:null,Re=oe===null?D.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:jt.workingColorSpace,Ne=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Ze=C.get(L.envMap||Ye,Ne),gt=L.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,V=!!k.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),q=!!k.morphAttributes.position,ye=!!k.morphAttributes.normal,Me=!!k.morphAttributes.color,Ue=Vi;L.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ue=D.toneMapping);let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,fe=et!==void 0?et.length:0,Ee=ut.get(L),xt=S.state.lights;if(ae===!0&&(De===!0||x!==re)){let Wt=x===re&&L.id===$;he.setState(L,x,Wt)}let Mt=!1,Xt=!1;L.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==xt.state.version||G.isBatchedMesh&&Ee.batching===!1||!G.isBatchedMesh&&Ee.batching===!0||G.isBatchedMesh&&Ee.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ee.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ee.instancing===!1||!G.isInstancedMesh&&Ee.instancing===!0||G.isSkinnedMesh&&Ee.skinning===!1||!G.isSkinnedMesh&&Ee.skinning===!0||G.isInstancedMesh&&Ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ee.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ee.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ee.instancingMorph===!1&&G.morphTexture!==null||Ee.envMap!==Ze||L.fog===!0&&Ee.fog!==Pe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==he.numPlanes||Ee.numIntersection!==he.numIntersection)||Ee.vertexAlphas!==gt||Ee.vertexTangents!==V||Ee.morphTargets!==q||Ee.morphNormals!==ye||Ee.morphColors!==Me||Ee.morphTargetsCount!==fe||Ee.numLightProbeGrids!==nt(S.state.lightProbeGridArray)?Mt=!0:(Ee.outputColorSpace!==Re||Ee.toneMapping!==Ue)&&(Xt=!0):(Mt=!0,Ee.__version=L.version);let Jt=Ee.currentProgram;(Mt===!0||Xt===!0)&&(Jt=Xt===!0?rt(L,B,G,Re,Ue):Fe(L,B,G),U&&L.isNodeMaterial&&U.onUpdateProgram(L,Jt,Ee));let cn=!1,vt=!1,wt=!1,It=Jt.getUniforms(),$t=Ee.uniforms;if(ze.useProgram(Jt.program)&&(cn=!0,vt=!0,wt=!0),L.id!==$&&($=L.id,vt=!0),cn||re!==x){ze.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),It.setValue(F,"projectionMatrix",x.projectionMatrix),It.setValue(F,"viewMatrix",x.matrixWorldInverse);let Ht=It.map.cameraPosition;Ht!==void 0&&Ht.setValue(F,ot.setFromMatrixPosition(x.matrixWorld)),yt.logarithmicDepthBuffer&&It.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&It.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),re!==x&&(re=x,vt=!0,wt=!0)}if(Ee.needsLights&&(xt.state.sunShadowMap.length>0&&It.setValue(F,"sunShadowMap",xt.state.sunShadowMap,at),xt.state.directionalShadowMap.length>0&&It.setValue(F,"directionalShadowMap",xt.state.directionalShadowMap,at),xt.state.spotShadowMap.length>0&&It.setValue(F,"spotShadowMap",xt.state.spotShadowMap,at),xt.state.pointShadowMap.length>0&&It.setValue(F,"pointShadowMap",xt.state.pointShadowMap,at)),G.isSkinnedMesh){It.setOptional(F,G,"bindMatrix"),It.setOptional(F,G,"bindMatrixInverse");let Wt=G.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),It.setValue(F,"boneTexture",Wt.boneTexture,at))}G.isBatchedMesh&&(It.setOptional(F,G,"batchingTexture"),It.setValue(F,"batchingTexture",G._matricesTexture,at),It.setOptional(F,G,"batchingIdTexture"),It.setValue(F,"batchingIdTexture",G._indirectTexture,at),It.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&It.setValue(F,"batchingColorTexture",G._colorsTexture,at));let sn=k.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ge.update(G,k,Jt),(vt||Ee.receiveShadow!==G.receiveShadow)&&(Ee.receiveShadow=G.receiveShadow,It.setValue(F,"receiveShadow",G.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&B.environment!==null&&($t.envMapIntensity.value=B.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=p1()),vt){if(It.setValue(F,"toneMappingExposure",D.toneMappingExposure),Ee.needsLights&&Le($t,wt),Pe&&L.fog===!0&&ke.refreshFogUniforms($t,Pe),ke.refreshMaterialUniforms($t,L,ue,Je,S.state.transmissionRenderTarget[x.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Wt=y,Ht=0;for(let pn of S.state.lightProbeGridArray)pn.texture!==null&&(Wt.textures[Ht]=pn.texture,Wt.min[Ht]=pn.boundingBox.min,Wt.max[Ht]=pn.boundingBox.max,Wt.resolution[Ht]=pn.resolution,Ht++);for(let pn in Wt)Wt[pn].length=Ht;$t.probesSH.value=Wt.textures,$t.probesMin.value=Wt.min,$t.probesMax.value=Wt.max,$t.probesResolution.value=Wt.resolution}Kr.upload(F,X(Ee),$t,at)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(Kr.upload(F,X(Ee),$t,at),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&It.setValue(F,"center",G.center),It.setValue(F,"modelViewMatrix",G.modelViewMatrix),It.setValue(F,"normalMatrix",G.normalMatrix),It.setValue(F,"modelMatrix",G.matrixWorld),L.uniformsGroups!==void 0){let Wt=L.uniformsGroups;for(let Ht=0,pn=Wt.length;Ht<pn;Ht++){let Li=Wt[Ht];At.update(Li,Jt),At.bind(Li,Jt)}}return Jt}function Le(x,B){x.ambientLightColor.needsUpdate=B,x.lightProbe.needsUpdate=B,x.sunLights.needsUpdate=B,x.sunLightShadows.needsUpdate=B,x.directionalLights.needsUpdate=B,x.directionalLightShadows.needsUpdate=B,x.pointLights.needsUpdate=B,x.pointLightShadows.needsUpdate=B,x.spotLights.needsUpdate=B,x.spotLightShadows.needsUpdate=B,x.rectAreaLights.needsUpdate=B,x.hemisphereLights.needsUpdate=B}function je(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(x,B,k){let L=ut.get(x);L.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),ut.get(x.texture).__webglTexture=B,ut.get(x.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:k,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,B){let k=ut.get(x);k.__webglFramebuffer=B,k.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(x,B=0,k=0){oe=x,j=B,Z=k;let L=null,G=!1,Pe=!1;if(x){let Re=ut.get(x);if(Re.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(F.FRAMEBUFFER,Re.__webglFramebuffer),de.copy(x.viewport),ve.copy(x.scissor),He=x.scissorTest,ze.viewport(de),ze.scissor(ve),ze.setScissorTest(He),$=-1;return}else if(Re.__webglFramebuffer===void 0)at.setupRenderTarget(x);else if(Re.__hasExternalTextures)at.rebindTextures(x,ut.get(x.texture).__webglTexture,ut.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let gt=x.depthTexture;if(Re.__boundDepthTexture!==gt){if(gt!==null&&ut.has(gt)&&(x.width!==gt.image.width||x.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(x)}}let Ne=x.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let Ze=ut.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ze[B])?L=Ze[B][k]:L=Ze[B],G=!0):x.samples>0&&at.useMultisampledRTT(x)===!1?L=ut.get(x).__webglMultisampledFramebuffer:Array.isArray(Ze)?L=Ze[k]:L=Ze,de.copy(x.viewport),ve.copy(x.scissor),He=x.scissorTest}else de.copy(mt).multiplyScalar(ue).floor(),ve.copy(ft).multiplyScalar(ue).floor(),He=ie;if(k!==0&&(L=R),ze.bindFramebuffer(F.FRAMEBUFFER,L)&&ze.drawBuffers(x,L),ze.viewport(de),ze.scissor(ve),ze.setScissorTest(He),G){let Re=ut.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,k)}else if(Pe){let Re=B;for(let Ne=0;Ne<x.textures.length;Ne++){let Ze=ut.get(x.textures[Ne]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ne,Ze.__webglTexture,k,Re)}}else if(x!==null&&k!==0){let Re=ut.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Re.__webglTexture,k)}$=-1};function St(x){let B=ut.get(x);return(B.__readFormat!==x.format||B.__readType!==x.type)&&(B.__readFormat=x.format,B.__readType=x.type,B.__formatReadable=yt.textureFormatReadable(x.format),B.__typeReadable=yt.textureTypeReadable(x.type)),B}this.readRenderTargetPixels=function(x,B,k,L,G,Pe,Ye,Re=0){if(!(x&&x.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ne=Ne[Ye],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){ze.bindFramebuffer(F.FRAMEBUFFER,Ne);try{let Ze=x.textures[Re],gt=Ze.format,V=Ze.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Re);let q=St(Ze);if(q.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(q.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=x.width-L&&k>=0&&k<=x.height-G&&F.readPixels(B,k,L,G,Se.convert(gt),Se.convert(V),Pe)}finally{let Ze=oe!==null?ut.get(oe).__webglFramebuffer:null;ze.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(x,B,k,L,G,Pe,Ye,Re=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ne=Ne[Ye],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(B>=0&&B<=x.width-L&&k>=0&&k<=x.height-G){ze.bindFramebuffer(F.FRAMEBUFFER,Ne);let Ze=x.textures[Re],gt=Ze.format,V=Ze.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Re);let q=St(Ze);if(q.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(q.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),F.readPixels(B,k,L,G,Se.convert(gt),Se.convert(V),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Me=oe!==null?ut.get(oe).__webglFramebuffer:null;ze.bindFramebuffer(F.FRAMEBUFFER,Me);let Ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ad(F,Ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ye),F.deleteSync(Ue),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,B=null,k=0){let L=Math.pow(2,-k),G=Math.floor(x.image.width*L),Pe=Math.floor(x.image.height*L),Ye=B!==null?B.x:0,Re=B!==null?B.y:0;at.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,k,0,0,Ye,Re,G,Pe),ze.unbindTexture()},this.copyTextureToTexture=function(x,B,k=null,L=null,G=0,Pe=0){let Ye,Re,Ne,Ze,gt,V,q,ye,Me,Ue=x.isCompressedTexture?x.mipmaps[Pe]:x.image;if(k!==null)Ye=k.max.x-k.min.x,Re=k.max.y-k.min.y,Ne=k.isBox3?k.max.z-k.min.z:1,Ze=k.min.x,gt=k.min.y,V=k.isBox3?k.min.z:0;else{let It=Math.pow(2,-G);Ye=Math.floor(Ue.width*It),Re=Math.floor(Ue.height*It),x.isDataArrayTexture?Ne=Ue.depth:x.isData3DTexture?Ne=Math.floor(Ue.depth*It):Ne=1,Ze=0,gt=0,V=0}L!==null?(q=L.x,ye=L.y,Me=L.z):(q=0,ye=0,Me=0);let et=Se.convert(B.format),fe=Se.convert(B.type),Ee;B.isData3DTexture?(at.setTexture3D(B,0),Ee=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(at.setTexture2DArray(B,0),Ee=F.TEXTURE_2D_ARRAY):(at.setTexture2D(B,0),Ee=F.TEXTURE_2D),ze.activeTexture(F.TEXTURE0),ze.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),ze.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ze.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let xt=ze.getParameter(F.UNPACK_ROW_LENGTH),Mt=ze.getParameter(F.UNPACK_IMAGE_HEIGHT),Xt=ze.getParameter(F.UNPACK_SKIP_PIXELS),Jt=ze.getParameter(F.UNPACK_SKIP_ROWS),cn=ze.getParameter(F.UNPACK_SKIP_IMAGES);ze.pixelStorei(F.UNPACK_ROW_LENGTH,Ue.width),ze.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ue.height),ze.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),ze.pixelStorei(F.UNPACK_SKIP_ROWS,gt),ze.pixelStorei(F.UNPACK_SKIP_IMAGES,V);let vt=x.isDataArrayTexture||x.isData3DTexture,wt=B.isDataArrayTexture||B.isData3DTexture;if(x.isDepthTexture){let It=ut.get(x),$t=ut.get(B),sn=ut.get(It.__renderTarget),Wt=ut.get($t.__renderTarget);ze.bindFramebuffer(F.READ_FRAMEBUFFER,sn.__webglFramebuffer),ze.bindFramebuffer(F.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ht=0;Ht<Ne;Ht++)vt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.get(x).__webglTexture,G,V+Ht),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.get(B).__webglTexture,Pe,Me+Ht)),F.blitFramebuffer(Ze,gt,Ze+Ye,gt+Re,q,ye,q+Ye,ye+Re,F.DEPTH_BUFFER_BIT,F.NEAREST);ze.bindFramebuffer(F.READ_FRAMEBUFFER,null),ze.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||x.isRenderTargetTexture||ut.has(x)){let It=ut.get(x),$t=ut.get(B);ze.bindFramebuffer(F.READ_FRAMEBUFFER,P),ze.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let sn=0;sn<Ne;sn++)vt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.__webglTexture,G,V+sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,It.__webglTexture,G),wt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,Pe,Me+sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,Pe),G!==0?F.blitFramebuffer(Ze,gt,Ze+Ye,gt+Re,q,ye,q+Ye,ye+Re,F.COLOR_BUFFER_BIT,F.NEAREST):wt?F.copyTexSubImage3D(Ee,Pe,q,ye,Me+sn,Ze,gt,Ye,Re):F.copyTexSubImage2D(Ee,Pe,q,ye,Ze,gt,Ye,Re);ze.bindFramebuffer(F.READ_FRAMEBUFFER,null),ze.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else wt?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(Ee,Pe,q,ye,Me,Ye,Re,Ne,et,fe,Ue.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,Pe,q,ye,Me,Ye,Re,Ne,et,Ue.data):F.texSubImage3D(Ee,Pe,q,ye,Me,Ye,Re,Ne,et,fe,Ue):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pe,q,ye,Ye,Re,et,fe,Ue.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pe,q,ye,Ue.width,Ue.height,et,Ue.data):F.texSubImage2D(F.TEXTURE_2D,Pe,q,ye,Ye,Re,et,fe,Ue);ze.pixelStorei(F.UNPACK_ROW_LENGTH,xt),ze.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt),ze.pixelStorei(F.UNPACK_SKIP_PIXELS,Xt),ze.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),ze.pixelStorei(F.UNPACK_SKIP_IMAGES,cn),Pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Ee),ze.unbindTexture()},this.initRenderTarget=function(x){ut.get(x).__webglFramebuffer===void 0&&at.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?at.setTextureCube(x,0):x.isData3DTexture?at.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?at.setTexture2DArray(x,0):at.setTexture2D(x,0),ze.unbindTexture()},this.resetState=function(){j=0,Z=0,oe=null,ze.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}};var Ao=[-4,-34.5],lr=[[-10.6,-34.5],[2.6,-44],[-7.8,-30.8],[-1,-30.2],[-9.6,-44],[2,-31.5]],Jd=[.75,1.5,2.6,1.05,1.9,3.5],uu=.4,ea=30,m1=.75,Mc=1.9,ep=.5,fu=20,tp=.0045,$d=i=>lr.reduce((e,t)=>e+t[i],0)/6,Kd=lr.map(i=>[($d(0)-i[0])/ea,($d(1)-i[1])/ea]),np=(i,e,t)=>-m1*Math.exp(-((e-i[0])**2+(t-i[1])**2)/(2*Mc*Mc)),g1=(i,e)=>ep*(Math.hypot(e-Ao[1],fu)-fu)+tp*(i-Ao[0])**2,du=(i,e)=>g1(i,e)+lr.reduce((t,n)=>t+np(n,i,e),0);function jd(i,e,t){let n=lr[i],s=6*np(n,e,t)/(Mc*Mc);return[2*tp*(e-Ao[0])+Kd[i][0]-s*(e-n[0]),ep*(t-Ao[1])/Math.hypot(t-Ao[1],fu)+Kd[i][1]-s*(t-n[1])]}function ip(i,e=[3,-100]){let t=11,n=()=>(t=t*16807%2147483647)/2147483647,s=lr.map(()=>e.slice()),r=lr.map(()=>[]),a=[{t:0,p:e.slice(),i:-1}],o=e.slice(),l=lr.map((c,h)=>{let f=jd(h,...o);return{i:h,t0:0,t1:Jd[h]*(.7+.3*n()),to:[o[0]-ea*f[0],o[1]-ea*f[1]]}});for(;;){let c=l.reduce((d,g)=>g.t1<d.t1?g:d);if(c.t1>i)break;let{i:h}=c,f=s[h];r[h].push({t0:c.t0,t1:c.t1,a:f.slice(),b:c.to.slice()}),o=[o[0]+(c.to[0]-f[0])/6,o[1]+(c.to[1]-f[1])/6],s[h]=c.to,a.push({t:c.t1+uu/2,p:o.slice(),i:h});let u=jd(h,...o);c.t0=c.t1+uu,c.t1=c.t0+Jd[h]*(.85+.3*n()),c.to=[o[0]-ea*u[0],o[1]-ea*u[1]]}return{rides:r,shared:a,link:uu}}function kn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Kt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=sp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let A=0;A<a[h].length;++A)d.push(a[h][A][u]);let g=sp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function sp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new en(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let A=h.getComponent(u,g);o.setComponent(u+f,g,A)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var hi=16774114,v1=15904908,A1=15237226,xo=2760236,rp=16751150;function tt(i,e,{tint:t=0,at:n=[0,0,0],rot:s=[0,0,0],scale:r=[1,1,1],yaw:a=0}={}){let o=i.index?i.toNonIndexed():i,l=new Vt().compose(new N(...n),new fn().setFromEuler(new vi(...s)),new N(...r));o.applyMatrix4(l),a&&o.applyMatrix4(new Vt().makeRotationY(a));let c=o.attributes.position.count,h=new Ct(e);return o.deleteAttribute("uv"),o.setAttribute("color",new Bt(Float32Array.from({length:c*3},(f,u)=>[h.r,h.g,h.b][u%3]),3)),o.setAttribute("tint",new Bt(new Float32Array(c).fill(t),1)),o}var Gn=(i,e=22,t=16)=>new ki(i,e,t),x1=i=>new Ka(i.map(e=>new Ve(...e)),28),lp=(i,e,t)=>new js(new Zs(new N(...i),new N(...e)),1,t,12);function _1(){let t=new Ts;t.absellipse(.5-.115,0,.115,.115,-Math.PI/2,Math.PI/2),t.absellipse(-.5+.115,0,.115,.115,Math.PI/2,Math.PI*1.5);let n=new Ks(t,{depth:.022,bevelEnabled:!0,bevelSize:.01,bevelThickness:.008,bevelSegments:2,curveSegments:14,steps:1});n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)+1.5*Math.max(0,Math.abs(s.getX(r))-.3)**2);return n.computeVertexNormals(),n}var Jn=(i,e=1,t=0,n=0,s=0)=>{let r=i.attributes.position,a=new Float32Array(r.count*4);for(let o=0;o<r.count;o++)a.set([typeof e=="function"?e(r.getY(o)):e,t,n,s],o*4);return i.setAttribute("limb",new Bt(a,4)),i},ap=(i,e,t)=>new js(new Zs(new N(...i),new N(...e)),6,t,8);function y1(i){let e=new Vr([[0,0,0],[0,.13,-.012],[0,.27*i,-.05],[0,.385*i,-.125*i],[0,.44*i,-.225*i]].map(r=>new N(...r))),t=new js(e,18,1,16),n=t.attributes.position,s=new N;for(let r=0;r<=18;r++){let a=r/18;e.getPointAt(a,s);let o=.146*Math.pow(1-a,.8)+.012;for(let l=0;l<=16;l++){let c=r*17+l;n.setXYZ(c,s.x+(n.getX(c)-s.x)*o,s.y+(n.getY(c)-s.y)*o,s.z+(n.getZ(c)-s.z)*o)}}return t.computeVertexNormals(),[t,[s.x,s.y+.735,s.z]]}var M1=.5,w1=1.02;function cp({left:i=!1,belly:e=1,long:t=1,beard:n=1,braid:s=!1,eyes:r=!1,pack:a=!1,mitt:o=1,lens:l=rp}={}){let c=(A,p,m={})=>tt(A,p,{yaw:M1,...m}),h=(A,p,m={},M=0)=>Jn(tt(A,p,{yaw:w1,...m}),1,1,0,M),[f,u]=y1(t),d=(A=11,p=8)=>[A,p],g=kn([Jn(tt(_1(),hi,{tint:.82,at:[0,.012,0]}),0),...[-.17,.17].flatMap(A=>[Jn(tt(Gn(.075,...d()),xo,{at:[A,.085,.012],scale:[.95,.78,1.45]}),0),Jn(tt(new ri(.035,.02,.17),l,{at:[A,.105,.02]}),0),Jn(tt(ap([A,.11,0],[A*.55,.27,0],.066),xo),p=>bn.smoothstep(p,.1,.27))]),Jn(c(x1([[0,.2],[.13,.205],[.195,.25],[.212,.32],[.195,.41],[.15,.5],[.09,.56],[0,.575]]),hi,{tint:1,scale:[e,1,e]})),Jn(c(new Gi(.206*e,.022,6,24),xo,{rot:[Math.PI/2,0,0],at:[0,.315,0]})),Jn(c(new ri(.07,.06,.03),rp,{at:[0,.315,.215*e]})),...a?[Jn(c(Gn(1,...d()),8010530,{at:[0,.4,-.21],scale:[.13,.15,.09]})),Jn(c(Gn(1,...d()),15319178,{at:[0,.5,-.22],scale:[.12,.045,.05]}))]:[],...[-1,1].flatMap(A=>[Jn(c(ap([A*.15,.47,0],[A*.33,.43,.06],.056),hi,{tint:1}),1,0,A),Jn(c(Gn(.056,...d()),hi,{tint:1,at:[A*.33,.43,.06]}),1,0,A),Jn(c(Gn(.066*o,...d()),hi,{at:[A*.385,.425,.08]}),1,0,A)]),h(Gn(.145,16,12),v1,{at:[0,.64,.01]}),h(Gn(1,18,12),hi,{at:[0,.545,.092],scale:[.135,.175*Math.sqrt(n),.088]}),...s?[0,1,2].map(A=>h(Gn(.052-.009*A,...d()),A%2?16769728:hi,{at:[0,.425-.062*A,.15-.004*A]})):[h(Gn(1,14,10),hi,{at:[0,.545-.115*n,.135],scale:[.075,.12*n,.05],rot:[-.25,0,0]})],...[-1,1].map(A=>h(Gn(1,...d()),hi,{at:[A*.055,.607,.15],scale:[.066,.03,.035],rot:[0,0,-A*.35]})),h(Gn(.048,...d()),A1,{at:[0,.64,.172]}),...r?[-1,1].flatMap(A=>[h(Gn(.04,...d()),16777215,{at:[A*.052,.692,.128]}),h(Gn(.017,10,8),xo,{at:[A*.05,.69,.164]})]):[h(Gn(1,16,10),xo,{at:[0,.692,.052],scale:[.138,.05,.112]}),h(Gn(1,16,10),l,{at:[0,.692,.082],scale:[.108,.036,.094]})],h(new Gi(.152,.04,9,22),hi,{rot:[Math.PI/2-.1,0,0],at:[0,.742,0]}),h(f,hi,{tint:1,at:[0,.735,0]},1),h(Gn(.04,...d()),hi,{at:[u[0],u[1]+.003,u[2]-.007]},1),Jn(c(new Gi(.115,.036,8,18),hi,{tint:.35,rot:[Math.PI/2+.12,0,0],at:[0,.545,.005]}))]);if(i){g.scale(1,1,-1);let A=g.attributes;for(let p of Object.keys(A)){let m=A[p],M=m.itemSize;for(let b=0;b<m.count;b+=3)for(let y=0;y<M;y++){let T=m.array,S=(b+1)*M+y,v=(b+2)*M+y,_=T[S];T[S]=T[v],T[v]=_}}}return g}var op=`attribute vec3 color;attribute float tint;attribute vec4 limb;uniform vec3 up,tip;uniform vec4 pose,arms;uniform float side,nod;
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
    p=mix(a,d+e,w); n=normalize(mix(na,nd,w)); }`,hp=`varying vec3 k,n,w;varying float day;uniform float show;uniform vec4 pt;void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=SUN; if(!gl_FrontFacing) N=-N; float d=dot(N,L)*.5+.5, r=pow(1.-max(0.,dot(N,V)),3.), s=smoothstep(.30,.86,d)*(.35+.65*day);
    vec3 c=k*mix(vec3(.40,.24,.46),vec3(1.26,1.09,.94),s); c+=k*vec3(.34,.18,.28)*max(0.,-N.y)*.8; c+=vec3(1.,.62,.46)*r*(.12+.55*day)*smoothstep(.35,.85,d); c+=vec3(.34,.30,.26)*day*pow(max(0.,dot(reflect(-L,N),V)),28.);
    vec3 g=pt.xyz-w; float a=dot(g,g); c+=(k*.8+.2)*vec3(1.,.10,.36)*pt.w*max(0.,dot(N,g)/sqrt(a)+.35)*1.3/(1.+a*.10); gl_FragColor=vec4(c,show); }`;function up(i,e,t,n,s){let r={c:{value:new Ct(i)},up:{value:new N(0,1,0)},tip:{value:new N},pose:{value:new Rt},arms:{value:new Rt},side:{value:e?-1:1},nod:{value:0},show:{value:1},foot:{value:new N},flat_:{value:new N(0,1,0)}},a={...t,...r};return{uniforms:r,skin:new bt({transparent:!0,uniforms:a,vertexShader:`${n}${op}uniform vec3 c;varying vec3 k,n,w;varying float day;void main(){vec3 p,m;ride(p,m);k=mix(color,c,tint);n=normalize(mat3(modelMatrix)*m);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:s(n+hp)}),shade:new bt({...wc,uniforms:a,vertexShader:`${n}${op}uniform vec3 foot,flat_;varying vec3 w;varying float up_;void main(){vec3 p,m;ride(p,m);vec3 q=(modelMatrix*vec4(p,1.)).xyz;up_=dot(q-foot,flat_);w=q-SUN*(up_/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:s(n+"varying vec3 w;varying float up_;uniform float show;void main(){gl_FragColor=vec4(mix(vec3(1.),dark(w),show*(1.-smoothstep(1.,6.5,up_)*.45)),1.);}")})}}var wc={blending:tr,blendEquation:Rl,blendSrc:ls,blendDst:ls,depthTest:!1,depthWrite:!1,transparent:!0,side:nn},fp=(i,e,t)=>new bt({transparent:!0,side:nn,uniforms:{...i,show:{value:1}},vertexShader:`${e}attribute vec3 color;varying vec3 k,n,w;varying float day;void main(){k=color;n=normal;w=position;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:t(e+hp)});var{smoothstep:Ri,clamp:dn}=bn,Bn=(i,e,t)=>i+(e-i)*t,on=(()=>{let i=23;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),us=(i,e,t)=>new N(i,e,t),S1=us(1,1,1),_i=Math.PI*2,ur=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),xi=(i,e)=>{if(i<=e[0])return e[1];for(let t=2;t<e.length;t+=2)if(i<e[t])return Bn(e[t-1],e[t+1],Ri(i,e[t-2],e[t]));return e.at(-1)},fs=-4,Cn=38,_p=16752262,Tu=20.6,yn=2824243,$n=16774114,aa=15903036,yp=15742335,oa=1778496,Tc=1226144,fi=14274518,di=12.6,b1=2.1,Ec=di+2.7,Di=Ec+1.1,Qn=25,Su=34.2,Ln=-1,hn=-2,Cc=-3,pu=-4,T1=64,E1=65,dp=66,pp=67,Mp=68,C1=69,P1=70,Ls=us(-.17,.45,-1).normalize(),hr=[-31,-64,60],R1=i=>i.toArray().map(e=>e.toFixed(4)).join(),wp=`uniform float time,cut;uniform sampler2D nz;const vec3 S=vec3(${R1(Ls)});
  float hash(float n){return fract(sin(n*91.7)*4375.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float ns(vec2 p){vec2 i=floor(p),f=p-i;return texture2D(nz,(i+f*f*(3.-2.*f)+.5)/128.).r;}
  vec3 rim(float a){return mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a));}
  vec3 haze(vec3 c,vec3 w){ float d=length(w-cameraPosition); return mix(c,rim((w.x-cameraPosition.x)/max(8.,cameraPosition.z-w.z)),smoothstep(34.,120.,d)*.92); }
  // what a shiny surface sees: the evening sky, the glow round the light, and the glitter path under the disc
  vec3 sky(vec3 d,float sun){ float s=max(0.,dot(d,S)); vec3 c=mix(rim(d.x/(.35+abs(d.z))),vec3(.80,.30,.52),smoothstep(0.,.75,d.y)); if(d.y<0.) c=mix(c,vec3(.55,.05,.20),smoothstep(0.,-.25,d.y));
    float p=d.z<0.?d.x/-d.z+.10:9.; c=mix(c,vec3(dot(c,vec3(.4,.4,.2)))*vec3(1.05,.95,1.),.30); return c+sun*(vec3(1.,.72,.36)*(pow(s,420.)*7.+pow(s,30.)*.75)+vec3(1.,.62,.30)*exp(-p*p*70.)*exp(-max(d.y,0.)*4.)*.7); }`,Sp=`${wp} uniform highp sampler2DShadow s0,s1; uniform mat4 m0,m1; uniform sampler2D lm; uniform float lk;
  float look(highp sampler2DShadow m,vec3 u,float r){ if(any(lessThan(u,vec3(.002)))||any(greaterThan(u,vec3(.998)))) return 1.; if(gl_FragCoord.x>cut) return texture(m,u); return (texture(m,u)+texture(m,u+vec3(r,.35*r,0.))+texture(m,u+vec3(-.8*r,.7*r,0.))+texture(m,u+vec3(-.2*r,-r,0.)))*.25; }
  float fixed_(vec3 w){ return look(s0,(m0*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.0012),.0009); }
  float moving(vec3 w){ return look(s1,(m1*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.002),.0016); }
  float cloud(vec2 p){ if(gl_FragCoord.x>cut) return .85; return mix(.66,1.,smoothstep(.30,.62,ns(p*.055+vec2(time*.035,-time*.012))*.75+ns(p*.13+vec2(time*.05,3.))*.25)); }
  vec2 baked(vec2 p){ vec2 u=(p-vec2(${hr[0]}.,${hr[1]}.))/${hr[2]}.; vec2 e=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(0.),vec2(.04),1.-u); return texture2D(lm,u).rg*lk*e.x*e.y; } // how much of the sun and of the sky is hidden
  vec3 lit(vec3 k,vec3 N,float sun,float ao){ vec3 a=mix(vec3(.46,.12,.26),vec3(.40,.34,.56),N.y*.5+.5)+vec3(.46,.44,.44)*max(0.,N.z); return k*(a*ao+vec3(2.75,1.62,.86)*max(0.,dot(N,S))*sun); }
  // everything that lies flat on the board
  vec3 flat_(vec3 k,vec3 N,vec3 w,float shine,float metal){ vec2 b=baked(w.xz); float hi=smoothstep(.16,.20,w.y-(${fs}.)), sun=mix(1.-b.x,hi>0.?fixed_(w+vec3(0,.05,0)):1.,hi)*moving(w)*cloud(w.xz), ao=1.-b.y*.9*(1.-hi); vec3 V=normalize(cameraPosition-w), R=reflect(-V,N); float F=.04+.96*pow(1.-max(0.,dot(N,V)),4.);
    return mix(lit(k,N,sun,ao)+sky(R,sun)*F*shine*ao*(.45+.55*sun),k*(sky(R,sun)*(.50+.70*sun)*1.35+vec3(.06)+vec3(1.6,1.2,.7)*max(0.,dot(N,S))*sun)*ao,metal); }`,D1="varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",mu=(i,e,t)=>{let n=new _n(e,t||e,{depthTexture:new Ei(e,t||e,ci)});return n.depthTexture.compareFunction=fo,n.depthTexture.minFilter=n.depthTexture.magFilter=xn,n.depthTexture.name=i,n},gu=(i,e,t,n)=>{let s=new os(-t,t,n,-n,1,260);return s.position.copy(e).addScaledVector(i,130),s.up.set(0,1,0),Math.abs(i.y)>.99&&s.up.set(0,0,-1),s.lookAt(e),s.updateMatrixWorld(!0),s},vu=i=>new Vt().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),la=new zi(Uint8Array.from({length:16384},()=>on(0,256)),128,128,$r);la.wrapS=la.wrapT=Ss;la.magFilter=la.minFilter=xn;la.needsUpdate=!0;var ui={time:{value:0},nz:{value:la},cut:{value:1e9},s0:{value:null},s1:{value:null},m0:{value:new Vt},m1:{value:new Vt},lm:{value:null},lk:{value:0}},ta=(i={},e=!1)=>new bt({uniforms:{...ui,pw:{value:99},fl:{value:new N(.66,.64,7)},warn:{value:0},dim:{value:0},idle:{value:0},...i},defines:e?{CAB:1}:{},vertexShader:`attribute vec3 color;attribute float tint;varying vec3 k,n,w,o;varying float l;varying vec4 lamp;
    #ifdef CAB
    attribute vec4 ia;attribute vec4 ib;
    #endif
    void main(){ k=color;l=tint;o=position;lamp=vec4(0.); vec3 p=position,q=normal; mat4 M=modelMatrix;
    #ifdef CAB
      lamp=ia; float c,s; if(l<-3.5){ vec2 a=vec2(sign(p.x)*.46,.18); c=cos(ib.x/.18);s=sin(ib.x/.18); p.xy-=a; p.xy=vec2(p.x*c+p.y*s,p.y*c-p.x*s); q.xy=vec2(q.x*c+q.y*s,q.y*c-q.x*s); if(a.x>0.){ c=cos(ib.y);s=sin(ib.y); float z=sign(p.z)*.33; p.z-=z; p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); p.z+=z; q.xz=vec2(q.x*c+q.z*s,q.z*c-q.x*s); } p.xy+=a; }
      else { c=cos(ib.z);s=sin(ib.z); p.y-=.2; p.xy=vec2(p.x*c-p.y*s,p.y*c+p.x*s); q.xy=vec2(q.x*c-q.y*s,q.y*c+q.x*s); c=cos(ib.w);s=sin(ib.w); p.yz=vec2(p.y*c-p.z*s,p.z*c+p.y*s); q.yz=vec2(q.y*c-q.z*s,q.z*c+q.y*s); p.y+=.2; }
      M=modelMatrix*instanceMatrix;
    #endif
      n=normalize(mat3(M)*q); vec4 g=M*vec4(p,1.); w=g.xyz; gl_Position=projectionMatrix*viewMatrix*g; }`,fragmentShader:ur(`${Sp} varying vec3 k,n,w,o;varying float l;varying vec4 lamp;uniform float pw,warn,idle,dim;uniform vec3 fl;
    void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),R=reflect(-V,N); float h=w.y-(${fs}.), F=pow(1.-max(0.,dot(N,V)),4.);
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
      gl_FragColor=vec4(haze(c,w),1.); }`)}),bp=new zi(new Uint8Array([255,255,255,255]),1,1);bp.needsUpdate=!0;var _o=(i,{c:e=16777215,shine:t=.6,metal:n=0,map:s,...r}={})=>new bt({side:nn,transparent:!!s,depthWrite:!s,uniforms:{...ui,kind:{value:i},c:{value:new Ct(e)},shine:{value:t},metal:{value:n},map:{value:s||bp},head:{value:1e4},from:{value:-1},hot:{value:0},skip:{value:new Ve(-9,-9)},...r},vertexShader:`attribute vec2 a;attribute float e;varying vec3 w,n;varying vec2 v,u;varying float q;uniform float head;uniform int kind;
    void main(){ v=uv;u=a;q=e;n=normal; vec3 p=position; if(kind>2) p.y*=smoothstep(head+.02,head-.7,a.x); w=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:ur(`${Sp} varying vec3 w,n;varying vec2 v,u;varying float q;uniform int kind;uniform vec3 c;uniform float shine,metal,head,from,hot;uniform vec2 skip;uniform sampler2D map;
    void main(){ vec3 N=vec3(0.,1.,0.), k=c, add=vec3(0.); float a=1., sh=shine, me=metal, d=length(w-cameraPosition), near=gl_FragCoord.x<cut?1.-smoothstep(12.,34.,d):0., e=fwidth(u.y);
      if(kind==0){ a=texture2D(map,v).a; if(a<.02) discard; }
      else if(kind==1){ k=mix(vec3(.50,.022,.19),vec3(.66,.060,.17),smoothstep(-16.,12.,w.x)); vec2 g=w.xz/1.5, f=abs(fract(g)-.5), s=fwidth(g); float l=max(1.-smoothstep(0.,s.x*1.2,.5-f.x),1.-smoothstep(0.,s.y*1.2,.5-f.y)); k*=1.+.14*l*(1.-smoothstep(.15,.5,max(s.x,s.y))); k*=1.+(ns(w.xz*.7)-.5)*.10;
        float weave=sin(w.x*56.5)*sin(w.z*56.5)*.012; N=normalize(vec3(((ns(w.xz*2.1)-.5)*.035+weave)*near,1.,((ns(w.xz*2.1+9.)-.5)*.035+weave)*near)); } // the glass cloth under the varnish
      else if(kind==2){ N=normalize(n); float p=smoothstep(56.5,59.9,fract((u.x-time*7.+q)/60.)*60.); add=vec3(1.5,1.05,.45)*p*p; }
      else { float edge=head-.10*sin(u.y*9.)*hot; if(u.x<from||u.x>edge) discard; N=normalize(n);
        if(kind==3){ float s=ns(vec2(u.x*1.3,u.y*60.)); N=normalize(N+vec3((s-.5)*.10,0.,(ns(vec2(u.x*3.,u.y*40.+9.))-.5)*.10)); vec2 q2=w.xz*24.,i2=floor(q2); float g=step(.991,h2(i2))*(1.-smoothstep(.15,.5,length(fract(q2)-.5))); add=vec3(2.,1.5,.8)*g*smoothstep(.5,1.,sin(time*1.3+h2(i2+3.)*40.+cameraPosition.x*9.))*near; }
        else { float x=abs(u.y), l=abs(fract(u.x/1.5)-.5), s=e*.8; bool open=u.x>skip.x&&u.x<skip.y; k=vec3(.050,.022,.074)*(1.+(ns(w.xz*14.)-.5)*.22+(ns(w.xz*1.1)-.5)*.35); k*=1.-.22*(1.-smoothstep(.05,.13,abs(abs(x-.5)-.31))); // the wheels polish two tracks in each lane
          float paint=open?0.:(1.-smoothstep(.045,.045+s,x))*smoothstep(.27,.25,l); paint=max(paint,(1.-smoothstep(.016,.016+s,abs(x-.90)))*.55*(open&&(shine>.41||u.y<0.)?0.:1.)); k=mix(k,vec3(.95,.80,.62)*(.8+.2*ns(w.xz*9.)),paint); N=normalize(N+vec3(ns(w.xz*11.)-.5,0.,ns(w.xz*11.+5.)-.5)*.10); } }
      vec3 o=flat_(k,N,w,sh,me)+add; if(hot>0.) o=mix(o,vec3(1.7,.60,.10)+vec3(.5,.35,.1)*ns(w.xz*7.+time),clamp(hot*exp(-(head-u.x)*.75),0.,.92)); gl_FragColor=vec4(haze(o,w),a); }`)}),Zt=(i,e,t)=>new ri(i,e,t),mn=(i,e,t,n=24)=>new as(i,e,t,n);function qn(i,e,t,n,s=.04){let r=new Ts,a=i/2-n,o=t/2-n;n=Math.max(.02,n-s+.04),r.absarc(a,o,n,0,Math.PI/2),r.absarc(-a,o,n,Math.PI/2,Math.PI),r.absarc(-a,-o,n,Math.PI,Math.PI*1.5),r.absarc(a,-o,n,Math.PI*1.5,_i);let l=new Ks(r,{depth:e-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2,curveSegments:5});return l.rotateX(-Math.PI/2),l.translate(0,s,0),l}var Tp=(i,e,t,n,s=1)=>[tt(Zt(.34*s,.1*s,.26*s),aa,{tint:Ln,at:[i+n*.14*s,e,t]}),tt(Zt(.1*s,e,.26*s),aa,{tint:Ln,at:[i+n*.28*s,e/2,t]}),tt(Zt(.42*s,.1*s,.26*s),aa,{tint:Ln,at:[i+n*.46*s,.06*s,t]}),tt(Zt(.62*s,.05*s,.4*s),fi,{tint:Ln,at:[i+n*.46*s,.03*s,t]})],Ep=i=>i.rows||7,Cp=i=>(i.h-.85)/(Ep(i)-1);function I1(i){let{w:e,h:t,d:n,body:s=3873880,trim:r=yp}=i,a=[tt(qn(e,t,n,.22),s,{tint:hn,at:[0,.3,0]}),tt(qn(e+.14,.2,n+.14,.24),r,{tint:hn,at:[0,t+.22,0]}),tt(qn(e-.5,.1,n-.5,.12),yn,{at:[0,t+.38,0]}),tt(qn(e+.12,.14,n+.12,.24),r,{tint:hn,at:[0,.26,0]})],o=6;for(let f of[-1,1])for(let u=0;u<o;u++)a.push(...Tp(f*e/2,.86,(u-(o-1)/2)*n/(o+.2),f));let l=6,c=Ep(i),h=f=>(f-(l-1)/2)*e*.15;for(let f=0;f<c;f++){let u=.66+f*Cp(i);u>1.62&&a.push(tt(Zt(e*.93,.035,.09),s,{tint:hn,at:[0,u-.17,n/2+.045]}));for(let d=0;d<l;d++)(Math.abs(h(d))>1.2||u>1.62)&&a.push(tt(Zt(e*.124,.27,.04),oa,{tint:1+f+d/16,at:[h(d),u,n/2+.045]}))}a.push(tt(Zt(2.24,1.34,.09),r,{tint:hn,at:[0,.8,n/2+.03]}),tt(Zt(2.02,1.2,.05),oa,{at:[0,.72,n/2+.06],tint:C1}),tt(Zt(2.5,.07,.42),r,{tint:hn,at:[0,1.52,n/2+.2]}),tt(Zt(.05,1.2,.06),r,{at:[0,.72,n/2+.07]}));for(let f of[-1,1])a.push(tt(mn(.55,.62,.24),$n,{tint:hn,at:[f*e*.24,t+.52,-.1]}),tt(mn(.46,.46,.05),yn,{at:[f*e*.24,t+.635,-.1]}));return a.push(tt(Zt(.7,.34,.5),fi,{at:[0,t+.6,-n*.28]}),tt(mn(.05,.05,.7,8),yn,{at:[e*.42,t+.75,n*.3]}),tt(mn(.13,.16,.26,14),13836602,{tint:P1,at:[e*.42,t+1.16,n*.3]}),tt(mn(.1,.1,.02,16),$n,{at:[-e*.4,t+.43,n*.34]})),kn(a)}var B1=()=>kn([0,1,2,3].map(i=>tt(Zt(.86,.03,.13),$n,{tint:hn,rot:[0,i*Math.PI/4,0]})).concat(tt(mn(.1,.1,.07,12),yn)));function L1(){let e=(t,n,s)=>Array.from({length:8},(r,a)=>tt(Zt(.085,.07,.03),(a+s)%2?yn:$n,{at:[-.3+a*.085,n,t*.402]}));return kn([tt(qn(1.5,.32,.74,.17,.06),16761876,{tint:hn,at:[0,.2,0]}),tt(qn(.84,.31,.64,.15,.07),16761876,{tint:hn,at:[-.08,.5,0]}),tt(Zt(.66,.17,.735),oa,{tint:Cc,at:[-.08,.65,0]}),tt(Zt(.935,.17,.48),oa,{tint:Cc,at:[-.08,.65,0]}),tt(Zt(.28,.14,.2),$n,{at:[-.08,.87,0],tint:Mp}),tt(Zt(1.36,.1,.66),yn,{at:[0,.17,0]}),...[-1,1].map(t=>tt(Zt(.07,.09,.7),fi,{tint:Ln,at:[t*.755,.24,0]})),...[-1,1].flatMap(t=>[...e(t,.44,0),...e(t,.37,1),tt(Zt(.1,.06,.08),16761876,{tint:hn,at:[.22,.6,t*.4]}),...[-.46,.46].flatMap(n=>[tt(mn(.18,.18,.15,18),yn,{tint:pu,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),tt(mn(.1,.1,.165,14),fi,{tint:pu,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),tt(Zt(.17,.045,.17),yn,{tint:pu,at:[n,.18,t*.33]})]),tt(Zt(.05,.11,.17),$n,{at:[.78,.39,t*.23],tint:T1}),tt(Zt(.05,.11,.17),10228264,{at:[-.78,.39,t*.23],tint:E1}),tt(Zt(.055,.11,.07),14711312,{at:[-.776,.39,t*.345],tint:t<0?dp:pp}),tt(Zt(.055,.09,.06),14711312,{at:[.776,.39,t*.35],tint:t<0?dp:pp})])])}var F1=()=>kn([-1,1].flatMap(i=>[tt(qn(2.1,.5,.42,.2),yn,{at:[0,.02,i*.62]}),...[-.7,-.23,.23,.7].map(e=>tt(mn(.15,.15,.46,14),$n,{at:[e,.27,i*.62],rot:[Math.PI/2,0,0]})),...Array.from({length:9},(e,t)=>tt(Zt(.08,.04,.46),fi,{at:[-.84+t*.21,.525,i*.62]}))]).concat(tt(mn(.42,.46,.16,20),yn,{at:[0,.52,0]}))),N1=()=>kn([tt(qn(1.9,.62,1.25,.2,.07),Tc,{tint:hn,at:[-.12,.58,0]}),tt(qn(.86,.95,.62,.12,.05),Tc,{tint:hn,at:[.22,1.16,.3]}),tt(Zt(.955,.54,.46),oa,{tint:Cc,at:[.22,1.68,.3]}),tt(Zt(.66,.54,.715),oa,{tint:Cc,at:[.24,1.68,.3]}),tt(qn(.5,.3,1.16,.1),$n,{tint:hn,at:[-.95,.86,0]}),tt(mn(.07,.07,.5,10),yn,{at:[-.55,1.4,-.35]}),tt(mn(.1,.12,.16,12),16742943,{at:[.22,2.18,.3],tint:Mp}),...[0,1,2].map(i=>tt(Zt(.3,.03,.03),yn,{at:[-.55,1,.64]})).map((i,e)=>i.translate(0,-e*.09,0))]),mp=(i,e)=>tt(lp([0,0,0],[i,0,0],e),Tc,{tint:hn}),gp=i=>tt(mn(i,i,.34,16),$n,{tint:hn,rot:[Math.PI/2,0,0]}),U1=()=>kn([tt(new as(.34,.34,.66,16,1,!1,0,Math.PI),aa,{tint:Ln,rot:[Math.PI/2,0,0],at:[.2,-.06,0]}),...[-.24,-.08,.08,.24].map(i=>tt(new Ha(.055,.2,6),$n,{at:[-.02,-.42,i],rot:[0,0,Math.PI*.85]}))]),O1={can:i=>({r:.8,g:[tt(mn(.54,.54,1.02),i,{tint:hn,at:[0,.62,0]}),tt(mn(.5,.54,.05),i,{tint:hn,at:[0,1.155,0]}),tt(mn(.5,.5,.04),fi,{tint:Ln,at:[0,1.185,0]}),tt(mn(.505,.54,.07),i,{tint:hn,at:[0,.08,0]}),...[0,1].map(e=>tt(Zt(.72,.012,.05),yn,{at:[0,1.208,0],rot:[0,Math.PI/4+e*Math.PI/2,0]})),tt(new as(.545,.545,.98,8,1,!0,-.35,.7),$n,{at:[0,.62,0]}),...[.3,.56,.82].map(e=>tt(Zt(.16,.05,.02),yn,{at:[0,e+.06,.548]})),tt(mn(.64,.66,.05),yn,{at:[0,.025,0]})]}),res:()=>({r:.85,g:[tt(Zt(.92,.3,.6),1905702,{tint:hn,at:[0,.19,0]}),...[-1,1].flatMap(i=>[tt(Zt(.2,.335,.62),fi,{tint:Ln,at:[i*.5,.19,0]}),tt(new as(.02,.16,.2,4,1,!1,Math.PI/4),fi,{tint:Ln,scale:[1,1,2.6],at:[i*.62,.1,0]})])]}),cap:()=>({r:.75,g:[tt(qn(.7,.4,.56,.06),13208154,{tint:hn,at:[0,.03,0]}),...[-1,1].map(i=>tt(qn(.2,.44,.6,.05),fi,{tint:Ln,at:[i*.4,.02,0]}))]}),chip:()=>({r:1.5,g:[tt(qn(1.8,.42,1.8,.08),2167851,{tint:hn,at:[0,.16,0]}),tt(mn(.1,.1,.012,14),$n,{at:[-.66,.586,.66]}),...[-1,1].flatMap(i=>[-.6,-.2,.2,.6].flatMap(e=>Tp(i*.9,.3,e,i,.62)))]}),xtal:()=>({r:1,g:[tt(qn(1.4,.4,.6,.29,.07),fi,{tint:Ln,at:[0,.06,0]}),tt(qn(1.56,.07,.76,.37,.02),fi,{tint:Ln,at:[0,.02,0]})]}),coil:()=>({r:.95,g:[tt(new Gi(.46,.17,10,30),3107644,{rot:[Math.PI/2,0,0],at:[0,.27,0]}),...Array.from({length:17},(i,e)=>{let t=e/19*_i+.5;return tt(new Gi(.215,.042,6,12),14711354,{tint:Ln,rot:[0,-t,0],at:[Math.cos(t)*.46,.27,Math.sin(t)*.46]})})]})};function yo(i,e=.9){let t=i.map(s=>new Ve(...s)),n=[t[0].clone()];for(let s=1;s<t.length-1;s++){let r=t[s-1],a=t[s],o=t[s+1],l=Math.min(e,r.distanceTo(a)/2,a.distanceTo(o)/2),c=a.clone().lerp(r,l/r.distanceTo(a)),h=a.clone().lerp(o,l/a.distanceTo(o));for(let f=0;f<=8;f++){let u=f/8;n.push(new Ve(c.x*(1-u)**2+2*a.x*u*(1-u)+h.x*u*u,c.y*(1-u)**2+2*a.y*u*(1-u)+h.y*u*u))}}return n.push(t.at(-1).clone()),Pp(n)}function Pp(i){let e=[0];for(let s=1;s<i.length;s++)e.push(e[s-1]+i[s].distanceTo(i[s-1]));let t=e.at(-1),n=s=>{s=dn(s,0,t);let r=1,a=e.length-1;for(;r<a;){let l=r+a>>1;e[l]<s?r=l+1:a=l}let o=(s-e[r-1])/(e[r]-e[r-1]||1);return[Bn(i[r-1].x,i[r].x,o),Bn(i[r-1].y,i[r].y,o)]};return{out:i,at:e,len:t,pos:n,dir:(s,r=.35)=>{s=dn(s,r,t-r);let a=n(s-r),o=n(s+r);return Math.atan2(-(o[1]-a[1]),o[0]-a[0])}}}var Rp=i=>i.map((e,t)=>{let n=i[Math.max(0,t-1)],s=i[Math.min(i.length-1,t+1)],r=t&&t<i.length-1,a=e.clone().sub(n).normalize(),o=s.clone().sub(e).normalize(),l=(r?a.clone().add(o):t?a:o).normalize(),c=1/Math.max(.5,r?l.dot(a):1);return[-l.y*c,l.x*c]}),Au=(i,e,t)=>{let n=Rp(i.out),s=i.out.map((r,a)=>new Ve(r.x+n[a][0]*e,r.y+n[a][1]*e));return Pp(t?s.reverse():s)};function xu(i,e,t=[]){let n=[],s=[],r=[],a=[],o=[];i.forEach((c,h)=>{let f=Rp(c.out);for(let u=0;u<e.length-1;u++){let[d,g]=e[u],[A,p]=e[u+1],m=Math.hypot(A-d,p-g),M=-(p-g)/m,b=(A-d)/m,y=n.length/3;c.out.forEach((T,S)=>{let[v,_]=f[S];for(let[I,D]of[e[u],e[u+1]])n.push(T.x+v*I,D,T.y+_*I),s.push(v*M,b,_*M),r.push(c.at[S],I),a.push(t[h]||0);S&&o.push(y+2*S-2,y+2*S-1,y+2*S,y+2*S,y+2*S-1,y+2*S+1)})}});let l=new Kt().setAttribute("position",new Bt(n,3)).setAttribute("normal",new Bt(s,3)).setAttribute("a",new Bt(r,2)).setAttribute("e",new Bt(a,1));return l.setIndex(o),l}var Sc=1.5,vp=4.7,_u=2,z1=2.6,ra=9;function yu({i,o:e,fi:t,fo:n},{every:s,seed:r=0,inside:a=3,fork:o=0,line:l=0}){let c=.03333333333333333,h={i,o:e,fi:t,fo:n},f={};for(let v in h)if(h[v]){let _=h[v],I=Math.ceil(_.len*4),D=Array.from({length:I+1},(O,U)=>{let R=U/4,P=Math.abs(_.dir(R+.45)-_.dir(R-.45))/.9,W=v==="i"||v==="fi"?_.len-R:R;return Math.min(vp,Math.sqrt(1.9/Math.max(.02,P)),W<3.5?2.5:9)});for(let O=I-1;O>=0;O--)D[O]=Math.min(D[O],Math.sqrt(D[O+1]**2+2*1.7*.25));f[v]=O=>D[dn(Math.round(O*4),0,I)]}let u=(v,_,I)=>{let D=[1e9],O=Array.from({length:Math.ceil(_.len*5)},(U,R)=>_.pos(R/5));for(let U=I;U<v.len;U+=.2){let[R,P]=v.pos(U);O.forEach(([W,j],Z)=>{let oe=Math.hypot(R-W,P-j);oe<D[0]&&(D=[oe,U,Z/5])})}return D},d=1e9,g=-1e9,A=0;if(t){let v=u(t,e,o-3);d=v[1],g=e.len-v[2];for(let _=n.len;_>0;_-=.1){let[I,D]=n.pos(_),O=n.len-_,[U,R]=e.pos(e.len-O);if(Math.hypot(I-U,D-R)>.12){A=O;break}}}let p=Math.round(Cn/s),m=[],M=[],b=[],y=Array.from({length:p},(v,_)=>(_+.5+.22*Math.sin(_*2.4+r))*s),T=[],S=0;for(let v=0;v<Cn*30*4;v++){let _=v*c,I=_%Cn,D=t&&I>di+.25&&I<Qn+.7,O=t&&I>di+.25&&I<Qn-1.2;for(;S<p*4&&y[S%p]+Cn*Math.floor(S/p)<=_;)T.push(0),S++;let U=(R,P)=>m.push({way:R,s:0,v:P,a:0,p:0,q:0,on:0,l:0,r:0,born:_,rec:[],roll:0});T.length&&!m.some(R=>(R.way==="i"||R.way==="fi")&&R.s<3)&&(T.pop(),U("i",vp));for(let R of M)if(!R.gone&&R.at<=_&&!(R.way==="o"&&t&&I>di-4&&I<Qn+.7)&&!m.some(P=>P.way===R.way&&P.s<3)){R.gone=!0,U(R.way,1);break}for(let R of m){let P=h[R.way],W=R.way==="o"||R.way==="fo",j=P.len-R.s,Z=f[R.way](R.s+.3),oe=1e9,$=0,re=He=>{He-R.s-Sc/2<oe&&He>R.s&&(oe=He-R.s-Sc/2,$=R.v)};!W&&t&&(R.way==="i"&&O&&R.s<o-3.2&&(R.way="fi"),R.way==="fi"&&!O&&I>Qn-1.2&&R.s<o-5&&(R.way="i"),R.s<o&&I>di+.25&&I<Di&&(Z=Math.min(Z,2.7)),R.way==="fi"&&I>di&&I<Di+.1&&R.s<o-2.8&&re(o-1.95),R.way==="i"&&D&&R.s<l&&re(l)),R.way==="fi"&&R.s<d-2.4&&m.some(He=>{let ee=h[He.way].len-He.s;return He.way==="o"&&ee>g-1.6&&ee<g+2.2+(He.v+1)*1.7})&&re(d-1.75),R.way==="o"&&j>g+2.2&&m.some(He=>He.way==="fi"&&He.s>d-2.2&&He.s<d+2)&&re(P.len-g-1.7),R.way==="fo"&&j>A+2&&m.some(He=>{let ee=h[He.way].len-He.s;return He.way==="o"&&ee>A-1.4&&ee<A+2+He.v*1.05})&&re(P.len-A-1.1);for(let He of m)if(He!==R){let ee=h[He.way];if((He.way==="o"||He.way==="fo")!==W)continue;let Oe=He.way===R.way,Je=W?j-(ee.len-He.s):He.s-R.s;if(Je<=0||!Oe&&(W?ee.len-He.s>A+.4:He.s>o+1.3||R.s>o+1.3))continue;Je-Sc<oe&&(oe=Je-Sc,$=R.v-He.v)}let de=.75+Math.max(0,R.v*.85+R.v*$/(2*Math.sqrt(_u*z1))),ve=dn(_u*(1-(R.v/Math.max(.3,Z))**4-(oe<900?(de/Math.max(.05,oe))**2:0)),-6,_u);R.a+=(ve-R.a)*.4}for(let R of m){let P=h[R.way],W=Math.max(0,R.v+R.a*c);R.a=(W-R.v)/c,R.s+=(R.v+W)/2*c,R.v=W,R.roll+=W*c,R.q+=((-R.a*.03-R.p)*150-R.q*11)*c,R.p+=R.q*c;let j=R.a<-.55||R.v<.12?1:0,Z=R.way==="i"&&D&&R.s>o&&R.v<1.2&&R.s>l-9;R.on+=(j-R.on)*.36,R.l+=((Z||R.way==="fi"&&R.s<o+2.6?1:0)-R.l)*.5,R.r+=((Z||R.way==="fo"&&P.len-R.s>A-1.5?1:0)-R.r)*.5;{let[oe,$]=P.pos(R.s),re=P.dir(R.s,.5),de=R.rec.length?R.rec.at(-ra+2):re,ve=re;for(;ve-de>Math.PI;)ve-=_i;for(;ve-de<-Math.PI;)ve+=_i;let He=dn(P.dir(R.s+.7)-P.dir(R.s-.1),-.6,.6);R.rec.push(oe,$,ve,R.on,R.l,R.r,R.p,R.roll,He*R.v)}}for(let R=m.length;R--;){let P=m[R],W=h[P.way];P.s<W.len-.02||(m.splice(R,1),(P.way==="i"||P.way==="fi")&&M.push({way:P.way==="i"?"o":"fo",at:_+a}),P.born>=Cn*2&&P.born<Cn*3&&b.push(P))}}return b.map(v=>({fresh:v.way[0]==="f",t0:v.born-Cn*2,n:v.rec.length/ra,d:new Float32Array(v.rec)}))}var bc=2.6,bu=.3,Qi=bu+3*bc,na=[-5,-17.2],k1=[[-4.4,-20.2],[-5.4,-20.4],[-5.9,-20.5]];function Dp(i){let e=new Dn,t=new Dn,n=fs,s=new ni,r=new ni,a=new Zn({colorWrite:!1,side:nn});e.add(t);let o=(V,q,ye=0,Me=0,Ue=n)=>{let et=new Ut(V,q);return et.position.set(ye,Ue,Me),et.frustumCulled=!1,t.add(et),et},l=(V,q=0,ye=0,Me=n)=>{let Ue=new Ut(V,a);Ue.position.set(q,Me,ye),Ue.frustumCulled=!1,s.add(Ue)},c=o(new Yt(900,320),new bt({depthWrite:!1,uniforms:{time:ui.time,cut:ui.cut,nz:ui.nz},vertexShader:D1,fragmentShader:ur(`${wp}varying vec3 w;void main(){ vec2 a=(w.xy-cameraPosition.xy)/(cameraPosition.z-w.z); vec3 c=mix(rim(a.x),mix(vec3(1.,.13,.45),vec3(1.,.62,.30),smoothstep(-.4,.4,a.x)),smoothstep(0.,.25,a.y));
    float r=length(a-vec2(-.10,.05)), e=fwidth(r); vec3 disc=mix(vec3(1.,.62,.26),vec3(1.,.88,.58),smoothstep(-.03,.11,a.y)); c+=vec3(.42,.24,.06)*exp(-r*7.)+vec3(.5,.25,.05)*exp(-max(0.,r-.084)*42.)*.55; c=mix(c,disc,1.-smoothstep(.0845-e,.0845+e,r));
    if(gl_FragCoord.x<cut&&a.y>.01&&a.y<.31){ vec2 q=vec2(a.x*3.2-time*.0035,a.y*19.); float f=ns(q)*.55+ns(q*vec2(2.3,2.1)+7.)*.28+ns(q*vec2(5.1,4.3)+time*.01)*.17, k=smoothstep(.50,.78,f)*smoothstep(.015,.06,a.y)*(1.-smoothstep(.17,.30,a.y)), up=smoothstep(.50,.78,ns(q+vec2(0.,-.30))*.55+ns(q*vec2(2.3,2.1)+vec2(7.,6.4))*.28+.085); // thin clouds, burning on the side of the sun
    vec3 cl=mix(vec3(1.,.70,.40),vec3(.93,.25,.44),clamp(up+r*.9,0.,1.)); c=mix(c,cl,k*(r<.0845?.62:.55)); } gl_FragColor=vec4(c,1.); }`)}),0,-240,40);c.renderOrder=.6;let h=o(new Kt().setAttribute("position",new Bt(new Float32Array(9),3)),new Zn({colorWrite:!1,depthWrite:!1}));h.renderOrder=-9,e.add(h),o(new Yt(320,240).rotateX(-Math.PI/2),_o(1,{shine:.62}),0,-100).renderOrder=.5;let f=[{x:-9.5,z:-38,k:"1"},{x:1,z:-47,k:"2"},{x:7.6,z:-39,k:"N"}],u={x:-2.9,z:-23.6},d={w:5.2,h:4.6,d:3.6},g={w:3.9,h:3.5,d:2.9,rows:6,body:Tc,trim:$n},A={two:yo([[1,-3],[1,-25],[1,-46.7]],2),one:yo([[-16,-18],[-16,-22],[-9.5,-28.5],[-9.5,-37.7]],2),n:yo([[17,-21],[17,-24],[7.6,-33.4],[7.6,-38.7]],2),fresh:yo([[1,-3],[1,-14.9],[-2.9,-18.8],[-2.9,-23.7]],2.2)},p=11.9,m=A.fresh.len-1.55,M=[...f.map(V=>[V.x,V.z,4.1]),[u.x,u.z,3.6],[...na,1],[-5.5,-20.4,1.9],[-2.7,-12.2,1.2],[-1.1,-11.5,1.1],[-4.4,-14.4,1.2],[-1.5,-14.7,1]],b=(V,q,ye)=>M.every(Me=>Math.hypot(Me[0]-V,Me[1]-q)>Me[2]+ye);for(let V of Object.values(A))for(let q=0;q<=V.len;q+=.8)M.push([...V.pos(q),1.75]);let y=[],T=[],S=[],v=(V,q)=>{let ye=yo(V,.02),Me=[];for(let Ue=0;Ue<=ye.len;Ue+=.6){let et=ye.pos(Ue);if(!b(...et,q*.15))return;Me.push([...et,q*.15+.1])}M.push(...Me);for(let Ue=0;Ue<q;Ue++){let et=(Ue-(q-1)/2)*.3;y.push(Au(ye,et)),T.push(on(0,60));for(let[fe,Ee,xt]of[[0,0,1],[ye.len,V.length-2,V.length-1]]){let Mt=ye.pos(fe),Xt=Math.atan2(V[xt][1]-V[Ee][1],V[xt][0]-V[Ee][0]);S.push([Mt[0]-Math.sin(Xt)*et,Mt[1]+Math.cos(Xt)*et])}}};v([[-9,-9],[-5.4,-9],[-4.2,-10.2],[-2.6,-10.2]],4),v([[4.4,-12],[4.4,-19],[8.4,-23],[8.4,-27]],5),v([[-1.6,-28],[-1.6,-33],[-4.4,-35.8],[-4.4,-50]],6),v([[-6.3,-24],[-6.3,-27.6],[-4.7,-29.2],[-4.7,-34]],5),v([[-9.6,-14.6],[-7.6,-14.6],[-7,-15.2],[-7,-18]],3);for(let V=0;V<1300&&y.length<220;V++){let q=on()**(V<400?3.5:1.2),ye=3+Math.floor(on(0,4)),Me=Math.floor(on(0,8))*Math.PI/4,Ue=Me+(on()<.5?1:-1)*Math.PI/4,et=on()<.5?Me:Ue,fe=[[on(-1,1)*(8+q*26),-8-q*62]];for(let[Ee,xt]of[[Me,on(2,6)],[Ue,on(1.5,4)],[et,on(1,5)]]){let Mt=fe.at(-1);fe.push([Mt[0]+Math.cos(Ee)*xt,Mt[1]+Math.sin(Ee)*xt])}v(fe,ye)}o(xu(y,[[-.055,.004],[-.03,.03],[.03,.03],[.055,.004]],T),_o(2,{c:16749977,shine:1.2,metal:.25})),o(kn(S.map(([V,q])=>new ja(.055,.15,14).rotateX(-Math.PI/2).translate(V,.034,q))),_o(0,{c:16756832,metal:.7}));let _=document.createElement("canvas");_.width=1024,_.height=512;let I=_.getContext("2d"),D=[],O=V=>{let q=D.indexOf(V);return q<0&&(q=D.push(V)-1),q},U=[],R=[],P=(V,q,ye,Me,Ue,et,fe)=>{let Ee=O(V),xt=new Yt(q,q*(fe?.25:.4)),Mt=xt.attributes.uv;for(let Xt=0;Xt<4;Xt++)Mt.setXY(Xt,(Ee%4+Mt.getX(Xt))/4,1-(Math.floor(Ee/4)+1-Mt.getY(Xt))/8);fe||xt.rotateX(-Math.PI/2),R.push(xt.translate(Me,Ue,et).applyMatrix4(ye))},W=["503","404","200","502","504","429","301","418"],j=["NE555","RAFT","PAXOS","SRE-1"],Z=[3057382,9059824,1911659,3057382],oe=0,$=(V,q,ye,Me,Ue)=>{let et=O1[V](Z[Ue%4]),fe=new Vt().makeRotationY(Me).setPosition(q,0,ye),Ee=Math.abs(Me)>.8?new Vt().makeRotationY(0).setPosition(q,0,ye):fe;return U.push(...et.g.map(xt=>xt.applyMatrix4(fe))),V==="res"&&P(W[Ue%8],1.05,fe,0,.352,0),V==="chip"&&(P(j[Ue%4],1.5,fe,0,.592,-.12),P("2026",.9,fe,.18,.592,.34)),V==="can"&&P("100\xB5F",1,Ee,0,1.215,0),V==="xtal"&&P("16.000",1.1,fe,0,.472,0),P({can:"C",res:"R",cap:"C",chip:"U",xtal:"Y",coil:"L"}[V]+ ++oe,.9,new Vt().setPosition(q,0,ye),V==="chip"?-1:.1,.018,et.r*(V==="chip"?.95:1)+.22),M.push([q,ye,et.r]),et.r};$("res",-1.1,-11.5,0,0),$("can",-2.7,-12.2,.4,0),$("cap",-6.2,-11.6,-Math.PI/4,0),$("chip",-9,-21.6,0,0),$("coil",-4.4,-14.4,0,0),$("xtal",-1.5,-14.7,Math.PI/4,0),$("res",3.9,-19.5,0,1);let re=["res","can","chip","cap","res","coil","cap","xtal","res"];for(let V=0,q=0;V<900&&q<58;V++){let ye=on()**(V<200?3:1.2),Me=-11-ye*62,Ue=on(-1,1)*(7+ye*30),et=re[q%9];b(Ue,Me,{chip:1.55,can:.85}[et]||1)&&($(et,Ue,Me,Math.floor(on(-1,2))*Math.PI/4,q+2),q++)}for(let V=0;V<46;V++){let q=V*2.4,ye=.09*Math.sqrt(V)*1.25,Me=Math.max(0,.52-ye*.75);U.push(tt(new ki(.125,9,7),aa,{tint:Ln,at:[na[0]+Math.cos(q)*ye,.11+Me,na[1]+Math.sin(q)*ye]}))}for(let V=0;V<46;V++){let q=(V-22.5)*4.4+on(-1.5,1.5),ye=-on(76,104),Me=on()**2*6+1.4,Ue=on(2.4,5.6);U.push(tt(Zt(Ue,Me,3),4856914,{at:[q,Me/2,ye]}),tt(Zt(Ue+.4,.25,3.3),yp,{at:[q,Me,ye]})),V%3===0&&U.push(tt(mn(.06,.06,3,6),yn,{at:[q+Ue*.3,Me+1.5,ye]}))}let de=kn(U);o(de,ta()),l(de);let ve=1.16,He=(V,q,ye,Me)=>{let Ue=o(xu(V,ye?[[-.99,q+.1],[-.975,q+.116],[.975,q+.116],[.99,q+.1]]:[[-ve,0],[-ve+.02,q+.07],[-ve+.07,q+.1],[ve-.07,q+.1],[ve-.02,q+.07],[ve,0]]),_o(ye?4:3,{c:16628844,shine:ye?q?.4:.42:1,metal:ye?0:1,...Me}));Ue.renderOrder=ye?.2:.3},ee=[A.one,A.two,A.n],We={value:m},Oe={value:0},Je={value:p-2.3};He(ee,0,0),He(ee,0,1,{skip:{value:new Ve(p-2.4,p+3.4)}}),He([A.fresh],-.004,0,{head:We,from:Je,hot:Oe}),He([A.fresh],-.004,1,{head:We,from:Je,hot:Oe,skip:{value:new Ve(-9,p+3)}});let ue=(V,q)=>{let ye=o(xu(V,[[-1.62,.01],[-1.16,.01],[1.16,.01],[1.62,.01]]),new bt({side:nn,transparent:!0,depthWrite:!1,uniforms:{head:{value:1e4},from:{value:-1},plan:{value:0},...q},vertexShader:"attribute vec2 a;varying vec2 u;varying vec3 w;void main(){u=a;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:ur("varying vec2 u;varying vec3 w;uniform float head,from,plan;void main(){ if(u.x<from) discard; float v=abs(u.y), e=fwidth(u.y); vec4 c=vec4(.10,.0,.06,.62*pow(1.-smoothstep(1.10,1.60,v),1.6)*(1.-smoothstep(40.,80.,-w.z))); if(u.x>head) c=vec4(1.,.88,.78,plan*.85*(1.-smoothstep(.035,.035+e,abs(v-1.05)))*step(.24,abs(fract(u.x/.9)-.5))); gl_FragColor=c; }")}));return ye.renderOrder=0,ye},it={value:0};ue(ee),ue([A.fresh],{head:We,from:Je,plan:it});let pt=(V,q,ye,Me,Ue)=>{let et=document.createElement("canvas");et.width=512,et.height=Math.round(512*Ue/Me);let fe=et.getContext("2d"),Ee=new si(et);Ee.colorSpace=rn,Ee.anisotropy=4;let xt=()=>{fe.fillStyle=q,fe.fillRect(0,0,et.width,et.height),fe.strokeStyle=ye,fe.lineWidth=16,fe.strokeRect(18,18,et.width-36,et.height-36),fe.fillStyle=ye,fe.textAlign="center",fe.textBaseline="middle",fe.font=`700 ${et.height*.66}px Oswald,"Arial Narrow",sans-serif`,fe.fillText(V,et.width/2,et.height*.545),Ee.needsUpdate=!0};return xt(),document.fonts?.load("700 40px Oswald").then(xt,()=>{}),new Ut(new Yt(Me,Ue),new Zn({map:Ee,fog:!1}))},mt=new Yt(1,1).rotateX(-Math.PI/2).translate(0,0,.5),ft=B1(),ie=[],Y=(V,q,ye,Me,Ue,et,fe)=>{let Ee=I1(q),xt=q.h+1.02,Mt=kn([...[-1,1].flatMap(It=>[tt(Zt(.12,.8,.12),yn,{at:[It*Me*.32,q.h+.7,.44]}),tt(Zt(.07,.9,.07),yn,{at:[It*Me*.32,q.h+.72,.16],rot:[-.42,0,0]})]),tt(Zt(Me+.08,Ue+.08,.1),yn,{at:[0,xt+Ue/2,.435]}),tt(Zt(Me+.14,.07,.18),fi,{tint:Ln,at:[0,xt+Ue+.05,.44]})]),Xt=o(Ee,ta({fl:{value:new N(.66,Cp(q),V.x)}}),V.x,V.z),Jt=o(Mt,ta(),V.x,V.z),cn=pt(ye,et,fe,Me,Ue);cn.position.set(V.x,n+xt+Ue/2,V.z+.5),cn.frustumCulled=!1,t.add(cn),l(Ee,V.x,V.z),l(Mt,V.x,V.z);let vt=o(mt,new bt({transparent:!0,depthWrite:!1,blending:Yr,uniforms:{a:{value:1}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x*2.,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:ur("varying vec2 u;uniform float a;void main(){ float x=abs(u.x)/(.42+u.y*.58); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(1.-smoothstep(.15,1.,x))*pow(1.-u.y,1.7)*smoothstep(0.,.03,u.y),1.); }")}),V.x,V.z+q.d/2+.06,n+.135);vt.scale.set(q.w*1.25,1,5.2),vt.renderOrder=1;let wt=[-1,1].map(It=>o(ft,ta(),V.x+It*q.w*.24,V.z-.1,n+q.h+.675));return ie.push(wt),{u:Xt.material.uniforms,s:cn.material.color,l:vt.material.uniforms.a}},ne=f.map(V=>Y(V,d,V.k,2.3,1.7,"#2B1833","#FFF3E2")),ae=Y(u,g,"N+1",2.7,1.4,"#F0357F","#FFF6EA");[...f,u].forEach((V,q)=>P("U"+(q+1)+"0",1.7,new Vt,V.x-(q<3?3.9:3),.018,V.z+(q<3?2.4:2.2)));let De=new si(_),_e=()=>{I.clearRect(0,0,1024,512),I.fillStyle="#fff",I.textAlign="center",I.textBaseline="middle",I.font='700 52px "Space Mono",Menlo,monospace',D.forEach((V,q)=>I.fillText(V,q%4*256+128,Math.floor(q/4)*64+34,244)),De.needsUpdate=!0};De.anisotropy=8;let ot=R.filter(V=>V.attributes.uv.getY(3)>=0);_e(),document.fonts?.load('700 40px "Space Mono"').then(_e,()=>{}),o(kn(ot),_o(0,{c:16771542,map:De,shine:.3})).renderOrder=1;let Ke=V=>({i:Au(V,.5),o:Au(V,-.5,!0)}),_t=Ke(A.two),Xe=Ke(A.fresh),ht=[yu({..._t,fi:Xe.i,fo:Xe.o},{every:Cn/12,fork:p,line:A.two.len-4.3}),yu(Ke(A.one),{every:Cn/6,seed:1,inside:4}),yu(Ke(A.n),{every:Cn/5,seed:4,inside:5})].flat(),F=34,Ft=L1(),st=new rs(new Float32Array(F*4),4).setUsage(Is),yt=new rs(new Float32Array(F*4),4).setUsage(Is);Ft.setAttribute("ia",st).setAttribute("ib",yt);let ze=new Qs(Ft,ta({},!0),F);ze.instanceMatrix.setUsage(Is),ze.position.y=n,ze.frustumCulled=!1,t.add(ze);let zt=new Qs(Ft,a,F);zt.instanceMatrix=ze.instanceMatrix,zt.position.y=n,zt.frustumCulled=!1,r.add(zt);let ut=new Yt(6.4,2.2).rotateX(-Math.PI/2).translate(1.2,.125,0);ut.setAttribute("ia",st);let at=new Qs(ut,new bt({transparent:!0,depthWrite:!1,blending:tr,blendSrc:ls,blendDst:so,vertexShader:"attribute vec4 ia;varying vec2 u;varying vec4 l;varying float z;void main(){u=position.xz;l=ia;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);z=-w.z;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 u;varying vec4 l;varying float z;void main(){ vec2 d=max(abs(u)-vec2(.66,.27),0.); float s=1.-smoothstep(0.,.26,length(d)); float x=u.x-.75, f=x>0.?exp(-x*.75)*smoothstep(0.,.3,x)*(1.-smoothstep(.10,.42,abs(abs(u.y)-.10)/(.6+x*.35))):0., r=-u.x-.75; float b=r>0.?exp(-r*2.2)*(1.-smoothstep(.2,.9,abs(u.y))):0.; float fog=1.-smoothstep(36.,90.,z)*.8; gl_FragColor=vec4((vec3(1.,.74,.36)*f*.42+vec3(1.,.06,.03)*b*l.x*.85+vec3(1.,.35,.0)*(l.y*step(u.y,0.)+l.z*step(0.,u.y))*(1.-smoothstep(.0,.5,length(vec2(abs(u.x)-.8,abs(u.y)-.5))))*.5)*fog,s*.72*fog); }"}),F);at.instanceMatrix=ze.instanceMatrix,at.position.y=n,at.frustumCulled=!1,at.renderOrder=1,t.add(at);let C=new Dn,w=ta(),J=[],we=(V,q,ye=0,Me=0,Ue=0)=>{let et=new Ut(V,w),fe=new Ut(V,a);return et.position.set(ye,Me,Ue),et.frustumCulled=fe.frustumCulled=!1,fe.matrixAutoUpdate=fe.matrixWorldAutoUpdate=!1,fe.matrixWorld=et.matrixWorld,q.add(et),r.add(fe),et};we(F1(),C);let pe=we(N1(),C),ke=we(kn([mp(1.75,.15),gp(.2),tt(Zt(.9,.1,.1),$n,{tint:hn,at:[.95,.17,0]})]),pe,.75,1.15),Ce=we(kn([mp(1.25,.12),gp(.17)]),ke,1.75),se=we(U1(),Ce,1.25),he=we(kn(Array.from({length:13},(V,q)=>tt(new ki(.12,8,6),aa,{tint:Ln,at:[.2+(q%4-1.5)*.13,.02+q%3*.045,(q*5%7-3)*.085]}))),se),Be=we(tt(mn(.055,.055,1,10),fi,{tint:Ln}),pe),z=we(tt(mn(.085,.085,1,10),yn,{tint:hn}),pe),ge=.115;C.scale.setScalar(1.05),t.add(C);let ce=(V,q,ye)=>{let Me=V/1.05-.75,Ue=q/1.05-1.15,et=dn(Math.hypot(Me,Ue),.7,2.97),fe=1.75,Ee=1.25,xt=Math.acos(dn((fe*fe+et*et-Ee*Ee)/(2*fe*et),-1,1)),Mt=Math.acos(dn((fe*fe+Ee*Ee-et*et)/(2*fe*Ee),-1,1)),Xt=Math.atan2(Ue,Me)+xt;ke.rotation.z=Xt,Ce.rotation.z=Mt-Math.PI,se.rotation.z=ye-(Xt+Mt-Math.PI);let Jt=us(.42,.95,0),cn=us(.75+Math.cos(Xt)*.95+Math.sin(Xt)*.05,1.15+Math.sin(Xt)*.95-.14,0),vt=cn.clone().sub(Jt),wt=vt.length();vt.normalize();let It=new fn().setFromUnitVectors(us(0,1,0),vt);for(let[$t,sn,Wt]of[[z,.32,.62],[Be,wt-.32,.64]])$t.position.copy(Jt).addScaledVector(vt,sn),$t.quaternion.copy(It),$t.scale.set(1,Wt,1)},$e=30,Se=new Float32Array($e*3),Qe=new Kt().setAttribute("position",new en(Se,3)),At=Array.from({length:$e},()=>[on(-1,1),on(0,1),on(-1,1)]),Lt=document.createElement("canvas");Lt.width=Lt.height=32;{let V=Lt.getContext("2d"),q=V.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,"#fff"),q.addColorStop(.55,"rgba(255,255,255,.8)"),q.addColorStop(1,"rgba(255,255,255,0)"),V.fillStyle=q,V.fillRect(0,0,32,32)}let Ie=new si(Lt),lt=new ii(Qe,new Ys({map:Ie,color:16758858,size:.24,transparent:!0,depthWrite:!1,fog:!1}));lt.frustumCulled=!1,lt.renderOrder=3,t.add(lt);let Tt=46,E=new Float32Array(Tt*3),te=new Kt().setAttribute("position",new en(E,3)),Q=Array.from({length:Tt},()=>[on(-7,5),on(.2,6.5),on(-20,-4),on(0,_i)]),Ge=new ii(te,new Ys({map:Ie,color:16767392,size:.055,transparent:!0,opacity:.75,depthWrite:!1,blending:Yr,fog:!1}));Ge.frustumCulled=!1,Ge.renderOrder=3,t.add(Ge);let be=us(-1,fs,-34),qe=[];for(let V=0;V<48;V++){let q=.052*Math.sqrt((V+.5)/48),ye=V*2.39996;qe.push([Ls.clone().add(us(Math.cos(ye)*q,Math.sin(ye)*q,0)).normalize(),1,0]);let Me=Math.acos(Math.sqrt(1-(V+.5)/48*.97)),Ue=V*2.39996+1;qe.push([us(Math.sin(Me)*Math.cos(Ue),Math.cos(Me),Math.sin(Me)*Math.sin(Ue)).normalize(),0,1])}let Dt=new os(-1,1,1,-1,0,1),Et=new bt({depthTest:!1,depthWrite:!1,transparent:!0,blending:tr,blendSrc:ls,blendDst:ls,uniforms:{m:{value:null},M:{value:new Vt},ch:{value:new Ve}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform highp sampler2DShadow m;uniform mat4 M;uniform vec2 ch;void main(){ vec4 w=vec4(${hr[0]}.+u.x*${hr[2]}.,${fs}.+.02,${hr[1]}.+u.y*${hr[2]}.,1.); vec3 q=(M*w).xyz*.5+.5; float s=1.-texture(m,vec3(q.xy,q.z-.0006)); gl_FragColor=vec4(ch*s*4./255.,0.,0.); }`}),Pt=new ni;Pt.add(new Ut(new Yt(2,2),Et)),Pt.children[0].frustumCulled=!1;let dt=null,H=null,Ae=null,me=null,K=0,Te=!0,nt=null,Fe=!1,rt=(V,q,ye,Me,Ue=!0)=>{V.setRenderTarget(Me),Ue&&V.clear(),V.render(q,ye)},X=(V,q)=>{if(!Te&&K>=qe.length)return;let ye=V.getRenderTarget(),Me=V.autoClear,Ue=V.getClearColor(new Ct),et=V.getClearAlpha();if(V.autoClear=!1,V.setClearColor(0,0),!dt){let fe=innerWidth<=860;dt=mu("still",fe?1024:2048);let Ee=gu(Ls,be,34,24);rt(V,s,Ee,dt),ui.s0.value=dt.depthTexture,ui.m0.value.copy(vu(Ee)),H=mu("moving",fe?768:1280,fe?640:1024),nt=gu(Ls,us(-1,fs,-28),13,10.5),ui.s1.value=H.depthTexture,ui.m1.value.copy(vu(nt)),Ae=mu("brush",fe?1024:1536),me=new _n(fe?1024:2048,fe?1024:2048,{depthBuffer:!1}),V.setRenderTarget(me),V.clear(),ui.lm.value=me.texture}for(let fe=q;fe>0&&K<qe.length;fe--,K++){let[Ee,xt,Mt]=qe[K],Xt=gu(Ee,be,xt?34:44,xt?24:44);rt(V,s,Xt,Ae),Et.uniforms.m.value=Ae.depthTexture,Et.uniforms.M.value.copy(vu(Xt)),Et.uniforms.ch.value.set(xt,Mt),rt(V,Pt,Dt,me,!1),ui.lk.value=255/4/Math.ceil((K+1)/2),K===qe.length-1&&(Ae.dispose(),Ae.depthTexture.dispose())}Te&&(rt(V,r,nt,H),Te=!1),V.setRenderTarget(ye),V.autoClear=Me,V.setClearColor(Ue,et)},le=!1,xe=!1,Le=V=>{V.getContext().isContextLost()||K>=qe.length||(X(V,4),setTimeout(Le,40,V))};h.onBeforeRender=(V,q,ye)=>{if(xe||(xe=!0,V.compileAsync(e,ye,e.parent).then(()=>{le=!0,Le(V)})),!t.visible)return;let Me=ye.view;ui.cut.value=Me?.enabled&&Me.offsetX>Me.fullWidth*.2545?V.domElement.width*.485:1e9,X(V,Fe?qe.length:8)};let je=V=>7.4*(1-dn((V-di)/b1,0,1.08)+dn((V-Qn)/1.9,0,1.08)),St=V=>6.6*(dn((V-Ec)/1.7,0,1)-dn((V-Su)/2.6,0,1)),x=V=>{let q=Cn*30,ye=new Float32Array(q+1),Me=0,Ue=0;for(let fe=0;fe<q*2;fe++)Me+=(V(fe%q/30)-Me)/30/1.3,fe>=q&&(ye[fe-q]=Ue),fe>=q&&(Ue+=Me*7/30);let et=Math.round(Ue/(Math.PI/4))*(Math.PI/4)/(Ue||1);return ye[q]=Ue,fe=>{let Ee=fe*30,xt=Math.min(q-1,Math.floor(Ee));return Bn(ye[xt],ye[xt+1],Ee-xt)*et}},B=[()=>1,V=>dn(je(V)/7,0,1),()=>.9,V=>dn(St(V)/6,0,1)].map(x),k=new fn,L=new vi,G=new N,Pe=new Vt,Ye=(V,q)=>Math.atan2(-(q[1]-V[1]),q[0]-V[0]),Re=[p+3,p+4.4,p+6,m],Ne=-.75;function Ze(V){let q=V-bu,ye=dn(Math.floor(q/bc),0,2),Me=dn(q/bc-ye,0,1),Ue=vr=>k1[Math.min(2,vr)],et=Ri(Me,.86,1)*(ye<2?1:0),fe=[0,1].map(vr=>Bn(Ue(ye)[vr],Ue(ye+1)[vr],et)),Ee=V<Qi,xt=Bn(Re[ye],Re[ye+1],Ri(Me,.5,.84)),Mt=A.fresh.pos(Re[ye+1]-.55),Xt=Ye(fe,Mt),Jt=Ye(fe,na),cn=Math.hypot(Mt[0]-fe[0],Mt[1]-fe[1])-.25,vt=Math.hypot(na[0]-fe[0],na[1]-fe[1])-.15;We.value=Ee?xt:m,Oe.value=Ee?xi(V,[0,.5,bu+.4,.6]):.95*(1-Ri(V,Qi-.2,Qi+4.5)),it.value=1-Ri(V,Qi-.6,Qi+.4);let wt=xi(Me,[0,0,.2,0,.46,1,.86,1,1,0]),It=xi(Me,[0,vt,.2,vt,.33,2.3,.47,cn,.84,cn+.12,1,vt]),$t=xi(Me,[0,.95,.07,.42,.17,.5,.34,1.75,.48,1.35,.57,1.15,.63,.42,.68,.85,.74,.4,.79,.75,.84,.42,.9,1.3,1,.95]),sn=xi(Me,[0,.75,.08,.55,.2,-.45,.46,-.5,.56,.85,.63,.2,1,.75]),Wt=Ri(V,Qi-.05,Qi+1.5),Ht=Math.sin(V*1.1)*.012*Wt,pn=Bn(Jt,Xt,wt),Li=-.62;C.position.set(fe[0],n+.02+(Ee?Math.abs(Math.sin(V*17))*.008:0),fe[1]),C.rotation.y=Ne,pe.rotation.y=Bn(pn-Ne,Li-Ne,Wt),pe.position.y=Ee?.012*Math.sin(V*41):.004*Math.sin(V*33)*(1-Ri(V,Qi+2,Qi+3.5)),ce(Bn(It,2.35,Wt),Bn($t,.4,Wt)+Ht,Bn(sn,.35,Wt)),he.visible=Ee&&Me>.12&&Me<.58,he.scale.setScalar(Ri(Me,.1,.18)*(1-Ri(Me,.5,.58))+.001);let ga=Ee&&Me>.47&&Me<.7;if(lt.visible=ga,ga){let[vr,em]=[fe[0]+Math.cos(Xt)*(cn+.3),fe[1]-Math.sin(Xt)*(cn+.3)];At.forEach((Hc,Wc)=>{let Ar=(Me-.47-Hc[1]*.09)*bc,tm=1-4.9*Ar*Ar*1.2,va=Math.max(0,Ar-.37);Se[Wc*3]=vr+Hc[0]*(.16+va*1.6),Se[Wc*3+1]=Ar<0||Ar>.62?-99:n+.15+(Ar<.37?Math.max(0,tm):Math.max(0,va*1.6-va*va*7)),Se[Wc*3+2]=em+Hc[2]*(.16+va*1.6)}),Qe.attributes.position.needsUpdate=!0}}return{g:e,tick:(V,q,ye)=>{t.visible=le||ye,V=Math.max(0,V);let Me=V%Cn,Ue=V%7200;Fe=!!q,Te=!0,ui.time.value=Ue,Ze(V);let et=je(Me),fe=St(Me),Ee=1-dn(et/7.4,0,1);ne[1].u.pw.value=et,ne[1].u.dim.value=Ri(Ee,.1,1),ne[1].u.warn.value=Me>di+.5&&Me<Qn+.8?Math.pow(.5+.5*Math.sin((Me-di-.5)*3.6-1.57),3):0,ae.u.pw.value=fe,ae.u.idle.value=1-Ri(fe,0,2);let xt=(vt,wt)=>vt>=1?1:vt<=0?0:vt*(Math.sin(wt*61)*Math.sin(wt*37)>-.2?1:.25),Mt=xt(dn(et,0,1),Me),Xt=xt(dn(fe-.4,0,1),Me);ne.forEach((vt,wt)=>{vt.l.value=wt===1?Mt*.95:.95}),ae.l.value=Xt*1.25,ne[1].s.setRGB(1,1,1).lerp(new Ct(.2,.1,.22),1-xt(dn(et-5,0,1),Me)),ae.s.setRGB(1,1,1).lerp(new Ct(.34,.18,.36),1-xt(dn(fe-4.6,0,1),Me+3)),ie.forEach((vt,wt)=>vt.forEach((It,$t)=>{It.rotation.y=($t?-1:1)*B[wt](Me)}));let Jt=0,cn=Me*1.5%1<.55?1:0;for(let vt of ht)for(let wt of[Me,Me+Cn]){let It=(wt-vt.t0)*30;if(It<0||It>=vt.n-1||Jt>=F||wt>Me&&vt.fresh&&V<Cn)continue;let $t=Math.floor(It),sn=It-$t,Wt=vt.d,Ht=ga=>Bn(Wt[$t*ra+ga],Wt[($t+1)*ra+ga],sn),pn=Math.sin(Ht(7)*2.1)*.006;L.set(0,Ht(2),0),G.set(Ht(0),.116+pn,Ht(1)),Pe.compose(G,k.setFromEuler(L),S1),ze.setMatrixAt(Jt,Pe);let Li=(Wt[($t+1)*ra+7]-Wt[$t*ra+7])*30;st.setXYZW(Jt,Ht(3),Ht(4)*cn,Ht(5)*cn,0),yt.setXYZW(Jt,Ht(7)%(_i*.18*5),Li>.05?Ht(8)/Li:0,Ht(6),Ht(8)*-.055),Jt++}return ze.count=at.count=zt.count=Jt,ze.instanceMatrix.needsUpdate=st.needsUpdate=yt.needsUpdate=!0,Q.forEach((vt,wt)=>{E[wt*3]=vt[0]+Math.sin(Ue*.16+vt[3])*1.1,E[wt*3+1]=n+(vt[1]+Ue*.1+vt[3])%6.6,E[wt*3+2]=vt[2]+Math.cos(Ue*.12+vt[3]*2)*.9}),te.attributes.position.needsUpdate=!0,t.visible}}}var cr=977,ia=2138,Xi=[690,370,287,940],Bs=[850,485],sa=[890,805],Mu=Math.atan2(320,40),wu=Math.atan2(370,-40),Ap=[[824,427],[850,435],[872,420],[977,500],[977,1262],[875,1250],[847,1263],[812,1286],[786,1290],[777,1281],[780,1260],[798,1230],[801,1200],[801,1157],[796,1212],[785,1229],[769,1236],[758,1228],[765,1200],[774,1162],[779,1145],[798,1115],[819,1096],[829,1062],[831,980],[824,970],[819,950],[816,912],[820,900],[821,875],[820,850],[824,835],[818,815],[816,798],[809,777],[796,735],[784,662],[784,620],[790,555],[804,487],[813,452],[819,437]],xp=`uniform vec4 neck,pose;uniform vec3 more;uniform float H;
  vec3 live(vec3 p){ float h=p.y/H, a=pose.y*smoothstep(.815,.85,h), t=smoothstep(.80,.845,h); vec2 o=vec2(neck.x,.815*H), q=p.xy-o; float r=exp(-q.x*q.x/.0225)*t; q.x+=sin(more.x)*(r*.062+t*.022); q.y-=more.z*(r*.017+t*.008); p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); // the head turns, nods and tilts
    p.y+=pose.x*smoothstep(.50,.74,h); float c=clamp(h/.815,0.,1.2), tool=(1.-smoothstep(-.275,-.235,p.x))*(1.-smoothstep(.55,.62,h)); p.x+=pose.w*mix(c*c,.55*h/.585,tool)+more.y*mix(exp(-pow((h-.50)/.17,2.))-.35*smoothstep(.62,.80,h),0.,tool); p.y-=abs(more.y)*.16*smoothstep(.12,.45,h)*(1.-tool); return p; }`;function Ip(i,e,t=1.98){let n=t*cr/ia,s=new Dn,r=T=>{let S=document.createElement("canvas");S.width=Xi[2],S.height=Xi[3];let v=S.getContext("2d");v.translate(-Xi[0],-Xi[1]),T(v);let _=new si(S);return _.colorSpace=rn,_.anisotropy=8,_},a=(T,S)=>{T.beginPath(),S.forEach(v=>T.lineTo(...v)),T.closePath()},o=i.image,l=(T,S)=>{T.save(),S(T),T.clip(),a(T,Ap),T.clip(),T.drawImage(o,0,0),T.restore()},c=r(T=>{T.drawImage(o,0,0),T.globalCompositeOperation="destination-out",a(T,Ap),T.fill(),T.lineWidth=2.5,T.stroke(),T.globalCompositeOperation="destination-over";let S=T.createLinearGradient(752,0,815,0);S.addColorStop(0,"#737f88"),S.addColorStop(.62,"#7f8b93"),S.addColorStop(.86,"#59646e"),S.addColorStop(1,"#3a434c"),T.fillStyle=S,a(T,[[748,1062],[790,1062],[797,1118],[803,1180],[809,1240],[813,1296],[748,1300]]),T.fill(),l(T,v=>{v.beginPath(),v.arc(842,482,74,0,_i)}),T.globalCompositeOperation="source-atop",T.strokeStyle="rgba(38,58,82,.55)",T.lineWidth=5,T.beginPath(),T.arc(842,482,73,-.5,2.2),T.stroke()}),h=r(T=>l(T,S=>{S.beginPath(),S.rect(600,300,500,sa[1]-300),S.arc(...sa,70,0,_i)})),f=r(T=>l(T,S=>{S.beginPath(),S.rect(600,sa[1],500,600),S.arc(sa[0],sa[1],70,0,_i)})),u={zm:{value:e},pose:{value:new Rt},more:{value:new N},neck:{value:new Rt(.067,0,0,0)},H:{value:t},cut:{value:0},under:{value:c},map:{value:i},warm:{value:0}},d=(T,S,v,_)=>{let I=T?10:90,D=T?30:130,O=new Yt(1,1,I,D),U=O.attributes.position,R=O.attributes.uv;for(let W=0;W<U.count;W++)U.setXY(W,S[0]+R.getX(W)*S[2],S[1]+(1-R.getY(W))*S[3]);let P=new Ut(O,new bt({transparent:!0,side:nn,depthWrite:!T,depthTest:!_,uniforms:{...u,own:{value:T||c},piece:{value:T?1:0},A:{value:new Gt}},vertexShader:`${xp}varying vec2 u,v;uniform sampler2D zm;uniform mat3 A;void main(){ u=uv; vec2 q=(A*vec3(position.xy,1.)).xy; v=vec2(position.x/${cr}.,1.-position.y/${ia}.); vec3 p=live(vec3((q.x/${cr}.-.5)*${n.toFixed(5)},(1.-q.y/${ia}.)*H,0.)); p.z+=texture2D(zm,v).r*.16; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:ur(`varying vec2 u,v;uniform sampler2D map,under,own;uniform float cut,warm,piece;void main(){ vec4 c; float e,e2; if(piece>.5){ c=texture2D(own,u); e=texture2D(own,u+vec2(-.017,.0050)).a; e2=texture2D(own,u+vec2(-.007,.0066)).a; } else { c=texture2D(map,v); e=texture2D(map,v+vec2(-.0050,.0022)).a; e2=texture2D(map,v+vec2(-.0020,.0030)).a; } vec2 b=(vec2(v.x*${cr}.,(1.-v.y)*${ia}.)-vec2(${Xi[0]}.,${Xi[1]}.))/vec2(${Xi[2]}.,${Xi[3]}.); vec4 d=texture2D(under,vec2(b.x,1.-b.y)); if(piece<.5&&cut>.5&&b.x>.10&&b.x<1.&&b.y>.01&&b.y<.99) c=d; if(c.a<.01) discard;
        // the sun behind him draws his edge: where the drawing ends towards the light
        float r=c.a*(1.-min(e,e2)); vec3 k=c.rgb*vec3(1.03,.965,.985); k=mix(k,vec3(1.,.58,.27),r*.80)+vec3(1.,.42,.12)*r*.30; k+=c.rgb*vec3(.10,.07,.02)*warm*(1.-smoothstep(.08,.40,v.x)); vec2 g=(v-vec2(.514,.8965))/vec2(.078,.0165); float dark=(1.-piece)*(1.-smoothstep(.02,.09,dot(c.rgb,vec3(.33))))*step(abs(g.x),1.)*step(abs(g.y),1.); k+=dark*(vec3(.30,.05,.12)*smoothstep(-.9,.8,g.y)*.26+vec3(1.,.66,.30)*warm*.75*smoothstep(.13,.07,abs(abs(g.x+.10)-.52))*smoothstep(.34,.20,abs(g.y+.05))*step(.35,fract(g.y*3.2))); // what he looks at is in his glasses
        gl_FragColor=vec4(k,c.a); }`)}));return P.frustumCulled=!1,P.renderOrder=v,s.add(P),P},g=d(null,[0,0,cr,ia],2),A=d(h,Xi,1.9),p=d(f,Xi,2.1,!0),m=new Ut(g.geometry,new bt({transparent:!0,depthWrite:!1,side:nn,uniforms:u,vertexShader:`${xp}varying vec2 v;varying float h;void main(){ v=vec2(position.x/${cr}.,1.-position.y/${ia}.); vec3 p=live(vec3((position.x/${cr}.-.5)*${n.toFixed(5)},v.y*H-.035,0.)); h=p.y; vec4 w=modelMatrix*vec4(p.x+max(0.,p.y)*${(-Ls.x/Ls.y).toFixed(4)},.006,max(-.02,p.y)*${(-Ls.z/Ls.y*.8).toFixed(4)},1.); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:ur("varying vec2 v;varying float h;uniform sampler2D map;void main(){ float a=0.; for(int i=0;i<5;i++) a+=texture2D(map,v+vec2(float(i)-2.,0.)*(.003+h*.012),1.5+h*3.).a; gl_FragColor=vec4(.012,.0,.02,a/5.*.62*exp(-h*.75)); }")}));m.frustumCulled=!1,m.renderOrder=1,s.add(m);let M=(T,S,v,_=1,I=0)=>{let D=Math.cos(I),O=Math.sin(I),U=Math.cos(I+S),R=Math.sin(I+S),P=U*_*D+R*O,W=U*_*O-R*D,j=R*_*D-U*O,Z=R*_*O+U*D;return[P,W,v[0]-P*T[0]-W*T[1],j,Z,v[1]-j*T[0]-Z*T[1],0,0,1]},b=(T,S,v)=>{let _=T>5e-4||S>5e-4;if(u.cut.value=_?1:0,A.visible=p.visible=_,!_)return;let I=322*.62,D=372,O=[v[0]-Bs[0],v[1]-Bs[1]],U=Math.min(I+D-1,Math.hypot(...O)),R=Math.atan2(O[1],O[0])+Math.acos(dn((I*I+U*U-D*D)/(2*I*U),-1,1)),P=R>0?R-_i:R,W=[Bs[0]+I*Math.cos(P),Bs[1]+I*Math.sin(P)],j=Math.atan2(v[1]-W[1],v[0]-W[0]);j<0&&(j+=_i);let Z=Bn(1,.62,T)-.5*Math.sin(Math.PI*T),oe=Bn(Mu,P,T),$=Bn(wu,j,S),re=[Bs[0]+322*Z*Math.cos(oe),Bs[1]+322*Z*Math.sin(oe)];A.material.uniforms.A.value.set(...M(Bs,oe-Mu,Bs,Z,Mu)),p.material.uniforms.A.value.set(...M(sa,$-wu,re,1-.22*Math.sin(Math.PI*S),wu))};return{g:s,tick:(T,S)=>{let v=Qi+.7,_=xi(S,[v,0,v+.95,1,v+2.35,1,v+3.5,0]),I=xi(S,[v+.1,0,v+1.05,1,v+2.45,1,v+3.45,0]),D=xi(S,[v+.8,0,v+1.35,1,v+1.8,.1,v+2.3,1.15]);b(_,I,[Bn(596,706,D),Bn(196,176,D)-6*Math.sin(Math.PI*dn(D,0,1))]);let O=xi(S,[di+.35,0,di+1.15,1,Di+2.4,1,Di+3.8,.35,Qn+.2,.35,Qn+1,.9,Qn+4,.9,Qn+5.6,0]),U=xi(S,[Di+1.1,0,Di+1.42,1,Di+1.85,-.18,Di+2.2,.62,Di+2.75,0,Qn+2.3,0,Qn+2.65,.75,Qn+3.3,0]),R=xi(S,[2.2,0,4,1,v-.2,1,v+1.1,.2,di+.4,.2,di+1.5,-.75,Di+4,-.75,Di+6,.6,Qn-1,.6,Qn+1.4,-.4,Cn-4.5,-.4,Cn-2,0]);u.pose.value.set(.017*(.5-.5*Math.cos(_i*T/3.9)),.03*Math.sin(T*.61)+.055*_-.035*O+.05*U,.067,.02*Math.sin(T*.47)+.026*R),u.more.value.set(-.55*O+.1*Math.sin(T*.33)*(1-O)+.16*_,.03*R,U+.45*_*(1-I*.3)),u.warm.value=xi(S,[Ec+.4,0,Ec+1.6,1,Su,1,Su+2.4,0])}}}var Bp={sumo:{box:[520,110],step:16,w:28,h:46,data:"9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27PXs9ez17PXs9ez17PTs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez07PTs9Oz07PTs9Oz17PXs9ez17PXs9ez17PXs9ez17Pfs9+z37Pbs9uz27Pbs9uz17PXs9ez07PTs9Ov06/Tr9Oz07PTs9ez17PXs9ez17PXs9ez17PXs9+z37fft9+327fbt9u327fXs9ez07PTs8+vy6/Lq8+vz6/Ts9Oz17PXs9ez17PXs9ez17PXs9ez37fft9+337fft9u327fbt9e317fTs8uzx6/Dr8Orx6vLr8+z07PXs9ez17PXs9ez17PXs9ez17Pft9+337fft9+337fbt9u317fTt8+3w7O7s7uzu7O/s8Ozz7PTs9ez17PXs9ez17PXs9ez17PXs+O347fjt9+337fft9+327fXt9O3z7e/t7u3u7e7t7+3w7PLs9O317fXs9ez17PXs9ez27Pbs9uz47fjt+O347fjt9+337fft9u717vPu7+7u7u7u7+7v7vDu8u307fXt9e317Pbs9uz27Pbs9uz27Pjs+O347fjt+O347fjt9+737vXv8+/w7u/v7+/w7/Hv8e7z7fXt9e327fbt9uz27Pbs9uz26/br+ez57Pns+e357fnt+O747vjw9/H18fLw8fHv8PLx8/L08PXu9u727vbt9u327Pbs9uz26/br9uv57Pns+ez57Pnt+e357vrv+vP69vj19vX0+fP69fr2+Pf2+PP58vnx+O/37fbs9uz26/br9uv26/rs+uz67Prs+u367fru+/D89fv4+vn5+vb79fz2/Pf6+fr7+fz3/PX78vjt9+z26/br9ur26vbq+uz67Prs+uz67Prt++788f30+/n7/Pn89/z2/Pf8+fz7/Pv8/fr9+P32+e/36/br9ur26vbq9un76/vr++v76/vs++z77vvy+/b6+/r9+f33/ff8+f36/fr9+/38/P35/vf67/fr9un26fbp9ej16Pvr++v76/vr++v77Prt+vL5+fn8+P33//X+9f73/ff++P75/vv9/fr99frs9+n25/Xn9eb15vXm/Or86vzq++r76vvr+uz58Pn29fvw/+8C7wLwAvAC8QLzAfX/9/v49Pnr+Ob25PXk9OP04/Ti8+L96f3p/en86fzp++n66vns+PHz+O3+6wXsBe0E7wXvBfEG8f/w8/Hq9uT34vbg9N/z3vLe8t7y3v7o/uj+6P3n/Of75fjk9ef07/P27/rsBOwK7QzwDPIL8Qbt+Ozu8OT23PfZ9dnz2vHa8drx2vDa/+f/5//m/+b+4/vc99r14fXq8vTv+e777f/tAu4D7v/t+ezz6+zs4PHS9cv0zfLV8Njw2PDZ8NkB5gHmAeUB5ADe/9X/1f3c/On18e/37fns+O327vbv9+/07O/m5+Pd6c/ux/DG8M7v1u/X79jv2ALmAuYC5QPjBNsF1AbUBtoG5f/p9+vw8O3x7/Dx8PPy8u3p4uHd3tfkzenG68bsy+7V79fv2O/YA+YD5gPlBOMH3AjXCdUL1w7aCdv/3fXj8ur06/bs9+v14+bT3czbyuLJ58joyerN7dXv2O/Y79gD5gPmBOYF5AjfCdwJ2AzUEs8PzgPU+uD46Pjp+On56fbj5s3bwNvB48bpzOrP7NLu1+/Z79nv2QPnA+cE5wXmB+MI4AndCtkO0grSAtv85fro+en56fnp+Ofx3OXK4sbpzO7T7tfv2fDc8Nzw3PDbA+gD6QTpBeoF6wXpBuUG4gXiA+P/5/3p++n66frp+en56fjn9OLx3fHc8t/y4fPj8+Tz4vPi8+ID6wPrA+wD7QTwA/ED8APsAusA6/7r/ev86/vr++v66vrq+ur56vjp9uj37Pft9uz26/bq9un26QLuAu4C7gLvAvAC8gHyAfEA7//u/u397f3s/Oz87Pvs++z77Pvt++377vvv+vD58Pnw+e/57/nvAvEC8QLxAvEC8QHyAfIA8f/w/+/+7/7u/e797vzu/O787vzu/O/87/3w/vH98fzx+/L78/vz+/MB9gH2AfYB9QL0AfQA8wDy//H/8P7w/u/97/3v/e/97/3v/e/98P3x/vL/9P/0/vX99/33/ff99wH8AfwB/AD9AP0A/QD7//X/8v7x/vD+8P3w/e/97/3w/fD98P3x/fL+9QD8AP3//f/9//z+/P78AP4A/gD/AP8AAAAAAP//+f/z/vL+8f7w/vD98P3w/fD98P3x/fL+8//5AP8AAAAAAP/////+//4A/wD/AAAAAAAAAAAAAAD7//T+8v7x/vH+8P3w/fD98P3x/fH+8v71//sAAAAAAAAAAAAAAP8A/wAAAAAAAAAAAAAAAAAAAPz/9f7z/vL+8f7x/vH98f3x/fH98v7z/vb//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/P/2/vP+8v7x/vH+8f3x/fH98f7y/vP+9v/8AP8AAAAAAAAAAAAAAAAFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEQURBREFEgUSBhIGEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMFEwQTBBIEEgQSBBIEEgQSBBIEEgURBhEGEQYRBhIGEgYSBhIGEgYSBhMFEwUTBRMFEwUTBRMFEwUTBBMEEgQSBBIEEgQSBBIEEgQSBhEGEQYRBhEGEQYSBhIGEgYSBhMGEwYTBRMFEwUTBRMFEwUTBRMEEwQSBBIEEgQSBBIEEgQRBBEGEQYRBhEGEQYRBhEGEgYSBhIGEwYTBhMGEwYUBRQFFAUTBRMEEwQTBBIEEgQSBBIEEQQRBBEEEQYQBhAGEQYRBhEGEQYRBhIGEgYTBhMGEwYUBhQFFAUUBRQFEwQTBBMEEgQSBBIEEQQRBBEEEQQRBhAGEAYQBhAGEQYRBhEGEgYSBhMGEwYUBhUGFQYVBRUFFAUUBBMEEwQSBBIEEQQRBBEEEQMRAxEFEAYQBhAGEAYQBhEGEQYRBhIGEwcTBxUIFwkaCBsGGQUWBRQEEwQTBBIEEgQRBBEDEQMQAxADEAUPBQ8FDwYPBhAGEAYRBhEGEgcTBxQJFwwdDB8LIAcfBRoFFQQTBBIEEgQRAxEDEAMQAxADEAMQBQ4FDgUOBQ8GDwYPBhAGEQYSBxMIFQwaDh0NHQweCh8HHQUWBBMEEgQRAxEDEAMQAxADDwMPAw8FDQUNBQ4FDgUOBQ8GDwYQBhEHEgkVDRoNGw0aDBwLHQkcBhcEEwQSAxEDEAMQAw8DDwMPAw8DDwUMBQwFDAUNBQ0FDgUOBQ8GEAcSCRUNGg4aDRoMGgsbCBwFFwQTAxEDEAMPAw8DDgMOAw4CDgIOBQsFCwULBQsFCwUMBQ0FDgUPBhEIFQwaDRoMGQsZCRoGHAMYAxIDEAMPAw4CDQINAg0CDQIMAgwFCQUJBQkFCQQJBAoDCgMLAw0EDwYUChgMFwsWChUFFQAZ/xYBEAINAgwCDAILAgsCCwILAgsCCwUGBQYFBgQGBAcDBwIIAQgACAAKAg0HDgoLCA0GDQAK/Qv8DP4KAQgBCQEJAQkBCQEJAQkBCQEJBQMFAwUDBAMDBAIEAAX+BfwF/AX+BgMEBwYGCQQK/wb8A/0E/wYBBQEGAQYBBgEGAAYABgAGAAYFAAUABQAEAAMBAQH/AvwE+Qb2A/b9/v4EAAMGAQb9Afz/AP8FAQMEAQUBBAAEAAQABP8D/wP/Awb9Bv0G/QX9A/0B/v7/+QH0A+//7/f29gD3/v3+AAD7//cG9wr6BPoC/QEAAAD/Af8B/gH+Af4BB/oH+gb6BvoE+gL6/fn2+PX08e/t6fLj+uH84QPeCdkJ3gvrDO0I6wbyA/r//f7+/v79/v3//f8I9wj3CPcH9gb2BPUA9Pjt+uLz3e/T9Mf5wv/GCMIOvRDEEtcR3wzgCecE9P77/fz9/Pz9/P38/Qn0CfQJ9AnzCPMH8gXwAOX91vjQ9MD0rfil/akJrg2vELYSxw/UCtUF4v/0/fr8+/z7+/v7/Pv8CvIK8gryCvEK8QnxCPAF6QDX/87+wfin+KH8oweoC6sMsAbGBtMJ2QHs/Pf7+fv6+/r7+/v7+/sL8AvwC/AL8ArwCvAJ8AnwCe0O7gnU/qr8pfqjAKYFrAa0/dP48Pv0+/j7+fv5+/r6+vr6+vr6+gzvDO8M7wzvC+8L8ArxCfMM9xH5DOoCxv69+rP5s/y7AMb85fb49/r6+vv5+/n6+fr6+vr5+vn6De4N7g3uDe4M7gvvCvEN8xf2HPkW/gwBBP8D9wLyAPD97vfz7ffq+PL7+/r6+fn5+fn5+fn6+foO7A7sDuwO7A7sDusO7BjvLPI2+DH8HwMIDQMNAQ0ADfYD4vnZ9t716vf2+Pj4+Pn4+fn5+fn5+Q/rD+sP6hDqEegS5RPkHeUu6T3wOvUn/Q4IBAz/DPoO6wfT89Hv3/Ln8/D19ff2+Pj5+Pn4+fj5D+oP6hDqEOkV4xffGeAf4CrhOeE36CD4DQMDBv4G+Afp/tHsz+nf7ujy7/Py9fT29/n4+fj5+PkP6g/qEOoR6BXhF94Z4BzgJeAx3i3kFfcH/wIB/wH8AfP73u3W5+Tt7PLw8/Pz9PT3+Pj5+fr5+g/rD+sP6hDpE+IU3xTnFOkW6RrqFPEI+wP+Af////7/+/32+e/08fXz9/P49fX19fj5+fr5+vn7DuwO7A7sDuwP6RDqDvEO8A7xC/UH+gP9Av4B/gD+//79/vz9+fz4+/f79/z5/Pr8+/37/fv8+/wM7wzvC/AK8wn3C/oL+gv4CfgG+gP9Av4B/gD+AP7//v7+/f78/vr9+f75Af0E/wT+Af4A/f/9/wf1B/YG9wX6BP4GAAgACP0F/QP9Av4B/gH+AP4A/v/////+//7//f/7Af0GAQgCCAAD/wH/AP8AA/sD/AL9Af7/AwAEAgMDAQL/Av8B/gH+Af8A/wD/AP//////////AP8DAgoDCwQJAQMAAf8B/wEB/gH+Af8AAP0G/Qn+BQABAQAB/wH/Af8A/wD/AP8A/wD/////AAAAAQIECQQMBQkBAwABAAEAAQH/Af8A/wAA/gX9Cf4EAAAAAAH/Af8B/wD/AP8A/wD/AP8AAAAAAAABAQMFAwkDBwECAAEAAQABAP8AAAAAAAAAAf8CAAEAAAAAAAAA/wD/AP8A/wD/AP8A/wAAAAAAAAAAAQEBAgECAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5QPlA+UD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+UD5QPlA+UD5QPlA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPoA+cD5wPnA+cD5wPnA+cD5gPmA+YD5QPlA+UD5QPlA+UD5QPmA+YD5gPnA+cD5wPnA+cD5wPnA+gD6APoA+cD5wPnA+cD5wPmA+YD5QPlA+UD5APkA+QD5QPlA+YD5gPmA+cD5wPnA+cD5wPnA+cD6APoA+gD6APoA+cD5wPnA+YD5gPlA+UD5ALjAuMD4wPkA+UD5gPmA+YD5wPnA+cD5wPoA+gD6APoA+gD6APoA+gD6APnA+cD5gPmA+UD5ALhAd0B3ALeAuMD5QPmA+YD5wPnA+cD6APoA+gD6APoA+gD6APoA+gD6APoA+gD5wPnA+YC5QLjAtwB2AHYAdkC3wLkA+YD5gPnA+cD6APoA+gD6APoA+gD6QPpA+kD6QPoA+gD6APoAucC5gLlAuIB2gHXANcB2QHeAuMD5gPnA+cD6APoA+gD6APoA+gD6APpA+kD6QPpA+kD6QPpAugC6ALnAuUB4QHZAdcB1wDYAN0C4wPmA+cD6APoA+gD6APpA+kD6QPpA+oD6gPqA+oD6gPpAukC6QLpAugC5gHhANkB1gHVAdYB3ALkA+cD6APoA+kD6QPpA+kE6QTpBOkD6gPqA+oD6gPqAuoC6gLqAuoC6gHpAuQB2QHUAdQB1QHcAucD6QPpA+kD6QTpBOkE6QTpBOoE6gPrA+sD6wPrAusC6wLrAuwB7ADuAPEB7gHaAdMB0gLVA+QF8AXuBOsE6gTqBOoE6gTqBOoE6gTqA+sD6wPrAuwC7ALsAuwC7QDx//X+9P/uAN0B0wHSA9UH4wjyB/MF8ATsBOsE6wTqBOoE6gTqBOoD7ALsAuwC7ALsAu0C7QHw//T99P7v/un/3QHVAdME1wjeCOcI7wbyBe8F7ATrBOsE6wTrBOsE6wLtAu0C7QLtAu0C7gLuAfH/9Pvw/Ov85f7cANUC0wbXCNwJ4wrqCO8G8AXtBewF7ATsBOwE7ATsAu0C7QLtAu4C7gLuAu8B8P7x+u366fzi/tr/0wHQA9MH2QviDOkK7wfwBu4F7QXsBewF7ATsBOwC7gLuAu4C7gLuAu4C7wHv/Oz66frk+9v91/3T/s8AzwbUDd8N6AvtCe8H7gbtBe0F7QXtBe0F7QLwAu8C7wLvAu8C7wLu/+j64/jh99f40PzR/dD+zgHMCs4R1RDgDuYL6QjsB+0G7gXuBe4F7wXvAvIC8gLyAvEC8QLwAe/+5PjX9dD0yfXF+cT9xAHEBsQOxhPKFdET2A7hCewH7wbwBvAF8QXxBfEC9wL3AvYC9gL2AfUB9P7w+uT22PXR9sj5wf69BL4JwA3EFNAW2BLhDewJ8gf0BvUG9Qb2BfYF9gIAAv8C/wL/Av8B/gD+//38+/r2+uz90//FBb4JvwzED80T4xL0D/kM/An9CP0H/gb+Bv4G/gb+AgoCCgIKAgoCCwELAQv/DP4M/A38Bf7mAdEHxgzFEM4T2xL6DwsNCwsJCQgICAcIBgcGBwYHBgcCFAIUAhQCFAIVAhYBFwAa/x79HvwV/f7/6wPfDdoT5RL2Dw0MFwsZChQIEAcPBw4GDQYNBg0GDQEaARoCGgIbAhwCHQIgASYAKQAjAhgBD/4CAvUK8wz/CwwIEQcZCiMKIAgVBxIHEQYRBhAGEAYQAR0BHQEeAh4CHwMhAyUAK/st/iMFGAUUAg8DCQYIBgwFEAQUCR4PJQ4kCRkHFAcTBhIGEgYSBhEBHwEfAR8CIAIhAyMDJ/sw8TbyNP0jBhgIFgcSBRAEDwUQDSIVLRgqFSQLGQcUBxQGEwYTBhIGEgEgASABIAIhAiMEJwIt+zX1OfQ69zQDIgkaCBgFFgMTBhUSKBYtFigUJQ4cCBUHFAYUBhMGEwYTASABIAEhASICJgQyATf9OPk3+TT9MAgiChkIFwUVAhQEFw0hESETIBEkDSMIHQYWBhQGFAYTBhMBIAEhASEBIwErATj/Ovw5/DQAKgkhDBwJFwYUBBMCEgASARAHEw4aECMOJgkkBxoGFQUUBRQFEwAgACAAIQAjACz/OP45/DQALAQiBxoHFgYTBRIEEQMQAg8CDgQPCRMNHQwkCiUIHAUVBRQFEwUTACAAIAAhACL/Kf40/TL+KgAiAxkEFQUSBBEEEAMPAw8DDgMOBA8GEQkWCRsIIwcdBRUFEwUTBRMAHwAfAB8AIAAj/ir+Jv8eABcCEwMRAxADDwMPAw4DDgMOAw4DDgUQBxMGFQQbAxcDEwQSBBIEEgEcARwBHAEcAhoAGgAWARIBEQIQAg8CDgIOAg4CDQINAg0CDQINAw0EDgMOAQ//DwEPAhADEAMQARYBFgEVAhMDEAIPAgwCDQINAg0CDQINAg0CDAIMAgwCDAIMAgsBCgEH/wX9Bv0H/woBDAINAg0BDwEPAg4DDQQMAwsCCwILAgsCDAIMAgwCDAILAgsBCwELAQoBCgAJ/wb8A/wE+wX+BwAJAQoBCgEJAQkCCAMIBAgECQMJAgoCCgEKAQsBCwELAQoBCgEKAQoBCQAJAAj+BvsE+wP7BP0F/wYABwAHAQUBBQEFAgQDBAMFAgcCCAEJAQkBCgEKAQoBCgEKAQkBCQEJAAgAB/4G/AT8A/wD/gP/BAAEAAQAAwACAAIBAgEBAQEBAwEGAQgBCAEJAQkBCQEJAQkBCQEJAQgABwAG/wX/A/8B/wH/AQACAAIAAgABAAEAAQAAAAAAAAABAAQBBwEIAQgBCQEJAQkBCQEIAQgACAAHAAYABAABAAAAAAAAAAEAAQABAAEAAQAAAAAAAAAAAAAAAwEGAQcBCAEIAQgBCAEIAQgBCAAHAAcABQADAAEAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAADAQYBBwEHAQgBCAEIAQgBCAEIAAcABgAFAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAMBBQEHAQcBCAEIAQgBCAEIAQcABwAGAAUAAgABAAAAAAAAAAAAAAAAAg4CDgIOAg4BDgEOAQ4BDwEPAQ8BDwAPABAAEAAQAA//D/8P/w//D/8O/w7+Dv4O/g7+Df4N/g0CDgIOAg4CDgEOAQ4BDgEPAQ8BDwEPAQ8AEAAQABAAD/8P/w//D/8P/w7/Dv4O/g7+Dv4N/g3+DQIOAg4CDgIOAg4BDgEOAQ8BDwEPAQ8BEAAQABAAEAAQ/w//D/8P/w//Dv8O/g7+Dv4O/g3+Df4NAg4CDgIOAg4CDgEOAQ4BDwEPAQ8BEAEQABAAEAAQ/xD/EP8P/w//D/8O/g7+Dv4O/g3+Df4N/g0CDgIOAg4CDgIOAg4BDgEPAQ8BDwEQARAAEAARABH/EP8Q/w//D/8P/w7+Dv4O/g7+Df4N/g3+DQIOAg4CDgIOAg4CDgIOAQ8BDwEQARABEQERABIAEv8R/xD/EP8P/w/+Dv4O/g7+Df4N/g3+Df4NAg0CDQIOAg4CDgIOAg4CDwEPARABEAERARMAFP8U/xP+Ef8Q/g/+D/4O/g7+Df4N/g3+Df4N/g0CDQINAg0CDQIOAg4CDgIPAg8BEAERARIBFAAUABT/E/4S/hD+D/4P/g7+Dv4N/g3+Df4N/g3+DQINAg0CDQINAg0CDgIOAg8CDwIQAREBEgETABMAE/8T/hL+EP4P/g7+Dv4N/g3+Df4N/gz+DP4MAg0CDQINAg0CDQINAg4CDgIPAhACEQETARMBEwAT/xP/Ev8Q/g/+Dv4O/g3+Df4N/gz+DP4M/gwDDAMMAwwDDQMNAw0DDgMOAg8CEAIRARMBEwETABMAEv8S/xH+D/4O/g3+Df4M/gz+DP4M/gz+DAMMAwwDDAMMAwwDDQMNAw4DDwMQAxICFAIUARIAEgAS/xL+Ef4P/g7+Df4M/Qz9DP0L/Qv9C/0LAwsDCwMLAwwDDAMMAw0EDQQOAxADEgQUAxMBEQAQ/xD+Ef4Q/g7+Df0M/Qz9C/0L/Qv9C/0L/QsDCwMLAwsDCwMLBAwEDAQNBQ4FDwQQBA8FDAILAQv/Cv0K/wz+Df0M/Qz9C/0L/Qr9Cv0K/Qr9CgMKAwoDCgMKBAoECwULBgwHDQYNBQsFBwYEBAMBAf8A/gL/Bv4J/Qr8CvwK/Ar9Cv0K/Qn9Cf0JAwkDCQMJBAoECgUKBQoHCwgLBwsFCAYDCAAG/gL9AP7/AAAE/wb9CPsI+wn8CfwJ/An9Cf0J/QkDCQMJAwkECQQJBQkGCQgJCAkGCAUEBgAH/gf8A/0B/wABAAP/BPwG+wf7CPwI/Aj8CPwI/Aj9CAMIAwgDCAQIBAgFCAYICAgIBQYDBAAD/AP6A/sC/AL+AAD+Av0D/AX7BvsH+wf8B/wH/Af8B/wHAwgDCAMIAwcEBwQHBQYHBAcBBv4E+wH5AfgB+QL5AvoB+/7+/AH7AfoD+gX7BvwG/Af8B/wH/AcDBwMHAwcDBwMHBAYEBQUCBf4F+wT5AvYB9gH1AfUB9gD2/fn7/fr++gH7BPsF/Ab8BvwG/Ab8BgMHAwcDBwMGAwYDBgMFAwQEAQT9BPoD9AHwAO3/7v7v/PH79/v/+gD7A/sE/AX8BfwG/Ab8BvwGAwYDBgMGAwYDBgMGAwUDBQMEAwID/wP2AfH/7v/u/e/68/r7+gH6AvsE+wT8BfwF/AX8BfwF/AYDBgMGAwYDBgMGAgYCBgIFAgUCBAICA/sB9f7x/PD68vn2+P75AvoD+wT8BfwF/AX8BfwF/AX8BQIGAgYCBgIGAgYCBgIGAgYCBgIGAgQB/v/3/fP68vj0+Pj3//gD+gT7BfwF/AX8BfwF/AX8BfwFAgYCBgIGAgYCBgIGAgYCBwEIAQkBBwAB//v99vv1+Pb4+vgC+Qb7BvwG/AX8BfwF/AX8BfwF/QUCBgIGAgYCBgIGAgYBBwEJ/w/+Ef8L/gX9/v36/Pr6/PsA+wb8C/wL/Aj8BvwF/AX8Bf0F/QT9BAIFAgUCBQIGAgYBBwEI/RD6G/ob/g4AA/7//f38/vz//AL9Bv0O/BH9Df0H/QX9Bf0E/QT9BP0EAgUCBQIFAgUCBgEH/gz5GPcf9xn+CQACAP3+/P38/f3+/wEBAAr9Ev0S/Qr9Bv0F/QT9BP0E/QQCBAIEAgQCBQIFAQb7EPgc+h/6FvwE/v4A+wD5/vn++QH6BP0CDP4Y/hgAD/4G/QT9BP0D/QP9AwMEAwQDBAIEAgQBBPwM/Bv+HgEZ/w3/AAP4Avf+9/35AP0CBf4V/Bv9Gv8P/gX9A/0D/QL9Av0CAwMDAwMDAwIDAgIAAv8GBwkLCw4ECQT8BvYD9//4/Pn+/gIE+QvyCvMF+QL9Af0C/QL9Av0C/QIEAgQCAwIDAQMAA/0F9gz0EfES8AnuCO0F9QH4//j++P3y//L28+rx7fH1+Pv+/AD8AfwB/QH9AQQBBAEEAQQABP8G+QrxDu4S6RDnC+YI6wP2AfgA+f/4/fP77vXt7O7t8fT1+Pr7//wA/AD9AP0ABAEEAQQBBAAF/QnzDu4R8RHuDuwJ8AT2AvkB+gD6//n9+Pv29/Tx9e758fb19fv9/P/9AP0A/QAFAQUBBQAF/wX7CfEP8xH4D/cL9wb5A/oC+wH7APv/+/77/Pv5+/b88f7x+vbz+/v9//3//QD9AAUBBQEFAAX/BPsH9BD6EP8N/gn8BfwD/AL8AfwA/P/8/vz8/fr9+P/0//P4+vT++f3+/f/9AP0ABQEFAQUABQAF/Qf9DgAOAQ0AB/4E/gP+Av4B/gD+//7+/v3++/75//b89ff69/37/f/9//0A/QAFAQUBBQEFAAcCCgcMBQ0BCwEG/wT/Av8B/wH+AP7//v///f/8//n/9vz1+vj9+v79//0A/QD9AAQBBAEFAQUBCQcMDw0IDAIIAQQAA/8C/wH/Af8A/wD////+//3/+//4//f/+P/4//0A/QD+AP4ABAEEAQQBBQELBQ0LDQcKAwUBAwACAAIAAQABAAAAAAD/AP8A/gD9APsB+QL4Afn//QD+AP4A/gADAAMBAwEDAQcCCQQJBQUCAwECAAIAAQABAAEAAAAAAAAA/wD/AP4A/QH8A/sC/QD+AP8A/wD/AAIAAgACAAEAAQACAQICAgECAQEAAQABAAEAAQAAAAAAAAD/AP8A/wD/Af8B/wAAAP8A/wD/AP8AAQABAAEAAAAAAAAAAAAAAAEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAQEBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADAAMAAwADAAQABAAEAAQABAAEAAQABQAFAAUABQAEAAQABAAE/wP/A/8D/wP/A/8D/wP/AgADAAMAAwADAAMABAAEAAQABAAEAAQABAAFAAUABQAFAAQABAAEAAT/A/8D/wP/A/8D/wP/Av8CAAMAAwADAAMAAwAEAAQABAAEAAQABAAFAAUABQAFAAUABQAEAAT/BP8D/wP/A/8D/wP/A/8C/wIAAwADAAMAAwADAAQABAAEAAQABAAEAAUABQAFAAUABQAFAAQABP8E/wP/A/8D/wP/A/8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAEAAUABQAFAAUABQAGAAUABQAE/wT/A/8D/wP/A/8C/wL/Av8CAAMAAwADAAMAAwADAAQABAAEAAQABQAFAAUABQAFAAYABgAFAAT/BP8D/wP/A/8C/wL/Av8C/wIAAwADAAMAAwADAAMABAAEAAQABQAFAAYABgEFAAUABgAGAAX/BP8E/wP/A/8D/wL/Av8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAFAAUABwEHAQYABQAGAAcABv8E/wT/A/8D/wL/Av8C/wL/Av8CAAMAAwADAAMAAwADAAMABAAEAAUABgAIAAgBBwAG/wcACP8G/wT/A/8D/wL/Av8C/wL/Av8C/wIAAwADAAMAAwADAAMAAwAEAAQABQAGAAkBCQEH/wb+B/4J/wb/BP8D/wL/Av8C/wL/Av8B/wH/AQACAAIAAgADAAMAAwADAAT/BP8F/wYACQAJAAP/Af0E/Qf9Bf4D/gL+Av4C/gL/Af8B/wH/Af8BAAIAAgACAAIAAwAD/wP/BP8E/gX+Bf4G/Qb+Af7//gD9Av0C/QL9Av4C/gH+Af4B/wH/Af8B/wEAAgACAAIAAgAC/wP/A/8E/gX9BP0D/QL9Av0B/v/9/vz9/P/8Af0B/QH+Af4B/gH+Af8B/wD/AAACAAIAAgAC/wL/Av8D/gX9Bv0F/QL+AP/+//7+/f37/Pz8//wC/AL9Av0B/gH+AP4A/wD/AP8AAAEAAQAB/wH/Av8C/wP+Bf0H/Qb9Af7/APwA+//6//j+/P0A/AL8AvwC/QH+AP4A/wD/AP8A/wAAAQAB/wH/Af8B/wL/Av4E/Qf9Bv0B/f39+/z6/fr/9//4/vz9//0B/QL9Af4A/gD///////////8A/wD/AP8A/wH/Af8B/gP9A/0B/v79+/z6/Pr8+v74//X/9/76//7+AP4A/v///////////////wD/AP8A/wD/AP8A/wD+//79//sA+v/5/vj+9/73/vX/8//0/vb/+v/9//7//v/+//7//v/+//7/AP8A/wD////////////9APsB+QH4AvUC8wL0AfP/8f/w/vH+9P/4//z//f/+//7//v/+//7//v/////////////////+AP0A+wH5AvcD8wPxA/EB8P/w//D/8f71//kA/AD9AP0A/QD+AP4A/gD+/////////////v/+AP4A/QH8AvoD9wPyA+4C6wHsAO7/8P/y//cA+gD8APwA/QD9AP0A/QD+AP7//////////v/+//4A/gD9AfwC+gP2Au8D7ALrAusB7QDw//QA+QD7APwA/AD9AP0A/QD9AP0A/f/+//7//v/+//7//gD+AP0B/QP7A/YD7wPtAuwC7AHtAPD/9QD6AfwB/AH9Af0A/QD9AP0A/QD9/v7+/v7+//7//v/+AP4A/gH9A/0C+gPzA/AD7gLuAfAB9AH6AfwB/QH9Af0B/QH9Af0B/QH9Af3+/v7+/v7+/v7+//7//gD+Av4C/gH9AfsC+AP2A/YE+AP8Av8B/gH9Af0B/QH9Af0B/QH9Af0B/f7+/v7+/v7+/v7+/v/+AP4C/gL+AP8A/wH+Av0D/gQAAgH/A/4CAf4C/QL9Av0B/QH9Af0B/QH9/f79/v3+/f79/v3+/v7//wH+Af7///8AAQECAQIBAQIAAgAC/QT/AgP/Av4C/QL9Av0B/QH9Af39/v3+/f79/v3+/P78//wA/v/+/v3//wABAQEBAQAAAQEBBAIBBP8FBQEE/gL9Av0C/QL9Av0C/f39/f38/fz+/P77/vr++v/7/vv+/f4BAQMBAQAAAP4B/wMDAQQABf8G/wX+A/4C/QL9Av0C/QL9/P38/fz9/P37/fr9+P34/ff8+v3+/QIAAgAB/wD//wH+AgH/A/4G/gb+Bf4D/gP9Av0C/QL9Av38/fz9/P37/fv9+f32/PX79fv4+/z8//0A/gD+AP4A/wH+Av4F/gb+Bv8F/wP+A/0C/QL9Av0C/fz9/P38/fv9+v34/PT79Pv1+/f7+vv9/P/9AP4A/gD+Af4E/wb/Bv8G/wb/BP4D/QL9Av0C/QL9/P38/fz9+/36/ff89Pv0+/X79vv5/P39//0A/gD+Af4B/gT/Bv8G/wb/Bv4E/gL9Av0C/QL9Av38/fz9/P37/fr99/z0/PT89fz2/Pv8/v3//f/+AP4B/gH+A/8F/wb/Bf4F/gP9Av0C/QL9Af0B/f39/f38/fz9+vz4/Pb89v32/Pj9/P3+/f/9//4A/gD+Af4C/gP/BP8E/gP9A/0C/QH9Af4B/gH+/f39/f39/P37/fn9+P34/fj++v79/v7+//7//gD+AP4B/gH+Av4D/gP+Av0C/QH9Af4B/gH+Af7+/f79/v39/f39+/36/fr++v78/v7+//7//v/+AP4A/gH+Af4B/gL+Av4C/QH9Af4B/gH+Af4B/v7+/v7+/f79/v39/fz9+/78//7+/v7//v/+AP4A/gD+AP4B/gH+Af8B/wH+Af4A/gD+AP4A/gD+//7//v/+//4A/gD+//7+/v7+//7//v/+//4A/gD+AP4A/gD+AP8A/wD/AP8A/v/+AP4A/wD/AP///v/+AP4A/gH/Af8B/wD/AP7//v/+//4A/gD+AP4A/gD+AP8A/wD///////////8A/wD/AP8A/wD/AP8A/wD/Af8C/wL/Af8A/wD+AP4A/gD+AP4A/gD/AP8A/wD/AP///////////wD/AP8A/wD/AP8A/wD/AP8AAAEAAQAA/wD/AP8A/wD/AP4A/wD/AP8A/wD/AP8A/wD//wD/AAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAL/AgACAAIAAgACAAEAAQABAQEBAQEBAgAD/wP/A/4D/gL+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8CAAIAAgACAAIAAQABAAEBAQEBAQECAAMABP8E/gP+A/4C/gH+Af4B/gH+AP4A/gD+AP4A/gAC/wL/AgACAAIAAgACAAEAAQEBAQEBAQIBAwAF/gX+BP4D/gL+Af4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wIAAgACAAIAAQABAQEBAQEBAgIDAAH/AP0C/QP+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8CAAIAAgACAAEBAQEBAQECAQAA/AD9/v/+Av4C/gL+Af4B/gH+AP4A/gD+AP4A/gAC/wL/Av8C/wL/AgACAAIAAgABAQECAQIA/wD6//n//P8C/wL+Av4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wL/Av8C/wIAAgACAAEBAQIBAgAAAPkA+P/8/wL/Av8C/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8C/wL/AgACAAIAAgEBAgADAAIA/AD4////A/8D/wL/Av8B/gH+AP4A/wD/AP8A/wAC/gL+Av8C/wL/Av8C/wIAAgACAQEDAAYABAD9APsA//8F/wX/A/8C/wH/Af8A/wD/AP///////wL+Av4C/gL+Av8C/wL/AgADAAIBAQMABQD/APkB9wH5AQIBBwAG/wT/Av8B/wD/AP//////////Av4C/gL+Av4C/gL+A/8D/wMAAwECAAD7AfQB8QHwAfID+QMCAAb/Bv8D/wH/AP////////////8C/QL9Av0C/gP+A/4D/gT+BP4D/AH3//UA8gDvAO4A8QL3BPwCAP8E/gP/Af8A//////////7//gL9Av0C/QL9A/0D/QP9BPwE+gH1//L+9fz6/Pf89P31AvYE9wP7AAH/Av8A///////+//7//v/+Av0C/QL9A/0D/QP8A/wE+wP3AfL/8P31/QD+9v/tAvEF9AX0BPcB/gAAAAAA/wD+AP4A/gD+AP4C/AL8AvwD/AP8A/wE+wT7AvUB8QDs/+v/8gHoAuQF6AfuBe8D9QH7AP///wD+AP0A/QD9AP0A/QL8AvwC/AL8A/sD+wP7A/gC8gHuAOX/3ADbANsB3QXcB94E5QLxAvYB+wD9AP0A/QD9AP0A/QD9AvwC/AL8AvsC+wL7A/oC9gHwAuwA4v7X/tX/1QHWBNYG2QTiAu4D8wL4AfsB/AH8AfwB/AH8AfwC/AL8AvsC+wL7AvoC+QL2AfAB7P/k/df+1P/SAdIE1QXaBOYD7wLzAvgC+gL7AfsB/AH8AfwB/AL8AvwC+wL7AvsC+gL5AvcB8QDsAOb/2//VANIB0gPWBN0D5wPvA/QC+AL6AvsC+wL8AvwC/AL8AvwC/AL7AvsC+wL6AvkC+AHzAOwA5QDeANcB0gLSA9cE3gTmBO4D9QP4A/oC+wL7AvsC/AL8AvwC/AL8AvwC+wL7AvsC+gH5AfYA7gDkAN0B1wLTAtME1wXcBeQE7gP3A/kD+gP7A/sC+wL8AvwC/AL8AvwC/AL8AvsC+wL6AfoB+ADzAOcA3gHXAtMC0wTVBNsE5QTyBPkE+gP7A/sD+wP8A/wD/AP8AvwC/AL8AvwC/AL7AfsB+gD6APj/8f7o/94A2AHYA9wF5AXwBPgE+gT7BPsD+wP8A/wD/AP8A/wC/QL9Av0C/AL8AvwB+wH7APv/+//5/fL86v7kAeQF6gbyBvsG/gb8BfwE/AT8BPwD/AP8A/wD/AP9Av0C/QL9Av0C/AL8AfwA/AD8AP4A/P31/vAB7gT0BvwHAQgACf4G/QX9BP0E/QT9A/0D/QP9A/4D/gP+A/0C/QL9Av0C/AH8AP0B/gH+AfsB9wL1BPkF/gYBCQEK/wj/Bv4F/QT9BP0D/QP9A/0D/gP+A/4D/gP+Av4C/gL9Av0E/wX/Bv0F/AT5A/gE+QT8AwEIAgsBCQEG/wX+BP4E/gT+A/4D/gP/A/8D/wP/A/8D/wIAAAMCBgUNCAoIBAcABv4E/QX+BQEEBwgKDQgMBggBBf8E/gT+A/4D/gP+BP8E/wT/BP8EAAMAAQP+DP8TABUCEQMFBv8H/wT+Bf4JAQkMDBEPEQ4MCQMF/wT/BP8D/gP+A/4E/wT/BAAEAAQABAEDBAELARIBFAIOBAII/Qf9Bf0F/An+CwkMDg0OCwcHAgUABP8D/wP/A/8D/wUABQAFAAUABQAFAQUEBQcGCQYIBgIH+wf7BvwG/AX6B/gI/Aj/BwEHAgYBBAAD/wP/A/8C/wL/BQAFAAUABgAGAAcBCQMKBAkDCQEI/gf9B/0G/Qb8BvwH+Qf5BvsE/QP/BAAD/wL/Av8C/wL/Av8GAAYABgAGAAcACAELAgwDDAILAgkAB/4G/gb+Bf0F/QX9BvwE/QL+Af4B/gH/Af8B/wH/Af8B/wYABgAGAAcACAAKAAwBDQMMBAsECQEHAAb/Bf8F/gT+BP4E/wMAAQAA///9AP4A/wD/AP8A/wD/BgAGAAYABwAIAAv/DAANAwwFCgQIAgYABgAF/wT/BP8DAAMAAgEAAf4A/f39/P/+//////8A/wAGAAYABwAHAAkACwEMAgwFDAYJBAcCBgEFAAQABAADAAMAAgEBAf8C/QH7/Pv7/f3+/////wD/AAYABgAGAAcACQEMAwwEDAUMBgkEBgIFAQQBBAADAAMBAgEBAQAC/gP8Avr9+vr7/P7//v/+AP4ABgAGAAYABwAKAAwBDQMMBAwFCAMGAgUBBAEDAQMBAgECAQEBAAL9A/oD+P/4+/n8/f/+//4A/gAFAAUABgAHAAr/DQANAwwECgMGAgUBBAEDAQMBAgECAQEBAQEAAv0C9wP1AfX9+P39//4A/gD+AAQABAAFAAYACf8MAA0DCwMHAgUCBAEDAQMBAgECAQEBAQEAAQAB/gL3AvMC9P/4/v3//gD+AP4AAwADAAMABAAGAAgACQIHAgQBAwEDAQMBAgECAQIBAQEBAQABAAH/AfsC9wL3AfoA/QD+AP4A/gACAAIAAgABAAEAAQACAQIBAgECAQIBAgECAQIBAQEBAQEBAAEAAQAB/wH+Af4A/gD/AP8A/wD/AAEAAQABAAAAAAAAAAAAAQECAQIBAgECAQIBAQEBAQEBAQEAAQABAAEAAQAAAAAAAAAA/wD/AP8AAQAAAAAAAAAAAAAAAAAAAAEBAQEBAQIBAQEBAQEBAQEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAA"}};var Ii=(i,e,t)=>i+(e-i)*t,Ru=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Lp=-200,Fp=[-106,367],Pc=[-5,30.8],Eu=[-6.2,-91.3],Cu=[-7.5,133.2],ca=Math.hypot(...Eu),G1=Math.hypot(...Cu),Bi=132,Mo=342;function Du(i,e=0){let t=[Fp[0],Fp[1]+e],n=0,s=0,r,a,o,l=1-.24*Math.sin(Math.PI*Math.min(1,Math.max(0,(i-Bi)/(Mo-Bi)))),c=G1*l;for(let h=0;h<24;h++){n=s/2;let f=Math.cos(n),u=Math.sin(n);r=[Lp+f*Pc[0]-u*Pc[1],i+u*Pc[0]+f*Pc[1]];let d=t[0]-r[0],g=t[1]-r[1],A=Math.min(Math.hypot(d,g),ca+c-.01),p=Math.atan2(g,d)+Math.acos((ca*ca+A*A-c*c)/(2*ca*A));a=[r[0]+ca*Math.cos(p),r[1]+ca*Math.sin(p)],s+=.6*(p-Math.atan2(-Eu[1],-Eu[0])-s)}return o=Math.atan2(a[1]-t[1],a[0]-t[0])-Math.atan2(Cu[1],Cu[0]),{"bench-fist":[Lp,i,n],"bench-fore":[...a,s],"bench-upper":[...t,o,l]}}var wo=(...i)=>e=>{let t=0;for(;t<i.length-1&&e>=i[t+1][0];)t++;return e<=i[0][0]||t===i.length-1?i[t][1]:Ii(i[t][1],i[t+1][1],Ru(i[t][0],i[t+1][0],e))},Fs=240,Pu=i=>e=>{let t=Math.min(i.length-1.001,Math.max(0,e*Fs)),n=t|0;return Ii(i[n],i[n+1],t-n)};function ha(...i){let e=wo(...i),t=Math.ceil(i.at(-1)[0]*Fs)+1,n=new Float32Array(t);for(let s=1;s<t;s++)n[s]=n[s-1]+e((s-.5)/Fs);return Pu(n.map(s=>s/n[t-1]))}function Iu(i,e,{g:t,hz:n,damp:s,floor:r=1e9,back:a=0}){let o=Math.ceil(e*Fs)+2,l=2*Math.PI*n,c=new Float32Array(o),h=new Float32Array(o),f=[],u=1/Fs/4,d=Math.min(r,i(0)+t/l/l),g=0,A=i(0);for(let p=0;p<o;p++){c[p]=d-i(p/Fs),h[p]=r-d;for(let m=1;m<=4;m++){let M=i(p/Fs+m*u),b=(M-A)/u;A=M,g+=(t-l*l*(d-M)-2*s*l*(g-b))*u,d+=g*u,d>r&&(d=r,g>45?(f.push([p/Fs,g]),g*=-a):g=0)}}return{drop:Pu(c),lift:Pu(h),hits:f}}var Np=(i,e)=>[[452,i],[1051,i],[516,i],[955,i],...e,[598,764],[869,764],[575,812],[888,812]],Bu=i=>18*(1-Ru(.3,1,(734.8-i)/208.4)),V1=i=>{let e=(734.8-i)/208.4,t=i-254+Bu(i),n=585-72*e-52*e*e;return Np(i,[[633,i-40],[833,i-40],[641,i-144],[829.5,i-144],[665.5,t],[807,t],[738,t-40-37*e],[687.5,n],[778,n],[607+33*e*e,625-11*e*e],[861-38*e*e,625-11*e*e]])},fr=(i,...e)=>[i,Np(i,[[e[0],i-40],[e[1],i-40],...e.slice(2)])],ua={sumo:{keys:[fr(734.8,652,806,[653,578],[810,593],[667,490],[798,490],[732,447],[683,588],[774,589],[609,627],[856,626]),fr(693.2,652,806,[654,548],[811,550],[667,454],[800,454],[737,415],[689,551],[779,552],[607,625],[862,628]),fr(650.4,632,836,[640,507],[829,507],[665,413],[808,413],[737,359],[685,541],[786,542],[597,627],[870,624]),fr(610,633,833,[641,469],[829,468],[666,367],[807,367],[737,306],[687,524],[782,525],[600,632],[863,634]),fr(565.2,634,832,[641,421],[830,421],[664,317],[808,317],[737,251],[686,483],[785,484],[618,610],[849,611]),fr(549.2,635,832,[642,409],[829,408],[665,298],[809,299],[737,229],[685,476],[785,477],[624,609],[845,609]),fr(526.4,636,832,[643,384],[828,385],[665,271],[808,271],[737,192],[685,461],[784,462],[636,610],[829,611])],path:V1,fade:[.25,.75],end:[.4,.8],flow:Bp.sumo,feet:764,shapes:[[8,8,46,8,50],[9,9,46,8,50],[10,10,52,8],[8,9,24,5],[8,11,20,3],[9,12,20,3],[11,12,30,4],[11,13,28,5],[12,14,28,5],[13,15,24,6],[14,16,24,6],[15,17,32,30],[16,18,32,30]]}};function H1({keys:i,path:e,shapes:t},n,s){let r=e(n),a=i[s][1],o=i[s+1][1],l=t.map(([c,h,f,u,d])=>{let g=r[c],A=d?g:r[h],p=v=>[r[v],a[v],o[v]],[m,M,b]=p(c),[y,T,S]=p(d?c:h);return[g[0],g[1],A[0]-g[0],A[1]-g[1],f,u,d||0,M[0]-m[0],M[1]-m[1],T[0]-y[0],T[1]-y[1],b[0]-m[0],b[1]-m[1],S[0]-y[0],S[1]-y[1]]});return(c,h)=>{let f=0,u=0,d=0,g=0,A=0;for(let p of l){let m=c-p[0],M=h-p[1],b=0,y;if(p[6]){let S=Math.hypot(m/p[4],M/p[6]);y=S<=1?0:(S-1)*Math.min(p[4],p[6])}else{let S=p[2]*p[2]+p[3]*p[3];b=S?Math.min(1,Math.max(0,(m*p[2]+M*p[3])/S)):0,y=Math.max(0,Math.hypot(m-b*p[2],M-b*p[3])-p[4])}let T=p[5]/(y*y+40);f+=T,u+=T*Ii(p[7],p[9],b),d+=T*Ii(p[8],p[10],b),g+=T*Ii(p[11],p[13],b),A+=T*Ii(p[12],p[14],b)}return[u/f,d/f,g/f,A/f]}}function W1({box:[i,e],step:t,w:n,h:s,data:r}){let a=atob(r),o=Int8Array.from(a,l=>l.charCodeAt(0));return(l,c,h,f)=>{let u=Math.min(n-1.001,Math.max(0,(c-i)/t)),d=Math.min(s-1.001,Math.max(0,(h-e)/t)),g=u|0,A=d|0,p=u-g,m=d-A,M=2*(l*n*s+A*n+g),b=2*n;for(let y of[0,1])f[y]=Ii(Ii(o[M+y],o[M+y+2],p),Ii(o[M+b+y],o[M+b+y+2],p),m)/4;return f}}function Up(i,e,t,n,s,r,a=52,o=44){let{keys:l,flow:c,feet:h,order:f=2.1,fade:u=[.3,.7],end:d}=i,g=Math.min(...t.map(P=>P[0]))-16,A=Math.min(...t.map(P=>P[1]))-16,p=Math.max(...t.map(P=>P[2]))+24,m=Math.max(...t.map(P=>P[3]))+6,M=new Yt(1,1,a,o),b=M.attributes.position,y=b.count,T=new Float32Array(y),S=new Float32Array(y),v=new Float32Array(y*2),_=new Float32Array(y*2);for(let P=0;P<y;P++)T[P]=Ii(g,p,b.getX(P)+.5),S[P]=Ii(A,m,.5-b.getY(P)),b.setXYZ(P,...n(T[P],S[P]),0);M.setAttribute("ua",new en(v,2)).setAttribute("ub",new en(_,2));let I=new bt({transparent:!0,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},m:{value:0},...r.uniforms},vertexShader:"attribute vec2 ua,ub;varying vec2 p,q,w;void main(){p=ua;q=ub;w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(r.glsl+"varying vec2 p,q,w;uniform sampler2D a,b;uniform float m;vec4 s(sampler2D t,vec2 u){ vec4 c=texture2D(t,u); c.a*=step(0.,min(min(u.x,u.y),min(1.-u.x,1.-u.y))); return vec4(c.rgb*c.a,c.a); } void main(){ vec4 c=mix(s(a,p),s(b,q),m); if(c.a<.01)discard; vec2 e=2./vec2(textureSize(a,0)); vec4 n=mix(s(a,p+e)+s(a,p-e)+s(a,p+vec2(e.x,-e.y))+s(a,p-vec2(e.x,-e.y)),s(b,q+e)+s(b,q-e)+s(b,q+vec2(e.x,-e.y))+s(b,q-vec2(e.x,-e.y)),m); gl_FragColor=vec4(alive(c.rgb/c.a,n.rgb/max(.01,n.a),w),c.a); }")}),D=new Ut(M,I);D.frustumCulled=!1,D.renderOrder=f;let O=null;D.other={};let U=c?.data&&W1(c),R=[0,0];return D.pose=(P,W)=>{let j=P+(W?1e4:0),Z=ee=>W&&D.other[ee]||e[ee];if(j===O)return;O=j;let oe=0;for(;oe<l.length-2&&(P-l[oe+1][0])*(l[1][0]-l[0][0])>0;)oe++;let $=t[oe],re=t[oe+1],de=H1(i,P,oe),ve=(P-l[oe][0])/(l[oe+1][0]-l[oe][0]),He=P-(l[oe][0]+l[oe+1][0])/2;I.uniforms.a.value=Z(oe),I.uniforms.b.value=Z(oe+1),I.uniforms.m.value=Ru(...oe===l.length-2&&d||u,ve);for(let ee=0;ee<y;ee++){let We=T[ee],Oe=S[ee],[Je,ue,it,pt]=de(We,Oe);U&&U(oe,We,Oe-He*(h?Math.min(1,Math.max(0,(h-Oe)/214)):1),R);let mt=ve*R[0],ft=ve*R[1],ie=(1-ve)*R[0],Y=(1-ve)*R[1];v[ee*2]=(We+Je-mt-$[0])/($[2]-$[0]),v[ee*2+1]=1-(Oe+ue-ft-$[1])/($[3]-$[1]),_[ee*2]=(We+it+ie-re[0])/(re[2]-re[0]),_[ee*2+1]=1-(Oe+pt+Y-re[1])/(re[3]-re[1])}M.attributes.ua.needsUpdate=M.attributes.ub.needsUpdate=!0},D}var Ns={"bench-body":[275,70,876,837],"bench-legs":[332,449,819,641],"bench-chest":[465,304,687,437],"bench-bar":[21,705,1130,957],"bench-fist":[543.7,809.4,614.9,874.1],"bench-fore":[540.1,737.6,604.1,859.2],"bench-upper":[530.3,811.2,623.1,990.4],sumo0:[543.2,369.6,928.8,831.2],sumo1:[543.2,332,928.8,831.2],sumo2:[543.2,288,928.8,831.2],sumo3:[543.2,227.2,928.8,831.2],sumo4:[543.2,178.4,928.8,831.2],sumo5:[543.2,158.4,928.8,831.2],sumo6:[543.2,124,928.8,831.2],sarm:[618.4,333.6,860.8,518.4],sbar:[420,652.8,1052,816.8],sl:[640,693.6,691.2,756],sr:[780.8,693.6,835.2,756],coach0:[176,64,452.8,838.4],coach1:[176.8,64,460,838.4],coach2:[176,64,452.8,838.4],desk:[178,88,975,836],...Object.fromEntries([0,1,2,3,4].map(i=>["turn"+i,[612,92,944,432]]))},X1=[[276,102],[587,122],[599,329],[290,366]],Ou=["bench-body","bench-upper","bench-chest","bench-fore","bench-legs","bench-bar","bench-fist"],zp=["gym",...Ou.map(i=>"gym-"+i)],Q1=[...Object.keys(Ns).filter(i=>!Ou.includes(i)).map(i=>"gym-"+i),...[1,2,3,4].map(i=>"gym-down"+i),"gym-icon","gym-app"],Us=9.3,fa=10,kp=10.2,q1=Us+fa+kp,Y1=1.1,Lu=.3,qi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ot=(i,e,t)=>{let n=qi((t-i)/(e-i));return n*n*(3-2*n)},ln=(i,e,t)=>i+(e-i)*t,yi=(i,e,t)=>i>0?Math.exp(-i/t)*Math.sin(2*Math.PI*i/e):0,pr=1,Lc=2.8,pi=3.6,gn=6.85,Z1=ha([0,0],[.45,.8],[1.1,1],[1.55,.45],[Lc-pr,0]),J1=ha([0,0],[.24,.8],[.62,.36],[.95,.09],[1.55,.07],[2.05,.36],[2.55,.72],[2.95,.34],[gn-pi,0]),Ic=i=>Ot(4.3,4.7,i)*(1-Ot(5.5,6.1,i))*(.8*Math.sin(i*57)+.5*Math.sin(i*83+1)),Nu=i=>i<pr?Bi:i<pi?ln(Bi,Mo,Z1(i-pr)):ln(Mo,Bi,J1(i-pi))+Ic(i),$1=Iu(Nu,Us,{g:5160,hz:4.1,damp:.07}),K1=wo([0,.12],[pr,.25],[Lc,.55],[pi,.62],[4.4,1],[5.6,1],[gn,.72],[gn+1.9,.28]),j1=wo([pr,0],[Lc,.22],[pi,.22],[pi+.3,.5],[4.6,.62],[5.7,.45],[gn,.08],[gn+1.2,0]),da=.65,mr=3,So=3.92,Mi=5.1,Vn=7.95,Rc=8.1,Dc=8.42,e_=ha([0,0],[.28,.11],[.5,.13],[.9,.62],[1.25,.72],[1.6,.36],[1.8,0]),t_=ha([0,0],[.35,.09],[.8,.09],[1.25,.3],[1.75,.6],[2.1,.4],[2.4,.26],[2.65,.24],[Vn-Mi,0]),n_=ha([0,0],[.35,.62],[.66,1],[So-mr,.92]),Gp=i=>i<da?0:i<mr?e_(i-da):i<Mi?1-n_(i-mr):t_(i-Mi),Bc=ua.sumo.keys[0][0],i_=ua.sumo.keys.at(-1)[0],Vp=i=>ln(Bc,i_,Gp(i))+(i<Mi?7*yi(i-So,.3,.12):0),Uu=Iu(Vp,fa,{g:4360,hz:2.9,damp:.08,floor:Bc,back:.3}),Op=Uu.hits.filter(i=>i[0]>mr),s_=wo([0,.1],[da,.35],[1.4,.75],[2.4,.35],[mr,.25],[So,.5],[4.5,.2],[Mi,.4],[6.2,1],[7.4,1],[Vn,.75],[Vn+1.6,.3]),r_=5.32,dr=5.5,a_=6.05,Fu=`uniform vec4 heat,lamp;uniform vec3 amb,lampc;float rnd2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
vec3 alive(vec3 c,vec3 near,vec2 w){ float l=dot(c,vec3(.3,.6,.1)), s=smoothstep(.08,.24,c.r-c.b)*smoothstep(.08,.20,c.b/max(c.r,.01))*smoothstep(.12,.32,c.r), b=exp(-pow((w.x*.5+w.y-heat.y)/.15,2.));
  c=max(vec3(0.),c+(c-near)*s*(heat.x*1.9-.5)); c.gb*=1.-heat.z*vec2(.15,.18)*s; c+=vec3(1.,.88,.74)*(s*smoothstep(.30,.62,l)*heat.x*(.06+.50*b)+(1.-s)*l*b*.35);
  float f=lamp.z/(1.+pow(distance(w,lamp.xy)/.55,2.)); return c*amb+(c*1.7+.012)*lampc*f; }`,o_="uniform vec4 abc;uniform float drop;vec2 bow(vec2 p){ float x=abs(p.x), a=abc.x, L=abc.z-a, k=drop/(a*L+L*L/3.); if(x<a) return vec2(p.x,p.y+k*(a*a-x*x)*.5); float t=min(x,abc.y)-a, w=-k*(a*t+t*t*.5-t*t*t/(6.*L)); if(x<abc.y) return vec2(p.x,p.y+w); float e=atan(k*(a+t-t*t/(2.*L))), d=x-abc.y; return vec2(sign(p.x)*(abc.y+d*cos(e)-p.y*sin(e)),w+p.y*cos(e)-d*sin(e)); }",l_={"bench-bar":{n:3,arc:[135,108.6,82],rx:33,cy:126,ry:123,hub:[190,221,103,154],abc:[200,350,384],R:121},sbar:{n:2,arc:[101,78.6,0],rx:27,cy:103,ry:99,hub:[138,159,83,122],abc:[71,190,232],R:78}};function Hp(i,{projector:e,shadow:t,quad:n,frag:s,rnd:r,LIVE:a,breath:o}){let l=[{fit:1.08,y:[1.04,.82],x:[0,0],z:4.75,pz:5.6,flip:1,off:0},{fit:1.06,y:[1.06,.9],x:[-.22,.02],z:4.75,pz:5.5,flip:-1,off:-.28},{fit:.78,y:[1.14,.86],x:[.3,.04],z:4.7,pz:4.25,flip:1,off:1.35}],c=new Dn,h=e(i.gym,{src:[0,.9,4],f:1.0164,hy:.4814,far:16228990,back:-3.4,rim:1}),f=14,u=-3.4,d=h.uniforms;Object.assign(d,{blur:{value:.5},dim:{value:new N(1,1,1)},pool:{value:new Rt(0,1.2,1.5,0)},gloss:{value:new Ve(0,0)},lite:{value:0},page:{value:new Ve(1,1)}}),h.fragmentShader=`uniform float blur,lite;uniform vec3 dim;uniform vec4 pool;uniform vec2 gloss,page;
`+h.fragmentShader.replace("vec3 c=texture2D(map,uv).rgb;",`vec3 c=texture2D(map,uv).rgb; float soft=blur*(al>.5?smoothstep(.2,3.,-w.z)+.4*smoothstep(1.6,3.4,w.z):1.); vec2 ux=dFdx(uv)*2048., uy=dFdy(uv)*2048.;
      if(soft>.02){ float lod=max(0.,.5*log2(max(dot(ux,ux),dot(uy,uy)))); vec3 wide=vec3(0.); if(lite>.5) wide=textureLod(map,uv,lod+soft*2.8).rgb; else for(int i=0;i<8;i++){ float n=float(i), q=sqrt((n+.5)*.125); wide+=textureLod(map,uv+vec2(cos(n*2.4),sin(n*2.4))*q*soft*.0062,lod+soft*1.8).rgb*.125; } c=mix(c,wide,min(1.,soft*5.)); } float wood=al>.5?smoothstep(.16,.34,c.r-c.b):0.;`).replace("gl_FragColor=vec4(c*gain,1.);","c+=wood*gloss.y*exp(-pow((w.x-gloss.x-w.z*.16)/.26,2.))*smoothstep(.02,.34,c.g)*vec3(1.,.84,.58); vec2 o2=vec2(w.x-pool.x,al>.5?(w.z<0.?w.z*pool.y/-3.4:w.z*.6):w.y-pool.y)*.8; float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.+(1.-dim.g)*(.9-wood)); c*=mix(mix(dim,vec3(1.07,1.03,.98),pool.w*exp(-dot(o2,o2)/(pool.z*pool.z))),vec3(1.),smoothstep(page.y-.004,page.y+.004,gl_FragCoord.x/page.x)); gl_FragColor=vec4(c*gain,1.);");let g=[n([-f,0,u],[f,0,u],[f,0,6],[-f,0,6],h,48),n([-f,0,u],[f,0,u],[f,8,u],[-f,8,u],h,48)];c.add(...g);let A=0;for(let E of g)E.onBeforeRender=(te,Q,Ge)=>{let be=Ge.view,qe=te.getRenderTarget();A=be?.enabled?Math.min(1,be.offsetX/be.fullWidth/.255+be.offsetY/be.fullHeight/.27):0,d.page.value.set(qe?qe.width:te.domElement.width,A>0&&z.span<1?z.span:1.1)};let p=[0,1,2].map(E=>{let te=new Dn;return te.visible=!E,c.add(te),te}),m={},M=[[.0019,576],[.00225,655],[.00206,560]],b=834,y={b:0,c:1,s:1,d:2,t:2},T=45,S={value:1},v=[0,1,2].map(()=>({heat:{value:new Rt(0,-9,0,0)},lamp:{value:new Rt(-.25,1.24,0,0)},amb:{value:new N(1,1,1)},lampc:{value:new Ct(1,1,1)}})),_={value:new Ve},I={value:[0,1,2].map(()=>new Rt)},D={value:[0,1,2].map(()=>new Rt)},O={value:new Rt},U=E=>(te,Q)=>[(te-M[E][1])*M[E][0],(b-Q)*M[E][0]];function R(E,te){let Q=y[E[0]],[Ge,be,qe,Dt]=Ns[E],[Et,Pt]=U(Q)(Ge,be),[dt,H]=U(Q)(qe,Dt),Ae=new Yt(dt-Et,Pt-H,.../[ctd]/.test(E[0])?[48,80]:/body|legs/.test(E)?[30,40]:[1,1]);Ae.translate((Et+dt)/2,(Pt+H)/2,0);let me=new Ut(Ae,new bt({transparent:!0,depthWrite:!1,side:nn,uniforms:{map:{value:te},glow:S,cut:{value:0},pen:{value:E[0]==="d"?new Rt(.035,.835,0,0):new Rt(-.69,1.13,0,0)},from:{value:E[0]==="t"?.33:-9},body:{value:E[0]==="t"?new Rt(.9,1.16,1.19,1.27):new Rt(.95,1.34,1.4,1.47)},pose:{value:new Rt(0,0,E[0]==="t"?.55:-.79,0)},give:/body|legs/.test(E)?_:{value:new Ve},...v[Q],...E[0]==="c"?{heat:O}:{},see:E[0]==="t"?I:D},vertexShader:a+"varying vec2 u,w;uniform vec4 pen;uniform vec2 give;uniform float from;void main(){u=uv;vec3 p=mix(position,live(position),smoothstep(from-.04,from+.04,position.x));vec2 h=(position.xy-pen.xy)/.085;p.xy+=pen.zw*exp(-dot(h,h)); float x=abs(position.x),y=position.y; p.y-=give.x*smoothstep(.37,.54,y)*(1.-smoothstep(mix(.19,.33,smoothstep(.55,.62,y)),mix(.25,.42,smoothstep(.55,.62,y)),x)); p.y-=give.y*smoothstep(.06,.13,y)*(1.-smoothstep(.13,.5,y))*step(.25,x); w=p.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:s(Fu+"varying vec2 u,w;uniform sampler2D map;uniform float glow,cut;uniform vec4 see[3];void main(){vec4 c=texture2D(map,u);float q=texture2D(map,u+vec2(0.,cut)).a*step(u.y+cut,1.);c.a=min(c.a,mix(c.a,q,step(.0001,cut)*smoothstep(.62,.74,u.y)));if(c.a<.01)discard;vec2 e=2./vec2(textureSize(map,0));vec3 near=(texture2D(map,u+e).rgb+texture2D(map,u-e).rgb+texture2D(map,u+vec2(e.x,-e.y)).rgb+texture2D(map,u-vec2(e.x,-e.y)).rgb)*.25; float rim=0.; if(lamp.w>0.){ float a=texture2D(map,u-vec2(e.x*2.2,e.y*1.5)).a+texture2D(map,u-vec2(e.x*2.2,-e.y*1.5)).a; rim=max(0.,c.a-a)*lamp.w/(.4+pow(distance(w,lamp.xy)/.5,2.))*smoothstep(.31,.42,w.x)*step(w.x,.76); } c.rgb*=mix(1.,glow,smoothstep(.60,.80,c.r-c.b)); float dark=1.-smoothstep(.02,.09,c.g); c.rgb=alive(c.rgb,near,w)+lampc*rim; if(see[0].z>0.){ vec2 q=vec2(u.x,1.-u.y)*vec2(textureSize(map,0)); for(int i=0;i<2;i++){ vec4 z=see[i]; vec2 d=q-z.xy; d.y+=d.x*.14; float row=floor((q.y+see[2].x)/2.6), on=mix(step(.4,fract((q.y+see[2].x)/2.6))*step(d.x,z.z*(rnd2(vec2(row,3.))*1.5-.4)),.5*smoothstep(1.6,-.9,d.y/z.w+d.x/z.z),see[2].y); c.rgb+=lampc*dark*on*see[2].z*(1.-smoothstep(z.z-.6,z.z+.4,abs(d.x)))*(1.-smoothstep(z.w-.6,z.w+.4,abs(d.y))); } } gl_FragColor=c;}")}));return me.renderOrder=2,me.frustumCulled=!1,me.visible=!1,p[Q].add(me),m[E]=me}function P(E,te){let Q=y[E[0]],Ge=l_[E],[be,qe,Dt,Et]=Ns[E],Pt=M[Q][0],dt=Q?T:0,[H,Ae]=U(Q)(be+dt,qe),[me,K]=U(Q)(Dt+dt,Et),Te=Q?[(be+Dt)/2+dt-M[1][1],b-Bc]:[0,0],nt=new Yt(me-H,Ae-K,96,2);nt.translate((H+me)/2-Te[0]*Pt,(Ae+K)/2-Te[1]*Pt,0);let Fe=new Ut(nt,new bt({transparent:!0,depthWrite:!1,uniforms:{map:{value:te},abc:{value:new Rt(...Ge.abc,Pt)},drop:{value:0},left:{value:new N},right:{value:new N},arc:{value:new N(...Ge.arc)},disc:{value:new Rt(Ge.rx,Ge.cy,Ge.ry,Ge.hub[1]+(Q?8:10))},hub:{value:new Rt(...Ge.hub)},...v[Q]},vertexShader:o_+"varying vec2 u,w;void main(){u=uv;vec2 p=bow(position.xy/abc.w)*abc.w;vec4 q=modelMatrix*vec4(p,0.,1.);w=q.xy;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:s(Fu+`varying vec2 u,w;uniform sampler2D map;uniform vec3 left,right,arc;uniform vec4 disc,hub;void main(){ vec2 S=vec2(textureSize(map,0)), q=vec2(u.x*S.x,(1.-u.y)*S.y); bool r=q.x>S.x*.5; float X=r?S.x-q.x:q.x, y=q.y, on=1.; vec3 o=r?right:left;
        if(X<disc.w&&!(X>hub.x&&y>hub.z&&y<hub.w)){ on=0.; for(int i=0;i<${Ge.n};i++){ float v=q.y-o[i], e=1.-pow((v-disc.y)/disc.z,2.); if(e>0.&&X>arc[i]+disc.x*(1.-sqrt(e))-3.){ y=v; on=1.; break; } } if(on<.5&&X<arc[${Ge.n-1}]+8.&&abs(y-disc.y)<48.) on=1.; }
        vec4 c=textureGrad(map,vec2(u.x,1.-y/S.y),dFdx(u),dFdy(u)); c.a*=on; if(c.a<.01)discard; gl_FragColor=vec4(alive(c.rgb,c.rgb,w),c.a); }`)}));return Fe.frustumCulled=!1,Fe.userData.mid=Te,Fe.position.set(Te[0]*Pt,Te[1]*Pt,0),p[Q].add(Fe),m[E]=Fe}let W=(E,te)=>[E.material.uniforms.left,E.material.uniforms.right].forEach((Q,Ge)=>Q.value.set(...[0,1,2].map(be=>te((2-be)*.045+Ge*.018,be))));Ou.forEach((E,te)=>{let Q=(E==="bench-bar"?P:R)(E,i["gym-"+E]);Q.visible=!0,Q.renderOrder=2+te*.01});let j={},Z=new Dn;Z.scale.x=-1,p[0].add(Z);for(let E of["bench-upper","bench-fore","bench-fist"]){let te=j[E]=new Ut(m[E].geometry,m[E].material);te.renderOrder=m[E].renderOrder,te.frustumCulled=!1,Z.add(te)}function oe(E,te,Q=600,Ge=264){let be=document.createElement("canvas");be.width=1152/2,be.height=Ge/2;let qe=be.getContext("2d");qe.scale(.5,.5),qe.translate(0,-Q);for(let[K,Te,nt,Fe,rt,X]of te){let le=Math.max(1,Math.round(Math.hypot(nt-K,Fe-Te)/(rt*.6))+1);for(let xe=0;xe<le;xe++){let Le=le>1?xe/(le-1):0;qe.save(),qe.translate(ln(K,nt,Le),ln(Te,Fe,Le)),qe.scale(1,.26);let je=qe.createRadialGradient(0,0,0,0,0,rt);je.addColorStop(0,`rgba(30,14,12,${X})`),je.addColorStop(.5,`rgba(30,14,12,${X*.45})`),je.addColorStop(1,"rgba(30,14,12,0)"),qe.fillStyle=je,qe.fillRect(-rt,-rt,2*rt,2*rt),qe.restore()}}let Dt=new si(be);Dt.colorSpace=rn;let[Et,Pt]=U(E)(0,Q),[dt,H]=U(E)(1152,Q+Ge),Ae=new Yt(dt-Et,Pt-H);Ae.translate((Et+dt)/2,(Pt+H)/2,-.002);let me=new Ut(Ae,new Zn({map:Dt,transparent:!0,depthWrite:!1,fog:!1}));return me.renderOrder=1,me.frustumCulled=!1,p[E].add(me),me}oe(0,[[330,806,822,806,190,.07],[322,792,408,786,36,.5],[744,786,830,792,36,.5],[300,648,304,648,36,.42],[848,648,852,648,36,.42],[500,828,652,828,38,.55]]),oe(1,[[240,826,420,806,120,.12],[210,812,282,828,36,.5],[342,786,436,799,34,.46],[600,822,960,822,120,.07],[600,820,666,800,34,.48],[898,800,966,820,34,.48]]),oe(2,[[300,800,860,800,200,.07],[222,744,222,744,30,.5],[378,824,462,824,46,.5],[583,639,583,639,24,.4],[556,762,650,764,36,.5],[690,710,740,710,28,.4],[702,757,702,757,22,.45],[808,794,808,794,22,.45],[930,768,930,768,22,.45],[897,721,897,721,18,.35],[808,772,808,772,120,.22]]);let $=oe(1,[[561,806,561,806,52,.75],[1e3,806,1e3,806,52,.75]]),re=oe(0,[[150,818,230,818,60,.42],[922,818,1002,818,60,.42],[230,816,922,816,26,.1]]),de={value:new Rt},ve={value:new Rt},He="uniform vec4 beam,back;float ray(vec2 p,vec4 b){ float u=clamp((b.y-p.y)/b.y,0.,1.); return exp(-1.4*pow((p.x-mix(b.x,b.z,u))/mix(.12,b.w,u),2.)); }",ee=E=>(E.onBeforeRender=(te,Q,Ge)=>{let be=te.getRenderTarget();E.material.uniforms.H.value=(be?be.height:te.domElement.height)*.5,E.material.uniformsNeedUpdate=!0},E.frustumCulled=!1,E),We={value:1},Oe={value:0},Je=[[-1.1,1,1.2],[.55,.24,3.2]].map(([E,te,Q])=>{let Ge=new Ut(new Yt(7,3.9).translate(0,1.95,0),new bt({transparent:!0,depthWrite:!1,uniforms:{beam:de,back:ve,air:We,sec:Oe,a:{value:te}},vertexShader:"varying vec2 w;void main(){w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(He+`varying vec2 w;uniform float air,sec,a;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ if(ray(w,beam)+ray(w,back)<.004)discard; vec2 q=w*vec2(1.5,.9)+vec2(sec*.05,-sec*.035); float n=ns(q+ns(q*1.7+sec*.04)*1.1)*.65+ns(q*2.9-sec*.06)*.35, f=smoothstep(0.,.5,w.y)*(1.-.45*smoothstep(1.2,3.4,w.y)), r=ray(w,beam), p=ray(w,back)*.55; float k=a*air*f*(.45+.75*n)*(r+p); if(k<.003)discard; gl_FragColor=vec4(mix(vec3(1.,.55,.62),vec3(1.,.90,.74),r/(r+p+.001)),min(.85,k)); }`)}));return Ge.position.z=E,Ge.renderOrder=Q,Ge.frustumCulled=!1,c.add(Ge),Ge}),ue=170,it=new Kt().setAttribute("position",new Bt(Array.from({length:ue},()=>[r(-1.7,1.7),r(0,2.9),r(-1,1.2)]).flat(),3)).setAttribute("v",new Bt(Array.from({length:ue},()=>[r(.015,.06),r(0,6.3),r(.007,.019)]).flat(),3)),pt={value:new N},mt=ee(new ii(it,new bt({transparent:!0,depthWrite:!1,uniforms:{beam:de,back:ve,sec:Oe,air:We,kick:pt,H:{value:1}},vertexShader:He+"attribute vec3 v;uniform float sec,H,air;uniform vec3 kick;varying float o;void main(){ vec3 p=position; p.y=mod(p.y+v.x*sec,2.9); p.x+=.05*sin(sec*.37+v.y)+.02*sin(sec*1.1+v.y*3.); vec2 d=p.xy-kick.xy; p.xy+=normalize(d+.001)*kick.z*exp(-dot(d,d)*1.2); o=(.10+.95*air*max(ray(p.xy,beam),.6*ray(p.xy,back)))*(.55+.45*sin(sec*1.7*(.5+v.x*9.)+v.y))*smoothstep(0.,.2,p.y)*(1.-smoothstep(2.5,2.9,p.y)); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.6,v.z*projectionMatrix[1][1]*H/-q.z); }",fragmentShader:s("varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.86,o*(1.-d*d));}")})));mt.renderOrder=3,c.add(mt);let ft=[0,1,2].map(()=>({value:0}));function ie(E,te){let Q=(qe,Dt)=>new Bt(te.flatMap(Dt),qe),Ge=new Kt().setAttribute("position",Q(3,qe=>qe.slice(0,3))).setAttribute("v",Q(3,qe=>qe.slice(3,6))).setAttribute("q",Q(4,qe=>qe.slice(6,10))).setAttribute("f",Q(4,qe=>qe.slice(10,14))),be=ee(new ii(Ge,new bt({transparent:!0,depthWrite:!1,uniforms:{sec:ft[E],H:{value:1}},vertexShader:"attribute vec3 v;attribute vec4 q,f;uniform float sec,H;varying float o,r;void main(){ float t=sec-q.x, u=t/q.y; o=0.; gl_Position=vec4(9.); gl_PointSize=1.; if(u>0.&&u<1.){ r=position.x*91.+v.x*57.+q.x*13.; vec3 p=position+v*(1.-exp(-f.x*t))/f.x; p.y=max(.012,p.y-f.y*t-f.z*t*t); p.x+=sin(t*1.7+r)*.03*u*step(.05,q.w); vec4 e=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*e; o=f.w*smoothstep(0.,.06,u)*pow(1.-u,1.4); gl_PointSize=max(1.8,mix(q.z,q.w,1.-pow(1.-u,2.5))*projectionMatrix[1][1]*H/-e.z); } }",fragmentShader:s("varying float o,r;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec2 p=gl_PointCoord-.5; float d=length(p)*2., a=o*smoothstep(1.,.1,d+.32*ns(p*3.2+r)-.16); if(a<.004)discard; gl_FragColor=vec4(vec3(.97,.90,.82)*(1.05-.22*d*ns(p*3.-r)),a); }")})));be.renderOrder=3,p[E].add(be)}let Y=(E,te)=>Array.from({length:E},(Q,Ge)=>te(Ge,r(0,2*Math.PI),r())),ne=E=>(b-E)*M[0][0],ae=Du(Nu(5.2))["bench-fore"];ie(0,[...Y(70,(E,te,Q)=>[(E%2?1:-1)*(.38+.05*Math.cos(te)),ne(Bi)-.02+.03*Math.sin(te),E%3?-.03:.05,(.1+.34*Q)*Math.cos(te),.16*Math.sin(te)-.03,.1*Q,.22+.45*Q,1.6+1.9*Q,.02,.14+.2*Q,2.4,.06+.12*Q,0,.1+.16*r()**2]),...Y(40,(E,te,Q)=>[(E%2?1:-1)*(.38+.04*Math.cos(te)),ne(Bi)-.02,E%3?-.03:.05,(.1+.3*Q)*Math.cos(te),.14*Math.sin(te),.1*Q,gn-.12+.2*Q,1.3+1.4*Q,.02,.12+.16*Q,2.6,.07+.1*Q,0,.1+.14*r()**2]),...Y(15,(E,te,Q)=>[.02*Math.cos(te),ne(292),.06,.1*Math.cos(te),.42+.25*Q,.25,gn+.42+.35*E/15,.9+.7*Q,.03,.2+.14*Q,2.6,-.03,0,.24]),[ae[0]*M[0][0],ne(ae[1])-.02,.03,0,0,0,5.2,Math.sqrt(ne(ae[1])/4.9),.017,.017,1,0,4.9,1],...Y(7,(E,te,Q)=>[ae[0]*M[0][0],.015,.03,.35*Math.cos(te),0,.1,5.2+Math.sqrt(ne(ae[1])/4.9),.22+.1*Q,.009,.007,1,-.5-.4*Q,2.4,.95])]);let De=E=>U(1)(E%2?1e3:561,0)[0],[[_e],[ot]=[So+.2]]=Op;ie(1,[...Y(18,(E,te,Q)=>[U(1)(E%2?853:711,0)[0],(b-Bc)*M[1][0],.05,.12*Math.cos(te),.1*Math.sin(te),.1*Q,.12+.2*Q,1.1+Q,.02,.1+.08*Q,3,.06+.05*Q,0,.3]),...Y(92,(E,te,Q)=>[De(E)+.05*Math.cos(te),.03,.06*Math.sin(te),(.35+1.5*Q)*Math.cos(te),.1+.32*r()**2,(.2+.8*Q)*Math.sin(te),_e+.03*Q,1+1.5*Q,.05,.18+.24*Q,3.6,-.012,0,.36]),...Y(60,(E,te,Q)=>[r(-.75,1.25),.012,r(-.2,.5),.1*Math.cos(te),.35+.65*Q,0,_e+.02*Q,.55,.009,.006,.6,0,3.4,.9]),...Y(26,(E,te,Q)=>[De(E),.03,0,(.2+.7*Q)*Math.cos(te),.1+.2*Q,.4*Math.sin(te),ot+.02*Q,.8+Q,.04,.14+.14*Q,3.8,0,0,.17]),...Y(20,(E,te,Q)=>[-.42+.17*Math.cos(te),1.76+.14*Math.sin(te),.03,(.5+.4*Q)*Math.cos(te),(.4+.4*Q)*Math.sin(te),0,Dc,.45+.4*Q,.02,.07+.05*Q,5,.05,0,.6])]),ie(2,Y(46,(E,te,Q)=>[-.247+.022*Math.cos(te),.85,.01,.02*Math.cos(te),.16+.07*Q,0,-2+E*.27,2.1+Q,.02,.09+.05*Q,.55,0,0,.24]));let Ke=(E,te,Q)=>{let Ge=document.createElement("canvas");Ge.width=E,Ge.height=te;let be=Ge.getContext("2d");Q(be);let qe=new si(Ge);return qe.colorSpace=rn,{x:be,tx:qe}},_t="#1B1712",Xe=Ke(256,256,E=>{E.lineJoin=E.lineCap="round",E.fillStyle="#fff",E.strokeStyle=_t,E.lineWidth=11,E.beginPath(),E.ellipse(128,108,108,90,0,2.35,2.35+5.7),E.lineTo(34,238),E.closePath(),E.fill(),E.stroke()}),ht=Ke(256,256,E=>{E.lineJoin=E.lineCap="round";for(let[te,Q,Ge]of[["rgba(120,10,50,.28)",28,7],["#F0357F",28,0],["#FF7FB0",7,-6]])E.strokeStyle=te,E.lineWidth=Q,E.beginPath(),E.moveTo(82,110+Ge),E.lineTo(115,143+Ge),E.lineTo(176,76+Ge),E.stroke()}),[F,Ft]=[Xe,ht].map(({tx:E},te)=>{let Q=new Ut(new Yt(.46,.46).translate(te?0:.23,te?-.036:.23,0),new Zn({map:E,transparent:!0,depthWrite:!1,fog:!1}));return Q.position.set(te?.23:-.66,te?.266:1.5,.02),Q.renderOrder=4+te*.1,Q});F.add(Ft),F.visible=!1,p[1].add(F);let st=720,yt=450,ze=Ke(st,yt,()=>{}),[zt,ut]=M[2],at=X1.map(([E,te])=>[(E-ut)*zt,(b-te)*zt]);{let E=new Yt(1,1,20,14),te=E.attributes.position,[Q,Ge,be,qe]=at,Dt=Ge[0]-be[0],Et=qe[0]-be[0],Pt=Ge[1]-be[1],dt=qe[1]-be[1],H=Q[0]-Ge[0]+be[0]-qe[0],Ae=Q[1]-Ge[1]+be[1]-qe[1],me=Dt*dt-Et*Pt,K=(H*dt-Et*Ae)/me,Te=(Dt*Ae-H*Pt)/me;for(let Fe=0;Fe<te.count;Fe++){let rt=te.getX(Fe)+.5,X=.5-te.getY(Fe),le=K*rt+Te*X+1;te.setXYZ(Fe,((Ge[0]-Q[0]+K*Ge[0])*rt+(qe[0]-Q[0]+Te*qe[0])*X+Q[0])/le,((Ge[1]-Q[1]+K*Ge[1])*rt+(qe[1]-Q[1]+Te*qe[1])*X+Q[1])/le,0)}let nt=new Ut(E,new Zn({map:ze.tx,fog:!1,depthWrite:!1,transparent:!0}));nt.renderOrder=1.5,nt.frustumCulled=!1,p[2].add(nt)}let C=new Ut(new Yt(3.4,2.8),new bt({transparent:!0,depthWrite:!1,uniforms:{lampc:v[2].lampc,k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s("varying vec2 u;uniform vec3 lampc;uniform float k;void main(){float d=length(u*vec2(1.,1.1));gl_FragColor=vec4(lampc*1.3+.05,k*pow(max(0.,1.-d),1.5));}")}));C.position.set(-.25,1.24,-.2),C.renderOrder=1.1,C.frustumCulled=!1,p[2].add(C);let w=["#FF7A33","#F0357F","#FFC46B","#2EA6E6","#EFE3D2"],J=Array.from({length:40},(E,te)=>{let Q=[0,1,1,2,2,3,2,1][te%8],Ge=1+Math.floor(r(1,4));return{ind:Q,bits:Array.from({length:Ge},()=>[r(34,130),w[Math.floor(r(0,5))]])}}),we=-1;function pe(E){let te=Math.min(26,E*6.4),Q=E-5.5,Ge=Q<0?Math.floor(te*4)+(E>4.1?Math.floor((E-4.1)*30):0):Q<2.9?1e3+Math.floor(Q*40):9999;if(Ge===we)return;we=Ge;let be=ze.x;be.setTransform(1,0,0,1,0,0),be.fillStyle="#1E1821",be.fillRect(0,0,st,yt),be.fillStyle="#2B2230",be.fillRect(0,0,st,34),["#FF5F57","#FEBC2E","#28C840"].forEach((Dt,Et)=>{be.fillStyle=Dt,be.beginPath(),be.arc(24+Et*24,17,7,0,7),be.fill()});let qe=Math.max(0,te-12);for(let Dt=Math.floor(qe);Dt<te;Dt++){let Et=J[Dt%40],Pt=60+(Dt-qe)*31;if(Pt<40)continue;be.globalAlpha=1-Ot(-.05,.22,Q);let dt=Ot(0,.16,E-4.25-(Dt-qe)*.065);be.fillStyle="#6B5C72",dt<1&&be.fillRect(22,Pt+3,14,7),dt>0&&(be.strokeStyle="#3DDC84",be.lineWidth=5,be.lineCap=be.lineJoin="round",be.beginPath(),be.moveTo(29-9*dt,Pt+7),be.lineTo(29-2*dt,Pt+7+7*dt),be.lineTo(29+10*dt,Pt+7-8*dt),be.stroke());let H=58+Et.ind*34,Ae=(te-Dt)*Et.bits.reduce((me,K)=>me+K[0]+12,0);for(let[me,K]of Et.bits){let Te=qi(Ae,0,me);if(Te>3&&(be.fillStyle=K,be.beginPath(),be.roundRect(H,Pt,Te,14,7),be.fill()),H+=me+12,Ae-=me+12,Ae<=0)break}Dt+1>=te&&Q<0&&Math.floor(E*3)%2===0&&(be.fillStyle="#fff",be.fillRect(H,Pt-4,4,22)),be.globalAlpha=1}if(Q>.1){let Dt=.65+.38*Ot(.1,.36,Q)-.03*Ot(.36,.5,Q),Et=Ot(1,1.45,Q),Pt=Ot(1.25,1.95,Q),dt=ln(320,200,Et)*Dt,H=ln(st/2,st*.225,Et),Ae=242;if(be.save(),be.globalAlpha=Ot(.1,.28,Q),be.translate(H,Ae),be.beginPath(),be.roundRect(-dt/2,-dt/2,dt,dt,dt*.22),be.shadowColor="rgba(255,122,51,.9)",be.shadowBlur=46,be.fillStyle="#000",be.fill(),be.shadowBlur=0,be.clip(),be.drawImage(i["gym-icon"].image,-dt/2,-dt/2,dt,dt),be.restore(),Pt>0){let me=i["gym-app"].image,K=700,Te=K*me.width/me.height,nt=st*.45,Fe=ln(yt+10,54,Pt);be.save(),be.beginPath(),be.roundRect(nt,Fe,Te,K,24),be.fillStyle="#000",be.fill(),be.lineWidth=9,be.strokeStyle="#4A4048",be.stroke(),be.clip(),be.drawImage(me,nt,Fe,Te,K),be.restore()}}ze.tx.needsUpdate=!0}pe(0);let ke=new Ut(new Yt(2,2),new bt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},span:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:s(`varying vec2 u;uniform float k,span;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){ float n=floor(u.y*11.+.15*u.x), d=h(n)*.30, a=clamp((k*1.9-d)/.62,0.,1.), b=clamp((k*1.9-.98-d)/.62,0.,1.), x=u.x/span; a=mix(a,a*a*(3.-2.*a),.5); b=mix(b,b*b*(3.-2.*b),.5); if(x>a||x<b) discard; float c=mod(n*2.+floor(n/3.),6.)+.5; vec3 v=c<1.?vec3(.96,.21,.50):c<2.?vec3(1.,.48,.20):c<3.?vec3(1.,.77,.42):c<4.?vec3(.77,.16,.28):c<5.?vec3(1.,.95,.90):vec3(1.,.36,.30); gl_FragColor=vec4(pow(v,vec3(2.2)),1.); }`)}));ke.renderOrder=20,ke.frustumCulled=!1,ke.visible=!1,c.add(ke);let Ce=!1,se=null,he=-1,Be=0,z={g:c,smooth:!0,arrive:1.1,pose:0,glimpse:0,fit:.96,wide:62,bg:16228990,cam:[[.3,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5],[0,.96,0],49],pre:[[.15,1.1,4],[0,1.05,0],27]},ge=(E,te)=>ln(ua[E].keys[0][0],ua[E].keys.at(-1)[0],te);function ce(E,te=0){let Q=M[0][0],Ge=Du(E,te);m["bench-bar"].position.y=(b-E)*Q;for(let be in Ge)for(let qe of[m[be],j[be]])qe.position.set(Ge[be][0]*Q,(b-Ge[be][1])*Q,0),qe.rotation.z=-Ge[be][2],qe.scale.y=Ge[be][3]||1}ce(Bi);function $e(E,te){let Q=M[1][0];m.pull.pose(E,te),m.sarm.material.uniforms.cut.value=Bu(E)/(Ns.sarm[3]-Ns.sarm[1]);for(let[Ge,be,qe]of[["sarm",0,526.4],["sl",-19,734.8],["sr",27,734.8]])m[Ge].position.set((T+be)*Q,(qe-E)*Q,0);m.sbar.position.y=(b-E)*Q}let Se=0;function Qe(E,te,Q,Ge,be=[1,.8,.94],qe=.3){Ge*=Se;let Dt=v[E];Dt.heat.value.set(te,Q,te*.9,0),O.value.set(.22,Q-.5,0,0),d.dim.value.set(...be.map(Et=>ln(1,Et,Math.min(1,Ge*2))*(1-Ge))),Dt.amb.value.set(...be.map(Et=>1-Ge*qe*(2-Et))),d.pool.value.w=Math.min(1,Ge*2.2),d.blur.value=.45+.75*Math.min(1,Ge*1.6),We.value=.35+1.15*Ge}function At(E){let te=Nu(E),Q=K1(E),Ge=$1.drop(E),be=qi((te-Bi)/(Mo-Bi)),qe=E>pi?Ot(pi,pi+.15,E)*(1-Ot(gn-.5,gn+.2,E)):0,Dt=2.2+1.6*(Ge/7.8-1)+1.8*qe;ce(te,Dt),_.value.set(Dt*M[0][0],(1.2+3.4*qe)*M[0][0]);let Et=m["bench-bar"].material.uniforms;Et.drop.value=Ge,W(m["bench-bar"],K=>1.5*yi(E-pi-.1-K,.12,.13)+2.6*yi(E-gn+.12-K,.13,.2)),re.material.opacity=.35+.65*be;let Pt=o(E,2.3),dt=Ot(.25,pr,E)*(1-Ot(5.6,gn+.55,E)),H=m["bench-chest"],Ae=1+.08*dt-.035*Ot(.93,1,be)+.022*Pt*(1-dt);H.scale.y=Ae,H.position.y=U(0)(0,437)[1]*(1-Ae)-Dt*M[0][0];for(let K of["bench-fore","bench-upper"])m[K].scale.x=j[K].scale.x=1+.045*Q;S.value=.72+j1(E)+.03*Ic(E);let me=Ot(gn-.1,gn+.7,E);return Qe(0,Q,E<pi?ln(-.4,2.2,Ot(Lc-.5,pi+.2,E)):E<gn?ln(.35,1.75,Ot(pi+.6,gn-.3,E)):ln(-.2,2.6,Ot(gn,gn+1.1,E)),(.2+.44*Q)*(1-.38*me)),d.pool.value.set(0,1.15,1.05+.55*me,d.pool.value.w),d.gloss.value.set(ln(-1,1,Ot(.2,Us-.4,E)),.34+.55*me),We.value+=.7*me*(1-Ot(gn+.7,gn+2.3,E)),de.value.set(1.45,3.5,.16+.02*Math.sin(E*.7),.52+.16*me),ve.value.set(-1.5,3.3,-.72,.46),pt.value.set(0,ne(te),.05*me),[.0011*Ic(E),.0016*Ic(E+.4)+.004*yi(E-gn,.5,.35),-.01+.035*Ot(pr,5.2,E)-.035*Ot(5.9,gn+.9,E)]}function Lt(E){let te=s_(E),Q=E>Rc,Ge=E>4.18&&E<Mi-.1,be=Ot(4,4.18,E)*(1-Ot(Mi-.1,Mi+.08,E)),qe=E>Vn?E-Vn:E>da+1.8&&E<mr?E-da-1.8:0,Dt=Gp(E);$e(Vp(E)+1.4*(qe?o(qe,2.4):0),E>=mr&&E<So+.2),m.coach0.visible=!Q&&!Ge,m.coach1.visible=Q,m.coach2.visible=Ge;let Et=Ge?.007*Math.sin(E*23)*Math.sin(E*7.3):0;m.coach2.material.uniforms.pen.value.set(-.69,1.13,Et,Et*.35);let Pt=Uu.lift(E);$.material.opacity=1-.85*Ot(0,80,Pt),m.sbar.material.uniforms.drop.value=Uu.drop(E),W(m.sbar,(rt,X)=>{let le=E-_e-rt;return(le>0?-6.5*Math.exp(-le/.17)*Math.abs(Math.sin(Math.PI*le/.15)):0)+1.6*yi(E-Vn+.1-rt,.13,.2)+1.2*yi(E-da-.62-rt,.12,.14)});let dt=E-Rc-.08,H=E-Dc;F.visible=dt>0,dt>0&&(F.scale.setScalar(Math.max(.01,1.08*Ot(0,.16,dt)-.08*Ot(.16,.28,dt))+.006*Math.sin(dt*3)-.13*yi(H+.02,.26,.14)),Ft.visible=H>-.16,Ft.scale.setScalar(1+2.2*qi(-H/.16)**1.6-.16*yi(H,.22,.12)),Ft.rotation.z=.35*qi(-H/.16),Ft.material.opacity=Ot(-.16,-.06,H));let Ae=Ot(0,.05,E-_e)*Math.exp(-Math.max(0,E-_e)/.22),me=yi(E-Dc,.3,.14);for(let rt of["coach0","coach1","coach2"])m[rt].material.uniforms.pose.value.set(.02*o(E,2.6)-.01*Ae,(Q?-.05*Ot(Rc,Rc+.2,E)+.09*Math.sin(Math.PI*qi((E-Dc-.05)/.5)):Ge?.06*Ot(4.18,4.4,E)*(1-Ot(Mi-.32,Mi-.1,E))-.07:.13*(1-Dt)-.03+.12*be)-.05*Ae,-.79,.03*(o(E,5.3)-.5));let K=Ot(Vn-.1,Vn+.7,E);Qe(1,te,E<Mi?ln(-.6,2.4,Ot(1.5,3,E)):E<Vn?ln(.1,1.7,Ot(5.8,Vn-.2,E)):ln(-.4,2.6,Ot(Vn,Vn+1.2,E)),(.2+.4*te)*(1-.38*K));let Te=.1*yi(E-_e,1.35,1.3);d.pool.value.set(.18+Te*.6,1.1,1.25+.4*K,d.pool.value.w),d.gloss.value.set(ln(-.5,1.5,Ot(.3,fa-.5,E))+Te,.32+.5*K),We.value+=.7*K*(1-Ot(Vn+.7,Vn+2.1,E)),de.value.set(-1.05+Te*.2,3.5,.24+Te,.56+.14*K),ve.value.set(1.9,3.3,1.1-Te,.44);let nt=Math.max(0,E-_e);pt.value.set(.18,.05,E>_e?.42*(1-Math.exp(-nt*5))*Math.exp(-nt/1.6):0);let Fe=0;for(let[rt,X]of Op)Fe-=.02*(X/330)*yi(E-rt,.115,.13);return[.004*yi(E-_e,.09,.12),Fe-.004*me,.045*Ot(Mi,7.2,E)-.03*Ot(Vn-.2,Vn+.8,E)]}let Ie=E=>E<4.1?Math.max(0,Math.sin(E*31)*Math.sin(E*11.3+1))*.6+.5*Math.max(0,Math.sin(E*47)*Math.sin(E*4.1)):0;function lt(E){let te=E-a_,Q=te<0?0:te<.1?1:te<.21?2:te<.34?3:4,Ge=te>.9?.075*Math.sin(Math.PI*qi((te-.9)/.42))+.05*Math.sin(Math.PI*qi((te-1.34)/.42)):0,be=o(E,3.4),qe=Math.sin(Math.PI*qi((E-r_+.22)/.34));for(let Fe=0;Fe<5;Fe++)m["turn"+Fe].visible=Fe===Q;m.desk.visible=!0,pe(E),m.desk.material.uniforms.pen.value.set(.035,.835,.001*Ie(E+2),-.006*Ie(E)+.016*qe),m["turn"+Q].material.uniforms.pose.value.set(.01*be,Q?-Ge-.02*o(te,3.1):-.035*o(E,2.9)-.05*Ot(5.65,5.95,E),.55,0);let Dt=Ot(4.2,4.6,E)*(1-Ot(5.3,5.5,E)),Et=Ot(dr+.05,dr+.35,E),Pt=Ot(dr+.1,dr+1.5,E),dt=Et*Math.exp(-Math.max(0,E-dr-.35)/.8),H=ln(.74,.1,Pt),Ae=v[2];Qe(2,0,-9,H,[.72,.74,1.34],.62),d.blur.value=1.05-.35*Pt,d.pool.value.set(-.25,1.24,.35+2.4*Pt,Pt),We.value=.22+.35*Pt,d.gloss.value.set(-1.4,.1+.35*Pt),de.value.set(1.6,3.5,.55,.6),ve.value.set(-1.7,3.3,-.9,.5),pt.value.set(-.25,1.24,.25*dt),Ae.lampc.value.setRGB(ln(ln(.6,.26,Dt),1,Et),ln(ln(.62,.92,Dt),.5,Et),ln(ln(1.05,.58,Dt),.26,Et));let me=(.8+.06*Ie(E*.7)+.05*Dt)*(1-.5*Pt)+1*dt;Ae.lamp.value.set(-.25,1.24,me*.9,1.1*me);let[K,Te,nt]=I.value;return Q?(K.set(146,100,5.5,6),Te.set(184,97,7,5.5)):(K.set(146,100,3.6,8),Te.set(-99,0,1,1)),nt.set(Math.floor(E*6.4)*2.6,Et,(.9+.8*dt)*(1-.45*Pt),0),C.material.uniforms.k.value=Math.min(.8,.95*me),[0,0,.03*Ot(0,5,E)+.03*Ot(dr,dr+.5,E)]}let Tt=0;return z.tick=(E,te,Q)=>{let Ge=E-Be;Be=E,Oe.value=E,Q>0&&Ge>0&&Ge<.2&&(Tt=Ge>.024?Tt+1:Math.max(0,Tt-.5),Tt>45&&(d.lite.value=1,Je[1].visible=!1)),Se=Q>0?Ot(0,1.6,te)*Ot(.1,1,A):0;let be=bn.smoothstep(te,0,.9);h.uniforms.gain.value=1.5-.5*be,Ce&&(se===null||Q<he-.5)&&(se=Math.max(Y1,Q)),he=Q;let qe=Ce?Math.max(0,Q-se)%q1:0,Dt=qe<Us?0:qe<Us+fa?1:2,Et=qe-[0,Us,Us+fa][Dt],Pt=[Us,fa,kp][Dt],dt=l[Dt];p.forEach((rt,X)=>rt.visible=X===Dt),ft[Dt].value=Ce?Et:-1;let[H,Ae,me]=[At,Lt,lt][Dt](Et),K=1-.03*Et/Pt-me,Te=Math.min(Et,Pt-Et),nt=Et<Pt/2?.5+Et/Lu/2:.5-(Pt-Et)/Lu/2,Fe=Q-se<Pt/2;ke.visible=Ce&&Te<Lu&&!Fe,ke.material.uniforms.span.value=z.span||1,ke.material.uniforms.k.value=qi(nt),h.uniforms.flip.value=dt.flip,h.uniforms.off.value=dt.off,z.fit=dt.fit*K;for(let[rt,X]of[[z.cam,dt.z],[z.phone,dt.pz]])rt[0][0]=dt.x[0]+H,rt[0][1]=dt.y[0]+Ae,rt[0][2]=X*K,rt[1][0]=dt.x[1]+H,rt[1][1]=dt.y[1]+Ae},z.later=Q1,z.arrived=E=>{Object.assign(i,E);for(let Q in Ns)!m[Q]&&!/^sumo\d/.test(Q)&&(Q==="sbar"?P:R)(Q,i["gym-"+Q]);let te=Object.keys(Ns).filter(Q=>/^sumo\d/.test(Q));m.pull=Up(ua.sumo,te.map(Q=>i["gym-"+Q]),te.map(Q=>Ns[Q]),(Q,Ge)=>U(1)(Q+T,Ge),s,{glsl:Fu,uniforms:v[1]});for(let Q of[1,2,3,4])m.pull.other[Q]=i["gym-down"+Q];p[1].add(m.pull),["sarm","sbar","sl","sr"].forEach((Q,Ge)=>{m[Q].visible=!0,m[Q].renderOrder=2.11+Ge*.01}),pe(0),Ce=!0},z}var gr={cyan:3057382,pink:15742335,navy:1319739,paper:16774118,card:16776440,brass:13013036,iron:1380877,ink:1775378},qp=(()=>{let i=11;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),wn=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),Uc="uniform vec4 body;uniform vec4 pose;vec3 live(vec3 p){ float a=pose.y*smoothstep(body.z,body.w,p.y); vec2 o=vec2(pose.z,body.z), q=p.xy-o; p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); p.y+=pose.x*smoothstep(body.x,body.y,p.y); float h=clamp(p.y/body.z,0.,1.2); p.x+=pose.w*h*h; return p; }",Nc=(i,e)=>.5-.5*Math.cos(2*Math.PI*i/e);function c_(i,{src:e,f:t,hy:n,far:s,back:r,rim:a=0}){return i.wrapS=i.wrapT=Xs,new bt({side:nn,uniforms:{map:{value:i},src:{value:new N(...e)},f:{value:t},hy:{value:n},asp:{value:i.image.width/i.image.height},far:{value:new Ct(s)},gain:{value:1},flip:{value:1},off:{value:0},back:{value:r},rim:{value:a}},vertexShader:"attribute float along;varying vec3 w;varying float al;void main(){al=along;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:wn(`varying vec3 w;varying float al;uniform sampler2D map;uniform vec3 src,far;uniform float f,hy,asp,gain,flip,off,back,rim;
    void main(){ vec3 d=w-src; d.x=(d.x+off)*flip; // the same picture, mirrored or from a step aside: another corner of the room
      float z=-d.z;
      // closer than the picture reaches: mirror in world space, so floor boards and racks run on straight
      if(al>.5){ float e=f*max(abs(d.y)/(d.y<0.?hy:1.-hy),abs(d.x)/(.5*asp)); if(z<e) z=2.*e-z; }
      z=max(.35,z); vec2 uv=vec2(.5+d.x/z*f/asp,hy+d.y/z*f); vec3 c=texture2D(map,uv).rgb;
      vec2 o=max(vec2(0.),abs(uv-.5)-.5); if(al>.5) o.x=max(0.,abs(d.x/(src.z-back)*f/asp)-.5)*(1.-smoothstep(0.,4.,w.z-back)); // the haze of the wall runs out over the floor
      c=mix(c,far,.7*smoothstep(0.,.42,max(o.x,o.y)));
      // rim: light floods in where the picture ends, so its mirrored copies never show
      float m=al>.5?(abs(d.x)-1.1-.345*max(0.,-d.z))*.14:max(abs(uv.x-.5)-.5,(uv.y-1.)*2.); c=mix(c,vec3(1.,.90,.80)/gain,rim*smoothstep(-.12,.20,m)); vec2 g=floor(gl_FragCoord.xy*.75); c*=1.+(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5)-.5)*.10; gl_FragColor=vec4(c*gain,1.); }`)})}function h_(i,e,{height:t=1.85,y:n=0,turn:s=0,fade:r=0,deep:a=.16,neck:o=0}){let l=i.image.width/i.image.height,c=new Yt(t*l,t,Math.round(90*Math.max(1,l)),130);c.translate(0,t/2,0);let h=new bt({transparent:!0,side:nn,uniforms:{map:{value:i},zm:{value:e},deep:{value:a},gain:{value:1},fade:{value:r},body:{value:new Rt(.5,.74,.815,.85).multiplyScalar(t)},pose:{value:new Rt(0,0,o,0)}},vertexShader:Uc+"varying vec2 u;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:wn("varying vec2 u;uniform sampler2D map;uniform float gain,fade;void main(){vec4 c=texture2D(map,u);c.a*=fade>0.?smoothstep(.01,fade,u.y):1.;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*gain,c.a);}")}),f=new Ut(c,h);return f.position.y=n,f.rotation.y=s,f.renderOrder=2,f.frustumCulled=!1,f}var Yi=(i,e,t,n=0,s=0,r=.004)=>{let a=new Ut(new Yt(i,e),new bt({transparent:!0,depthWrite:!1,uniforms:{a:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wn("varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(.005,.0035,.0023,a*pow(max(0.,1.-length(u)),1.5));}")}));return a.rotation.x=-Math.PI/2,a.position.set(n,r,s),a.renderOrder=1,a},u_=(i,e,t,n,s,r=24)=>{let a=new Yt(1,1,r,r),o=a.attributes.position,l=new N(...i),c=new N(...e),h=new N(...t),f=new N(...n),u=new N,d=new N;for(let A=0;A<o.count;A++){let p=o.getX(A)+.5,m=o.getY(A)+.5;u.lerpVectors(l,c,p),d.lerpVectors(f,h,p),u.lerp(d,m),o.setXYZ(A,u.x,u.y,u.z)}a.setAttribute("along",new Bt(new Float32Array(o.count).fill(Math.abs(i[2]-t[2])>.1?1:0),1));let g=new Ut(a,s);return g.frustumCulled=!1,g};function f_(i){let{g:e,tick:t}=Dp(Yi),n=new Ut(new ri(16,-fs,6.2),new bt({vertexShader:"varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:wn(`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float e=w.z+.85; vec3 c=mix(vec3(.055,.018,.07),vec3(.12,.042,.095),smoothstep(-2.5,3.,w.x)); c*=1.+(h(floor(w.xz*70.))-.5)*.20+(ns(w.xz*5.)-.5)*.16;
      c+=vec3(1.,.42,.20)*(.085*exp(-max(e,0.)*2.2)+.018)*(.75+.5*ns(vec2(w.x*2.,w.z*24.))); // the low sun runs over the moulded top
      vec2 q=w.xz*70.,i=floor(q); c+=vec3(1.,.70,.42)*step(.997,h(i))*(1.-smoothstep(.1,.45,length(fract(q)-.5)))*.5*h(i+4.);
      c=mix(c,vec3(1.,.60,.28),(1.-smoothstep(.0,.035,e))*.95); c=mix(c,vec3(.95,.84,.72),(1.-smoothstep(.012,.022,abs(e-.22)))*.70);
      float d=length(w.xz-vec2(-1.12,-.10)); c*=1.-.45*(1.-smoothstep(.0,.13,d)); c=mix(c,vec3(1.,.86,.70),(1.-smoothstep(.010,.022,abs(d-.13)))*.85); if(n.y<.5) c*=.6; gl_FragColor=vec4(c,1.); }`)}));n.position.set(0,fs/2,2.25),n.renderOrder=-1,n.frustumCulled=!1,e.add(n);let s=Ip(i["me-engineer"],i["me-engineer-z"]);s.g.position.set(.8,0,0),e.add(Yi(1.1,.34,.55,.8,-.05),Yi(.4,.13,1.5,.67,-.07),Yi(.28,.12,1.5,1.07,-.01),Yi(.26,.1,1.4,.42,-.08),s.g);let r=[[0,2.7,4.55],[0,1.72,0],42],a=[[0,2.7,4.5],[0,1.82,0],62];return{g:e,tick:(l,c,h)=>{let f=h===Tu&&c===9,u=Math.max(0,h)%Cn;n.visible=s.g.visible=t(h,f,f||c!==9),s.tick(f?0:Math.max(0,h),u);let d=f?0:.11*Math.sin(2*Math.PI*u/Cn);for(let g of[r,a])g[0][0]=d,g[1][0]=d*.1},smooth:!0,pose:Tu,fit:.75,bg:_p,cam:r,phone:a,pre:[[.1,2.5,4.2],[.2,1.6,0],44]}}var Pn=19.6,ps=4.6,Gu=2.15,Fc=Pn+ps+Gu,Wp=.84,Mn=60,ku=9.8,ds=[16761370,2002918,9059824,16738835,1027735,13111342],Xp=[{turn:7.4,wide:.95,low:.62,open:.15,hop:.4,look:{long:.82,belly:1.06,lens:3065318}},{turn:9.5,wide:1.05,low:.42,open:.55,hop:.62,spin:1,look:{left:!0,braid:!0}},{turn:10.5,wide:1.25,low:.5,open:.1,hop:0,drag:1,look:{long:1.32,belly:.9,beard:1.25,lens:15742335}},{turn:9,wide:1.15,low:.55,open:.75,hop:.56,look:{left:!0,belly:1.12,lens:9236680}},{turn:8,wide:.7,low:.2,open:1.05,hop:0,shy:1,look:{eyes:!0,mitt:1.32,long:.95,beard:.75}},{turn:12,wide:1.15,low:.28,open:-.25,hop:0,look:{left:!0,pack:!0,beard:1.7,long:1.1}}],Vu=-2,d_=du(0,Vu),Kn=(i,e)=>{let t=e-Vu,n=Vu+.5*(t-Math.sqrt(t*t+1.2)),s=bn.smoothstep(-e,100,122),r=bn.smoothstep(Math.abs(i),18,60);return du(i,n)-d_+s*(4.4*Math.abs(Math.sin(i*.05+.9+e*.03))+2.2*Math.abs(Math.sin(i*.105+e*.17))+1*Math.abs(Math.sin(i*.27-e*.25))-3.2)+r*(1.8*Math.sin(i*.13+e*.09)+1.1*Math.sin(e*.21-i*.07))},pa=(i,e,t,n)=>n.set(Kn(i-t,e)-Kn(i+t,e),2*t,Kn(i,e-t)-Kn(i,e+t)).normalize();function p_(){let n=new Uint8Array(262144),s=c=>Float32Array.from({length:4096},(h,f)=>{let u=Math.sin(f*127.1+c*311.7+(f>>6)*74.7)*43758.5453;return u-Math.floor(u)}),r=s(1),a=s(2),o=(c,h,f)=>{let u=Math.floor(h),d=Math.floor(f),g=h-u,A=f-d,p=g*g*(3-2*g),m=A*A*(3-2*A),M=(I,D)=>c[(D&63)*64+(I&63)],b=M(u,d),y=M(u+1,d),T=M(u,d+1),S=M(u+1,d+1),v=b+(y-b)*p,_=T+(S-T)*p;return[v+(_-v)*m,((y-b)*(1-m)+(S-T)*m)*6*g*(1-g),(_-v)*6*A*(1-A)]};for(let c=0;c<256;c++)for(let h=0;h<256;h++){let[f,u,d]=o(r,(h+.5)/4,(c+.5)/4),g=(c*256+h)*4;n[g]=f*255,n[g+1]=(u/3+.5)*255,n[g+2]=(d/3+.5)*255,n[g+3]=o(a,(h+.5)/4,(c+.5)/4)[0]*255}let l=new zi(n,256,256);return l.wrapS=l.wrapT=Ss,l.magFilter=xn,l.minFilter=Xn,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var Yn=`const vec3 SUN=vec3(.8457,.4440,.2960);uniform sampler2D nz;uniform float T,eve;
  vec4 tn(vec2 p){return texture2D(nz,p/64.);}
  float dusk(vec2 q){float r=4.6*abs(sin(q.x*.13+1.1))+2.4*abs(sin(q.x*.31+.5))+.9*abs(sin(q.x*.83));return smoothstep(-2.2,2.2,q.y+9.+58.*eve+r);}
  float cloud(vec2 q){return smoothstep(.46,.76,tn(q*vec2(.045,.060)-vec2(T*.115,T*.012)).r*.72+tn(q*.13-vec2(T*.33,0.)).a*.28);}
  float sunlit(vec2 q){return (1.-.62*cloud(q))*(1.-.88*dusk(q));}
  vec3 haze(float a){return mix(vec3(.86,.36,.56),vec3(1.,.56,.32),smoothstep(-.45,.45,a));}
  vec3 far_(vec3 c,vec3 w){return mix(c,haze(w.x/max(12.,-w.z)),smoothstep(45.,190.,length(w-cameraPosition))*.62);}
  vec3 dark(vec3 w){return far_(mix(vec3(.60,.32,.58),vec3(.50,.29,.60),dusk(w.xz))*(.94+.12*tn(w.xz*2.1).r),w);}
`,Qp=`uniform float gust,rep[6];uniform vec4 pt,seg[6];uniform vec3 col[6];
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float wisps(vec2 q){ float g=smoothstep(.40,.75,tn(q*vec2(.035,.05)-vec2(T*.21,0.)).a+.35*(gust-1.)); return smoothstep(.50,.92,tn(vec2(q.x*.42-T*2.9,q.y*1.9+sin(q.x*.5-T*1.3)*.35)).r*.62+tn(vec2(q.x*.95-T*7.,q.y*4.3)).a*.38)*g; }
  vec3 snow(vec3 w,vec3 n,float open,float lines){ vec2 q=w.xz; float d=length(w-cameraPosition);
    vec4 A=tn(q*vec2(.16,.10)), B=tn(q*vec2(.9,.6)+7.), C=tn(q*4.1+3.); vec2 s=(A.gb-.5)*vec2(.72,.45)+(B.gb-.5)*vec2(.54,.36)+(C.gb-.5)*.62+(tn(q*13.).gb-.5)*.47;
    s+=(tn(vec2(q.x*.55+q.y*.2,q.y*2.6-q.x*.3)+B.a*1.3).gb-.5)*vec2(.22,.95)*smoothstep(.35,.7,A.a); // ridges left by the wind
    vec3 N=normalize(n-vec3(s.x,0.,s.y)*.40); float day=sunlit(q)*open, dk=dusk(q), sun=clamp(dot(N,SUN),0.,1.), lit=smoothstep(.16,.80,sun);
    vec3 c=mix(mix(vec3(.62,.33,.57),vec3(.52,.31,.63),dk)*(.90+.20*lit),mix(vec3(.66,.36,.57),vec3(1.,.81,.66),lit),day); c+=vec3(.17,.12,.07)*smoothstep(.72,.98,sun)*day;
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
    float px=exp2(ceil(log2(max(d*.0030,.008)))); vec3 V=normalize(cameraPosition-w); if(d<80.) for(int i=0;i<2;i++){ vec2 id=floor(q/px)+float(i)*37., f=fract(q/px)-.5; float r=hs(id), r2=hs(id+19.7); float on=smoothstep(.970,1.,sin(r*6.283+dot(V.xz,vec2(31.,17.))*(1.+r2)+T*(.35+.5*r2))); c+=vec3(1.,.90,.78)*on*(1.-smoothstep(.10,.34,length(f-.3*(vec2(r2,r)-.5))))*(.07+.85*day*lit)*(1.-smoothstep(26.,80.,d))*.8; px*=2.; }
    c=mix(c,mix(vec3(.80,.60,.80),vec3(1.,.93,.86),day),wi*.55);
    return far_(c,w); }
`;function m_(i){let e=new Dn,t=new N,n=new Ct(gr.pink),s=H=>{let Ae=new Ct(H);return new N(Ae.r,Ae.g,Ae.b)},r=(()=>{let H=7;return(Ae=0,me=1)=>(H=H*16807%2147483647,Ae+(me-Ae)*(H/2147483647))})();for(let H=0;H<288;H++)qp();let a=(...H)=>({value:H.length?H[0]:0}),o=a(),l=a(-99),c={nz:a(p_()),T:a(),eve:a(),gust:a(1),pt:a(new Rt),seg:a(ds.map(()=>new Rt)),col:a(ds.map(s)),rep:a(ds.map(()=>9)),now:o,wipe:l},h="uniform float wipe;float kept(vec2 q){return smoothstep(-1.6,1.6,q.x-wipe+(tn(q*.5).r-.5)*7.);}",f=new Yt(1,1,170,230),u=f.attributes.position,d=[];for(let H=0;H<u.count;H++){let Ae=u.getX(H)*2,me=u.getY(H)+.5,K=Math.sign(Ae)*Math.pow(Math.abs(Ae),1.5)*95-2,Te=7-Math.pow(me,1.35)*133;u.setXYZ(H,K,Kn(K,Te),Te),pa(K,Te,.15,t),d.push(t.x,t.y,t.z)}f.setAttribute("normal",new Bt(d,3));let g=new Ut(f,new bt({side:nn,uniforms:c,vertexShader:"varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wn(`${Yn}${Qp}varying vec3 w,n;void main(){gl_FragColor=vec4(snow(w,normalize(n),1.,1.),1.);}`)}));g.frustumCulled=!1,e.add(g),i.peaks.wrapS=i.peaks.wrapT=Xs;let A=new Ut(new Yt(1200,420),new bt({depthWrite:!1,uniforms:{...c,map:{value:i.peaks}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x/204.+.42,position.y/115.+.16);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wn(`${Yn}varying vec2 u;uniform sampler2D map;uniform float gust;
    float plume(vec2 p,vec2 o,float s){ vec2 d=(p-o)/s; if(d.x<0.||d.x>1.) return 0.; float y=d.y-.10*sqrt(d.x)-.05*(tn(vec2(d.x*4.-T*.7,o.x*50.)).r-.5), h=.02+.20*d.x; return exp(-y*y/(h*h))*(1.-d.x)*smoothstep(0.,.05,d.x)*smoothstep(.25,.75,tn(vec2(d.x*7.-T*1.1,d.y*16.+o.x*90.)).r*.7+tn(vec2(d.x*19.-T*2.3,d.y*30.)).a*.4); }
    void main(){ vec3 c=texture2D(map,vec2(u.x,min(u.y,.97))).rgb*1.12; float rock=1.-smoothstep(.50,.575,u.y), low=smoothstep(.06,-.06,u.y-.34-.16*eve-.03*sin(u.x*23.)-.02*sin(u.x*61.)); c=mix(c,c*vec3(.72,.62,.92)+vec3(.02,.0,.05),rock*low*.8);
      c+=vec3(1.,.72,.60)*.42*min(1.,plume(u,vec2(.237,.574),.13)+plume(u,vec2(.655,.545),.12)+plume(u,vec2(.832,.578),.14)+plume(u,vec2(.555,.562),.09))*(.6+.4*gust);
      float ci=smoothstep(.45,.85,tn(vec2(u.x*7.-T*.020,u.y*26.+u.x*5.)).r*.6+tn(vec2(u.x*19.-T*.05,u.y*60.+u.x*16.)).a*.4)*smoothstep(.56,.72,u.y); c=mix(c,vec3(1.,.70,.62),ci*.30); gl_FragColor=vec4(c,1.); }`)}));A.position.set(0,42,-300),A.renderOrder=-1,e.add(A);let{rides:p,shared:m,link:M}=ip(Pn),b=Pn*Mn+1,y=(H,Ae)=>{let me=Math.ceil(Ae*Mn*3),K=Array.from({length:2*me+1},(Fe,rt)=>Math.exp(-.5*((rt-me)/(Ae*Mn))**2)),Te=K.reduce((Fe,rt)=>Fe+rt),nt=Array.from({length:b},(Fe,rt)=>H(rt/Mn));return nt.map((Fe,rt)=>[0,1].map(X=>K.reduce((le,xe,Le)=>le+xe*nt[Math.min(b-1,Math.max(0,rt+Le-me))][X],0)/Te))},T=new N(0,2.35,4.4),S=H=>Math.max(1,Math.hypot(H.x-T.x,H.z-T.z)/42),v=H=>2.35*Math.pow(S(H),.75),_=bn.smoothstep,I=p.map((H,Ae)=>{let me=Xp[Ae],K=y(Le=>{let je=H.findLast(x=>x.t0<=Le)||H[0],St=bn.clamp((Le-je.t0)/(je.t1-je.t0),0,1);return[je.a[0]+(je.b[0]-je.a[0])*St,je.a[1]+(je.b[1]-je.a[1])*St]},.5),Te=[],nt=Ae*.37,Fe=0,rt=1;K.forEach((Le,je)=>{let St=K[Math.max(0,je-1)],x=K[Math.min(b-1,je+1)],B=(x[0]-St[0])*Mn/2,k=(x[1]-St[1])*Mn/2,L=Math.hypot(B,k);nt+=L/Mn/me.turn;let G=Math.min(1.35,L*.26)*me.wide*Math.sin(2*Math.PI*nt),Pe=L>.05?1/L:0;Te.push({x:Le[0]-k*Pe*G,z:Le[1]+B*Pe*G,t:je/Mn})});let X=Le=>Te[Math.min(b-1,Math.max(0,Le))],le=6,xe=Te.map((Le,je)=>[0,1].map(St=>{let x=St?"z":"x";return(X(je+le)[x]-2*Le[x]+X(je-le)[x])*(Mn/le)**2}));if(Te.forEach((Le,je)=>{let St=X(je-1),x=X(je+1),B=x.x-St.x,k=x.z-St.z,L=Math.hypot(B,k)*Mn/2,G=Math.min(1,L/1.2)*.2;if(L>.05){Fe+=(B/(L/Mn*2)-Fe)*G,rt+=(k/(L/Mn*2)-rt)*G;let Ne=Math.hypot(Fe,rt)||1;Fe/=Ne,rt/=Ne}let Pe=0,Ye=0;for(let Ne=-4;Ne<=4;Ne++){let Ze=xe[Math.min(b-1,Math.max(0,je+Ne))];Pe+=Ze[0]/9,Ye+=Ze[1]/9}let Re=Math.min(1,(me.shy?6:4+5.2*_(je/Mn,.3,2.4))/(Math.hypot(Pe,Ye)||1));Object.assign(Le,{v:L,hx:Fe,hz:rt,ax:Pe*Re,az:Ye*Re,y:Kn(Le.x,Le.z),air:0,low:0,spin:0}),Le.lean=Math.atan2(Le.az*Le.hx-Le.ax*Le.hz,ku)}),me.hop)for(let Le=Math.round((2.2+Ae*.6)*Mn),je=me.spin?1:3;Le<b-3*Mn&&je;Le++){let St=Te[Le],x=Math.round(me.hop*Mn);if(Math.abs(St.lean)>.12||St.v<2.6||Te[Le+x].v<2)continue;let B=(me.spin?1.15:.95)*ku*me.hop**2/8*1.6;for(let k=-22;k<x+34;k++){let L=X(Le+k),G=k/x;if(k>=0&&k<=x)L.air=4*B*G*(1-G),L.low=Math.max(L.low,.85*Math.sin(Math.PI*G)),me.spin&&(L.spin=2*Math.PI*G*G*(3-2*G));else if(k<0)L.low=Math.max(L.low,1.05*_(k,-22,-7)*(1-_(k,-6,1)));else{let Pe=(k-x)/34;L.low=Math.max(L.low,1.25*Math.min(1,Pe*9)*(1-_(Pe,.12,1)))}}Te[Le+x].land=1,je--,Le+=Math.round(Mn*(3.4+Ae*.5))}return Te}),D=["x","z","t","v","hx","hz","ax","az","y","air","low","spin","lean"],O=(H,Ae,me,K=D)=>{let Te=bn.clamp(Ae*Mn,0,b-1),nt=Math.min(b-2,Math.floor(Te)),Fe=Te-nt,rt=H[nt],X=H[nt+1];for(let le of K)me[le]=rt[le]+(X[le]-rt[le])*Fe;return me},U=(H,Ae,me)=>{let K=new Ut(H,Ae);return K.frustumCulled=!1,K.renderOrder=me,e.add(K),K};function R(H,Ae,me,K,Te){let nt=[],Fe=[],rt=[],X=[],le=[],xe=H.filter((k,L,G)=>L%2===0),Le=null,je=0,St=xe.filter(k=>Le&&Math.hypot(k.x-Le.x,k.z-Le.z)<.1?!1:(Le=k,!0));St.forEach((k,L)=>{let G=St[Math.max(0,L-1)],Pe=St[Math.min(St.length-1,L+1)],Ye=Pe.x-G.x,Re=Pe.z-G.z,Ne=Math.hypot(Ye,Re)||1,Ze=Ae*(Te?S(k):v(k));je+=Math.hypot(k.x-G.x,k.z-G.z),pa(k.x,k.z,.2,t);for(let gt of[-1,1]){let V=k.x-Re/Ne*gt*Ze,q=k.z+Ye/Ne*gt*Ze;nt.push(V,Kn(V,q)+.1,q),Fe.push(k.t,gt,k.lean||0,Math.min(1,(k.air||0)*7)),rt.push(-Re/Ne,Ye/Ne,je),X.push(t.x,t.y,t.z)}L&&le.push(2*L-2,2*L-1,2*L,2*L,2*L-1,2*L+1)});let x=(k,L)=>new Bt(k,L),B=new Kt().setAttribute("position",x(nt,3)).setAttribute("normal",x(X,3)).setAttribute("a",x(Fe,4)).setAttribute("b",x(rt,3));B.setIndex(le),U(B,new bt({transparent:!0,depthWrite:!1,side:nn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{...c,c:{value:new Ct(me)}},vertexShader:"attribute vec4 a;attribute vec3 b;varying vec4 u;varying vec3 w,n,r;void main(){u=a;r=b;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wn(`${Yn}${Qp}${h}varying vec4 u;varying vec3 w,n,r;uniform float now;uniform vec3 c;
      const float GW=${Te?".46":".36"};
      float cut(float s,float l,float k){ float x=abs(s-l*.10), g=GW*(1.-.22*abs(l)), side=s>l*.10?1.:-1., e=(x-g*1.62)/.17; return ${Te?"-pow(max(0.,1.-x*x/(g*g*1.5)),.8)":"-(1.-smoothstep(g*.62,g*1.18,x))"}+exp(-e*e)*(.10+.80*max(0.,-side*l))*k; }
      void main(){ float age=now-u.x; if(age<0.) discard; float s=u.y, l=clamp(u.z*1.4,-1.,1.), fine=1.-smoothstep(.16,.62,fwidth(s)), x=abs(s-l*.10), g=GW*(1.-.22*abs(l));
        float k=.25+1.5*tn(vec2(r.z*3.4,s*5.+9.)).r, dh=(cut(s+.07,l,k)-cut(s-.07,l,k))/.14, fl=1.-smoothstep(g*.70,g*1.20,x), e=(x-g*1.62)/.26, body=max(fl,exp(-e*e)*(.10+.85*max(0.,-sign(s-l*.10)*l))*k*(1.-smoothstep(.78,1.,abs(s))));
        vec3 N=normalize(n-vec3(r.x,0.,r.y)*dh*.62*fine), S=snow(w,N,1.-.35*fl*fine,0.); float day=sunlit(w.xz), old=smoothstep(0.,9.,age);
        float side=dot(vec2(r.x,r.y),SUN.xz)>0.?1.:-1., wall=smoothstep(.02,.22,side*(s-l*.10)/g), lee=smoothstep(.45,.95,-side*(s-l*.10)/g); // the wall next to the sun throws its shadow on the floor
        vec3 T_=c*mix(vec3(.50,.36,.66),vec3(1.16,1.05,.96),day*(1.-wall*fine))*(.80+.42*tn(vec2(r.z*7.,s*9.)).r); T_=mix(T_,vec3(1.,.86,.76),lee*fine*(.20+.45*day)); S=mix(S,far_(T_,w),mix(1.-smoothstep(.40,.95,abs(s)),fl,fine)*mix(${K[0].toFixed(2)},${K[1].toFixed(2)},old));
        ${Te?"S+=vec3(1.,.20,.42)*fl*(.10+.9*exp(-age*1.6)*pt.w);":""}
        gl_FragColor=vec4(S,body*(1.-smoothstep(.02,.6,u.w))*kept(w.xz)*(1.-.25*old)); }`)}),1)}I.forEach((H,Ae)=>R(H,.31,ds[Ae],[.95,.8]));let P=y(H=>(m.findLast(Ae=>Ae.t<=H)||m[0]).p,.28).map((H,Ae)=>({x:H[0],z:H[1],t:Ae/Mn,y:Kn(...H)}));R(P.filter((H,Ae,me)=>!Ae||Math.hypot(H.x-me[Ae-1].x,H.z-me[Ae-1].z)>.004),.86,gr.pink,[.95,.88],!0);let W=[new fn];for(let H=1;H<b;H++){let Ae=P[H-1],me=P[H],K=me.x-Ae.x,Te=me.z-Ae.z,nt=Math.hypot(K,Te);W.push(nt<1e-6?W[H-1]:new fn().setFromAxisAngle(t.set(Te/nt,0,-K/nt),nt/(.7*S(me))).multiply(W[H-1]))}let j=H=>Math.min(1.25,m.reduce((Ae,me)=>{let K=H-me.t;return me.i>=0&&K>0&&K<2.5?Ae+Math.min(1,K/.07)*Math.exp(-K*5.2):Ae},0)),Z={...c,show:a(1),power:a(0)},oe=U(new ki(1,40,28),new bt({transparent:!0,uniforms:Z,vertexShader:"varying vec3 o,w,n;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:wn(`${Yn}varying vec3 o,w,n;uniform vec3 col[6];uniform float show,power,rep[6];void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w); float f=max(0.,dot(N,V)), day=sunlit(w.xz);
      float a=(atan(o.z,o.x)/6.2832+.5)*6.+o.y*1.7+(tn(o.xy*3.+o.z*2.).r-.5)*1.3, id=mod(floor(a),6.), e=abs(fract(a)-.5), band=(1.-smoothstep(.07,.17,e))*(1.-smoothstep(.80,.98,abs(o.y))); vec3 q=vec3(0.); float hot=0.; for(int i=0;i<6;i++) if(abs(float(i)-id)<.5){ q=col[i]; hot=rep[i]<.2?0.:exp(-(rep[i]-.2)*2.6); }
      vec3 c=mix(vec3(.93,.05,.30),q*1.05+.03,band*(.55+.45*hot)); c*=.62+.55*(dot(N,SUN)*.5+.5)*(.5+.5*day); c+=q*hot*band*.7;
      c=mix(c,vec3(1.,.93,.84),min(1.,smoothstep(.80,1.,f)*(.34+.42*power)+.10*power*f)); c+=vec3(1.,.62,.70)*pow(1.-f,2.6)*.85; c+=vec3(1.)*pow(max(0.,dot(reflect(-SUN,N),V)),60.)*(.4+.6*day); float sheen=smoothstep(.90,.99,dot(N,normalize(V+vec3(-.75,.95,.1)))); c=mix(min(c,vec3(1.)),vec3(1.,.97,.95),sheen*.32); gl_FragColor=vec4(c,show); }`)}),2),$=new Yt(1,1,1,1);$.translate(0,.5,0);let re=U($,new bt({transparent:!0,depthWrite:!1,uniforms:{...c,c:{value:n},a:{value:1},ph:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wn(`${Yn}varying vec2 u;uniform vec3 c;uniform float a,ph;void main(){float x=abs(u.x*2.-1.),e=(u.y-ph)/.16;gl_FragColor=vec4(mix(c,vec3(1.,.75,.78),.55*exp(-x*x*30.)),a*pow(1.-u.y,1.5)*(exp(-x*x*5.)*(1.-x))*(.62+.5*tn(vec2(u.x*3.,u.y*7.-T*.9)).r+.8*exp(-e*e)));}`)}),2),de=ds.map((H,Ae)=>{let me=Xp[Ae],K=!!me.look.left,Te=cp(me.look),nt=up(H,K,c,Yn,wn),Fe=U(Te,nt.skin,3),rt=U(Te,nt.shade,1.5);return rt.matrixAutoUpdate=!1,rt.matrix=Fe.matrix,rt.matrixWorldAutoUpdate=!1,rt.matrixWorld=Fe.matrixWorld,{m:Fe,sh:rt,u:nt.uniforms,who:me,side:K?-1:1,X:new N(1,0,0),Y:new N(0,1,0),Z:new N,up:new N,neck:new N,tip:new N,tv:new N,q:{},L:[]}}),ve=10,He=new Float32Array(6*ve*2*3),ee=new Float32Array(6*ve*2*3),We=[],Oe=[];ds.forEach((H,Ae)=>{let me=new Ct(H),K=new Ct(16774114);for(let Te=0;Te<ve;Te++){let nt=Te%4<2?me:K;if(We.push(nt.r,nt.g,nt.b,nt.r,nt.g,nt.b),Te){let Fe=(Ae*ve+Te)*2;Oe.push(Fe-2,Fe-1,Fe,Fe,Fe-1,Fe+1)}}});let Je=new Kt().setAttribute("position",new en(He,3)).setAttribute("normal",new en(ee,3)).setAttribute("color",new Bt(We,3));Je.setIndex(Oe);let ue=U(Je,fp(c,Yn,wn),3),it=new N(0,1,0),pt=new N,mt=new Vt,ft=new N,ie=new N,Y=()=>(3.6+1.3*Math.sin(c.T.value*.9)*Math.sin(c.T.value*.37+1))*c.gust.value;function ne(H,Ae,me){let K=O(Ae,me,H.q),Te=H.H=v(K);pa(K.x,K.z,.3*Te/2.35,H.Y);let nt=K.air>.01?Math.min(1,K.air*2):0;H.Y.lerp(it,nt*.55).normalize(),H.X.set(K.hx,0,K.hz),K.spin&&H.X.applyAxisAngle(it,-K.spin*H.side),H.X.addScaledVector(H.Y,-H.X.dot(H.Y)).normalize(),H.Z.crossVectors(H.X,H.Y),pt.set(K.ax*(1-nt),ku,K.az*(1-nt)).normalize(),H.up.set(pt.dot(H.X),pt.dot(H.Y),pt.dot(H.Z)),H.edge=Math.atan2(H.up.z,H.up.y)*1.12*(1-nt);let Fe=Math.min(1,Math.abs(K.lean)/.8),rt=1-_(K.v,.3,1.6);H.low=bn.clamp((H.who.low*(1-rt)+.12*rt)*(.55+.75*Fe)+K.low,0,1.25),H.pos=H.m.position.set(K.x,K.y+.04+K.air,K.z);let X=.115*bn.clamp(H.edge*8,-1,1),le=.545+.07-.15*H.low,xe=H.low*.4;return pt.set(Math.sin(.5)*xe*.28,le-.02,Math.cos(.5)*H.side*(xe*.28-H.low*.07)-X),ft.set(H.up.z,0,-H.up.x),ie.crossVectors(ft,pt),pt.addScaledVector(ie,1),ie.cross(ft).multiplyScalar(-1/(1+H.up.y)),pt.add(ie),pt.z+=X,H.neck.copy(H.pos).addScaledVector(H.X,pt.x*Te).addScaledVector(H.Y,pt.y*Te).addScaledVector(H.Z,pt.z*Te),H}let ae=-99,De=new N;function _e(H){let Ae=H-ae;(Ae<0||Ae>.35)&&(ae=H-1.1,Ae=1.1,de.forEach((nt,Fe)=>{ne(nt,I[Fe],ae),nt.L=Array.from({length:ve},(rt,X)=>({p:nt.neck.clone().add(t.set(.03*X,-.05*X,0)),v:new N})),nt.was=nt.neck.clone(),nt.tip.set(0,0,0),nt.tv.set(0,0,0),nt.vel=new N}));let me=Math.max(1,Math.ceil(Ae*60-.2)),K=Ae/me;if(Ae<=0)return;let Te=Y();for(let nt=1;nt<=me;nt++)de.forEach((Fe,rt)=>{let X=ae+K*nt;ne(Fe,I[rt],X);let le=Fe.H,xe=.098*le;De.subVectors(Fe.neck,Fe.was).divideScalar(K),De.length()>25&&De.set(0,0,0),Fe.was.copy(Fe.neck),pt.set(Te,0,0).sub(De).multiplyScalar(.17),pt.addScaledVector(t.subVectors(De,Fe.vel),-.35/Math.max(K*60,.5)),Fe.vel.copy(De),pt.y=pt.y*.6,pt.clampLength(0,1.7),Fe.tv.addScaledVector(t.subVectors(pt,Fe.tip),110*K).multiplyScalar(Math.exp(-7.5*K)),Fe.tip.addScaledVector(Fe.tv,K),Fe.L.forEach((Le,je)=>{if(!je){Le.p.copy(Fe.neck);return}let St=Math.sin(X*13+je*1.15+rt*2)*(.8+.25*Te);Le.o??=new N,Le.o.copy(Le.p),Le.v.y-=7.5*K,t.set(Te,0,0).sub(Le.v),Le.v.addScaledVector(t,Math.min(1,5.5*K)),Le.v.y+=St*K*9,Le.v.z+=Math.cos(X*10.4+je*.9+rt)*K*7*(.6+.1*Te),Le.p.addScaledVector(Le.v,K)});for(let Le=0;Le<4;Le++)for(let je=1;je<ve;je++){let St=Fe.L[je-1].p,x=Fe.L[je].p;t.subVectors(x,St);let B=t.length()||1;if(je===1)x.copy(St).addScaledVector(t,xe/B);else{let k=(B-xe)/B*.5;je>1&&St.addScaledVector(t,je===1?0:k),x.addScaledVector(t,-k)}Fe.L[0].p.copy(Fe.neck)}for(let Le=1;Le<ve;Le++){let je=Fe.L[Le];je.p.y=Math.max(je.p.y,Fe.q.y-.5),je.v.subVectors(je.p,je.o).divideScalar(K).clampLength(0,18)}});ae=H}let ot={o:[],v:[],b:[]},Ke=(H,Ae,me,K,Te,nt)=>{ot.o.push(...H),ot.v.push(...Ae),ot.b.push(me,K,Te,nt)},_t=(H,Ae,me,K,Te,nt,Fe,rt)=>{let X=.06;for(;X<1.6&&!(Ae+Te*X-3.5*X*X<Kn(H+K*X,me+nt*X)+.02);X+=.05);Ke([H,Ae,me],[K,Te,nt],Fe,X,rt,r(0,.45))};I.forEach((H,Ae)=>{let me=0,K=0;H.forEach((Te,nt)=>{let Fe=v(Te)/2.35,rt=Math.abs(Te.lean),X=Math.max(0,-(Te.ax*Te.hx+Te.az*Te.hz))*.05,le=Te.air>.02?0:(Math.min(1,rt*1.5)**1.4+X)*Math.min(1,Te.v/3.2),xe=Math.sign(Te.lean)||1,Le=-Te.hz,je=Te.hx,St=(x,B)=>{let k=r(),L=r(-.5,.5),G=Te.x+Le*xe*.2*Fe+Te.hx*L*Fe,Pe=Te.z+je*xe*.2*Fe+Te.hz*L*Fe,Ye=B?r(-2.2,2.2):-xe*(.7+2.6*k)*(.5+rt),Re=Te.v*(B?.7:r(.25,.75)),Ne=Le*Ye+Te.hx*Re+r(-.4,.4),Ze=je*Ye+Te.hz*Re+r(-.4,.4),gt=(B?r(1,2.6):r(.9,1.2+2.6*rt))*Math.sqrt(Fe),V=Kn(G,Pe)+.06;x?Ke([G,V+.1,Pe],[Ne*.9,gt*.62,Ze*.9],Te.t+r(0,.016),r(.7,1.5),r(.7,1.5)*Fe,1+r(0,.9)):_t(G,V,Pe,Ne,gt,Ze,Te.t+r(0,.016),r(.05,.16)*Fe)};for(me+=le*2.6;me>1;me--)St(!1);for(K+=le*.95;K>1;K--)St(!0);if(Te.land)for(let x=0;x<34;x++)St(x%3===0,!0)})});let Xe=H=>-46+92*bn.clamp((H-Pn-ps)/(Gu-.5),0,1.2),ht=H=>Pn+ps+(H+46)/92*(Gu-.5);for(let H=0;H<430;H++){let Ae=-5-92*Math.pow(r(),1.25),me=r(-1,1)*(4.5+.42*-Ae)-1,K=(1.3+.05*-Ae)*r(.7,1.5);Ke([me-5,Kn(me,Ae)+r(.1,.9)*K,Ae],[r(9,17),r(.2,1.4),r(-.5,1.4)],ht(me)-r(.25,.6),r(1,1.7),K,2+r(0,.9))}I.forEach((H,Ae)=>{let me=H[b-1];for(let K=0;K<16;K++)Ke([me.x-4.5+r(-1,1),me.y+r(.1,1.9),me.z+r(.2,1.6)],[r(9,14),r(0,1),r(-.4,.4)],ht(me.x)-r(.3,.55),r(.9,1.4),r(2.2,3.6),2+r(0,.9))});for(let H=0;H<34;H++)Ke([3+r(-3.4,3.4),Kn(3,-100)+r(.2,2),-100+r(-1,2.5)],[r(-3,5),r(.3,2),r(0,6)],r(-.35,.25),r(1.1,1.9),r(2.4,4.6),2+r(0,.9));let F=(H,Ae)=>new Bt(H,Ae),Ft=new Kt().setAttribute("position",F(ot.o,3)).setAttribute("v",F(ot.v,3)).setAttribute("b",F(ot.b,4)),st=a(900),yt={transparent:!0,depthWrite:!1},ze=H=>(H.onBeforeRender=Ae=>{let me=Ae.getRenderTarget();st.value=me?me.height:Ae.domElement.height,H.material.uniformsNeedUpdate=!0},H),zt=(H,Ae,me)=>{let K=ze(new ii(H,Ae));return K.frustumCulled=!1,K.renderOrder=me,e.add(K),K};zt(Ft,new bt({...yt,uniforms:{...c,high:st},vertexShader:`${Yn}attribute vec3 v;attribute vec4 b;uniform float now,high,gust;varying vec4 o;varying float day;
    void main(){ float age=now-b.x, f=0.; vec3 p=position; gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); o=vec4(0.); day=0.; float end=b.w<1.?b.y+1.5:b.y; if(age<0.||age>end) return; float sz=b.z;
      if(b.w<1.){ float t=min(age,b.y); p+=v*t; p.y-=3.5*t*t; f=smoothstep(0.,.03,age)*(1.-smoothstep(b.y+.2,end,age)); if(age>b.y) sz*=1.-.3*smoothstep(b.y,end,age); }
      else { float u=age/b.y; p+=v*(1.-exp(-2.6*age))/2.6; p.x+=1.6*gust*age*age*.5; p.y+=.18*age; sz*=.45+1.1*sqrt(u); f=smoothstep(0.,b.w<2.?.10:.30,u)*pow(1.-u,1.4)*(b.w<2.?.62:.80); }
      day=sunlit(p.xz); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float s=projectionMatrix[1][1]*sz*high*.5/-q.z; o=vec4(f*min(1.,s/1.6),b.w,clamp((p.y-position.y)*.4+.55,0.,1.),1.); gl_PointSize=clamp(s,1.6,420.); }`,fragmentShader:wn(`${Yn}varying vec4 o;varying float day;void main(){ vec2 c=gl_PointCoord-.5; float d=length(c)*2.; if(d>1.) discard; vec3 lit=mix(vec3(.74,.52,.78),vec3(1.,.93,.85),clamp(day*(.55+.6*(c.x-c.y))+.12,0.,1.)); float a=o.x;
      if(o.y<1.) a*=smoothstep(1.,.55,d)*.95; else a*=(1.-d*d)*(1.-d*d)*smoothstep(.18,.72,tn(c*2.6+o.y*41.).r*.65+tn(c*6.+o.y*17.).a*.35+.18*(1.-d)); gl_FragColor=vec4(lit,a); }`)}),4);let ut=[],at=[];for(let H=0;H<230;H++)ut.push(r(-7,7),r(-.8,6.5),1.2-26*r()**1.4),at.push(r(),r(.5,1.4),r(.01,.022));zt(new Kt().setAttribute("position",F(ut,3)).setAttribute("b",F(at,3)),new bt({...yt,uniforms:{...c,high:st},vertexShader:"attribute vec3 b;uniform float T,high,gust;varying float a;void main(){ vec3 p=position; float w=7.+.35*max(0.,-p.z); p.x=mod(p.x+T*b.y*.55+w,2.*w)-w; p.y=mod(p.y-T*.13*b.y+.3*sin(T*.5*b.y+b.x*40.)+1.,7.5)-1.; p.z+=.4*sin(T*.3+b.x*20.); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.4,projectionMatrix[1][1]*b.z*high*.5/-q.z); a=(.16+.84*pow(max(0.,sin(T*(.8+1.6*b.y)+b.x*50.)),10.))*smoothstep(.6,2.,-q.z); }",fragmentShader:wn("varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.88,a*(1.-d*d)*.9);}")}),4);let C=[],w=[],J=[],we=[],pe=[],ke=a(ds.map(()=>0));p.forEach((H,Ae)=>{let me=H[H.length-1].b,K=me[0]+1.1,Te=me[1]-.8,nt=Kn(K,Te)-.05,Fe=2.05,rt=new Ct(ds[Ae]),X=new Ct(gr.ink),le=pa(K,Te,.3,new N),xe=(x,B,k,L,G)=>(C.push(x,B,k),w.push(L.r,L.g,L.b),J.push(K,nt,Te,Ae),we.push(G,le.x,le.y,le.z),C.length/3-1);for(let x=0;x<6;x++){let[B,k]=[x,x+1].map(G=>G/6*Math.PI*2),L=[[B,0],[k,0],[B,Fe],[k,Fe]].map(([G,Pe])=>xe(Math.cos(G)*.045,Pe,Math.sin(G)*.045,X,0));pe.push(L[0],L[2],L[1],L[1],L[2],L[3])}let Le=12,je=3,St=C.length/3;for(let x=0;x<=Le;x++)for(let B=0;B<=je;B++){let k=x/Le;if(xe(k*1.08,Fe-.02-.7*(B/je*(1-k)+k*.5),0,rt,k+.001),x&&B){let L=St+x*(je+1)+B;pe.push(L,L-1,L-je-1,L-1,L-je-2,L-je-1)}}});let Ce=new Kt().setAttribute("position",F(C,3)).setAttribute("color",F(w,3)).setAttribute("o",F(J,4)).setAttribute("e",F(we,4));Ce.setIndex(pe);let se=`${Yn}attribute vec3 color;attribute vec4 o,e;uniform float gust,kick[6];vec3 fly(out float f){ vec3 p=position; float k=0.; for(int i=0;i<6;i++) if(abs(float(i)-o.w)<.5) k=kick[i]; float g=gust*(.82+.18*sin(T*.9+o.w))+k*.7, a=e.x, t=T*(5.+3.*g)+o.w*1.7; f=cos(a*7.-t); p.z+=a*(.10+.13*g)*sin(a*7.-t); p.y-=a*a*.34*max(0.,1.25-g)-a*.05*sin(a*5.-t*1.1); p.x*=1.-.10*a*abs(f); float b=.012*p.y*p.y*(g+1.6*k*sin(T*19.)); p.x+=b; return p+o.xyz; }`;U(Ce,new bt({side:nn,uniforms:{...c,kick:ke},vertexShader:`${se}varying vec3 k;varying float s;void main(){ float f; vec3 p=fly(f); float day=sunlit(p.xz); k=color*mix(vec3(.66,.52,.80),vec3(1.12,1.04,.98),day); s=e.x*f; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:wn("varying vec3 k;varying float s;void main(){gl_FragColor=vec4(k*(1.+.30*s)+.05*max(0.,s),1.);}")}),0),U(Ce,new bt({...wc,uniforms:{...c,kick:ke},vertexShader:`${se}varying vec3 w;void main(){ float f; vec3 p=fly(f), n=e.yzw; w=p-SUN*(dot(p-o.xyz,n)/dot(SUN,n)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:wn(`${Yn}varying vec3 w;void main(){gl_FragColor=vec4(dark(w),1.);}`)}),1.5);let he=h_(i["me-researcher"],i["me-researcher-z"],{height:1.5,neck:-.05}),Be=Kn(.5,0);he.position.set(.86,Be-.02,0),e.add(Yi(1.05,.49,.38,.93,-.1,Be+.02),Yi(.33,.2,.4,.67,-.05,Be+.03),Yi(.33,.2,.4,.96,-.05,Be+.03),Yi(.24,.16,.5,1.19,-.02,Be+.03),he);let z=he.material.uniforms={...he.material.uniforms,...c,see:a(new Rt)};he.renderOrder=5;let ge=`uniform float gust;vec2 blown(vec2 u){ float a=sin(T*2.1+u.y*30.)*.5+sin(T*5.3+u.x*24.+u.y*17.)*.32+sin(T*8.7-u.x*41.)*.18, g=min(gust,1.75), hair=smoothstep(.948,.992,u.y)*smoothstep(.26,.36,u.x);
    float L=smoothstep(.565,.485,u.y)*smoothstep(.462,.474,u.y)*smoothstep(.02,.07,u.x)*smoothstep(.27,.17,u.x), R=smoothstep(.76,.52,u.y)*smoothstep(.455,.505,u.y)*smoothstep(.53,.62,u.x)*(1.-smoothstep(.655,.69,u.x)), hood=smoothstep(.835,.862,u.y)*smoothstep(.905,.885,u.y)*smoothstep(.17,.21,u.x)*smoothstep(.33,.27,u.x);
    vec2 d=vec2(hair*(.010+.010*a+.0035*sin(u.x*170.+T*11.)),hair*(.0012*a-.0012)); d+=L*vec2(.010*a+.004,.0030*sin(T*6.1+u.x*30.))+R*vec2(.009*a+.006,.0025*sin(T*7.3+1.))+hood*vec2(.006*a,.003*sin(T*4.7)); return u-d*g; }`;he.material.vertexShader=Uc+"varying vec2 u;varying vec3 w;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;w=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",he.material.fragmentShader=wn(`${Yn}${ge}varying vec2 u;varying vec3 w;uniform sampler2D map;uniform float gain;uniform vec4 pt,see;
    void main(){ vec2 q=blown(u); vec4 c=texture2D(map,q); if(c.a<.01) discard; float shade=1.-(1.-.62*cloud(vec2(.86,0.)))*(1.-.45*eve), coat=smoothstep(.10,.34,c.r-c.g)*smoothstep(.01,.06,c.b-c.g);
      float f=tn(vec2(q.x*9.-T*1.5*gust,q.y*15.+q.x*6.)).r*.65+tn(vec2(q.x*20.-T*3.1,q.y*30.)).a*.35; c.rgb*=1.+coat*(f-.5)*.55; // folds that run through the jacket
      c.rgb*=mix(vec3(1.05,1.02,.98),vec3(.86,.82,.94),shade); float rim=c.a-texture2D(map,q+vec2(.016,.004)).a, cold=c.a-texture2D(map,q+vec2(-.007,.001)).a; c.rgb+=vec3(1.,.62,.36)*max(0.,rim)*.55*(1.-shade)+vec3(1.,.10,.34)*max(0.,cold)*see.w*.35;
      vec2 a=(q-vec2(.449,.9315))*vec2(.4504,1.), b=(q-vec2(.532,.9285))*vec2(.4504,1.); float l=1.-smoothstep(.02,.10,max(c.r,max(c.g,c.b))), in_=l*max(1.-smoothstep(.0145,.0165,length(a*vec2(.95,1.15))),1.-smoothstep(.0135,.0155,length(b*vec2(1.05,1.15)))); // the glasses: sky, snow, and the pink point on its way down
      vec2 e=abs(a.x)<abs(b.x)?a:b; vec3 sky=mix(vec3(.55,.18,.34),vec3(1.,.50,.24),smoothstep(.002,.013,e.y)); c.rgb+=in_*(sky*(.07*smoothstep(-.003,.004,e.y)+.015)+vec3(1.,.12,.40)*see.z*1.6*exp(-dot(e-see.xy,e-see.xy)*180000.)+vec3(1.,.7,.6)*.16*exp(-pow((e.x*.8+e.y-.004+.010*sin(T*.21))*420.,2.)));
      gl_FragColor=vec4(c.rgb*gain,c.a); }`),pa(.86,-.6,.6,t),U(he.geometry,new bt({...wc,uniforms:{...z,flat_:a(t.clone()),foot:a(he.position.clone())},vertexShader:`${Yn}${Uc}uniform vec3 flat_,foot;varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=(modelMatrix*vec4(live(position),1.)).xyz;w=p-SUN*(dot(p-foot,flat_)/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:wn(`${Yn}${ge}varying vec2 u;varying vec3 w;uniform sampler2D map;void main(){float a=texture2D(map,blown(u)).a;if(a<.5)discard;gl_FragColor=vec4(mix(vec3(1.),dark(w),.55*sunlit(vec2(.86,0.))+.25),1.);}`)}),1.4).position.copy(he.position);let ce=[];for(let H=0;H<26;H++)ce.push(H/26,r(),r(-1,1));zt(new Kt().setAttribute("position",F(ce,3)),new bt({...yt,uniforms:{...c,high:st,at:a(new N(.86-.012,Be+1.335,.17))},vertexShader:`uniform float T,high,gust;uniform vec3 at;varying vec2 o;void main(){ float c=T/4.2+.0, t0=.50+position.x*.26, age=(fract(c)-t0)*4.2; if(age<0.) age+=4.2; float life=1.5+.7*position.y, u=age/life; o=vec2(0.); gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); if(u>1.) return;
      float s=(1.-exp(-3.*age))/3.; vec3 p=at+vec3(.62,-.10,.34)*s*(1.1-.5*position.x)+vec3(.10*gust,.045,0.)*age*age*.8+vec3(.02,.03,.02)*position.z*(.3+age); vec4 q=viewMatrix*modelMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=projectionMatrix[1][1]*(.035+.21*sqrt(u))*high*.5/-q.z; o=vec2(smoothstep(0.,.08,u)*pow(1.-u,1.6)*(1.-.5*position.x),position.y); }`,fragmentShader:wn(`${Yn}varying vec2 o;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;gl_FragColor=vec4(mix(vec3(.92,.80,.90),vec3(1.,.95,.90),.5+c.x-c.y),o.x*(1.-d*d)*(1.-d*d)*.34*smoothstep(.15,.75,tn(c*2.4+o.y*31.+vec2(0.,T*.25)).r*.7+tn(c*5.5+o.y*13.).a*.3+.15));}`)}),6);let $e=document.createElement("canvas");$e.width=1150+Pn*130,$e.height=220;let Se=$e.getContext("2d"),Qe=new si($e);Qe.colorSpace=rn;let At=H=>"#"+H.toString(16).padStart(6,"0"),Lt=130,Ie=1150,lt=Ie+Pn*Lt,Tt=198,E=H=>Ie+H*Lt,te=H=>14+H*28;Se.lineWidth=2,Se.strokeStyle="rgba(255,255,255,.45)";for(let H=0;H<6;H++)Se.beginPath(),Se.moveTo(0,te(H)),Se.lineTo(lt,te(H)),Se.stroke();p.forEach((H,Ae)=>H.forEach(me=>{Se.strokeStyle="rgba(255,255,255,.8)",Se.beginPath(),Se.moveTo(E(me.t1),te(Ae)),Se.lineTo(E(me.t1),Tt),Se.stroke(),Se.fillStyle=At(ds[Ae]),Se.beginPath(),Se.roundRect(E(me.t0),te(Ae)-9,E(me.t1)-E(me.t0),18,5),Se.fill()})),Se.fillStyle="#FFF6EA";for(let H of m)H.i>=0&&(Se.beginPath(),Se.arc(E(H.t-M/2),Tt,8,0,7),Se.fill());Qe.anisotropy=4;let Q={...c,map:{value:Qe},off:a(),show:a(1)},Ge=new Ut(new Yt(4.9,.9*250/220),new bt({transparent:!0,depthWrite:!1,uniforms:Q,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wn(`varying vec2 u;uniform sampler2D map;uniform float off,show,rep[6];uniform vec3 col[6];uniform vec4 pt;void main(){ vec2 p=vec2(u.x*${Ie}.,(1.-u.y)*250.-15.); float r=${Ie}.-p.x, wave=0., glow=0., lane=clamp(floor(p.y/28.),0.,5.), y=p.y; vec4 bead=vec4(0.);
      for(int i=0;i<6;i++){ float t=rep[i]; if(t>4.) continue; float k=float(i), age=max(0.,t-.2); wave+=t>.2?sin((r-age*520.)*.045)*exp(-abs(r-age*520.)*.012)*exp(-age*1.7)*7.:0.; glow+=t>.2?exp(-pow((r-age*520.)/60.,2.))*exp(-age*1.5):0.;
        if(abs(k-lane)<.5){ float c=14.+28.*k, s=exp(-t*4.)*exp(-max(0.,r-t*${Lt}.)*.006); y=c+(p.y-c)/(1.+.42*s); }
        float f=min(1.,t/.2), by=mix(14.+28.*k,${Tt}.,f*f), d=length(vec2(r-t*${Lt}.,p.y-by)); if(t<.45) bead=max(bead,vec4(mix(col[i],vec3(1.),.45),(1.-smoothstep(7.,10.,d)+.5*exp(-d*d*.004))*(1.-smoothstep(.2,.45,t)))); }
      if(p.y>168.) y=p.y-wave; vec4 c=texture2D(map,vec2((off+p.x)/${lt.toFixed(1)},1.-y/220.)); if(y<0.||y>220.) c=vec4(0.);
      if(c.a>.01) c.rgb/=c.a; float l=(1.-smoothstep(3.2,5.,abs(p.y-wave-${Tt}.))), dot_=step(.72,min(c.r,min(c.g,c.b)))*c.a*step(180.,p.y); c=mix(c,vec4(vec3(.871,.036,.212)+vec3(.3,.35,.35)*glow,1.),l*(1.-dot_)); c.rgb+=vec3(.5,.25,.3)*glow*exp(-abs(p.y-${Tt}.)*.10); c.a=max(c.a,.45*glow*exp(-abs(p.y-${Tt}.)*.10));
      c.rgb+=.35*exp(-r*.035)*c.a; c=mix(c,vec4(bead.rgb,1.),min(1.,bead.a)); gl_FragColor=vec4(c.rgb,c.a*show*smoothstep(0.,110.,p.x)); }`)}));Ge.position.set(0,5.14,-5.6),Ge.renderOrder=1,e.add(Ge);let be=U(new Yt(.018,.87),new Zn({color:16774890,fog:!1,transparent:!0}),1);be.position.set(2.45,5.14,-5.59);let qe={},Dt=["x","z","y"],Et={},Pt=p.map((H,Ae)=>H.map(me=>O(I[Ae],me.t1+.06,{},["x","z"])));return{g:e,tick:(H,Ae,me)=>{let K=Math.max(0,me*Wp)%Fc,Te=_(K,Pn+ps-.7,Pn+ps+.5)*(1-_(K,Fc-.9,Fc)),nt=_(K,0,.45);o.value=K,c.T.value=H%3600,c.eve.value=1-Math.exp(-Math.max(0,Ae)/34),c.gust.value=(.95+.35*Math.sin(H*.53)*Math.sin(H*.31+2)+.2*Math.sin(H*1.7))*(1+1.9*Te);let Fe=l.value=K>Pn+ps?Xe(K):-99;z.pose.value.set(.016*Nc(H,4.2),.09*(Nc(H,8)-.5),-.05,.04*(Nc(H,9.7)-.5)+.012*Te),O(P,K,qe,Dt);let rt=S(qe),X=j(K),le=nt*(K>Pn+ps?_(qe.x-Fe,-3,1):1),xe=.1*(1+Math.sin(H*1.5))*_(K,Pn,Pn+1),Le=.62*rt*(1+.13*X);oe.position.set(qe.x,qe.y+Le*.8,qe.z);let je=Math.min(b-1,K*Mn),St=Math.min(b-2,Math.floor(je));oe.quaternion.copy(W[St]).slerp(W[St+1],je-St),oe.scale.setScalar(Le),Z.show.value=le,Z.power.value=X+xe,oe.visible=le>.01,c.pt.value.set(qe.x,qe.y+Le,qe.z,(.42+.62*X+xe)*le),re.position.set(qe.x,qe.y+Le,qe.z),re.rotation.y=Math.atan2(T.x-qe.x,T.z-qe.z),re.scale.set((1.5+.5*X)*rt,(11+2*X)*rt,1);let x=m.findLast(k=>k.i>=0&&k.t<=K);re.material.uniforms.a.value=(.34+.42*X+xe)*le,re.material.uniforms.ph.value=x?(K-x.t)*1.7:9,_e(K),de.forEach((k,L)=>{ne(k,I[L],K);let{q:G,H:Pe,who:Ye,u:Re}=k,Ne=O(I[L],K+.42,Et,["x","z","hx","hz","v"]),Ze=1-_(G.v,.25,1.4),gt=_(K,Pn-.4,Pn+.8),V=K-Pn+L*.7,q=le&&nt*(K>Pn+ps?_(G.x-Fe,-3,1):1);k.m.visible=k.sh.visible=q>.01,Re.show.value=q,ue.material.uniforms.show.value=Math.min(1,nt),k.m.quaternion.setFromRotationMatrix(mt.makeBasis(k.X,k.Y,k.Z)),k.m.scale.setScalar(Pe),k.m.updateMatrix(),k.m.updateMatrixWorld(!0);let ye=Math.asin(bn.clamp(-(G.hx*Ne.hz-G.hz*Ne.hx),-1,1))*1.15*(1-Ze);if(Ze>0){let vt=qe.x-G.x,wt=qe.z-G.z;ye+=Ze*bn.clamp(-Math.atan2(G.hx*wt-G.hz*vt,G.hx*vt+G.hz*wt)+.55*k.side,-1.2,1.2)}let Me=Ye.open+.55*Math.min(1,Math.abs(G.lean))+G.air*.55,Ue=Ye.shy?Math.sin(K*7.3)*.22*(1-Ze)+Math.sin(K*11.1)*.1*(1-Ze):0,et=Ye.drag?Math.min(1,Math.max(0,G.lean*k.side)*1.7):0,fe=[Me+Ue+Math.sin(K*3.1+L)*.06,Me-Ue-et*1.9+Math.cos(K*2.7+L)*.06,.25*G.lean,-.25*G.lean],Ee=k.low,xt=.1*(1-Ze)+.05*Math.sin(K*2.2+L),Mt=0;if(gt>0){let vt=Math.max(0,Math.sin(V*2.4)),wt=It=>It*gt;L===0&&(Mt=.1*Math.abs(Math.sin(V*5.2))*gt*(Math.sin(V*1.3)>0?1:0),Ee+=wt(.25*Math.abs(Math.cos(V*5.2))*(Math.sin(V*1.3)>0?1:0))),L===1&&(fe[0]+=wt(1.25+.35*Math.sin(V*8)*vt)),L===2&&(fe[0]+=wt(-.95),fe[1]+=wt(-.95)),L===3&&(fe[0]+=wt(1.1*vt),fe[1]+=wt(1.1*vt),Ee+=wt(.35*(1-vt)*Math.abs(Math.sin(V*2.4)))),L===4&&(Ee+=wt(.55+.12*Math.sin(V*4.4)),fe[0]+=wt(-1.5),fe[1]+=wt(-1.5),xt+=wt(.3)),L===5&&(xt+=wt(.16*Math.sin(V*1.1)),fe[0]+=wt(-.45),fe[2]+=wt(1))}Mt&&(k.m.position.y+=Mt*Pe*.4,k.m.updateMatrix(),k.m.updateMatrixWorld(!0)),Re.pose.value.set(k.edge,Ee,ye*.45,ye),Re.up.value.copy(k.up),Re.arms.value.fromArray(fe),Re.nod.value=xt,Re.foot.value.set(G.x,G.y+.03,G.z),pa(G.x,G.z,.6,Re.flat_.value),Re.tip.value.set(k.tip.dot(k.X),k.tip.y*.6,k.tip.dot(k.Z));for(let vt=0;vt<ve;vt++){let wt=k.L[vt].p,It=k.L[Math.min(ve-1,vt+1)].p,$t=k.L[Math.max(0,vt-1)].p,sn=(L*ve+vt)*6,Wt=.058*Pe*(vt?1:.7)*q;t.subVectors(It,$t).normalize(),pt.copy(k.Y).addScaledVector(t,-k.Y.dot(t)),pt.lengthSq()<.02&&pt.copy(k.Z),pt.normalize().applyAxisAngle(t,.5*Math.sin(K*4+vt*.5+L)),ie.crossVectors(t,pt);for(let Ht of[0,1]){let pn=Ht?Wt:-Wt;He[sn+Ht*3]=wt.x+pt.x*pn,He[sn+Ht*3+1]=wt.y+pt.y*pn,He[sn+Ht*3+2]=wt.z+pt.z*pn,ee[sn+Ht*3]=ie.x,ee[sn+Ht*3+1]=ie.y,ee[sn+Ht*3+2]=ie.z}}let Xt=p[L].findLastIndex(vt=>vt.t1<=K),Jt=Xt<0?9:K-p[L][Xt].t1;c.rep.value[L]=Jt,Jt<2&&c.seg.value[L].set(Pt[L][Xt].x,Pt[L][Xt].z,qe.x,qe.z);let cn=p[L][p[L].length-1].b;ke.value[L]=Math.exp(-((G.x-cn[0]-1.1)**2+(G.z-cn[1]+.8)**2)/5)*Math.min(1,G.v/1.8)}),Je.attributes.position.needsUpdate=Je.attributes.normal.needsUpdate=!0;let B=1-Math.min(1,(-qe.z-34)/66);z.see.value.set(-.005+qe.x*.0012,.006-.013*B,(.55+.45*X)*le,B*B*(.35+.65*X)*le),Q.off.value=Math.min(K,Pn)*Lt,Q.show.value=nt*(1-_(K,Pn+ps+.2,Fc-.5)),be.material.opacity=Q.show.value},smooth:!0,pose:12.5/Wp,fit:.75,bg:16229774,cam:[[0,2.35,4.4],[0,2.22,0],42],phone:[[0,2.35,3.6],[0,2.3,0],80],pre:[[.1,2.1,3.4],[.1,2,0],44]}}var Hu=["peaks","me-engineer","me-engineer-z","me-researcher","me-researcher-z",...zp],Yp=i=>({engineer:f_(i),researcher:m_(i),powerlifter:Hp(i,{projector:c_,shadow:Yi,quad:u_,frag:wn,rnd:qp,LIVE:Uc,breath:Nc})});var Zi=-343/256,Os=3.125,gs=384,zc=i=>Zi+i/gs,Wu=i=>1-i/gs,ms=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Zp=(i,e,t)=>{let n=ms((t-i)/(e-i));return n*n*(3-2*n)},g_=.09,Jp=-.54,v_=[zc(480),Wu(505),-.27],A_=-.73,x_=i=>i.toFixed(4),Oc=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),Hn=(i=>(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647)))(77),$p=`uniform vec3 eye;uniform vec3 turn;uniform vec2 air;
vec3 ray(vec3 p){ return vec3(eye.xy+(p.xy-eye.xy)*(eye.z-p.z)/eye.z,p.z); }
vec3 posed(vec3 p,float w){ p=ray(p); vec3 o=vec3(${v_.map(x_).join()}), q=p-o; vec3 a=turn*w; float c=cos(a.x),s=sin(a.x); q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x); c=cos(a.y);s=sin(a.y); q=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z); c=cos(a.z);s=sin(a.z); q=vec3(c*q.x-s*q.y,s*q.x+c*q.y,q.z); return o+q+vec3(0.,air.x*w+air.y*(1.-w)*smoothstep(-1.,-.62,p.y),0.); }`,__=[[0,24,38,51,64,88,112,127,136,144,160,178,204,217,224,237,246,261,270,295,308,321,341,351,360,383,395,409,428,440,448,458,475,490,498,524,545,572,602,640,690,768],[0,14,32,54,70,86,102,120,138,164,192,204,220,232,250,258,281,310,324,332,340,352,359,374,395,404,419,433,444,468,478,498,518,538,550,561,568,575,582,589,608,629,659,681,688,705,712,729,768]],y_=[[262,51,382,64,.34],[186,295,284,308,.52],[205,224,300,237,.2],[230,140,328,145,.62],[94,112,300,116,.1],[120,458,186,475,.44],[202,395,262,409,.24],[196,440,262,458,.7],[828,83,908,88,.46],[868,250,932,258,.26],[968,332,1053,337,.6],[720,540,790,558,.16],[806,358,890,362,.34],[800,433,858,439,.55],[896,204,968,220,.3],[784,192,830,204,.12]];function Kp({tex:i,mask:e,relief:t,shapes:n,paper:s}){let r=new ni,a=new Ct(s);r.background=a;let o={eye:{value:new N(0,0,4)},turn:{value:new N},air:{value:new Ve},life:{value:0},time:{value:0},sun:{value:new N(.6,.4,.7)},sunAt:{value:new N(zc(905),Wu(300),.19)},smear:{value:new N},wind:{value:new Ve},t:{value:i},m:{value:e},paper:{value:a}},l=new _n(1200,768,{generateMipmaps:!0,minFilter:Xn,depthBuffer:!1});l.texture.colorSpace=rn,l.texture.anisotropy=4;function c(ie){let Y=new os(-1,1,1,-1,0,1),ne=new ni,ae=new Ut(new Yt(2,2),new bt({depthTest:!1,uniforms:{t:o.t,m:o.m,paper:o.paper},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Oc(`varying vec2 v;uniform sampler2D t,m;uniform vec3 paper;float him(float x){return textureLod(m,vec2(x,v.y),0.).r;}
      void main(){ float d=2./1200., r=2., l=2.; if(him(v.x)>.02){ for(float i=1.;i<330.;i++){ if(l>1.&&v.x-i*d>0.&&him(v.x-i*d)<.02) l=i*d+3.*d; if(r>1.&&v.x+i*d<1.&&him(v.x+i*d)<.02) r=i*d+3.*d; if(l<1.||r<1.) break; } }
        float x=l>1.&&r>1.?v.x:l<r?v.x-2.*l:v.x+2.*r; vec3 c=l>1.&&r>1.&&him(v.x)>.02?paper:textureLod(t,vec2(x,v.y),0.).rgb; gl_FragColor=vec4(c,1.); }`)}));ne.add(ae),ie.setRenderTarget(l),ie.render(ne,Y),ie.setRenderTarget(null),ae.geometry.dispose(),ae.material.dispose()}let h=[{x0:0,x1:1200,y0:0,y1:768,z:-.78,still:1}];__.forEach((ie,Y)=>{for(let ne=0;ne<ie.length-1;ne++)h.push({x0:Y?560:0,x1:Y?1200:640,y0:ie[ne],y1:ie[ne+1],z:-Hn(.14,.7),side:Y*2-1})}),h.sort((ie,Y)=>ie.z-Y.z),y_.forEach(([ie,Y,ne,ae,De])=>h.push({x0:ie,x1:ne,y0:Y,y1:ae,z:De,loose:1,side:ie>560?1:-1}));for(let ie of h)Object.assign(ie,{x:0,v:0,l:0,lift:0,w:Hn(6.5,12),d:Hn(.26,.42),f:[Hn(.17,.5),Hn(.6,1.1),Hn(0,9),Hn(0,9)],g:Hn(.6,1.4)});let f=h.length,u=new Float32Array(f*12),d=new Float32Array(f*8),g=new Float32Array(f*16),A=new Float32Array(f*8),p=[];h.forEach((ie,Y)=>{for(let ne=0;ne<4;ne++){let ae=ne&1,De=ne>>1,_e=ie.still||ie.loose?0:.8,ot=De?ie.y1+_e:ie.y0-_e;d.set([(ae?ie.x1:ie.x0)/1200,1-ot/768],Y*8+ne*2),g.set([De,ie.y1-ie.y0,ie.loose?1:0,ae],Y*16+ne*4)}p.push(Y*4,Y*4+2,Y*4+1,Y*4+1,Y*4+2,Y*4+3)});let m=new Kt().setAttribute("position",new en(u,3).setUsage(Is)).setAttribute("uv",new en(d,2)).setAttribute("box",new en(g,4)).setAttribute("lit",new en(A,2).setUsage(Is));m.setIndex(p);let M=new Ut(m,new bt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...o,t:{value:l.texture}},vertexShader:"attribute vec4 box;attribute vec2 lit;varying vec4 b;varying vec2 v,l;varying vec3 w;void main(){v=uv;b=box;l=lit;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Oc(`varying vec4 b;varying vec2 v,l;varying vec3 w;uniform sampler2D t;uniform vec3 paper,sunAt,sun;uniform float life,time;
    void main(){ float k=l.y*.0014; vec3 c=texture2D(t,v).rgb; if(abs(l.y)>.02) c=vec3(texture2D(t,v+vec2(k,0.)).r,c.g,texture2D(t,v-vec2(k,0.)).b); float ink=smoothstep(.08,.40,distance(c,paper)); // how much of a strip there is here
      // the sun stands behind the bars and shows through what is light
      float r=length(vec2(w.x,w.y)-sunAt.xy)/sunAt.z, white=smoothstep(.38,.80,min(c.b,c.g)); c=mix(c,mix(vec3(1.,.80,.46),vec3(1.,.60,.30),smoothstep(-.8,.9,(sunAt.y-w.y)/sunAt.z)),(1.-smoothstep(.975,1.,r))*white*life*.9); c=mix(c,c*vec3(1.,.90,.74),exp(-r*.75)*white*life*.9); c+=vec3(.22,.08,.01)*exp(-r*1.3)*ink*life*.40;
      // a slice has an edge that takes the light and one that is in shade; they show as it moves
      float px=b.x*b.y, e=smoothstep(1.7,.2,px), s=smoothstep(2.6,.2,b.y-px), a=clamp(abs(l.x)*1.6,0.,1.)*life; c+=vec3(1.,.72,.50)*e*a*.34*ink; c*=1.-s*a*.42*ink;
      vec2 q=min(v,1.-v)*vec2(1200.,768.); c=mix(c,paper,(1.-ink)*life*(1.-smoothstep(0.,90.,min(q.x,q.y+40.*step(.5,1.-v.y))))); // the picture's own edge melts into the page
      float sheen=exp(-pow((w.x-sun.x*1.5-w.y*.35)/.34,2.)); c+=c*vec3(1.,.72,.62)*sheen*ink*life*(.10+.42*a);
      float o=b.z>.5?smoothstep(.0,.04,a)*smoothstep(.06,.3,ink):1.; gl_FragColor=vec4(c,o); }`)}));M.frustumCulled=!1,M.renderOrder=0,r.add(M);let b=document.createElement("canvas"),y=[t.width/3,t.height];b.width=t.width,b.height=t.height;let T=b.getContext("2d",{willReadFrequently:!0});T.drawImage(t,0,0);let S=T.getImageData(0,0,b.width,b.height).data,v=(ie,Y,ne)=>{Y=ms(Y,0,y[0]-1),ne=ms(ne,0,y[1]-1);let ae=Math.min(y[0]-2,Y|0),De=Math.min(y[1]-2,ne|0),_e=Y-ae,ot=ne-De,Ke=(_t,Xe)=>S[((De+Xe)*b.width+ie*y[0]+ae+_t)*4];return((Ke(0,0)*(1-_e)+Ke(1,0)*_e)*(1-ot)+(Ke(0,1)*(1-_e)+Ke(1,1)*_e)*ot)/255},_=[()=>.004,ie=>-.085+A_*(ie-zc(716))],I=n.map(ie=>{let Y=ie.map(ae=>ae.x),ne=ie.map(ae=>ae.y);return[Math.min(...Y),Math.max(...Y),Math.min(...ne),Math.max(...ne)]}),D=150,O=96,U=new Yt(Os,2,D,O),R=U.attributes.position,P=new Float32Array(R.count*4),W=new Float32Array(R.count*3),j=new N;U.translate(Zi+Os/2,0,0);let Z=(ie,Y)=>{let ne=0;for(let[ae,De]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])ne+=v(0,ie+ae,Y+De);return Jp+(g_-Jp)*ne/5};for(let ie=0;ie<R.count;ie++){let Y=R.getX(ie),ne=R.getY(ie),ae=(Y-Zi)/Os*y[0]-.5,De=(1-ne)/2*y[1]-.5,_e=y[0]/Os,ot=Z(ae,De);j.set(-(Z(ae+2,De)-Z(ae-2,De))/4*_e,(Z(ae,De+2)-Z(ae,De-2))/4*_e,1).normalize(),W.set([j.x,j.y,j.z],ie*3),I.forEach((Xe,ht)=>{let F=Zp(.07,.02,Math.max(Xe[0]-Y,Y-Xe[1],Xe[2]-ne,ne-Xe[3]));ot=Math.min(ot,ot+(_[ht](Y)-.014-ot)*F)}),R.setZ(ie,ot);let Ke=(1-ne)*gs,_t=(Y-Zi)*gs;P.set([1-Zp(395,585,Ke+(_t-480)*.1),v(1,ae,De),v(2,ae,De),0],ie*4)}U.setAttribute("normal",new en(W,3)),U.setAttribute("ex",new en(P,4));let oe=new Ut(U,new bt({transparent:!0,uniforms:o,vertexShader:$p+"attribute vec4 ex;varying vec2 v;varying vec3 N,w;varying vec4 e;void main(){v=uv;e=ex;N=normal;vec3 p=posed(position,ex.x);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Oc(`varying vec2 v;varying vec3 N,w;varying vec4 e;uniform sampler2D t,m;uniform vec3 sun,smear;uniform float life,time;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){ vec2 d=(v-smear.xy)*smear.z; float j=h(gl_FragCoord.xy)-.5; vec4 q=vec4(0.); if(smear.z>.001){ for(float i=-3.;i<4.;i++){ vec2 p=v-d*(i+j)/6.; float a=texture2D(m,p).r; q+=vec4(texture2D(t,p).rgb*a,a); } q/=7.; q.rgb/=max(.001,q.a); } else q=vec4(texture2D(t,v).rgb,texture2D(m,v).r); // what rushes past the camera is smeared
      if(q.a<.004) discard; vec3 c=q.rgb, soft=textureLod(t,v,3.2).rgb; float fine=dot(c-soft,vec3(.4,.45,.15)), y=dot(c,vec3(.3,.55,.15));
      vec3 n=normalize(N), L=normalize(sun), L0=normalize(vec3(.62,.42,.66)); float g=dot(n,L)-dot(n,L0); c*=1.+life*clamp(g*1.15,-.24,.34)*vec3(1.,.90,.80);
      // a slow light runs through the hair and the beard: only strands that already shine take it
      float a=n.x*.80+n.y*.55+n.z*.25, b=dot(L,vec3(.80,.55,.25)), band=exp(-pow((a-b*1.15+.42)/.20,2.)); c+=life*(e.y*band*(max(fine,0.)*1.35+y*.20)*vec3(1.,.74,.44)+e.z*exp(-pow((a-b*1.15+.30)/.26,2.))*max(fine,0.)*1.3*vec3(1.,.70,.42));
      float skin=(1.-e.y)*(1.-e.z)*smoothstep(.02,.10,c.r-c.b)*e.x; vec3 V=normalize(cameraPosition-w); c+=life*skin*vec3(1.,.66,.48)*pow(max(0.,dot(reflect(-L,n),V)),9.)*.13;
      gl_FragColor=vec4(c,q.a); }`)}));oe.frustumCulled=!1,oe.renderOrder=1,r.add(oe);let $=130,re=new Float32Array($*3),de=new Float32Array($*4);for(let ie=0;ie<$;ie++){let Y=ie%3?Hn(-.55,.35):Hn(.35,1.9),ne=(4-Y)/4;re.set([(.06+Hn(-1.7,1.7))*ne,Hn(-1.05,.95)*ne,Y],ie*3),de.set([Hn(),Hn(),Hn(),Hn()],ie*4)}let ve=new ii(new Kt().setAttribute("position",new en(re,3)).setAttribute("s",new en(de,4)),new bt({transparent:!0,depthWrite:!1,uniforms:{...o,scale:{value:900}},vertexShader:`attribute vec4 s;uniform float time,scale;uniform vec2 wind;varying float o;varying vec3 c;varying float k;void main(){ float life=fract(time*(.018+.02*s.x)+s.y); vec3 p=position; p+=vec3(.16*sin(time*(.11+.13*s.z)+s.w*40.)+.07*sin(time*(.31+.2*s.x)+s.y*30.),-.10+.34*life+.05*sin(time*(.23+.2*s.w)+s.z*20.),.05*sin(time*.2+s.x*30.)); p.xy+=wind*(.35+p.z*.5);
      vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float blur=abs(p.z)*.006; gl_PointSize=scale*(.0045+.006*s.w*s.w+blur)/max(.05,-q.z)*2.; k=.0045/(.0045+blur*1.6); float tw=.55+.45*sin(time*(.5+s.x)+s.z*50.); o=sin(3.1416*life)*tw*smoothstep(.1,.6,-q.z); c=s.x>.62?vec3(1.,.42,.10):s.x>.5?vec3(.90,.10,.32):vec3(1.,.93,.82); }`,fragmentShader:Oc("uniform float life;varying float o,k;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c,life*o*k*.85*(1.-smoothstep(1.-k*.2-.55,1.,d)));}")}));ve.frustumCulled=!1,ve.renderOrder=4,r.add(ve);let He=[0,.35,.6,.78,.88,.94,.975,1],ee=n.map((ie,Y)=>{let ne=ie.slice(0,-1),ae=ne.length,De=Math.sign(ne.reduce((ht,F,Ft)=>{let st=ne[(Ft+1)%ae];return ht+F.x*st.y-st.x*F.y},0)),_e=ne.reduce((ht,F)=>[ht[0]+F.x/ae,ht[1]+F.y/ae],[0,0]),ot=new Kt,Ke=[],_t=[],Xe=[];return He.forEach((ht,F)=>ne.forEach((Ft,st)=>{let yt=_e[0]+(Ft.x-_e[0])*ht,ze=_e[1]+(Ft.y-_e[1])*ht,zt=ne[(st+ae-1)%ae],ut=ne[(st+1)%ae],at=(ut.y-zt.y)*De,C=(zt.x-ut.x)*De,w=Math.hypot(at,C)||1;if(Ke.push(yt,ze,_[Y](yt)),_t.push(at/w,C/w,ht),F){let J=F*ae+st,we=F*ae+(st+1)%ae;Xe.push(J-ae,J,we,J-ae,we,we-ae)}})),ot.setAttribute("position",new Bt(Ke,3)).setAttribute("e",new Bt(_t,3)),ot.setIndex(Xe),{geo:ot,box:I[Y],mid:_e}}),We=$p+"attribute vec3 e;varying vec2 p;varying vec3 r,w;void main(){p=position.xy;r=e;vec3 q=posed(position,1.);w=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",Oe={x:0,y:0,vx:0,vy:0,near:0},Je=[],ue={yaw:0,pitch:0,roll:0,vy:0,vp:0,vr:0},it=0,pt=0,mt=(ie,Y=[675,322])=>Je.push({t:0,s:ie,at:Y,hit:new Uint8Array(f)});function ft(ie,{calm:Y,flight:ne,life:ae}){for(let Xe of Je)Xe.t+=ie;for(;Je.length&&Je[0].t>1.4;)Je.shift();let De=Oe.near*Y;h.forEach((Xe,ht)=>{if(Xe.still)return;let F=(Xe.y0+Xe.y1)/2,Ft=(F-Oe.y)/(Xe.loose?120:80),st=Math.exp(-Ft*Ft)*De,yt=Xe.loose?1.6:1,zt=(yt*ae*(.01*Math.sin(it*Xe.f[0]+Xe.f[2])+.006*Math.sin(it*Xe.f[1]+Xe.f[3]))+Xe.side*st*.034*Xe.g*yt+Xe.side*ne*(.16+.42*Xe.g)*yt-Xe.x)*Xe.w*Xe.w-2*Xe.d*Xe.w*Xe.v+Oe.vx*st*Xe.g*13*yt;for(let at of Je){let C=Math.hypot(F-at.at[1],((Xe.x0+Xe.x1)/2-at.at[0])*.35)/620;!at.hit[ht]&&at.t>C*.42&&(at.hit[ht]=1,Xe.v+=Xe.side*at.s*Xe.g*(1.15-C)*yt)}Xe.v+=zt*ie,Xe.x+=Xe.v*ie;let ut=ms(Math.abs(Xe.v)*1.3+Math.abs(Xe.x)*1.6+st*.35);Xe.l+=(ut-Xe.l)*Math.min(1,ie*(ut>Xe.l?14:3.2)),Xe.lift+=(st*.1*Xe.g-Xe.lift)*Math.min(1,ie*5)});let _e=Oe.near*Y*ms((Oe.x-600)/900,-1,1)*.05,ot=Oe.near*Y*ms((Oe.y-330)/700,-1,1)*.034,Ke=ae*Y,_t=(Xe,ht,F,Ft,st)=>{ue[ht]+=((F-ue[Xe])*Ft*Ft-2*st*Ft*ue[ht])*ie,ue[Xe]+=ue[ht]*ie};_t("yaw","vy",_e+Ke*.007*Math.sin(it*.31),4.2,.62),_t("pitch","vp",ot+Ke*.006*Math.sin(it*.23+1),4.2,.62),_t("roll","vr",-_e*.25+Ke*.003*Math.sin(it*.19+2),3.4,.6),Oe.vx*=Math.exp(-ie*9),Oe.vy*=Math.exp(-ie*9),o.wind.value.x+=(Oe.vx*.05*De-o.wind.value.x*1.2)*ie,o.wind.value.y+=(-Oe.vy*.05*De-o.wind.value.y*1.2)*ie}return{S:r,u:o,glass:ee,GLASS:We,M:Oe,wave:mt,bake:c,head:ue,plate:l,dust:ie=>{ve.material.uniforms.scale.value=ie},nudge(ie){ue.vp+=ie},tick(ie,Y){let ne=Y.life;it+=ie;for(let ht=Math.max(1,Math.ceil(ie/.0085)),F=0;F<ht;F++)ft(ie/ht,Y);let ae=o.eye.value;h.forEach((ht,F)=>{let Ft=ht.z+ht.lift,st=(ae.z-Ft)/ae.z;for(let yt=0;yt<4;yt++){let ze=Zi+d[F*8+yt*2]*Os+ht.x,zt=d[F*8+yt*2+1]*2-1;u[F*12+yt*3]=ae.x+(ze-ae.x)*st,u[F*12+yt*3+1]=ae.y+(zt-ae.y)*st,u[F*12+yt*3+2]=Ft,A[F*8+yt*2]=ht.l,A[F*8+yt*2+1]=ms(ht.v*1.6,-1,1)}}),m.attributes.position.needsUpdate=m.attributes.lit.needsUpdate=!0,o.turn.value.set(ue.yaw,ue.pitch,ue.roll);let De=.5-.5*Math.cos(it*2*Math.PI/4.6);o.air.value.set(ne*.0035*De,ne*.0075*De),o.life.value=ne,o.time.value=it;let _e=it*2*Math.PI/88,ot=Oe.near*Y.calm*ms((Oe.x-600)/900,-1,1),Ke=Oe.near*Y.calm*ms((Oe.y-330)/700,-1,1);o.sunAt.value.set(zc(905)+.05*Math.sin(_e*.7)*ne,Wu(312)+.07*Math.sin(_e)*ne,.19);let _t=o.sun.value,Xe=Math.min(1,ie*2.2);_t.x+=(.62+ne*(.3*Math.sin(_e*2.3)+.75*ot)-_t.x)*Xe,_t.y+=(.42+ne*(.22*Math.sin(_e*1.7+.6)-.45*Ke)-_t.y)*Xe,_t.z=.66},rest(){it=0,h.forEach(ie=>{ie.x=ie.v=ie.l=ie.lift=0});for(let ie in ue)ue[ie]=0;Je.length=0},busy:()=>Je.length>0}}var ma=["engineer","researcher","powerlifter"],bo=(i,e,t)=>i+(e-i)*t,vn=(i,e,t)=>new N(i,e,t),Ji=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Sn=(i,e,t)=>{let n=Ji((t-i)/(e-i));return n*n*(3-2*n)},vs=()=>performance.now()/1e3,M_=(i,e,t,n,s,r)=>{let a=r*r*r,o=a*r,l=o*r;return i+e*s*(r-6*a+8*o-3*l)+(t-i)*(10*a-15*o+6*l)+n*s*(-4*a+7*o-3*l)},w_=(i,e,t,n,s)=>{let r=1-s;return i.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(n,s*s*s)},kc=(i,e)=>new fn().setFromRotationMatrix(new Vt().lookAt(i,e,vn(0,1,0))),S_=vn(1,1,1),Xu=2,zs=.6,jp=(i,e)=>[(590+i/5-571)/256,(256-(140+e/5))/256],b_=[[[340,270],[420,253],[500,261],[566,288],[586,314],[560,365],[510,430],[455,472],[390,488],[325,478],[303,440],[306,360],[320,295]],[[650,326],[662,290],[700,256],[760,238],[810,240],[818,262],[795,330],[760,395],[715,442],[674,458],[656,420],[645,370]]],Qu=900/620,qu=[[0,"#FFC46B"],[24,"#FFF3E6"],[7,"#FF7A33"],[13,"#F0357F"],[26,"#C42848"],[4,"#FF5C4D"],[20,"#FFC46B"],[10,"#FFF3E6"],[29,"#F0357F"],[16,"#FF7A33"]],Vc=100/qu.length,T_="linear-gradient("+qu.map(([,i],e)=>`${i} ${e*Vc}% ${(e+1)*Vc}%`).join()+")",Gc=(i,e)=>({opacity:1,clipPath:`polygon(${qu.flatMap(([t],n)=>[`${i+t}% ${n*Vc}%`,`${i+t}% ${(n+1)*Vc+.1}%`]).join()},${e}% 100%,${e}% 0%)`});async function eS(i){let e=new xc({canvas:i.canvas,antialias:!0,powerPreference:"high-performance"}),t={};try{return await E_(e,t,i)}catch(n){throw t.kill?.(),e.getContext().isContextLost()||e.forceContextLoss(),n}}async function E_(i,e,{canvas:t,veil:n,hub:s,nodes:r,base:a,still:o,fine:l,onLost:c}){let h=new AbortController,f=(X,le,xe)=>X.addEventListener(le,xe,{signal:h.signal}),u=!1,d=!1,g=0,A=()=>{},p=()=>n.getAnimations().forEach(X=>X.cancel()),m=e.kill=()=>{u||(u=!0,g++,h.abort(),p(),A(),i.dispose())};f(t,"webglcontextlost",()=>{m(),d&&c()});let M=async X=>{let le=await new to().loadAsync(a+X+".webp"+(X==="portrait"?"":"?v=4898a8a4"));return/-[mz]$/.test(X)||(le.colorSpace=rn),le.anisotropy=8,le},[b,y,T,...S]=await Promise.all(["portrait","portrait-m","portrait-z",...Hu].map(M));if(u)throw new Error("WebGL context lost while loading");let v=Object.fromEntries(Hu.map((X,le)=>[X,S[le]])),_=1,I=1,D=1,O=()=>_<=860,U=new Un(35,1,.01,500),R=new Un(35,1,.01,500),P=new Ve,W=new ni;W.background=new Ct(gr.paper),W.fog=new Na(gr.paper,8,30);let j=(X,le,xe=4)=>{let Le=new _n(X,le,{samples:xe});return Le.texture.colorSpace=rn,Le},Z=j(900,620),oe=j(4,4,2),$=Object.fromEntries(ma.map(X=>{let le=j(4,4),xe=le.texture;return xe.generateMipmaps=!0,xe.minFilter=Xn,[X,le]})),re=Yp(v);for(let X of ma)W.add(re[X].g);let de=b_.map(X=>new Js([...X,X[0]].map(le=>new Ve(...jp(...le)))).getPoints(60)),ve=Kp({tex:b,mask:y,relief:T.image,shapes:de,paper:gr.paper}),He=ve.S;ve.bake(i);let ee=ve.glass.map(({geo:X,box:[le,xe,Le,je]},St)=>{let x=xe-le,B=je-Le,k=new bt({transparent:!0,side:nn,uniforms:{...ve.u,A:{value:null},B:{value:null},mixv:{value:0},on:{value:0},gain:{value:0},side:{value:St?.42:0},shift:{value:new Ve},flown:{value:0},map:{value:oe.texture},pre:{value:Z.texture},go:{value:0},bb:{value:new Rt(le-x*.02,Le-B*.02,x*1.04,B*1.04)},res:{value:new Ve(1,1)},thru:{value:0},a:{value:new Rt},b:{value:new Rt},f:{value:new Rt(1,1,1,1)}},vertexShader:ve.GLASS,fragmentShader:`varying vec2 p;varying vec3 r,w;uniform sampler2D A,B,map,pre,t;uniform vec4 bb,a,b,f;uniform vec2 res,shift;uniform vec3 sun;uniform float mixv,on,gain,side,flown,go,thru,life;
      float h(float n){return fract(sin(n*91.7+13.1)*4375.5);}
      vec3 seen(vec2 q){ vec2 d=q-b.xy, uv=clamp((q-bb.xy)/bb.zw+shift,.004,.996); float row=h(floor(p.y*52.)), e=smoothstep(0.,.35,mixv*1.35-row), g=smoothstep(0.,.35,go*1.35-row); vec3 c=vec3(0.);
        if(g<1.){ if(e<1.) c+=texture2D(A,uv).rgb*(1.-e); if(e>0.) c+=texture2D(B,uv).rgb*e; }
        if(g>0.){ vec3 z=vec3(0.); if(thru<1.) z+=texture2D(pre,(a.xy+d*f.xy-bb.xy)/bb.zw+shift*(1.-thru)).rgb*(1.-thru); if(thru>0.) z+=texture2D(map,(gl_FragCoord.xy+(a.zw+d*f.zw-p)*b.zw)/res).rgb*thru; c=mix(c,z,g); } return c; }
      void main(){ vec2 n=r.xy; float q=r.z; vec3 glass=texture2D(t,vec2((p.x-(${Zi.toFixed(5)}))/${Os.toFixed(3)},p.y/2.+.5)).rgb, V=normalize(cameraPosition-w);
        vec2 lean=V.xy/max(.25,V.z); float wall=smoothstep(.985,1.015,q-dot(n,lean)*.17); vec2 bend=-n*bb.zw*(.055*pow(q,8.)+wall*.20);
        vec3 room=vec3(seen(p+bend*.86).r,seen(p+bend).g,seen(p+bend*1.14).b);
        vec3 dim=glass*.75+room*vec3(.66,.42,.50), awake=room*1.06+glass*.10, c=mix(glass,mix(dim,awake,on),gain);
        c*=1.-gain*.60*smoothstep(.74,1.,q)*clamp(n.y*.75+.42,0.,1.)*(1.-.5*flown); // the frame's shadow on the glass
        // what the glass mirrors: the low sun as a streak, a soft sky; the surface is a little domed
        vec3 N=normalize(vec3(n*q*q*.30+vec2(side*.55,.02),1.)), L=normalize(sun), O=reflect(-V,N); float s=max(0.,dot(O,normalize(L+vec3(-.25,.05,.55)))), fr=pow(1.-max(0.,dot(N,V)),3.);
        c+=life*(vec3(1.,.86,.70)*(pow(s,420.)*1.3+pow(s,60.)*.16)+vec3(1.,.45,.62)*(fr*.35+smoothstep(.10,.55,O.y)*.05)*(1.-.4*on));
        c=mix(c,c*vec3(1.,.74,.76)+vec3(.20,.07,.08),wall*.7*gain); // the side wall
        float line=smoothstep(.945,.972,q)*(1.-smoothstep(.985,1.,q)); c+=gain*line*vec3(1.,.72,.62)*(.10+.75*pow(max(0.,dot(n,normalize(L.xy))),3.))*(.45+.55*on);
        gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),L=new Ut(X,k);return L.frustumCulled=!1,L.renderOrder=2,He.add(L),k}),We=new ni,Oe=new Ut(new Yt(2,2),new bt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},rim:{value:0},asp:{value:1}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float k,rim,asp;void main(){ vec2 p=vec2(v.x*asp,v.y); float d=length(v*vec2(.86,1.)), s=(v.x*.8+v.y*.6-(1.-rim)*2.6+1.1)/.42, streak=exp(-s*s), a=k*(.35+.65*streak)+rim*smoothstep(.80,1.35,d)*.8; gl_FragColor=vec4(mix(vec3(1.,.62,.50),vec3(1.,.95,.86),streak),clamp(a,0.,1.));
#include <colorspace_fragment>
}`}));Oe.frustumCulled=!1,We.add(Oe);let Je=vn(...jp(440,372),0),ue=null,it="engineer",pt=null,mt=null,ft=0,ie=0,Y=0,ne=0,ae=0,De=0,_e=0,ot=1,Ke=vs(),_t=0,Xe=null,ht=4,F=vs(),Ft=!1,st=0,yt=null,ze=1,zt=0,ut=0,at=0,C=null,w=0,J=[{cur:"engineer",next:null,k:0,on:0,till:7},{cur:"researcher",next:null,k:0,on:0,till:3.6}],we={engineer:0,researcher:0,powerlifter:0},pe=!1,ke=0,Ce={in:0,inV:0,back:0,backV:0},se={x:0,y:0,sx:0,sy:0},he=X=>{let le=O()?re[X].phone:re[X].cam,xe=vn(...le[0]),Le=vn(...le[1]),je=_*.47/I,St=re[X].fit,x=!O()&&St>je?Math.min(re[X].wide||90,360/Math.PI*Math.atan(Math.tan(le[2]*Math.PI/360)*St/je)):le[2];return{pos:xe,q:kc(xe,Le),fov:x}},Be=()=>{ht=4,F=vs()},z=X=>{for(let le of ma)re[le].g.visible=le===X};function ge(){z(ue||it),Be()}A=()=>{let X=Xe;Xe=null,X?.()};let ce=()=>pt||mt,$e=()=>{let X=ie!==ft?Math.min(1,Math.sqrt(21e5/(P.x*P.y))):0;oe.setSize(Math.max(4,Math.round(P.x*X)),Math.max(4,Math.round(P.y*X)))};function Se(){ie=ft;let X=ne;ne=0,o||(ie?Ce.inV+=X*Xu*.5/(1-zs):(Ce.backV-=X*9,ve.wave(.75),ve.nudge(-.1))),!ie&&ue&&(we[ue]=Math.max(0,vs()-Ke),J.forEach((le,xe)=>{le.cur=ue,le.next=null,le.k=0,le.till=ke+(xe?1.4:5)}),it=ue,ue=null),$e(),ge(),A()}function Qe(X){ue=X,X&&(it=X),ft=X?1:0,ne=0,at=X?1:0,Ce.in=Ce.inV=Ce.back=Ce.backV=0,Ke=vs(),ie=ft,ie||(ue=null),$e(),ge(),A()}function At(X,le){return A(),ft=X,Y=ie,ae=X&&!ie?.16:ne,De=X?.34:-.42,_e=vs(),ot=le,o||ie===X?(Se(),Promise.resolve()):(X&&ve.wave(-.55),$e(),Be(),new Promise(xe=>{Xe=xe}))}let Lt={open(X){return g++,p(),ue!==X&&(Ke=vs(),at=0),ue=it=X,ge(),At(1,_t++?1.45:2)},close(){return g++,p(),ue?At(0,1.25):Promise.resolve()},set(X){g++,p(),Qe(X)},async swap(X,le){let xe=++g;if(p(),o){Qe(X),le();return}n.style.background=T_;try{await n.animate([Gc(-30,-40),Gc(100,-40)],{duration:230,easing:"cubic-bezier(.45,0,.7,1)",fill:"forwards"}).finished}catch{return}xe!==g||u||(p(),Qe(X),le(),n.animate([Gc(-30,140),Gc(100,140)],{duration:300,easing:"cubic-bezier(.3,0,.5,1)"}))},cancel(){g++,p()},still(X){o=X,X&&(se.x=se.y=se.sx=se.sy=0,ve.rest(),st=0,zt=ut=0,Ce.in=Ce.inV=Ce.back=Ce.backV=0,ie!==ft&&Qe(ft?ue:null)),Be()},rest(X){Ft&&!X&&Be(),Ft=X},flying:()=>ie!==ft,skip(){ie!==ft&&(_e=-99)},state:()=>({area:ue,shown:it,p:ie,target:ft,ratio:D,world:ue||(ce()===it?it:null),eyes:J.map(X=>X.next||X.cur),life:st,portal:[oe.width,oe.height]}),freeze(X){ie=ft=Y=X,at=1,Be()}},Ie=vn(0,0,4),lt=vn(0,0,4);function Tt(X){let le=_/I,xe=O()?vn(.16,.13,0):vn(.06,.28,0);Ie.copy(xe);let Le=Math.min(_/1.22,I*.3447,I>520?(I*.5-172)/.81:1e9);Ie.z=O()?I/2/Math.tan(35*Math.PI/360)/Le:3.98,ve.u.eye.value.copy(Ie),lt.copy(Ie);let je=1-Math.exp(-X*4);se.sx+=(se.x-se.sx)*je,se.sy+=(se.y-se.sy)*je;let St=(Ne,Ze,gt,V,q)=>{for(let ye=0,Me=Math.max(1,Math.ceil(X/.01)),Ue=X/Me;ye<Me;ye++)Ze+=((gt-Ne)*V*V-2*q*V*Ze)*Ue,Ne+=Ze*Ue;return[Ne,Ze]};[zt,ut]=St(zt,ut,!ue&&!o&&(ce()||C!==null)?1:0,5.2,.72),[Ce.in,Ce.inV]=St(Ce.in,Ce.inV,0,7.5,.52),[Ce.back,Ce.backV]=St(Ce.back,Ce.backV,0,6.8,.5);let x=1-Sn(0,.3,ie);lt.x+=(se.sx*.2+st*.03*Math.sin(ke*.27))*x,lt.y-=(se.sy*.1+st*.016*Math.sin(ke*.21+1))*x,lt.lerp(Je,zt*.05),lt.z+=Ce.back;let B=Ji(ie),k=kc(lt,xe.clone().lerp(Je,zt*.05)),L=lt,G=k,Pe=35,Ye=!1,Re=0;if(ue&&B>0){let Ne=he(ue);if(B<zs){let Ze=B/zs;L=w_(lt,vn(bo(lt.x,Je.x,.55)-.55,Je.y-.36,bo(lt.z,0,.52)),Je.clone().add(vn(-.03,-.01,.62)),Je.clone().setZ(.012),Ze);let gt=kc(L,Je.clone().setZ(Math.min(-.02,L.z-.6)).lerp(Je,1-Sn(.55,.95,Ze)));G=k.clone().slerp(gt,Sn(0,.55,Ze)).slerp(new fn,Sn(.62,1,Ze)),G.multiply(new fn().setFromAxisAngle(vn(0,0,1),-.075*Math.sin(Math.PI*Sn(.05,1,Ze)))),Pe=bo(35,Ne.fov,Sn(.15,1,Ze))}else{let Ze=(B-zs)/(1-zs),gt=.8,V=.5,q=Ze*(gt+Ze*(3-2*gt-V+Ze*(gt+V-2)));L=Ne.pos.clone().add(vn(0,-.35*Ce.in,Xu*(1-q)-Ce.in).applyQuaternion(Ne.q)),G=Ne.q.clone().multiply(new fn().setFromAxisAngle(vn(1,0,0),-.05*Ce.in)),Pe=Ne.fov+Math.sin(Math.PI*Ze)*(O()?3:9),Ye=!0,Re=Sn(.2,1,Ze)}l&&!o&&Ye&&(L=L.clone().add(vn(se.sx*.22,-se.sy*.1,0).multiplyScalar(Sn(.9,1,B)).applyQuaternion(G)))}return U.position.copy(L),U.quaternion.copy(G),U.fov=Pe,U.aspect=le,U.near=Ye?.15:.004,Re>0?O()?U.setViewOffset(_,I,0,I*.27*Re,_,I):U.setViewOffset(_,I,_*.255*Re,0,_,I):U.clearViewOffset(),U.updateProjectionMatrix(),U.updateMatrixWorld(!0),{e:B,inside:Ye}}let E=X=>{W.background.set(X.bg),W.fog.color.set(X.bg),[W.fog.near,W.fog.far]=X.fog||[50,90]},te=(X,le)=>{i.setRenderTarget(X),i.render(W,le),i.setRenderTarget(null)};function Q(X,le=1){let xe=1.7*le,Le=Ji((U.position.x-Ie.x)*xe,-.7,.7),je=Ji((U.position.y-Ie.y)*xe,-.35,.35);R.clearViewOffset(),R.position.set(...X.pre[0]),R.position.x+=Le,R.position.y+=je,R.quaternion.copy(kc(R.position,vn(...X.pre[1]))),R.fov=X.pre[2],R.aspect=Qu,R.near=.15,R.updateProjectionMatrix(),R.updateMatrixWorld(!0)}function Ge(X,le){let xe=re[X];z(X),xe.span=1,xe.tick(o?6:le,9,o?xe.pose:X==="powerlifter"&&!pe?0:we[X]),E(xe),Q(xe),te($[X],R)}function be(X,le){J.forEach((xe,Le)=>{let je=J[1-Le];if(xe.next)xe.k+=X/(le?.38:.95),xe.k>=1&&(xe.cur=xe.next,xe.next=null,xe.k=0,xe.till=ke+7);else if(!ue){let x=null;le?x=le:!o&&C!==Le&&ke>xe.till&&!je.next?x=ma.find(B=>B!==xe.cur&&B!==je.cur):Le&&!o&&xe.cur===je.cur&&C===null&&ke>xe.till&&(x=ma.find(B=>B!==je.cur)),x&&x!==xe.cur&&(o?xe.cur=x:(xe.next=x,xe.k=0))}let St=ue||le||C===Le?1:0;xe.on+=(St-xe.on)*(o?1:1-Math.exp(-X*(St?9:4)))})}let qe=0,Dt=0,Et=0,Pt=0,dt=1;function H(X){if(u||(requestAnimationFrame(H),document.hidden||!t.clientWidth))return;(t.clientWidth!==_||t.clientHeight!==I)&&Ae();let le=X?X/1e3:vs(),xe=ie!==ft;if(Ft&&!xe||o&&ht<=0)return;let Le=ce(),je=!xe&&le-F>2.5&&!ve.busy();if(!ue&&ze<=0&&je&&ht<=0)return;let St=ue?je&&le-Ke>4&&!re[ue].smooth:je&&!Le;if(le-qe<(St?.03:.007))return;let x=le-qe,B=Math.min(.05,x);if(qe=le,ht--,Pt++,!St&&x<.12&&le-(yt??le)>2?(Dt+=x,++Et===(xe?24:60)&&(Dt/Et>(xe?.026:.022)&&(dt=2,D>.8&&(D=Math.max(.75,D*.75),Ae())),Dt=Et=0)):Dt=Et=0,xe){let fe=ot?Ji((le-_e)/ot):1,Ee=ie;ie=M_(Y,ae,ft,De,ot,fe),x>0&&(ne=(ie-Ee)/x),fe>=1?(ne=De,Se()):ft&&fe>.84&&A()}ze=Ji(ze+(le-F>60&&!ue?-B/3:B*2));let k=B*ze;if(ke+=k,!o&&!ue){yt??=le;let fe=st;st=Sn(.25,2.2,le-yt),!fe&&st&&ve.wave(.55)}be(B,Le),at=Ji(at+B/.42*(ue?1:-1)),o&&(at=ue?1:0);let L=ue||it,G=re[L],Pe=o?6:Math.max(0,le-Ke);ue&&(z(L),G.span=O()?1:.47,G.tick(o?6:le,o?9:Pe-(G.arrive||0),o?G.pose:Pe));let{e:Ye,inside:Re}=Tt(B);ue&&E(G),(ue||s.style.opacity)&&(s.style.opacity=ue?1-Sn(.02,.17,Ye):"",s.style.setProperty("--go",ue?Sn(0,.22,Ye).toFixed(3):0));let Ne=(Ye-zs)/.05,Ze=ue&&!o&&xe?Math.exp(-Ne*Ne):0,gt=ue&&!o&&Re?1-Sn(0,.16,Ye-zs):0;Oe.material.uniforms.k.value=Ze*.62,Oe.material.uniforms.rim.value=Re?gt:1,Oe.material.uniforms.asp.value=_/I;let V=()=>{Ze<.004&&gt<.004||(i.autoClear=!1,i.render(We,U),i.autoClear=!0)};if(ve.M.near+=((o||!ve.M.on?0:le-F<1.6?1:.35)-ve.M.near)*(1-Math.exp(-B*2.6)),Re||ve.tick(k,{calm:1-Sn(0,.25,Ye),flight:ue?Sn(.05,.9,Ye/zs):0,life:o?0:st}),Re){i.render(W,U),V();return}let q=[...new Set(J.flatMap(fe=>[fe.cur,fe.next]))].filter(Boolean),ye=null,Me=null;at<1&&q.forEach((fe,Ee)=>{o||(we[fe]+=k),(o||ht>0||xe||(Pt+Ee)%(Math.max(q.length,2)*dt)===0)&&Ge(fe,le)}),ue&&(z(L),E(G),at<1&&L!=="powerlifter"&&G.tick(o?6:le,o?9:Pe-(G.arrive||0),o?G.pose:Pe),Q(G,1-Sn(.05,.3,Ye)),Ye<.52&&te(Z,R),Me=[0,.4].map(fe=>vn(...G.pre[1]).add(vn(0,fe,0))),ye=Me.map(fe=>fe.clone().project(R)));let Ue=ue?Sn(.35,.52,Ye):0;if(Ue>0){let fe=he(ue);new Vt().compose(fe.pos.clone().add(vn(0,0,Xu).applyQuaternion(fe.q)),fe.q,S_).multiply(new Vt().makeTranslation(-Je.x,-Je.y,-Je.z)).multiply(U.matrixWorld).decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.copy(U.projectionMatrix),R.projectionMatrixInverse.copy(U.projectionMatrixInverse),R.updateMatrixWorld(!0),te(oe,R);let xt=Je.clone().project(U),Mt=Je.clone().add(vn(.01,0,0)).project(U).sub(xt).x*100,Xt=Je.clone().add(vn(0,.01,0)).project(U).sub(xt).y*100,[Jt,cn]=Me.map(vt=>{let wt=vt.clone().project(R);return[Je.x+(wt.x-xt.x)/Mt,Je.y+(wt.y-xt.y)/Xt]});ee.forEach(({uniforms:vt})=>{let wt=vt.bb.value,[It,$t,sn]=[wt.x+(ye[0].x+1)/2*wt.z,wt.y+(ye[0].y+1)/2*wt.w,wt.y+(ye[1].y+1)/2*wt.w],Wt=sn-$t,Ht=cn[1]-Jt[1],pn=Wt**(1-Ue)*Ht**Ue,Li=wt.z/wt.w/Qu;vt.a.value.set(It,$t,...Jt),vt.b.value.set(bo(It,Jt[0],Ue),bo($t,Jt[1],Ue),Mt*P.x/2,Xt*P.y/2),vt.f.value.set(Wt/pn*Li**Ue,Wt/pn,Ht/pn*Li**(Ue-1),Ht/pn)})}else ee.forEach(({uniforms:fe})=>{fe.a.value.set(0,0,0,0),fe.b.value.set(0,0,0,0),fe.f.value.set(1,1,1,1)});ee.forEach(({uniforms:fe},Ee)=>{let xt=J[Ee];fe.A.value=$[xt.cur].texture,fe.B.value=$[xt.next||xt.cur].texture,fe.mixv.value=xt.k,fe.on.value=xt.on,fe.gain.value=o?1:Sn(.15,.8,ue?1:st),fe.go.value=at,fe.thru.value=Ue,fe.flown.value=Sn(.1,.5,Ye),fe.shift.value.x=(Ee?-.03:.03)*(1-Sn(.05,.3,Ye))});let et=Sn(.24,.56,Ye);ve.u.smear.value.set((Je.x-Zi)/Os,Je.y/2+.5,xe?Math.min(.16,Math.abs(ne)*et*.13):0),ve.dust(P.y/2/Math.tan(U.fov*Math.PI/360)),i.render(He,U),V()}function Ae(){_=t.clientWidth||innerWidth,I=t.clientHeight||innerHeight,i.setPixelRatio(D),i.setSize(_,I,!1),i.getDrawingBufferSize(P),$e();let X=(O()?Math.min(_/1.22,I*.3447):I*.3984)*D,le=Math.round(Ji(X*.24*2.2,160,600));for(let xe of ma)$[xe].setSize(le,Math.round(le/Qu));ee.forEach(xe=>xe.uniforms.res.value.copy(P)),Be()}D=Math.min(devicePixelRatio,1.75),Ae();let me=X=>{let le=Math.tan(35*Math.PI/360)*Ie.z,xe=t.getBoundingClientRect();return new Ve(Ie.x+((X.clientX-xe.left)/_*2-1)*le*_/I,Ie.y-((X.clientY-xe.top)/I*2-1)*le)},K=X=>{let le=de.findIndex(xe=>{let Le=!1;for(let je=0,St=xe.length-1;je<xe.length;St=je++)xe[je].y>X.y!=xe[St].y>X.y&&X.x<(xe[St].x-xe[je].x)*(X.y-xe[je].y)/(xe[St].y-xe[je].y)+xe[je].x&&(Le=!Le);return Le});return le<0?null:le},Te=X=>J[X].next||J[X].cur,nt=X=>{if(X===C)return;C=X,s.style.cursor=X===null?"":"pointer";let le=X===null?null:Te(X);r.forEach(xe=>{let Le=xe.dataset.area===le;Le!==xe.classList.contains("wake")&&(xe.classList.toggle("wake",Le),xe.dispatchEvent(new CustomEvent("lens",{detail:Le})))}),Be()};if(f(s,"click",X=>{if(ue||ie!==ft||X.target.closest("a"))return;let le=me(X),xe=K(le);if(xe!==null){let Le=Te(xe);nt(null),location.hash=Le}else o||(ve.wave(.8,[(le.x-Zi)*gs,(1-le.y)*gs]),Be())}),r.forEach(X=>{let le=X.dataset.area,xe=()=>{X.matches(":focus-visible")&&(mt=le),Be()};f(X,"pointerenter",()=>{pt=le,Be()}),f(X,"pointerleave",()=>{pt===le&&(pt=null),Be()}),f(X,"focus",xe),f(X,"blur",()=>{mt===le&&(mt=null),Be()}),l&&X.matches(":hover")&&(pt=le),X===document.activeElement&&xe()}),l){let X=null;f(window,"pointermove",le=>{if(ue||ie!==ft)X=null,nt(null);else{let xe=me(le),Le=ve.M;nt(le.target.closest?.("a")?null:K(xe)),X&&!o&&(Le.vx=Ji(Le.vx+(xe.x-X.x)*5,-1.4,1.4),Le.vy=Ji(Le.vy+(xe.y-X.y)*-5,-1.4,1.4)),X=xe,Le.on=!0,Le.x=(xe.x-Zi)*gs,Le.y=(1-xe.y)*gs}o||(se.x=le.clientX/innerWidth*2-1,se.y=le.clientY/innerHeight*2-1,F=vs())}),f(document.documentElement,"pointerleave",()=>{X=null,se.x=se.y=0,ve.M.on=!1,nt(null)})}i.compile(W,U),ge(),H(),d=!0;let Fe=()=>new Promise(X=>(window.requestIdleCallback||(le=>setTimeout(le,60)))(X)),rt=re.powerlifter;return(async()=>{await Fe();let X={};await Promise.all(rt.later.map(async le=>{X[le]=await M(le)}));for(let le in X){do await Fe();while(ie!==ft&&!u);if(u)return;i.initTexture(X[le])}rt.arrived(X),pe=!0,we.powerlifter=0,i.compile(W,U),Be()})().catch(X=>console.warn("The gym story is off:",X?.message||"a picture did not load")),Lt}export{eS as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
