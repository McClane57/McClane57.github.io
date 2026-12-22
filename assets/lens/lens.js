var Kf=0,Hh=1,jf=2;var vo=1,ed=2,oa=3,Ws=0,jn=1,fn=2,mr=0,la=1,ca=2,Wh=3,Xh=4,gr=5;var vr=100,td=101,nd=102,Xl=103,id=104,sd=200,ws=201,rd=202,ad=203,Qh=204,Ao=205,od=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,ml=0,gl=1,vl=2,Jr=3,Al=4,xl=5,_l=6,yl=7,qh=0,gd=1,vd=2,ns=0,Yh=1,Zh=2,Jh=3,$h=4,Kh=5,jh=6,eu=7;var tu=300,Ar=301,ha=302,Ql=303,ql=304,Os=1e3,Ji=1001,ar=1002,On=1003,Ad=1004;var xo=1005;var Cn=1006,Yl=1007;var ei=1008;var xi=1009,nu=1010,iu=1011,ua=1012,Zl=1013,_i=1014,Ri=1015,Hi=1016,Jl=1017,$l=1018,xr=1020,su=35902,ru=35899,au=1021,ou=1022,Wi=1023,As=1026,Ss=1027,fa=1028,Kl=1029,Xs=1030,jl=1031;var ec=1033,_o=33776,yo=33777,Mo=33778,wo=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,lc=37488,cc=37489,So=37490,hc=37491,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,vc=37814,Ac=37815,xc=37816,_c=37817,yc=37818,Mc=37819,wc=37820,Sc=37821,bc=36492,Tc=36494,Ec=36495,Cc=36283,Pc=36284,bo=36285,Rc=36286;var Ha=2300,Ml=2301,fl=2302,Bh=2303,Lh=2400,Fh=2401,Nh=2402;var xd=3200;var lu=0,_d=1,bs="",gn="srgb",Wa="srgb-linear",Xa="linear",hn="srgb";var dl=7680;var yd=519,Md=512,wd=513,Sd=514,To=515,bd=516,Td=517,cu=518,hu=519,Ed=35044,Qs=35048;var uu="300 es",Ci=2e3,Qa=2001;function Lm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=$r("canvas");return i.style.display="block",i}var xf={},Kr=null;function fu(...i){let e="THREE."+i.shift();Kr?Kr("log",e,...i):console.log(e,...i)}function Pd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=Pd(i);let e="THREE."+i.shift();if(Kr)Kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Gt(...i){i=Pd(i);let e="THREE."+i.shift();if(Kr)Kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Oa(...i){let e=i.join(" ");e in xf||(xf[e]=!0,Ot(...i))}function Rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dd={[ml]:ml,[vl]:_l,[Al]:Al,[Jr]:xl,[gl]:gl,[_l]:vl,[yl]:yl,[xl]:Jr},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=1234567,za=Math.PI/180,jr=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function du(i,e){return(i%e+e)%e}function Nm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Um(i,e,t){return i!==e?(t-i)/(e-i):0}function ka(i,e,t){return(1-t)*i+t*e}function Om(i,e,t,n){return ka(i,e,1-Math.exp(-t*n))}function zm(i,e=1){return e-Math.abs(du(i,e*2)-e)}function km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hm(i,e){return i+Math.random()*(e-i)}function Wm(i){return i*(.5-Math.random())}function Xm(i){i!==void 0&&(_f=i);let e=_f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qm(i){return i*za}function qm(i){return i*jr}function Ym(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(i,e){if(e.constructor===Float32Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bd(i,e){if(e.constructor===Float32Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bn={DEG2RAD:za,RAD2DEG:jr,generateUUID:_r,clamp:Kt,euclideanModulo:du,mapLinear:Nm,inverseLerp:Um,lerp:ka,damp:Om,pingpong:zm,smoothstep:km,smootherstep:Gm,randInt:Vm,randFloat:Hm,randFloatSpread:Wm,seededRandom:Xm,degToRad:Qm,radToDeg:qm,isPowerOfTwo:Ym,ceilPowerOfTwo:Zm,floorPowerOfTwo:pu,setQuaternionFromProperEuler:Jm,normalize:Bd,denormalize:Id},ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],A=r[a+3];if(f!==A||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*A;p<0&&(u=-u,d=-d,g=-g,A=-A,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),b=Math.sin(x);m=Math.sin(m*x)/b,o=Math.sin(o*x)/b,l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+A*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+A*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this.z=Kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this.z=Kt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new L,yf=new yn,Wt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],A=s[0],p=s[3],m=s[6],x=s[1],b=s[4],_=s[7],E=s[2],T=s[5],v=s[8];return r[0]=a*A+o*x+l*E,r[3]=a*p+o*b+l*T,r[6]=a*m+o*_+l*v,r[1]=c*A+h*x+f*E,r[4]=c*p+h*b+f*T,r[7]=c*m+h*_+f*v,r[2]=u*A+d*x+g*E,r[5]=u*p+d*b+g*T,r[8]=u*m+d*_+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=f*A,e[1]=(s*c-h*n)*A,e[2]=(o*n-s*a)*A,e[3]=u*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=d*A,e[7]=(n*l-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(e,t)),this}rotate(e){return Oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-e)),this}translate(e,t){return Oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fh=new Wt,Mf=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let i={enabled:!0,workingColorSpace:Wa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===hn&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===hn&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wa]:{primaries:e,whitePoint:n,transfer:Xa,toXYZ:Mf,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:hn,toXYZ:Mf,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var sn=$m();function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=$r("canvas")),Lr.width=e.width,Lr.height=e.height;let s=Lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vs(t[n]/255)*255):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Km=0,ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dh(s[a].image)):r.push(dh(s[a]))}else r=dh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var jm=0,ph=new L,Yn=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=Cn,a=ei,o=Wi,l=xi,c=i.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=_r(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=tu;Yn.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],A=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-A)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+A)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,E=(m+1)/2,T=(h+u)/4,v=(f+A)/4,M=(g+p)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=v/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(f-A)*(f-A)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-A)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this.z=Kt(this.z,e.z,t.z),this.w=Kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this.z=Kt(this.z,e,t),this.w=Kt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qa=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=A,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),a=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,A=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-A*c,t[9]=-o*l,t[2]=A-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,A=c*f;t[0]=u+A*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=A+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,A=c*f;t[0]=u-A*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=A-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,A=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+A,t[1]=l*f,t[5]=A*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=A-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-A*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+A,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=A*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e0,e,t0)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Is.crossVectors(n,hi),Is.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Is.crossVectors(n,hi)),Is.normalize(),Go.crossVectors(hi,Is),s[0]=Is.x,s[4]=Go.x,s[8]=hi.x,s[1]=Is.y,s[5]=Go.y,s[9]=hi.y,s[2]=Is.z,s[6]=Go.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],A=n[6],p=n[10],m=n[14],x=n[3],b=n[7],_=n[11],E=n[15],T=s[0],v=s[4],M=s[8],O=s[12],R=s[1],N=s[5],V=s[9],J=s[13],S=s[2],G=s[6],j=s[10],K=s[14],ge=s[3],ee=s[7],he=s[11],ve=s[15];return r[0]=a*T+o*R+l*S+c*ge,r[4]=a*v+o*N+l*G+c*ee,r[8]=a*M+o*V+l*j+c*he,r[12]=a*O+o*J+l*K+c*ve,r[1]=h*T+f*R+u*S+d*ge,r[5]=h*v+f*N+u*G+d*ee,r[9]=h*M+f*V+u*j+d*he,r[13]=h*O+f*J+u*K+d*ve,r[2]=g*T+A*R+p*S+m*ge,r[6]=g*v+A*N+p*G+m*ee,r[10]=g*M+A*V+p*j+m*he,r[14]=g*O+A*J+p*K+m*ve,r[3]=x*T+b*R+_*S+E*ge,r[7]=x*v+b*N+_*G+E*ee,r[11]=x*M+b*V+_*j+E*he,r[15]=x*O+b*J+_*K+E*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],A=e[7],p=e[11],m=e[15],x=l*d-c*u,b=o*d-c*f,_=o*u-l*f,E=a*d-c*h,T=a*u-l*h,v=a*f-o*h;return t*(A*x-p*b+m*_)-n*(g*x-p*E+m*T)+s*(g*b-A*E+m*v)-r*(g*_-A*T+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],A=e[13],p=e[14],m=e[15],x=t*o-n*a,b=t*l-s*a,_=t*c-r*a,E=n*l-s*o,T=n*c-r*o,v=s*c-r*l,M=h*A-f*g,O=h*p-u*g,R=h*m-d*g,N=f*p-u*A,V=f*m-d*A,J=u*m-d*p,S=x*J-b*V+_*N+E*R-T*O+v*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/S;return e[0]=(o*J-l*V+c*N)*G,e[1]=(s*V-n*J-r*N)*G,e[2]=(A*v-p*T+m*E)*G,e[3]=(u*T-f*v-d*E)*G,e[4]=(l*R-a*J-c*O)*G,e[5]=(t*J-s*R+r*O)*G,e[6]=(p*_-g*v-m*b)*G,e[7]=(h*v-u*_+d*b)*G,e[8]=(a*V-o*R+c*M)*G,e[9]=(n*R-t*V-r*M)*G,e[10]=(g*T-A*_+m*x)*G,e[11]=(f*_-h*T-d*x)*G,e[12]=(o*O-a*N-l*M)*G,e[13]=(t*N-n*O+s*M)*G,e[14]=(A*b-g*E-p*x)*G,e[15]=(h*E-f*b+u*x)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,A=a*h,p=a*f,m=o*f,x=l*c,b=l*h,_=l*f,E=n.x,T=n.y,v=n.z;return s[0]=(1-(A+m))*E,s[1]=(d+_)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(u+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+b)*v,s[9]=(p-x)*v,s[10]=(1-(u+A))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Oi.copy(this);let c=1/a,h=1/o,f=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=f,Oi.elements[9]*=f,Oi.elements[10]*=f,t.setFromRotationMatrix(Oi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Ci,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,A;if(l)g=r/(a-r),A=a*r/(a-r);else if(o===Ci)g=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Qa)g=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ci,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,A;if(l)g=1/(a-r),A=a/(a-r);else if(o===Ci)g=-2/(a-r),A=-(a+r)/(a-r);else if(o===Qa)g=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new L,Oi=new Ht,e0=new L(0,0,0),t0=new L(1,1,1),Is=new L,Go=new L,hi=new L,Sf=new Ht,bf=new yn,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},n0=0,Tf=new L,Nr=new yn,fs=new Ht,Vo=new L,Da=new L,i0=new L,s0=new yn,Ef=new L(1,0,0),Cf=new L(0,1,0),Pf=new L(0,0,1),Rf={type:"added"},r0={type:"removed"},Ur={type:"childadded",child:null},mh={type:"childremoved",child:null},fi=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Pi,n=new yn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Wt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Da,Vo,this.up):fs.lookAt(Vo,Da,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(fs),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r0),mh.child=e,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,i0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,s0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fi.DEFAULT_UP=new L(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let p=t.getJointPose(A,n),m=this._getHandJoint(c,A);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function gh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=sn.workingColorSpace){if(e=du(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gh(a,r,e+1/3),this.g=gh(a,r,e),this.b=gh(a,r,e-1/3)}return sn.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=Ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return sn.workingToColorSpace(Qn.copy(this),e),Math.round(Kt(Qn.r*255,0,255))*65536+Math.round(Kt(Qn.g*255,0,255))*256+Math.round(Kt(Qn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(Qn.copy(this),t);let n=Qn.r,s=Qn.g,r=Qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=gn){sn.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,n=Qn.g,s=Qn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(Ho);let n=ka(Bs.h,Ho.h,t),s=ka(Bs.s,Ho.s,t),r=ka(Bs.l,Ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new Tt;Tt.NAMES=Ld;var Za=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},di=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new L,ds=new L,vh=new L,ps=new L,Or=new L,zr=new L,Df=new L,Ah=new L,xh=new L,_h=new L,yh=new Rt,Mh=new Rt,wh=new Rt,Us=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zi.subVectors(e,t),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zi.subVectors(s,t),ds.subVectors(n,t),vh.subVectors(e,t);let a=zi.dot(zi),o=zi.dot(ds),l=zi.dot(vh),c=ds.dot(ds),h=ds.dot(vh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return yh.setScalar(0),Mh.setScalar(0),wh.setScalar(0),yh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,n),wh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(e,t,n,s){return zi.subVectors(n,t),ds.subVectors(e,t),zi.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),zi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,n),zr.subVectors(r,n),Ah.subVectors(e,n);let l=Or.dot(Ah),c=zr.dot(Ah);if(l<=0&&c<=0)return t.copy(n);xh.subVectors(e,s);let h=Or.dot(xh),f=zr.dot(xh);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Or,a);_h.subVectors(e,r);let d=Or.dot(_h),g=zr.dot(_h);if(g>=0&&d<=g)return t.copy(r);let A=d*c-l*g;if(A<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(zr,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Df.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Df,o);let m=1/(p+A+u);return a=A*m,o=u*m,t.copy(n).addScaledVector(Or,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ki):ki.fromBufferAttribute(r,a),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),Xo.subVectors(this.max,Ia),kr.subVectors(e.a,Ia),Gr.subVectors(e.b,Ia),Vr.subVectors(e.c,Ia),Ls.subVectors(Gr,kr),Fs.subVectors(Vr,Gr),tr.subVectors(kr,Vr);let t=[0,-Ls.z,Ls.y,0,-Fs.z,Fs.y,0,-tr.z,tr.y,Ls.z,0,-Ls.x,Fs.z,0,-Fs.x,tr.z,0,-tr.x,-Ls.y,Ls.x,0,-Fs.y,Fs.x,0,-tr.y,tr.x,0];return!Sh(t,kr,Gr,Vr,Xo)||(t=[1,0,0,0,1,0,0,0,1],!Sh(t,kr,Gr,Vr,Xo))?!1:(Qo.crossVectors(Ls,Fs),t=[Qo.x,Qo.y,Qo.z],Sh(t,kr,Gr,Vr,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new L,new L,new L,new L,new L,new L,new L,new L],ki=new L,Wo=new Ki,kr=new L,Gr=new L,Vr=new L,Ls=new L,Fs=new L,tr=new L,Ia=new L,Xo=new L,Qo=new L,nr=new L;function Sh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){nr.fromArray(i,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var En=new L,qo=new ze,o0=0,ln=class extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ed,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=e!==void 0?mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}};var Ja=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $a=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=new Ki,Ba=new L,bh=new L,xs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);let t=Ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ba,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(bh)),this.expandByPoint(Ba.copy(e.center).sub(bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},c0=0,Ei=new Ht,Th=new fi,Hr=new L,ui=new Ki,La=new Ki,Un=new L,nn=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lm(e)?$a:Ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];La.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(ui.min,La.min),ui.expandByPoint(Un),Un.addVectors(ui.max,La.max),ui.expandByPoint(Un)):(ui.expandByPoint(La.min),ui.expandByPoint(La.max))}ui.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),Un.add(Hr)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new L,l[O]=new L;let h=new L,f=new L,u=new L,d=new ze,g=new ze,A=new ze,p=new L,m=new L;function x(O,R,N){c[O]=c[R]=c[N]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,O),g.fromBufferAttribute(r,R),A.fromBufferAttribute(r,N),f.sub(h),u.sub(h),g.sub(d),A.sub(d);let V=1/(g.x*A.y-A.x*g.y);isFinite(V)&&(p.copy(f).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(V),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-A.x).multiplyScalar(V),o[O].add(p),o[R].add(p),o[N].add(p),l[O].add(m),l[R].add(m),l[N].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let O=0,R=b.length;O<R;++O){let N=b[O],V=N.start,J=N.count;for(let S=V,G=V+J;S<G;S+=3)x(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let _=new L,E=new L,T=new L,v=new L;function M(O){T.fromBufferAttribute(s,O),v.copy(T);let R=o[O];_.copy(R),_.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(v,R);let V=E.dot(l[O])<0?-1:1;a.setXYZW(O,_.x,_.y,_.z,V)}for(let O=0,R=n.count;O<R;++O)c[O]&&M(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),A=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let A=0,p=l.length;A<p;A++){o.isInterleavedBufferAttribute?d=l[A]*o.data.stride+o.offset:d=l[A]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new ln(u,h,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eh=new L,h0=new L,u0=new Wt,Gi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eh.subVectors(n,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u0.getNormalMatrix(e),s=this.coplanarPoint(Eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},f0=0,zs=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=la,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=Ao,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new L,Ch=new L,Yo=new L,Zo=new L,Ka=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ch.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Zo.copy(this.origin).sub(Ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yo),o=Zo.dot(this.direction),l=-Zo.dot(Yo),c=Zo.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let A=1/h;f*=A,u*=A,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ch).addScaledVector(Yo,u),d}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,A=t.y-a.y,p=t.z-a.z,m=n.x-a.x,x=n.y-a.y,b=n.z-a.z,_=Math.abs(l),E=Math.abs(c),T=Math.abs(h),v,M,O,R,N,V,J,S,G,j,K,ge;if(_>=E&&_>=T?(O=l,V=f,G=g,ge=m,l>=0?(v=c,M=h,R=u,N=d,J=A,S=p,j=x,K=b):(v=h,M=c,R=d,N=u,J=p,S=A,j=b,K=x)):E>=T?(O=c,V=u,G=A,ge=x,c>=0?(v=h,M=l,R=d,N=f,J=p,S=g,j=b,K=m):(v=l,M=h,R=f,N=d,J=g,S=p,j=m,K=b)):(O=h,V=d,G=p,ge=b,h>=0?(v=l,M=c,R=f,N=u,J=g,S=A,j=m,K=x):(v=c,M=l,R=u,N=f,J=A,S=g,j=x,K=m)),O===0)return null;let ee=v/O,he=M/O,ve=1/O,Be=R-ee*V,nt=N-he*V,H=J-ee*G,Ie=S-he*G,Ge=j-ee*ge,st=K-he*ge,Re=Ge*Ie-st*H,$e=Be*st-nt*Ge,it=H*nt-Ie*Be;if(s){if(Re<0||$e<0||it<0)return null}else if((Re<0||$e<0||it<0)&&(Re>0||$e>0||it>0))return null;let Qe=Re+$e+it;if(Qe===0)return null;let Ct=ve*(Re*V+$e*G+it*ge);return(Qe>0?Ct<0:Ct>0)?null:this.at(Ct/Qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},If=new Ht,ir=new Ka,Jo=new xs,Bf=new L,$o=new L,Ko=new L,jo=new L,Ph=new L,el=new L,Lf=new L,tl=new L,zt=class extends fi{constructor(e=new nn,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){el.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Ph.fromBufferAttribute(f,e),a?el.addScaledVector(Ph,h):el.addScaledVector(Ph.sub(t),h))}t.add(el)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Jo.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Jo,Bf)===null||ir.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(If.copy(r).invert(),ir.copy(e.ray).applyMatrix4(If),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],x=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=x,E=b;_<E;_+=3){let T=o.getX(_),v=o.getX(_+1),M=o.getX(_+2);s=nl(this,m,e,n,c,h,f,T,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(o.count,d.start+d.count);for(let p=g,m=A;p<m;p+=3){let x=o.getX(p),b=o.getX(p+1),_=o.getX(p+2);s=nl(this,a,e,n,c,h,f,x,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],x=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=x,E=b;_<E;_+=3){let T=_,v=_+1,M=_+2;s=nl(this,m,e,n,c,h,f,T,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let p=g,m=A;p<m;p+=3){let x=p,b=p+1,_=p+2;s=nl(this,a,e,n,c,h,f,x,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function d0(i,e,t,n,s,r,a,o){let l;if(e.side===jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ws,o),l===null)return null;tl.copy(o),tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:i}}function nl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,$o),i.getVertexPosition(l,Ko),i.getVertexPosition(c,jo);let h=d0(i,e,t,n,$o,Ko,jo,Lf);if(h){let f=new L;Us.getBarycoord(Lf,$o,Ko,jo,f),s&&(h.uv=Us.getInterpolatedAttribute(s,o,l,c,f,new ze)),r&&(h.uv1=Us.getInterpolatedAttribute(r,o,l,c,f,new ze)),a&&(h.normal=Us.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Us.getNormal($o,Ko,jo,u.normal),h.face=u,h.barycoord=f}return h}var ji=class extends Yn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=On,h=On,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new Ht,Ff=new Ht,il=[],Nf=new Ki,p0=new Ht,Fa=new zt,Na=new xs,or=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Nf.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Na.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),e.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),Ff.multiplyMatrices(n,Wr),Fa.matrixWorld=Ff,Fa.raycast(e,il);for(let a=0,o=il.length;a<o;a++){let l=il[a];l.instanceId=r,l.object=this,t.push(l)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(s*this.count),s,this.count,fa,Ri));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sr=new xs,m0=new ze(.5,.5),sl=new L,lr=class{constructor(e=new Gi,t=new Gi,n=new Gi,s=new Gi,r=new Gi,a=new Gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],A=r[9],p=r[10],m=r[11],x=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-g,E-x).normalize(),s[1].setComponents(c+a,d+h,m+g,E+x).normalize(),s[2].setComponents(c+o,d+f,m+A,E+b).normalize(),s[3].setComponents(c-o,d-f,m-A,E-b).normalize(),n)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,d-u,m-p,E-_).normalize();else if(s[4].setComponents(c-l,d-u,m-p,E-_).normalize(),t===Ci)s[5].setComponents(c+l,d+u,m+p,E+_).normalize();else if(t===Qa)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=m0.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sl.x=s.normal.x>0?e.max.x:e.min.x,sl.y=s.normal.y>0?e.max.y:e.min.y,sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new Ht,Tl=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new lr),n[s].setFromProjectionMatrix(Uf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new lr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var cr=class extends zs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Of=new Ht,Uh=new Ka,rl=new xs,al=new L,pi=class extends fi{constructor(e=new nn,t=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;Of.copy(s).invert(),Uh.copy(e.ray).applyMatrix4(Of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,A=d;g<A;g++){let p=c.getX(g);al.fromBufferAttribute(f,p),zf(al,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,A=d;g<A;g++)al.fromBufferAttribute(f,g),zf(al,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zf(i,e,t,n,s,r,a){let o=Uh.distanceSqToPoint(i);if(o<t){let l=new L;Uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ja=class extends Yn{constructor(e=[],t=Ar,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mi=class extends Yn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Yn{constructor(e,t,n=_i,s,r,a,o=On,l=On,c,h=As,f=1){if(h!==As&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eo=class extends Vi{constructor(e,t=_i,n=Ar,s,r,a=On,o=On,l,c=As){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},to=class extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gi=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function g(A,p,m,x,b,_,E,T,v,M,O){let R=_/v,N=E/M,V=_/2,J=E/2,S=T/2,G=v+1,j=M+1,K=0,ge=0,ee=new L;for(let he=0;he<j;he++){let ve=he*N-J;for(let Be=0;Be<G;Be++){let nt=Be*R-V;ee[A]=nt*x,ee[p]=ve*b,ee[m]=S,c.push(ee.x,ee.y,ee.z),ee[A]=0,ee[p]=0,ee[m]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(Be/v),f.push(1-he/M),K+=1}}for(let he=0;he<M;he++)for(let ve=0;ve<v;ve++){let Be=u+ve+G*he,nt=u+ve+G*(he+1),H=u+(ve+1)+G*(he+1),Ie=u+(ve+1)+G*he;l.push(Be,nt,Ie),l.push(nt,H,Ie),ge+=6}o.addGroup(d,ge,O),d+=ge,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ys=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,A=[],p=n/2,m=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function x(){let _=new L,E=new L,T=0,v=(t-e)/n;for(let M=0;M<=r;M++){let O=[],R=M/r,N=R*(t-e)+e;for(let V=0;V<=s;V++){let J=V/s,S=J*l+o,G=Math.sin(S),j=Math.cos(S);E.x=N*G,E.y=-R*n+p,E.z=N*j,f.push(E.x,E.y,E.z),_.set(G,v,j).normalize(),u.push(_.x,_.y,_.z),d.push(J,1-R),O.push(g++)}A.push(O)}for(let M=0;M<s;M++)for(let O=0;O<r;O++){let R=A[O][M],N=A[O+1][M],V=A[O+1][M+1],J=A[O][M+1];(e>0||O!==0)&&(h.push(R,N,J),T+=3),(t>0||O!==r-1)&&(h.push(N,V,J),T+=3)}c.addGroup(m,T,0),m+=T}function b(_){let E=g,T=new ze,v=new L,M=0,O=_===!0?e:t,R=_===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),g++;let N=g;for(let V=0;V<=s;V++){let S=V/s*l+o,G=Math.cos(S),j=Math.sin(S);v.x=O*j,v.y=p*R,v.z=O*G,f.push(v.x,v.y,v.z),u.push(0,R,0),T.x=G*.5+.5,T.y=j*.5*R+.5,d.push(T.x,T.y),g++}for(let V=0;V<s;V++){let J=E+V,S=N+V;_===!0?h.push(S,S+1,J):h.push(S+1,S,J),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class i extends ys{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ze:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Ht;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Kt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},na=class extends vi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ze){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends na{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var kf=new L,Gf=new L,Rh=new gu,Dh=new gu,Ih=new gu,ia=class extends vi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),c=Gf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);A<1e-4&&(A=1),g<1e-4&&(g=A),p<1e-4&&(p=A),Rh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,A,p),Dh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,A,p),Ih.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,A,p)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Dh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ih.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Rh.calc(l),Dh.calc(l),Ih.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function g0(i,e){let t=1-i;return t*t*e}function v0(i,e){return 2*(1-i)*i*e}function A0(i,e){return i*i*e}function Ga(i,e,t,n){return g0(i,e)+v0(i,t)+A0(i,n)}function x0(i,e){let t=1-i;return t*t*t*e}function _0(i,e){let t=1-i;return 3*t*t*i*e}function y0(i,e){return 3*(1-i)*i*i*e}function M0(i,e){return i*i*i*e}function Va(i,e,t,n,s){return x0(i,e)+_0(i,t)+y0(i,n)+M0(i,s)}var io=class extends vi{constructor(e=new ze,t=new ze,n=new ze,s=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Va(e,s.x,r.x,a.x,o.x),Va(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends vi{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Va(e,s.x,r.x,a.x,o.x),Va(e,s.y,r.y,a.y,o.y),Va(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends vi{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends vi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends vi{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ga(e,s.x,r.x,a.x),Ga(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends vi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ga(e,s.x,r.x,a.x),Ga(e,s.y,r.y,a.y),Ga(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Vf(o,l.x,c.x,h.x,f.x),Vf(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ze().fromArray(s))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:ia,CubicBezierCurve:io,CubicBezierCurve3:Cl,EllipseCurve:na,LineCurve:so,LineCurve3:hr,QuadraticBezierCurve:ro,QuadraticBezierCurve3:ao,SplineCurve:ur}),Rl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oo=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new so(this.currentPoint.clone(),new ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ro(this.currentPoint.clone(),new ze(e,t),new ze(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new io(this.currentPoint.clone(),new ze(e,t),new ze(n,s),new ze(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new na(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ks=class extends oo{constructor(e){super(e),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new oo().fromJSON(s))}return this}};function w0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=C0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return lo(r,a,t,o,l,c,0),a}function Fd(i,e,t,n,s){let r;if(s===z0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Hf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Hf(a/n|0,i[a],i[a+1],r);return r&&sa(r,r.next)&&(ho(r),r=r.next),r}function fr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(sa(t,t.next)||_n(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&B0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?b0(i,n,s,r):S0(i)){e.push(l.i,i.i,c.i),ho(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=T0(fr(i),e),lo(i,e,t,n,s,r,2)):a===2&&E0(i,e,t,n,s,r):lo(fr(i),e,t,n,s,r,1);break}}}function S0(i){let e=i.prev,t=i,n=i.next;if(_n(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Ua(s,o,r,l,a,c,g.x,g.y)&&_n(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function b0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_n(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),A=Math.max(o,l,c),p=Math.max(h,f,u),m=Oh(d,g,e,t,n),x=Oh(A,p,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=x;){if(b.x>=d&&b.x<=A&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Ua(o,h,l,f,c,u,b.x,b.y)&&_n(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=A&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Ua(o,h,l,f,c,u,_.x,_.y)&&_n(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=A&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Ua(o,h,l,f,c,u,b.x,b.y)&&_n(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=A&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Ua(o,h,l,f,c,u,_.x,_.y)&&_n(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function T0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!sa(n,s)&&Ud(n,t,t.next,s)&&co(n,s)&&co(s,n)&&(e.push(n.i,t.i,s.i),ho(t),ho(t.next),t=i=s),t=t.next}while(t!==i);return fr(t)}function E0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&N0(a,o)){let l=Od(a,o);a=fr(a,a.next),l=fr(l,l.next),lo(a,e,t,n,s,r,0),lo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function C0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Fd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(F0(c))}s.sort(P0);for(let r=0;r<s.length;r++)t=R0(s[r],t);return t}function P0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function R0(i,e){let t=D0(i,e);if(!t)return e;let n=Od(t,i);return fr(n,n.next),fr(t,t.next)}function D0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(sa(i,t))return t;do{if(sa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Nd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);co(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&I0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function I0(i,e){return _n(i.prev,i,e.prev)<0&&_n(e.next,i,i.next)<0}function B0(i,e,t,n){let s=i;do s.z===0&&(s.z=Oh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Oh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function F0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ua(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Nd(i,e,t,n,s,r,a,o)}function N0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!U0(i,e)&&(co(i,e)&&co(e,i)&&O0(i,e)&&(_n(i.prev,i,e.prev)||_n(i,e.prev,e))||sa(i,e)&&_n(i.prev,i,i.next)>0&&_n(e.prev,e,e.next)>0)}function _n(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function sa(i,e){return i.x===e.x&&i.y===e.y}function Ud(i,e,t,n){let s=ll(_n(i,e,t)),r=ll(_n(i,e,n)),a=ll(_n(t,n,i)),o=ll(_n(t,n,e));return!!(s!==r&&a!==o||s===0&&ol(i,t,e)||r===0&&ol(i,n,e)||a===0&&ol(t,i,n)||o===0&&ol(t,e,n))}function ol(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ll(i){return i>0?1:i<0?-1:0}function U0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function co(i,e){return _n(i.prev,i,i.next)<0?_n(i,e,i.next)>=0&&_n(i,i.prev,e)>=0:_n(i,e,i.prev)<0||_n(i,i.next,e)<0}function O0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Od(i,e){let t=zh(i.i,i.x,i.y),n=zh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hf(i,e,t,n){let s=zh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kh=class{static triangulate(e,t,n=2){return w0(e,t,n)}},rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wf(e),Xf(n,e);let a=e.length;t.forEach(Wf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Xf(n,t[l]);let o=kh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dr=class i extends nn{constructor(e=new ks([new ze(.5,.5),new ze(-.5,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:k0,b,_=!1,E,T,v,M;if(m){b=m.getSpacedPoints(h),_=!0,u=!1;let W=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,W),T=new L,v=new L,M=new L}u||(p=0,d=0,g=0,A=0);let O=o.extractPoints(c),R=O.shape,N=O.holes;if(!rr.isClockWise(R)){R=R.reverse();for(let W=0,se=N.length;W<se;W++){let ae=N[W];rr.isClockWise(ae)&&(N[W]=ae.reverse())}}function J(W){let ae=10000000000000001e-36,Ce=W[0];for(let Ee=1;Ee<=W.length;Ee++){let dt=Ee%W.length,je=W[dt],at=je.x-Ce.x,Le=je.y-Ce.y,mt=at*at+Le*Le,U=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(Ce.x),Math.abs(Ce.y)),bt=ae*U*U;if(mt<=bt){W.splice(dt,1),Ee--;continue}Ce=je}}J(R),N.forEach(J);let S=N.length,G=R;for(let W=0;W<S;W++){let se=N[W];R=R.concat(se)}function j(W,se,ae){return se||Gt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(se,ae)}let K=R.length;function ge(W,se,ae){let Ce,Ee,dt,je=W.x-se.x,at=W.y-se.y,Le=ae.x-W.x,mt=ae.y-W.y,U=je*je+at*at,bt=je*mt-at*Le;if(Math.abs(bt)>Number.EPSILON){let gt=Math.sqrt(U),At=Math.sqrt(Le*Le+mt*mt),Ve=se.x-at/gt,Pt=se.y+je/gt,ot=ae.x-mt/At,vt=ae.y+Le/At,P=((ot-Ve)*mt-(vt-Pt)*Le)/(je*mt-at*Le);Ce=Ve+je*P-W.x,Ee=Pt+at*P-W.y;let y=Ce*Ce+Ee*Ee;if(y<=2)return new ze(Ce,Ee);dt=Math.sqrt(y/2)}else{let gt=!1;je>Number.EPSILON?Le>Number.EPSILON&&(gt=!0):je<-Number.EPSILON?Le<-Number.EPSILON&&(gt=!0):Math.sign(at)===Math.sign(mt)&&(gt=!0),gt?(Ce=-at,Ee=je,dt=Math.sqrt(U)):(Ce=je,Ee=at,dt=Math.sqrt(U/2))}return new ze(Ce/dt,Ee/dt)}let ee=[];for(let W=0,se=G.length,ae=se-1,Ce=W+1;W<se;W++,ae++,Ce++)ae===se&&(ae=0),Ce===se&&(Ce=0),ee[W]=ge(G[W],G[ae],G[Ce]);let he=[],ve,Be=ee.concat();for(let W=0,se=S;W<se;W++){let ae=N[W];ve=[];for(let Ce=0,Ee=ae.length,dt=Ee-1,je=Ce+1;Ce<Ee;Ce++,dt++,je++)dt===Ee&&(dt=0),je===Ee&&(je=0),ve[Ce]=ge(ae[Ce],ae[dt],ae[je]);he.push(ve),Be=Be.concat(ve)}let nt;if(p===0)nt=rr.triangulateShape(G,N);else{let W=[],se=[];for(let ae=0;ae<p;ae++){let Ce=ae/p,Ee=d*Math.cos(Ce*Math.PI/2),dt=g*Math.sin(Ce*Math.PI/2)+A;for(let je=0,at=G.length;je<at;je++){let Le=j(G[je],ee[je],dt);$e(Le.x,Le.y,-Ee),Ce===0&&W.push(Le)}for(let je=0,at=S;je<at;je++){let Le=N[je];ve=he[je];let mt=[];for(let U=0,bt=Le.length;U<bt;U++){let gt=j(Le[U],ve[U],dt);$e(gt.x,gt.y,-Ee),Ce===0&&mt.push(gt)}Ce===0&&se.push(mt)}}nt=rr.triangulateShape(W,se)}let H=nt.length,Ie=g+A;for(let W=0;W<K;W++){let se=u?j(R[W],Be[W],Ie):R[W];_?(v.copy(E.normals[0]).multiplyScalar(se.x),T.copy(E.binormals[0]).multiplyScalar(se.y),M.copy(b[0]).add(v).add(T),$e(M.x,M.y,M.z)):$e(se.x,se.y,0)}for(let W=1;W<=h;W++)for(let se=0;se<K;se++){let ae=u?j(R[se],Be[se],Ie):R[se];_?(v.copy(E.normals[W]).multiplyScalar(ae.x),T.copy(E.binormals[W]).multiplyScalar(ae.y),M.copy(b[W]).add(v).add(T),$e(M.x,M.y,M.z)):$e(ae.x,ae.y,f/h*W)}for(let W=p-1;W>=0;W--){let se=W/p,ae=d*Math.cos(se*Math.PI/2),Ce=g*Math.sin(se*Math.PI/2)+A;for(let Ee=0,dt=G.length;Ee<dt;Ee++){let je=j(G[Ee],ee[Ee],Ce);$e(je.x,je.y,f+ae)}for(let Ee=0,dt=N.length;Ee<dt;Ee++){let je=N[Ee];ve=he[Ee];for(let at=0,Le=je.length;at<Le;at++){let mt=j(je[at],ve[at],Ce);_?$e(mt.x,mt.y+b[h-1].y,b[h-1].x+ae):$e(mt.x,mt.y,f+ae)}}}Ge(),st();function Ge(){let W=s.length/3;if(u){let se=0,ae=K*se;for(let Ce=0;Ce<H;Ce++){let Ee=nt[Ce];it(Ee[2]+ae,Ee[1]+ae,Ee[0]+ae)}se=h+p*2,ae=K*se;for(let Ce=0;Ce<H;Ce++){let Ee=nt[Ce];it(Ee[0]+ae,Ee[1]+ae,Ee[2]+ae)}}else{for(let se=0;se<H;se++){let ae=nt[se];it(ae[2],ae[1],ae[0])}for(let se=0;se<H;se++){let ae=nt[se];it(ae[0]+K*h,ae[1]+K*h,ae[2]+K*h)}}n.addGroup(W,s.length/3-W,0)}function st(){let W=s.length/3,se=0;Re(G,se),se+=G.length;for(let ae=0,Ce=N.length;ae<Ce;ae++){let Ee=N[ae];Re(Ee,se),se+=Ee.length}n.addGroup(W,s.length/3-W,1)}function Re(W,se){let ae=W.length;for(;--ae>=0;){let Ce=ae,Ee=ae-1;Ee<0&&(Ee=W.length-1);for(let dt=0,je=h+p*2;dt<je;dt++){let at=K*dt,Le=K*(dt+1),mt=se+Ce+at,U=se+Ee+at,bt=se+Ee+Le,gt=se+Ce+Le;Qe(mt,U,bt,gt)}}}function $e(W,se,ae){l.push(W),l.push(se),l.push(ae)}function it(W,se,ae){Ct(W),Ct(se),Ct(ae);let Ce=s.length/3,Ee=x.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);xe(Ee[0]),xe(Ee[1]),xe(Ee[2])}function Qe(W,se,ae,Ce){Ct(W),Ct(se),Ct(Ce),Ct(se),Ct(ae),Ct(Ce);let Ee=s.length/3,dt=x.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);xe(dt[0]),xe(dt[1]),xe(dt[3]),xe(dt[1]),xe(dt[2]),xe(dt[3])}function Ct(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function xe(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return G0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pl[s.type]().fromJSON(s)),new i(n,e.options)}},k0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ze(r,a),new ze(o,l),new ze(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],A=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ze(a,1-l),new ze(c,1-f),new ze(u,1-g),new ze(A,1-m)]:[new ze(o,1-l),new ze(h,1-f),new ze(d,1-g),new ze(p,1-m)]}};function G0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var uo=class i extends nn{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new L,u=new ze,d=new L,g=new L,A=new L,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-p,d.z=m*0,A.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),l.push(d.x,d.y,d.z),A.copy(g)}for(let x=0;x<=t;x++){let b=n+x*h*s,_=Math.sin(b),E=Math.cos(b);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*_,f.y=e[T].y,f.z=e[T].x*E,a.push(f.x,f.y,f.z),u.x=x/t,u.y=T/(e.length-1),o.push(u.x,u.y);let v=l[3*T+0]*_,M=l[3*T+1],O=l[3*T+0]*E;c.push(v,M,O)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let _=b+x*e.length,E=_,T=_+e.length,v=_+e.length+1,M=_+1;r.push(E,T,M),r.push(v,M,T)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Jt=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],A=[],p=[];for(let m=0;m<h;m++){let x=m*u-a;for(let b=0;b<c;b++){let _=b*f-r;g.push(_,-x,0),A.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let b=x+c*m,_=x+c*(m+1),E=x+1+c*(m+1),T=x+1+c*m;d.push(b,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(A,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fo=class i extends nn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new L,g=new ze;for(let A=0;A<=s;A++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let A=0;A<s;A++){let p=A*(n+1);for(let m=0;m<n;m++){let x=m+p,b=x,_=x+n+1,E=x+n+2,T=x+1;o.push(b,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var es=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,u=new L,d=[],g=[],A=[],p=[];for(let m=0;m<=n;m++){let x=[],b=m/n,_=a+b*o,E=e*Math.cos(_),T=Math.sqrt(e*e-E*E),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let O=M/t,R=s+O*r;f.x=-T*Math.cos(R),f.y=E,f.z=T*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),A.push(u.x,u.y,u.z),p.push(O+v,1-b),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let b=h[m][x+1],_=h[m][x],E=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&d.push(b,_,T),(m!==n-1||l<Math.PI)&&d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(A,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ts=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,g=new L;for(let A=0;A<=n;A++){let p=a+A/n*o;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(A/n)}}for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let m=(s+1)*A+p-1,x=(s+1)*(A-1)+p-1,b=(s+1)*(A-1)+p,_=(s+1)*A+p;l.push(m,x,_),l.push(x,b,_)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var pr=class i extends nn{constructor(e=new ao(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ze,h=new L,f=[],u=[],d=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function A(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),x(),m()}function p(b){h=e.getPointAt(b/t,h);let _=a.normals[b],E=a.binormals[b];for(let T=0;T<=s;T++){let v=T/s*Math.PI*2,M=Math.sin(v),O=-Math.cos(v);l.x=O*_.x+M*E.x,l.y=O*_.y+M*E.y,l.z=O*_.z+M*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let E=(s+1)*(b-1)+(_-1),T=(s+1)*b+(_-1),v=(s+1)*b+_,M=(s+1)*(b-1)+_;g.push(E,T,M),g.push(T,v,M)}}function x(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)c.x=b/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Pl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qf(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zn(i){let e={};for(let t=0;t<i.length;t++){let n=yr(i[t]);for(let s in n)e[s]=n[s]}return e}function Qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function V0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}var zd={clone:yr,merge:Zn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=V0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dl=class extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Il=class extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends Gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fh:r=e,o=2*t-n;break;case Nh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:a=e,l=2*n-t;break;case Nh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),A=g*g,p=A*g,m=-u*p+2*u*A-u*g,x=(1+u)*p+(-1.5-2*u)*A+(-.5+u)*g+1,b=(-1-d)*p+(1.5+d)*A+.5*g,_=d*p-d*A;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+x*a[c+E]+b*a[l+E]+_*a[f+E];return r}},Fl=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Nl=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ul=class extends Gs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),A=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*A+a[l+p]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let A=a[c+g],p=a[l+g],m=d*u+g*2,x=f[m],b=f[m+1],_=e*u+g*2,E=h[_],T=h[_+1],v=Q0(n,t,x,E,s);r[g]=kd(v,A,b,T,p)}return r}};function kd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function X0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Q0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=kd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=X0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),cl(e.settings)&&(n.settings={inTangents:Xr(e.settings.inTangents,Array),outTangents:Xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case Ml:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case Bh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;cl(this.settings)&&(qf(this.settings.inTangents,e),qf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;cl(this.settings)&&(Yf(this.settings.inTangents,e),Yf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Fm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let A=t[f+g];if(A!==t[u+g]||A!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Ml;var Vs=class extends Ai{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ha;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Ol.prototype.ValueTypeName="color";var zl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};zl.prototype.ValueTypeName="number";var kl=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},po=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Ai{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ha;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="vector";var pl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new Vl,ra=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=new WeakMap,Hl=class extends ra{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Qr.get(a);f===void 0&&(f=[],Qr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=$r("img");function l(){h(),t&&t(this);let f=Qr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Qr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),pl.remove(`image:${e}`);let u=Qr.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var mo=class extends ra{constructor(e){super(e)}load(e,t,n,s){let r=new Yn,a=new Hl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var hl=new L,ul=new yn,Zi=new L,go=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hl,ul,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hl,ul,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new L,Jf=new ze,$f=new ze,qn=class extends go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Jf,$f),t.subVectors($f,Jf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ms=class extends go{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var qr=-90,Yr=1,aa=class extends fi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(qr,Yr,e,t);s.layers=this.layers,this.add(s);let r=new qn(qr,Yr,e,t);r.layers=this.layers,this.add(r);let a=new qn(qr,Yr,e,t);a.layers=this.layers,this.add(a);let o=new qn(qr,Yr,e,t);o.layers=this.layers,this.add(o);let l=new qn(qr,Yr,e,t);l.layers=this.layers,this.add(l);let c=new qn(qr,Yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wl=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Au="\\[\\]\\.:\\/",q0=new RegExp("["+Au+"]","g"),xu="[^"+Au+"]",Y0="[^"+Au.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",xu),J0=/(WCOD+)?/.source.replace("WCOD",Y0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),j0=new RegExp("^"+Z0+J0+$0+K0+"$"),eg=["material","materials","bones","map"],Gh=class{constructor(e,t,n){let s=n||mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(e){let t=j0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Gh;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var Vh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function _u(i,e,t,n){let s=tg(n);switch(t){case au:return i*e;case fa:return i*e/s.components*s.byteLength;case Kl:return i*e/s.components*s.byteLength;case Xs:return i*e*2/s.components*s.byteLength;case jl:return i*e*2/s.components*s.byteLength;case ou:return i*e*3/s.components*s.byteLength;case Wi:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case ac:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oc:case So:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case Tc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tg(i){switch(i){case xi:case nu:return{byteLength:1,components:1};case ua:case iu:case Hi:return{byteLength:2,components:1};case Jl:case $l:return{byteLength:2,components:4};case _i:case Zl:case Ri:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],A=f[d];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++u,f[u]=A)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let A=f[d];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,ov=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Av=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nA=`#ifdef USE_TRANSMISSION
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
#endif`,iA=`#ifdef USE_TRANSMISSION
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
#endif`,sA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cA=`uniform sampler2D t2D;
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
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uA=`uniform float backgroundBlurriness;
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
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pA=`#include <common>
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
}`,mA=`#if DEPTH_PACKING == 3200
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
}`,gA=`#define DISTANCE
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
}`,vA=`#define DISTANCE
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
}`,AA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`uniform float scale;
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
}`,yA=`uniform vec3 diffuse;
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
}`,MA=`#include <common>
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
}`,wA=`uniform vec3 diffuse;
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
}`,SA=`#define LAMBERT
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
}`,bA=`#define LAMBERT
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
}`,TA=`#define MATCAP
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
}`,EA=`#define MATCAP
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
}`,CA=`#define NORMAL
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
}`,PA=`#define NORMAL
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
}`,RA=`#define PHONG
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
}`,DA=`#define PHONG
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
}`,IA=`#define STANDARD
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
}`,BA=`#define STANDARD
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
}`,LA=`#define TOON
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
}`,FA=`#define TOON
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
}`,NA=`uniform float size;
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
}`,UA=`uniform vec3 diffuse;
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
}`,OA=`#include <common>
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
}`,zA=`uniform vec3 color;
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
}`,kA=`uniform float rotation;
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
}`,GA=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:cg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:fg,alphatest_fragment:dg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:vg,batching_vertex:Ag,begin_vertex:xg,beginnormal_vertex:_g,bsdfs:yg,iridescence_fragment:Mg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:Cg,color_pars_fragment:Pg,color_pars_vertex:Rg,color_vertex:Dg,common:Ig,defaultnormal_vertex:Bg,displacementmap_pars_vertex:Lg,displacementmap_vertex:Fg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Og,colorspace_pars_fragment:zg,envmap_fragment:kg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:ev,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:Qg,fog_fragment:qg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Kg,lights_pars_begin:jg,lights_toon_fragment:tv,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:av,lights_fragment_begin:ov,lights_fragment_maps:lv,lights_fragment_end:cv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:vv,map_particle_pars_fragment:Av,metalnessmap_fragment:xv,metalnessmap_pars_fragment:_v,morphinstance_vertex:yv,morphcolor_vertex:Mv,morphnormal_vertex:wv,morphtarget_pars_vertex:Sv,morphtarget_vertex:bv,normal_fragment_begin:Tv,normal_fragment_maps:Ev,normal_pars_fragment:Cv,normal_pars_vertex:Pv,normal_vertex:Rv,normalmap_pars_fragment:Dv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Bv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Fv,opaque_fragment:Nv,packing:Uv,premultiplied_alpha_fragment:Ov,project_vertex:zv,dithering_fragment:kv,dithering_pars_fragment:Gv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:Xv,shadowmap_vertex:Qv,shadowmask_pars_fragment:qv,skinbase_vertex:Yv,skinning_pars_vertex:Zv,skinning_vertex:Jv,skinnormal_vertex:$v,specularmap_fragment:Kv,specularmap_pars_fragment:jv,tonemapping_fragment:eA,tonemapping_pars_fragment:tA,transmission_fragment:nA,transmission_pars_fragment:iA,uv_pars_fragment:sA,uv_pars_vertex:rA,uv_vertex:aA,worldpos_vertex:oA,background_vert:lA,background_frag:cA,backgroundCube_vert:hA,backgroundCube_frag:uA,cube_vert:fA,cube_frag:dA,depth_vert:pA,depth_frag:mA,distance_vert:gA,distance_frag:vA,equirect_vert:AA,equirect_frag:xA,linedashed_vert:_A,linedashed_frag:yA,meshbasic_vert:MA,meshbasic_frag:wA,meshlambert_vert:SA,meshlambert_frag:bA,meshmatcap_vert:TA,meshmatcap_frag:EA,meshnormal_vert:CA,meshnormal_frag:PA,meshphong_vert:RA,meshphong_frag:DA,meshphysical_vert:IA,meshphysical_frag:BA,meshtoon_vert:LA,meshtoon_frag:FA,points_vert:NA,points_frag:UA,shadow_vert:OA,shadow_frag:zA,sprite_vert:kA,sprite_frag:GA},ut={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},ss={basic:{uniforms:Zn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Zn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Zn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Zn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Zn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Tt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Zn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Zn([ut.points,ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Zn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Zn([ut.common,ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Zn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Zn([ut.sprite,ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Zn([ut.common,ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Zn([ut.lights,ut.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ss.physical={uniforms:Zn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Dc={r:0,b:0,g:0},VA=new Ht,hp=new Wt;hp.set(-1,0,0,0,1,0,0,0,1);function HA(i,e,t,n,s,r){let a=new Tt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let _=x.backgroundBlurriness>0;b=e.get(b,_)}return b}function g(x){let b=!1,_=d(x);_===null?p(a,o):_&&_.isColor&&(p(_,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(x,b){let _=d(b);_&&_.isCubeTexture?(c===void 0&&(c=new zt(new gi(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:yr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(VA.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=sn.getTransfer(_.colorSpace)!==hn,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new zt(new Jt(2,2),new Et({name:"BackgroundMaterial",uniforms:yr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=sn.getTransfer(_.colorSpace)!==hn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,b){x.getRGB(Dc,vu(i)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:A,dispose:m}}function WA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,V,J,S,G){let j=!1,K=f(N,S,J,V);r!==K&&(r=K,c(r.object)),j=d(N,S,J,G),j&&g(N,S,J,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,_(N,V,J,S),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,V,J,S){let G=S.wireframe===!0,j=n[V.id];j===void 0&&(j={},n[V.id]=j);let K=N.isInstancedMesh===!0?N.id:0,ge=j[K];ge===void 0&&(ge={},j[K]=ge);let ee=ge[J.id];ee===void 0&&(ee={},ge[J.id]=ee);let he=ee[G];return he===void 0&&(he=u(l()),ee[G]=he),he}function u(N){let V=[],J=[],S=[];for(let G=0;G<t;G++)V[G]=0,J[G]=0,S[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:S,object:N,attributes:{},index:null}}function d(N,V,J,S){let G=r.attributes,j=V.attributes,K=0,ge=J.getAttributes();for(let ee in ge)if(ge[ee].location>=0){let ve=G[ee],Be=j[ee];if(Be===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&(Be=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&(Be=N.instanceColor)),ve===void 0||ve.attribute!==Be||Be&&ve.data!==Be.data)return!0;K++}return r.attributesNum!==K||r.index!==S}function g(N,V,J,S){let G={},j=V.attributes,K=0,ge=J.getAttributes();for(let ee in ge)if(ge[ee].location>=0){let ve=j[ee];ve===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor));let Be={};Be.attribute=ve,ve&&ve.data&&(Be.data=ve.data),G[ee]=Be,K++}r.attributes=G,r.attributesNum=K,r.index=S}function A(){let N=r.newAttributes;for(let V=0,J=N.length;V<J;V++)N[V]=0}function p(N){m(N,0)}function m(N,V){let J=r.newAttributes,S=r.enabledAttributes,G=r.attributeDivisors;J[N]=1,S[N]===0&&(i.enableVertexAttribArray(N),S[N]=1),G[N]!==V&&(i.vertexAttribDivisor(N,V),G[N]=V)}function x(){let N=r.newAttributes,V=r.enabledAttributes;for(let J=0,S=V.length;J<S;J++)V[J]!==N[J]&&(i.disableVertexAttribArray(J),V[J]=0)}function b(N,V,J,S,G,j,K){K===!0?i.vertexAttribIPointer(N,V,J,G,j):i.vertexAttribPointer(N,V,J,S,G,j)}function _(N,V,J,S){A();let G=S.attributes,j=J.getAttributes(),K=V.defaultAttributeValues;for(let ge in j){let ee=j[ge];if(ee.location>=0){let he=G[ge];if(he===void 0&&(ge==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),ge==="instanceColor"&&N.instanceColor&&(he=N.instanceColor)),he!==void 0){let ve=he.normalized,Be=he.itemSize,nt=e.get(he);if(nt===void 0)continue;let H=nt.buffer,Ie=nt.type,Ge=nt.bytesPerElement,st=Ie===i.INT||Ie===i.UNSIGNED_INT||he.gpuType===Zl;if(he.isInterleavedBufferAttribute){let Re=he.data,$e=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,it=he.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Qe=0;Qe<ee.locationSize;Qe++)m(ee.location+Qe,Re.meshPerAttribute);N.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Qe=0;Qe<ee.locationSize;Qe++)p(ee.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Qe=0;Qe<ee.locationSize;Qe++)b(ee.location+Qe,Be/ee.locationSize,Ie,ve,$e*Ge,(it+Be/ee.locationSize*Qe)*Ge,st)}else{if(he.isInstancedBufferAttribute){for(let Re=0;Re<ee.locationSize;Re++)m(ee.location+Re,he.meshPerAttribute);N.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Re=0;Re<ee.locationSize;Re++)p(ee.location+Re);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Re=0;Re<ee.locationSize;Re++)b(ee.location+Re,Be/ee.locationSize,Ie,ve,Be*Ge,Be/ee.locationSize*Re*Ge,st)}}else if(K!==void 0){let ve=K[ge];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(ee.location,ve);break;case 3:i.vertexAttrib3fv(ee.location,ve);break;case 4:i.vertexAttrib4fv(ee.location,ve);break;default:i.vertexAttrib1fv(ee.location,ve)}}}}x()}function E(){O();for(let N in n){let V=n[N];for(let J in V){let S=V[J];for(let G in S){let j=S[G];for(let K in j)h(j[K].object),delete j[K];delete S[G]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let V=n[N.id];for(let J in V){let S=V[J];for(let G in S){let j=S[G];for(let K in j)h(j[K].object),delete j[K];delete S[G]}}delete n[N.id]}function v(N){for(let V in n){let J=n[V];for(let S in J){let G=J[S];if(G[N.id]===void 0)continue;let j=G[N.id];for(let K in j)h(j[K].object),delete j[K];delete G[N.id]}}}function M(N){for(let V in n){let J=n[V],S=N.isInstancedMesh===!0?N.id:0,G=J[S];if(G!==void 0){for(let j in G){let K=G[j];for(let ge in K)h(K[ge].object),delete K[ge];delete G[j]}delete J[S],Object.keys(J).length===0&&delete n[V]}}}function O(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:A,enableAttribute:p,disableUnusedAttributes:x}}function XA(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function QA(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Wi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==xi&&v!==Ri&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:T}}function qA(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,A=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,b=x*4,_=m.clippingState||null;l.value=_,_=h(g,u,b,d);for(let E=0;E!==b;++E)_[E]=t[E];m.clippingState=_,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let A=f!==null?f.length:0,p=null;if(A!==0){if(p=l.value,g!==!0||p===null){let m=d+A*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=d;b!==A;++b,_+=4)a.copy(f[b]).applyMatrix4(x,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,p}}var Po=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:mr});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=Cn),new aa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vd=256,YA=3,ZA=20,up=256,fp=16,JA=3,$A=new L,KA=new Tt,Bc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new aa(1,10,null),this._boxMesh=new zt(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=$A}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(KA));let p=new aa(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=A,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vd,pu(e))}_fromTexture(e,t){e.mapping===Ar||e.mapping===ha?this._setSize(e.image.length===0?Vd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hd(e,!1,!1),n=Math.log2(e)-YA;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ar||e.mapping===ha?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jA(),this._integrationMaterial=ex());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-JA)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Hd(i,e,t){return new Po(i,{minFilter:ei,generateMipmaps:e,type:Hi,colorSpace:Wa,depthBuffer:t})}function Ro(i,e,t){return new Et({name:i,uniforms:e,vertexShader:$t.cube_vert,fragmentShader:t,side:jn,blending:mr,depthTest:!1,depthWrite:!1})}function jA(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${up}u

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
	`)}function ex(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function tx(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ZA}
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
	`)}function Wd(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xd(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ql||d===ql)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let A=new Po(g.height);return A.fromEquirectangularTexture(i,u),e.set(u,A),u.addEventListener("dispose",c),o(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Ql||d===ql,A=d===Ar||d===ha;if(g||A){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Bc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return g&&x&&x.height>0||A&&x&&l(x)?(n===null&&(n=new Bc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Ql?u.mapping=Ar:d===ql&&(u.mapping=ha),u}function l(u){let d=0,g=6;for(let A=0;A<g;A++)u[A]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Oa("WebGLRenderer: "+n+" extension not supported."),s}}}function sx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let A=r.get(g);A&&(e.remove(A),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function h(g){let A=g.attributes;for(let p in A)e.update(A[p],i.ARRAY_BUFFER)}function f(g){let A=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=A!==null?A.array.length:p.array.length/3-1,b=p.count>=65535?$a:Ja,_=new b(Math.ceil(x/3)*6,1),E=_.array;if(A!==null){let v=A.array;m=A.version;for(let M=0,O=0;M<x;M+=3){let R=v[M+0],N=v[M+1],V=v[M+2];E[O++]=R,E[O++]=N,E[O++]=N,E[O++]=V,E[O++]=V,E[O++]=R}}else{m=p.version;for(let v=0,M=0;v<x;v+=3){let O=v+0,R=v+1,N=v+2;E[M++]=O,E[M++]=R,E[M++]=R,E[M++]=N,E[M++]=N,E[M++]=O}}_.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,_)}function u(g){let A=r.get(g);if(A){let p=g.index;p!==null&&A.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let A=s[g].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function rx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let A=0;for(let p=0;p<d;p++)A+=u[p];t.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ax(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ox(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let O=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),A===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*E*4*f),v=new qa(T,_,E,f);v.type=Ri,v.needsUpdate=!0;let M=b*4;for(let R=0;R<f;R++){let N=p[R],V=m[R],J=x[R],S=_*E*4*R;for(let G=0;G<N.count;G++){let j=G*M;d===!0&&(s.fromBufferAttribute(N,G),T[S+j+0]=s.x,T[S+j+1]=s.y,T[S+j+2]=s.z,T[S+j+3]=0),g===!0&&(s.fromBufferAttribute(V,G),T[S+j+4]=s.x,T[S+j+5]=s.y,T[S+j+6]=s.z,T[S+j+7]=0),A===!0&&(s.fromBufferAttribute(J,G),T[S+j+8]=s.x,T[S+j+9]=s.y,T[S+j+10]=s.z,T[S+j+11]=J.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new ze(_,E)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function lx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var cx={[Yh]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[$h]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Kh]:"CUSTOM_TONE_MAPPING"};function hx(i,e,t,n,s,r){let a=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let f=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(h,f),d=new Ms(-1,1,1,-1,0,1),g=null,A=null,p=!1,m,x=null,b=[],_=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<b.length;v++){let M=b[v];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){b=E,_=b.length>0&&b[0].isRenderPass===!0;let T=a.width,v=a.height;b.length>0&&o===null&&(o=new Pn(T,v,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(T,v,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(O=>O.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Vi(T,v),r===!0&&(c.format=Ss,c.type=xr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let O=0;O<b.length;O++){let R=b[O];R.setSize&&R.setSize(T,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,T){if(p||E.toneMapping===ns&&b.length===0)return!1;if(x=T,T!==null){let v=T.width,M=T.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return _===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=ns,!0},this.hasRenderPass=function(){return _},this.end=function(E,T){E.toneMapping=m,p=!0;let v=a,M=o;for(let O=0;O<b.length;O++){let R=b[O];R.enabled!==!1&&(R.render(E,M,v,T),R.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(g!==E.outputColorSpace||A!==E.toneMapping){g=E.outputColorSpace,A=E.toneMapping,f.defines={},sn.getTransfer(g)===hn&&(f.defines.SRGB_TRANSFER="");let O=cx[A];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(u,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var dp=new Yn,pp=new Vi(1,1),mp=new eo(1),gp=new qa,vp=new bl,Ap=new ja,Qd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function pa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Ln(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),Fn(t,n)}}function gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Ln(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),Fn(t,n)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Ln(t,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Fn(t,n)}}function Ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function Nc(i){return i.version===0&&(i.compareFunction=hu,i.needsUpdate=!0),i}function Tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nc(pp):r=dp,t.setTexture2D(e||r,s)}function Ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vp,s)}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nc(mp):r=Ap,t.setTextureCube(e||r,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gp,s)}function Rx(i){switch(i){case 5126:return ux;case 35664:return fx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return vx;case 5124:case 35670:return Ax;case 35667:case 35671:return xx;case 35668:case 35672:return _x;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return wx;case 36295:return Sx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(i,e){i.uniform1fv(this.addr,e)}function Ix(i,e){let t=pa(e,this.size,2);i.uniform2fv(this.addr,t)}function Bx(i,e){let t=pa(e,this.size,3);i.uniform3fv(this.addr,t)}function Lx(i,e){let t=pa(e,this.size,4);i.uniform4fv(this.addr,t)}function Fx(i,e){let t=pa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nx(i,e){let t=pa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ux(i,e){let t=pa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ox(i,e){i.uniform1iv(this.addr,e)}function zx(i,e){i.uniform2iv(this.addr,e)}function kx(i,e){i.uniform3iv(this.addr,e)}function Gx(i,e){i.uniform4iv(this.addr,e)}function Vx(i,e){i.uniform1uiv(this.addr,e)}function Hx(i,e){i.uniform2uiv(this.addr,e)}function Wx(i,e){i.uniform3uiv(this.addr,e)}function Xx(i,e){i.uniform4uiv(this.addr,e)}function Qx(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nc(pp):a=dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qx(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vp,r[a])}function Yx(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nc(mp):a=Ap;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Zx(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gp,r[a])}function Jx(i){switch(i){case 5126:return Dx;case 35664:return Ix;case 35665:return Bx;case 35666:return Lx;case 35674:return Fx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Ox;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Hx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jx(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function $d(i,e){i.seq.push(e),i.map[e.id]=e}function $x(i,e,t){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$d(t,c===void 0?new wu(o,i,e):new Su(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new bu(o),$d(t,f)),t=f}}}var da=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$x(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kx=37297,jx=0;function e1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jd=new Wt;function t1(i){sn._getMatrix(jd,sn.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(i)){case Xa:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ep(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+e1(i.getShaderSource(e),o)}else return r}function n1(i,e){let t=t1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[Yh]:"Linear",[Zh]:"Reinhard",[Jh]:"Cineon",[$h]:"ACESFilmic",[jh]:"AgX",[eu]:"Neutral",[Kh]:"Custom"};function s1(i,e){let t=i1[e];return t===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new L;function r1(){sn.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function o1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Co(i){return i!==""}function tp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(c1,h1)}function h1(i,e){let t=$t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tu(t)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(u1,f1)}function f1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var d1={[vo]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function p1(i){return d1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[ha]:"ENVMAP_MODE_REFRACTION"};function g1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[qh]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function A1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v1[i.combine]||"ENVMAP_BLENDING_NONE"}function x1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=p1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g1(t),f=A1(t),u=a1(t),d=o1(r),g=s.createProgram(),A,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Co).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Co).join(`
`),p.length>0&&(p+=`
`)):(A=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),p=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?$t.tonemapping_pars_fragment:"",t.toneMapping!==ns?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),a=Tu(a),a=tp(a,t),a=np(a,t),o=Tu(o),o=tp(o,t),o=np(o,t),a=ip(a),o=ip(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+A+a,b=m+p+o,_=Kd(s,s.VERTEX_SHADER,x),E=Kd(s,s.FRAGMENT_SHADER,b);s.attachShader(g,_),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(_)||"",J=s.getShaderInfoLog(E)||"",S=N.trim(),G=V.trim(),j=J.trim(),K=!0,ge=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,E);else{let ee=ep(s,_,"vertex"),he=ep(s,E,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+S+`
`+ee+`
`+he)}else S!==""?Ot("WebGLProgram: Program Info Log:",S):(G===""||j==="")&&(ge=!1);ge&&(R.diagnostics={runnable:K,programLog:S,vertexShader:{log:G,prefix:A},fragmentShader:{log:j,prefix:p}})}s.deleteShader(_),s.deleteShader(E),v=new da(s,g),M=l1(s,g)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,Kx)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=E,this}var _1=0,Eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=_1++,this.code=e,this.usedTimes=0}};function y1(i){return i===Xs||i===So||i===bo}function M1(i,e,t,n,s,r){let a=new Ya,o=new Eu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,O,R,N,V){let J=R.fog,S=N.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=e.get(v.envMap||G,j),ge=u[v.type],ee=n.precision;v.precision!==null&&(ee=n.getMaxPrecision(v.precision),ee!==v.precision&&Ot("WebGLProgram.getParameters:",v.precision,"not supported, using",ee,"instead."));let he=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,ve=he!==void 0?he.length:0,Be=0;S.morphAttributes.position!==void 0&&(Be=1),S.morphAttributes.normal!==void 0&&(Be=2),S.morphAttributes.color!==void 0&&(Be=3);let nt,H,Ie,Ge;if(ge){let He=ss[ge];nt=He.vertexShader,H=He.fragmentShader}else{nt=v.vertexShader,H=v.fragmentShader;let He=o.getVertexShaderStage(v),C=o.getFragmentShaderStage(v);o.update(v,He,C),Ie=He.id,Ge=C.id}let st=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),$e=N.isInstancedMesh===!0,it=N.isBatchedMesh===!0,Qe=!!v.map,Ct=!!v.matcap,xe=!!K,W=xe&&K.isPMREMTexture===!0,se=!!v.aoMap,ae=!!v.lightMap,Ce=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,dt=!!v.displacementMap,je=!!v.emissiveMap,at=!!v.metalnessMap,Le=!!v.roughnessMap,mt=v.anisotropy>0,U=v.clearcoat>0,bt=v.diffuseRoughness>0,gt=v.dispersion>0,At=v.retroreflectivity>0,Ve=v.iridescence>0,Pt=v.sheen>0,ot=v.transmission>0,vt=mt&&!!v.anisotropyMap,P=U&&!!v.clearcoatMap,y=U&&!!v.clearcoatNormalMap,ie=U&&!!v.clearcoatRoughnessMap,Pe=bt&&!!v.diffuseRoughnessMap,_e=Ve&&!!v.iridescenceMap,Xe=Ve&&!!v.iridescenceThicknessMap,Ze=Pt&&!!v.sheenColorMap,me=Pt&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Fe=!!v.specularColorMap,F=!!v.specularIntensityMap,ye=ot&&!!v.transmissionMap,le=ot&&!!v.thicknessMap,qe=!!v.gradientMap,Ne=!!v.alphaMap,De=v.alphaTest>0,pt=!!v.alphaHash,Nt=!!v.extensions,Te=ns;v.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Te=i.toneMapping);let rt=W?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Lt={shaderID:ge,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:H,defines:v.defines,customVertexShaderID:Ie,customFragmentShaderID:Ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ee,batching:it,batchingColor:it&&N._colorsTexture!==null,instancing:$e,instancingColor:$e&&N.instanceColor!==null,instancingMorph:$e&&N.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qe,matcap:Ct,envMap:xe,envMapMode:xe&&K.mapping,envMapPMREM:W,envMapMaxLod:W?rt.length-1:null,envMapSize:W?rt[0].width:null,aoMap:se,lightMap:ae,bumpMap:Ce,normalMap:Ee,displacementMap:dt,emissiveMap:je,normalMapObjectSpace:Ee&&v.normalMapType===_d,normalMapTangentSpace:Ee&&v.normalMapType===lu,packedNormalMap:Ee&&v.normalMapType===lu&&y1(v.normalMap.format),metalnessMap:at,roughnessMap:Le,anisotropy:mt,anisotropyMap:vt,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:ie,diffuseRoughness:bt,diffuseRoughnessMap:Pe,dispersion:gt,retroreflection:At,iridescence:Ve,iridescenceMap:_e,iridescenceThicknessMap:Xe,sheen:Pt,sheenColorMap:Ze,sheenRoughnessMap:me,specularMap:ue,specularColorMap:Fe,specularIntensityMap:F,transmission:ot,transmissionMap:ye,thicknessMap:le,gradientMap:qe,opaque:v.transparent===!1&&v.blending===la&&v.alphaToCoverage===!1,alphaMap:Ne,alphaTest:De,alphaHash:pt,combine:v.combine,mapUv:Qe&&d(v.map.channel),aoMapUv:se&&d(v.aoMap.channel),lightMapUv:ae&&d(v.lightMap.channel),bumpMapUv:Ce&&d(v.bumpMap.channel),normalMapUv:Ee&&d(v.normalMap.channel),displacementMapUv:dt&&d(v.displacementMap.channel),emissiveMapUv:je&&d(v.emissiveMap.channel),metalnessMapUv:at&&d(v.metalnessMap.channel),roughnessMapUv:Le&&d(v.roughnessMap.channel),anisotropyMapUv:vt&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(v.sheenRoughnessMap.channel),specularMapUv:ue&&d(v.specularMap.channel),specularColorMapUv:Fe&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:ye&&d(v.transmissionMap.channel),thicknessMapUv:le&&d(v.thicknessMap.channel),alphaMapUv:Ne&&d(v.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Ee||mt),vertexNormals:!!S.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!S.attributes.uv&&(Qe||Ne),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||S.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Be,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:V.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:Qe&&v.map.isVideoTexture===!0&&sn.getTransfer(v.map.colorSpace)===hn,decodeVideoTextureEmissive:je&&v.emissiveMap.isVideoTexture===!0&&sn.getTransfer(v.emissiveMap.colorSpace)===hn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fn,flipSided:v.side===jn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Nt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&v.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function A(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)M.push(O),M.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(p(M,v),m(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let M=u[v.type],O;if(M){let R=ss[M];O=zd.clone(R.uniforms)}else O=v.uniforms;return O}function b(v,M){let O=h.get(M);return O!==void 0?++O.usedTimes:(O=new x1(i,M,v,s),c.push(O),h.set(M,O)),O}function _(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:x,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:T}}function w1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function S1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ap(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,A,p,m){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:p,group:m},i[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=g,x.materialVariant=a(u),x.groupOrder=A,x.renderOrder=u.renderOrder,x.z=p,x.group=m),e++,x}function l(u,d,g,A,p,m,x){x.reversedDepth===!0&&(p=-p);let b=o(u,d,g,A,p,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(u,d,g,A,p,m){let x=o(u,d,g,A,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||S1),n.length>1&&n.sort(d||rp),s.length>1&&s.sort(d||rp)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function b1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ap,i.set(n,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function T1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Tt};break;case"SpotLight":t={position:new L,direction:new L,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function E1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C1=0;function P1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R1(i){let e=new T1,t=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ht,a=new Ht;function o(c){let h=0,f=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let d=0,g=0,A=0,p=0,m=0,x=0,b=0,_=0,E=0,T=0,v=0,M=0,O=0,R=0;c.sort(P1);for(let V=0,J=c.length;V<J;V++){let S=c[V],G=S.color,j=S.intensity,K=S.distance,ge=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===Xs?ge=S.shadow.map.texture:ge=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=G.r*j,f+=G.g*j,u+=G.b*j;else if(S.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(S.sh.coefficients[ee],j);R++}else if(S.isSunLight){let ee=e.get(S);if(ee.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let he=S.shadow,ve=t.get(S);ve.shadowIntensity=he.intensity,ve.shadowBias=he.bias,ve.shadowNormalBias=he.normalBias,ve.shadowRadius=he.radius,ve.shadowMapSize.copy(he.mapSize).multiply(he.getFrameExtents()),n.sunShadow[g]=ve,n.sunShadowMap[g]=ge;let Be=he.getViewportCount();for(let nt=0;nt<Be;nt++)n.sunShadowMatrix[A+nt]=he.getMatrix(nt),n.sunShadowCascade[A+nt]=he._cascadeData[nt];A+=Be,g++}n.sun[d]=ee,d++}else if(S.isDirectionalLight){let ee=e.get(S);if(ee.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let he=S.shadow,ve=t.get(S);ve.shadowIntensity=he.intensity,ve.shadowBias=he.bias,ve.shadowNormalBias=he.normalBias,ve.shadowRadius=he.radius,ve.shadowMapSize=he.mapSize,n.directionalShadow[p]=ve,n.directionalShadowMap[p]=ge,n.directionalShadowMatrix[p]=S.shadow.matrix,E++}n.directional[p]=ee,p++}else if(S.isSpotLight){let ee=e.get(S);ee.position.setFromMatrixPosition(S.matrixWorld),ee.color.copy(G).multiplyScalar(j),ee.distance=K,ee.coneCos=Math.cos(S.angle),ee.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),ee.decay=S.decay,n.spot[x]=ee;let he=S.shadow;if(S.map&&(n.spotLightMap[M]=S.map,M++,he.updateMatrices(S),S.castShadow&&O++),n.spotLightMatrix[x]=he.matrix,S.castShadow){let ve=t.get(S);ve.shadowIntensity=he.intensity,ve.shadowBias=he.bias,ve.shadowNormalBias=he.normalBias,ve.shadowRadius=he.radius,ve.shadowMapSize=he.mapSize,n.spotShadow[x]=ve,n.spotShadowMap[x]=ge,v++}x++}else if(S.isRectAreaLight){let ee=e.get(S);ee.color.copy(G).multiplyScalar(j),ee.halfWidth.set(S.width*.5,0,0),ee.halfHeight.set(0,S.height*.5,0),n.rectArea[b]=ee,b++}else if(S.isPointLight){let ee=e.get(S);if(ee.color.copy(S.color).multiplyScalar(S.intensity),ee.distance=S.distance,ee.decay=S.decay,S.castShadow){let he=S.shadow,ve=t.get(S);ve.shadowIntensity=he.intensity,ve.shadowBias=he.bias,ve.shadowNormalBias=he.normalBias,ve.shadowRadius=he.radius,ve.shadowMapSize=he.mapSize,ve.shadowCameraNear=he.camera.near,ve.shadowCameraFar=he.camera.far,n.pointShadow[m]=ve,n.pointShadowMap[m]=ge,n.pointShadowMatrix[m]=S.shadow.matrix,T++}n.point[m]=ee,m++}else if(S.isHemisphereLight){let ee=e.get(S);ee.skyColor.copy(S.color).multiplyScalar(j),ee.groundColor.copy(S.groundColor).multiplyScalar(j),n.hemi[_]=ee,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==b||N.hemiLength!==_||N.numSunShadows!==g||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==v||N.numSpotMaps!==M||N.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=R,N.sunLength=d,N.directionalLength=p,N.pointLength=m,N.spotLength=x,N.rectAreaLength=b,N.hemiLength=_,N.numSunShadows=g,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=v,N.numSpotMaps=M,N.numLightProbes=R,n.version=C1++)}function l(c,h){let f=0,u=0,d=0,g=0,A=0,p=0,m=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let _=c[x];if(_.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(_.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let E=n.rectArea[A];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),A++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function op(i){let e=new R1(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new op(i),e.set(s,[o])):r>=a.length?(o=new op(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var I1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
}`,L1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],F1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],lp=new Ht,Eo=new L,Mu=new L;function N1(i,e,t){let n=new lr,s=new ze,r=new ze,a=new Rt,o=new Il,l=new Bl,c={},h=t.maxTextureSize,f={[Ws]:jn,[jn]:Ws,[fn]:fn},u=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:I1,fragmentShader:B1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new zt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let m=this.type;this.render=function(T,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===ed&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vo);let O=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(mr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=m!==this.type;J&&v.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(G=>G.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,G=T.length;S<G;S++){let j=T[S],K=j.shadow;if(K===void 0){Ot("WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ge=K.getFrameExtents();s.multiply(ge),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ge.x),s.x=r.x*ge.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ge.y),s.y=r.y*ge.y,K.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ee,K.map===null||J===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===oa){if(j.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Pn(s.x,s.y,{format:Xs,type:Hi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),K.map.texture.name=j.name+".shadowMap",K.map.depthTexture=new Vi(s.x,s.y,Ri),K.map.depthTexture.name=j.name+".shadowMapDepth",K.map.depthTexture.format=As,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=On,K.map.depthTexture.magFilter=On}else j.isPointLight?(K.map=new Po(s.x),K.map.depthTexture=new eo(s.x,_i)):(K.map=new Pn(s.x,s.y),K.map.depthTexture=new Vi(s.x,s.y,_i)),K.map.depthTexture.name=j.name+".shadowMap",K.map.depthTexture.format=As,this.type===vo?(K.map.depthTexture.compareFunction=ee?cu:To,K.map.depthTexture.minFilter=Cn,K.map.depthTexture.magFilter=Cn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=On,K.map.depthTexture.magFilter=On);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let he=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();j.isPointLight!==!0&&K.updateMatrices(j,M);let ve=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:M.layers;for(let Be=0;Be<he;Be++){let nt=K.getCamera(Be);if(j.isPointLight){let H=K.camera,Ie=K.matrix,Ge=j.distance||H.far;Ge!==H.far&&(H.far=Ge,H.updateProjectionMatrix()),Eo.setFromMatrixPosition(j.matrixWorld),H.position.copy(Eo),Mu.copy(H.position),Mu.add(L1[Be]),H.up.copy(F1[Be]),H.lookAt(Mu),H.updateMatrixWorld(),Ie.makeTranslation(-Eo.x,-Eo.y,-Eo.z),lp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K._frustum.setFromProjectionMatrix(lp,H.coordinateSystem,H.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Be),i.clear();else{Be===0&&(i.setRenderTarget(K.map),i.clear());let H=K.getViewport(Be);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),V.viewport(a)}n=K.getFrustum(Be),_(v,M,nt,j,ve,this.type)}K.isPointLightShadow!==!0&&this.type===oa&&x(K,M),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(O,R,N)};function x(T,v){let M=e.update(A);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Pn(s.x,s.y,{format:Xs,type:Hi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,M,u,A,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,M,d,A,null)}function b(T,v,M,O){let R=null,N=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=R.uuid,J=v.uuid,S=c[V];S===void 0&&(S={},c[V]=S);let G=S[J];G===void 0&&(G=R.clone(),S[J]=G,v.addEventListener("dispose",E)),R=G}if(R.visible=v.visible,R.wireframe=v.wireframe,O===oa?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=i.properties.get(R);V.light=M}return R}function _(T,v,M,O,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===oa)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let S=e.update(T),G=T.material;if(Array.isArray(G)){let j=S.groups;for(let K=0,ge=j.length;K<ge;K++){let ee=j[K],he=G[ee.materialIndex];if(he&&he.visible){let ve=b(T,he,O,N);T.onBeforeShadow(i,T,v,M,S,ve,ee),i.renderBufferDirect(M,null,S,ve,T,ee),T.onAfterShadow(i,T,v,M,S,ve,ee)}}}else if(G.visible){let j=b(T,G,O,N);T.onBeforeShadow(i,T,v,M,S,j,null),i.renderBufferDirect(M,null,S,j,T,null),T.onAfterShadow(i,T,v,M,S,j,null)}}let J=T.children;for(let S=0,G=J.length;S<G;S++)_(J[S],v,M,O,R,N)}function E(T){T.target.removeEventListener("dispose",E);for(let M in c){let O=c[M],R=T.target.uuid;R in O&&(O[R].dispose(),delete O[R])}}}function U1(i,e){function t(){let F=!1,ye=new Rt,le=null,qe=new Rt(0,0,0,0);return{setMask:function(Ne){le!==Ne&&!F&&(i.colorMask(Ne,Ne,Ne,Ne),le=Ne)},setLocked:function(Ne){F=Ne},setClear:function(Ne,De,pt,Nt,Te){Te===!0&&(Ne*=Nt,De*=Nt,pt*=Nt),ye.set(Ne,De,pt,Nt),qe.equals(ye)===!1&&(i.clearColor(Ne,De,pt,Nt),qe.copy(ye))},reset:function(){F=!1,le=null,qe.set(-1,0,0,0)}}}function n(){let F=!1,ye=!1,le=null,qe=null,Ne=null;return{setReversed:function(De){if(ye!==De){let pt=e.get("EXT_clip_control");De?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),ye=De;let Nt=Ne;Ne=null,this.setClear(Nt)}},getReversed:function(){return ye},setTest:function(De){De?Re(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(De){le!==De&&!F&&(i.depthMask(De),le=De)},setFunc:function(De){if(ye&&(De=Dd[De]),qe!==De){switch(De){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qe=De}},setLocked:function(De){F=De},setClear:function(De){Ne!==De&&(Ne=De,ye&&(De=1-De),i.clearDepth(De))},reset:function(){F=!1,le=null,qe=null,Ne=null,ye=!1}}}function s(){let F=!1,ye=null,le=null,qe=null,Ne=null,De=null,pt=null,Nt=null,Te=null;return{setTest:function(rt){F||(rt?Re(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(rt){ye!==rt&&!F&&(i.stencilMask(rt),ye=rt)},setFunc:function(rt,Lt,He){(le!==rt||qe!==Lt||Ne!==He)&&(i.stencilFunc(rt,Lt,He),le=rt,qe=Lt,Ne=He)},setOp:function(rt,Lt,He){(De!==rt||pt!==Lt||Nt!==He)&&(i.stencilOp(rt,Lt,He),De=rt,pt=Lt,Nt=He)},setLocked:function(rt){F=rt},setClear:function(rt){Te!==rt&&(i.clearStencil(rt),Te=rt)},reset:function(){F=!1,ye=null,le=null,qe=null,Ne=null,De=null,pt=null,Nt=null,Te=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],A=null,p=!1,m=null,x=null,b=null,_=null,E=null,T=null,v=null,M=new Tt(0,0,0),O=0,R=!1,N=null,V=null,J=null,S=null,G=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ge=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(ee)[1]),K=ge>=1):ee.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),K=ge>=2);let he=null,ve={},Be=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),H=new Rt().fromArray(Be),Ie=new Rt().fromArray(nt);function Ge(F,ye,le,qe){let Ne=new Uint8Array(4),De=i.createTexture();i.bindTexture(F,De),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<le;pt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,qe,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(ye+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return De}let st={};st[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(Jr),Ce(!1),Ee(Hh),Re(i.CULL_FACE),se(mr);function Re(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function $e(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function it(F,ye){return u[F]!==ye?(i.bindFramebuffer(F,ye),u[F]=ye,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Qe(F,ye){let le=g,qe=!1;if(F){le=d.get(ye),le===void 0&&(le=[],d.set(ye,le));let Ne=F.textures;if(le.length!==Ne.length||le[0]!==i.COLOR_ATTACHMENT0){for(let De=0,pt=Ne.length;De<pt;De++)le[De]=i.COLOR_ATTACHMENT0+De;le.length=Ne.length,qe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,qe=!0);qe&&i.drawBuffers(le)}function Ct(F){return A!==F?(i.useProgram(F),A=F,!0):!1}let xe={[vr]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};xe[Xl]=i.MIN,xe[id]=i.MAX;let W={[sd]:i.ZERO,[ws]:i.ONE,[rd]:i.SRC_COLOR,[Qh]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[Ao]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function se(F,ye,le,qe,Ne,De,pt,Nt,Te,rt){if(F===mr){p===!0&&($e(i.BLEND),p=!1);return}if(p===!1&&(Re(i.BLEND),p=!0),F!==gr){if(F!==m||rt!==R){if((x!==vr||E!==vr)&&(i.blendEquation(i.FUNC_ADD),x=vr,E=vr),rt)switch(F){case la:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",F);break}else switch(F){case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",F);break}b=null,_=null,T=null,v=null,M.set(0,0,0),O=0,m=F,R=rt}return}Ne=Ne||ye,De=De||le,pt=pt||qe,(ye!==x||Ne!==E)&&(i.blendEquationSeparate(xe[ye],xe[Ne]),x=ye,E=Ne),(le!==b||qe!==_||De!==T||pt!==v)&&(i.blendFuncSeparate(W[le],W[qe],W[De],W[pt]),b=le,_=qe,T=De,v=pt),(Nt.equals(M)===!1||Te!==O)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Te),M.copy(Nt),O=Te),m=F,R=!1}function ae(F,ye){F.side===fn?$e(i.CULL_FACE):Re(i.CULL_FACE);let le=F.side===jn;ye&&(le=!le),Ce(le),F.blending===la&&F.transparent===!1?se(mr):se(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let qe=F.stencilWrite;o.setTest(qe),qe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),je(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function Ee(F){F!==Kf?(Re(i.CULL_FACE),F!==V&&(F===Hh?i.cullFace(i.BACK):F===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),V=F}function dt(F){F!==J&&(K&&i.lineWidth(F),J=F)}function je(F,ye,le){F?(Re(i.POLYGON_OFFSET_FILL),(S!==ye||G!==le)&&(S=ye,G=le,a.getReversed()&&(ye=-ye,le=-le),i.polygonOffset(ye,le))):$e(i.POLYGON_OFFSET_FILL)}function at(F){F?Re(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function Le(F){F===void 0&&(F=i.TEXTURE0+j-1),he!==F&&(i.activeTexture(F),he=F)}function mt(F,ye,le){le===void 0&&(he===null?le=i.TEXTURE0+j-1:le=he);let qe=ve[le];qe===void 0&&(qe={type:void 0,texture:void 0},ve[le]=qe),(qe.type!==F||qe.texture!==ye)&&(he!==le&&(i.activeTexture(le),he=le),i.bindTexture(F,ye||st[F]),qe.type=F,qe.texture=ye)}function U(){let F=ve[he];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function At(){try{i.texSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function vt(){try{i.texStorage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function P(){try{i.texStorage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function y(){try{i.texImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ie(){try{i.texImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Pe(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function _e(F,ye){f[F]!==ye&&(i.pixelStorei(F,ye),f[F]=ye)}function Xe(F){H.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),H.copy(F))}function Ze(F){Ie.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ie.copy(F))}function me(F,ye){let le=c.get(ye);le===void 0&&(le=new WeakMap,c.set(ye,le));let qe=le.get(F);qe===void 0&&(qe=i.getUniformBlockIndex(ye,F.name),i.uniformBlockBinding(ye,qe,qe),le.set(F,qe))}function ue(F,ye,le){let Ne=c.get(ye).get(F);l[Ne]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,le),l[Ne]=le)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},he=null,ve={},u={},l={},d=new WeakMap,g=[],A=null,p=!1,m=null,x=null,b=null,_=null,E=null,T=null,v=null,M=new Tt(0,0,0),O=0,R=!1,N=null,V=null,J=null,S=null,G=null,H.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:$e,bindFramebuffer:it,drawBuffers:Qe,useProgram:Ct,setBlending:se,setMaterial:ae,setFlipSided:Ce,setCullFace:Ee,setLineWidth:dt,setPolygonOffset:je,setScissorTest:at,activeTexture:Le,bindTexture:mt,unbindTexture:U,compressedTexImage2D:bt,compressedTexImage3D:gt,texImage2D:y,texImage3D:ie,pixelStorei:_e,getParameter:Pe,updateUBOMapping:me,uniformBlockBinding:ue,texStorage2D:vt,texStorage3D:P,texSubImage2D:At,texSubImage3D:Ve,compressedTexSubImage2D:Pt,compressedTexSubImage3D:ot,scissor:Xe,viewport:Ze,reset:Fe}}function O1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,A=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,y){return p?new OffscreenCanvas(P,y):$r("canvas")}function x(P,y,ie){let Pe=1,_e=vt(P);if((_e.width>ie||_e.height>ie)&&(Pe=ie/Math.max(_e.width,_e.height)),Pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Xe=Math.floor(Pe*_e.width),Ze=Math.floor(Pe*_e.height);u===void 0&&(u=m(Xe,Ze));let me=y?m(Xe,Ze):u;return me.width=Xe,me.height=Ze,me.getContext("2d").drawImage(P,0,0,Xe,Ze),Ot("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Xe+"x"+Ze+")."),me}else return"data"in P&&Ot("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),P;return P}function b(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,y,ie,Pe,_e,Xe=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ze;Pe&&(Ze=e.get("EXT_texture_norm16"),Ze||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=y;if(y===i.RED&&(ie===i.FLOAT&&(me=i.R32F),ie===i.HALF_FLOAT&&(me=i.R16F),ie===i.UNSIGNED_BYTE&&(me=i.R8),ie===i.UNSIGNED_SHORT&&Ze&&(me=Ze.R16_EXT),ie===i.SHORT&&Ze&&(me=Ze.R16_SNORM_EXT)),y===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.R8UI),ie===i.UNSIGNED_SHORT&&(me=i.R16UI),ie===i.UNSIGNED_INT&&(me=i.R32UI),ie===i.BYTE&&(me=i.R8I),ie===i.SHORT&&(me=i.R16I),ie===i.INT&&(me=i.R32I)),y===i.RG&&(ie===i.FLOAT&&(me=i.RG32F),ie===i.HALF_FLOAT&&(me=i.RG16F),ie===i.UNSIGNED_BYTE&&(me=i.RG8),ie===i.UNSIGNED_SHORT&&Ze&&(me=Ze.RG16_EXT),ie===i.SHORT&&Ze&&(me=Ze.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.RG8UI),ie===i.UNSIGNED_SHORT&&(me=i.RG16UI),ie===i.UNSIGNED_INT&&(me=i.RG32UI),ie===i.BYTE&&(me=i.RG8I),ie===i.SHORT&&(me=i.RG16I),ie===i.INT&&(me=i.RG32I)),y===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(me=i.RGB16UI),ie===i.UNSIGNED_INT&&(me=i.RGB32UI),ie===i.BYTE&&(me=i.RGB8I),ie===i.SHORT&&(me=i.RGB16I),ie===i.INT&&(me=i.RGB32I)),y===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),ie===i.UNSIGNED_INT&&(me=i.RGBA32UI),ie===i.BYTE&&(me=i.RGBA8I),ie===i.SHORT&&(me=i.RGBA16I),ie===i.INT&&(me=i.RGBA32I)),y===i.RGB&&(ie===i.UNSIGNED_SHORT&&Ze&&(me=Ze.RGB16_EXT),ie===i.SHORT&&Ze&&(me=Ze.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),y===i.RGBA){let ue=Xe?Xa:sn.getTransfer(_e);ie===i.FLOAT&&(me=i.RGBA32F),ie===i.HALF_FLOAT&&(me=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(me=ue===hn?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&Ze&&(me=Ze.RGBA16_EXT),ie===i.SHORT&&Ze&&(me=Ze.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function v(P,y){let ie;return P?y===null||y===_i||y===xr?ie=i.DEPTH24_STENCIL8:y===Ri?ie=i.DEPTH32F_STENCIL8:y===ua&&(ie=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===_i||y===xr?ie=i.DEPTH_COMPONENT24:y===Ri?ie=i.DEPTH_COMPONENT32F:y===ua&&(ie=i.DEPTH_COMPONENT16),ie}function M(P,y){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==On&&P.minFilter!==Cn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function O(P){let y=new WeakRef(P);n.get(P).__ref=y,g.add(y),A.register(P,y,y)}function R(P){let y=n.get(P).__ref;y!==void 0&&(g.delete(y),A.unregister(y))}function N(P){J(P.target)}function V(P){S(P.target)}function J(P){P.removeEventListener("dispose",N),R(P),j(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function S(P){P.removeEventListener("dispose",V),R(P),ge(P)}function G(){for(let P of g){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?S(y):J(y))}g.clear(),f.clear()}function j(P){let y=n.get(P);if(y.__webglInit===void 0)return;let ie=P.source,Pe=d.get(ie);if(Pe){let _e=Pe[y.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&K(P),Object.keys(Pe).length===0&&d.delete(ie)}n.remove(P)}function K(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let ie=P.source,Pe=d.get(ie);delete Pe[y.__cacheKey],a.memory.textures--}function ge(P){let y=n.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let ie=P.depthTexture;if(ie&&ie.renderTarget===P&&J(ie),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(y.__webglFramebuffer[_e]))for(let Xe=0;Xe<y.__webglFramebuffer[_e].length;Xe++)i.deleteFramebuffer(y.__webglFramebuffer[_e][Xe]);else i.deleteFramebuffer(y.__webglFramebuffer[_e]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[_e])}else{if(Array.isArray(y.__webglFramebuffer))for(let _e=0;_e<y.__webglFramebuffer.length;_e++)i.deleteFramebuffer(y.__webglFramebuffer[_e]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let _e=0;_e<y.__webglColorRenderbuffer.length;_e++)y.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[_e]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Pe=P.textures;for(let _e=0,Xe=Pe.length;_e<Xe;_e++){let Ze=n.get(Pe[_e]);Ze.__webglTexture&&(i.deleteTexture(Ze.__webglTexture),a.memory.textures--),n.remove(Pe[_e])}n.remove(P)}let ee=0;function he(){ee=0}function ve(){return ee}function Be(P){ee=P}function nt(){let P=ee;return P>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,P}function H(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function Ie(P,y){let ie=n.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ie.__version!==P.version){let Pe=P.image;if(Pe===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Pe.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(ie,P,y);return}}else P.isExternalTexture&&(ie.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+y)}function Ge(P,y){let ie=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){ae(ie,P,y);return}else P.isExternalTexture&&(ie.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+y)}function st(P,y){let ie=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){ae(ie,P,y);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+y)}function Re(P,y){let ie=n.get(P);if(P.version>0&&ie.__version!==P.version){Ce(ie,P,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+y)}let $e={[Os]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[ar]:i.MIRRORED_REPEAT},it={[On]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Qe={[Md]:i.NEVER,[hu]:i.ALWAYS,[wd]:i.LESS,[To]:i.LEQUAL,[Sd]:i.EQUAL,[cu]:i.GEQUAL,[bd]:i.GREATER,[Td]:i.NOTEQUAL};function Ct(P,y){if(y.type===Ri&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Cn||y.magFilter===Yl||y.magFilter===xo||y.magFilter===ei||y.minFilter===Cn||y.minFilter===Yl||y.minFilter===xo||y.minFilter===ei)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$e[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$e[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$e[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[y.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[y.minFilter]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Qe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===On||y.minFilter!==xo&&y.minFilter!==ei||y.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xe(P,y){let ie=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",N),O(y));let Pe=y.source,_e=d.get(Pe);_e===void 0&&(_e={},d.set(Pe,_e));let Xe=H(y);if(Xe!==P.__cacheKey){_e[Xe]===void 0&&(_e[Xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),_e[Xe].usedTimes++;let Ze=_e[P.__cacheKey];Ze!==void 0&&(_e[P.__cacheKey].usedTimes--,Ze.usedTimes===0&&K(y)),P.__cacheKey=Xe,P.__webglTexture=_e[Xe].texture}return ie}function W(P,y,ie){return Math.floor(Math.floor(P/ie)/y)}function se(P,y,ie,Pe){let Xe=P.updateRanges;if(Xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,ie,Pe,y.data);else{Xe.sort((F,ye)=>F.start-ye.start);let Ze=0;for(let F=1;F<Xe.length;F++){let ye=Xe[Ze],le=Xe[F],qe=ye.start+ye.count,Ne=W(le.start,y.width,4),De=W(ye.start,y.width,4);le.start<=qe+1&&Ne===De&&W(le.start+le.count-1,y.width,4)===Ne?ye.count=Math.max(ye.count,le.start+le.count-ye.start):(++Ze,Xe[Ze]=le)}Xe.length=Ze+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let F=0,ye=Xe.length;F<ye;F++){let le=Xe[F],qe=Math.floor(le.start/4),Ne=Math.ceil(le.count/4),De=qe%y.width,pt=Math.floor(qe/y.width),Nt=Ne,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,pt),t.texSubImage2D(i.TEXTURE_2D,0,De,pt,Nt,Te,ie,Pe,y.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function ae(P,y,ie){let Pe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Pe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Pe=i.TEXTURE_3D);let _e=xe(P,y),Xe=y.source;t.bindTexture(Pe,P.__webglTexture,i.TEXTURE0+ie);let Ze=n.get(Xe);if(Xe.version!==Ze.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Te=sn.getPrimaries(sn.workingColorSpace),rt=y.colorSpace===bs?null:sn.getPrimaries(y.colorSpace),Lt=y.colorSpace===bs||Te===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ue=x(y.image,!1,s.maxTextureSize);ue=ot(y,ue);let Fe=r.convert(y.format,y.colorSpace),F=r.convert(y.type),ye=T(y.internalFormat,Fe,F,y.normalized,y.colorSpace,y.isVideoTexture);Ct(Pe,y);let le,qe=y.mipmaps,Ne=y.isVideoTexture!==!0,De=Ze.__version===void 0||_e===!0,pt=Xe.dataReady,Nt=M(y,ue);if(y.isDepthTexture)ye=v(y.format===Ss,y.type),De&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,ye,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,ye,ue.width,ue.height,0,Fe,F,null));else if(y.isDataTexture)if(qe.length>0){Ne&&De&&t.texStorage2D(i.TEXTURE_2D,Nt,ye,qe[0].width,qe[0].height);for(let Te=0,rt=qe.length;Te<rt;Te++)le=qe[Te],Ne?pt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Fe,F,le.data):t.texImage2D(i.TEXTURE_2D,Te,ye,le.width,le.height,0,Fe,F,le.data);y.generateMipmaps=!1}else Ne?(De&&t.texStorage2D(i.TEXTURE_2D,Nt,ye,ue.width,ue.height),pt&&se(y,ue,Fe,F)):t.texImage2D(i.TEXTURE_2D,0,ye,ue.width,ue.height,0,Fe,F,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ne&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ye,qe[0].width,qe[0].height,ue.depth);for(let Te=0,rt=qe.length;Te<rt;Te++)if(le=qe[Te],y.format!==Wi)if(Fe!==null)if(Ne){if(pt)if(y.layerUpdates.size>0){let Lt=_u(le.width,le.height,y.format,y.type);for(let He of y.layerUpdates){let C=le.data.subarray(He*Lt/le.data.BYTES_PER_ELEMENT,(He+1)*Lt/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,He,le.width,le.height,1,Fe,C)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,ue.depth,Fe,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,ye,le.width,le.height,ue.depth,0,le.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?pt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,ue.depth,Fe,F,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,ye,le.width,le.height,ue.depth,0,Fe,F,le.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ne&&De&&t.texStorage2D(i.TEXTURE_2D,Nt,ye,qe[0].width,qe[0].height);for(let Te=0,rt=qe.length;Te<rt;Te++)le=qe[Te],y.format!==Wi?Fe!==null?Ne?pt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Fe,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,ye,le.width,le.height,0,le.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?pt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Fe,F,le.data):t.texImage2D(i.TEXTURE_2D,Te,ye,le.width,le.height,0,Fe,F,le.data)}else if(y.isDataArrayTexture)if(Ne){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ye,ue.width,ue.height,ue.depth),pt)if(y.layerUpdates.size>0){let Te=_u(ue.width,ue.height,y.format,y.type);for(let rt of y.layerUpdates){let Lt=ue.data.subarray(rt*Te/ue.data.BYTES_PER_ELEMENT,(rt+1)*Te/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ue.width,ue.height,1,Fe,F,Lt)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Fe,F,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,ue.width,ue.height,ue.depth,0,Fe,F,ue.data);else if(y.isData3DTexture)Ne?(De&&t.texStorage3D(i.TEXTURE_3D,Nt,ye,ue.width,ue.height,ue.depth),pt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Fe,F,ue.data)):t.texImage3D(i.TEXTURE_3D,0,ye,ue.width,ue.height,ue.depth,0,Fe,F,ue.data);else if(y.isFramebufferTexture){if(De)if(Ne)t.texStorage2D(i.TEXTURE_2D,Nt,ye,ue.width,ue.height);else{let Te=ue.width,rt=ue.height;for(let Lt=0;Lt<Nt;Lt++)t.texImage2D(i.TEXTURE_2D,Lt,ye,Te,rt,0,Fe,F,null),Te>>=1,rt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),ue.parentNode!==Te){Te.appendChild(ue),f.add(y),Te.onpaint=rt=>{let Lt=rt.changedElements;for(let He of f)Lt.includes(He.image)&&(He.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{let Lt=i.RGBA,He=i.RGBA,C=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Lt,He,C,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Ne&&De){let Te=vt(qe[0]);t.texStorage2D(i.TEXTURE_2D,Nt,ye,Te.width,Te.height)}for(let Te=0,rt=qe.length;Te<rt;Te++)le=qe[Te],Ne?pt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Fe,F,le):t.texImage2D(i.TEXTURE_2D,Te,ye,Fe,F,le);y.generateMipmaps=!1}else if(Ne){if(De){let Te=vt(ue);t.texStorage2D(i.TEXTURE_2D,Nt,ye,Te.width,Te.height)}pt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,F,ue)}else t.texImage2D(i.TEXTURE_2D,0,ye,Fe,F,ue);b(y)&&y.mipmapsAutoUpdate===!0&&_(Pe),Ze.__version=Xe.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Ce(P,y,ie){if(y.image.length!==6)return;let Pe=xe(P,y),_e=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+ie);let Xe=n.get(_e);if(_e.version!==Xe.__version||Pe===!0){t.activeTexture(i.TEXTURE0+ie);let Ze=sn.getPrimaries(sn.workingColorSpace),me=y.colorSpace===bs?null:sn.getPrimaries(y.colorSpace),ue=y.colorSpace===bs||Ze===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Fe=y.isCompressedTexture||y.image[0].isCompressedTexture,F=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let He=0;He<6;He++)!Fe&&!F?ye[He]=x(y.image[He],!0,s.maxCubemapSize):ye[He]=F?y.image[He].image:y.image[He],ye[He]=ot(y,ye[He]);let le=ye[0],qe=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type),De=T(y.internalFormat,qe,Ne,y.normalized,y.colorSpace),pt=y.isVideoTexture!==!0,Nt=Xe.__version===void 0||Pe===!0,Te=_e.dataReady,rt=M(y,le);Ct(i.TEXTURE_CUBE_MAP,y);let Lt;if(y.isDepthTexture){if(De=v(y.format===Ss,y.type),Nt)if(pt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,le.width,le.height);else for(let He=0;He<6;He++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,le.width,le.height,0,qe,Ne,null)}else if(Fe){pt&&Nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,De,le.width,le.height);for(let He=0;He<6;He++){Lt=ye[He].mipmaps;for(let C=0;C<Lt.length;C++){let pe=Lt[C];y.format!==Wi?qe!==null?pt?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,C,0,0,pe.width,pe.height,qe,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,C,De,pe.width,pe.height,0,pe.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,C,0,0,pe.width,pe.height,qe,Ne,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,C,De,pe.width,pe.height,0,qe,Ne,pe.data)}}}else{if(Lt=y.mipmaps,pt&&Nt){Lt.length>0&&rt++;let He=vt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,De,He.width,He.height)}for(let He=0;He<6;He++)if(F){pt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ye[He].width,ye[He].height,qe,Ne,ye[He].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,ye[He].width,ye[He].height,0,qe,Ne,ye[He].data);for(let C=0;C<Lt.length;C++){let ne=Lt[C].image[He].image;pt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,C+1,0,0,ne.width,ne.height,qe,Ne,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,C+1,De,ne.width,ne.height,0,qe,Ne,ne.data)}}else{pt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,qe,Ne,ye[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,qe,Ne,ye[He]);for(let C=0;C<Lt.length;C++){let pe=Lt[C];pt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,C+1,0,0,qe,Ne,pe.image[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,C+1,De,qe,Ne,pe.image[He])}}}b(y)&&y.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Xe.__version=_e.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Ee(P,y,ie,Pe,_e,Xe){let Ze=r.convert(ie.format,ie.colorSpace),me=r.convert(ie.type),ue=T(ie.internalFormat,Ze,me,ie.normalized,ie.colorSpace),Fe=n.get(y),F=n.get(ie);if(F.__renderTarget=y,!Fe.__hasExternalTextures){let ye=Math.max(1,y.width>>Xe),le=Math.max(1,y.height>>Xe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Xe,ue,ye,le,y.depth,0,Ze,me,null):t.texImage2D(_e,Xe,ue,ye,le,0,Ze,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ve(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,_e,F.__webglTexture,0,At(y)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pe,_e,F.__webglTexture,Xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(P,y,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let Pe=y.depthTexture,_e=Pe&&Pe.isDepthTexture?Pe.type:null,Xe=v(y.stencilBuffer,_e),Ze=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(y),Xe,y.width,y.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(y),Xe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ze,i.RENDERBUFFER,P)}else{let Pe=y.textures;for(let _e=0;_e<Pe.length;_e++){let Xe=Pe[_e],Ze=r.convert(Xe.format,Xe.colorSpace),me=r.convert(Xe.type),ue=T(Xe.internalFormat,Ze,me,Xe.normalized,Xe.colorSpace);Ve(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(y),ue,y.width,y.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(y),ue,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ue,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(P,y,ie){let Pe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(y.depthTexture);_e.__renderTarget=y;let Xe=Pe?y.depthTexture.image[0]:y.depthTexture.image;(!_e.__webglTexture||Xe.width!==y.width||Xe.height!==y.height)&&(Xe.width=y.width,Xe.height=y.height,y.depthTexture.needsUpdate=!0),Pe?Re(y.depthTexture,0):Ie(y.depthTexture,0);let Ze=_e.__webglTexture,me=At(y),ue=Pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,Fe=y.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===As)Ve(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ue,Ze,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ue,Ze,0);else if(y.depthTexture.format===Ss)Ve(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ue,Ze,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ue,Ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(P){let y=n.get(P),ie=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let Pe=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Pe){let _e=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Pe.removeEventListener("dispose",_e)};Pe.addEventListener("dispose",_e),y.__depthDisposeCallback=_e}y.__boundDepthTexture=Pe}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(ie)for(let Pe=0;Pe<6;Pe++)je(y.__webglFramebuffer[Pe],P,Pe);else P.texture.mipmaps.length>0?je(y.__webglFramebuffer[0],P,0):je(y.__webglFramebuffer,P,0);else if(ie){y.__webglDepthbuffer=[];for(let Pe=0;Pe<6;Pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Pe]),y.__webglDepthbuffer[Pe]===void 0)y.__webglDepthbuffer[Pe]=i.createRenderbuffer(),dt(y.__webglDepthbuffer[Pe],P,!1);else{let _e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=y.__webglDepthbuffer[Pe];i.bindRenderbuffer(i.RENDERBUFFER,Xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Xe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),dt(y.__webglDepthbuffer,P,!1);else{let _e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,y,ie){let Pe=n.get(P);y!==void 0&&Ee(Pe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&at(P)}function mt(P){let y=P.texture,ie=n.get(P),Pe=n.get(y);P.addEventListener("dispose",V),O(P);let _e=P.textures,Xe=P.isWebGLCubeRenderTarget===!0,Ze=_e.length>1;if(Ze||(Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture()),Pe.__version=y.version,a.memory.textures++),Xe){ie.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps.length>0){ie.__webglFramebuffer[me]=[];for(let ue=0;ue<y.mipmaps.length;ue++)ie.__webglFramebuffer[me][ue]=i.createFramebuffer()}else ie.__webglFramebuffer[me]=i.createFramebuffer()}else{if(y.mipmaps.length>0){ie.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)ie.__webglFramebuffer[me]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Ze)for(let me=0,ue=_e.length;me<ue;me++){let Fe=n.get(_e[me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ve(P)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let me=0;me<_e.length;me++){let ue=_e[me];ie.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[me]);let Fe=r.convert(ue.format,ue.colorSpace),F=r.convert(ue.type),ye=T(ue.internalFormat,Fe,F,ue.normalized,ue.colorSpace,P.isXRRenderTarget===!0),le=At(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,ye,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ie.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(ie.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Xe){t.bindTexture(i.TEXTURE_CUBE_MAP,Pe.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)Ee(ie.__webglFramebuffer[me][ue],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ue);else Ee(ie.__webglFramebuffer[me],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);b(y)?_(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Ze){for(let me=0,ue=_e.length;me<ue;me++){let Fe=_e[me],F=n.get(Fe),ye=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,F.__webglTexture),Ct(ye,Fe),Ee(ie.__webglFramebuffer,P,Fe,i.COLOR_ATTACHMENT0+me,ye,0),b(Fe)&&_(ye)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Pe.__webglTexture),Ct(me,y),y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)Ee(ie.__webglFramebuffer[ue],P,y,i.COLOR_ATTACHMENT0,me,ue);else Ee(ie.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,me,0);b(y)?_(me):y.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&at(P)}function U(P){let y=P.textures;for(let ie=0,Pe=y.length;ie<Pe;ie++){let _e=y[ie];if(b(_e)&&_e.mipmapsAutoUpdate===!0){let Xe=E(P),Ze=n.get(_e).__webglTexture;t.bindTexture(Xe,Ze),_(Xe),t.unbindTexture()}}}let bt=[];function gt(P){if(P.samples>0){if(Ve(P)===!1){let y=P.textures,ie=P.width,Pe=P.height,_e=i.COLOR_BUFFER_BIT,Xe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ze=n.get(P),me=y.length>1;if(me)for(let Fe=0;Fe<y.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Fe=0;Fe<y.length;Fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[Fe]);let F=n.get(y[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,ie,Pe,0,0,ie,Pe,_e,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+Fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bt.push(Xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Fe=0;Fe<y.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[Fe]);let F=n.get(y[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function At(P){return Math.min(s.maxSamples,P.samples)}function Ve(P){let y=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pt(P){let y=a.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function ot(P,y){let ie=P.colorSpace,Pe=P.format,_e=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ie!==Wa&&ie!==bs&&(sn.getTransfer(ie)===hn?(Pe!==Wi||_e!==xi)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",ie)),y}function vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=he,this.getTextureUnits=ve,this.setTextureUnits=Be,this.setTexture2D=Ie,this.setTexture2DArray=Ge,this.setTexture3D=st,this.setTextureCube=Re,this.rebindTextures=Le,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Ve,this.dispose=G}function z1(i,e){function t(n,s=bs){let r,a=sn.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===ua)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Ri)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===ou)return i.RGB;if(n===Wi)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===fa)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===_o||n===yo||n===Mo||n===wo)if(a===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===So||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===So)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===Ac||n===xc||n===_c||n===yc||n===Mc||n===wc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Tc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return a===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===bo||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new to(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:k1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends $i{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,A=typeof XRWebGLBinding<"u",p=new Pu,m={},x=t.getContextAttributes(),b=null,_=null,E=[],T=[],v=new ze,M=null,O=null,R=new qn;R.viewport=new Rt;let N=new qn;N.viewport=new Rt;let V=[R,N],J=new Wl,S=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Ie=E[H];return Ie===void 0&&(Ie=new ta,E[H]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(H){let Ie=E[H];return Ie===void 0&&(Ie=new ta,E[H]=Ie),Ie.getGripSpace()},this.getHand=function(H){let Ie=E[H];return Ie===void 0&&(Ie=new ta,E[H]=Ie),Ie.getHandSpace()};function j(H){let Ie=T.indexOf(H.inputSource);if(Ie===-1)return;let Ge=E[Ie];Ge!==void 0&&(Ge.update(H.inputSource,H.frame,c||a),Ge.dispatchEvent({type:H.type,data:H.inputSource}))}function K(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ge);for(let H=0;H<E.length;H++){let Ie=T[H];Ie!==null&&(T[H]=null,E[H].disconnect(Ie))}S=null,G=null,p.reset();for(let H in m)delete m[H];if(e.setRenderTarget(b),d=null,u=null,f=null,s=null,_=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),O!==null){let H=O.camera;H.fov=O.fov,H.zoom=O.zoom,H.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ge),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,st=null,Re=null;x.depth&&(Re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=x.stencil?Ss:As,st=x.stencil?xr:_i);let $e={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Pn(u.textureWidth,u.textureHeight,{format:Wi,type:xi,depthTexture:new Vi(u.textureWidth,u.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ge={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ge(H){for(let Ie=0;Ie<H.removed.length;Ie++){let Ge=H.removed[Ie],st=T.indexOf(Ge);st>=0&&(T[st]=null,E[st].disconnect(Ge))}for(let Ie=0;Ie<H.added.length;Ie++){let Ge=H.added[Ie],st=T.indexOf(Ge);if(st===-1){for(let $e=0;$e<E.length;$e++)if($e>=T.length){T.push(Ge),st=$e;break}else if(T[$e]===null){T[$e]=Ge,st=$e;break}if(st===-1)break}let Re=E[st];Re&&Re.connect(Ge)}}function ee(H,Ie){Ie===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Ie.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Ie=H.near,Ge=H.far;p.texture!==null&&(p.depthNear>0&&(Ie=p.depthNear),p.depthFar>0&&(Ge=p.depthFar)),J.near=N.near=R.near=Ie,J.far=N.far=R.far=Ge,(S!==J.near||G!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),S=J.near,G=J.far),J.layers.mask=H.layers.mask|6,R.layers.mask=J.layers.mask&-5,N.layers.mask=J.layers.mask&-3;let st=H.parent,Re=J.cameras;ee(J,st);for(let $e=0;$e<Re.length;$e++)ee(Re[$e],st);J.projectionMatrix.copy(R.projectionMatrix),J.projectionMatrixInverse.copy(R.projectionMatrixInverse),O===null&&H.isPerspectiveCamera&&(O={camera:H,fov:H.fov,zoom:H.zoom}),he(H,J,st)};function he(H,Ie,Ge){Ge===null?H.matrix.copy(Ie.matrixWorld):(H.matrix.copy(Ge.matrixWorld),H.matrix.invert(),H.matrix.multiply(Ie.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Ie.projectionMatrix),H.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=jr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(H){return m[H]};let ve=null;function Be(H,Ie){if(h=Ie.getViewerPose(c||a),g=Ie,h!==null){let Ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let st=!1;Ge.length!==J.cameras.length&&(J.cameras.length=0,st=!0);for(let Qe=0;Qe<Ge.length;Qe++){let Ct=Ge[Qe],xe=null;if(d!==null)xe=d.getViewport(Ct);else{let se=f.getViewSubImage(u,Ct);xe=se.viewport,Qe===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let W=V[Qe];W===void 0&&(W=new qn,W.layers.enable(Qe),W.viewport=new Rt,V[Qe]=W),W.matrix.fromArray(Ct.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Ct.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(xe.x,xe.y,xe.width,xe.height),Qe===0&&(J.matrix.copy(W.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),st===!0&&J.cameras.push(W)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let Qe=f.getDepthInformation(Ge[0]);Qe&&Qe.isValid&&Qe.texture&&p.init(Qe,s.renderState)}if(Re&&Re.includes("camera-access")&&A){e.state.unbindTexture(),f=n.getBinding();for(let Qe=0;Qe<Ge.length;Qe++){let Ct=Ge[Qe].camera;if(Ct){let xe=m[Ct];xe||(xe=new to,m[Ct]=xe);let W=f.getCameraImage(Ct);xe.sourceTexture=W}}}}for(let Ge=0;Ge<E.length;Ge++){let st=T[Ge],Re=E[Ge];st!==null&&Re!==void 0&&Re.update(st,Ie,c||a)}ve&&ve(H,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),g=null}let nt=new cp;nt.setAnimationLoop(Be),this.setAnimationLoop=function(H){ve=H},this.dispose=function(){}}},V1=new Ht,xp=new Wt;xp.set(-1,0,0,0,1,0,0,0,1);function H1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),A(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===jn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===jn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),b=x.envMap,_=x.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function A(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W1(i,e,t,n){let s={},r={};function a(x,b){let _=b.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,b){let _=s[x.id];_===void 0&&(g(x),_=l(x),s[x.id]=_,x.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(x,E);let T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let b=i.createBuffer(),_=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],_=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,v=_.length;T<v;T++){let M=_[T];if(Array.isArray(M))for(let O=0,R=M.length;O<R;O++)h(M[O],T,O,E);else h(M,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,_,E){if(u(x,b,_,E)===!0){let T=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let O=0;O<v.length;O++){let R=v[O],N=A(R,!0);f(R,x.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function f(x,b,_){typeof x=="number"||typeof x=="boolean"?b[_]=x:x.isMatrix3?(b[_]=x.elements[0],b[_+1]=x.elements[1],b[_+2]=x.elements[2],b[_+3]=0,b[_+4]=x.elements[3],b[_+5]=x.elements[4],b[_+6]=x.elements[5],b[_+7]=0,b[_+8]=x.elements[6],b[_+9]=x.elements[7],b[_+10]=x.elements[8],b[_+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-_),_):x.toArray(b,_)}function u(x,b,_,E){let T=x.value,v=b+"_"+_;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let M=E[v],O=!1;for(let R=0;R<T.length;R++)d(T[R],M,R)===!0&&(O=!0);return O}return d(T,E,v)}function d(x,b,_){if(b[_]===void 0)return typeof x=="number"||typeof x=="boolean"?b[_]=x:ArrayBuffer.isView(x)?b[_]=x.slice():b[_]=x.clone(),!0;{let E=b[_];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let b=x.uniforms,_=0,E=16;for(let v=0,M=b.length;v<M;v++){let O=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,N=O.length;R<N;R++){let V=O[R],J=Array.isArray(V.value)?V.value:[V.value],S=Array.isArray(b[v])||Array.isArray(V.value),G=_;for(let K=0,ge=J.length;K<ge;K++){let ee=J[K],he=A(ee,S),ve=_%E,Be=ve%he.boundary,nt=ve+Be;_+=Be,nt!==0&&E-nt<he.storage&&(_+=E-nt),K===0&&(G=_),_+=he.storage}let j=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new j((_-G)/Float32Array.BYTES_PER_ELEMENT),V.__offset=G}}let T=_%E;return T>0&&(_+=E-T),x.__size=_,x.__cache={},this}function A(x,b){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(x){let b=x.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function Q1(){return is===null&&(is=new ji(X1,16,16,Xs,Hi),is.name="DFG_LUT",is.minFilter=Cn,is.magFilter=Cn,is.wrapS=Ji,is.wrapT=Ji,is.generateMipmaps=!1,is.needsUpdate=!0),is}var Lc=class{constructor(e={}){let{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=xi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let A=d,p=new Set([ec,jl,Kl]),m=new Set([xi,_i,ua,xr,Jl,$l]),x=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,T=null,v=[],M=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,V=null,J=null,S=null,G=null;this._outputColorSpace=gn;let j=0,K=0,ge=null,ee=-1,he=null,ve=new Rt,Be=new Rt,nt=null,H=new Tt(0),Ie=0,Ge=t.width,st=t.height,Re=1,$e=null,it=null,Qe=new Rt(0,0,Ge,st),Ct=new Rt(0,0,Ge,st),xe=!1,W=new lr,se=new Tl,ae=!1,Ce=!1,Ee=new Ht,dt=new L,je=new Rt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function mt(){return ge===null?Re:1}let U=n;function bt(w,B){return t.getContext(w,B)}let gt,At,Ve,Pt,ot,vt,P,y,ie,Pe,_e,Xe,Ze,me,ue,Fe,F,ye,le,qe,Ne,De,pt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Lt,!1),t.addEventListener("webglcontextcreationerror",He,!1),U===null){let B="webgl2";if(U=bt(B,w),U===null)throw bt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(w){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Gt("WebGLRenderer: "+w.message),w}function Nt(){gt=new ix(U),gt.init(),Ne=new z1(U,gt),At=new QA(U,gt,e,Ne),Ve=new U1(U,gt),At.reversedDepthBuffer&&u&&Ve.buffers.depth.setReversed(!0),J=U.createFramebuffer(),S=U.createFramebuffer(),G=U.createFramebuffer(),Pt=new ax(U),ot=new w1,vt=new O1(U,gt,Ve,ot,At,Ne,Pt),P=new nx(R),y=new lg(U),De=new WA(U,y),ie=new sx(U,y,Pt,De),Pe=new lx(U,ie,y,De,Pt),ye=new ox(U,At,vt),ue=new qA(ot),_e=new M1(R,P,gt,At,De,ue),Xe=new H1(R,ot),Ze=new b1,me=new D1(gt),F=new HA(R,P,Ve,Pe,g,l),Fe=new N1(R,Pe,At),pt=new W1(U,Pt,At,Ve),le=new XA(U,gt,Pt),qe=new rx(U,gt,Pt),Pt.programs=_e.programs,R.capabilities=At,R.extensions=gt,R.properties=ot,R.renderLists=Ze,R.shadowMap=Fe,R.state=Ve,R.info=Pt}A!==xi&&(O=new hx(A,t.width,t.height,o,s,r));let Te=new Ru(R,U);this.xr=Te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(w){w!==void 0&&(Re=w,this.setSize(Ge,st,!1))},this.getSize=function(w){return w.set(Ge,st)},this.setSize=function(w,B,q=!0){if(Te.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=w,st=B,t.width=Math.floor(w*Re),t.height=Math.floor(B*Re),q===!0&&(t.style.width=w+"px",t.style.height=B+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Ge*Re,st*Re).floor()},this.setDrawingBufferSize=function(w,B,q){Ge=w,st=B,Re=q,t.width=Math.floor(w*q),t.height=Math.floor(B*q),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(A===xi){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ve)},this.getViewport=function(w){return w.copy(Qe)},this.setViewport=function(w,B,q,Z){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,B,q,Z),Ve.viewport(ve.copy(Qe).multiplyScalar(mt()).round())},this.getScissor=function(w){return w.copy(Ct)},this.setScissor=function(w,B,q,Z){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,B,q,Z),Ve.scissor(Be.copy(Ct).multiplyScalar(mt()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(w){Ve.setScissorTest(xe=w)},this.setOpaqueSort=function(w){$e=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,q=!0){let Z=0;if(w){let Q=!1;if(ge!==null){let oe=ge.texture.format;Q=p.has(oe)}if(Q){let oe=ge.texture.type,de=m.has(oe),ce=F.getClearColor(),Se=F.getClearAlpha(),Ye=ce.r,I=ce.g,$=ce.b;de?(x[0]=Ye,x[1]=I,x[2]=$,x[3]=Se,U.clearBufferuiv(U.COLOR,0,x)):(b[0]=Ye,b[1]=I,b[2]=$,b[3]=Se,U.clearBufferiv(U.COLOR,0,b))}else Z|=U.COLOR_BUFFER_BIT}B&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),F.dispose(),Ze.dispose(),me.dispose(),vt.dispose(),ot.dispose(),P.dispose(),Pe.dispose(),ie.dispose(),De.dispose(),pt.dispose(),_e.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",kt),Te.removeEventListener("sessionend",ct),et.stop()};function rt(w){w.preventDefault(),fu("WebGLRenderer: Context Lost."),N=!0}function Lt(){fu("WebGLRenderer: Context Restored."),N=!1;let w=Pt.autoReset,B=Fe.enabled,q=Fe.autoUpdate,Z=Fe.needsUpdate,Q=Fe.type;Nt(),Pt.autoReset=w,Fe.enabled=B,Fe.autoUpdate=q,Fe.needsUpdate=Z,Fe.type=Q}function He(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function C(w){let B=w.target;B.removeEventListener("dispose",C),pe(B)}function pe(w){ne(w),ot.remove(w)}function ne(w){let B=ot.get(w).programs;B!==void 0&&(B.forEach(function(q){_e.releaseProgram(q)}),w.isShaderMaterial&&_e.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,q,Z,Q,oe){B===null&&(B=at);let de=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,ce=Oe(w,B,q,Z,Q);Ve.setMaterial(Z,de);let Se=q.index,Ye=1;if(Z.wireframe===!0){if(Se=ie.getWireframeAttribute(q),Se===void 0)return;Ye=2}let I=q.drawRange,$=q.attributes.position,k=I.start*Ye,re=(I.start+I.count)*Ye;oe!==null&&(k=Math.max(k,oe.start*Ye),re=Math.min(re,(oe.start+oe.count)*Ye)),Se!==null?(k=Math.max(k,0),re=Math.min(re,Se.count)):$!=null&&(k=Math.max(k,0),re=Math.min(re,$.count));let we=re-k;if(we<0||we===1/0)return;De.setup(Q,Z,ce,q,Se);let ke,D=le;if(Se!==null&&(ke=y.get(Se),D=qe,D.setIndex(ke)),Q.isMesh)Z.wireframe===!0?(Ve.setLineWidth(Z.wireframeLinewidth*mt()),D.setMode(U.LINES)):D.setMode(U.TRIANGLES);else if(Q.isLine){let te=Z.linewidth;te===void 0&&(te=1),Ve.setLineWidth(te*mt()),Q.isLineSegments?D.setMode(U.LINES):Q.isLineLoop?D.setMode(U.LINE_LOOP):D.setMode(U.LINE_STRIP)}else Q.isPoints?D.setMode(U.POINTS):Q.isSprite&&D.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))D.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let te=Q._multiDrawStarts,X=Q._multiDrawCounts,tt=Q._multiDrawCount,Je=Se?y.get(Se).bytesPerElement:1,Vt=ot.get(Z).currentProgram.getUniforms();for(let ht=0;ht<tt;ht++)Vt.setValue(U,"_gl_DrawID",ht),D.render(te[ht]/Je,X[ht])}else if(Q.isInstancedMesh)D.renderInstances(k,we,Q.count);else if(q.isInstancedBufferGeometry){let te=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,X=Math.min(q.instanceCount,te);D.renderInstances(k,we,X)}else D.render(k,we)};function Ue(w,B,q,Z){V!==null&&w.isNodeMaterial&&V.setObject(Z,w),ae===!0&&ue.setState(w,q,!1),w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=jn,w.needsUpdate=!0,Ae(w,B,Z),w.side=Ws,w.needsUpdate=!0,Ae(w,B,Z),w.side=fn):Ae(w,B,Z)}this.compile=function(w,B,q=null){q===null&&(q=w),V!==null&&V.renderStart(w,B,q),T=me.get(q),T.init(B),M.push(T),q.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),w!==q&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Ce=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,Ce),ae===!0&&ue.setGlobalState(this.clippingPlanes,B),V!==null&&Fe.render(T.state.shadowsArray,q,B);let Z=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let oe=Q.material;if(oe)if(Array.isArray(oe))for(let de=0;de<oe.length;de++){let ce=oe[de];Ue(ce,q,B,Q),Z.add(ce)}else Ue(oe,q,B,Q),Z.add(oe)}),T=M.pop(),V!==null&&V.renderEnd(),Z},this.compileAsync=function(w,B,q=null){let Z=this.compile(w,B,q);return new Promise(Q=>{function oe(){if(Z.forEach(function(de){let Se=ot.get(de).currentProgram;(Se===void 0||Se.isReady())&&Z.delete(de)}),Z.size===0){Q(w);return}setTimeout(oe,10)}gt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ft=null;function Me(w){ft&&ft(w)}function kt(){et.stop()}function ct(){et.start()}let et=new cp;et.setAnimationLoop(Me),typeof self<"u"&&et.setContext(self),this.setAnimationLoop=function(w){ft=w,Te.setAnimationLoop(w),w===null?et.stop():et.start()},Te.addEventListener("sessionstart",kt),Te.addEventListener("sessionend",ct),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(w,B);let q=Te.enabled===!0&&Te.isPresenting===!0,Z=O!==null&&(ge===null||q)&&O.begin(R,ge);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(B),B=Te.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,B,ge),T=me.get(w,M.length),T.init(B),T.state.textureUnits=vt.getTextureUnits(),M.push(T),Ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?se.setFromArrayCamera(B):W.setFromProjectionMatrix(Ee,Ci,B.reversedDepth),Ce=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,Ce),E=Ze.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let de=R.xr.getDepthSensingMesh();de!==null&&xt(de,B,-1/0,R.sortObjects)}xt(w,B,0,R.sortObjects),E.finish(),V!==null&&V.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort($e,it),Le=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Le&&F.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ue.beginShadows();let Q=T.state.shadowsArray;if(Fe.render(Q,w,B),ae===!0&&ue.endShadows(),(Z&&O.hasRenderPass())===!1){let de=E.opaque,ce=E.transmissive;if(T.setupLights(),B.isArrayCamera){let Se=B.cameras;if(ce.length>0)for(let Ye=0,I=Se.length;Ye<I;Ye++){let $=Se[Ye];qt(de,ce,w,$)}Le&&F.render(w);for(let Ye=0,I=Se.length;Ye<I;Ye++){let $=Se[Ye];Ut(E,w,$,$.viewport)}}else ce.length>0&&qt(de,ce,w,B),Le&&F.render(w),Ut(E,w,B)}ge!==null&&K===0&&(vt.updateMultisampleRenderTarget(ge),vt.updateRenderTargetMipmap(ge)),Z&&O.end(R),w.isScene===!0&&w.onAfterRender(R,w,B),De.resetDefaultState(),ee=-1,he=null,M.pop(),M.length>0?(T=M[M.length-1],vt.setTextureUnits(T.state.textureUnits),ae===!0&&ue.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,V!==null&&V.renderEnd()};function xt(w,B,q,Z){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let de=B.isArrayCamera?se:W;if(!w.frustumCulled||w.intersectsFrustum(de)){Z&&je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ee);let ce=Pe.update(w),Se=w.material;Se.visible&&E.push(w,ce,Se,q,je.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let de=B.isArrayCamera?se:W;if(!w.frustumCulled||w.intersectsFrustum(de)){let ce=Pe.update(w),Se=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),je.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),je.copy(ce.boundingSphere.center)),je.applyMatrix4(w.matrixWorld).applyMatrix4(Ee)),Array.isArray(Se)){let Ye=ce.groups;for(let I=0,$=Ye.length;I<$;I++){let k=Ye[I],re=Se[k.materialIndex];re&&re.visible&&E.push(w,ce,re,q,je.z,k,B)}}else Se.visible&&E.push(w,ce,Se,q,je.z,null,B)}}}let oe=w.children;for(let de=0,ce=oe.length;de<ce;de++)xt(oe[de],B,q,Z)}function Ut(w,B,q,Z){let{opaque:Q,transmissive:oe,transparent:de}=w;T.setupLightsView(q),ae===!0&&ue.setGlobalState(R.clippingPlanes,q),Z&&Ve.viewport(ve.copy(Z)),Q.length>0&&Dt(Q,B,q),oe.length>0&&Dt(oe,B,q),de.length>0&&Dt(de,B,q),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function qt(w,B,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){let k=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new Pn(1,1,{generateMipmaps:!0,type:k?Hi:xi,minFilter:ei,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}let oe=T.state.transmissionRenderTarget[Z.id],de=Z.viewport||ve;oe.setSize(de.z*R.transmissionResolutionScale,de.w*R.transmissionResolutionScale);let ce=R.getRenderTarget(),Se=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(oe),R.getClearColor(H),Ie=R.getClearAlpha(),Ie<1&&R.setClearColor(16777215,.5),R.clear(),Le&&F.render(q);let I=R.toneMapping;R.toneMapping=ns;let $=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),ae===!0&&ue.setGlobalState(R.clippingPlanes,Z),Dt(w,q,Z),vt.updateMultisampleRenderTarget(oe),vt.updateRenderTargetMipmap(oe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let k=!1;for(let re=0,we=B.length;re<we;re++){let ke=B[re],{object:D,geometry:te,material:X,group:tt}=ke;if(X.side===fn&&D.layers.test(Z.layers)){let Je=X.side;X.side=jn,X.needsUpdate=!0,z(D,q,Z,te,X,tt),X.side=Je,X.needsUpdate=!0,k=!0}}k===!0&&(vt.updateMultisampleRenderTarget(oe),vt.updateRenderTargetMipmap(oe))}R.setRenderTarget(ce,Se,Ye),R.setClearColor(H,Ie),$!==void 0&&(Z.viewport=$),R.toneMapping=I}function Dt(w,B,q){let Z=B.isScene===!0?B.overrideMaterial:null;for(let Q=0,oe=w.length;Q<oe;Q++){let de=w[Q],{object:ce,geometry:Se,group:Ye}=de,I=de.material;I.allowOverride===!0&&Z!==null&&(I=Z),ce.layers.test(q.layers)&&z(ce,B,q,Se,I,Ye)}}function z(w,B,q,Z,Q,oe){V!==null&&Q.isNodeMaterial&&V.setObject(w,Q),w.onBeforeRender(R,B,q,Z,Q,oe),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(R,B,q,Z,w,oe),Q.transparent===!0&&Q.side===fn&&Q.forceSinglePass===!1?(Q.side=jn,Q.needsUpdate=!0,R.renderBufferDirect(q,B,Z,Q,w,oe),Q.side=Ws,Q.needsUpdate=!0,R.renderBufferDirect(q,B,Z,Q,w,oe),Q.side=fn):R.renderBufferDirect(q,B,Z,Q,w,oe),w.onAfterRender(R,B,q,Z,Q,oe)}function fe(w){let B=0;for(let q of w)q.texture!==null&&B++;return B}function Ae(w,B,q){B.isScene!==!0&&(B=at);let Z=ot.get(w),Q=T.state.lights,oe=T.state.shadowsArray,de=Q.state.version,ce=_e.getParameters(w,Q.state,oe,B,q,T.state.lightProbeGridArray),Se=_e.getProgramCacheKey(ce),Ye=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let I=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=P.get(w.envMap||Z.environment,I),Z.envMapRotation=Z.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ye===void 0&&(w.addEventListener("dispose",C),Ye=new Map,Z.programs=Ye,Z.programVariants=new Map);let $=Ye.get(Se);if($!==void 0){if(Z.currentProgram===$&&Z.lightsStateVersion===de)return We(w,ce),$}else ce.uniforms=_e.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,q,ce),w.onBeforeCompile(ce,R),$=_e.acquireProgram(ce,Se),Ye.set(Se,$),Z.uniforms=ce.uniforms;let k=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(k.clippingPlanes=ue.uniform),We(w,ce),Z.needsLights=Mt(w),Z.lightsStateVersion=de,Z.needsLights&&(k.ambientLightColor.value=Q.state.ambient,k.lightProbe.value=Q.state.probe,k.sunLights.value=Q.state.sun,k.sunLightShadows.value=Q.state.sunShadow,k.directionalLights.value=Q.state.directional,k.directionalLightShadows.value=Q.state.directionalShadow,k.spotLights.value=Q.state.spot,k.spotLightShadows.value=Q.state.spotShadow,k.rectAreaLights.value=Q.state.rectArea,k.ltc_1.value=Q.state.rectAreaLTC1,k.ltc_2.value=Q.state.rectAreaLTC2,k.pointLights.value=Q.state.point,k.pointLightShadows.value=Q.state.pointShadow,k.hemisphereLights.value=Q.state.hemi,k.sunShadowMatrix.value=Q.state.sunShadowMatrix,k.sunShadowCascade.value=Q.state.sunShadowCascade,k.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,k.spotLightMatrix.value=Q.state.spotLightMatrix,k.spotLightMap.value=Q.state.spotLightMap,k.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=fe(T.state.lightProbeGridArray),Z.currentProgram=$,Z.uniformsList=null,$}function Y(w,B,q,Z,Q){let oe=ot.get(w),de=oe.currentProgram.id+","+Z+","+Q,ce=oe.programVariants.get(de);return ce===void 0?(ce=Ae(w,B,q),oe.programVariants.set(de,ce)):(oe.currentProgram=ce,oe.uniformsList=null,oe.outputColorSpace=Z,oe.toneMapping=Q),ce}function be(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=da.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function We(w,B){let q=ot.get(w);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Oe(w,B,q,Z,Q){B.isScene!==!0&&(B=at),vt.resetTextureUnits();let oe=B.fog,de=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,ce=ge===null?R.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:sn.workingColorSpace,Se=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ye=P.get(Z.envMap||de,Se),I=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),k=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,we=!!q.morphAttributes.color,ke=ns;Z.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(ke=R.toneMapping);let D=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,te=D!==void 0?D.length:0,X=ot.get(Z),tt=T.state.lights;if(ae===!0&&(Ce===!0||w!==he)){let Qt=w===he&&Z.id===ee;ue.setState(Z,w,Qt)}let Je=!1,Vt=!1;Z.version===X.__version?X.needsLights&&X.lightsStateVersion!==tt.state.version||Q.isBatchedMesh&&X.batching===!1||!Q.isBatchedMesh&&X.batching===!0||Q.isBatchedMesh&&X.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&X.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&X.instancing===!1||!Q.isInstancedMesh&&X.instancing===!0||Q.isSkinnedMesh&&X.skinning===!1||!Q.isSkinnedMesh&&X.skinning===!0||Q.isInstancedMesh&&X.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&X.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&X.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&X.instancingMorph===!1&&Q.morphTexture!==null||X.envMap!==Ye||Z.fog===!0&&X.fog!==oe||X.numClippingPlanes!==void 0&&(X.numClippingPlanes!==ue.numPlanes||X.numIntersection!==ue.numIntersection)||X.vertexAlphas!==I||X.vertexTangents!==$||X.morphTargets!==k||X.morphNormals!==re||X.morphColors!==we||X.morphTargetsCount!==te||X.numLightProbeGrids!==fe(T.state.lightProbeGridArray)?Je=!0:(X.outputColorSpace!==ce||X.toneMapping!==ke)&&(Vt=!0):(Je=!0,X.__version=Z.version);let ht=X.currentProgram;(Je===!0||Vt===!0)&&(ht=Vt===!0?Y(Z,B,Q,ce,ke):Ae(Z,B,Q),V&&Z.isNodeMaterial&&V.onUpdateProgram(Z,ht,X));let It=!1,rn=!1,Xt=!1,_t=ht.getUniforms(),tn=X.uniforms;if(Ve.useProgram(ht.program)&&(It=!0,rn=!0,Xt=!0),Z.id!==ee&&(ee=Z.id,rn=!0),It||he!==w){Ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(U,"projectionMatrix",w.projectionMatrix),_t.setValue(U,"viewMatrix",w.matrixWorldInverse);let Yt=_t.map.cameraPosition;Yt!==void 0&&Yt.setValue(U,dt.setFromMatrixPosition(w.matrixWorld)),At.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_t.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),he!==w&&(he=w,rn=!0,Xt=!0)}if(X.needsLights&&(tt.state.sunShadowMap.length>0&&_t.setValue(U,"sunShadowMap",tt.state.sunShadowMap,vt),tt.state.directionalShadowMap.length>0&&_t.setValue(U,"directionalShadowMap",tt.state.directionalShadowMap,vt),tt.state.spotShadowMap.length>0&&_t.setValue(U,"spotShadowMap",tt.state.spotShadowMap,vt),tt.state.pointShadowMap.length>0&&_t.setValue(U,"pointShadowMap",tt.state.pointShadowMap,vt)),Q.isSkinnedMesh){_t.setOptional(U,Q,"bindMatrix"),_t.setOptional(U,Q,"bindMatrixInverse");let Qt=Q.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),_t.setValue(U,"boneTexture",Qt.boneTexture,vt))}Q.isBatchedMesh&&(_t.setOptional(U,Q,"batchingTexture"),_t.setValue(U,"batchingTexture",Q._matricesTexture,vt),_t.setOptional(U,Q,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",Q._indirectTexture,vt),_t.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",Q._colorsTexture,vt));let yt=q.morphAttributes;if((yt.position!==void 0||yt.normal!==void 0||yt.color!==void 0)&&ye.update(Q,q,ht),(rn||X.receiveShadow!==Q.receiveShadow)&&(X.receiveShadow=Q.receiveShadow,_t.setValue(U,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(tn.envMapIntensity.value=B.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Q1()),rn){if(_t.setValue(U,"toneMappingExposure",R.toneMappingExposure),X.needsLights&&lt(tn,Xt),oe&&Z.fog===!0&&Xe.refreshFogUniforms(tn,oe),Xe.refreshMaterialUniforms(tn,Z,Re,st,T.state.transmissionRenderTarget[w.id]),X.needsLights&&X.numLightProbeGrids>0){let Qt=_,Yt=0;for(let en of T.state.lightProbeGridArray)en.texture!==null&&(Qt.textures[Yt]=en.texture,Qt.min[Yt]=en.boundingBox.min,Qt.max[Yt]=en.boundingBox.max,Qt.resolution[Yt]=en.resolution,Yt++);for(let en in Qt)Qt[en].length=Yt;tn.probesSH.value=Qt.textures,tn.probesMin.value=Qt.min,tn.probesMax.value=Qt.max,tn.probesResolution.value=Qt.resolution}da.upload(U,be(X),tn,vt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(da.upload(U,be(X),tn,vt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_t.setValue(U,"center",Q.center),_t.setValue(U,"modelViewMatrix",Q.modelViewMatrix),_t.setValue(U,"normalMatrix",Q.normalMatrix),_t.setValue(U,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let Qt=Z.uniformsGroups;for(let Yt=0,en=Qt.length;Yt<en;Yt++){let dn=Qt[Yt];pt.update(dn,ht),pt.bind(dn,ht)}}return ht}function lt(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Mt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(w,B,q){let Z=ot.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ot.get(w.texture).__webglTexture=B,ot.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let q=ot.get(w);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,q=0){ge=w,j=B,K=q;let Z=null,Q=!1,oe=!1;if(w){let ce=ot.get(w);if(ce.__useDefaultFramebuffer!==void 0){Ve.bindFramebuffer(U.FRAMEBUFFER,ce.__webglFramebuffer),ve.copy(w.viewport),Be.copy(w.scissor),nt=w.scissorTest,Ve.viewport(ve),Ve.scissor(Be),Ve.setScissorTest(nt),ee=-1;return}else if(ce.__webglFramebuffer===void 0)vt.setupRenderTarget(w);else if(ce.__hasExternalTextures)vt.rebindTextures(w,ot.get(w.texture).__webglTexture,ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let I=w.depthTexture;if(ce.__boundDepthTexture!==I){if(I!==null&&ot.has(I)&&(w.width!==I.image.width||w.height!==I.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(w)}}let Se=w.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(oe=!0);let Ye=ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?Z=Ye[B][q]:Z=Ye[B],Q=!0):w.samples>0&&vt.useMultisampledRTT(w)===!1?Z=ot.get(w).__webglMultisampledFramebuffer:Array.isArray(Ye)?Z=Ye[q]:Z=Ye,ve.copy(w.viewport),Be.copy(w.scissor),nt=w.scissorTest}else ve.copy(Qe).multiplyScalar(Re).floor(),Be.copy(Ct).multiplyScalar(Re).floor(),nt=xe;if(q!==0&&(Z=J),Ve.bindFramebuffer(U.FRAMEBUFFER,Z)&&Ve.drawBuffers(w,Z),Ve.viewport(ve),Ve.scissor(Be),Ve.setScissorTest(nt),Q){let ce=ot.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,ce.__webglTexture,q)}else if(oe){let ce=B;for(let Se=0;Se<w.textures.length;Se++){let Ye=ot.get(w.textures[Se]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Se,Ye.__webglTexture,q,ce)}}else if(w!==null&&q!==0){let ce=ot.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,q)}ee=-1};function wt(w){let B=ot.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=At.textureFormatReadable(w.format),B.__typeReadable=At.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,q,Z,Q,oe,de,ce=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de],Array.isArray(Se)&&(Se=Se[0])),Se){Ve.bindFramebuffer(U.FRAMEBUFFER,Se);try{let Ye=w.textures[ce],I=Ye.format,$=Ye.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);let k=wt(Ye);if(k.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(k.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Z&&q>=0&&q<=w.height-Q&&U.readPixels(B,q,Z,Q,Ne.convert(I),Ne.convert($),oe)}finally{let Ye=ge!==null?ot.get(ge).__webglFramebuffer:null;Ve.bindFramebuffer(U.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(w,B,q,Z,Q,oe,de,ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de],Array.isArray(Se)&&(Se=Se[0])),Se)if(B>=0&&B<=w.width-Z&&q>=0&&q<=w.height-Q){Ve.bindFramebuffer(U.FRAMEBUFFER,Se);let Ye=w.textures[ce],I=Ye.format,$=Ye.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);let k=wt(Ye);if(k.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(k.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(B,q,Z,Q,Ne.convert(I),Ne.convert($),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let we=ge!==null?ot.get(ge).__webglFramebuffer:null;Ve.bindFramebuffer(U.FRAMEBUFFER,we);let ke=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rd(U,ke,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(re),U.deleteSync(ke),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,q=0){let Z=Math.pow(2,-q),Q=Math.floor(w.image.width*Z),oe=Math.floor(w.image.height*Z),de=B!==null?B.x:0,ce=B!==null?B.y:0;vt.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,de,ce,Q,oe),Ve.unbindTexture()},this.copyTextureToTexture=function(w,B,q=null,Z=null,Q=0,oe=0){let de,ce,Se,Ye,I,$,k,re,we,ke=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(q!==null)de=q.max.x-q.min.x,ce=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Ye=q.min.x,I=q.min.y,$=q.isBox3?q.min.z:0;else{let _t=Math.pow(2,-Q);de=Math.floor(ke.width*_t),ce=Math.floor(ke.height*_t),w.isDataArrayTexture?Se=ke.depth:w.isData3DTexture?Se=Math.floor(ke.depth*_t):Se=1,Ye=0,I=0,$=0}Z!==null?(k=Z.x,re=Z.y,we=Z.z):(k=0,re=0,we=0);let D=Ne.convert(B.format),te=Ne.convert(B.type),X;B.isData3DTexture?(vt.setTexture3D(B,0),X=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(vt.setTexture2DArray(B,0),X=U.TEXTURE_2D_ARRAY):(vt.setTexture2D(B,0),X=U.TEXTURE_2D),Ve.activeTexture(U.TEXTURE0),Ve.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),Ve.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ve.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let tt=Ve.getParameter(U.UNPACK_ROW_LENGTH),Je=Ve.getParameter(U.UNPACK_IMAGE_HEIGHT),Vt=Ve.getParameter(U.UNPACK_SKIP_PIXELS),ht=Ve.getParameter(U.UNPACK_SKIP_ROWS),It=Ve.getParameter(U.UNPACK_SKIP_IMAGES);Ve.pixelStorei(U.UNPACK_ROW_LENGTH,ke.width),Ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ke.height),Ve.pixelStorei(U.UNPACK_SKIP_PIXELS,Ye),Ve.pixelStorei(U.UNPACK_SKIP_ROWS,I),Ve.pixelStorei(U.UNPACK_SKIP_IMAGES,$);let rn=w.isDataArrayTexture||w.isData3DTexture,Xt=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let _t=ot.get(w),tn=ot.get(B),yt=ot.get(_t.__renderTarget),Qt=ot.get(tn.__renderTarget);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,yt.__webglFramebuffer),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Yt=0;Yt<Se;Yt++)rn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.get(w).__webglTexture,Q,$+Yt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.get(B).__webglTexture,oe,we+Yt)),U.blitFramebuffer(Ye,I,Ye+de,I+ce,k,re,k+de,re+ce,U.DEPTH_BUFFER_BIT,U.NEAREST);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||ot.has(w)){let _t=ot.get(w),tn=ot.get(B);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,S),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let yt=0;yt<Se;yt++)rn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_t.__webglTexture,Q,$+yt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,Q),Xt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,oe,we+yt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,oe),Q!==0?U.blitFramebuffer(Ye,I,Ye+de,I+ce,k,re,k+de,re+ce,U.COLOR_BUFFER_BIT,U.NEAREST):Xt?U.copyTexSubImage3D(X,oe,k,re,we+yt,Ye,I,de,ce):U.copyTexSubImage2D(X,oe,k,re,Ye,I,de,ce);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Xt?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(X,oe,k,re,we,de,ce,Se,D,te,ke.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(X,oe,k,re,we,de,ce,Se,D,ke.data):U.texSubImage3D(X,oe,k,re,we,de,ce,Se,D,te,ke):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,k,re,de,ce,D,te,ke.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,k,re,ke.width,ke.height,D,ke.data):U.texSubImage2D(U.TEXTURE_2D,oe,k,re,de,ce,D,te,ke);Ve.pixelStorei(U.UNPACK_ROW_LENGTH,tt),Ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Je),Ve.pixelStorei(U.UNPACK_SKIP_PIXELS,Vt),Ve.pixelStorei(U.UNPACK_SKIP_ROWS,ht),Ve.pixelStorei(U.UNPACK_SKIP_IMAGES,It),oe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(X),Ve.unbindTexture()},this.initRenderTarget=function(w){ot.get(w).__webglFramebuffer===void 0&&vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?vt.setTextureCube(w,0):w.isData3DTexture?vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?vt.setTexture2DArray(w,0):vt.setTexture2D(w,0),Ve.unbindTexture()},this.resetState=function(){j=0,K=0,ge=null,Ve.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}};var Do=[-4,-34.5],wr=[[-10.6,-34.5],[2.6,-44],[-7.8,-30.8],[-1,-30.2],[-9.6,-44],[2,-31.5]],_p=[.75,1.5,2.6,1.05,1.9,3.5],Du=.4,ma=30,q1=.75,Uc=1.9,Sp=.5,Iu=20,bp=.0045,yp=i=>wr.reduce((e,t)=>e+t[i],0)/6,Mp=wr.map(i=>[(yp(0)-i[0])/ma,(yp(1)-i[1])/ma]),Tp=(i,e,t)=>-q1*Math.exp(-((e-i[0])**2+(t-i[1])**2)/(2*Uc*Uc)),Y1=(i,e)=>Sp*(Math.hypot(e-Do[1],Iu)-Iu)+bp*(i-Do[0])**2,Bu=(i,e)=>Y1(i,e)+wr.reduce((t,n)=>t+Tp(n,i,e),0);function wp(i,e,t){let n=wr[i],s=6*Tp(n,e,t)/(Uc*Uc);return[2*bp*(e-Do[0])+Mp[i][0]-s*(e-n[0]),Sp*(t-Do[1])/Math.hypot(t-Do[1],Iu)+Mp[i][1]-s*(t-n[1])]}function Ep(i,e=[3,-100]){let t=11,n=()=>(t=t*16807%2147483647)/2147483647,s=wr.map(()=>e.slice()),r=wr.map(()=>[]),a=[{t:0,p:e.slice(),i:-1}],o=e.slice(),l=wr.map((c,h)=>{let f=wp(h,...o);return{i:h,t0:0,t1:_p[h]*(.7+.3*n()),to:[o[0]-ma*f[0],o[1]-ma*f[1]]}});for(;;){let c=l.reduce((d,g)=>g.t1<d.t1?g:d);if(c.t1>i)break;let{i:h}=c,f=s[h];r[h].push({t0:c.t0,t1:c.t1,a:f.slice(),b:c.to.slice()}),o=[o[0]+(c.to[0]-f[0])/6,o[1]+(c.to[1]-f[1])/6],s[h]=c.to,a.push({t:c.t1+Du/2,p:o.slice(),i:h});let u=wp(h,...o);c.t0=c.t1+Du,c.t1=c.t0+_p[h]*(.85+.3*n()),c.to=[o[0]-ma*u[0],o[1]-ma*u[1]]}return{rides:r,shared:a,link:Du}}function Jn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Cp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let A=0;A<a[h].length;++A)d.push(a[h][A][u]);let g=Cp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Cp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ln(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let A=h.getComponent(u,g);o.setComponent(u+f,g,A)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var yi=16774114,Z1=15904908,J1=15237226,Io=2760236,Pp=16751150;function Ke(i,e,{tint:t=0,at:n=[0,0,0],rot:s=[0,0,0],scale:r=[1,1,1],yaw:a=0}={}){let o=i.index?i.toNonIndexed():i,l=new Ht().compose(new L(...n),new yn().setFromEuler(new Pi(...s)),new L(...r));o.applyMatrix4(l),a&&o.applyMatrix4(new Ht().makeRotationY(a));let c=o.attributes.position.count,h=new Tt(e);return o.deleteAttribute("uv"),o.setAttribute("color",new Bt(Float32Array.from({length:c*3},(f,u)=>[h.r,h.g,h.b][u%3]),3)),o.setAttribute("tint",new Bt(new Float32Array(c).fill(t),1)),o}var $n=(i,e=22,t=16)=>new es(i,e,t),$1=i=>new uo(i.map(e=>new ze(...e)),28),Ip=(i,e,t)=>new pr(new hr(new L(...i),new L(...e)),1,t,12);function K1(){let t=new ks;t.absellipse(.5-.115,0,.115,.115,-Math.PI/2,Math.PI/2),t.absellipse(-.5+.115,0,.115,.115,Math.PI/2,Math.PI*1.5);let n=new dr(t,{depth:.022,bevelEnabled:!0,bevelSize:.01,bevelThickness:.008,bevelSegments:2,curveSegments:14,steps:1});n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)+1.5*Math.max(0,Math.abs(s.getX(r))-.3)**2);return n.computeVertexNormals(),n}var oi=(i,e=1,t=0,n=0,s=0)=>{let r=i.attributes.position,a=new Float32Array(r.count*4);for(let o=0;o<r.count;o++)a.set([typeof e=="function"?e(r.getY(o)):e,t,n,s],o*4);return i.setAttribute("limb",new Bt(a,4)),i},Rp=(i,e,t)=>new pr(new hr(new L(...i),new L(...e)),6,t,8);function j1(i){let e=new ia([[0,0,0],[0,.13,-.012],[0,.27*i,-.05],[0,.385*i,-.125*i],[0,.44*i,-.225*i]].map(r=>new L(...r))),t=new pr(e,18,1,16),n=t.attributes.position,s=new L;for(let r=0;r<=18;r++){let a=r/18;e.getPointAt(a,s);let o=.146*Math.pow(1-a,.8)+.012;for(let l=0;l<=16;l++){let c=r*17+l;n.setXYZ(c,s.x+(n.getX(c)-s.x)*o,s.y+(n.getY(c)-s.y)*o,s.z+(n.getZ(c)-s.z)*o)}}return t.computeVertexNormals(),[t,[s.x,s.y+.735,s.z]]}var e_=.5,t_=1.02;function Bp({left:i=!1,belly:e=1,long:t=1,beard:n=1,braid:s=!1,eyes:r=!1,pack:a=!1,mitt:o=1,lens:l=Pp}={}){let c=(A,p,m={})=>Ke(A,p,{yaw:e_,...m}),h=(A,p,m={},x=0)=>oi(Ke(A,p,{yaw:t_,...m}),1,1,0,x),[f,u]=j1(t),d=(A=11,p=8)=>[A,p],g=Jn([oi(Ke(K1(),yi,{tint:.82,at:[0,.012,0]}),0),...[-.17,.17].flatMap(A=>[oi(Ke($n(.075,...d()),Io,{at:[A,.085,.012],scale:[.95,.78,1.45]}),0),oi(Ke(new gi(.035,.02,.17),l,{at:[A,.105,.02]}),0),oi(Ke(Rp([A,.11,0],[A*.55,.27,0],.066),Io),p=>Bn.smoothstep(p,.1,.27))]),oi(c($1([[0,.2],[.13,.205],[.195,.25],[.212,.32],[.195,.41],[.15,.5],[.09,.56],[0,.575]]),yi,{tint:1,scale:[e,1,e]})),oi(c(new ts(.206*e,.022,6,24),Io,{rot:[Math.PI/2,0,0],at:[0,.315,0]})),oi(c(new gi(.07,.06,.03),Pp,{at:[0,.315,.215*e]})),...a?[oi(c($n(1,...d()),8010530,{at:[0,.4,-.21],scale:[.13,.15,.09]})),oi(c($n(1,...d()),15319178,{at:[0,.5,-.22],scale:[.12,.045,.05]}))]:[],...[-1,1].flatMap(A=>[oi(c(Rp([A*.15,.47,0],[A*.33,.43,.06],.056),yi,{tint:1}),1,0,A),oi(c($n(.056,...d()),yi,{tint:1,at:[A*.33,.43,.06]}),1,0,A),oi(c($n(.066*o,...d()),yi,{at:[A*.385,.425,.08]}),1,0,A)]),h($n(.145,16,12),Z1,{at:[0,.64,.01]}),h($n(1,18,12),yi,{at:[0,.545,.092],scale:[.135,.175*Math.sqrt(n),.088]}),...s?[0,1,2].map(A=>h($n(.052-.009*A,...d()),A%2?16769728:yi,{at:[0,.425-.062*A,.15-.004*A]})):[h($n(1,14,10),yi,{at:[0,.545-.115*n,.135],scale:[.075,.12*n,.05],rot:[-.25,0,0]})],...[-1,1].map(A=>h($n(1,...d()),yi,{at:[A*.055,.607,.15],scale:[.066,.03,.035],rot:[0,0,-A*.35]})),h($n(.048,...d()),J1,{at:[0,.64,.172]}),...r?[-1,1].flatMap(A=>[h($n(.04,...d()),16777215,{at:[A*.052,.692,.128]}),h($n(.017,10,8),Io,{at:[A*.05,.69,.164]})]):[h($n(1,16,10),Io,{at:[0,.692,.052],scale:[.138,.05,.112]}),h($n(1,16,10),l,{at:[0,.692,.082],scale:[.108,.036,.094]})],h(new ts(.152,.04,9,22),yi,{rot:[Math.PI/2-.1,0,0],at:[0,.742,0]}),h(f,yi,{tint:1,at:[0,.735,0]},1),h($n(.04,...d()),yi,{at:[u[0],u[1]+.003,u[2]-.007]},1),oi(c(new ts(.115,.036,8,18),yi,{tint:.35,rot:[Math.PI/2+.12,0,0],at:[0,.545,.005]}))]);if(i){g.scale(1,1,-1);let A=g.attributes;for(let p of Object.keys(A)){let m=A[p],x=m.itemSize;for(let b=0;b<m.count;b+=3)for(let _=0;_<x;_++){let E=m.array,T=(b+1)*x+_,v=(b+2)*x+_,M=E[T];E[T]=E[v],E[v]=M}}}return g}var Dp=`attribute vec3 color;attribute float tint;attribute vec4 limb;uniform vec3 up,tip;uniform vec4 pose,arms;uniform float side,nod;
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
    p=mix(a,d+e,w); n=normalize(mix(na,nd,w)); }`,Lp=`varying vec3 k,n,w;varying float day;uniform float show;uniform vec4 pt;void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=SUN; if(!gl_FrontFacing) N=-N; float d=dot(N,L)*.5+.5, r=pow(1.-max(0.,dot(N,V)),3.), s=smoothstep(.30,.86,d)*(.35+.65*day);
    vec3 c=k*mix(vec3(.40,.24,.46),vec3(1.26,1.09,.94),s); c+=k*vec3(.34,.18,.28)*max(0.,-N.y)*.8; c+=vec3(1.,.62,.46)*r*(.12+.55*day)*smoothstep(.35,.85,d); c+=vec3(.34,.30,.26)*day*pow(max(0.,dot(reflect(-L,N),V)),28.);
    vec3 g=pt.xyz-w; float a=dot(g,g); c+=(k*.8+.2)*vec3(1.,.10,.36)*pt.w*max(0.,dot(N,g)/sqrt(a)+.35)*1.3/(1.+a*.10); gl_FragColor=vec4(c,show); }`;function Fp(i,e,t,n,s){let r={c:{value:new Tt(i)},up:{value:new L(0,1,0)},tip:{value:new L},pose:{value:new Rt},arms:{value:new Rt},side:{value:e?-1:1},nod:{value:0},show:{value:1},foot:{value:new L},flat_:{value:new L(0,1,0)}},a={...t,...r};return{uniforms:r,skin:new Et({transparent:!0,uniforms:a,vertexShader:`${n}${Dp}uniform vec3 c;varying vec3 k,n,w;varying float day;void main(){vec3 p,m;ride(p,m);k=mix(color,c,tint);n=normalize(mat3(modelMatrix)*m);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:s(n+Lp)}),shade:new Et({...Oc,uniforms:a,vertexShader:`${n}${Dp}uniform vec3 foot,flat_;varying vec3 w;varying float up_;void main(){vec3 p,m;ride(p,m);vec3 q=(modelMatrix*vec4(p,1.)).xyz;up_=dot(q-foot,flat_);w=q-SUN*(up_/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:s(n+"varying vec3 w;varying float up_;uniform float show;void main(){gl_FragColor=vec4(mix(vec3(1.),dark(w),show*(1.-smoothstep(1.,6.5,up_)*.45)),1.);}")})}}var Oc={blending:gr,blendEquation:Xl,blendSrc:ws,blendDst:ws,depthTest:!1,depthWrite:!1,transparent:!0,side:fn},Np=(i,e,t)=>new Et({transparent:!0,side:fn,uniforms:{...i,show:{value:1}},vertexShader:`${e}attribute vec3 color;varying vec3 k,n,w;varying float day;void main(){k=color;n=normal;w=position;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:t(e+Lp)});var{smoothstep:Gn,clamp:An}=Bn,wi=(i,e,t)=>i+(e-i)*t,vn=(()=>{let i=23;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),Ts=(i,e,t)=>new L(i,e,t),n_=Ts(1,1,1),Ys=Math.PI*2,Tr=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),li=(i,e)=>{if(i<=e[0])return e[1];for(let t=2;t<e.length;t+=2)if(i<e[t])return wi(e[t-1],e[t+1],Gn(i,e[t-2],e[t]));return e.at(-1)},Es=-4,kn=36,Hp=16752262,Xu=14.2,Rn=2824243,ci=16774114,ya=15903036,Wp=15742335,Ma=1778496,Vc=1226144,Si=14274518,bi=7.5,Lu=2,Hc=bi+2.75,Fo=Hc+1,Vn=21,Hu=30,i_=[.3,3.1,6.1,7.3,9.6,11.8,14.2,17,20,23.4,27.5,31.5],Hn=-1,xn=-2,Wc=-3,Fu=-4,s_=64,r_=65,Up=66,Op=67,Xp=68,a_=69,o_=70,qs=Ts(-.17,.45,-1).normalize(),br=[-31,-64,60],l_=i=>i.toArray().map(e=>e.toFixed(4)).join(),Qp=`uniform float time,plain;uniform sampler2D nz;const vec3 S=vec3(${l_(qs)});
  float hash(float n){return fract(sin(n*91.7)*4375.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float ns(vec2 p){vec2 i=floor(p),f=p-i;return texture2D(nz,(i+f*f*(3.-2.*f)+.5)/128.).r;}
  vec3 rim(float a){return mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a));}
  vec3 haze(vec3 c,vec3 w){ float d=length(w-cameraPosition); return mix(c,rim((w.x-cameraPosition.x)/max(8.,cameraPosition.z-w.z)),smoothstep(34.,120.,d)*.92); }
  // what a shiny surface sees: the evening sky, the glow round the light, and the glitter path under the disc
  vec3 sky(vec3 d,float sun){ float s=max(0.,dot(d,S)); vec3 c=mix(rim(d.x/(.35+abs(d.z))),vec3(.80,.30,.52),smoothstep(0.,.75,d.y)); if(d.y<0.) c=mix(c,vec3(.55,.05,.20),smoothstep(0.,-.25,d.y));
    float p=d.z<0.?d.x/-d.z+.10:9.; c=mix(c,vec3(dot(c,vec3(.4,.4,.2)))*vec3(1.05,.95,1.),.30); return c+sun*(vec3(1.,.72,.36)*(pow(s,420.)*7.+pow(s,30.)*.75)+vec3(1.,.62,.30)*exp(-p*p*70.)*exp(-max(d.y,0.)*4.)*.7); }`,qp=`${Qp} uniform highp sampler2DShadow s0,s1; uniform mat4 m0,m1; uniform sampler2D lm; uniform float lk;
  float look(highp sampler2DShadow m,vec3 u,float r){ if(any(lessThan(u,vec3(.002)))||any(greaterThan(u,vec3(.998)))) return 1.; if(plain>.5) return texture(m,u); return (texture(m,u)+texture(m,u+vec3(r,.35*r,0.))+texture(m,u+vec3(-.8*r,.7*r,0.))+texture(m,u+vec3(-.2*r,-r,0.)))*.25; }
  float fixed_(vec3 w){ return look(s0,(m0*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.0012),.0009); }
  float moving(vec3 w){ return look(s1,(m1*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.002),.0016); }
  float cloud(vec2 p){ if(plain>.5) return .85; return mix(.66,1.,smoothstep(.30,.62,ns(p*.055+vec2(time*.035,-time*.012))*.75+ns(p*.13+vec2(time*.05,3.))*.25)); }
  vec2 baked(vec2 p){ vec2 u=(p-vec2(${br[0]}.,${br[1]}.))/${br[2]}.; vec2 e=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(0.),vec2(.04),1.-u); return texture2D(lm,u).rg*lk*e.x*e.y; } // how much of the sun and of the sky is hidden
  vec3 lit(vec3 k,vec3 N,float sun,float ao){ vec3 a=mix(vec3(.46,.12,.26),vec3(.40,.34,.56),N.y*.5+.5)+vec3(.46,.44,.44)*max(0.,N.z); return k*(a*ao+vec3(2.75,1.62,.86)*max(0.,dot(N,S))*sun); }
  // everything that lies flat on the board
  vec3 flat_(vec3 k,vec3 N,vec3 w,float shine,float metal){ vec2 b=baked(w.xz); float hi=smoothstep(.16,.20,w.y-(${Es}.)), sun=mix(1.-b.x,hi>0.?fixed_(w+vec3(0,.05,0)):1.,hi)*moving(w)*cloud(w.xz), ao=1.-b.y*.9*(1.-hi); vec3 V=normalize(cameraPosition-w), R=reflect(-V,N); float F=.04+.96*pow(1.-max(0.,dot(N,V)),4.);
    return mix(lit(k,N,sun,ao)+sky(R,sun)*F*shine*ao*(.45+.55*sun),k*(sky(R,sun)*(.50+.70*sun)*1.35+vec3(.06)+vec3(1.6,1.2,.7)*max(0.,dot(N,S))*sun)*ao,metal); }`,c_="varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",Nu=(i,e,t)=>{let n=new Pn(e,t||e,{depthTexture:new Vi(e,t||e,_i)});return n.depthTexture.compareFunction=To,n.depthTexture.minFilter=n.depthTexture.magFilter=Cn,n.depthTexture.name=i,n},Uu=(i,e,t,n)=>{let s=new Ms(-t,t,n,-n,1,260);return s.position.copy(e).addScaledVector(i,130),s.up.set(0,1,0),Math.abs(i.y)>.99&&s.up.set(0,0,-1),s.lookAt(e),s.updateMatrixWorld(!0),s},Ou=i=>new Ht().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),wa=new ji(Uint8Array.from({length:16384},()=>vn(0,256)),128,128,fa);wa.wrapS=wa.wrapT=Os;wa.magFilter=wa.minFilter=Cn;wa.needsUpdate=!0;var Mi={time:{value:0},nz:{value:wa},plain:{value:0},s0:{value:null},s1:{value:null},m0:{value:new Ht},m1:{value:new Ht},lm:{value:null},lk:{value:0}},ga=(i={},e=!1)=>new Et({uniforms:{...Mi,pw:{value:99},fl:{value:new L(.66,.64,7)},warn:{value:0},dim:{value:0},idle:{value:0},brown:{value:1},quiet:{value:0},...i},defines:e?{CAB:1}:{},vertexShader:`attribute vec3 color;attribute float tint;varying vec3 k,n,w,o;varying float l;varying vec4 lamp;
    #ifdef CAB
    attribute vec4 ia;attribute vec4 ib;
    #endif
    void main(){ k=color;l=tint;o=position;lamp=vec4(0.); vec3 p=position,q=normal; mat4 M=modelMatrix;
    #ifdef CAB
      lamp=ia; float c,s; if(l<-3.5){ vec2 a=vec2(sign(p.x)*.46,.18); c=cos(ib.x/.18);s=sin(ib.x/.18); p.xy-=a; p.xy=vec2(p.x*c+p.y*s,p.y*c-p.x*s); q.xy=vec2(q.x*c+q.y*s,q.y*c-q.x*s); if(a.x>0.){ c=cos(ib.y);s=sin(ib.y); float z=sign(p.z)*.33; p.z-=z; p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); p.z+=z; q.xz=vec2(q.x*c+q.z*s,q.z*c-q.x*s); } p.xy+=a; }
      else { c=cos(ib.z);s=sin(ib.z); p.y-=.2; p.xy=vec2(p.x*c-p.y*s,p.y*c+p.x*s); q.xy=vec2(q.x*c-q.y*s,q.y*c+q.x*s); c=cos(ib.w);s=sin(ib.w); p.yz=vec2(p.y*c-p.z*s,p.z*c+p.y*s); q.yz=vec2(q.y*c-q.z*s,q.z*c+q.y*s); p.y+=.2; }
      M=modelMatrix*instanceMatrix;
    #endif
      n=normalize(mat3(M)*q); vec4 g=M*vec4(p,1.); w=g.xyz; gl_Position=projectionMatrix*viewMatrix*g; }`,fragmentShader:Tr(`${qp} varying vec3 k,n,w,o;varying float l;varying vec4 lamp;uniform float pw,warn,idle,dim,brown,quiet;uniform vec3 fl;
    void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),R=reflect(-V,N); float h=w.y-(${Es}.), F=pow(1.-max(0.,dot(N,V)),4.);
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
      else if(l<61.){ float id=floor(l*16.+.5)/16.-1.,f=floor(id+.01),x=fract(o.x*8.7+id),y=(o.y-fl.x-f*fl.y)/.135, go=pw-f, on=smoothstep(0.,.25,go); if(go<1.1) on*=step(.42,hash(floor(time*19.)+id*7.)); // a tube flickers when it starts or dies
        float q=hash(id*3.1+fl.z), t=time/(8.+q*13.)+q*9., a=hash(floor(t)+id*5.),b=hash(floor(t)+1.+id*5.), v=mix(a,b,smoothstep(.93,1.,fract(t))); v=v<.13?.14:.90+.42*v; // people and jobs come and go
        vec3 off=vec3(.018,.016,.05)+sky(R,sun)*(.07+F*.5), in_=mix(vec3(1.05,.62,.20),vec3(1.1,.90,.50),q)*v*(1.12-.34*smoothstep(.9,-.9,y)); float rack=smoothstep(-.02,-.10,y)*step(.10,fract(o.x*4.35+id)), led=step(.55,x)*step(x,.80)*step(abs(y+.42),.13); in_=mix(mix(off*1.6,in_,smoothstep(.2,.5,v)),in_*vec3(.62,.50,.46),rack*.6); in_*=brown; in_+=vec3(.10,.95,.62)*led*.8*step(.45,hash(floor(time*(2.+q*5.))+floor(o.x*8.7+id)*11.)); // racks with their lamps
        off+=idle*vec3(.10,1.,.62)*step(.55,x)*step(x,.80)*step(abs(y+.42),.15)*(.25+.75*smoothstep(.2,1.,sin(time*2.1-f*.9+q*1.2)))*.9; c=mix(off,in_+sky(R,sun)*F*.25,on); }
      else if(l<64.5) c=mix(vec3(.55,.50,.45),vec3(1.5,1.35,1.),.9);
      else if(l<65.5) c=mix(k*.55+sky(R,sun)*.06,vec3(2.2,.16,.10),lamp.x);
      else if(l<66.5) c=mix(k*.6,vec3(2.,.80,.05),lamp.y); else if(l<67.5) c=mix(k*.6,vec3(2.,.80,.05),lamp.z);
      else if(l<68.5) c=vec3(1.25,1.0,.62);
      else if(l<69.5){ float on=smoothstep(.0,.5,pw)*(pw<1.?step(.4,hash(floor(time*17.))):1.); c=mix(vec3(.03,.02,.05)+vec3(.05,.03,.06)*step(.5,fract(o.y*7.))+sky(R,sun)*.05,mix(vec3(1.,.46,.12),vec3(1.25,.98,.58),smoothstep(0.,1.5,o.y))*brown,on); }
      else c=mix(vec3(.30,.03,.04),vec3(2.4,.18,.12),warn);
      c*=1.-.72*dim*step(l,69.5); c*=1.-.30*idle*step(l,.5); c+=k*vec3(1.6,.05,.04)*warn*exp(-length(o.xy-vec2(2.18,5.6))*.9)*.5;
      c=mix(c,vec3(.36,.05,.17)*(.35+.9*dot(c,vec3(.3,.5,.2))),quiet); gl_FragColor=vec4(mix(haze(c,w),c,dim*.85),1.); }`)}),Yp=new ji(new Uint8Array([255,255,255,255]),1,1);Yp.needsUpdate=!0;var Bo=(i,{c:e=16777215,shine:t=.6,metal:n=0,map:s,...r}={})=>new Et({side:fn,transparent:!!s,depthWrite:!s,uniforms:{...Mi,kind:{value:i},c:{value:new Tt(e)},shine:{value:t},metal:{value:n},map:{value:s||Yp},head:{value:1e4},from:{value:-1},hot:{value:0},skip:{value:new ze(-9,-9)},run:{value:new ze(-9,0)},...r},vertexShader:`attribute vec2 a;attribute float e;varying vec3 w,n;varying vec2 v,u;varying float q;uniform float head;uniform int kind;
    void main(){ v=uv;u=a;q=e;n=normal; vec3 p=position; if(kind>2) p.y*=smoothstep(head+.02,head-.7,a.x); w=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:Tr(`${qp} varying vec3 w,n;varying vec2 v,u;varying float q;uniform int kind;uniform vec3 c;uniform float shine,metal,head,from,hot;uniform vec2 skip,run;uniform sampler2D map;
    void main(){ vec3 N=vec3(0.,1.,0.), k=c, add=vec3(0.); float a=1., sh=shine, me=metal, d=length(w-cameraPosition), near=plain<.5?1.-smoothstep(12.,34.,d):0., e=fwidth(u.y);
      if(kind==0){ a=texture2D(map,v).a; if(a<.02) discard; }
      else if(kind==1){ k=mix(vec3(.50,.022,.19),vec3(.66,.060,.17),smoothstep(-16.,12.,w.x)); vec2 g=w.xz/1.5, f=abs(fract(g)-.5), s=fwidth(g); float l=max(1.-smoothstep(0.,s.x*1.2,.5-f.x),1.-smoothstep(0.,s.y*1.2,.5-f.y)); k*=1.+.14*l*(1.-smoothstep(.15,.5,max(s.x,s.y))); k*=1.+(ns(w.xz*.7)-.5)*.10;
        float weave=sin(w.x*56.5)*sin(w.z*56.5)*.012; N=normalize(vec3(((ns(w.xz*2.1)-.5)*.035+weave)*near,1.,((ns(w.xz*2.1+9.)-.5)*.035+weave)*near)); } // the glass cloth under the varnish
      else if(kind==2){ N=normalize(n); float p=smoothstep(56.5,59.9,fract((u.x-time*7.+q)/60.)*60.); add=vec3(1.5,1.05,.45)*p*p; }
      else { float edge=head-.10*sin(u.y*9.)*hot; if(u.x<from||u.x>edge) discard; N=normalize(n);
        if(kind==3){ float s=ns(vec2(u.x*1.3,u.y*60.)); N=normalize(N+vec3((s-.5)*.10,0.,(ns(vec2(u.x*3.,u.y*40.+9.))-.5)*.10)); vec2 q2=w.xz*24.,i2=floor(q2); float g=step(.991,h2(i2))*(1.-smoothstep(.15,.5,length(fract(q2)-.5))); add=vec3(2.,1.5,.8)*g*smoothstep(.5,1.,sin(time*1.3+h2(i2+3.)*40.+cameraPosition.x*9.))*near; }
        else { float x=abs(u.y), l=abs(fract(u.x/1.5)-.5), s=e*.8; bool open=u.x>skip.x&&u.x<skip.y; k=vec3(.050,.022,.074)*(1.+(ns(w.xz*14.)-.5)*.22+(ns(w.xz*1.1)-.5)*.35); k*=1.-.22*(1.-smoothstep(.05,.13,abs(abs(x-.5)-.31))); // the wheels polish two tracks in each lane
          float paint=open?0.:(1.-smoothstep(.045,.045+s,x))*smoothstep(.27,.25,l); paint=max(paint,(1.-smoothstep(.016,.016+s,abs(x-.90)))*.55*(open&&(shine>.41||u.y<0.)?0.:1.)); k=mix(k,vec3(.95,.80,.62)*(.8+.2*ns(w.xz*9.)),paint); N=normalize(N+vec3(ns(w.xz*11.)-.5,0.,ns(w.xz*11.+5.)-.5)*.10);
          if(run.x>-8.){ float q=u.x/1.15, id=(floor(q)+.5)*1.15; vec2 b=vec2(u.x-id,x-.84); float r=length(b), lit_=smoothstep(id-.1,id+.25,run.x), wave=exp(-max(0.,run.x-id)*.55); add+=vec3(1.9,1.02,.34)*lit_*((1.-smoothstep(.060,.060+max(s,.02),r))*(.55+1.6*wave+run.y)+exp(-r*r*22.)*(.10+.55*wave+.22*run.y))*step(from+3.2,id); } } } // lamps along the edge of the new road
      vec3 o=flat_(k,N,w,sh,me)+add; if(hot>0.) o=mix(o,vec3(1.7,.60,.10)+vec3(.5,.35,.1)*ns(w.xz*7.+time),clamp(hot*exp(-(head-u.x)*.75),0.,.92)); gl_FragColor=vec4(haze(o,w),a); }`)}),jt=(i,e,t)=>new gi(i,e,t),Mn=(i,e,t,n=24)=>new ys(i,e,t,n);function ti(i,e,t,n,s=.04){let r=new ks,a=i/2-n,o=t/2-n;n=Math.max(.02,n-s+.04),r.absarc(a,o,n,0,Math.PI/2),r.absarc(-a,o,n,Math.PI/2,Math.PI),r.absarc(-a,-o,n,Math.PI,Math.PI*1.5),r.absarc(a,-o,n,Math.PI*1.5,Ys);let l=new dr(r,{depth:e-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2,curveSegments:5});return l.rotateX(-Math.PI/2),l.translate(0,s,0),l}var Zp=(i,e,t,n,s=1)=>[Ke(jt(.34*s,.1*s,.26*s),ya,{tint:Hn,at:[i+n*.14*s,e,t]}),Ke(jt(.1*s,e,.26*s),ya,{tint:Hn,at:[i+n*.28*s,e/2,t]}),Ke(jt(.42*s,.1*s,.26*s),ya,{tint:Hn,at:[i+n*.46*s,.06*s,t]}),Ke(jt(.62*s,.05*s,.4*s),Si,{tint:Hn,at:[i+n*.46*s,.03*s,t]})],Jp=i=>i.rows||7,$p=i=>(i.h-.85)/(Jp(i)-1);function h_(i){let{w:e,h:t,d:n,body:s=3873880,trim:r=Wp}=i,a=[Ke(ti(e,t,n,.22),s,{tint:xn,at:[0,.3,0]}),Ke(ti(e+.14,.2,n+.14,.24),r,{tint:xn,at:[0,t+.22,0]}),Ke(ti(e-.5,.1,n-.5,.12),Rn,{at:[0,t+.38,0]}),Ke(ti(e+.12,.14,n+.12,.24),r,{tint:xn,at:[0,.26,0]})],o=6;for(let f of[-1,1])for(let u=0;u<o;u++)a.push(...Zp(f*e/2,.86,(u-(o-1)/2)*n/(o+.2),f));let l=6,c=Jp(i),h=f=>(f-(l-1)/2)*e*.15;for(let f=0;f<c;f++){let u=.66+f*$p(i);u>1.62&&a.push(Ke(jt(e*.93,.035,.09),s,{tint:xn,at:[0,u-.17,n/2+.045]}));for(let d=0;d<l;d++)(Math.abs(h(d))>1.2||u>1.62)&&a.push(Ke(jt(e*.124,.27,.04),Ma,{tint:1+f+d/16,at:[h(d),u,n/2+.045]}))}a.push(Ke(jt(2.24,1.34,.09),r,{tint:xn,at:[0,.8,n/2+.03]}),Ke(jt(2.02,1.2,.05),Ma,{at:[0,.72,n/2+.06],tint:a_}),Ke(jt(2.5,.07,.42),r,{tint:xn,at:[0,1.52,n/2+.2]}),Ke(jt(.05,1.2,.06),r,{at:[0,.72,n/2+.07]}));for(let f of[-1,1])a.push(Ke(Mn(.55,.62,.24),ci,{tint:xn,at:[f*e*.24,t+.52,-.1]}),Ke(Mn(.46,.46,.05),Rn,{at:[f*e*.24,t+.635,-.1]}));return a.push(Ke(jt(.7,.34,.5),Si,{at:[0,t+.6,-n*.28]}),Ke(Mn(.05,.05,.7,8),Rn,{at:[e*.42,t+.75,n*.3]}),Ke(Mn(.13,.16,.26,14),13836602,{tint:o_,at:[e*.42,t+1.16,n*.3]}),Ke(Mn(.1,.1,.02,16),ci,{at:[-e*.4,t+.43,n*.34]})),Jn(a)}var u_=()=>Jn([0,1,2,3].map(i=>Ke(jt(.86,.03,.13),ci,{tint:xn,rot:[0,i*Math.PI/4,0]})).concat(Ke(Mn(.1,.1,.07,12),Rn)));function f_(){let e=(t,n,s)=>Array.from({length:8},(r,a)=>Ke(jt(.085,.07,.03),(a+s)%2?Rn:ci,{at:[-.3+a*.085,n,t*.402]}));return Jn([Ke(ti(1.5,.32,.74,.17,.06),16761876,{tint:xn,at:[0,.2,0]}),Ke(ti(.84,.31,.64,.15,.07),16761876,{tint:xn,at:[-.08,.5,0]}),Ke(jt(.66,.17,.735),Ma,{tint:Wc,at:[-.08,.65,0]}),Ke(jt(.935,.17,.48),Ma,{tint:Wc,at:[-.08,.65,0]}),Ke(jt(.28,.14,.2),ci,{at:[-.08,.87,0],tint:Xp}),Ke(jt(1.36,.1,.66),Rn,{at:[0,.17,0]}),...[-1,1].map(t=>Ke(jt(.07,.09,.7),Si,{tint:Hn,at:[t*.755,.24,0]})),...[-1,1].flatMap(t=>[...e(t,.44,0),...e(t,.37,1),Ke(jt(.1,.06,.08),16761876,{tint:xn,at:[.22,.6,t*.4]}),...[-.46,.46].flatMap(n=>[Ke(Mn(.18,.18,.15,18),Rn,{tint:Fu,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),Ke(Mn(.1,.1,.165,14),Si,{tint:Fu,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),Ke(jt(.17,.045,.17),Rn,{tint:Fu,at:[n,.18,t*.33]})]),Ke(jt(.05,.11,.17),ci,{at:[.78,.39,t*.23],tint:s_}),Ke(jt(.05,.11,.17),10228264,{at:[-.78,.39,t*.23],tint:r_}),Ke(jt(.055,.11,.07),14711312,{at:[-.776,.39,t*.345],tint:t<0?Up:Op}),Ke(jt(.055,.09,.06),14711312,{at:[.776,.39,t*.35],tint:t<0?Up:Op})])])}var d_=()=>Jn([-1,1].flatMap(i=>[Ke(ti(2.1,.5,.42,.2),Rn,{at:[0,.02,i*.62]}),...[-.7,-.23,.23,.7].map(e=>Ke(Mn(.15,.15,.46,14),ci,{at:[e,.27,i*.62],rot:[Math.PI/2,0,0]})),...Array.from({length:9},(e,t)=>Ke(jt(.08,.04,.46),Si,{at:[-.84+t*.21,.525,i*.62]}))]).concat(Ke(Mn(.42,.46,.16,20),Rn,{at:[0,.52,0]}))),p_=()=>Jn([Ke(ti(1.9,.62,1.25,.2,.07),Vc,{tint:xn,at:[-.12,.58,0]}),Ke(ti(.86,.95,.62,.12,.05),Vc,{tint:xn,at:[.22,1.16,.3]}),Ke(jt(.955,.54,.46),Ma,{tint:Wc,at:[.22,1.68,.3]}),Ke(jt(.66,.54,.715),Ma,{tint:Wc,at:[.24,1.68,.3]}),Ke(ti(.5,.3,1.16,.1),ci,{tint:xn,at:[-.95,.86,0]}),Ke(Mn(.07,.07,.5,10),Rn,{at:[-.55,1.4,-.35]}),Ke(Mn(.1,.12,.16,12),16742943,{at:[.22,2.18,.3],tint:Xp}),...[0,1,2].map(i=>Ke(jt(.3,.03,.03),Rn,{at:[-.55,1,.64]})).map((i,e)=>i.translate(0,-e*.09,0))]),zp=(i,e)=>Ke(Ip([0,0,0],[i,0,0],e),Vc,{tint:xn}),kp=i=>Ke(Mn(i,i,.34,16),ci,{tint:xn,rot:[Math.PI/2,0,0]}),m_=()=>Jn([Ke(new ys(.34,.34,.66,16,1,!1,0,Math.PI),ya,{tint:Hn,rot:[Math.PI/2,0,0],at:[.2,-.06,0]}),...[-.24,-.08,.08,.24].map(i=>Ke(new no(.055,.2,6),ci,{at:[-.02,-.42,i],rot:[0,0,Math.PI*.85]}))]),g_={can:i=>({r:.8,g:[Ke(Mn(.54,.54,1.02),i,{tint:xn,at:[0,.62,0]}),Ke(Mn(.5,.54,.05),i,{tint:xn,at:[0,1.155,0]}),Ke(Mn(.5,.5,.04),Si,{tint:Hn,at:[0,1.185,0]}),Ke(Mn(.505,.54,.07),i,{tint:xn,at:[0,.08,0]}),...[0,1].map(e=>Ke(jt(.72,.012,.05),Rn,{at:[0,1.208,0],rot:[0,Math.PI/4+e*Math.PI/2,0]})),Ke(new ys(.545,.545,.98,8,1,!0,-.35,.7),ci,{at:[0,.62,0]}),...[.3,.56,.82].map(e=>Ke(jt(.16,.05,.02),Rn,{at:[0,e+.06,.548]})),Ke(Mn(.64,.66,.05),Rn,{at:[0,.025,0]})]}),res:()=>({r:.85,g:[Ke(jt(.92,.3,.6),1905702,{tint:xn,at:[0,.19,0]}),...[-1,1].flatMap(i=>[Ke(jt(.2,.335,.62),Si,{tint:Hn,at:[i*.5,.19,0]}),Ke(new ys(.02,.16,.2,4,1,!1,Math.PI/4),Si,{tint:Hn,scale:[1,1,2.6],at:[i*.62,.1,0]})])]}),cap:()=>({r:.75,g:[Ke(ti(.7,.4,.56,.06),13208154,{tint:xn,at:[0,.03,0]}),...[-1,1].map(i=>Ke(ti(.2,.44,.6,.05),Si,{tint:Hn,at:[i*.4,.02,0]}))]}),chip:()=>({r:1.5,g:[Ke(ti(1.8,.42,1.8,.08),2167851,{tint:xn,at:[0,.16,0]}),Ke(Mn(.1,.1,.012,14),ci,{at:[-.66,.586,.66]}),...[-1,1].flatMap(i=>[-.6,-.2,.2,.6].flatMap(e=>Zp(i*.9,.3,e,i,.62)))]}),xtal:()=>({r:1,g:[Ke(ti(1.4,.4,.6,.29,.07),Si,{tint:Hn,at:[0,.06,0]}),Ke(ti(1.56,.07,.76,.37,.02),Si,{tint:Hn,at:[0,.02,0]})]}),coil:()=>({r:.95,g:[Ke(new ts(.46,.17,10,30),3107644,{rot:[Math.PI/2,0,0],at:[0,.27,0]}),...Array.from({length:17},(i,e)=>{let t=e/19*Ys+.5;return Ke(new ts(.215,.042,6,12),14711354,{tint:Hn,rot:[0,-t,0],at:[Math.cos(t)*.46,.27,Math.sin(t)*.46]})})]})};function Lo(i,e=.9){let t=i.map(s=>new ze(...s)),n=[t[0].clone()];for(let s=1;s<t.length-1;s++){let r=t[s-1],a=t[s],o=t[s+1],l=Math.min(e,r.distanceTo(a)/2,a.distanceTo(o)/2),c=a.clone().lerp(r,l/r.distanceTo(a)),h=a.clone().lerp(o,l/a.distanceTo(o));for(let f=0;f<=8;f++){let u=f/8;n.push(new ze(c.x*(1-u)**2+2*a.x*u*(1-u)+h.x*u*u,c.y*(1-u)**2+2*a.y*u*(1-u)+h.y*u*u))}}return n.push(t.at(-1).clone()),Kp(n)}function Kp(i){let e=[0];for(let s=1;s<i.length;s++)e.push(e[s-1]+i[s].distanceTo(i[s-1]));let t=e.at(-1),n=s=>{s=An(s,0,t);let r=1,a=e.length-1;for(;r<a;){let l=r+a>>1;e[l]<s?r=l+1:a=l}let o=(s-e[r-1])/(e[r]-e[r-1]||1);return[wi(i[r-1].x,i[r].x,o),wi(i[r-1].y,i[r].y,o)]};return{out:i,at:e,len:t,pos:n,dir:(s,r=.35)=>{s=An(s,r,t-r);let a=n(s-r),o=n(s+r);return Math.atan2(-(o[1]-a[1]),o[0]-a[0])}}}var jp=i=>i.map((e,t)=>{let n=i[Math.max(0,t-1)],s=i[Math.min(i.length-1,t+1)],r=t&&t<i.length-1,a=e.clone().sub(n).normalize(),o=s.clone().sub(e).normalize(),l=(r?a.clone().add(o):t?a:o).normalize(),c=1/Math.max(.5,r?l.dot(a):1);return[-l.y*c,l.x*c]}),zu=(i,e,t)=>{let n=jp(i.out),s=i.out.map((r,a)=>new ze(r.x+n[a][0]*e,r.y+n[a][1]*e));return Kp(t?s.reverse():s)};function ku(i,e,t=[]){let n=[],s=[],r=[],a=[],o=[];i.forEach((c,h)=>{let f=jp(c.out);for(let u=0;u<e.length-1;u++){let[d,g]=e[u],[A,p]=e[u+1],m=Math.hypot(A-d,p-g),x=-(p-g)/m,b=(A-d)/m,_=n.length/3;c.out.forEach((E,T)=>{let[v,M]=f[T];for(let[O,R]of[e[u],e[u+1]])n.push(E.x+v*O,R,E.y+M*O),s.push(v*x,b,M*x),r.push(c.at[T],O),a.push(t[h]||0);T&&o.push(_+2*T-2,_+2*T-1,_+2*T,_+2*T,_+2*T-1,_+2*T+1)})}});let l=new nn().setAttribute("position",new Bt(n,3)).setAttribute("normal",new Bt(s,3)).setAttribute("a",new Bt(r,2)).setAttribute("e",new Bt(a,1));return l.setIndex(o),l}var zc=1.5,Gp=4.7,Gu=2,v_=2.6,_a=9;function Vu({i,o:e,fi:t,fo:n},{every:s,seed:r=0,inside:a=3,fork:o=0,line:l=0,calls:c}){let h=.03333333333333333,f={i,o:e,fi:t,fo:n},u={};for(let M in f)if(f[M]){let O=f[M],R=Math.ceil(O.len*4),N=Array.from({length:R+1},(V,J)=>{let S=J/4,G=Math.abs(O.dir(S+.45)-O.dir(S-.45))/.9,j=M==="i"||M==="fi"?O.len-S:S;return Math.min(Gp,Math.sqrt(1.9/Math.max(.02,G)),j<3.5?2.5:9)});for(let V=R-1;V>=0;V--)N[V]=Math.min(N[V],Math.sqrt(N[V+1]**2+2*1.7*.25));u[M]=V=>N[An(Math.round(V*4),0,R)]}let d=(M,O,R)=>{let N=[1e9],V=Array.from({length:Math.ceil(O.len*5)},(J,S)=>O.pos(S/5));for(let J=R;J<M.len;J+=.2){let[S,G]=M.pos(J);V.forEach(([j,K],ge)=>{let ee=Math.hypot(S-j,G-K);ee<N[0]&&(N=[ee,J,ge/5])})}return N},g=1e9,A=-1e9,p=0;if(t){let M=d(t,e,o-3);g=M[1],A=e.len-M[2];for(let O=n.len;O>0;O-=.1){let[R,N]=n.pos(O),V=n.len-O,[J,S]=e.pos(e.len-V);if(Math.hypot(R-J,N-S)>.12){p=V;break}}}let m=c?c.length:Math.round(kn/s),x=[],b=[],_=[],E=c||Array.from({length:m},(M,O)=>(O+.5+.22*Math.sin(O*2.4+r))*s),T=[],v=0;for(let M=0;M<kn*30*4;M++){let O=M*h,R=O%kn,N=t&&R>bi+.25&&R<Vn+.7,V=t&&R>bi+.25&&R<Vn-1.2;for(;v<m*4&&E[v%m]+kn*Math.floor(v/m)<=O;)T.push(0),v++;let J=(S,G)=>x.push({way:S,s:0,v:G,a:0,p:0,q:0,on:0,l:0,r:0,born:O,rec:[],roll:0});T.length&&!x.some(S=>(S.way==="i"||S.way==="fi")&&S.s<3)&&(T.pop(),J("i",Gp));for(let S of b)if(!S.gone&&S.at<=O&&!(S.way==="o"&&t&&R>bi-3&&R<Vn+.7)&&!x.some(G=>G.way===S.way&&G.s<3)){S.gone=!0,J(S.way,1);break}for(let S of x){let G=f[S.way],j=S.way==="o"||S.way==="fo",K=G.len-S.s,ge=u[S.way](S.s+.3),ee=1e9,he=0,ve=H=>{H-S.s-zc/2<ee&&H>S.s&&(ee=H-S.s-zc/2,he=S.v)};!j&&t&&(S.way==="i"&&V&&S.s<o-3.2&&(S.way="fi"),S.way==="fi"&&!V&&R>Vn-1.2&&S.s<o-5&&(S.way="i"),S.s<o&&R>bi+.25&&R<Fo&&(ge=Math.min(ge,2.7)),S.way==="fi"&&R>bi&&R<Fo+.1&&S.s<o-2.8&&ve(o-1.95),S.way==="i"&&N&&S.s<l&&ve(l)),S.way==="fi"&&S.s<g-2.4&&x.some(H=>{let Ie=f[H.way].len-H.s;return H.way==="o"&&Ie>A-1.6&&Ie<A+2.2+(H.v+1)*1.7})&&ve(g-1.75),S.way==="o"&&K>A+2.2&&x.some(H=>H.way==="fi"&&H.s>g-2.2&&H.s<g+2)&&ve(G.len-A-1.7),S.way==="fo"&&K>p+2&&x.some(H=>{let Ie=f[H.way].len-H.s;return H.way==="o"&&Ie>p-1.4&&Ie<p+2+H.v*1.05})&&ve(G.len-p-1.1);for(let H of x)if(H!==S){let Ie=f[H.way];if((H.way==="o"||H.way==="fo")!==j)continue;let st=H.way===S.way,Re=j?K-(Ie.len-H.s):H.s-S.s;if(Re<=0||!st&&(j?Ie.len-H.s>p+.4:H.s>o+1.3||S.s>o+1.3))continue;Re-zc<ee&&(ee=Re-zc,he=S.v-H.v)}let Be=.75+Math.max(0,S.v*.85+S.v*he/(2*Math.sqrt(Gu*v_))),nt=An(Gu*(1-(S.v/Math.max(.3,ge))**4-(ee<900?(Be/Math.max(.05,ee))**2:0)),-6,Gu);S.a+=(nt-S.a)*.4}for(let S of x){let G=f[S.way],j=Math.max(0,S.v+S.a*h);S.a=(j-S.v)/h,S.s+=(S.v+j)/2*h,S.v=j,S.roll+=j*h,S.q+=((-S.a*.03-S.p)*150-S.q*11)*h,S.p+=S.q*h;let K=S.a<-.55||S.v<.12?1:0,ge=S.way==="i"&&N&&S.s>o&&S.v<1.2&&S.s>l-9;S.on+=(K-S.on)*.36,S.l+=((ge||S.way==="fi"&&S.s<o+2.6?1:0)-S.l)*.5,S.r+=((ge||S.way==="fo"&&G.len-S.s>p-1.5?1:0)-S.r)*.5;{let[ee,he]=G.pos(S.s),ve=G.dir(S.s,.5),Be=S.rec.length?S.rec.at(-_a+2):ve,nt=ve;for(;nt-Be>Math.PI;)nt-=Ys;for(;nt-Be<-Math.PI;)nt+=Ys;let H=An(G.dir(S.s+.7)-G.dir(S.s-.1),-.6,.6);S.rec.push(ee,he,nt,S.on,S.l,S.r,S.p,S.roll,H*S.v)}}for(let S=x.length;S--;){let G=x[S],j=f[G.way];G.s<j.len-.02||(x.splice(S,1),(G.way==="i"||G.way==="fi")&&b.push({way:G.way==="i"?"o":"fo",at:O+a}),G.born>=kn*2&&G.born<kn*3&&_.push(G))}}return _.map(M=>({fresh:M.way[0]==="f",gate:M.way==="fi",t0:M.born-kn*2,n:M.rec.length/_a,d:new Float32Array(M.rec)}))}var kc=2.7,Wu=.2,Gc=2,zn=Wu+Gc*kc,va=[-5,-17.2],A_=[[-5.2,-20.35],[-5.9,-20.5]];function em(i){let e=new In,t=new In,n=Es,s=new di,r=new di,a=new ai({colorWrite:!1,side:fn});e.add(t);let o=(I,$,k=0,re=0,we=n)=>{let ke=new zt(I,$);return ke.position.set(k,we,re),ke.frustumCulled=!1,t.add(ke),ke},l=(I,$=0,k=0,re=n)=>{let we=new zt(I,a);we.position.set($,re,k),we.frustumCulled=!1,s.add(we)},c=o(new Jt(900,320),new Et({depthWrite:!1,uniforms:{time:Mi.time,plain:Mi.plain,nz:Mi.nz},vertexShader:c_,fragmentShader:Tr(`${Qp}varying vec3 w;void main(){ vec2 a=(w.xy-cameraPosition.xy)/(cameraPosition.z-w.z); vec3 c=mix(rim(a.x),mix(vec3(1.,.13,.45),vec3(1.,.62,.30),smoothstep(-.4,.4,a.x)),smoothstep(0.,.25,a.y));
    float r=length(a-vec2(-.10,.05)), e=fwidth(r); vec3 disc=mix(vec3(1.,.62,.26),vec3(1.,.88,.58),smoothstep(-.03,.11,a.y)); c+=vec3(.42,.24,.06)*exp(-r*7.)+vec3(.5,.25,.05)*exp(-max(0.,r-.084)*42.)*.55; c=mix(c,disc,1.-smoothstep(.0845-e,.0845+e,r));
    if(plain<.5&&a.y>.01&&a.y<.31){ vec2 q=vec2(a.x*3.2-time*.0035,a.y*19.); float f=ns(q)*.55+ns(q*vec2(2.3,2.1)+7.)*.28+ns(q*vec2(5.1,4.3)+time*.01)*.17, k=smoothstep(.50,.78,f)*smoothstep(.015,.06,a.y)*(1.-smoothstep(.17,.30,a.y)), up=smoothstep(.50,.78,ns(q+vec2(0.,-.30))*.55+ns(q*vec2(2.3,2.1)+vec2(7.,6.4))*.28+.085); // thin clouds, burning on the side of the sun
    vec3 cl=mix(vec3(1.,.70,.40),vec3(.93,.25,.44),clamp(up+r*.9,0.,1.)); c=mix(c,cl,k*(r<.0845?.62:.55)); } gl_FragColor=vec4(c,1.); }`)}),0,-240,40);c.renderOrder=.6;let h=o(new nn().setAttribute("position",new Bt(new Float32Array(9),3)),new ai({colorWrite:!1,depthWrite:!1}));h.renderOrder=-9,e.add(h),o(new Jt(320,240).rotateX(-Math.PI/2),Bo(1,{shine:.62}),0,-100).renderOrder=.5;let f=[{x:-9.5,z:-38,k:"1"},{x:1,z:-41.5,k:"2"},{x:7.6,z:-39,k:"N"}],u={x:-2.9,z:-23.6},d={w:5.2,h:4.6,d:3.6},g={w:3.9,h:3.5,d:2.9,rows:6,body:Vc,trim:ci},A={two:Lo([[1,-3],[1,-25],[1,-41.2]],2),one:Lo([[-16,-18],[-16,-22],[-9.5,-28.5],[-9.5,-37.7]],2),n:Lo([[17,-21],[17,-24],[7.6,-33.4],[7.6,-38.7]],2),fresh:Lo([[1,-3],[1,-14.9],[-2.9,-18.8],[-2.9,-23.7]],2.2)},p=11.9,m=A.fresh.len-1.55,x=[...f.map(I=>[I.x,I.z,4.1]),[u.x,u.z,3.6],[...va,1],[-5.5,-20.4,1.9],[-2.7,-12.2,1.2],[-1.1,-11.5,1.1],[-4.4,-14.4,1.2],[-1.5,-14.7,1]],b=(I,$,k)=>x.every(re=>Math.hypot(re[0]-I,re[1]-$)>re[2]+k);for(let I of Object.values(A))for(let $=0;$<=I.len;$+=.8)x.push([...I.pos($),1.75]);let _=[],E=[],T=[],v=(I,$)=>{let k=Lo(I,.02),re=[];for(let we=0;we<=k.len;we+=.6){let ke=k.pos(we);if(!b(...ke,$*.15))return;re.push([...ke,$*.15+.1])}x.push(...re);for(let we=0;we<$;we++){let ke=(we-($-1)/2)*.3;_.push(zu(k,ke)),E.push(vn(0,60));for(let[D,te,X]of[[0,0,1],[k.len,I.length-2,I.length-1]]){let tt=k.pos(D),Je=Math.atan2(I[X][1]-I[te][1],I[X][0]-I[te][0]);T.push([tt[0]-Math.sin(Je)*ke,tt[1]+Math.cos(Je)*ke])}}};v([[-9,-9],[-5.4,-9],[-4.2,-10.2],[-2.6,-10.2]],4),v([[4.4,-12],[4.4,-19],[8.4,-23],[8.4,-27]],5),v([[-1.6,-28],[-1.6,-33],[-4.4,-35.8],[-4.4,-50]],6),v([[-6.3,-24],[-6.3,-27.6],[-4.7,-29.2],[-4.7,-34]],5),v([[-9.6,-14.6],[-7.6,-14.6],[-7,-15.2],[-7,-18]],3);for(let I=0;I<1300&&_.length<220;I++){let $=vn()**(I<400?3.5:1.2),k=3+Math.floor(vn(0,4)),re=Math.floor(vn(0,8))*Math.PI/4,we=re+(vn()<.5?1:-1)*Math.PI/4,ke=vn()<.5?re:we,D=[[vn(-1,1)*(8+$*26),-8-$*62]];for(let[te,X]of[[re,vn(2,6)],[we,vn(1.5,4)],[ke,vn(1,5)]]){let tt=D.at(-1);D.push([tt[0]+Math.cos(te)*X,tt[1]+Math.sin(te)*X])}v(D,k)}o(ku(_,[[-.055,.004],[-.03,.03],[.03,.03],[.055,.004]],E),Bo(2,{c:16749977,shine:1.2,metal:.25})),o(Jn(T.map(([I,$])=>new fo(.055,.15,14).rotateX(-Math.PI/2).translate(I,.034,$))),Bo(0,{c:16756832,metal:.7}));let M=document.createElement("canvas");M.width=1024,M.height=512;let O=M.getContext("2d"),R=[],N=I=>{let $=R.indexOf(I);return $<0&&($=R.push(I)-1),$},V=[],J=[],S=(I,$,k,re,we,ke,D)=>{let te=N(I),X=new Jt($,$*(D?.25:.4)),tt=X.attributes.uv;for(let Je=0;Je<4;Je++)tt.setXY(Je,(te%4+tt.getX(Je))/4,1-(Math.floor(te/4)+1-tt.getY(Je))/8);D||X.rotateX(-Math.PI/2),J.push(X.translate(re,we,ke).applyMatrix4(k))},G=["503","404","200","502","504","429","301","418"],j=["NE555","RAFT","PAXOS","SRE-1"],K=[3057382,9059824,1911659,3057382],ge=0,ee=(I,$,k,re,we)=>{let ke=g_[I](K[we%4]),D=new Ht().makeRotationY(re).setPosition($,0,k),te=Math.abs(re)>.8?new Ht().makeRotationY(0).setPosition($,0,k):D;return V.push(...ke.g.map(X=>X.applyMatrix4(D))),I==="res"&&S(G[we%8],1.05,D,0,.352,0),I==="chip"&&(S(j[we%4],1.5,D,0,.592,-.12),S("2026",.9,D,.18,.592,.34)),I==="can"&&S("100\xB5F",1,te,0,1.215,0),I==="xtal"&&S("16.000",1.1,D,0,.472,0),S({can:"C",res:"R",cap:"C",chip:"U",xtal:"Y",coil:"L"}[I]+ ++ge,.9,new Ht().setPosition($,0,k),I==="chip"?-1:.1,.018,ke.r*(I==="chip"?.95:1)+.22),x.push([$,k,ke.r]),ke.r};ee("res",-1.1,-11.5,0,0),ee("can",-2.7,-12.2,.4,0),ee("cap",-6.2,-11.6,-Math.PI/4,0),ee("chip",-9,-21.6,0,0),ee("coil",-4.4,-14.4,0,0),ee("xtal",-1.5,-14.7,Math.PI/4,0),ee("res",3.9,-19.5,0,1);let he=["res","can","chip","cap","res","coil","cap","xtal","res"];for(let I=0,$=0;I<900&&$<58;I++){let k=vn()**(I<200?3:1.2),re=-11-k*62,we=vn(-1,1)*(7+k*30),ke=he[$%9];b(we,re,{chip:1.55,can:.85}[ke]||1)&&(ee(ke,we,re,Math.floor(vn(-1,2))*Math.PI/4,$+2),$++)}for(let I=0;I<46;I++){let $=I*2.4,k=.09*Math.sqrt(I)*1.25,re=Math.max(0,.52-k*.75);V.push(Ke(new es(.125,9,7),ya,{tint:Hn,at:[va[0]+Math.cos($)*k,.11+re,va[1]+Math.sin($)*k]}))}for(let I=0;I<46;I++){let $=(I-22.5)*4.4+vn(-1.5,1.5),k=-vn(76,104),re=vn()**2*6+1.4,we=vn(2.4,5.6);V.push(Ke(jt(we,re,3),4856914,{at:[$,re/2,k]}),Ke(jt(we+.4,.25,3.3),Wp,{at:[$,re,k]})),I%3===0&&V.push(Ke(Mn(.06,.06,3,6),Rn,{at:[$+we*.3,re+1.5,k]}))}let ve=Jn(V);o(ve,ga({quiet:{value:.22}})),l(ve);let Be=1.16,nt=(I,$,k,re)=>{let we=o(ku(I,k?[[-.99,$+.1],[-.975,$+.116],[.975,$+.116],[.99,$+.1]]:[[-Be,0],[-Be+.02,$+.07],[-Be+.07,$+.1],[Be-.07,$+.1],[Be-.02,$+.07],[Be,0]]),Bo(k?4:3,{c:16628844,shine:k?$?.4:.42:1,metal:k?0:1,...re}));we.renderOrder=k?.2:.3},H=[A.one,A.two,A.n],Ie={value:m},Ge={value:0},st={value:new ze(-9,0)},Re={value:p-2.3};nt(H,0,0),nt(H,0,1,{skip:{value:new ze(p-2.4,p+3.4)}}),nt([A.fresh],-.004,0,{head:Ie,from:Re,hot:Ge}),nt([A.fresh],-.004,1,{head:Ie,from:Re,hot:Ge,run:st,skip:{value:new ze(-9,p+3)}});let $e=(I,$)=>{let k=o(ku(I,[[-1.62,.01],[-1.16,.01],[1.16,.01],[1.62,.01]]),new Et({side:fn,transparent:!0,depthWrite:!1,uniforms:{head:{value:1e4},from:{value:-1},plan:{value:0},...$},vertexShader:"attribute vec2 a;varying vec2 u;varying vec3 w;void main(){u=a;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Tr("varying vec2 u;varying vec3 w;uniform float head,from,plan;void main(){ if(u.x<from) discard; float v=abs(u.y), e=fwidth(u.y); vec4 c=vec4(.10,.0,.06,.62*pow(1.-smoothstep(1.10,1.60,v),1.6)*(1.-smoothstep(40.,80.,-w.z))); if(u.x>head) c=vec4(1.,.88,.78,plan*.85*(1.-smoothstep(.035,.035+e,abs(v-1.05)))*step(.24,abs(fract(u.x/.9)-.5))); gl_FragColor=c; }")}));return k.renderOrder=0,k},it={value:0};$e(H),$e([A.fresh],{head:Ie,from:Re,plan:it});let Qe=(I,$,k,re,we)=>{let ke=document.createElement("canvas");ke.width=512,ke.height=Math.round(512*we/re);let D=ke.getContext("2d"),te=new mi(ke);te.colorSpace=gn,te.anisotropy=4;let X=()=>{D.fillStyle=$,D.fillRect(0,0,ke.width,ke.height),D.strokeStyle=k,D.lineWidth=16,D.strokeRect(18,18,ke.width-36,ke.height-36),D.fillStyle=k,D.textAlign="center",D.textBaseline="middle",D.font=`700 ${ke.height*.66}px Oswald,"Arial Narrow",sans-serif`,D.fillText(I,ke.width/2,ke.height*.545),te.needsUpdate=!0};return X(),document.fonts?.load("700 40px Oswald").then(X,()=>{}),new zt(new Jt(re,we),new ai({map:te,fog:!1}))},Ct=new Jt(1,1).rotateX(-Math.PI/2).translate(0,0,.5),xe=u_(),W=[],se=(I,$,k,re,we,ke,D)=>{let te=h_($),X=$.h+1.02,tt=Jn([...[-1,1].flatMap(Xt=>[Ke(jt(.12,.8,.12),Rn,{at:[Xt*re*.32,$.h+.7,.44]}),Ke(jt(.07,.9,.07),Rn,{at:[Xt*re*.32,$.h+.72,.16],rot:[-.42,0,0]})]),Ke(jt(re+.08,we+.08,.1),Rn,{at:[0,X+we/2,.435]}),Ke(jt(re+.14,.07,.18),Si,{tint:Hn,at:[0,X+we+.05,.44]})]),Je=o(te,ga({fl:{value:new L(.66,$p($),I.x)}}),I.x,I.z),Vt=o(tt,ga(),I.x,I.z),ht=Qe(k,ke,D,re,we);ht.position.set(I.x,n+X+we/2,I.z+.5),ht.frustumCulled=!1,t.add(ht),l(te,I.x,I.z),l(tt,I.x,I.z);let It=o(Ct,new Et({transparent:!0,depthWrite:!1,blending:ca,uniforms:{a:{value:1}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x*2.,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Tr("varying vec2 u;uniform float a;void main(){ float x=abs(u.x)/(.42+u.y*.58); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(1.-smoothstep(.15,1.,x))*pow(1.-u.y,1.7)*smoothstep(0.,.03,u.y),1.); }")}),I.x,I.z+$.d/2+.06,n+.135);It.scale.set($.w*1.25,1,5.2),It.renderOrder=1;let rn=[-1,1].map(Xt=>o(xe,ga(),I.x+Xt*$.w*.24,I.z-.1,n+$.h+.675));return W.push(rn),{u:Je.material.uniforms,s:ht.material.color,l:It.material.uniforms.a}},ae=f.map((I,$)=>se(I,$===1?{...d,w:5.5,h:5.1}:d,I.k,2.3,1.7,"#2B1833","#FFF3E2")),Ce=se(u,g,"N+1",2.7,1.4,"#F0357F","#FFF6EA");[...f,u].forEach((I,$)=>S("U"+($+1)+"0",1.7,new Ht,I.x-($<3?3.9:3),.018,I.z+($<3?2.4:2.2)));let Ee=new mi(M),dt=()=>{O.clearRect(0,0,1024,512),O.fillStyle="#fff",O.textAlign="center",O.textBaseline="middle",O.font='700 52px "Space Mono",Menlo,monospace',R.forEach((I,$)=>O.fillText(I,$%4*256+128,Math.floor($/4)*64+34,244)),Ee.needsUpdate=!0};Ee.anisotropy=8;let je=J.filter(I=>I.attributes.uv.getY(3)>=0);dt(),document.fonts?.load('700 40px "Space Mono"').then(dt,()=>{}),o(Jn(je),Bo(0,{c:16771542,map:Ee,shine:.3})).renderOrder=1;let at=I=>({i:zu(I,.5),o:zu(I,-.5,!0)}),Le=at(A.two),mt=at(A.fresh),U=[Vu({...Le,fi:mt.i,fo:mt.o},{every:3,calls:i_,fork:p,line:A.two.len-4.3}),Vu(at(A.one),{every:kn/5,seed:1,inside:4}),Vu(at(A.n),{every:kn/4,seed:4,inside:5})].flat(),bt=34,gt=f_(),At=new _s(new Float32Array(bt*4),4).setUsage(Qs),Ve=new _s(new Float32Array(bt*4),4).setUsage(Qs);gt.setAttribute("ia",At).setAttribute("ib",Ve);let Pt=new or(gt,ga({},!0),bt);Pt.instanceMatrix.setUsage(Qs),Pt.position.y=n,Pt.frustumCulled=!1,t.add(Pt);let ot=new or(gt,a,bt);ot.instanceMatrix=Pt.instanceMatrix,ot.position.y=n,ot.frustumCulled=!1,r.add(ot);let vt=new Jt(6.4,2.2).rotateX(-Math.PI/2).translate(1.2,.125,0);vt.setAttribute("ia",At);let P=new or(vt,new Et({transparent:!0,depthWrite:!1,blending:gr,blendSrc:ws,blendDst:Ao,vertexShader:"attribute vec4 ia;varying vec2 u;varying vec4 l;varying float z;void main(){u=position.xz;l=ia;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);z=-w.z;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 u;varying vec4 l;varying float z;void main(){ vec2 d=max(abs(u)-vec2(.66,.27),0.); float s=1.-smoothstep(0.,.26,length(d)); float x=u.x-.75, f=x>0.?exp(-x*.75)*smoothstep(0.,.3,x)*(1.-smoothstep(.10,.42,abs(abs(u.y)-.10)/(.6+x*.35))):0., r=-u.x-.75; float b=r>0.?exp(-r*2.2)*(1.-smoothstep(.2,.9,abs(u.y))):0.; float fog=1.-smoothstep(36.,90.,z)*.8; gl_FragColor=vec4((vec3(1.,.74,.36)*f*.42+vec3(1.,.06,.03)*b*l.x*.85+vec3(1.,.35,.0)*(l.y*step(u.y,0.)+l.z*step(0.,u.y))*(1.-smoothstep(.0,.5,length(vec2(abs(u.x)-.8,abs(u.y)-.5))))*.5)*fog,s*.72*fog); }"}),bt);P.instanceMatrix=Pt.instanceMatrix,P.position.y=n,P.frustumCulled=!1,P.renderOrder=1,t.add(P);let y=new In,ie=ga(),Pe=[],_e=(I,$,k=0,re=0,we=0)=>{let ke=new zt(I,ie),D=new zt(I,a);return ke.position.set(k,re,we),ke.frustumCulled=D.frustumCulled=!1,D.matrixAutoUpdate=D.matrixWorldAutoUpdate=!1,D.matrixWorld=ke.matrixWorld,$.add(ke),r.add(D),ke};_e(d_(),y);let Xe=_e(p_(),y),Ze=_e(Jn([zp(1.75,.15),kp(.2),Ke(jt(.9,.1,.1),ci,{tint:xn,at:[.95,.17,0]})]),Xe,.75,1.15),me=_e(Jn([zp(1.25,.12),kp(.17)]),Ze,1.75),ue=_e(m_(),me,1.25),Fe=_e(Jn(Array.from({length:13},(I,$)=>Ke(new es(.12,8,6),ya,{tint:Hn,at:[.2+($%4-1.5)*.13,.02+$%3*.045,($*5%7-3)*.085]}))),ue),F=_e(Ke(Mn(.055,.055,1,10),Si,{tint:Hn}),Xe),ye=_e(Ke(Mn(.085,.085,1,10),Rn,{tint:xn}),Xe),le=.115;y.scale.setScalar(1.05),t.add(y);let qe=(I,$,k)=>{let re=I/1.05-.75,we=$/1.05-1.15,ke=An(Math.hypot(re,we),.7,2.97),D=1.75,te=1.25,X=Math.acos(An((D*D+ke*ke-te*te)/(2*D*ke),-1,1)),tt=Math.acos(An((D*D+te*te-ke*ke)/(2*D*te),-1,1)),Je=Math.atan2(we,re)+X;Ze.rotation.z=Je,me.rotation.z=tt-Math.PI,ue.rotation.z=k-(Je+tt-Math.PI);let Vt=Ts(.42,.95,0),ht=Ts(.75+Math.cos(Je)*.95+Math.sin(Je)*.05,1.15+Math.sin(Je)*.95-.14,0),It=ht.clone().sub(Vt),rn=It.length();It.normalize();let Xt=new yn().setFromUnitVectors(Ts(0,1,0),It);for(let[_t,tn,yt]of[[ye,.32,.62],[F,rn-.32,.64]])_t.position.copy(Vt).addScaledVector(It,tn),_t.quaternion.copy(Xt),_t.scale.set(1,yt,1)},Ne=30,De=new Float32Array(Ne*3),pt=new nn().setAttribute("position",new ln(De,3)),Nt=Array.from({length:Ne},()=>[vn(-1,1),vn(0,1),vn(-1,1)]),Te=document.createElement("canvas");Te.width=Te.height=32;{let I=Te.getContext("2d"),$=I.createRadialGradient(16,16,0,16,16,16);$.addColorStop(0,"#fff"),$.addColorStop(.55,"rgba(255,255,255,.8)"),$.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=$,I.fillRect(0,0,32,32)}let rt=new mi(Te),Lt=new pi(pt,new cr({map:rt,color:16758858,size:.24,transparent:!0,depthWrite:!1,fog:!1}));Lt.frustumCulled=!1,Lt.renderOrder=3,t.add(Lt);let He=46,C=new Float32Array(He*3),pe=new nn().setAttribute("position",new ln(C,3)),ne=Array.from({length:He},()=>[vn(-7,5),vn(.2,6.5),vn(-20,-4),vn(0,Ys)]),Ue=new pi(pe,new cr({map:rt,color:16767392,size:.055,transparent:!0,opacity:.75,depthWrite:!1,blending:ca,fog:!1}));Ue.frustumCulled=!1,Ue.renderOrder=3,t.add(Ue);let ft=Ts(-1,Es,-34),Me=[];for(let I=0;I<48;I++){let $=.052*Math.sqrt((I+.5)/48),k=I*2.39996;Me.push([qs.clone().add(Ts(Math.cos(k)*$,Math.sin(k)*$,0)).normalize(),1,0]);let re=Math.acos(Math.sqrt(1-(I+.5)/48*.97)),we=I*2.39996+1;Me.push([Ts(Math.sin(re)*Math.cos(we),Math.cos(re),Math.sin(re)*Math.sin(we)).normalize(),0,1])}let kt=new Ms(-1,1,1,-1,0,1),ct=new Et({depthTest:!1,depthWrite:!1,transparent:!0,blending:gr,blendSrc:ws,blendDst:ws,uniforms:{m:{value:null},M:{value:new Ht},ch:{value:new ze}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform highp sampler2DShadow m;uniform mat4 M;uniform vec2 ch;void main(){ vec4 w=vec4(${br[0]}.+u.x*${br[2]}.,${Es}.+.02,${br[1]}.+u.y*${br[2]}.,1.); vec3 q=(M*w).xyz*.5+.5; float s=1.-texture(m,vec3(q.xy,q.z-.0006)); gl_FragColor=vec4(ch*s*4./255.,0.,0.); }`}),et=new di;et.add(new zt(new Jt(2,2),ct)),et.children[0].frustumCulled=!1;let xt=null,Ut=null,qt=null,Dt=null,z=0,fe=!0,Ae=null,Y=!1,be=(I,$,k,re,we=!0)=>{I.setRenderTarget(re),we&&I.clear(),I.render($,k)},We=(I,$)=>{if(!fe&&z>=Me.length)return;let k=I.getRenderTarget(),re=I.autoClear,we=I.getClearColor(new Tt),ke=I.getClearAlpha();if(I.autoClear=!1,I.setClearColor(0,0),!xt){let D=innerWidth<=860;xt=Nu("still",D?1024:2048);let te=Uu(qs,ft,34,24);be(I,s,te,xt),Mi.s0.value=xt.depthTexture,Mi.m0.value.copy(Ou(te)),Ut=Nu("moving",D?768:1280,D?640:1024),Ae=Uu(qs,Ts(-1,Es,-28),13,10.5),Mi.s1.value=Ut.depthTexture,Mi.m1.value.copy(Ou(Ae)),qt=Nu("brush",D?1024:1536),Dt=new Pn(D?1024:2048,D?1024:2048,{depthBuffer:!1}),I.setRenderTarget(Dt),I.clear(),Mi.lm.value=Dt.texture}for(let D=$;D>0&&z<Me.length;D--,z++){let[te,X,tt]=Me[z],Je=Uu(te,ft,X?34:44,X?24:44);be(I,s,Je,qt),ct.uniforms.m.value=qt.depthTexture,ct.uniforms.M.value.copy(Ou(Je)),ct.uniforms.ch.value.set(X,tt),be(I,et,kt,Dt,!1),Mi.lk.value=255/4/Math.ceil((z+1)/2),z===Me.length-1&&(qt.dispose(),qt.depthTexture.dispose())}fe&&(be(I,r,Ae,Ut),fe=!1),I.setRenderTarget(k),I.autoClear=re,I.setClearColor(we,ke)};h.onBeforeRender=I=>We(I,Y?Me.length:8);let Oe=I=>7.4*(1-An((I-bi)/Lu,0,1.08)+An((I-Vn)/1.9,0,1.08)),lt=I=>6.6*(An((I-Hc)/1.7,0,1)-An((I-Hu)/2.6,0,1)),Mt=I=>{let $=kn*30,k=new Float32Array($+1),re=0,we=0;for(let D=0;D<$*2;D++)re+=(I(D%$/30)-re)/30/1.3,D>=$&&(k[D-$]=we),D>=$&&(we+=re*7/30);let ke=Math.round(we/(Math.PI/4))*(Math.PI/4)/(we||1);return k[$]=we,D=>{let te=D*30,X=Math.min($-1,Math.floor(te));return wi(k[X],k[X+1],te-X)*ke}},wt=[()=>1,I=>An(Oe(I)/7,0,1),()=>.9,I=>An(lt(I)/6,0,1)].map(Mt),w=new yn,B=new Pi,q=new L,Z=new Ht,Q=(I,$)=>Math.atan2(-($[1]-I[1]),$[0]-I[0]),oe=[p+4,p+5.8,m],de=-.75;function ce(I){let $=I-Wu,k=An(Math.floor($/kc),0,Gc-1),re=An($/kc-k,0,1),we=pn=>A_[Math.min(Gc-1,pn)],ke=Gn(re,.86,1)*(k<Gc-1?1:0),D=[0,1].map(pn=>wi(we(k)[pn],we(k+1)[pn],ke)),te=I<zn,X=wi(oe[k],oe[k+1],Gn(re,.5,.84)),tt=A.fresh.pos(oe[k+1]-.55),Je=Q(D,tt),Vt=Q(D,va),ht=Math.hypot(tt[0]-D[0],tt[1]-D[1])-.25,It=Math.hypot(va[0]-D[0],va[1]-D[1])-.15;Ie.value=te?X:m,Ge.value=te?li(I,[0,.5,Wu+.4,.6]):.95*(1-Gn(I,zn-.2,zn+4.5)),it.value=1-Gn(I,zn-.6,zn+.4);let rn=li(re,[0,0,.2,0,.46,1,.86,1,1,0]),Xt=li(re,[0,It,.2,It,.33,2.3,.47,ht,.84,ht+.12,1,It]),_t=li(re,[0,.95,.07,.42,.17,.5,.34,1.75,.48,1.35,.57,1.15,.63,.42,.68,.85,.74,.4,.79,.75,.84,.42,.9,1.3,1,.95]),tn=li(re,[0,.75,.08,.55,.2,-.45,.46,-.5,.56,.85,.63,.2,1,.75]),yt=Gn(I,zn+.32,zn+1.15),Qt=(pn,er,Ft)=>pn>0?Math.exp(-pn*Ft)*Math.sin(pn*er*Ys):0,Yt=I>zn&&I<zn+.32?Math.abs(Math.sin((I-zn)/.16*Math.PI)):0,en=.17*Qt(I-zn-1.05,2.1,3.2),dn=Math.sin(I*1.1)*.012*yt,Wn=wi(Vt,Je,I>zn?1:rn),Fi=-.62;y.position.set(D[0],n+.02+(te?Math.abs(Math.sin(I*17))*.008:0),D[1]),y.rotation.y=de,Xe.rotation.y=wi(Wn-de,Fi-de,yt),Xe.position.y=(te?.012*Math.sin(I*41):.004*Math.sin(I*33)*(1-Gn(I,zn+2,zn+3.5)))-en*.12;let Zt=I>zn;qe(wi(Zt?ht+.12:Xt,2.35,yt),wi(Zt?.42+.3*Yt:_t,.4,yt)+dn-en,wi(Zt?.2:tn,.35,yt)),Fe.visible=te&&re>.12&&re<.58,Fe.scale.setScalar(Gn(re,.1,.18)*(1-Gn(re,.5,.58))+.001);let an=te&&re>.47&&re<.7;if(Lt.visible=an,an){let[pn,er]=[D[0]+Math.cos(Je)*(ht+.3),D[1]-Math.sin(Je)*(ht+.3)];Nt.forEach((Ft,Nn)=>{let un=(re-.47-Ft[1]*.09)*kc,Ni=1-4.9*un*un*1.2,Ds=Math.max(0,un-.37);De[Nn*3]=pn+Ft[0]*(.16+Ds*1.6),De[Nn*3+1]=un<0||un>.62?-99:n+.15+(un<.37?Math.max(0,Ni):Math.max(0,Ds*1.6-Ds*Ds*7)),De[Nn*3+2]=er+Ft[2]*(.16+Ds*1.6)}),pt.attributes.position.needsUpdate=!0}}let Se=(I,$)=>{I=Math.max(0,I);let k=I%kn,re=I%7200;Y=!!$,fe=!0,Mi.time.value=re,ce(I);let we=Oe(k),ke=lt(k),D=1-An(we/7.4,0,1);ae[1].u.pw.value=we,ae[1].u.dim.value=Gn(D,.1,1);{let ht=k-bi;ae[1].u.brown.value=ht>-.55&&ht<Lu?1-.72*Gn(ht,-.55,-.45)*(1-Gn(ht,-.36,-.26))-.8*Gn(ht,-.16,-.08)*(1-Gn(ht,.02,.12))-.3*Gn(ht,.2,.5):1}ae[1].u.warn.value=k>bi+.5&&k<Vn+.8?Math.pow(.5+.5*Math.sin((k-bi-.5)*3.6-1.57),3):0,Ce.u.pw.value=ke,Ce.u.idle.value=1-Gn(ke,0,2),st.value.set(I<zn?-9:wi(p+1,m+1.5,Gn(I,zn+.15,zn+1.5)),.1+.75*An(ke/6,0,1));let te=(ht,It)=>ht>=1?1:ht<=0?0:ht*(Math.sin(It*61)*Math.sin(It*37)>-.2?1:.25),X=te(An(we,0,1),k),tt=te(An(ke-.4,0,1),k);ae.forEach((ht,It)=>{ht.l.value=It===1?X*.95*ae[1].u.brown.value*An(we/5,.15,1):.95}),Ce.l.value=tt*1.25,ae[1].s.setRGB(1,1,1).lerp(new Tt(.13,.06,.16),k>bi&&k<Vn+2.2?1-te(k<Vn?An((bi+Lu+.75-k)/.45,0,1):An(we-5,0,1),k):0),Ce.s.setRGB(1,1,1).lerp(new Tt(.34,.18,.36),1-te(An(ke-4.6,0,1),k+3)),W.forEach((ht,It)=>ht.forEach((rn,Xt)=>{rn.rotation.y=(Xt?-1:1)*wt[It](k)}));let Je=0,Vt=k*1.5%1<.55?1:0;for(let ht of U)for(let It of[k,k+kn]){let rn=(It-ht.t0)*30;if(rn<0||rn>=ht.n-1||Je>=bt||It>k&&ht.fresh&&I<kn)continue;let Xt=Math.floor(rn),_t=rn-Xt,tn=ht.d,yt=en=>wi(tn[Xt*_a+en],tn[(Xt+1)*_a+en],_t),Qt=Math.sin(yt(7)*2.1)*.006;B.set(0,yt(2),0),q.set(yt(0),.116+Qt,yt(1)),Z.compose(q,w.setFromEuler(B),n_),Pt.setMatrixAt(Je,Z);let Yt=(tn[(Xt+1)*_a+7]-tn[Xt*_a+7])*30;At.setXYZW(Je,yt(3),yt(4)*Vt,yt(5)*Vt,0),Ve.setXYZW(Je,yt(7)%(Ys*.18*5),Yt>.05?yt(8)/Yt:0,yt(6),yt(8)*-.055),Je++}Pt.count=P.count=ot.count=Je,Pt.instanceMatrix.needsUpdate=At.needsUpdate=Ve.needsUpdate=!0,ne.forEach((ht,It)=>{C[It*3]=ht[0]+Math.sin(re*.16+ht[3])*1.1,C[It*3+1]=n+(ht[1]+re*.1+ht[3])%6.6,C[It*3+2]=ht[2]+Math.cos(re*.12+ht[3]*2)*.9}),pe.attributes.position.needsUpdate=!0},Ye=Math.min(...U.filter(I=>I.gate).map(I=>I.t0+I.n/30).filter(I=>I>Fo));return{g:e,tick:Se,hail:Ye,lite:I=>{Mi.plain.value=I?1:0}}}var Aa=977,Sr=2138,xa=[690,370,287,940],x_=[836,470],__=[.1555,.9878],y_=`uniform vec3 bend;
  vec2 turned(vec2 d,float a){ float c=cos(a),s=sin(a); return vec2(c*d.x+s*d.y,c*d.y-s*d.x); }
  vec2 joint(vec2 d,float l,float from,float by){ float h=by*.5; return turned(d,from+h)*l*(abs(h)<.001?1.:sin(h)/h); } // the chord of an arc of the length l
  vec3 arm(vec2 q){ const vec2 S=vec2(${x_}.),D=vec2(${__}); vec2 r=q-S; float s=dot(r,D), o=dot(r,vec2(D.y,-D.x)), l=clamp(s+60.,0.,150.), a=bend.x*l/150.; vec2 p=S+D*min(s,-60.)+joint(D,l,0.,a);
    p+=turned(D,a)*clamp(s-90.,0.,140.)*(1.-.45*smoothstep(.6,2.4,bend.y)); // the raised elbow points a little at us, so the upper arm looks shorter
    l=clamp(s-230.,0.,140.); float b=bend.y*l/140.; p+=joint(D,l,a,b); a+=b;
    float k=1.-.50*exp(-pow((bend.y-1.25)/.62,2.)); p+=turned(D,a)*clamp(s-370.,0.,150.)*k; l=clamp(s-520.,0.,110.); b=bend.z*l/110.; p+=joint(D,l,a,b)*k; a+=b; // half way up the forearm swings towards us
    p+=turned(D,a)*max(0.,s-630.)*mix(1.,k,.6); return vec3(p+turned(vec2(D.y,-D.x),a)*o,a); }`,Vp=`uniform vec4 neck,pose;uniform vec3 more;uniform float H;
  vec3 live(vec3 p){ float h=p.y/H, a=pose.y*smoothstep(.815,.85,h), t=smoothstep(.80,.845,h); vec2 o=vec2(neck.x,.815*H), q=p.xy-o; float r=exp(-q.x*q.x/.0225)*t; q.x+=sin(more.x)*(r*.062+t*.022); q.y-=more.z*(r*.017+t*.008); p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); // the head turns, nods and tilts
    p.y+=pose.x*smoothstep(.50,.74,h); float c=clamp(h/.815,0.,1.2), tool=(1.-smoothstep(-.275,-.235,p.x))*(1.-smoothstep(.55,.62,h)); p.x+=pose.w*mix(c*c,.55*h/.585,tool)+more.y*mix(exp(-pow((h-.50)/.17,2.))-.35*smoothstep(.62,.80,h),0.,tool); p.y-=abs(more.y)*.16*smoothstep(.12,.45,h)*(1.-tool); return p; }`;function tm(i,e,t,n,s=1.98){let r=s*Aa/Sr,a=new In,o={zm:{value:t},pose:{value:new Rt},more:{value:new L},neck:{value:new Rt(.067,0,0,0)},H:{value:s},map:{value:i},warm:{value:0},bend:{value:new L}},l=(p,m,x)=>{let b=new Jt(1,1,p?10:45,p?72:90),_=b.attributes.position,E=b.attributes.uv;for(let v=0;v<_.count;v++)_.setXY(v,m[0]+E.getX(v)*m[2],m[1]+(1-E.getY(v))*m[3]);let T=new zt(b,new Et({transparent:!0,side:fn,depthWrite:!p,depthTest:p<2,defines:{PART:p},uniforms:{...o,map:{value:p?e:i},px:{value:new ze(1/m[2],1/m[3])}},vertexShader:`${Vp}${y_}varying vec2 u,v;varying float a;uniform sampler2D zm;void main(){ u=uv; vec3 q=vec3(position.xy,0.);
        #if PART>0
        q=arm(q.xy);
        #endif
        a=q.z; v=vec2(position.x/${Aa}.,1.-position.y/${Sr}.); vec3 p=live(vec3((q.x/${Aa}.-.5)*${r.toFixed(5)},(1.-q.y/${Sr}.)*H,0.)); p.z+=texture2D(zm,v).r*.16; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:Tr(`varying vec2 u,v;varying float a;uniform sampler2D map;uniform vec2 px;uniform float warm;void main(){
        #if PART==2
        if(v.y>${(1-740/Sr).toFixed(4)}) discard;
        #endif
        vec4 c=texture2D(map,u); if(c.a<.01) discard;
        // the sun behind him: a warm edge just inside the ink, on the side of the light
        float s=sin(a),k=cos(a); vec2 L=vec2(-.84*k+.54*s,-.54*k-.84*s)*px*vec2(1.,-1.); float r=texture2D(map,u+L*6.5).a*(1.-texture2D(map,u+L*13.).a); vec3 q=c.rgb*vec3(1.03,.965,.985); q=mix(q,vec3(1.,.66,.36),r*.38)+vec3(1.,.42,.12)*r*.10;
        #if PART==0
        q+=c.rgb*vec3(.10,.07,.02)*warm*(1.-smoothstep(.08,.40,v.x)); vec2 g=(v-vec2(.514,.8965))/vec2(.078,.0165); float dark=(1.-smoothstep(.02,.09,dot(c.rgb,vec3(.33))))*step(abs(g.x),1.)*step(abs(g.y),1.); q+=dark*(vec3(.30,.05,.12)*smoothstep(-.9,.8,g.y)*.26+vec3(1.,.58,.26)*warm*.30*smoothstep(.22,.02,abs(abs(g.x+.10)-.52))*smoothstep(.55,.0,abs(g.y+.05))); // the glow of what he looks at is in his glasses
        #endif
        gl_FragColor=vec4(q,c.a); }`)}));return T.frustumCulled=!1,T.renderOrder=x,a.add(T),T};l(0,[0,0,Aa,Sr],2),l(1,xa,1.9),l(2,xa,2.1);let c=document.createElement("canvas"),h=c.width=128,f=c.height=280,u=c.getContext("2d");u.drawImage(i.image,0,0,h,f),u.drawImage(e.image,xa[0]/Aa*h,xa[1]/Sr*f,xa[2]/Aa*h,xa[3]/Sr*f);let d=new mi(c),g=new zt(new Jt(1,1,12,40),new Et({transparent:!0,depthWrite:!1,side:fn,uniforms:{...o,map:{value:d}},vertexShader:`${Vp}varying vec2 v;varying float h;void main(){ v=uv; vec3 p=live(vec3((v.x-.5)*${r.toFixed(5)},v.y*H-.035,0.)); h=p.y; vec4 w=modelMatrix*vec4(p.x+max(0.,p.y)*${(-qs.x/qs.y).toFixed(4)},.006,max(-.02,p.y)*${(-qs.z/qs.y*.8).toFixed(4)},1.); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Tr("varying vec2 v;varying float h;uniform sampler2D map;void main(){ float d=.004+h*.017, l=h*2.; gl_FragColor=vec4(.012,.0,.02,(textureLod(map,v,l).a*.4+(textureLod(map,v+vec2(d,0.),l).a+textureLod(map,v-vec2(d,0.),l).a)*.3)*.62*exp(-h*.75)); }")}));return g.frustumCulled=!1,g.renderOrder=1,a.add(g),{g:a,tick:(p,m)=>{let x=n-1,b=li(m,[x+.35,0,x+1.15,1,x+2.1,1,x+3,0]),_=.012*Math.sin(p*.9);o.bend.value.set(_+li(m,[x-.15,0,x+.1,-.05,x+1.1,1.6,x+2.1,1.6,x+3.3,0]),_*1.5+li(m,[x,0,x+1,2.62,x+2.2,2.62,x+3.3,0]),_+li(m,[x,0,x+.5,-.25,x+1.2,.3,x+2.2,.3,x+2.6,.2,x+3.4,0]));let E=bi+.32,T=li(m,[E,0,E+.3,1.22,E+.52,.94,E+.8,1,x+2.4,1,x+3.8,.35,Vn+.5,.35,Vn+.9,1,Vn+4,.9,Vn+5.6,0]),v=li(m,[n+.3,0,n+.62,.8,n+1.1,0,Vn+2.6,0,Vn+2.95,.75,Vn+3.6,0]),M=li(m,[.6,0,2.6,.7,E+.1,.7,E+.55,-1.25,E+.95,-.85,x,-.85,x+3.5,.6,Vn-1,.6,Vn+1.4,-.4,kn-4.5,-.4,kn-2,0]),O=li(m,[E+.16,0,E+.42,1.15,E+.8,1,Fo+.6,1,Fo+1.8,0]);o.pose.value.set(.017*(.5-.5*Math.cos(Ys*p/3.9))+.014*O,.03*Math.sin(p*.61)+.055*b-.035*T+.05*v,.067,.02*Math.sin(p*.47)+.026*M),o.more.value.set(-.42*T+.1*Math.sin(p*.33)*(1-T)+.16*b,.03*M,v+.22*b-.5*O),o.warm.value=li(m,[Hc+.4,0,Hc+1.6,1,Hu,1,Hu+2.4,0])}}}var nm=(...i)=>`vec3(${i.map(e=>e.toFixed(3)).join()})`,M_=[1,.84,.62],w_=[1,.82,.58],Xc=[.98,.66,.94],im=[.86,.66,1.12],Qc=nm(...M_),sm=nm(...w_);var rm={sumo:{box:[520,110],step:16,w:28,h:46,data:"9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27PXs9ez17PXs9ez17PTs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez07PTs9Oz07PTs9Oz17PXs9ez17PXs9ez17PXs9ez17Pfs9+z37Pbs9uz27Pbs9uz17PXs9ez07PTs9Ov06/Tr9Oz07PTs9ez17PXs9ez17PXs9ez17PXs9+z37fft9+327fbt9u327fXs9ez07PTs8+vy6/Lq8+vz6/Ts9Oz17PXs9ez17PXs9ez17PXs9ez37fft9+337fft9u327fbt9e317fTs8uzx6/Dr8Orx6vLr8+z07PXs9ez17PXs9ez17PXs9ez17Pft9+337fft9+337fbt9u317fTt8+3w7O7s7uzu7O/s8Ozz7PTs9ez17PXs9ez17PXs9ez17PXs+O347fjt9+337fft9+327fXt9O3z7e/t7u3u7e7t7+3w7PLs9O317fXs9ez17PXs9ez27Pbs9uz47fjt+O347fjt9+337fft9u717vPu7+7u7u7u7+7v7vDu8u307fXt9e317Pbs9uz27Pbs9uz27Pjs+O347fjt+O347fjt9+737vXv8+/w7u/v7+/w7/Hv8e7z7fXt9e327fbt9uz27Pbs9uz26/br+ez57Pns+e357fnt+O747vjw9/H18fLw8fHv8PLx8/L08PXu9u727vbt9u327Pbs9uz26/br9uv57Pns+ez57Pnt+e357vrv+vP69vj19vX0+fP69fr2+Pf2+PP58vnx+O/37fbs9uz26/br9uv26/rs+uz67Prs+u367fru+/D89fv4+vn5+vb79fz2/Pf6+fr7+fz3/PX78vjt9+z26/br9ur26vbq+uz67Prs+uz67Prt++788f30+/n7/Pn89/z2/Pf8+fz7/Pv8/fr9+P32+e/36/br9ur26vbq9un76/vr++v76/vs++z77vvy+/b6+/r9+f33/ff8+f36/fr9+/38/P35/vf67/fr9un26fbp9ej16Pvr++v76/vr++v77Prt+vL5+fn8+P33//X+9f73/ff++P75/vv9/fr99frs9+n25/Xn9eb15vXm/Or86vzq++r76vvr+uz58Pn29fvw/+8C7wLwAvAC8QLzAfX/9/v49Pnr+Ob25PXk9OP04/Ti8+L96f3p/en86fzp++n66vns+PHz+O3+6wXsBe0E7wXvBfEG8f/w8/Hq9uT34vbg9N/z3vLe8t7y3v7o/uj+6P3n/Of75fjk9ef07/P27/rsBOwK7QzwDPIL8Qbt+Ozu8OT23PfZ9dnz2vHa8drx2vDa/+f/5//m/+b+4/vc99r14fXq8vTv+e777f/tAu4D7v/t+ezz6+zs4PHS9cv0zfLV8Njw2PDZ8NkB5gHmAeUB5ADe/9X/1f3c/On18e/37fns+O327vbv9+/07O/m5+Pd6c/ux/DG8M7v1u/X79jv2ALmAuYC5QPjBNsF1AbUBtoG5f/p9+vw8O3x7/Dx8PPy8u3p4uHd3tfkzenG68bsy+7V79fv2O/YA+YD5gPlBOMH3AjXCdUL1w7aCdv/3fXj8ur06/bs9+v14+bT3czbyuLJ58joyerN7dXv2O/Y79gD5gPmBOYF5AjfCdwJ2AzUEs8PzgPU+uD46Pjp+On56fbj5s3bwNvB48bpzOrP7NLu1+/Z79nv2QPnA+cE5wXmB+MI4AndCtkO0grSAtv85fro+en56fnp+Ofx3OXK4sbpzO7T7tfv2fDc8Nzw3PDbA+gD6QTpBeoF6wXpBuUG4gXiA+P/5/3p++n66frp+en56fjn9OLx3fHc8t/y4fPj8+Tz4vPi8+ID6wPrA+wD7QTwA/ED8APsAusA6/7r/ev86/vr++v66vrq+ur56vjp9uj37Pft9uz26/bq9un26QLuAu4C7gLvAvAC8gHyAfEA7//u/u397f3s/Oz87Pvs++z77Pvt++377vvv+vD58Pnw+e/57/nvAvEC8QLxAvEC8QHyAfIA8f/w/+/+7/7u/e797vzu/O787vzu/O/87/3w/vH98fzx+/L78/vz+/MB9gH2AfYB9QL0AfQA8wDy//H/8P7w/u/97/3v/e/97/3v/e/98P3x/vL/9P/0/vX99/33/ff99wH8AfwB/AD9AP0A/QD7//X/8v7x/vD+8P3w/e/97/3w/fD98P3x/fL+9QD8AP3//f/9//z+/P78AP4A/gD/AP8AAAAAAP//+f/z/vL+8f7w/vD98P3w/fD98P3x/fL+8//5AP8AAAAAAP/////+//4A/wD/AAAAAAAAAAAAAAD7//T+8v7x/vH+8P3w/fD98P3x/fH+8v71//sAAAAAAAAAAAAAAP8A/wAAAAAAAAAAAAAAAAAAAPz/9f7z/vL+8f7x/vH98f3x/fH98v7z/vb//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/P/2/vP+8v7x/vH+8f3x/fH98f7y/vP+9v/8AP8AAAAAAAAAAAAAAAAFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEQURBREFEgUSBhIGEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMFEwQTBBIEEgQSBBIEEgQSBBIEEgURBhEGEQYRBhIGEgYSBhIGEgYSBhMFEwUTBRMFEwUTBRMFEwUTBBMEEgQSBBIEEgQSBBIEEgQSBhEGEQYRBhEGEQYSBhIGEgYSBhMGEwYTBRMFEwUTBRMFEwUTBRMEEwQSBBIEEgQSBBIEEgQRBBEGEQYRBhEGEQYRBhEGEgYSBhIGEwYTBhMGEwYUBRQFFAUTBRMEEwQTBBIEEgQSBBIEEQQRBBEEEQYQBhAGEQYRBhEGEQYRBhIGEgYTBhMGEwYUBhQFFAUUBRQFEwQTBBMEEgQSBBIEEQQRBBEEEQQRBhAGEAYQBhAGEQYRBhEGEgYSBhMGEwYUBhUGFQYVBRUFFAUUBBMEEwQSBBIEEQQRBBEEEQMRAxEFEAYQBhAGEAYQBhEGEQYRBhIGEwcTBxUIFwkaCBsGGQUWBRQEEwQTBBIEEgQRBBEDEQMQAxADEAUPBQ8FDwYPBhAGEAYRBhEGEgcTBxQJFwwdDB8LIAcfBRoFFQQTBBIEEgQRAxEDEAMQAxADEAMQBQ4FDgUOBQ8GDwYPBhAGEQYSBxMIFQwaDh0NHQweCh8HHQUWBBMEEgQRAxEDEAMQAxADDwMPAw8FDQUNBQ4FDgUOBQ8GDwYQBhEHEgkVDRoNGw0aDBwLHQkcBhcEEwQSAxEDEAMQAw8DDwMPAw8DDwUMBQwFDAUNBQ0FDgUOBQ8GEAcSCRUNGg4aDRoMGgsbCBwFFwQTAxEDEAMPAw8DDgMOAw4CDgIOBQsFCwULBQsFCwUMBQ0FDgUPBhEIFQwaDRoMGQsZCRoGHAMYAxIDEAMPAw4CDQINAg0CDQIMAgwFCQUJBQkFCQQJBAoDCgMLAw0EDwYUChgMFwsWChUFFQAZ/xYBEAINAgwCDAILAgsCCwILAgsCCwUGBQYFBgQGBAcDBwIIAQgACAAKAg0HDgoLCA0GDQAK/Qv8DP4KAQgBCQEJAQkBCQEJAQkBCQEJBQMFAwUDBAMDBAIEAAX+BfwF/AX+BgMEBwYGCQQK/wb8A/0E/wYBBQEGAQYBBgEGAAYABgAGAAYFAAUABQAEAAMBAQH/AvwE+Qb2A/b9/v4EAAMGAQb9Afz/AP8FAQMEAQUBBAAEAAQABP8D/wP/Awb9Bv0G/QX9A/0B/v7/+QH0A+//7/f29gD3/v3+AAD7//cG9wr6BPoC/QEAAAD/Af8B/gH+Af4BB/oH+gb6BvoE+gL6/fn2+PX08e/t6fLj+uH84QPeCdkJ3gvrDO0I6wbyA/r//f7+/v79/v3//f8I9wj3CPcH9gb2BPUA9Pjt+uLz3e/T9Mf5wv/GCMIOvRDEEtcR3wzgCecE9P77/fz9/Pz9/P38/Qn0CfQJ9AnzCPMH8gXwAOX91vjQ9MD0rfil/akJrg2vELYSxw/UCtUF4v/0/fr8+/z7+/v7/Pv8CvIK8gryCvEK8QnxCPAF6QDX/87+wfin+KH8oweoC6sMsAbGBtMJ2QHs/Pf7+fv6+/r7+/v7+/sL8AvwC/AL8ArwCvAJ8AnwCe0O7gnU/qr8pfqjAKYFrAa0/dP48Pv0+/j7+fv5+/r6+vr6+vr6+gzvDO8M7wzvC+8L8ArxCfMM9xH5DOoCxv69+rP5s/y7AMb85fb49/r6+vv5+/n6+fr6+vr5+vn6De4N7g3uDe4M7gvvCvEN8xf2HPkW/gwBBP8D9wLyAPD97vfz7ffq+PL7+/r6+fn5+fn5+fn6+foO7A7sDuwO7A7sDusO7BjvLPI2+DH8HwMIDQMNAQ0ADfYD4vnZ9t716vf2+Pj4+Pn4+fn5+fn5+Q/rD+sP6hDqEegS5RPkHeUu6T3wOvUn/Q4IBAz/DPoO6wfT89Hv3/Ln8/D19ff2+Pj5+Pn4+fj5D+oP6hDqEOkV4xffGeAf4CrhOeE36CD4DQMDBv4G+Afp/tHsz+nf7ujy7/Py9fT29/n4+fj5+PkP6g/qEOoR6BXhF94Z4BzgJeAx3i3kFfcH/wIB/wH8AfP73u3W5+Tt7PLw8/Pz9PT3+Pj5+fr5+g/rD+sP6hDpE+IU3xTnFOkW6RrqFPEI+wP+Af////7/+/32+e/08fXz9/P49fX19fj5+fr5+vn7DuwO7A7sDuwP6RDqDvEO8A7xC/UH+gP9Av4B/gD+//79/vz9+fz4+/f79/z5/Pr8+/37/fv8+/wM7wzvC/AK8wn3C/oL+gv4CfgG+gP9Av4B/gD+AP7//v7+/f78/vr9+f75Af0E/wT+Af4A/f/9/wf1B/YG9wX6BP4GAAgACP0F/QP9Av4B/gH+AP4A/v/////+//7//f/7Af0GAQgCCAAD/wH/AP8AA/sD/AL9Af7/AwAEAgMDAQL/Av8B/gH+Af8A/wD/AP//////////AP8DAgoDCwQJAQMAAf8B/wEB/gH+Af8AAP0G/Qn+BQABAQAB/wH/Af8A/wD/AP8A/wD/////AAAAAQIECQQMBQkBAwABAAEAAQH/Af8A/wAA/gX9Cf4EAAAAAAH/Af8B/wD/AP8A/wD/AP8AAAAAAAABAQMFAwkDBwECAAEAAQABAP8AAAAAAAAAAf8CAAEAAAAAAAAA/wD/AP8A/wD/AP8A/wAAAAAAAAAAAQEBAgECAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5QPlA+UD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+UD5QPlA+UD5QPlA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPoA+cD5wPnA+cD5wPnA+cD5gPmA+YD5QPlA+UD5QPlA+UD5QPmA+YD5gPnA+cD5wPnA+cD5wPnA+gD6APoA+cD5wPnA+cD5wPmA+YD5QPlA+UD5APkA+QD5QPlA+YD5gPmA+cD5wPnA+cD5wPnA+cD6APoA+gD6APoA+cD5wPnA+YD5gPlA+UD5ALjAuMD4wPkA+UD5gPmA+YD5wPnA+cD5wPoA+gD6APoA+gD6APoA+gD6APnA+cD5gPmA+UD5ALhAd0B3ALeAuMD5QPmA+YD5wPnA+cD6APoA+gD6APoA+gD6APoA+gD6APoA+gD5wPnA+YC5QLjAtwB2AHYAdkC3wLkA+YD5gPnA+cD6APoA+gD6APoA+gD6QPpA+kD6QPoA+gD6APoAucC5gLlAuIB2gHXANcB2QHeAuMD5gPnA+cD6APoA+gD6APoA+gD6APpA+kD6QPpA+kD6QPpAugC6ALnAuUB4QHZAdcB1wDYAN0C4wPmA+cD6APoA+gD6APpA+kD6QPpA+oD6gPqA+oD6gPpAukC6QLpAugC5gHhANkB1gHVAdYB3ALkA+cD6APoA+kD6QPpA+kE6QTpBOkD6gPqA+oD6gPqAuoC6gLqAuoC6gHpAuQB2QHUAdQB1QHcAucD6QPpA+kD6QTpBOkE6QTpBOoE6gPrA+sD6wPrAusC6wLrAuwB7ADuAPEB7gHaAdMB0gLVA+QF8AXuBOsE6gTqBOoE6gTqBOoE6gTqA+sD6wPrAuwC7ALsAuwC7QDx//X+9P/uAN0B0wHSA9UH4wjyB/MF8ATsBOsE6wTqBOoE6gTqBOoD7ALsAuwC7ALsAu0C7QHw//T99P7v/un/3QHVAdME1wjeCOcI7wbyBe8F7ATrBOsE6wTrBOsE6wLtAu0C7QLtAu0C7gLuAfH/9Pvw/Ov85f7cANUC0wbXCNwJ4wrqCO8G8AXtBewF7ATsBOwE7ATsAu0C7QLtAu4C7gLuAu8B8P7x+u366fzi/tr/0wHQA9MH2QviDOkK7wfwBu4F7QXsBewF7ATsBOwC7gLuAu4C7gLuAu4C7wHv/Oz66frk+9v91/3T/s8AzwbUDd8N6AvtCe8H7gbtBe0F7QXtBe0F7QLwAu8C7wLvAu8C7wLu/+j64/jh99f40PzR/dD+zgHMCs4R1RDgDuYL6QjsB+0G7gXuBe4F7wXvAvIC8gLyAvEC8QLwAe/+5PjX9dD0yfXF+cT9xAHEBsQOxhPKFdET2A7hCewH7wbwBvAF8QXxBfEC9wL3AvYC9gL2AfUB9P7w+uT22PXR9sj5wf69BL4JwA3EFNAW2BLhDewJ8gf0BvUG9Qb2BfYF9gIAAv8C/wL/Av8B/gD+//38+/r2+uz90//FBb4JvwzED80T4xL0D/kM/An9CP0H/gb+Bv4G/gb+AgoCCgIKAgoCCwELAQv/DP4M/A38Bf7mAdEHxgzFEM4T2xL6DwsNCwsJCQgICAcIBgcGBwYHBgcCFAIUAhQCFAIVAhYBFwAa/x79HvwV/f7/6wPfDdoT5RL2Dw0MFwsZChQIEAcPBw4GDQYNBg0GDQEaARoCGgIbAhwCHQIgASYAKQAjAhgBD/4CAvUK8wz/CwwIEQcZCiMKIAgVBxIHEQYRBhAGEAYQAR0BHQEeAh4CHwMhAyUAK/st/iMFGAUUAg8DCQYIBgwFEAQUCR4PJQ4kCRkHFAcTBhIGEgYSBhEBHwEfAR8CIAIhAyMDJ/sw8TbyNP0jBhgIFgcSBRAEDwUQDSIVLRgqFSQLGQcUBxQGEwYTBhIGEgEgASABIAIhAiMEJwIt+zX1OfQ69zQDIgkaCBgFFgMTBhUSKBYtFigUJQ4cCBUHFAYUBhMGEwYTASABIAEhASICJgQyATf9OPk3+TT9MAgiChkIFwUVAhQEFw0hESETIBEkDSMIHQYWBhQGFAYTBhMBIAEhASEBIwErATj/Ovw5/DQAKgkhDBwJFwYUBBMCEgASARAHEw4aECMOJgkkBxoGFQUUBRQFEwAgACAAIQAjACz/OP45/DQALAQiBxoHFgYTBRIEEQMQAg8CDgQPCRMNHQwkCiUIHAUVBRQFEwUTACAAIAAhACL/Kf40/TL+KgAiAxkEFQUSBBEEEAMPAw8DDgMOBA8GEQkWCRsIIwcdBRUFEwUTBRMAHwAfAB8AIAAj/ir+Jv8eABcCEwMRAxADDwMPAw4DDgMOAw4DDgUQBxMGFQQbAxcDEwQSBBIEEgEcARwBHAEcAhoAGgAWARIBEQIQAg8CDgIOAg4CDQINAg0CDQINAw0EDgMOAQ//DwEPAhADEAMQARYBFgEVAhMDEAIPAgwCDQINAg0CDQINAg0CDAIMAgwCDAIMAgsBCgEH/wX9Bv0H/woBDAINAg0BDwEPAg4DDQQMAwsCCwILAgsCDAIMAgwCDAILAgsBCwELAQoBCgAJ/wb8A/wE+wX+BwAJAQoBCgEJAQkCCAMIBAgECQMJAgoCCgEKAQsBCwELAQoBCgEKAQoBCQAJAAj+BvsE+wP7BP0F/wYABwAHAQUBBQEFAgQDBAMFAgcCCAEJAQkBCgEKAQoBCgEKAQkBCQEJAAgAB/4G/AT8A/wD/gP/BAAEAAQAAwACAAIBAgEBAQEBAwEGAQgBCAEJAQkBCQEJAQkBCQEJAQgABwAG/wX/A/8B/wH/AQACAAIAAgABAAEAAQAAAAAAAAABAAQBBwEIAQgBCQEJAQkBCQEIAQgACAAHAAYABAABAAAAAAAAAAEAAQABAAEAAQAAAAAAAAAAAAAAAwEGAQcBCAEIAQgBCAEIAQgBCAAHAAcABQADAAEAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAADAQYBBwEHAQgBCAEIAQgBCAEIAAcABgAFAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAMBBQEHAQcBCAEIAQgBCAEIAQcABwAGAAUAAgABAAAAAAAAAAAAAAAAAg4CDgIOAg4BDgEOAQ4BDwEPAQ8BDwAPABAAEAAQAA//D/8P/w//D/8O/w7+Dv4O/g7+Df4N/g0CDgIOAg4CDgEOAQ4BDgEPAQ8BDwEPAQ8AEAAQABAAD/8P/w//D/8P/w7/Dv4O/g7+Dv4N/g3+DQIOAg4CDgIOAg4BDgEOAQ8BDwEPAQ8BEAAQABAAEAAQ/w//D/8P/w//Dv8O/g7+Dv4O/g3+Df4NAg4CDgIOAg4CDgEOAQ4BDwEPAQ8BEAEQABAAEAAQ/xD/EP8P/w//D/8O/g7+Dv4O/g3+Df4N/g0CDgIOAg4CDgIOAg4BDgEPAQ8BDwEQARAAEAARABH/EP8Q/w//D/8P/w7+Dv4O/g7+Df4N/g3+DQIOAg4CDgIOAg4CDgIOAQ8BDwEQARABEQERABIAEv8R/xD/EP8P/w/+Dv4O/g7+Df4N/g3+Df4NAg0CDQIOAg4CDgIOAg4CDwEPARABEAERARMAFP8U/xP+Ef8Q/g/+D/4O/g7+Df4N/g3+Df4N/g0CDQINAg0CDQIOAg4CDgIPAg8BEAERARIBFAAUABT/E/4S/hD+D/4P/g7+Dv4N/g3+Df4N/g3+DQINAg0CDQINAg0CDgIOAg8CDwIQAREBEgETABMAE/8T/hL+EP4P/g7+Dv4N/g3+Df4N/gz+DP4MAg0CDQINAg0CDQINAg4CDgIPAhACEQETARMBEwAT/xP/Ev8Q/g/+Dv4O/g3+Df4N/gz+DP4M/gwDDAMMAwwDDQMNAw0DDgMOAg8CEAIRARMBEwETABMAEv8S/xH+D/4O/g3+Df4M/gz+DP4M/gz+DAMMAwwDDAMMAwwDDQMNAw4DDwMQAxICFAIUARIAEgAS/xL+Ef4P/g7+Df4M/Qz9DP0L/Qv9C/0LAwsDCwMLAwwDDAMMAw0EDQQOAxADEgQUAxMBEQAQ/xD+Ef4Q/g7+Df0M/Qz9C/0L/Qv9C/0L/QsDCwMLAwsDCwMLBAwEDAQNBQ4FDwQQBA8FDAILAQv/Cv0K/wz+Df0M/Qz9C/0L/Qr9Cv0K/Qr9CgMKAwoDCgMKBAoECwULBgwHDQYNBQsFBwYEBAMBAf8A/gL/Bv4J/Qr8CvwK/Ar9Cv0K/Qn9Cf0JAwkDCQMJBAoECgUKBQoHCwgLBwsFCAYDCAAG/gL9AP7/AAAE/wb9CPsI+wn8CfwJ/An9Cf0J/QkDCQMJAwkECQQJBQkGCQgJCAkGCAUEBgAH/gf8A/0B/wABAAP/BPwG+wf7CPwI/Aj8CPwI/Aj9CAMIAwgDCAQIBAgFCAYICAgIBQYDBAAD/AP6A/sC/AL+AAD+Av0D/AX7BvsH+wf8B/wH/Af8B/wHAwgDCAMIAwcEBwQHBQYHBAcBBv4E+wH5AfgB+QL5AvoB+/7+/AH7AfoD+gX7BvwG/Af8B/wH/AcDBwMHAwcDBwMHBAYEBQUCBf4F+wT5AvYB9gH1AfUB9gD2/fn7/fr++gH7BPsF/Ab8BvwG/Ab8BgMHAwcDBwMGAwYDBgMFAwQEAQT9BPoD9AHwAO3/7v7v/PH79/v/+gD7A/sE/AX8BfwG/Ab8BvwGAwYDBgMGAwYDBgMGAwUDBQMEAwID/wP2AfH/7v/u/e/68/r7+gH6AvsE+wT8BfwF/AX8BfwF/AYDBgMGAwYDBgMGAgYCBgIFAgUCBAICA/sB9f7x/PD68vn2+P75AvoD+wT8BfwF/AX8BfwF/AX8BQIGAgYCBgIGAgYCBgIGAgYCBgIGAgQB/v/3/fP68vj0+Pj3//gD+gT7BfwF/AX8BfwF/AX8BfwFAgYCBgIGAgYCBgIGAgYCBwEIAQkBBwAB//v99vv1+Pb4+vgC+Qb7BvwG/AX8BfwF/AX8BfwF/QUCBgIGAgYCBgIGAgYBBwEJ/w/+Ef8L/gX9/v36/Pr6/PsA+wb8C/wL/Aj8BvwF/AX8Bf0F/QT9BAIFAgUCBQIGAgYBBwEI/RD6G/ob/g4AA/7//f38/vz//AL9Bv0O/BH9Df0H/QX9Bf0E/QT9BP0EAgUCBQIFAgUCBgEH/gz5GPcf9xn+CQACAP3+/P38/f3+/wEBAAr9Ev0S/Qr9Bv0F/QT9BP0E/QQCBAIEAgQCBQIFAQb7EPgc+h/6FvwE/v4A+wD5/vn++QH6BP0CDP4Y/hgAD/4G/QT9BP0D/QP9AwMEAwQDBAIEAgQBBPwM/Bv+HgEZ/w3/AAP4Avf+9/35AP0CBf4V/Bv9Gv8P/gX9A/0D/QL9Av0CAwMDAwMDAwIDAgIAAv8GBwkLCw4ECQT8BvYD9//4/Pn+/gIE+QvyCvMF+QL9Af0C/QL9Av0C/QIEAgQCAwIDAQMAA/0F9gz0EfES8AnuCO0F9QH4//j++P3y//L28+rx7fH1+Pv+/AD8AfwB/QH9AQQBBAEEAQQABP8G+QrxDu4S6RDnC+YI6wP2AfgA+f/4/fP77vXt7O7t8fT1+Pr7//wA/AD9AP0ABAEEAQQBBAAF/QnzDu4R8RHuDuwJ8AT2AvkB+gD6//n9+Pv29/Tx9e758fb19fv9/P/9AP0A/QAFAQUBBQAF/wX7CfEP8xH4D/cL9wb5A/oC+wH7APv/+/77/Pv5+/b88f7x+vbz+/v9//3//QD9AAUBBQEFAAX/BPsH9BD6EP8N/gn8BfwD/AL8AfwA/P/8/vz8/fr9+P/0//P4+vT++f3+/f/9AP0ABQEFAQUABQAF/Qf9DgAOAQ0AB/4E/gP+Av4B/gD+//7+/v3++/75//b89ff69/37/f/9//0A/QAFAQUBBQEFAAcCCgcMBQ0BCwEG/wT/Av8B/wH+AP7//v///f/8//n/9vz1+vj9+v79//0A/QD9AAQBBAEFAQUBCQcMDw0IDAIIAQQAA/8C/wH/Af8A/wD////+//3/+//4//f/+P/4//0A/QD+AP4ABAEEAQQBBQELBQ0LDQcKAwUBAwACAAIAAQABAAAAAAD/AP8A/gD9APsB+QL4Afn//QD+AP4A/gADAAMBAwEDAQcCCQQJBQUCAwECAAIAAQABAAEAAAAAAAAA/wD/AP4A/QH8A/sC/QD+AP8A/wD/AAIAAgACAAEAAQACAQICAgECAQEAAQABAAEAAQAAAAAAAAD/AP8A/wD/Af8B/wAAAP8A/wD/AP8AAQABAAEAAAAAAAAAAAAAAAEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAQEBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADAAMAAwADAAQABAAEAAQABAAEAAQABQAFAAUABQAEAAQABAAE/wP/A/8D/wP/A/8D/wP/AgADAAMAAwADAAMABAAEAAQABAAEAAQABAAFAAUABQAFAAQABAAEAAT/A/8D/wP/A/8D/wP/Av8CAAMAAwADAAMAAwAEAAQABAAEAAQABAAFAAUABQAFAAUABQAEAAT/BP8D/wP/A/8D/wP/A/8C/wIAAwADAAMAAwADAAQABAAEAAQABAAEAAUABQAFAAUABQAFAAQABP8E/wP/A/8D/wP/A/8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAEAAUABQAFAAUABQAGAAUABQAE/wT/A/8D/wP/A/8C/wL/Av8CAAMAAwADAAMAAwADAAQABAAEAAQABQAFAAUABQAFAAYABgAFAAT/BP8D/wP/A/8C/wL/Av8C/wIAAwADAAMAAwADAAMABAAEAAQABQAFAAYABgEFAAUABgAGAAX/BP8E/wP/A/8D/wL/Av8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAFAAUABwEHAQYABQAGAAcABv8E/wT/A/8D/wL/Av8C/wL/Av8CAAMAAwADAAMAAwADAAMABAAEAAUABgAIAAgBBwAG/wcACP8G/wT/A/8D/wL/Av8C/wL/Av8C/wIAAwADAAMAAwADAAMAAwAEAAQABQAGAAkBCQEH/wb+B/4J/wb/BP8D/wL/Av8C/wL/Av8B/wH/AQACAAIAAgADAAMAAwADAAT/BP8F/wYACQAJAAP/Af0E/Qf9Bf4D/gL+Av4C/gL/Af8B/wH/Af8BAAIAAgACAAIAAwAD/wP/BP8E/gX+Bf4G/Qb+Af7//gD9Av0C/QL9Av4C/gH+Af4B/wH/Af8B/wEAAgACAAIAAgAC/wP/A/8E/gX9BP0D/QL9Av0B/v/9/vz9/P/8Af0B/QH+Af4B/gH+Af8B/wD/AAACAAIAAgAC/wL/Av8D/gX9Bv0F/QL+AP/+//7+/f37/Pz8//wC/AL9Av0B/gH+AP4A/wD/AP8AAAEAAQAB/wH/Av8C/wP+Bf0H/Qb9Af7/APwA+//6//j+/P0A/AL8AvwC/QH+AP4A/wD/AP8A/wAAAQAB/wH/Af8B/wL/Av4E/Qf9Bv0B/f39+/z6/fr/9//4/vz9//0B/QL9Af4A/gD///////////8A/wD/AP8A/wH/Af8B/gP9A/0B/v79+/z6/Pr8+v74//X/9/76//7+AP4A/v///////////////wD/AP8A/wD/AP8A/wD+//79//sA+v/5/vj+9/73/vX/8//0/vb/+v/9//7//v/+//7//v/+//7/AP8A/wD////////////9APsB+QH4AvUC8wL0AfP/8f/w/vH+9P/4//z//f/+//7//v/+//7//v/////////////////+AP0A+wH5AvcD8wPxA/EB8P/w//D/8f71//kA/AD9AP0A/QD+AP4A/gD+/////////////v/+AP4A/QH8AvoD9wPyA+4C6wHsAO7/8P/y//cA+gD8APwA/QD9AP0A/QD+AP7//////////v/+//4A/gD9AfwC+gP2Au8D7ALrAusB7QDw//QA+QD7APwA/AD9AP0A/QD9AP0A/f/+//7//v/+//7//gD+AP0B/QP7A/YD7wPtAuwC7AHtAPD/9QD6AfwB/AH9Af0A/QD9AP0A/QD9/v7+/v7+//7//v/+AP4A/gH9A/0C+gPzA/AD7gLuAfAB9AH6AfwB/QH9Af0B/QH9Af0B/QH9Af3+/v7+/v7+/v7+//7//gD+Av4C/gH9AfsC+AP2A/YE+AP8Av8B/gH9Af0B/QH9Af0B/QH9Af0B/f7+/v7+/v7+/v7+/v/+AP4C/gL+AP8A/wH+Av0D/gQAAgH/A/4CAf4C/QL9Av0B/QH9Af0B/QH9/f79/v3+/f79/v3+/v7//wH+Af7///8AAQECAQIBAQIAAgAC/QT/AgP/Av4C/QL9Av0B/QH9Af39/v3+/f79/v3+/P78//wA/v/+/v3//wABAQEBAQAAAQEBBAIBBP8FBQEE/gL9Av0C/QL9Av0C/f39/f38/fz+/P77/vr++v/7/vv+/f4BAQMBAQAAAP4B/wMDAQQABf8G/wX+A/4C/QL9Av0C/QL9/P38/fz9/P37/fr9+P34/ff8+v3+/QIAAgAB/wD//wH+AgH/A/4G/gb+Bf4D/gP9Av0C/QL9Av38/fz9/P37/fv9+f32/PX79fv4+/z8//0A/gD+AP4A/wH+Av4F/gb+Bv8F/wP+A/0C/QL9Av0C/fz9/P38/fv9+v34/PT79Pv1+/f7+vv9/P/9AP4A/gD+Af4E/wb/Bv8G/wb/BP4D/QL9Av0C/QL9/P38/fz9+/36/ff89Pv0+/X79vv5/P39//0A/gD+Af4B/gT/Bv8G/wb/Bv4E/gL9Av0C/QL9Av38/fz9/P37/fr99/z0/PT89fz2/Pv8/v3//f/+AP4B/gH+A/8F/wb/Bf4F/gP9Av0C/QL9Af0B/f39/f38/fz9+vz4/Pb89v32/Pj9/P3+/f/9//4A/gD+Af4C/gP/BP8E/gP9A/0C/QH9Af4B/gH+/f39/f39/P37/fn9+P34/fj++v79/v7+//7//gD+AP4B/gH+Av4D/gP+Av0C/QH9Af4B/gH+Af7+/f79/v39/f39+/36/fr++v78/v7+//7//v/+AP4A/gH+Af4B/gL+Av4C/QH9Af4B/gH+Af4B/v7+/v7+/f79/v39/fz9+/78//7+/v7//v/+AP4A/gD+AP4B/gH+Af8B/wH+Af4A/gD+AP4A/gD+//7//v/+//4A/gD+//7+/v7+//7//v/+//4A/gD+AP4A/gD+AP8A/wD/AP8A/v/+AP4A/wD/AP///v/+AP4A/gH/Af8B/wD/AP7//v/+//4A/gD+AP4A/gD+AP8A/wD///////////8A/wD/AP8A/wD/AP8A/wD/Af8C/wL/Af8A/wD+AP4A/gD+AP4A/gD/AP8A/wD/AP///////////wD/AP8A/wD/AP8A/wD/AP8AAAEAAQAA/wD/AP8A/wD/AP4A/wD/AP8A/wD/AP8A/wD//wD/AAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAL/AgACAAIAAgACAAEAAQABAQEBAQEBAgAD/wP/A/4D/gL+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8CAAIAAgACAAIAAQABAAEBAQEBAQECAAMABP8E/gP+A/4C/gH+Af4B/gH+AP4A/gD+AP4A/gAC/wL/AgACAAIAAgACAAEAAQEBAQEBAQIBAwAF/gX+BP4D/gL+Af4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wIAAgACAAIAAQABAQEBAQEBAgIDAAH/AP0C/QP+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8CAAIAAgACAAEBAQEBAQECAQAA/AD9/v/+Av4C/gL+Af4B/gH+AP4A/gD+AP4A/gAC/wL/Av8C/wL/AgACAAIAAgABAQECAQIA/wD6//n//P8C/wL+Av4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wL/Av8C/wIAAgACAAEBAQIBAgAAAPkA+P/8/wL/Av8C/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8C/wL/AgACAAIAAgEBAgADAAIA/AD4////A/8D/wL/Av8B/gH+AP4A/wD/AP8A/wAC/gL+Av8C/wL/Av8C/wIAAgACAQEDAAYABAD9APsA//8F/wX/A/8C/wH/Af8A/wD/AP///////wL+Av4C/gL+Av8C/wL/AgADAAIBAQMABQD/APkB9wH5AQIBBwAG/wT/Av8B/wD/AP//////////Av4C/gL+Av4C/gL+A/8D/wMAAwECAAD7AfQB8QHwAfID+QMCAAb/Bv8D/wH/AP////////////8C/QL9Av0C/gP+A/4D/gT+BP4D/AH3//UA8gDvAO4A8QL3BPwCAP8E/gP/Af8A//////////7//gL9Av0C/QL9A/0D/QP9BPwE+gH1//L+9fz6/Pf89P31AvYE9wP7AAH/Av8A///////+//7//v/+Av0C/QL9A/0D/QP8A/wE+wP3AfL/8P31/QD+9v/tAvEF9AX0BPcB/gAAAAAA/wD+AP4A/gD+AP4C/AL8AvwD/AP8A/wE+wT7AvUB8QDs/+v/8gHoAuQF6AfuBe8D9QH7AP///wD+AP0A/QD9AP0A/QL8AvwC/AL8A/sD+wP7A/gC8gHuAOX/3ADbANsB3QXcB94E5QLxAvYB+wD9AP0A/QD9AP0A/QD9AvwC/AL8AvsC+wL7A/oC9gHwAuwA4v7X/tX/1QHWBNYG2QTiAu4D8wL4AfsB/AH8AfwB/AH8AfwC/AL8AvsC+wL7AvoC+QL2AfAB7P/k/df+1P/SAdIE1QXaBOYD7wLzAvgC+gL7AfsB/AH8AfwB/AL8AvwC+wL7AvsC+gL5AvcB8QDsAOb/2//VANIB0gPWBN0D5wPvA/QC+AL6AvsC+wL8AvwC/AL8AvwC/AL7AvsC+wL6AvkC+AHzAOwA5QDeANcB0gLSA9cE3gTmBO4D9QP4A/oC+wL7AvsC/AL8AvwC/AL8AvwC+wL7AvsC+gH5AfYA7gDkAN0B1wLTAtME1wXcBeQE7gP3A/kD+gP7A/sC+wL8AvwC/AL8AvwC/AL8AvsC+wL6AfoB+ADzAOcA3gHXAtMC0wTVBNsE5QTyBPkE+gP7A/sD+wP8A/wD/AP8AvwC/AL8AvwC/AL7AfsB+gD6APj/8f7o/94A2AHYA9wF5AXwBPgE+gT7BPsD+wP8A/wD/AP8A/wC/QL9Av0C/AL8AvwB+wH7APv/+//5/fL86v7kAeQF6gbyBvsG/gb8BfwE/AT8BPwD/AP8A/wD/AP9Av0C/QL9Av0C/AL8AfwA/AD8AP4A/P31/vAB7gT0BvwHAQgACf4G/QX9BP0E/QT9A/0D/QP9A/4D/gP+A/0C/QL9Av0C/AH8AP0B/gH+AfsB9wL1BPkF/gYBCQEK/wj/Bv4F/QT9BP0D/QP9A/0D/gP+A/4D/gP+Av4C/gL9Av0E/wX/Bv0F/AT5A/gE+QT8AwEIAgsBCQEG/wX+BP4E/gT+A/4D/gP/A/8D/wP/A/8D/wIAAAMCBgUNCAoIBAcABv4E/QX+BQEEBwgKDQgMBggBBf8E/gT+A/4D/gP+BP8E/wT/BP8EAAMAAQP+DP8TABUCEQMFBv8H/wT+Bf4JAQkMDBEPEQ4MCQMF/wT/BP8D/gP+A/4E/wT/BAAEAAQABAEDBAELARIBFAIOBAII/Qf9Bf0F/An+CwkMDg0OCwcHAgUABP8D/wP/A/8D/wUABQAFAAUABQAFAQUEBQcGCQYIBgIH+wf7BvwG/AX6B/gI/Aj/BwEHAgYBBAAD/wP/A/8C/wL/BQAFAAUABgAGAAcBCQMKBAkDCQEI/gf9B/0G/Qb8BvwH+Qf5BvsE/QP/BAAD/wL/Av8C/wL/Av8GAAYABgAGAAcACAELAgwDDAILAgkAB/4G/gb+Bf0F/QX9BvwE/QL+Af4B/gH/Af8B/wH/Af8B/wYABgAGAAcACAAKAAwBDQMMBAsECQEHAAb/Bf8F/gT+BP4E/wMAAQAA///9AP4A/wD/AP8A/wD/BgAGAAYABwAIAAv/DAANAwwFCgQIAgYABgAF/wT/BP8DAAMAAgEAAf4A/f39/P/+//////8A/wAGAAYABwAHAAkACwEMAgwFDAYJBAcCBgEFAAQABAADAAMAAgEBAf8C/QH7/Pv7/f3+/////wD/AAYABgAGAAcACQEMAwwEDAUMBgkEBgIFAQQBBAADAAMBAgEBAQAC/gP8Avr9+vr7/P7//v/+AP4ABgAGAAYABwAKAAwBDQMMBAwFCAMGAgUBBAEDAQMBAgECAQEBAAL9A/oD+P/4+/n8/f/+//4A/gAFAAUABgAHAAr/DQANAwwECgMGAgUBBAEDAQMBAgECAQEBAQEAAv0C9wP1AfX9+P39//4A/gD+AAQABAAFAAYACf8MAA0DCwMHAgUCBAEDAQMBAgECAQEBAQEAAQAB/gL3AvMC9P/4/v3//gD+AP4AAwADAAMABAAGAAgACQIHAgQBAwEDAQMBAgECAQIBAQEBAQABAAH/AfsC9wL3AfoA/QD+AP4A/gACAAIAAgABAAEAAQACAQIBAgECAQIBAgECAQIBAQEBAQEBAAEAAQAB/wH+Af4A/gD/AP8A/wD/AAEAAQABAAAAAAAAAAAAAQECAQIBAgECAQIBAQEBAQEBAQEAAQABAAEAAQAAAAAAAAAA/wD/AP8AAQAAAAAAAAAAAAAAAAAAAAEBAQEBAQIBAQEBAQEBAQEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAA"}};var Xi=(i,e,t)=>i+(e-i)*t,Zu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},am=-200,om=[-106,367],qc=[-5,30.8],Qu=[-6.2,-91.3],qu=[-7.5,133.2],Sa=Math.hypot(...Qu),S_=Math.hypot(...qu),Qi=132,No=342;function Ju(i,e=0){let t=[om[0],om[1]+e],n=0,s=0,r,a,o,l=1-.24*Math.sin(Math.PI*Math.min(1,Math.max(0,(i-Qi)/(No-Qi)))),c=S_*l;for(let h=0;h<24;h++){n=s/2;let f=Math.cos(n),u=Math.sin(n);r=[am+f*qc[0]-u*qc[1],i+u*qc[0]+f*qc[1]];let d=t[0]-r[0],g=t[1]-r[1],A=Math.min(Math.hypot(d,g),Sa+c-.01),p=Math.atan2(g,d)+Math.acos((Sa*Sa+A*A-c*c)/(2*Sa*A));a=[r[0]+Sa*Math.cos(p),r[1]+Sa*Math.sin(p)],s+=.6*(p-Math.atan2(-Qu[1],-Qu[0])-s)}return o=Math.atan2(a[1]-t[1],a[0]-t[0])-Math.atan2(qu[1],qu[0]),{"bench-fist":[am,i,n],"bench-fore":[...a,s],"bench-upper":[...t,o,l]}}var Uo=(...i)=>e=>{let t=0;for(;t<i.length-1&&e>=i[t+1][0];)t++;return e<=i[0][0]||t===i.length-1?i[t][1]:Xi(i[t][1],i[t+1][1],Zu(i[t][0],i[t+1][0],e))},Zs=240,Yu=i=>e=>{let t=Math.min(i.length-1.001,Math.max(0,e*Zs)),n=t|0;return Xi(i[n],i[n+1],t-n)};function Cr(...i){let e=Uo(...i),t=Math.ceil(i.at(-1)[0]*Zs)+1,n=new Float32Array(t);for(let s=1;s<t;s++)n[s]=n[s-1]+e((s-.5)/Zs);return Yu(n.map(s=>s/n[t-1]))}function $u(i,e,{g:t,hz:n,damp:s,floor:r=1e9,back:a=0}){let o=Math.ceil(e*Zs)+2,l=2*Math.PI*n,c=new Float32Array(o),h=new Float32Array(o),f=[],u=1/Zs/4,d=Math.min(r,i(0)+t/l/l),g=0,A=i(0);for(let p=0;p<o;p++){c[p]=d-i(p/Zs),h[p]=r-d;for(let m=1;m<=4;m++){let x=i(p/Zs+m*u),b=(x-A)/u;A=x,g+=(t-l*l*(d-x)-2*s*l*(g-b))*u,d+=g*u,d>r&&(d=r,g>45?(f.push([p/Zs,g]),g*=-a):g=0)}}return{drop:Yu(c),lift:Yu(h),hits:f}}var lm=(i,e)=>[[452,i],[1051,i],[516,i],[955,i],...e,[598,764],[869,764],[575,812],[888,812]],Ku=i=>18*(1-Zu(.3,1,(734.8-i)/208.4)),b_=i=>{let e=(734.8-i)/208.4,t=i-254+Ku(i),n=585-72*e-52*e*e;return lm(i,[[633,i-40],[833,i-40],[641,i-144],[829.5,i-144],[665.5,t],[807,t],[738,t-40-37*e],[687.5,n],[778,n],[607+33*e*e,625-11*e*e],[861-38*e*e,625-11*e*e]])},Er=(i,...e)=>[i,lm(i,[[e[0],i-40],[e[1],i-40],...e.slice(2)])],ba={sumo:{keys:[Er(734.8,652,806,[653,578],[810,593],[667,490],[798,490],[732,447],[683,588],[774,589],[609,627],[856,626]),Er(693.2,652,806,[654,548],[811,550],[667,454],[800,454],[737,415],[689,551],[779,552],[607,625],[862,628]),Er(650.4,632,836,[640,507],[829,507],[665,413],[808,413],[737,359],[685,541],[786,542],[597,627],[870,624]),Er(610,633,833,[641,469],[829,468],[666,367],[807,367],[737,306],[687,524],[782,525],[600,632],[863,634]),Er(565.2,634,832,[641,421],[830,421],[664,317],[808,317],[737,251],[686,483],[785,484],[618,610],[849,611]),Er(549.2,635,832,[642,409],[829,408],[665,298],[809,299],[737,229],[685,476],[785,477],[624,609],[845,609]),Er(526.4,636,832,[643,384],[828,385],[665,271],[808,271],[737,192],[685,461],[784,462],[636,610],[829,611])],path:b_,fade:[.25,.75],end:[.4,.8],flow:rm.sumo,feet:764,shapes:[[8,8,46,8,50],[9,9,46,8,50],[10,10,52,8],[8,9,24,5],[8,11,20,3],[9,12,20,3],[11,12,30,4],[11,13,28,5],[12,14,28,5],[13,15,24,6],[14,16,24,6],[15,17,32,30],[16,18,32,30]]}};function T_({keys:i,path:e,shapes:t},n,s){let r=e(n),a=i[s][1],o=i[s+1][1],l=t.map(([c,h,f,u,d])=>{let g=r[c],A=d?g:r[h],p=v=>[r[v],a[v],o[v]],[m,x,b]=p(c),[_,E,T]=p(d?c:h);return[g[0],g[1],A[0]-g[0],A[1]-g[1],f,u,d||0,x[0]-m[0],x[1]-m[1],E[0]-_[0],E[1]-_[1],b[0]-m[0],b[1]-m[1],T[0]-_[0],T[1]-_[1]]});return(c,h)=>{let f=0,u=0,d=0,g=0,A=0;for(let p of l){let m=c-p[0],x=h-p[1],b=0,_;if(p[6]){let T=Math.hypot(m/p[4],x/p[6]);_=T<=1?0:(T-1)*Math.min(p[4],p[6])}else{let T=p[2]*p[2]+p[3]*p[3];b=T?Math.min(1,Math.max(0,(m*p[2]+x*p[3])/T)):0,_=Math.max(0,Math.hypot(m-b*p[2],x-b*p[3])-p[4])}let E=p[5]/(_*_+40);f+=E,u+=E*Xi(p[7],p[9],b),d+=E*Xi(p[8],p[10],b),g+=E*Xi(p[11],p[13],b),A+=E*Xi(p[12],p[14],b)}return[u/f,d/f,g/f,A/f]}}function E_({box:[i,e],step:t,w:n,h:s,data:r}){let a=atob(r),o=Int8Array.from(a,l=>l.charCodeAt(0));return(l,c,h,f)=>{let u=Math.min(n-1.001,Math.max(0,(c-i)/t)),d=Math.min(s-1.001,Math.max(0,(h-e)/t)),g=u|0,A=d|0,p=u-g,m=d-A,x=2*(l*n*s+A*n+g),b=2*n;for(let _ of[0,1])f[_]=Xi(Xi(o[x+_],o[x+_+2],p),Xi(o[x+b+_],o[x+b+_+2],p),m)/4;return f}}function cm(i,e,t,n,s,r,a=52,o=44){let{keys:l,flow:c,feet:h,order:f=2.1,fade:u=[.3,.7],end:d}=i,g=Math.min(...t.map(S=>S[0]))-16,A=Math.min(...t.map(S=>S[1]))-16,p=Math.max(...t.map(S=>S[2]))+24,m=Math.max(...t.map(S=>S[3]))+6,x=new Jt(1,1,a,o),b=x.attributes.position,_=b.count,E=new Float32Array(_),T=new Float32Array(_),v=new Float32Array(_*2),M=new Float32Array(_*2);for(let S=0;S<_;S++)E[S]=Xi(g,p,b.getX(S)+.5),T[S]=Xi(A,m,.5-b.getY(S)),b.setXYZ(S,...n(E[S],T[S]),0);x.setAttribute("ua",new ln(v,2)).setAttribute("ub",new ln(M,2));let O=new Et({transparent:!0,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},m:{value:0},...r.uniforms},vertexShader:"attribute vec2 ua,ub;varying vec2 p,q,w;void main(){p=ua;q=ub;w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(r.glsl+"varying vec2 p,q,w;uniform sampler2D a,b;uniform float m;vec4 s(sampler2D t,vec2 u){ vec4 c=texture2D(t,u); c.a*=step(0.,min(min(u.x,u.y),min(1.-u.x,1.-u.y))); return vec4(c.rgb*c.a,c.a); } void main(){ vec4 c=mix(s(a,p),s(b,q),m); if(c.a<.01)discard; vec2 e=2./vec2(textureSize(a,0)); vec4 n=mix(s(a,p+e)+s(a,p-e)+s(a,p+vec2(e.x,-e.y))+s(a,p-vec2(e.x,-e.y)),s(b,q+e)+s(b,q-e)+s(b,q+vec2(e.x,-e.y))+s(b,q-vec2(e.x,-e.y)),m); gl_FragColor=vec4(alive(c.rgb/c.a,n.rgb/max(.01,n.a),w),c.a); }")}),R=new zt(x,O);R.frustumCulled=!1,R.renderOrder=f;let N=null;R.other={};let V=c?.data&&E_(c),J=[0,0];return R.pose=(S,G)=>{let j=S+(G?1e4:0),K=H=>G&&R.other[H]||e[H];if(j===N)return;N=j;let ge=0;for(;ge<l.length-2&&(S-l[ge+1][0])*(l[1][0]-l[0][0])>0;)ge++;let ee=t[ge],he=t[ge+1],ve=T_(i,S,ge),Be=(S-l[ge][0])/(l[ge+1][0]-l[ge][0]),nt=S-(l[ge][0]+l[ge+1][0])/2;O.uniforms.a.value=K(ge),O.uniforms.b.value=K(ge+1),O.uniforms.m.value=Zu(...ge===l.length-2&&d||u,Be);for(let H=0;H<_;H++){let Ie=E[H],Ge=T[H],[st,Re,$e,it]=ve(Ie,Ge);V&&V(ge,Ie,Ge-nt*(h?Math.min(1,Math.max(0,(h-Ge)/214)):1),J);let Qe=Be*J[0],Ct=Be*J[1],xe=(1-Be)*J[0],W=(1-Be)*J[1];v[H*2]=(Ie+st-Qe-ee[0])/(ee[2]-ee[0]),v[H*2+1]=1-(Ge+Re-Ct-ee[1])/(ee[3]-ee[1]),M[H*2]=(Ie+$e+xe-he[0])/(he[2]-he[0]),M[H*2+1]=1-(Ge+it+W-he[1])/(he[3]-he[1])}x.attributes.ua.needsUpdate=x.attributes.ub.needsUpdate=!0},R}var Js={"bench-body":[275,70,876,837],"bench-legs":[332,449,819,641],"bench-chest":[465,304,687,437],"bench-bar":[21,705,1130,957],"bench-fist":[543.7,809.4,614.9,874.1],"bench-fore":[540.1,737.6,604.1,859.2],"bench-upper":[530.3,811.2,623.1,990.4],sumo0:[543.2,369.6,928.8,831.2],sumo1:[543.2,332,928.8,831.2],sumo2:[543.2,288,928.8,831.2],sumo3:[543.2,227.2,928.8,831.2],sumo4:[543.2,178.4,928.8,831.2],sumo5:[543.2,158.4,928.8,831.2],sumo6:[543.2,124,928.8,831.2],sarm:[618.4,333.6,860.8,518.4],sbar:[420,652.8,1052,816.8],sl:[640,693.6,691.2,756],sr:[780.8,693.6,835.2,756],coach0:[176,64,452.8,838.4],coach1:[176.8,64,460,838.4],coach2:[176,64,452.8,838.4],desk:[178,88,975,836],...Object.fromEntries([0,1,2,3,4].map(i=>["turn"+i,[612,92,944,432]]))},C_=[[276,102],[587,122],[599,329],[290,366]],rf=["bench-body","bench-upper","bench-chest","bench-fore","bench-legs","bench-bar","bench-fist"],dm=["gym",...rf.map(i=>"gym-"+i)],P_=[...Object.keys(Js).filter(i=>!rf.includes(i)).map(i=>"gym-"+i),...[1,2,3,4].map(i=>"gym-down"+i),"gym-icon","gym-app"],$s=9.3,Ta=10.35,pm=10.4,R_=$s+Ta+pm,D_=1.1,ju=.3,Bi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),St=(i,e,t)=>{let n=Bi((t-i)/(e-i));return n*n*(3-2*n)},cn=(i,e,t)=>i+(e-i)*t,Ii=(i,e,t)=>i>0?Math.exp(-i/t)*Math.sin(2*Math.PI*i/e):0,Rr=1,jc=2.8,ii=3.6,Sn=6.85,I_=Cr([0,0],[.45,.8],[1.1,1],[1.55,.45],[jc-Rr,0]),B_=Cr([0,0],[.24,.8],[.62,.36],[.95,.09],[1.32,.045],[1.42,0],[1.64,0],[1.86,.3],[2.2,.5],[2.6,.72],[2.95,.34],[Sn-ii,0]),Jc=ii+1.4,Pr=ii+1.64,mm=i=>St(Jc-.05,Jc,i)*(1-St(Pr,Pr+.05,i)),Zc=i=>(1-mm(i))*St(4.3,4.7,i)*(1-St(5.5,6.1,i))*(.8*Math.sin(i*57)+.5*Math.sin(i*83+1)),nf=i=>i<Rr?Qi:i<ii?cn(Qi,No,I_(i-Rr)):cn(No,Qi,B_(i-ii))+Zc(i),L_=$u(nf,$s,{g:5160,hz:4.1,damp:.07}),F_=Uo([0,.12],[Rr,.25],[jc,.55],[ii,.62],[4.4,1],[5.6,1],[Sn,.72],[Sn+1.9,.28]),N_=Uo([Rr,0],[jc,.22],[ii,.22],[ii+.3,.5],[4.6,.62],[5.7,.45],[Sn,.08],[Sn+1.2,0]),Ea=.65,Ks=3,Oo=3.92,Li=5.1,ni=7.95,rs=8.1,Yc=8.42,as=9.02,af=as+Oo-Ks,U_=Cr([0,0],[.28,.11],[.5,.13],[.9,.62],[1.25,.72],[1.6,.36],[1.8,0]),O_=Cr([0,0],[.35,.09],[.8,.09],[1.25,.3],[1.75,.6],[2.1,.4],[2.4,.26],[2.65,.24],[ni-Li,0]),hm=Cr([0,0],[.35,.62],[.66,1],[Oo-Ks,.92]),gm=i=>i<Ea?0:i<Ks?U_(i-Ea):i<Li?1-hm(i-Ks):i<as?O_(i-Li):1-hm(i-as),$c=ba.sumo.keys[0][0],z_=ba.sumo.keys.at(-1)[0],vm=i=>cn($c,z_,gm(i))+7*Ii(i-(i<Li?Oo:af),.3,.12),sf=$u(vm,Ta,{g:4360,hz:2.9,damp:.08,floor:$c,back:.3}),ef=sf.hits.filter(i=>i[0]>Ks),k_=Uo([0,.1],[Ea,.35],[1.4,.75],[2.4,.35],[Ks,.25],[Oo,.5],[4.5,.2],[Li,.4],[6.2,1],[7.4,1],[ni,.75],[as,.5],[af,.55]),qi=5.32,Di=5.78,G_=6.3,um=24,Kc=Cr(...[0,.95,1.9,2.75,3.55].flatMap((i,e)=>[[i+.12,0],[i+.2,1],[i+[.62,.72,.55,.55,.42][e],1],[i+[.7,.8,.63,.63,.5][e],0]])),fm=i=>Bi((Kc(i+.05)-Kc(i-.05))*28),tf=`uniform vec4 heat,lamp;uniform vec3 amb,lampc;float rnd2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
vec3 alive(vec3 c,vec3 near,vec2 w){ float l=dot(c,vec3(.3,.6,.1)), s=smoothstep(.08,.24,c.r-c.b)*smoothstep(.08,.20,c.b/max(c.r,.01))*smoothstep(.12,.32,c.r), b=exp(-pow((w.x*.5+w.y-heat.y)/.15,2.));
  c=max(vec3(0.),c+(c-near)*s*(heat.x*1.9-.5)); c.gb*=1.-heat.z*vec2(.15,.18)*s; c+=${Qc}*(s*smoothstep(.30,.62,l)*heat.x*(.06+.50*b)+(1.-s)*l*b*.35);
  float f=lamp.z/(1.+pow(distance(w,lamp.xy)/.55,2.)); return c*amb+(c*1.7+.012)*lampc*f; }`,V_="uniform vec4 abc;uniform float drop;vec2 bow(vec2 p){ float x=abs(p.x), a=abc.x, L=abc.z-a, k=drop/(a*L+L*L/3.); if(x<a) return vec2(p.x,p.y+k*(a*a-x*x)*.5); float t=min(x,abc.y)-a, w=-k*(a*t+t*t*.5-t*t*t/(6.*L)); if(x<abc.y) return vec2(p.x,p.y+w); float e=atan(k*(a+t-t*t/(2.*L))), d=x-abc.y; return vec2(sign(p.x)*(abc.y+d*cos(e)-p.y*sin(e)),w+p.y*cos(e)-d*sin(e)); }",H_={"bench-bar":{n:3,arc:[135,108.6,82],rx:33,cy:126,ry:123,hub:[190,221,103,154],abc:[200,350,384],R:121},sbar:{n:2,arc:[101,78.6,0],rx:27,cy:103,ry:99,hub:[138,159,83,122],abc:[71,190,232],R:78}};function Am(i,{projector:e,shadow:t,quad:n,frag:s,rnd:r,LIVE:a,breath:o}){let l=[{fit:1.08,y:[1.04,.82],x:[0,0],z:4.75,pz:5.6,flip:1,off:0},{fit:1.06,y:[1.06,.9],x:[-.22,.02],z:4.75,pz:5.5,flip:-1,off:-.28},{fit:.78,y:[1.14,.86],x:[.3,.04],z:4.7,pz:4.25,flip:1,off:1.35}],c=new In,h=e(i.gym,{src:[0,.9,4],f:1.0164,hy:.4814,far:16228990,back:-3.4,rim:1}),f=14,u=-3.4,d=h.uniforms;Object.assign(d,{ink:{value:0},dim:{value:new L(1,1,1)},pool:{value:new Rt(0,1.2,1.5,0)},gloss:{value:new ze(0,0)}}),h.fragmentShader=`uniform float ink;uniform vec3 dim;uniform vec4 pool;uniform vec2 gloss;
`+h.fragmentShader.replace("vec3 c=texture2D(map,uv).rgb;","vec3 c=texture2D(map,uv).rgb; if(ink>.015){ vec2 ux=dFdx(uv)*2048., uy=dFdy(uv)*2048.; float lod=max(0.,.5*log2(max(dot(ux,ux),dot(uy,uy)))); c=max(c*.25,c+(c-textureLod(map,uv,lod+3.2).rgb)*ink); } float wood=al>.5?smoothstep(.16,.34,c.r-c.b):0.;").replace("gl_FragColor=vec4(c*gain,1.);","c+=wood*gloss.y*exp(-pow((w.x-gloss.x-w.z*.16)/.26,2.))*smoothstep(.02,.34,c.g)*vec3(1.,.84,.58); vec2 o2=vec2(w.x-pool.x,al>.5?(w.z<0.?w.z*pool.y/-3.4:w.z*.6):w.y-pool.y)*.8; float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.+(1.-dim.g)*(.9-wood)); c*=mix(dim,vec3(1.10,1.02,.90),pool.w*exp(-dot(o2,o2)/(pool.z*pool.z))); gl_FragColor=vec4(c*gain,1.);");let g=[n([-f,0,u],[f,0,u],[f,0,6],[-f,0,6],h,48),n([-f,0,u],[f,0,u],[f,8,u],[-f,8,u],h,48)];c.add(...g);let A=[0,1,2].map(C=>{let pe=new In;return pe.visible=!C,c.add(pe),pe}),p={},m=[[.0019,576],[.00225,655],[.00206,560]],x=834,b={b:0,c:1,s:1,d:2,t:2},_=45,E={value:1},T=[0,1,2].map(()=>({heat:{value:new Rt(0,-9,0,0)},lamp:{value:new Rt(-.25,1.24,0,0)},amb:{value:new L(1,1,1)},lampc:{value:new Tt(1,1,1)}})),v={value:new ze},M={value:[0,1,2].map(()=>new Rt)},O={value:[0,1,2].map(()=>new Rt)},R={value:new Tt(1,1,1)},N={value:new Rt},V=C=>(pe,ne)=>[(pe-m[C][1])*m[C][0],(x-ne)*m[C][0]];function J(C,pe){let ne=b[C[0]],[Ue,ft,Me,kt]=Js[C],[ct,et]=V(ne)(Ue,ft),[xt,Ut]=V(ne)(Me,kt),qt=new Jt(xt-ct,et-Ut,.../[ctd]/.test(C[0])?[48,80]:/body|legs/.test(C)?[30,40]:[1,1]);qt.translate((ct+xt)/2,(et+Ut)/2,0);let Dt=new zt(qt,new Et({transparent:!0,depthWrite:!1,side:fn,uniforms:{map:{value:pe},glow:E,cut:{value:0},pen:{value:C[0]==="d"?new Rt(.035,.835,0,0):new Rt(-.69,1.13,0,0)},from:{value:C[0]==="t"?.33:-9},body:{value:C[0]==="t"?new Rt(.9,1.16,1.19,1.27):new Rt(.95,1.34,1.4,1.47)},grip:{value:C[0]==="c"&&C!=="coach2"?.17:.085},seec:R,pose:{value:new Rt(0,0,C[0]==="t"?.55:-.79,0)},give:/body|legs/.test(C)?v:{value:new ze},...T[ne],...C[0]==="c"?{heat:N}:{},see:C[0]==="t"?M:O},vertexShader:a+"varying vec2 u,w;uniform vec4 pen;uniform float grip;uniform vec2 give;uniform float from;void main(){u=uv;vec3 p=mix(position,live(position),smoothstep(from-.04,from+.04,position.x));vec2 h=(position.xy-pen.xy)/grip;p.xy+=pen.zw*exp(-dot(h,h)); float x=abs(position.x),y=position.y; p.y-=give.x*smoothstep(.37,.54,y)*(1.-smoothstep(mix(.19,.33,smoothstep(.55,.62,y)),mix(.25,.42,smoothstep(.55,.62,y)),x)); p.y-=give.y*smoothstep(.06,.13,y)*(1.-smoothstep(.13,.5,y))*step(.25,x); w=p.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:s(tf+"varying vec2 u,w;uniform sampler2D map;uniform float glow,cut;uniform vec4 see[3];uniform vec3 seec;void main(){vec4 c=texture2D(map,u);float q=texture2D(map,u+vec2(0.,cut)).a*step(u.y+cut,1.);c.a=min(c.a,mix(c.a,q,step(.0001,cut)*smoothstep(.62,.74,u.y)));if(c.a<.01)discard;vec2 e=2./vec2(textureSize(map,0));vec3 near=(texture2D(map,u+e).rgb+texture2D(map,u-e).rgb+texture2D(map,u+vec2(e.x,-e.y)).rgb+texture2D(map,u-vec2(e.x,-e.y)).rgb)*.25; float rim=0.; if(lamp.w>0.){ float a=texture2D(map,u-vec2(e.x*2.2,e.y*1.5)).a+texture2D(map,u-vec2(e.x*2.2,-e.y*1.5)).a; rim=max(0.,c.a-a)*lamp.w/(.4+pow(distance(w,lamp.xy)/.5,2.))*smoothstep(.31,.42,w.x)*step(w.x,.76); } c.rgb*=mix(1.,glow,smoothstep(.60,.80,c.r-c.b)); float dark=1.-smoothstep(.02,.09,c.g); c.rgb=alive(c.rgb,near,w)+lampc*rim; if(see[0].z>0.){ vec2 q=vec2(u.x,1.-u.y)*vec2(textureSize(map,0)); for(int i=0;i<2;i++){ vec4 z=see[i]; vec2 d=q-z.xy; d.y+=d.x*.14; float row=floor((q.y+see[2].x)/2.6), on=mix(step(.4,fract((q.y+see[2].x)/2.6))*step(d.x,z.z*(rnd2(vec2(row,3.))*1.5-.4)),.5*smoothstep(1.6,-.9,d.y/z.w+d.x/z.z),see[2].y); c.rgb+=seec*dark*on*see[2].z*(1.-smoothstep(z.z-.6,z.z+.4,abs(d.x)))*(1.-smoothstep(z.w-.6,z.w+.4,abs(d.y))); } } gl_FragColor=c;}")}));return Dt.renderOrder=2,Dt.frustumCulled=!1,Dt.visible=!1,A[ne].add(Dt),p[C]=Dt}function S(C,pe){let ne=b[C[0]],Ue=H_[C],[ft,Me,kt,ct]=Js[C],et=m[ne][0],xt=ne?_:0,[Ut,qt]=V(ne)(ft+xt,Me),[Dt,z]=V(ne)(kt+xt,ct),fe=ne?[(ft+kt)/2+xt-m[1][1],x-$c]:[0,0],Ae=new Jt(Dt-Ut,qt-z,96,2);Ae.translate((Ut+Dt)/2-fe[0]*et,(qt+z)/2-fe[1]*et,0);let Y=new zt(Ae,new Et({transparent:!0,depthWrite:!1,uniforms:{map:{value:pe},abc:{value:new Rt(...Ue.abc,et)},drop:{value:0},left:{value:new L},right:{value:new L},arc:{value:new L(...Ue.arc)},disc:{value:new Rt(Ue.rx,Ue.cy,Ue.ry,Ue.hub[1]+(ne?8:10))},hub:{value:new Rt(...Ue.hub)},...T[ne]},vertexShader:V_+"varying vec2 u,w;void main(){u=uv;vec2 p=bow(position.xy/abc.w)*abc.w;vec4 q=modelMatrix*vec4(p,0.,1.);w=q.xy;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:s(tf+`varying vec2 u,w;uniform sampler2D map;uniform vec3 left,right,arc;uniform vec4 disc,hub;void main(){ vec2 S=vec2(textureSize(map,0)), q=vec2(u.x*S.x,(1.-u.y)*S.y); bool r=q.x>S.x*.5; float X=r?S.x-q.x:q.x, y=q.y, on=1.; vec3 o=r?right:left;
        if(X<disc.w&&!(X>hub.x&&y>hub.z&&y<hub.w)){ on=0.; for(int i=0;i<${Ue.n};i++){ float v=q.y-o[i], e=1.-pow((v-disc.y)/disc.z,2.); if(e>0.&&X>arc[i]+disc.x*(1.-sqrt(e))-3.){ y=v; on=1.; break; } } if(on<.5&&X<arc[${Ue.n-1}]+8.&&abs(y-disc.y)<48.) on=1.; }
        vec4 c=textureGrad(map,vec2(u.x,1.-y/S.y),dFdx(u),dFdy(u)); c.a*=on; if(c.a<.01)discard; gl_FragColor=vec4(alive(c.rgb,c.rgb,w),c.a); }`)}));return Y.frustumCulled=!1,Y.userData.mid=fe,Y.position.set(fe[0]*et,fe[1]*et,0),A[ne].add(Y),p[C]=Y}let G=(C,pe)=>[C.material.uniforms.left,C.material.uniforms.right].forEach((ne,Ue)=>ne.value.set(...[0,1,2].map(ft=>pe((2-ft)*.045+Ue*.018,ft))));rf.forEach((C,pe)=>{let ne=(C==="bench-bar"?S:J)(C,i["gym-"+C]);ne.visible=!0,ne.renderOrder=2+pe*.01});let j=new In,K=(743-m[1][1]+_)*m[1][0];A[1].add(j);let ge={},ee=new In;ee.scale.x=-1,A[0].add(ee);for(let C of["bench-upper","bench-fore","bench-fist"]){let pe=ge[C]=new zt(p[C].geometry,p[C].material);pe.renderOrder=p[C].renderOrder,pe.frustumCulled=!1,ee.add(pe)}function he(C,pe,ne=600,Ue=264){let ft=document.createElement("canvas");ft.width=1152/2,ft.height=Ue/2;let Me=ft.getContext("2d");Me.scale(.5,.5),Me.translate(0,-ne);for(let[z,fe,Ae,Y,be,We]of pe){let Oe=Math.max(1,Math.round(Math.hypot(Ae-z,Y-fe)/(be*.6))+1);for(let lt=0;lt<Oe;lt++){let Mt=Oe>1?lt/(Oe-1):0;Me.save(),Me.translate(cn(z,Ae,Mt),cn(fe,Y,Mt)),Me.scale(1,.26);let wt=Me.createRadialGradient(0,0,0,0,0,be);wt.addColorStop(0,`rgba(30,14,12,${We})`),wt.addColorStop(.5,`rgba(30,14,12,${We*.45})`),wt.addColorStop(1,"rgba(30,14,12,0)"),Me.fillStyle=wt,Me.fillRect(-be,-be,2*be,2*be),Me.restore()}}let kt=new mi(ft);kt.colorSpace=gn;let[ct,et]=V(C)(0,ne),[xt,Ut]=V(C)(1152,ne+Ue),qt=new Jt(xt-ct,et-Ut);qt.translate((ct+xt)/2,(et+Ut)/2,-.002);let Dt=new zt(qt,new ai({map:kt,transparent:!0,depthWrite:!1,fog:!1}));return Dt.renderOrder=1,Dt.frustumCulled=!1,A[C].add(Dt),Dt}he(0,[[330,806,822,806,190,.07],[322,792,408,786,36,.5],[744,786,830,792,36,.5],[300,648,304,648,36,.42],[848,648,852,648,36,.42],[500,828,652,828,38,.55]]),he(1,[[240,826,420,806,120,.12],[210,812,282,828,36,.5],[342,786,436,799,34,.46],[600,822,960,822,120,.07],[600,820,666,800,34,.48],[898,800,966,820,34,.48]]),he(2,[[300,800,860,800,200,.07],[222,744,222,744,30,.5],[378,824,462,824,46,.5],[583,639,583,639,24,.4],[556,762,650,764,36,.5],[690,710,740,710,28,.4],[702,757,702,757,22,.45],[808,794,808,794,22,.45],[930,768,930,768,22,.45],[897,721,897,721,18,.35],[808,772,808,772,120,.22]]);let ve=he(1,[[561,806,561,806,52,.75],[1e3,806,1e3,806,52,.75]]),Be=he(0,[[150,818,230,818,60,.42],[922,818,1002,818,60,.42],[230,816,922,816,26,.1]]),nt={value:new Rt},H={value:new Rt},Ie="uniform vec4 beam,back;float ray(vec2 p,vec4 b){ float u=clamp((b.y-p.y)/b.y,0.,1.); return exp(-1.4*pow((p.x-mix(b.x,b.z,u))/mix(.12,b.w,u),2.)); }",Ge=C=>(C.onBeforeRender=(pe,ne,Ue)=>{let ft=pe.getRenderTarget();C.material.uniforms.H.value=(ft?ft.height:pe.domElement.height)*.5,C.material.uniformsNeedUpdate=!0},C.frustumCulled=!1,C),st={value:1},Re={value:0},$e=[[-1.1,1,1.2],[.55,.24,3.2]].map(([C,pe,ne])=>{let Ue=new zt(new Jt(7,3.9).translate(0,1.95,0),new Et({transparent:!0,depthWrite:!1,uniforms:{beam:nt,back:H,air:st,sec:Re,a:{value:pe}},vertexShader:"varying vec2 w;void main(){w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(Ie+`varying vec2 w;uniform float air,sec,a;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ if(ray(w,beam)+ray(w,back)<.004)discard; vec2 q=w*vec2(1.5,.9)+vec2(sec*.05,-sec*.035); float n=ns(q+ns(q*1.7+sec*.04)*1.1)*.65+ns(q*2.9-sec*.06)*.35, f=smoothstep(0.,.5,w.y)*(1.-.45*smoothstep(1.2,3.4,w.y)), r=ray(w,beam), p=ray(w,back)*.55; float k=a*air*f*(.45+.75*n)*(r+p); if(k<.003)discard; gl_FragColor=vec4(mix(vec3(1.,.50,.60),${sm},r/(r+p+.001)),min(.42,k*.6)); }`)}));return Ue.position.z=C,Ue.renderOrder=ne,Ue.frustumCulled=!1,c.add(Ue),Ue}),it=170,Qe=new nn().setAttribute("position",new Bt(Array.from({length:it},()=>[r(-1.7,1.7),r(0,2.9),r(-1,1.2)]).flat(),3)).setAttribute("v",new Bt(Array.from({length:it},()=>[r(.015,.06),r(0,6.3),r(.007,.019)]).flat(),3)),Ct={value:new L},xe=Ge(new pi(Qe,new Et({transparent:!0,depthWrite:!1,uniforms:{beam:nt,back:H,sec:Re,air:st,kick:Ct,H:{value:1}},vertexShader:Ie+"attribute vec3 v;uniform float sec,H,air;uniform vec3 kick;varying float o;void main(){ vec3 p=position; p.y=mod(p.y+v.x*sec,2.9); p.x+=.05*sin(sec*.37+v.y)+.02*sin(sec*1.1+v.y*3.); vec2 d=p.xy-kick.xy; p.xy+=normalize(d+.001)*kick.z*exp(-dot(d,d)*1.2); o=(.10+.95*air*max(ray(p.xy,beam),.6*ray(p.xy,back)))*(.55+.45*sin(sec*1.7*(.5+v.x*9.)+v.y))*smoothstep(0.,.2,p.y)*(1.-smoothstep(2.5,2.9,p.y)); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.6,v.z*projectionMatrix[1][1]*H/-q.z); }",fragmentShader:s("varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.86,o*(1.-d*d));}")})));xe.renderOrder=3,c.add(xe);let W=[0,1,2].map(()=>({value:0}));function se(C,pe,ne=3,Ue=[.97,.9,.82]){let ft=(ct,et)=>new Bt(pe.flatMap(et),ct),Me=new nn().setAttribute("position",ft(3,ct=>ct.slice(0,3))).setAttribute("v",ft(3,ct=>ct.slice(3,6))).setAttribute("q",ft(4,ct=>ct.slice(6,10))).setAttribute("f",ft(4,ct=>ct.slice(10,14))),kt=Ge(new pi(Me,new Et({transparent:!0,depthWrite:!1,uniforms:{sec:W[C],H:{value:1}},vertexShader:"attribute vec3 v;attribute vec4 q,f;uniform float sec,H;varying float o,r;void main(){ float t=sec-q.x, u=t/q.y; o=0.; gl_Position=vec4(9.); gl_PointSize=1.; if(u>0.&&u<1.){ r=position.x*91.+v.x*57.+q.x*13.; vec3 p=position+v*(1.-exp(-f.x*t))/f.x; p.y=max(.012,p.y-f.y*t-f.z*t*t); p.x+=sin(t*1.7+r)*.03*u*step(.05,q.w); vec4 e=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*e; o=f.w*smoothstep(0.,.06,u)*pow(1.-u,1.4); gl_PointSize=max(1.8,mix(q.z,q.w,1.-pow(1.-u,2.5))*projectionMatrix[1][1]*H/-e.z); } }",fragmentShader:s(`varying float o,r;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec2 p=gl_PointCoord-.5; float d=length(p)*2., a=o*smoothstep(1.,.1,d+.32*ns(p*3.2+r)-.16); if(a<.004)discard; gl_FragColor=vec4(vec3(${Ue.map(ct=>ct.toFixed(2)).join()})*(1.05-.22*d*ns(p*3.-r)),a); }`)})));kt.renderOrder=ne,A[C].add(kt)}let ae=(C,pe)=>Array.from({length:C},(ne,Ue)=>pe(Ue,r(0,2*Math.PI),r())),Ce=C=>(x-C)*m[0][0],Ee=Ju(nf(5.2))["bench-fore"];se(0,[...ae(70,(C,pe,ne)=>[(C%2?1:-1)*(.38+.05*Math.cos(pe)),Ce(Qi)-.02+.03*Math.sin(pe),C%3?-.03:.05,(.1+.34*ne)*Math.cos(pe),.16*Math.sin(pe)-.03,.1*ne,.22+.45*ne,1.6+1.9*ne,.02,.14+.2*ne,2.4,.06+.12*ne,0,.1+.16*r()**2]),...ae(40,(C,pe,ne)=>[(C%2?1:-1)*(.38+.04*Math.cos(pe)),Ce(Qi)-.02,C%3?-.03:.05,(.1+.3*ne)*Math.cos(pe),.14*Math.sin(pe),.1*ne,Sn-.12+.2*ne,1.3+1.4*ne,.02,.12+.16*ne,2.6,.07+.1*ne,0,.1+.14*r()**2]),...ae(15,(C,pe,ne)=>[.02*Math.cos(pe),Ce(292),.06,.1*Math.cos(pe),.42+.25*ne,.25,Sn+.42+.35*C/15,.9+.7*ne,.03,.2+.14*ne,2.6,-.03,0,.24]),[Ee[0]*m[0][0],Ce(Ee[1])-.02,.03,0,0,0,5.2,Math.sqrt(Ce(Ee[1])/4.9),.017,.017,1,0,4.9,1],...ae(7,(C,pe,ne)=>[Ee[0]*m[0][0],.015,.03,.35*Math.cos(pe),0,.1,5.2+Math.sqrt(Ce(Ee[1])/4.9),.22+.1*ne,.009,.007,1,-.5-.4*ne,2.4,.95])]);let dt=C=>V(1)(C%2?1e3:561,0)[0],[je]=ef[0],[at]=ef.find(C=>C[0]>as)||[af],Le=C=>C<as?je:at;se(1,[...ae(18,(C,pe,ne)=>[V(1)(C%2?853:711,0)[0],(x-$c)*m[1][0],.05,.12*Math.cos(pe),.1*Math.sin(pe),.1*ne,.12+.2*ne,1.1+ne,.02,.1+.08*ne,3,.06+.05*ne,0,.3]),...ae(60,(C,pe,ne)=>[r(-.75,1.25),.012,r(-.2,.5),.1*Math.cos(pe),.35+.65*ne,0,(C%2?je:at)+.02*ne,.55,.009,.006,.6,0,3.4,.9]),...ae(20,(C,pe,ne)=>[-.42+.17*Math.cos(pe),1.76+.14*Math.sin(pe),.03,(.5+.4*ne)*Math.cos(pe),(.4+.4*ne)*Math.sin(pe),0,Yc,.45+.4*ne,.02,.07+.05*ne,5,.05,0,.6])]),se(1,[je,at].flatMap(C=>ae(46,(pe,ne,Ue)=>[dt(pe)+.05*Math.cos(ne),.03,.06*Math.sin(ne),(.9+3.4*Ue)*Math.cos(ne),.5+1.5*r()**2,(.2+.8*Ue)*Math.sin(ne),C+.02*Ue,.36+.36*Ue,.05,.15+.22*Ue,9,-.02,0,.42])),1.7,[.93,.79,.68]),se(2,ae(46,(C,pe,ne)=>[-.247+.022*Math.cos(pe),.85,.01,.02*Math.cos(pe),.16+.07*ne,0,-2+C*.27,2.1+ne,.02,.09+.05*ne,.55,0,0,.24]));let mt=(C,pe,ne)=>{let Ue=document.createElement("canvas");Ue.width=C,Ue.height=pe;let ft=Ue.getContext("2d");ne(ft);let Me=new mi(Ue);return Me.colorSpace=gn,{x:ft,tx:Me}},U="#1B1712",bt=mt(256,256,C=>{C.lineJoin=C.lineCap="round",C.fillStyle="#fff",C.strokeStyle=U,C.lineWidth=11,C.beginPath(),C.ellipse(128,108,108,90,0,2.35,2.35+5.7),C.lineTo(34,238),C.closePath(),C.fill(),C.stroke()}),gt=mt(256,256,C=>{C.lineJoin=C.lineCap="round";for(let[pe,ne,Ue]of[["rgba(120,10,50,.28)",28,7],["#F0357F",28,0],["#FF7FB0",7,-6]])C.strokeStyle=pe,C.lineWidth=ne,C.beginPath(),C.moveTo(82,110+Ue),C.lineTo(115,143+Ue),C.lineTo(176,76+Ue),C.stroke()}),[At,Ve]=[bt,gt].map(({tx:C},pe)=>{let ne=new zt(new Jt(.46,.46).translate(pe?0:.23,pe?-.036:.23,0),new ai({map:C,transparent:!0,depthWrite:!1,fog:!1}));return ne.position.set(pe?.23:-.66,pe?.266:1.5,.02),ne.renderOrder=4+pe*.1,ne});At.add(Ve),At.visible=!1,A[1].add(At);let Pt=720,ot=450,vt=mt(Pt,ot,()=>{}),[P,y]=m[2],ie=C_.map(([C,pe])=>[(C-y)*P,(x-pe)*P]);{let C=new Jt(1,1,20,14),pe=C.attributes.position,[ne,Ue,ft,Me]=ie,kt=Ue[0]-ft[0],ct=Me[0]-ft[0],et=Ue[1]-ft[1],xt=Me[1]-ft[1],Ut=ne[0]-Ue[0]+ft[0]-Me[0],qt=ne[1]-Ue[1]+ft[1]-Me[1],Dt=kt*xt-ct*et,z=(Ut*xt-ct*qt)/Dt,fe=(kt*qt-Ut*et)/Dt;for(let Y=0;Y<pe.count;Y++){let be=pe.getX(Y)+.5,We=.5-pe.getY(Y),Oe=z*be+fe*We+1;pe.setXYZ(Y,((Ue[0]-ne[0]+z*Ue[0])*be+(Me[0]-ne[0]+fe*Me[0])*We+ne[0])/Oe,((Ue[1]-ne[1]+z*Ue[1])*be+(Me[1]-ne[1]+fe*Me[1])*We+ne[1])/Oe,0)}let Ae=new zt(C,new ai({map:vt.tx,fog:!1,depthWrite:!1,transparent:!0}));Ae.renderOrder=1.5,Ae.frustumCulled=!1,A[2].add(Ae)}let Pe=new zt(new Jt(3.4,2.8),new Et({transparent:!0,depthWrite:!1,uniforms:{lampc:T[2].lampc,k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s("varying vec2 u;uniform vec3 lampc;uniform float k;void main(){float d=length(u*vec2(1.,1.1));gl_FragColor=vec4(lampc*1.3+.05,k*pow(max(0.,1.-d),1.5));}")}));Pe.position.set(-.25,1.24,-.2),Pe.renderOrder=1.1,Pe.frustumCulled=!1,A[2].add(Pe);let _e=["#FF7A33","#F0357F","#FFC46B","#2EA6E6","#EFE3D2"],Xe=Array.from({length:40},(C,pe)=>{let ne=[0,1,1,2,2,3,2,1][pe%8],Ue=1+Math.floor(r(1,4));return{ind:ne,bits:Array.from({length:Ue},()=>[r(34,130),_e[Math.floor(r(0,5))]])}}),Ze=-1;function me(C){let pe=um*Kc(C),ne=C-Di,Ue=St(qi+.02,qi+.1,C),ft=ne<0?Math.floor(Ue*20)*100+Math.floor(pe*4)+(C>4.1?Math.floor((C-4.1)*30):0):ne<2.9?1e3+Math.floor(ne*40):9999;if(ft===Ze)return;Ze=ft;let Me=vt.x;Me.setTransform(1,0,0,1,0,0),Me.fillStyle="#1E1821",Me.fillRect(0,0,Pt,ot),Me.fillStyle="#2B2230",Me.fillRect(0,0,Pt,34),["#FF5F57","#FEBC2E","#28C840"].forEach((ct,et)=>{Me.fillStyle=ct,Me.beginPath(),Me.arc(24+et*24,17,7,0,7),Me.fill()});let kt=Math.max(0,pe-12);for(let ct=Math.floor(kt);ct<pe;ct++){let et=Xe[ct%40],xt=60+(ct-kt)*31;if(xt<40)continue;Me.globalAlpha=1-Ue;let Ut=St(0,.16,C-4.25-(ct-kt)*.065);Me.fillStyle="#6B5C72",Ut<1&&Me.fillRect(22,xt+3,14,7),Ut>0&&(Me.strokeStyle="#3DDC84",Me.lineWidth=5,Me.lineCap=Me.lineJoin="round",Me.beginPath(),Me.moveTo(29-9*Ut,xt+7),Me.lineTo(29-2*Ut,xt+7+7*Ut),Me.lineTo(29+10*Ut,xt+7-8*Ut),Me.stroke());let qt=58+et.ind*34,Dt=(pe-ct)*et.bits.reduce((z,fe)=>z+fe[0]+12,0);for(let[z,fe]of et.bits){let Ae=Bi(Dt,0,z);if(Ae>3&&(Me.fillStyle=fe,Me.beginPath(),Me.roundRect(qt,xt,Ae,14,7),Me.fill()),qt+=z+12,Dt-=z+12,Dt<=0)break}ct+1>=pe&&ne<0&&Math.floor(C*3)%2===0&&(Me.fillStyle="#fff",Me.fillRect(qt,xt-4,4,22)),Me.globalAlpha=1}if(ne>.1){let ct=.65+.38*St(.1,.36,ne)-.03*St(.36,.5,ne),et=St(1,1.45,ne),xt=St(1.25,1.95,ne),Ut=cn(320,200,et)*ct,qt=cn(Pt/2,Pt*.225,et),Dt=242;if(Me.save(),Me.globalAlpha=St(.1,.28,ne),Me.translate(qt,Dt),Me.beginPath(),Me.roundRect(-Ut/2,-Ut/2,Ut,Ut,Ut*.22),Me.shadowColor="rgba(255,122,51,.9)",Me.shadowBlur=46,Me.fillStyle="#000",Me.fill(),Me.shadowBlur=0,Me.clip(),Me.drawImage(i["gym-icon"].image,-Ut/2,-Ut/2,Ut,Ut),Me.restore(),xt>0){let z=i["gym-app"].image,fe=700,Ae=fe*z.width/z.height,Y=Pt*.45,be=cn(ot+10,54,xt);Me.save(),Me.beginPath(),Me.roundRect(Y,be,Ae,fe,24),Me.fillStyle="#000",Me.fill(),Me.lineWidth=9,Me.strokeStyle="#4A4048",Me.stroke(),Me.clip(),Me.drawImage(z,Y,be,Ae,fe),Me.restore()}}vt.tx.needsUpdate=!0}me(0);let ue=new zt(new Jt(2,2),new Et({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},span:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:s(`varying vec2 u;uniform float k,span;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){ float n=floor(u.y*11.+.15*u.x), d=h(n)*.30, a=clamp((k*1.9-d)/.62,0.,1.), b=clamp((k*1.9-.98-d)/.62,0.,1.), x=u.x/span; a=mix(a,a*a*(3.-2.*a),.5); b=mix(b,b*b*(3.-2.*b),.5); if(x>a||x<b) discard; float c=mod(n*2.+floor(n/3.),6.)+.5; vec3 v=c<1.?vec3(.96,.21,.50):c<2.?vec3(1.,.48,.20):c<3.?vec3(1.,.77,.42):c<4.?vec3(.77,.16,.28):c<5.?vec3(1.,.95,.90):vec3(1.,.36,.30); gl_FragColor=vec4(pow(v,vec3(2.2)),1.); }`)}));ue.renderOrder=20,ue.frustumCulled=!1,ue.visible=!1,c.add(ue);let Fe=!1,F=null,ye=-1,le={g:c,smooth:!0,arrive:1.1,pose:0,glimpse:0,fit:.96,wide:62,bg:16228990,cam:[[.3,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5],[0,.96,0],49],pre:[[.15,1.1,4],[0,1.05,0],27]},qe=(C,pe)=>cn(ba[C].keys[0][0],ba[C].keys.at(-1)[0],pe);function Ne(C,pe=0){let ne=m[0][0],Ue=Ju(C,pe);p["bench-bar"].position.y=(x-C)*ne;for(let ft in Ue)for(let Me of[p[ft],ge[ft]])Me.position.set(Ue[ft][0]*ne,(x-Ue[ft][1])*ne,0),Me.rotation.z=-Ue[ft][2],Me.scale.y=Ue[ft][3]||1}Ne(Qi);function De(C,pe){let ne=m[1][0];p.pull.pose(C,pe),p.sarm.material.uniforms.cut.value=Ku(C)/(Js.sarm[3]-Js.sarm[1]);for(let[Ue,ft,Me]of[["sarm",0,526.4],["sl",-19,734.8],["sr",27,734.8]])p[Ue].position.set((_+ft)*ne,(Me-C)*ne,0);p.sbar.position.y=(x-C)*ne}let pt=0;function Nt(C,pe,ne,Ue,ft=Xc,Me=.3,kt=0){Ue*=pt;let ct=T[C];ct.heat.value.set(pe,ne,pe*.9,0),N.value.set(.22,ne-.5,0,0),d.dim.value.set(...ft.map(et=>cn(1,et,Math.min(1,Ue*2))*(1-Ue))),ct.amb.value.set(...ft.map(et=>1-Ue*Me*(2-et))),d.ink.value=1.1*(1-d.dim.value.y)+kt*pt,d.pool.value.w=Math.min(1,Ue*2.2),st.value=.3+.7*Ue}function Te(C){let pe=nf(C),ne=F_(C),Ue=L_.drop(C),ft=Bi((pe-Qi)/(No-Qi)),Me=C>ii?St(ii,ii+.15,C)*(1-St(Sn-.5,Sn+.2,C)):0,kt=2.2+1.6*(Ue/7.8-1)+1.8*Me;Ne(pe,kt),v.value.set(kt*m[0][0],(1.2+3.4*Me)*m[0][0]);let ct=p["bench-bar"].material.uniforms;ct.drop.value=Ue,G(p["bench-bar"],fe=>1.5*Ii(C-ii-.1-fe,.12,.13)+2.6*Ii(C-Sn+.12-fe,.13,.2)),Be.material.opacity=.35+.65*ft;let et=o(C,2.3),xt=St(.25,Rr,C)*(1-St(5.6,Sn+.55,C)),Ut=p["bench-chest"],qt=1+.08*xt-.035*St(.93,1,ft)+.022*et*(1-xt);Ut.scale.y=qt,Ut.position.y=V(0)(0,437)[1]*(1-qt)-kt*m[0][0];for(let fe of["bench-fore","bench-upper"])p[fe].scale.x=ge[fe].scale.x=1+.045*ne;E.value=.72+N_(C)+.03*Zc(C);let Dt=St(Sn-.1,Sn+.7,C);Nt(0,ne,C<ii?cn(-.4,2.2,St(jc-.5,ii+.2,C)):C<Sn?cn(.35,1.75,St(ii+.6,Sn-.3,C)):cn(-.2,2.6,St(Sn,Sn+1.1,C)),(.14+.3*ne+.07*mm(C))*(1-.38*Dt),Xc,.3,.02+.1*Dt);let z=C>Pr?Math.exp(-(C-Pr)/.45)*St(Pr,Pr+.1,C):0;return d.pool.value.set(0,1.15,1.05+.55*Dt+.35*z,d.pool.value.w*(1+.35*z)),d.gloss.value.set(cn(-1,1,St(.2,$s-.4,C)),.34+.55*Dt),st.value+=.45*Dt*(1-St(Sn+.7,Sn+2.3,C))+.5*z,nt.value.set(1.45,3.5,.16+.02*Math.sin(C*.7),.52+.16*Dt),H.value.set(-1.5,3.3,-.72,.46),Ct.value.set(0,Ce(pe),.05*Dt+.16*z),[.0011*Zc(C),.0016*Zc(C+.4)+.004*Ii(C-Sn,.5,.35),-.01+.035*St(Rr,5.2,C)-.035*St(5.9,Sn+.9,C)]}function rt(C){let pe=k_(C),ne=C>rs,Ue=C>4.18&&C<Li-.1,ft=St(4,4.18,C)*(1-St(Li-.1,Li+.08,C)),Me=C>ni,kt=Me&&C<as?C-ni:C>Ea+1.8&&C<Ks?C-Ea-1.8:0,ct=gm(C),et=kt?St(0,.4,kt)*(Me?1-St(as-.12,as,C):1):0;De(vm(C)+et*((Me?3:1.4)*o(kt,1.5)+(Me?.55:.2)*(.6*Math.sin(C*51)+.4*Math.sin(C*77+1))),C>=Ks&&C<Oo+.2||C>=as);{let lt=et*.0065*Math.sin(kt*4.1);j.rotation.z=lt,j.position.set(K*(1-Math.cos(lt)),-K*Math.sin(lt),0)}let xt=C<rs?St(rs-.16,rs,C):1-St(rs,rs+.2,C);p.coach0.visible=!ne&&!Ue,p.coach1.visible=ne,p.coach2.visible=Ue;let Ut=Ue?.007*Math.sin(C*23)*Math.sin(C*7.3):0;p.coach2.material.uniforms.pen.value.set(-.69,1.13,Ut,Ut*.35),Ue||(p.coach0.material.uniforms.pen.value.set(-.596,1.089,.02*xt,-.115*xt),p.coach1.material.uniforms.pen.value.set(-.533,.74,-.02*xt,.115*xt));let qt=sf.lift(C);ve.material.opacity=1-.85*St(0,80,qt),p.sbar.material.uniforms.drop.value=sf.drop(C),G(p.sbar,(lt,Mt)=>{let wt=C-Le(C)-lt;return(wt>0?-6.5*Math.exp(-wt/.17)*Math.abs(Math.sin(Math.PI*wt/.15)):0)+1.6*Ii(C-ni+.1-lt,.13,.2)+1.2*Ii(C-Ea-.62-lt,.12,.14)});let Dt=C-rs-.08,z=C-Yc;At.visible=Dt>0,Dt>0&&(At.scale.setScalar(Math.max(.01,1.08*St(0,.16,Dt)-.08*St(.16,.28,Dt))+.006*Math.sin(Dt*3)-.13*Ii(z+.02,.26,.14)),Ve.visible=z>-.16,Ve.scale.setScalar(1+2.2*Bi(-z/.16)**1.6-.16*Ii(z,.22,.12)),Ve.rotation.z=.35*Bi(-z/.16),Ve.material.opacity=St(-.16,-.06,z));let fe=St(0,.05,C-Le(C))*Math.exp(-Math.max(0,C-Le(C))/.22),Ae=Ii(C-Yc,.3,.14);for(let lt of["coach0","coach1","coach2"])p[lt].material.uniforms.pose.value.set(.02*o(C,2.6)-.01*fe-.022*xt,(ne?.09*xt-.05*St(rs,rs+.2,C)+.09*Math.sin(Math.PI*Bi((C-Yc-.05)/.5))+.13*(1-ct):Ue?.06*St(4.18,4.4,C)*(1-St(Li-.32,Li-.1,C))-.07:.13*(1-ct)-.03+.12*ft+.12*(C<rs?xt:0))-.05*fe,-.79,.03*(o(C,5.3)-.5));let Y=St(ni-.1,ni+.7,C);Nt(1,pe,C<Li?cn(-.6,2.4,St(1.5,3,C)):C<ni?cn(.1,1.7,St(5.8,ni-.2,C)):cn(-.4,2.6,St(ni,ni+1.2,C)),(.14+.27*pe)*(1-.38*Y),Xc,.3,.1+.1*Y);let be=.1*Ii(C-Le(C),1.35,1.3);d.pool.value.set(.18+be*.6,1.1,1.25+.4*Y,d.pool.value.w),d.gloss.value.set(cn(-.5,1.5,St(.3,Ta-.5,C))+be,.32+.5*Y),st.value+=.45*Y*(1-St(ni+.7,ni+2.1,C)),nt.value.set(-1.05+be*.2,3.5,.24+be,.56+.14*Y),H.value.set(1.9,3.3,1.1-be,.44);let We=Math.max(0,C-Le(C));Ct.value.set(.18,.05,We>0?.42*(1-Math.exp(-We*5))*Math.exp(-We/1.6):0);let Oe=0;for(let[lt,Mt]of ef)Oe-=.02*(Mt/330)*Ii(C-lt,.115,.13);return[.004*Ii(C-Le(C),.09,.12),Oe-.004*Ae,.045*St(Li,7.2,C)-.03*St(ni-.2,ni+.8,C)]}let Lt=C=>fm(C)*(.55*Math.max(0,Math.sin(C*37))+.45*Math.max(0,Math.sin(C*53+1)));function He(C){let pe=C-G_,ne=pe<0?0:pe<.1?1:pe<.21?2:pe<.34?3:4,Ue=pe>.9?.075*Math.sin(Math.PI*Bi((pe-.9)/.42))+.05*Math.sin(Math.PI*Bi((pe-1.34)/.42)):0,ft=o(C,3.4),Me=1.5*St(qi-.42,qi-.12,C)*(1-St(qi-.07,qi,C))-.35*Math.sin(Math.PI*Bi((C-qi)/.22));for(let be=0;be<5;be++)p["turn"+be].visible=be===ne;p.desk.visible=!0,me(C),p.desk.material.uniforms.pen.value.set(.035,.835,.004*Math.sin(C*9)*fm(C),.004-.013*Lt(C)+.016*Me),p["turn"+ne].material.uniforms.pose.value.set(.01*ft,ne?-Ue-.02*o(pe,3.1):-.035*o(C,2.9)+.05*St(qi,qi+.12,C)-.09*St(Di+.02,Di+.3,C),.55,0);let kt=St(qi+.02,qi+.1,C)*(1-St(Di+.02,Di+.3,C)),ct=St(4.2,4.6,C)*(1-St(5.3,5.5,C)),et=St(Di+.05,Di+.35,C),xt=St(Di+.1,Di+1.5,C),Ut=et*Math.exp(-Math.max(0,C-Di-.35)/.8),qt=cn(.47+.08*kt,.08,xt),Dt=T[2];Nt(2,0,-9,qt,im,.62,.15+.21*xt),d.pool.value.set(-.25,1.24,.35+2.4*xt,xt),st.value=.22+.13*xt,d.gloss.value.set(-1.4,.1+.35*xt),nt.value.set(1.6,3.5,.55,.6),H.value.set(-1.7,3.3,-.9,.5),Ct.value.set(-.25,1.24,.25*Ut),Dt.lampc.value.setRGB(cn(cn(.62,.55,ct),1,et),cn(cn(.64,.74,ct),.5,et),cn(cn(1.02,.9,ct),.26,et)),R.value.setRGB(cn(cn(.6,.1,ct),1,et),cn(cn(.62,1.25,ct),.5,et),cn(cn(1.05,.45,ct),.26,et));let z=(.72+.05*Lt(C))*(1-.92*kt)*(1-.5*xt)+1*Ut;Dt.lamp.value.set(-.25,1.24,z*.9,1.1*z);let[fe,Ae,Y]=M.value;return ne?(fe.set(146,100,5.5,6),Ae.set(184,97,7,5.5)):(fe.set(146,100,3.6,8),Ae.set(-99,0,1,1)),Y.set(Math.floor(um*Kc(C))*2.6,et,(.9+.8*Ut)*(1-.45*xt)*(1-kt),0),Pe.material.uniforms.k.value=Math.min(.8,.16*z+.75*et*z),[0,0,.03*St(0,5,C)+.03*St(Di,Di+.5,C)]}return le.lite=C=>{$e[1].visible=!C},le.tick=(C,pe,ne)=>{pt=St(0,.7,ne),Fe&&(F===null||ne<ye-.5)&&(F=Math.max(D_,ne)),ye=ne;let Ue=Fe?Math.max(0,ne-F)%R_:0,ft=Ue<$s?0:Ue<$s+Ta?1:2,Me=Ue-[0,$s,$s+Ta][ft],kt=[$s,Ta,pm][ft],ct=l[ft];A.forEach((Ae,Y)=>Ae.visible=Y===ft),W[ft].value=Fe?Me:-1,Re.value=C-(ft?0:Bi(Me-Jc,0,Pr-Jc));let[et,xt,Ut]=[Te,rt,He][ft](Me),qt=1-.03*Me/kt-Ut,Dt=Math.min(Me,kt-Me),z=Me<kt/2?.5+Me/ju/2:.5-(kt-Me)/ju/2,fe=ne-F<kt/2;ue.visible=Fe&&Dt<ju&&!fe,ue.material.uniforms.span.value=le.span||1,ue.material.uniforms.k.value=Bi(z),h.uniforms.flip.value=ct.flip,h.uniforms.off.value=ct.off,le.fit=ct.fit*qt;for(let[Ae,Y]of[[le.cam,ct.z],[le.phone,ct.pz]])Ae[0][0]=ct.x[0]+et,Ae[0][1]=ct.y[0]+xt,Ae[0][2]=Y*qt,Ae[1][0]=ct.x[1]+et,Ae[1][1]=ct.y[1]+xt},le.later=P_,le.arrived=C=>{Object.assign(i,C);for(let ne in Js)!p[ne]&&!/^sumo\d/.test(ne)&&(ne==="sbar"?S:J)(ne,i["gym-"+ne]);let pe=Object.keys(Js).filter(ne=>/^sumo\d/.test(ne));p.pull=cm(ba.sumo,pe.map(ne=>i["gym-"+ne]),pe.map(ne=>Js[ne]),(ne,Ue)=>V(1)(ne+_,Ue),s,{glsl:tf,uniforms:T[1]});for(let ne of[1,2,3,4])p.pull.other[ne]=i["gym-down"+ne];j.add(p.pull),["sarm","sbar","sl","sr"].forEach((ne,Ue)=>{j.add(p[ne]),p[ne].visible=!0,p[ne].renderOrder=2.11+Ue*.01}),me(0),Fe=!0},le}var Dr={cyan:3057382,pink:15742335,navy:1319739,paper:16774118,card:16776440,brass:13013036,iron:1380877,ink:1775378},Mm=(()=>{let i=11;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),Dn=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),th="uniform vec4 body;uniform vec4 pose;vec3 live(vec3 p){ float a=pose.y*smoothstep(body.z,body.w,p.y); vec2 o=vec2(pose.z,body.z), q=p.xy-o; p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); p.y+=pose.x*smoothstep(body.x,body.y,p.y); float h=clamp(p.y/body.z,0.,1.2); p.x+=pose.w*h*h; return p; }",eh=(i,e)=>.5-.5*Math.cos(2*Math.PI*i/e);function W_(i,{src:e,f:t,hy:n,far:s,back:r,rim:a=0}){return i.wrapS=i.wrapT=ar,new Et({side:fn,uniforms:{map:{value:i},src:{value:new L(...e)},f:{value:t},hy:{value:n},asp:{value:i.image.width/i.image.height},far:{value:new Tt(s)},gain:{value:1},flip:{value:1},off:{value:0},back:{value:r},rim:{value:a}},vertexShader:"attribute float along;varying vec3 w;varying float al;void main(){al=along;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Dn(`varying vec3 w;varying float al;uniform sampler2D map;uniform vec3 src,far;uniform float f,hy,asp,gain,flip,off,back,rim;
    void main(){ vec3 d=w-src; d.x=(d.x+off)*flip; // the same picture, mirrored or from a step aside: another corner of the room
      float z=-d.z;
      // closer than the picture reaches: mirror in world space, so floor boards and racks run on straight
      if(al>.5){ float e=f*max(abs(d.y)/(d.y<0.?hy:1.-hy),abs(d.x)/(.5*asp)); if(z<e) z=2.*e-z; }
      z=max(.35,z); vec2 uv=vec2(.5+d.x/z*f/asp,hy+d.y/z*f); vec3 c=texture2D(map,uv).rgb;
      vec2 o=max(vec2(0.),abs(uv-.5)-.5); if(al>.5) o.x=max(0.,abs(d.x/(src.z-back)*f/asp)-.5)*(1.-smoothstep(0.,4.,w.z-back)); // the haze of the wall runs out over the floor
      c=mix(c,far,.7*smoothstep(0.,.42,max(o.x,o.y)));
      // rim: evening light floods in where the picture ends and deepens outwards, so its mirrored copies never show
      float m=al>.5?(abs(d.x)-1.1-.345*max(0.,-d.z))*.14:max(abs(uv.x-.5)-.5,(uv.y-1.)*2.); c=mix(c,mix(vec3(1.,.84,.70),vec3(.80,.43,.40),smoothstep(.05,.75,m))/gain,rim*smoothstep(-.12,.20,m)); vec2 g=floor(gl_FragCoord.xy*.75); c*=1.+(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5)-.5)*.10; gl_FragColor=vec4(c*gain,1.); }`)})}function X_(i,e,{height:t=1.85,y:n=0,turn:s=0,fade:r=0,deep:a=.16,neck:o=0}){let l=i.image.width/i.image.height,c=new Jt(t*l,t,Math.round(90*Math.max(1,l)),130);c.translate(0,t/2,0);let h=new Et({transparent:!0,side:fn,uniforms:{map:{value:i},zm:{value:e},deep:{value:a},gain:{value:1},fade:{value:r},body:{value:new Rt(.5,.74,.815,.85).multiplyScalar(t)},pose:{value:new Rt(0,0,o,0)}},vertexShader:th+"varying vec2 u;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Dn("varying vec2 u;uniform sampler2D map;uniform float gain,fade;void main(){vec4 c=texture2D(map,u);c.a*=fade>0.?smoothstep(.01,fade,u.y):1.;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*gain,c.a);}")}),f=new zt(c,h);return f.position.y=n,f.rotation.y=s,f.renderOrder=2,f.frustumCulled=!1,f}var cs=(i,e,t,n=0,s=0,r=.004)=>{let a=new zt(new Jt(i,e),new Et({transparent:!0,depthWrite:!1,uniforms:{a:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn("varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(.005,.0035,.0023,a*pow(max(0.,1.-length(u)),1.5));}")}));return a.rotation.x=-Math.PI/2,a.position.set(n,r,s),a.renderOrder=1,a},Q_=(i,e,t,n,s,r=24)=>{let a=new Jt(1,1,r,r),o=a.attributes.position,l=new L(...i),c=new L(...e),h=new L(...t),f=new L(...n),u=new L,d=new L;for(let A=0;A<o.count;A++){let p=o.getX(A)+.5,m=o.getY(A)+.5;u.lerpVectors(l,c,p),d.lerpVectors(f,h,p),u.lerp(d,m),o.setXYZ(A,u.x,u.y,u.z)}a.setAttribute("along",new Bt(new Float32Array(o.count).fill(Math.abs(i[2]-t[2])>.1?1:0),1));let g=new zt(a,s);return g.frustumCulled=!1,g};function q_(i){let{g:e,tick:t,hail:n,lite:s}=em(cs),r=.83,a=1.38,o=new zt(new gi(20,-Es,6.2),new Et({vertexShader:"varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Dn(`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float e=w.z+.85; vec3 c=mix(vec3(.055,.018,.07),vec3(.12,.042,.095),smoothstep(-2.5,3.,w.x)); c*=1.+(h(floor(w.xz*70.))-.5)*.20+(ns(w.xz*5.)-.5)*.16;
      c+=vec3(1.,.42,.20)*(.085*exp(-max(e,0.)*2.2)+.018)*(.75+.5*ns(vec2(w.x*2.,w.z*24.))); // the low sun runs over the moulded top
      vec2 q=w.xz*70.,i=floor(q); c+=vec3(1.,.70,.42)*step(.997,h(i))*(1.-smoothstep(.1,.45,length(fract(q)-.5)))*.5*h(i+4.);
      c=mix(c,vec3(1.,.60,.28),(1.-smoothstep(.0,.035,e))*.95); c=mix(c,vec3(.95,.84,.72),(1.-smoothstep(.012,.022,abs(e-.22)))*.70);
      float d=length(w.xz-vec2(-.42,-.10)); c*=1.-.45*(1.-smoothstep(.0,.13,d)); c=mix(c,vec3(1.,.86,.70),(1.-smoothstep(.010,.022,abs(d-.13)))*.85); if(n.y<.5) c*=.6; gl_FragColor=vec4(c,1.); }`)}));o.position.set(0,Es/2,2.25),o.renderOrder=-1,o.frustumCulled=!1,e.add(o);let l=tm(i["me-engineer"],i["me-engineer-arm"],i["me-engineer-z"],n);l.g.position.set(a,0,0),e.add(cs(1.1,.34,.55,a,-.05),cs(.4,.13,1.5,a-.13,-.07),cs(.28,.12,1.5,a+.27,-.01),cs(.26,.1,1.4,a-.38,-.08),l.g);let c=[[r,2.7,4.55],[r,1.72,0],42],h=[[r,2.7,4.5],[r,1.82,0],62];return{g:e,tick:(u,d,g)=>{let A=g===Xu&&d===9,p=Math.max(0,g)%kn;t(g,A),l.tick(A?0:Math.max(0,g),p);let m=A?0:.11*Math.sin(2*Math.PI*p/kn);for(let x of[c,h])x[0][0]=r+m,x[1][0]=r+m*.1},lite:s,smooth:!0,pose:Xu,fit:.75,bg:Hp,cam:c,phone:h,pre:[[r+.1,2.5,4.2],[r+.2,1.6,0],44]}}var wn=19.6,ls=5.4,cf=1.9,Ti=19.15,Ca=wn+ls+cf,xm=.84,on=60,lf=9.8,os=[16761370,2002918,9059824,16738835,1027735,13111342],_m=[{turn:7.4,wide:.95,low:.62,open:.15,hop:.4,look:{long:.82,belly:1.06,lens:3065318}},{turn:9.5,wide:1.05,low:.42,open:.55,hop:.62,spin:1,look:{left:!0,braid:!0}},{turn:10.5,wide:1.25,low:.5,open:.1,hop:0,drag:1,look:{long:1.32,belly:.9,beard:1.25,lens:15742335}},{turn:9,wide:1.15,low:.55,open:.75,hop:.56,look:{left:!0,belly:1.12,lens:9236680}},{turn:8,wide:.7,low:.2,open:1.05,hop:0,shy:1,look:{eyes:!0,mitt:1.32,long:.95,beard:.75}},{turn:12,wide:1.15,low:.28,open:-.25,hop:0,look:{left:!0,pack:!0,beard:1.7,long:1.1}}],hf=-2,Y_=Bu(0,hf),ri=(i,e)=>{let t=e-hf,n=hf+.5*(t-Math.sqrt(t*t+1.2)),s=Bn.smoothstep(-e,100,122),r=Bn.smoothstep(Math.abs(i),18,60);return Bu(i,n)-Y_+s*(4.4*Math.abs(Math.sin(i*.05+.9+e*.03))+2.2*Math.abs(Math.sin(i*.105+e*.17))+1*Math.abs(Math.sin(i*.27-e*.25))-3.2)+r*(1.8*Math.sin(i*.13+e*.09)+1.1*Math.sin(e*.21-i*.07))},Pa=(i,e,t,n)=>n.set(ri(i-t,e)-ri(i+t,e),2*t,ri(i,e-t)-ri(i,e+t)).normalize();function Z_(){let n=new Uint8Array(262144),s=c=>Float32Array.from({length:4096},(h,f)=>{let u=Math.sin(f*127.1+c*311.7+(f>>6)*74.7)*43758.5453;return u-Math.floor(u)}),r=s(1),a=s(2),o=(c,h,f)=>{let u=Math.floor(h),d=Math.floor(f),g=h-u,A=f-d,p=g*g*(3-2*g),m=A*A*(3-2*A),x=(O,R)=>c[(R&63)*64+(O&63)],b=x(u,d),_=x(u+1,d),E=x(u,d+1),T=x(u+1,d+1),v=b+(_-b)*p,M=E+(T-E)*p;return[v+(M-v)*m,((_-b)*(1-m)+(T-E)*m)*6*g*(1-g),(M-v)*6*A*(1-A)]};for(let c=0;c<256;c++)for(let h=0;h<256;h++){let[f,u,d]=o(r,(h+.5)/4,(c+.5)/4),g=(c*256+h)*4;n[g]=f*255,n[g+1]=(u/3+.5)*255,n[g+2]=(d/3+.5)*255,n[g+3]=o(a,(h+.5)/4,(c+.5)/4)[0]*255}let l=new ji(n,256,256);return l.wrapS=l.wrapT=Os,l.magFilter=Cn,l.minFilter=ei,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var J_=i=>Math.min(1,Math.max(0,i)),si=`const vec3 SUN=vec3(.8457,.4440,.2960);uniform sampler2D nz;uniform float T,eve;
  vec4 tn(vec2 p){return texture2D(nz,p/64.);}
  float dusk(vec2 q){float r=4.6*abs(sin(q.x*.13+1.1))+2.4*abs(sin(q.x*.31+.5))+.9*abs(sin(q.x*.83));return smoothstep(-2.2,2.2,q.y+9.+58.*eve+r);}
  float cloud(vec2 q){return smoothstep(.46,.76,tn(q*vec2(.045,.060)-vec2(T*.115,T*.012)).r*.72+tn(q*.13-vec2(T*.33,0.)).a*.28);}
  float sunlit(vec2 q){return (1.-.62*cloud(q))*(1.-.88*dusk(q));}
  vec3 haze(float a){return mix(vec3(.86,.36,.56),vec3(1.,.56,.32),smoothstep(-.45,.45,a));}
  vec3 far_(vec3 c,vec3 w){return mix(c,haze(w.x/max(12.,-w.z)),smoothstep(45.,190.,length(w-cameraPosition))*.62);}
  vec3 dark(vec3 w){return far_(mix(vec3(.60,.32,.58),vec3(.50,.29,.60),dusk(w.xz))*(.94+.12*tn(w.xz*2.1).r),w);}
`,ym=`uniform float gust,plain,few,rep[6],bri[6];uniform vec4 pt,seg[6];uniform vec3 col[6];
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float wisps(vec2 q){ float g=smoothstep(.40,.75,tn(q*vec2(.035,.05)-vec2(T*.21,0.)).a+.35*(gust-1.)); return smoothstep(.50,.92,tn(vec2(q.x*.42-T*2.9,q.y*1.9+sin(q.x*.5-T*1.3)*.35)).r*.62+tn(vec2(q.x*.95-T*7.,q.y*4.3)).a*.38)*g; }
  vec3 snow(vec3 w,vec3 n,float open,float lines){ vec2 q=w.xz; float d=length(w-cameraPosition);
    vec4 A=tn(q*vec2(.16,.10)), B=tn(q*vec2(.9,.6)+7.), C=tn(q*4.1+3.); vec2 s=(A.gb-.5)*vec2(.72,.45)+(B.gb-.5)*vec2(.54,.36)+(C.gb-.5)*.62; if(plain<.5) s+=(tn(q*13.).gb-.5)*.47;
    s+=(tn(vec2(q.x*.55+q.y*.2,q.y*2.6-q.x*.3)+B.a*1.3).gb-.5)*vec2(.22,.95)*smoothstep(.35,.7,A.a); // ridges left by the wind
    vec3 N=normalize(n-vec3(s.x,0.,s.y)*.40); float day=sunlit(q)*open, dk=dusk(q), sun=clamp(dot(N,SUN),0.,1.), lit=smoothstep(.16,.80,sun);
    vec3 c=mix(mix(vec3(.62,.33,.57),vec3(.52,.31,.63),dk)*(.90+.20*lit),mix(vec3(.66,.36,.57),${Qc},lit),day); c+=vec3(.17,.12,.07)*smoothstep(.72,.98,sun)*day;
    float l=w.y/(few>.5?3.:1.5), g=fwidth(l), wi=wisps(q)*(1.-smoothstep(60.,110.,d)); c=mix(c,vec3(.62,.07,.26),(1.-smoothstep(g*.6,g*1.5,abs(fract(l+.5)-.5)))*.42*lines*(1.-.8*wi)*smoothstep(-2.5,-7.,w.z)*smoothstep(-112.,-88.,w.z)*(1.-smoothstep(.25,.6,g)));
    // under the snow: the shared point, the ring that leaves it with every report, and the reports themselves
    float grain=.72+.56*C.r, a=length(q-pt.xz), k=pt.w*(.60*exp(-a*a*.10)+.75*exp(-a*1.5));
    vec3 add=vec3(0.);
    for(int i=0;i<6;i++){ float t=rep[i]; if(t>1.2) continue; float back=t-.20, end=1.-smoothstep(.9,1.2,t); vec2 o=seg[i].xy, ab=seg[i].zw-o; float L=length(ab)+.001, u=clamp(dot(q-o,ab)/(L*L),0.,1.), e=length(q-o-ab*u), wd=.11+.0042*d;
      float out_=t/.20, go=smoothstep(u-.02,u+.10,out_)*exp(-max(0.,out_-u)*2.6)*bri[i], ho=smoothstep(-.02,.12,back/.20-(1.-u))*exp(-max(0.,back/.20-(1.-u))*2.2)*bri[i];
      float line=exp(-e*e/(wd*wd))+.22*exp(-e*e/(wd*wd*9.)); add+=col[i]*line*go*.95+vec3(1.,.09,.34)*line*ho*.45*end;
      if(back>0.){ float R=.6+back*6.5, z=(a-R)/(.30+back*.5); k+=exp(-z*z)*exp(-back*2.6)*.24*pt.w*end*bri[i]; } }
    k=min(1.,k*grain); c=mix(c,vec3(1.,.13,.40)*(.80+.35*lit),k*.86); c+=vec3(1.,.55,.52)*k*k*.35; float m=min(1.,max(add.r,max(add.g,add.b))); c=mix(c,add*grain,m*.85)+add*.12;
    // powder: every grain is a small mirror, and it answers one angle only
    float px=exp2(ceil(log2(max(d*.0030,.008)))); vec3 V=normalize(cameraPosition-w); if(d<80.&&plain<.5) for(int i=0;i<2;i++){ vec2 id=floor(q/px)+float(i)*37., f=fract(q/px)-.5; float r=hs(id), r2=hs(id+19.7); float on=smoothstep(.970,1.,sin(r*6.283+dot(V.xz,vec2(31.,17.))*(1.+r2)+T*(.35+.5*r2))); c+=vec3(1.,.90,.78)*on*(1.-smoothstep(.10,.34,length(f-.3*(vec2(r2,r)-.5))))*(.07+.85*day*lit)*(1.-smoothstep(26.,80.,d))*.8; px*=2.; }
    c=mix(c,mix(vec3(.80,.60,.80),vec3(1.,.93,.86),day),wi*.55);
    return far_(c,w); }
`;function $_(i){let e=new In,t=new L,n=new Tt(Dr.pink),s=z=>{let fe=new Tt(z);return new L(fe.r,fe.g,fe.b)},r=(()=>{let z=7;return(fe=0,Ae=1)=>(z=z*16807%2147483647,fe+(Ae-fe)*(z/2147483647))})();for(let z=0;z<288;z++)Mm();let a=(...z)=>({value:z.length?z[0]:0}),o=a(),l=a(-99),c={plain:a(0),nz:a(Z_()),T:a(),eve:a(),gust:a(1),pt:a(new Rt),seg:a(os.map(()=>new Rt)),col:a(os.map(s)),rep:a(os.map(()=>9)),bri:a(os.map(()=>0)),few:a(0),met:a(-1),now:o,wipe:l},h="uniform float wipe;float kept(vec2 q){return smoothstep(-1.6,1.6,q.x-wipe+(tn(q*.5).r-.5)*7.);}",f=new Jt(1,1,170,230),u=f.attributes.position,d=[];for(let z=0;z<u.count;z++){let fe=u.getX(z)*2,Ae=u.getY(z)+.5,Y=Math.sign(fe)*Math.pow(Math.abs(fe),1.5)*95-2,be=7-Math.pow(Ae,1.35)*133;u.setXYZ(z,Y,ri(Y,be),be),Pa(Y,be,.15,t),d.push(t.x,t.y,t.z)}f.setAttribute("normal",new Bt(d,3));let g=new zt(f,new Et({side:fn,uniforms:c,vertexShader:"varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`${si}${ym}varying vec3 w,n;void main(){gl_FragColor=vec4(snow(w,normalize(n),1.,1.),1.);}`)}));g.frustumCulled=!1,e.add(g),i.peaks.wrapS=i.peaks.wrapT=ar;let A=new zt(new Jt(1200,420),new Et({depthWrite:!1,uniforms:{...c,map:{value:i.peaks}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x/204.+.42,position.y/115.+.16);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`${si}varying vec2 u;uniform sampler2D map;uniform float gust;
    float plume(vec2 p,vec2 o,float s){ vec2 d=(p-o)/s; if(d.x<0.||d.x>1.) return 0.; float y=d.y-.10*sqrt(d.x)-.05*(tn(vec2(d.x*4.-T*.7,o.x*50.)).r-.5), h=.02+.20*d.x; return exp(-y*y/(h*h))*(1.-d.x)*smoothstep(0.,.05,d.x)*smoothstep(.25,.75,tn(vec2(d.x*7.-T*1.1,d.y*16.+o.x*90.)).r*.7+tn(vec2(d.x*19.-T*2.3,d.y*30.)).a*.4); }
    void main(){ vec3 c=texture2D(map,vec2(u.x,min(u.y,.97))).rgb*1.12; float rock=1.-smoothstep(.50,.575,u.y), low=smoothstep(.06,-.06,u.y-.34-.16*eve-.03*sin(u.x*23.)-.02*sin(u.x*61.)); c=mix(c,c*vec3(.72,.62,.92)+vec3(.02,.0,.05),rock*low*.8);
      c+=vec3(1.,.72,.60)*.42*min(1.,plume(u,vec2(.237,.574),.13)+plume(u,vec2(.655,.545),.12)+plume(u,vec2(.832,.578),.14)+plume(u,vec2(.555,.562),.09))*(.6+.4*gust);
      float ci=smoothstep(.45,.85,tn(vec2(u.x*7.-T*.020,u.y*26.+u.x*5.)).r*.6+tn(vec2(u.x*19.-T*.05,u.y*60.+u.x*16.)).a*.4)*smoothstep(.56,.72,u.y); c=mix(c,vec3(1.,.70,.62),ci*.30); gl_FragColor=vec4(c,1.); }`)}));A.position.set(0,42,-300),A.renderOrder=-1,e.add(A);let{rides:p,shared:m,link:x}=Ep(wn),b=wn*on+1,_=(z,fe)=>{let Ae=Math.ceil(fe*on*3),Y=Array.from({length:2*Ae+1},(Oe,lt)=>Math.exp(-.5*((lt-Ae)/(fe*on))**2)),be=Y.reduce((Oe,lt)=>Oe+lt),We=Array.from({length:b},(Oe,lt)=>z(lt/on));return We.map((Oe,lt)=>[0,1].map(Mt=>Y.reduce((wt,w,B)=>wt+w*We[Math.min(b-1,Math.max(0,lt+B-Ae))][Mt],0)/be))},E=new L(0,2.35,4.4),T=z=>Math.max(1,Math.hypot(z.x-E.x,z.z-E.z)/42),v=z=>2.35*Math.pow(T(z),.75),M=Bn.smoothstep,O=[15.1,17.15,3],R=p.map((z,fe)=>{let Ae=_m[fe],Y=_(oe=>{let de=z.findLast(Se=>Se.t0<=oe)||z[0],ce=Bn.clamp((oe-de.t0)/(de.t1-de.t0),0,1);return[de.a[0]+(de.b[0]-de.a[0])*ce,de.a[1]+(de.b[1]-de.a[1])*ce]},.5),be=[],We=fe*.37,Oe=0,lt=1,[Mt,wt,w]=O,B=oe=>fe===1&&oe>Mt*on&&oe<wt*on?(oe/on-Mt)/(wt-Mt)*w:-1;if(fe===1){let oe=Y.slice();for(let de=Math.ceil(Mt*on);de<wt*on;de++){let ce=B(de),Se=Math.floor(ce),Ye=M(ce-Se,.34,.86),I=(Se+Ye)/w*(wt-Mt)*on+Mt*on,$=Math.min(b-2,Math.floor(I)),k=I-$;Y[de]=[0,1].map(re=>oe[$][re]+(oe[$+1][re]-oe[$][re])*k)}}Y.forEach((oe,de)=>{let ce=Y[Math.max(0,de-1)],Se=Y[Math.min(b-1,de+1)],Ye=(Se[0]-ce[0])*on/2,I=(Se[1]-ce[1])*on/2,$=Math.hypot(Ye,I);We+=$/on/Ae.turn;let k=B(de)>=0?0:Math.min(1.35,$*.26)*Ae.wide*(fe===1?1-M(de/on,Mt-.5,Mt)+M(de/on,wt,wt+.5):1)*Math.sin(2*Math.PI*We),re=$>.05?1/$:0;be.push({x:oe[0]-I*re*k,z:oe[1]+Ye*re*k,t:de/on})});let q=oe=>be[Math.min(b-1,Math.max(0,oe))],Z=6,Q=be.map((oe,de)=>[0,1].map(ce=>{let Se=ce?"z":"x";return(q(de+Z)[Se]-2*oe[Se]+q(de-Z)[Se])*(on/Z)**2}));if(be.forEach((oe,de)=>{let ce=q(de-1),Se=q(de+1),Ye=Se.x-ce.x,I=Se.z-ce.z,$=Math.hypot(Ye,I)*on/2,k=Math.min(1,$/1.2)*.2;if($>.05){Oe+=(Ye/($/on*2)-Oe)*k,lt+=(I/($/on*2)-lt)*k;let D=Math.hypot(Oe,lt)||1;Oe/=D,lt/=D}let re=0,we=0;for(let D=-4;D<=4;D++){let te=Q[Math.min(b-1,Math.max(0,de+D))];re+=te[0]/9,we+=te[1]/9}let ke=Math.min(1,(Ae.shy?6:4+5.2*M(de/on,.3,2.4))/(Math.hypot(re,we)||1));Object.assign(oe,{v:$,hx:Oe,hz:lt,ax:re*ke,az:we*ke,y:ri(oe.x,oe.z),air:0,low:0,spin:0}),oe.lean=Math.atan2(oe.az*oe.hx-oe.ax*oe.hz,lf)}),Ae.hop)for(let oe=Math.round((2.2+fe*.6)*on),de=Ae.spin?1:3;oe<b-3*on&&de;oe++){let ce=be[oe],Se=Math.round(Ae.hop*on);if(Math.abs(ce.lean)>.12||ce.v<2.6||be[oe+Se].v<2)continue;let Ye=(Ae.spin?1.15:.95)*lf*Ae.hop**2/8*1.6;for(let I=-22;I<Se+34;I++){let $=q(oe+I),k=I/Se;if(I>=0&&I<=Se)$.air=4*Ye*k*(1-k),$.low=Math.max($.low,.85*Math.sin(Math.PI*k)),Ae.spin&&($.spin=2*Math.PI*k*k*(3-2*k));else if(I<0)$.low=Math.max($.low,1.05*M(I,-22,-7)*(1-M(I,-6,1)));else{let re=(I-Se)/34;$.low=Math.max($.low,1.25*Math.min(1,re*9)*(1-M(re,.12,1)))}}be[oe+Se].land=1,de--,oe+=Math.round(on*(3.4+fe*.5))}if(fe===1)for(let oe=Math.ceil(Mt*on);oe<wt*on;oe++){let de=B(oe),ce=Math.floor(de),Se=de-ce,Ye=be[oe],I=J_((Se-.34)/.5);Ye.air=Se>.34&&Se<.84?4*.62*I*(1-I):0,Ye.low=Math.max(Ye.low,Se<.34?1.15*M(Se,0,.26)*(1-M(Se,.27,.36)):Se<.84?.35:1.1*(1-M(Se,.86,1))),Ye.lean*=.3,ce>0&&Se<.34&&(Ye.low=Math.max(Ye.low,1.1*(1-M(Se,0,.1)))),Math.floor(B(oe+1))===ce&&Se<.84&&B(oe+1)-ce>=.84&&(Ye.land=1)}return be}),N=["x","z","t","v","hx","hz","ax","az","y","air","low","spin","lean"],V=(z,fe,Ae,Y=N)=>{let be=Bn.clamp(fe*on,0,b-1),We=Math.min(b-2,Math.floor(be)),Oe=be-We,lt=z[We],Mt=z[We+1];for(let wt of Y)Ae[wt]=lt[wt]+(Mt[wt]-lt[wt])*Oe;return Ae},J=(z,fe,Ae)=>{let Y=new zt(z,fe);return Y.frustumCulled=!1,Y.renderOrder=Ae,e.add(Y),Y};function S(z,fe,Ae,Y,be){let We=[],Oe=[],lt=[],Mt=[],wt=[],w=z.filter((de,ce,Se)=>ce%2===0),B=null,q=0,Z=w.filter(de=>B&&Math.hypot(de.x-B.x,de.z-B.z)<.1?!1:(B=de,!0));Z.forEach((de,ce)=>{let Se=Z[Math.max(0,ce-1)],Ye=Z[Math.min(Z.length-1,ce+1)],I=Ye.x-Se.x,$=Ye.z-Se.z,k=Math.hypot(I,$)||1,re=fe*(be?T(de):v(de));q+=Math.hypot(de.x-Se.x,de.z-Se.z),Pa(de.x,de.z,.2,t);for(let we of[-1,1]){let ke=de.x-$/k*we*re,D=de.z+I/k*we*re;We.push(ke,ri(ke,D)+.1,D),Oe.push(de.t,we,de.lean||0,Math.min(1,(de.air||0)*7)),lt.push(-$/k,I/k,q),Mt.push(t.x,t.y,t.z)}ce&&wt.push(2*ce-2,2*ce-1,2*ce,2*ce,2*ce-1,2*ce+1)});let Q=(de,ce)=>new Bt(de,ce),oe=new nn().setAttribute("position",Q(We,3)).setAttribute("normal",Q(Mt,3)).setAttribute("a",Q(Oe,4)).setAttribute("b",Q(lt,3));oe.setIndex(wt),J(oe,new Et({transparent:!0,depthWrite:!1,side:fn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{...c,c:{value:new Tt(Ae)},len:{value:q}},vertexShader:"attribute vec4 a;attribute vec3 b;varying vec4 u;varying vec3 w,n,r;void main(){u=a;r=b;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`${si}${ym}${h}varying vec4 u;varying vec3 w,n,r;uniform float now,met,len;uniform vec3 c;
      const float GW=${be?".46":".36"};
      float cut(float s,float l,float k){ float x=abs(s-l*.10), g=GW*(1.-.22*abs(l)), side=s>l*.10?1.:-1., e=(x-g*1.62)/.17; return ${be?"-pow(max(0.,1.-x*x/(g*g*1.5)),.8)":"-(1.-smoothstep(g*.62,g*1.18,x))"}+exp(-e*e)*(.10+.80*max(0.,-side*l))*k; }
      void main(){ float age=now-u.x; if(age<0.) discard; float s=u.y, l=clamp(u.z*1.4,-1.,1.), fine=1.-smoothstep(.16,.62,fwidth(s)), x=abs(s-l*.10), g=GW*(1.-.22*abs(l));
        float k=.25+1.5*tn(vec2(r.z*3.4,s*5.+9.)).r, dh=(cut(s+.07,l,k)-cut(s-.07,l,k))/.14, fl=1.-smoothstep(g*.70,g*1.20,x), e=(x-g*1.62)/.26, body=max(fl,exp(-e*e)*(.10+.85*max(0.,-sign(s-l*.10)*l))*k*(1.-smoothstep(.78,1.,abs(s))));
        vec3 N=normalize(n-vec3(r.x,0.,r.y)*dh*.62*fine), S=snow(w,N,1.-.35*fl*fine,0.); float day=sunlit(w.xz), old=smoothstep(0.,9.,age);
        float side=dot(vec2(r.x,r.y),SUN.xz)>0.?1.:-1., wall=smoothstep(.02,.22,side*(s-l*.10)/g), lee=smoothstep(.45,.95,-side*(s-l*.10)/g); // the wall next to the sun throws its shadow on the floor
        vec3 T_=c*mix(vec3(.50,.36,.66),vec3(1.16,1.05,.96),day*(1.-wall*fine))*(.80+.42*tn(vec2(r.z*7.,s*9.)).r); T_=mix(T_,vec3(1.,.86,.76),lee*fine*(.20+.45*day)); S=mix(S,far_(T_,w),mix(1.-smoothstep(.40,.95,abs(s)),fl,fine)*mix(${Y[0].toFixed(2)},${Y[1].toFixed(2)},old));
        ${be?"S+=vec3(1.,.20,.42)*fl*(.10+.6*exp(-age*1.6)*pt.w);":""}
        if(met>0.){ float z=(1.-r.z/len)-met, up=exp(-pow(z/.036,2.)), tail=step(z,0.)*exp(z*7.); S+=(mix(c,vec3(1.,.90,.74),up*.8)*1.5*up+(c*.9+vec3(.12,.06,.05))*.55*tail*(1.-met*.5))*(fl*.85+.15)*(1.-smoothstep(1.,1.25,met)); } // the ring of light on its way up
        gl_FragColor=vec4(S,body*(1.-smoothstep(.02,.6,u.w))*kept(w.xz)*(1.-.25*old)); }`)}),1)}R.forEach((z,fe)=>S(z,.31,os[fe],[.95,.8]));let G=_(z=>(m.findLast(fe=>fe.t<=z)||m[0]).p,.28).map((z,fe)=>({x:z[0],z:z[1],t:fe/on,y:ri(...z)}));S(G.filter((z,fe,Ae)=>!fe||Math.hypot(z.x-Ae[fe-1].x,z.z-Ae[fe-1].z)>.004),.86,Dr.pink,[.95,.88],!0);let j=[new yn];for(let z=1;z<b;z++){let fe=G[z-1],Ae=G[z],Y=Ae.x-fe.x,be=Ae.z-fe.z,We=Math.hypot(Y,be);j.push(We<1e-6?j[z-1]:new yn().setFromAxisAngle(t.set(be/We,0,-Y/We),We/(.7*T(Ae))).multiply(j[z-1]))}let K=z=>Math.min(1.25,m.reduce((fe,Ae)=>{let Y=z-Ae.t;return Ae.i>=0&&Y>0&&Y<2.5?fe+Math.min(1,Y/.07)*Math.exp(-Y*5.2):fe},0)),ge={...c,show:a(1),power:a(0)},ee=J(new es(1,40,28),new Et({transparent:!0,uniforms:ge,vertexShader:"varying vec3 o,w,n;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Dn(`${si}varying vec3 o,w,n;uniform vec3 col[6];uniform float show,power,rep[6];void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w); float f=max(0.,dot(N,V)), day=sunlit(w.xz);
      float a=(atan(o.z,o.x)/6.2832+.5)*6.+o.y*1.7+(tn(o.xy*3.+o.z*2.).r-.5)*1.3, id=mod(floor(a),6.), e=abs(fract(a)-.5), band=(1.-smoothstep(.07,.17,e))*(1.-smoothstep(.80,.98,abs(o.y))); vec3 q=vec3(0.); float hot=0.; for(int i=0;i<6;i++) if(abs(float(i)-id)<.5){ q=col[i]; hot=rep[i]<.2?0.:exp(-(rep[i]-.2)*2.6); }
      vec3 c=mix(vec3(.93,.05,.30),q*1.05+.03,band*(.55+.45*hot)); c*=.62+.55*(dot(N,SUN)*.5+.5)*(.5+.5*day); c+=q*hot*band*.7;
      c=mix(c,vec3(1.,.93,.84),min(1.,smoothstep(.80,1.,f)*(.34+.42*power)+.10*power*f)); c+=vec3(1.,.62,.70)*pow(1.-f,2.6)*.85; c+=vec3(1.)*pow(max(0.,dot(reflect(-SUN,N),V)),60.)*(.4+.6*day); float sheen=smoothstep(.90,.99,dot(N,normalize(V+vec3(-.75,.95,.1)))); c=mix(min(c,vec3(1.)),vec3(1.,.97,.95),sheen*.32); gl_FragColor=vec4(c,show); }`)}),2),he=new Jt(1,1,1,1);he.translate(0,.5,0);let ve=J(he,new Et({transparent:!0,depthWrite:!1,uniforms:{...c,c:{value:n},a:{value:1},ph:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`${si}varying vec2 u;uniform vec3 c;uniform float a,ph;void main(){float x=abs(u.x*2.-1.),e=(u.y-ph)/.16;gl_FragColor=vec4(mix(c,vec3(1.,.75,.78),.55*exp(-x*x*30.)),a*pow(1.-u.y,1.5)*(exp(-x*x*5.)*(1.-x))*(.62+.5*tn(vec2(u.x*3.,u.y*7.-T*.9)).r+.8*exp(-e*e)));}`)}),2),Be=os.map((z,fe)=>{let Ae=_m[fe],Y=!!Ae.look.left,be=Bp(Ae.look),We=Fp(z,Y,c,si,Dn),Oe=J(be,We.skin,3),lt=J(be,We.shade,1.5);return lt.matrixAutoUpdate=!1,lt.matrix=Oe.matrix,lt.matrixWorldAutoUpdate=!1,lt.matrixWorld=Oe.matrixWorld,{m:Oe,sh:lt,u:We.uniforms,who:Ae,side:Y?-1:1,X:new L(1,0,0),Y:new L(0,1,0),Z:new L,up:new L,neck:new L,tip:new L,tv:new L,q:{},L:[]}}),nt=10,H=new Float32Array(6*nt*2*3),Ie=new Float32Array(6*nt*2*3),Ge=[],st=[];os.forEach((z,fe)=>{let Ae=new Tt(z),Y=new Tt(16774114);for(let be=0;be<nt;be++){let We=be%4<2?Ae:Y;if(Ge.push(We.r,We.g,We.b,We.r,We.g,We.b),be){let Oe=(fe*nt+be)*2;st.push(Oe-2,Oe-1,Oe,Oe,Oe-1,Oe+1)}}});let Re=new nn().setAttribute("position",new ln(H,3)).setAttribute("normal",new ln(Ie,3)).setAttribute("color",new Bt(Ge,3));Re.setIndex(st);let $e=J(Re,Np(c,si,Dn),3),it=new L(0,1,0),Qe=new L,Ct=new Ht,xe=new L,W=new L,se=()=>(3.6+1.3*Math.sin(c.T.value*.9)*Math.sin(c.T.value*.37+1))*c.gust.value;function ae(z,fe,Ae){let Y=V(fe,Ae,z.q),be=z.H=v(Y);Pa(Y.x,Y.z,.3*be/2.35,z.Y);let We=Y.air>.01?Math.min(1,Y.air*2):0;z.Y.lerp(it,We*.55).normalize(),z.X.set(Y.hx,0,Y.hz),Y.spin&&z.X.applyAxisAngle(it,-Y.spin*z.side),z.X.addScaledVector(z.Y,-z.X.dot(z.Y)).normalize(),z.Z.crossVectors(z.X,z.Y),Qe.set(Y.ax*(1-We),lf,Y.az*(1-We)).normalize(),z.up.set(Qe.dot(z.X),Qe.dot(z.Y),Qe.dot(z.Z)),z.edge=Math.atan2(z.up.z,z.up.y)*1.12*(1-We);let Oe=Math.min(1,Math.abs(Y.lean)/.8),lt=1-M(Y.v,.3,1.6);z.low=Bn.clamp((z.who.low*(1-lt)+.12*lt)*(.55+.75*Oe)+Y.low,0,1.25),z.pos=z.m.position.set(Y.x,Y.y+.04+Y.air,Y.z);let Mt=.115*Bn.clamp(z.edge*8,-1,1),wt=.545+.07-.15*z.low,w=z.low*.4;return Qe.set(Math.sin(.5)*w*.28,wt-.02,Math.cos(.5)*z.side*(w*.28-z.low*.07)-Mt),xe.set(z.up.z,0,-z.up.x),W.crossVectors(xe,Qe),Qe.addScaledVector(W,1),W.cross(xe).multiplyScalar(-1/(1+z.up.y)),Qe.add(W),Qe.z+=Mt,z.neck.copy(z.pos).addScaledVector(z.X,Qe.x*be).addScaledVector(z.Y,Qe.y*be).addScaledVector(z.Z,Qe.z*be),z}let Ce=-99,Ee=new L;function dt(z){let fe=z-Ce;(fe<0||fe>.35)&&(Ce=z-1.1,fe=1.1,Be.forEach((We,Oe)=>{ae(We,R[Oe],Ce),We.L=Array.from({length:nt},(lt,Mt)=>({p:We.neck.clone().add(t.set(.03*Mt,-.05*Mt,0)),v:new L})),We.was=We.neck.clone(),We.tip.set(0,0,0),We.tv.set(0,0,0),We.vel=new L}));let Ae=Math.max(1,Math.ceil(fe*60-.2)),Y=fe/Ae;if(fe<=0)return;let be=se();for(let We=1;We<=Ae;We++)Be.forEach((Oe,lt)=>{let Mt=Ce+Y*We;ae(Oe,R[lt],Mt);let wt=Oe.H,w=.098*wt;Ee.subVectors(Oe.neck,Oe.was).divideScalar(Y),Ee.length()>25&&Ee.set(0,0,0),Oe.was.copy(Oe.neck),Qe.set(be,0,0).sub(Ee).multiplyScalar(.17),Qe.addScaledVector(t.subVectors(Ee,Oe.vel),-.35/Math.max(Y*60,.5)),Oe.vel.copy(Ee),Qe.y=Qe.y*.6,Qe.clampLength(0,1.7),Oe.tv.addScaledVector(t.subVectors(Qe,Oe.tip),110*Y).multiplyScalar(Math.exp(-7.5*Y)),Oe.tip.addScaledVector(Oe.tv,Y),Oe.L.forEach((B,q)=>{if(!q){B.p.copy(Oe.neck);return}let Z=Math.sin(Mt*13+q*1.15+lt*2)*(.8+.25*be);B.o??=new L,B.o.copy(B.p),B.v.y-=7.5*Y,t.set(be,0,0).sub(B.v),B.v.addScaledVector(t,Math.min(1,5.5*Y)),B.v.y+=Z*Y*9,B.v.z+=Math.cos(Mt*10.4+q*.9+lt)*Y*7*(.6+.1*be),B.p.addScaledVector(B.v,Y)});for(let B=0;B<4;B++)for(let q=1;q<nt;q++){let Z=Oe.L[q-1].p,Q=Oe.L[q].p;t.subVectors(Q,Z);let oe=t.length()||1;if(q===1)Q.copy(Z).addScaledVector(t,w/oe);else{let de=(oe-w)/oe*.5;q>1&&Z.addScaledVector(t,q===1?0:de),Q.addScaledVector(t,-de)}Oe.L[0].p.copy(Oe.neck)}for(let B=1;B<nt;B++){let q=Oe.L[B];q.p.y=Math.max(q.p.y,Oe.q.y-.5),q.v.subVectors(q.p,q.o).divideScalar(Y).clampLength(0,18)}});Ce=z}let je={o:[],v:[],b:[]},at=(z,fe,Ae,Y,be,We)=>{je.o.push(...z),je.v.push(...fe),je.b.push(Ae,Y,be,We)},Le=(z,fe,Ae,Y,be,We,Oe,lt)=>{let Mt=.06;for(;Mt<1.6&&!(fe+be*Mt-3.5*Mt*Mt<ri(z+Y*Mt,Ae+We*Mt)+.02);Mt+=.05);at([z,fe,Ae],[Y,be,We],Oe,Mt,lt,r(0,.45))};R.forEach((z,fe)=>{let Ae=0,Y=0;z.forEach((be,We)=>{let Oe=v(be)/2.35,lt=Math.abs(be.lean),Mt=Math.max(0,-(be.ax*be.hx+be.az*be.hz))*.05,wt=be.air>.02?0:(Math.min(1,lt*1.5)**1.4+Mt)*Math.min(1,be.v/3.2),w=Math.sign(be.lean)||1,B=-be.hz,q=be.hx,Z=(Q,oe)=>{let de=r(),ce=r(-.5,.5),Se=be.x+B*w*.2*Oe+be.hx*ce*Oe,Ye=be.z+q*w*.2*Oe+be.hz*ce*Oe,I=oe?r(-2.2,2.2):-w*(.7+2.6*de)*(.5+lt),$=be.v*(oe?.7:r(.25,.75)),k=B*I+be.hx*$+r(-.4,.4),re=q*I+be.hz*$+r(-.4,.4),we=(oe?r(1,2.6):r(.9,1.2+2.6*lt))*Math.sqrt(Oe),ke=ri(Se,Ye)+.06;Q?at([Se,ke+.1,Ye],[k*.9,we*.62,re*.9],be.t+r(0,.016),r(.7,1.5),r(.7,1.5)*Oe,1+r(0,.9)):Le(Se,ke,Ye,k,we,re,be.t+r(0,.016),r(.05,.16)*Oe)};for(Ae+=wt*2.6;Ae>1;Ae--)Z(!1);for(Y+=wt*.95;Y>1;Y--)Z(!0);if(be.land)for(let Q=0;Q<34;Q++)Z(Q%3===0,!0)})});let mt=z=>-46+92*Bn.clamp((z-wn-ls)/(cf-.5),0,1.2),U=z=>wn+ls+(z+46)/92*(cf-.5);for(let z=0;z<430;z++){let fe=-5-92*Math.pow(r(),1.25),Ae=r(-1,1)*(4.5+.42*-fe)-1,Y=(1.3+.05*-fe)*r(.7,1.5);at([Ae-5,ri(Ae,fe)+r(.1,.9)*Y,fe],[r(9,17),r(.2,1.4),r(-.5,1.4)],U(Ae)-r(.25,.6),r(1,1.7),Y,2+r(0,.9))}R.forEach((z,fe)=>{let Ae=z[b-1];for(let Y=0;Y<16;Y++)at([Ae.x-4.5+r(-1,1),Ae.y+r(.1,1.9),Ae.z+r(.2,1.6)],[r(9,14),r(0,1),r(-.4,.4)],U(Ae.x)-r(.3,.55),r(.9,1.4),r(2.2,3.6),2+r(0,.9));for(let Y=0;Y<22;Y++)at([Ae.x-3.4+r(-.7,.7),Ae.y+r(.2,2.2),Ae.z+r(.5,1.8)],[r(6,9),r(0,.7),r(-.3,.3)],U(Ae.x)-r(.34,.44),r(.75,1),r(3.2,4.4),2+r(.4,.9))});for(let z=0;z<70;z++){let fe=[3+r(-4.2,4.2),ri(3,-100)+r(.2,4.2),-100+r(-1,3.5)],Ae=[r(-2,4.5),r(.2,1.6),r(0,5)],Y=-r(.35,.85),be=r(1.5,2.3),We=r(4,7.5),Oe=2+r(.3,.9);at(fe,Ae,Y,be,We,Oe),at(fe,Ae,Y+Ca,be,We,Oe)}for(let z=0;z<60;z++){let fe=3+r(-1,1)*26,Ae=-100+r(-4,3),Y=[fe,ri(fe,Ae)+r(.1,1.6),Ae],be=[r(1,8),r(.1,.9),r(0,3)],We=-r(.1,1.1),Oe=r(1.2,2.4),lt=r(2.2,5.5),Mt=2+r(.2,.9);at(Y,be,We,Oe,lt,Mt),at(Y,be,We+Ca,Oe,lt,Mt)}{let z=G[Math.round(Ti*on)];for(let fe=0;fe<46;fe++){let Ae=r(0,6.283),Y=Math.cos(Ae),be=Math.sin(Ae),We=T(z);fe%2?at([z.x+Y*.5*We,z.y+.1,z.z+be*.5*We],[Y*r(1.2,3.4)*We,r(.5,1.6)*We,be*r(1.2,3.4)*We],Ti+r(0,.05),r(.5,1),r(.5,1.1)*We,1+r(0,.9)):Le(z.x+Y*.5*We,z.y+.1,z.z+be*.5*We,Y*r(1,3)*We,r(1.2,2.8)*We,be*r(1,3)*We,Ti+r(0,.04),r(.06,.15)*We)}}let bt=(z,fe)=>new Bt(z,fe),gt=new nn().setAttribute("position",bt(je.o,3)).setAttribute("v",bt(je.v,3)).setAttribute("b",bt(je.b,4)),At=a(900),Ve={transparent:!0,depthWrite:!1},Pt=z=>(z.onBeforeRender=fe=>{let Ae=fe.getRenderTarget();At.value=Ae?Ae.height:fe.domElement.height,z.material.uniformsNeedUpdate=!0},z),ot=(z,fe,Ae)=>{let Y=Pt(new pi(z,fe));return Y.frustumCulled=!1,Y.renderOrder=Ae,e.add(Y),Y};ot(gt,new Et({...Ve,uniforms:{...c,high:At},vertexShader:`${si}attribute vec3 v;attribute vec4 b;uniform float now,high,gust;varying vec4 o;varying float day;
    void main(){ float age=now-b.x, f=0.; vec3 p=position; gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); o=vec4(0.); day=0.; float end=b.w<1.?b.y+1.5:b.y; if(age<0.||age>end) return; float sz=b.z;
      if(b.w<1.){ float t=min(age,b.y); p+=v*t; p.y-=3.5*t*t; f=smoothstep(0.,.03,age)*(1.-smoothstep(b.y+.2,end,age)); if(age>b.y) sz*=1.-.3*smoothstep(b.y,end,age); }
      else { float u=age/b.y; p+=v*(1.-exp(-2.6*age))/2.6; p.x+=1.6*gust*age*age*.5; p.y+=.18*age; sz*=.45+1.1*sqrt(u); f=smoothstep(0.,b.w<2.?.10:.30,u)*pow(1.-u,1.4)*(b.w<2.?.62:.80); }
      day=sunlit(p.xz); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float s=projectionMatrix[1][1]*sz*high*.5/-q.z; o=vec4(f*min(1.,s/1.6),b.w,clamp((p.y-position.y)*.4+.55,0.,1.),1.); gl_PointSize=clamp(s,1.6,420.); }`,fragmentShader:Dn(`${si}varying vec4 o;varying float day;void main(){ vec2 c=gl_PointCoord-.5; float d=length(c)*2.; if(d>1.) discard; vec3 lit=mix(vec3(.74,.52,.78),vec3(1.,.93,.85),clamp(day*(.55+.6*(c.x-c.y))+.12,0.,1.)); float a=o.x;
      if(o.y<1.) a*=smoothstep(1.,.55,d)*.95; else a*=(1.-d*d)*(1.-d*d)*smoothstep(.18,.72,tn(c*2.6+o.y*41.).r*.65+tn(c*6.+o.y*17.).a*.35+.18*(1.-d)); gl_FragColor=vec4(lit,a); }`)}),4);let vt=[],P=[];for(let z=0;z<230;z++)vt.push(r(-7,7),r(-.8,6.5),1.2-26*r()**1.4),P.push(r(),r(.5,1.4),r(.01,.022));ot(new nn().setAttribute("position",bt(vt,3)).setAttribute("b",bt(P,3)),new Et({...Ve,uniforms:{...c,high:At},vertexShader:"attribute vec3 b;uniform float T,high,gust;varying float a;void main(){ vec3 p=position; float w=7.+.35*max(0.,-p.z); p.x=mod(p.x+T*b.y*.55+w,2.*w)-w; p.y=mod(p.y-T*.13*b.y+.3*sin(T*.5*b.y+b.x*40.)+1.,7.5)-1.; p.z+=.4*sin(T*.3+b.x*20.); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.4,projectionMatrix[1][1]*b.z*high*.5/-q.z); a=(.16+.84*pow(max(0.,sin(T*(.8+1.6*b.y)+b.x*50.)),10.))*smoothstep(.6,2.,-q.z); }",fragmentShader:Dn("varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.88,a*(1.-d*d)*.9);}")}),4);let y=[],ie=[],Pe=[],_e=[],Xe=[],Ze=a(os.map(()=>0));p.forEach((z,fe)=>{let Ae=z[z.length-1].b,Y=Ae[0]+1.1,be=Ae[1]-.8,We=ri(Y,be)-.05,Oe=2.05,lt=new Tt(os[fe]),Mt=new Tt(Dr.ink),wt=Pa(Y,be,.3,new L),w=(Q,oe,de,ce,Se)=>(y.push(Q,oe,de),ie.push(ce.r,ce.g,ce.b),Pe.push(Y,We,be,fe),_e.push(Se,wt.x,wt.y,wt.z),y.length/3-1);for(let Q=0;Q<6;Q++){let[oe,de]=[Q,Q+1].map(Se=>Se/6*Math.PI*2),ce=[[oe,0],[de,0],[oe,Oe],[de,Oe]].map(([Se,Ye])=>w(Math.cos(Se)*.045,Ye,Math.sin(Se)*.045,Mt,0));Xe.push(ce[0],ce[2],ce[1],ce[1],ce[2],ce[3])}let B=12,q=3,Z=y.length/3;for(let Q=0;Q<=B;Q++)for(let oe=0;oe<=q;oe++){let de=Q/B;if(w(de*1.08,Oe-.02-.7*(oe/q*(1-de)+de*.5),0,lt,de+.001),Q&&oe){let ce=Z+Q*(q+1)+oe;Xe.push(ce,ce-1,ce-q-1,ce-1,ce-q-2,ce-q-1)}}});let me=new nn().setAttribute("position",bt(y,3)).setAttribute("color",bt(ie,3)).setAttribute("o",bt(Pe,4)).setAttribute("e",bt(_e,4));me.setIndex(Xe);let ue=`${si}attribute vec3 color;attribute vec4 o,e;uniform float gust,kick[6];vec3 fly(out float f){ vec3 p=position; float k=0.; for(int i=0;i<6;i++) if(abs(float(i)-o.w)<.5) k=kick[i]; float g=gust*(.82+.18*sin(T*.9+o.w))+k*.7, a=e.x, t=T*(5.+3.*g)+o.w*1.7; f=cos(a*7.-t); p.z+=a*(.10+.13*g)*sin(a*7.-t); p.y-=a*a*.34*max(0.,1.25-g)-a*.05*sin(a*5.-t*1.1); p.x*=1.-.10*a*abs(f); float b=.012*p.y*p.y*(g+1.6*k*sin(T*19.)); p.x+=b; return p+o.xyz; }`;J(me,new Et({side:fn,uniforms:{...c,kick:Ze},vertexShader:`${ue}varying vec3 k;varying float s;void main(){ float f; vec3 p=fly(f); float day=sunlit(p.xz); k=color*mix(vec3(.66,.52,.80),vec3(1.12,1.04,.98),day); s=e.x*f; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:Dn("varying vec3 k;varying float s;void main(){gl_FragColor=vec4(k*(1.+.30*s)+.05*max(0.,s),1.);}")}),0),J(me,new Et({...Oc,uniforms:{...c,kick:Ze},vertexShader:`${ue}varying vec3 w;void main(){ float f; vec3 p=fly(f), n=e.yzw; w=p-SUN*(dot(p-o.xyz,n)/dot(SUN,n)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:Dn(`${si}varying vec3 w;void main(){gl_FragColor=vec4(dark(w),1.);}`)}),1.5);let Fe=X_(i["me-researcher"],i["me-researcher-z"],{height:1.5,neck:-.05}),F=ri(.5,0);Fe.position.set(.86,F-.02,0),e.add(cs(1.05,.49,.38,.93,-.1,F+.02),cs(.33,.2,.4,.67,-.05,F+.03),cs(.33,.2,.4,.96,-.05,F+.03),cs(.24,.16,.5,1.19,-.02,F+.03),Fe);let ye=Fe.material.uniforms={...Fe.material.uniforms,...c,see:a(new Rt)};Fe.renderOrder=5;let le=`uniform float gust;vec2 blown(vec2 u){ float a=sin(T*2.1+u.y*30.)*.5+sin(T*5.3+u.x*24.+u.y*17.)*.32+sin(T*8.7-u.x*41.)*.18, g=min(gust,1.75), hair=smoothstep(.948,.992,u.y)*smoothstep(.26,.36,u.x);
    float L=smoothstep(.565,.485,u.y)*smoothstep(.462,.474,u.y)*smoothstep(.02,.07,u.x)*smoothstep(.27,.17,u.x), R=smoothstep(.76,.52,u.y)*smoothstep(.455,.505,u.y)*smoothstep(.53,.62,u.x)*(1.-smoothstep(.655,.69,u.x)), hood=smoothstep(.835,.862,u.y)*smoothstep(.905,.885,u.y)*smoothstep(.17,.21,u.x)*smoothstep(.33,.27,u.x);
    vec2 d=vec2(hair*(.010+.010*a+.0035*sin(u.x*170.+T*11.)),hair*(.0012*a-.0012)); d+=L*vec2(.010*a+.004,.0030*sin(T*6.1+u.x*30.))+R*vec2(.009*a+.006,.0025*sin(T*7.3+1.))+hood*vec2(.006*a,.003*sin(T*4.7)); return u-d*g; }`;Fe.material.vertexShader=th+"varying vec2 u;varying vec3 w;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;w=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",Fe.material.fragmentShader=Dn(`${si}${le}varying vec2 u;varying vec3 w;uniform sampler2D map;uniform float gain;uniform vec4 pt,see;
    void main(){ vec2 q=blown(u); vec4 c=texture2D(map,q); if(c.a<.01) discard; float shade=1.-(1.-.62*cloud(vec2(.86,0.)))*(1.-.45*eve), coat=smoothstep(.10,.34,c.r-c.g)*smoothstep(.01,.06,c.b-c.g);
      float f=tn(vec2(q.x*9.-T*1.5*gust,q.y*15.+q.x*6.)).r*.65+tn(vec2(q.x*20.-T*3.1,q.y*30.)).a*.35; c.rgb*=1.+coat*(f-.5)*.55; // folds that run through the jacket
      c.rgb*=mix(vec3(1.05,1.02,.98),vec3(.86,.82,.94),shade); float rim=c.a-texture2D(map,q+vec2(.016,.004)).a, cold=c.a-texture2D(map,q+vec2(-.007,.001)).a; c.rgb+=vec3(1.,.62,.36)*max(0.,rim)*.55*(1.-shade)+vec3(1.,.10,.34)*max(0.,cold)*see.w*.35;
      vec2 a=(q-vec2(.449,.9315))*vec2(.4504,1.), b=(q-vec2(.532,.9285))*vec2(.4504,1.); float l=1.-smoothstep(.02,.10,max(c.r,max(c.g,c.b))), in_=l*max(1.-smoothstep(.0145,.0165,length(a*vec2(.95,1.15))),1.-smoothstep(.0135,.0155,length(b*vec2(1.05,1.15)))); // the glasses: sky, snow, and the pink point on its way down
      vec2 e=abs(a.x)<abs(b.x)?a:b; vec3 sky=mix(vec3(.55,.18,.34),vec3(1.,.50,.24),smoothstep(.002,.013,e.y)); c.rgb+=in_*(sky*(.07*smoothstep(-.003,.004,e.y)+.015)+vec3(1.,.12,.40)*see.z*1.6*exp(-dot(e-see.xy,e-see.xy)*180000.)+vec3(1.,.7,.6)*.16*exp(-pow((e.x*.8+e.y-.004+.010*sin(T*.21))*420.,2.)));
      gl_FragColor=vec4(c.rgb*gain,c.a); }`),Pa(.86,-.6,.6,t),J(Fe.geometry,new Et({...Oc,uniforms:{...ye,flat_:a(t.clone()),foot:a(Fe.position.clone())},vertexShader:`${si}${th}uniform vec3 flat_,foot;varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=(modelMatrix*vec4(live(position),1.)).xyz;w=p-SUN*(dot(p-foot,flat_)/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:Dn(`${si}${le}varying vec2 u;varying vec3 w;uniform sampler2D map;void main(){float a=texture2D(map,blown(u)).a;if(a<.5)discard;gl_FragColor=vec4(mix(vec3(1.),dark(w),.55*sunlit(vec2(.86,0.))+.25),1.);}`)}),1.4).position.copy(Fe.position);let qe=[];for(let z=0;z<26;z++)qe.push(z/26,r(),r(-1,1));ot(new nn().setAttribute("position",bt(qe,3)),new Et({...Ve,uniforms:{...c,high:At,at:a(new L(.86-.012,F+1.335,.17))},vertexShader:`uniform float T,high,gust;uniform vec3 at;varying vec2 o;void main(){ float c=T/4.2+.0, t0=.50+position.x*.26, age=(fract(c)-t0)*4.2; if(age<0.) age+=4.2; float life=1.5+.7*position.y, u=age/life; o=vec2(0.); gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); if(u>1.) return;
      float s=(1.-exp(-3.*age))/3.; vec3 p=at+vec3(.62,-.10,.34)*s*(1.1-.5*position.x)+vec3(.10*gust,.045,0.)*age*age*.8+vec3(.02,.03,.02)*position.z*(.3+age); vec4 q=viewMatrix*modelMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=projectionMatrix[1][1]*(.035+.21*sqrt(u))*high*.5/-q.z; o=vec2(smoothstep(0.,.08,u)*pow(1.-u,1.6)*(1.-.5*position.x),position.y); }`,fragmentShader:Dn(`${si}varying vec2 o;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;gl_FragColor=vec4(mix(vec3(.92,.80,.90),vec3(1.,.95,.90),.5+c.x-c.y),o.x*(1.-d*d)*(1.-d*d)*.34*smoothstep(.15,.75,tn(c*2.4+o.y*31.+vec2(0.,T*.25)).r*.7+tn(c*5.5+o.y*13.).a*.3+.15));}`)}),6);let Ne=document.createElement("canvas");Ne.width=1150+wn*130,Ne.height=220;let De=Ne.getContext("2d"),pt=new mi(Ne);pt.colorSpace=gn;let Nt=z=>"#"+z.toString(16).padStart(6,"0"),Te=130,rt=1150,Lt=rt+wn*Te,He=198,C=z=>rt+z*Te,pe=z=>14+z*28;De.lineWidth=2,De.strokeStyle="rgba(255,255,255,.45)";for(let z=0;z<6;z++)De.beginPath(),De.moveTo(0,pe(z)),De.lineTo(Lt,pe(z)),De.stroke();p.forEach((z,fe)=>z.forEach(Ae=>{De.strokeStyle="rgba(255,255,255,.8)",De.beginPath(),De.moveTo(C(Ae.t1),pe(fe)),De.lineTo(C(Ae.t1),He),De.stroke(),De.fillStyle=Nt(os[fe]),De.beginPath(),De.roundRect(C(Ae.t0),pe(fe)-9,C(Ae.t1)-C(Ae.t0),18,5),De.fill()})),De.fillStyle="#FFF6EA";for(let z of m)z.i>=0&&(De.beginPath(),De.arc(C(z.t-x/2),He,8,0,7),De.fill());pt.anisotropy=4;let ne={...c,map:{value:pt},off:a(),show:a(1)},Ue=new zt(new Jt(4.9,.9*250/220),new Et({transparent:!0,depthWrite:!1,uniforms:ne,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`varying vec2 u;uniform sampler2D map;uniform float off,show,rep[6];uniform vec3 col[6];uniform vec4 pt;void main(){ vec2 p=vec2(u.x*${rt}.,(1.-u.y)*250.-15.); float r=${rt}.-p.x, wave=0., glow=0., lane=clamp(floor(p.y/28.),0.,5.), y=p.y; vec4 bead=vec4(0.);
      for(int i=0;i<6;i++){ float t=rep[i]; if(t>4.) continue; float k=float(i), age=max(0.,t-.2); wave+=t>.2?sin((r-age*520.)*.045)*exp(-abs(r-age*520.)*.012)*exp(-age*1.7)*7.:0.; glow+=t>.2?exp(-pow((r-age*520.)/60.,2.))*exp(-age*1.5):0.;
        if(abs(k-lane)<.5){ float c=14.+28.*k, s=exp(-t*4.)*exp(-max(0.,r-t*${Te}.)*.006); y=c+(p.y-c)/(1.+.42*s); }
        float f=min(1.,t/.2), by=mix(14.+28.*k,${He}.,f*f), d=length(vec2(r-t*${Te}.,p.y-by)); if(t<.45) bead=max(bead,vec4(mix(col[i],vec3(1.),.45),(1.-smoothstep(7.,10.,d)+.5*exp(-d*d*.004))*(1.-smoothstep(.2,.45,t)))); }
      if(p.y>168.) y=p.y-wave; vec4 c=texture2D(map,vec2((off+p.x)/${Lt.toFixed(1)},1.-y/220.)); if(y<0.||y>220.) c=vec4(0.);
      if(c.a>.01) c.rgb/=c.a; float l=(1.-smoothstep(3.2,5.,abs(p.y-wave-${He}.))), dot_=step(.72,min(c.r,min(c.g,c.b)))*c.a*step(180.,p.y); c=mix(c,vec4(vec3(.871,.036,.212)+vec3(.3,.35,.35)*glow,1.),l*(1.-dot_)); c.rgb+=vec3(.5,.25,.3)*glow*exp(-abs(p.y-${He}.)*.10); c.a=max(c.a,.45*glow*exp(-abs(p.y-${He}.)*.10));
      c.rgb+=.35*exp(-r*.035)*c.a; c=mix(c,vec4(bead.rgb,1.),min(1.,bead.a)); gl_FragColor=vec4(c.rgb,c.a*show*smoothstep(0.,110.,p.x)); }`)}));Ue.position.set(0,5.14,-5.6),Ue.renderOrder=1,e.add(Ue);let ft=J(new Jt(.018,.87),new ai({color:16774890,fog:!1,transparent:!0}),1);ft.position.set(2.45,5.14,-5.59);let Me={x:0,y:0,z:0},kt=(z,fe)=>{let Ae=ct.phone,Y=fe?M(z,1.3,3.6)*(1-M(z,Ti-5.2,Ti-1.2)):0,be=Be.length;Me.x=Me.y=Me.z=0;let We=5;for(let wt of Be)Me.x+=wt.q.x/be,Me.y+=wt.q.y/be,Me.z+=wt.q.z/be;for(let wt of Be)We=Math.max(We,Math.abs(wt.q.x-Me.x)+3.1);let Oe=4.9-Me.z,lt=Math.tan(35*Math.PI/180),Mt=Math.min(lt,We/Oe/.462);Ae[1][0]=Me.x*4.9/Oe*Y,Ae[1][1]=2.35+Bn.lerp(-.6,(Me.y+1.6-2.35)*4.9/Oe,Y),Ae[2]=360/Math.PI*Math.atan(Math.exp(Bn.lerp(Math.log(lt),Math.log(Mt),Y)))},ct={},et={},xt=["x","z","y"],Ut={},qt=p.map((z,fe)=>z.map(Ae=>V(R[fe],Ae.t1+.06,{},["x","z"])));return Object.assign(ct,{g:e,tick:(z,fe,Ae)=>{let Y=Math.max(0,Ae*xm)%Ca,be=M(Y,wn+ls-.7,wn+ls+.5)*(1-M(Y,Ca-.9,Ca)),We=M(Y,0,.5),Oe=Y-Ti,lt=Oe>0&&Y<wn+ls,Mt=lt?Math.min(1,Oe/.1)*Math.exp(-Math.max(0,Oe-.1)*1.5):0;c.met.value=lt?Oe/1.55:-1,c.few.value=ct.small?1:0,o.value=Y,c.T.value=z%3600,c.eve.value=1-Math.exp(-Math.max(0,fe)/34),c.gust.value=(.95+.35*Math.sin(z*.53)*Math.sin(z*.31+2)+.2*Math.sin(z*1.7))*(1+1.9*be);let wt=l.value=Y>wn+ls?mt(Y):-99;if(ye.pose.value.set(.016*eh(z,4.2),.09*(eh(z,8)-.5),-.05,.04*(eh(z,9.7)-.5)+.012*be),lt){let k=Math.max(0,1-Math.abs((Oe-.75)/.62-.5)*2);ye.pose.value.y+=.115*k*k*(3-2*k)}V(G,Y,et,xt);let w=T(et),B=K(Y),q=Y>wn+ls?M(et.x-wt,-3,1):1,Z=.13*(1+Math.sin(z*1.1))*M(Y,wn+.6,wn+2),Q=lt?.42*(1-Math.exp(-Oe*9)*Math.cos(Oe*15)*(1+Oe*2))*Math.min(1,Oe/.08):0,oe=.62*w*(1+.07*B*(1-M(Y,Ti-2,Ti))+.1*Mt);ee.position.set(et.x,et.y+oe*(.8-Q),et.z);let de=Math.min(b-1,Y*on),ce=Math.min(b-2,Math.floor(de));ee.quaternion.copy(j[ce]).slerp(j[ce+1],de-ce),ee.scale.setScalar(oe),ge.show.value=q,ge.power.value=B+Z,ee.visible=q>.01,c.pt.value.set(et.x,et.y+oe,et.z,(.4+.34*B*(1-M(Y,Ti-1.5,Ti))+.9*Mt+Z)*q),ve.position.set(et.x,et.y+oe,et.z),ve.rotation.y=Math.atan2(E.x-et.x,E.z-et.z),ve.scale.set((1.5+.5*B)*w,(11+2*B)*w,1);let Se=m.findLast(k=>k.i>=0&&k.t<=Y);ve.material.uniforms.a.value=(.45*(1-M(Y,.8,3.2))+.62*Mt)*q,ve.material.uniforms.ph.value=Se?(Y-Se.t)*1.7:9,dt(Y);let Ye=-1,I=9;p.forEach((k,re)=>{let we=k.findLast(ke=>ke.t1<=Y);we&&Y-we.t1<I&&Math.hypot(we.b[0]-we.a[0],we.b[1]-we.a[1])>2&&(I=Y-we.t1,Ye=re)}),Be.forEach((k,re)=>{ae(k,R[re],Y);let{q:we,H:ke,who:D,u:te}=k,X=V(R[re],Y+.42,Ut,["x","z","hx","hz","v"]),tt=1-M(we.v,.25,1.4),Je=M(Y,wn-.4,wn+.8)*(1-.82*M(Y,wn+1.9,wn+3.2)),Vt=Y-wn+re*.7,ht=lt?Math.max(0,1-Math.abs((Oe-.1-re*.045)/.34-.5)*2):0,It=Y>wn+ls?M(we.x-wt,-1.2,.2):1;k.m.visible=k.sh.visible=It>.01,te.show.value=It,$e.material.uniforms.show.value=1,k.m.quaternion.setFromRotationMatrix(Ct.makeBasis(k.X,k.Y,k.Z)),k.m.scale.setScalar(ke),k.m.updateMatrix(),k.m.updateMatrixWorld(!0);let rn=Math.asin(Bn.clamp(-(we.hx*X.hz-we.hz*X.hx),-1,1))*1.15*(1-tt);if(tt>0){let Zt=et.x-we.x,an=et.z-we.z;rn+=tt*Bn.clamp(-Math.atan2(we.hx*an-we.hz*Zt,we.hx*Zt+we.hz*an)+.55*k.side,-1.2,1.2)}let Xt=D.open+.55*Math.min(1,Math.abs(we.lean))+we.air*.55,_t=re===1?.55*Math.exp(-Math.max(0,Y-O[1])*2.2)*M(Y,O[0],O[1])*Math.sin((Y-O[1])*11):D.shy?Math.sin(Y*7.3)*.22*(1-tt)+Math.sin(Y*11.1)*.1*(1-tt):0,tn=D.drag?Math.min(1,Math.max(0,we.lean*k.side)*1.7):0,yt=[Xt+_t+Math.sin(Y*3.1+re)*.06,Xt-_t-tn*1.9+Math.cos(Y*2.7+re)*.06,.25*we.lean,-.25*we.lean],Qt=k.low,Yt=.1*(1-tt)+.05*Math.sin(Y*2.2+re),en=0;if(Je>0){let Zt=Math.max(0,Math.sin(Vt*2.4)),an=pn=>pn*Je;re===0&&(en=.1*Math.abs(Math.sin(Vt*5.2))*Je*(Math.sin(Vt*1.3)>0?1:0),Qt+=an(.25*Math.abs(Math.cos(Vt*5.2))*(Math.sin(Vt*1.3)>0?1:0))),re===1&&(yt[0]+=an(1.25+.35*Math.sin(Vt*8)*Zt)),re===2&&(yt[0]+=an(-.95),yt[1]+=an(-.95)),re===3&&(yt[0]+=an(1.1*Zt),yt[1]+=an(1.1*Zt),Qt+=an(.35*(1-Zt)*Math.abs(Math.sin(Vt*2.4)))),re===4&&(Qt+=an(.55+.12*Math.sin(Vt*4.4)),yt[0]+=an(-1.5),yt[1]+=an(-1.5),Yt+=an(.3)),re===5&&(Yt+=an(.16*Math.sin(Vt*1.1)),yt[0]+=an(-.45),yt[2]+=an(1))}if(ht>0){let Zt=Math.sin(Math.PI*Math.min(1,ht)*.5);en=Math.max(en,.42*Zt),yt[0]+=1*Zt,yt[1]+=1*Zt,Qt=Math.max(0,Qt-.25*Zt)}en&&(k.m.position.y+=en*ke*.4,k.m.updateMatrix(),k.m.updateMatrixWorld(!0)),te.pose.value.set(k.edge,Qt,rn*.45,rn),te.up.value.copy(k.up),te.arms.value.fromArray(yt),te.nod.value=Yt,te.foot.value.set(we.x,we.y+.03,we.z),Pa(we.x,we.z,.6,te.flat_.value),te.tip.value.set(k.tip.dot(k.X),k.tip.y*.6,k.tip.dot(k.Z));for(let Zt=0;Zt<nt;Zt++){let an=k.L[Zt].p,pn=k.L[Math.min(nt-1,Zt+1)].p,er=k.L[Math.max(0,Zt-1)].p,Ft=(re*nt+Zt)*6,Nn=.058*ke*(Zt?1:.7)*It;t.subVectors(pn,er).normalize(),Qe.copy(k.Y).addScaledVector(t,-k.Y.dot(t)),Qe.lengthSq()<.02&&Qe.copy(k.Z),Qe.normalize().applyAxisAngle(t,.5*Math.sin(Y*4+Zt*.5+re)),W.crossVectors(t,Qe);for(let un of[0,1]){let Ni=un?Nn:-Nn;H[Ft+un*3]=an.x+Qe.x*Ni,H[Ft+un*3+1]=an.y+Qe.y*Ni,H[Ft+un*3+2]=an.z+Qe.z*Ni,Ie[Ft+un*3]=W.x,Ie[Ft+un*3+1]=W.y,Ie[Ft+un*3+2]=W.z}}let dn=p[re].findLastIndex(Zt=>Zt.t1<=Y),Wn=dn<0?9:Y-p[re][dn].t1;if(c.rep.value[re]=Y>Ti+.9?9:Wn,dn>=0){let Zt=p[re][dn],an=M(Math.hypot(Zt.b[0]-Zt.a[0],Zt.b[1]-Zt.a[1]),1.2,7);c.bri.value[re]=an*(Ye===re?1:.22)*(1-M(Y,Ti,Ti+.8))*(ct.small?0:1)}Wn<2&&c.seg.value[re].set(qt[re][dn].x,qt[re][dn].z,et.x,et.z);let Fi=p[re][p[re].length-1].b;Ze.value[re]=Math.exp(-((we.x-Fi[0]-1.1)**2+(we.z-Fi[1]+.8)**2)/5)*Math.min(1,we.v/1.8)+(lt?1.5*Math.exp(-Math.max(0,Oe-re*.05)*3.2)*Math.min(1,Oe*12):0)}),ct.small&&kt(Y,fe!==9),Re.attributes.position.needsUpdate=Re.attributes.normal.needsUpdate=!0;let $=1-Math.min(1,(-et.z-34)/66);ye.see.value.set(-.005+et.x*.0012,.006-.013*$,(.55+.45*B)*q,$*$*(.35+.65*B)*q),ne.off.value=Math.min(Y,wn)*Te,ne.show.value=ct.small?0:We*(1-M(Y,wn+ls+.2,Ca-.5)),Ue.visible=ft.visible=ne.show.value>.002,ft.material.opacity=ne.show.value},lite:z=>{c.plain.value=z?1:0},smooth:!0,pose:12.5/xm,fit:.75,bg:16229774,cam:[[0,2.35,4.4],[0,2.22,0],42],phone:[[0,2.35,4.9],[0,2.02,0],70],pre:[[.1,2.15,3.4],[.1,2.26,0],38]}),ct}var uf=["peaks","me-engineer","me-engineer-arm","me-engineer-z","me-researcher","me-researcher-z",...dm],wm=i=>[["engineer",()=>q_(i)],["researcher",()=>$_(i)],["powerlifter",()=>Am(i,{projector:W_,shadow:cs,quad:Q_,frag:Dn,rnd:Mm,LIVE:th,breath:eh})]];var hs=-343/256,js=3.125,Ps=384,ih=i=>hs+i/Ps,ff=i=>1-i/Ps,Cs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Sm=(i,e,t)=>{let n=Cs((t-i)/(e-i));return n*n*(3-2*n)},K_=.09,bm=-.54,j_=[ih(480),ff(505),-.27],ey=-.73,ty=i=>i.toFixed(4),nh=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),Kn=(i=>(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647)))(77),Tm=`uniform vec3 eye;uniform vec3 turn;uniform vec2 air;
vec3 ray(vec3 p){ return vec3(eye.xy+(p.xy-eye.xy)*(eye.z-p.z)/eye.z,p.z); }
vec3 posed(vec3 p,float w){ p=ray(p); vec3 o=vec3(${j_.map(ty).join()}), q=p-o; vec3 a=turn*w; float c=cos(a.x),s=sin(a.x); q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x); c=cos(a.y);s=sin(a.y); q=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z); c=cos(a.z);s=sin(a.z); q=vec3(c*q.x-s*q.y,s*q.x+c*q.y,q.z); return o+q+vec3(0.,air.x*w+air.y*(1.-w)*smoothstep(-1.,-.62,p.y),0.); }`,ny=[[0,24,38,51,64,88,112,127,136,144,160,178,204,217,224,237,246,261,270,295,308,321,341,351,360,383,395,409,428,440,448,458,475,490,498,524,545,572,602,640,690,768],[0,14,32,54,70,86,102,120,138,164,192,204,220,232,250,258,281,310,324,332,340,352,359,374,395,404,419,433,444,468,478,498,518,538,550,561,568,575,582,589,608,629,659,681,688,705,712,729,768]],iy=[[262,51,382,64,.34],[186,295,284,308,.52],[205,224,300,237,.2],[230,140,328,145,.62],[94,112,300,116,.1],[120,458,186,475,.44],[202,395,262,409,.24],[196,440,262,458,.7],[828,83,908,88,.46],[868,250,932,258,.26],[968,332,1053,337,.6],[720,540,790,558,.16],[806,358,890,362,.34],[800,433,858,439,.55],[896,204,968,220,.3],[784,192,830,204,.12]];function Em({tex:i,mask:e,relief:t,shapes:n,paper:s}){let r=new di,a=new Tt(s);r.background=a;let o={eye:{value:new L(0,0,4)},turn:{value:new L},air:{value:new ze},life:{value:0},time:{value:0},sun:{value:new L(.6,.4,.7)},sunAt:{value:new L(ih(905),ff(300),.19)},smear:{value:new L},tear:{value:new L(0,1,1)},wind:{value:new ze},t:{value:i},m:{value:e},paper:{value:a}},l=new Pn(1200,768,{generateMipmaps:!0,minFilter:ei,depthBuffer:!1});l.texture.colorSpace=gn,l.texture.anisotropy=4;function c(xe){let W=new Ms(-1,1,1,-1,0,1),se=new di,ae=new zt(new Jt(2,2),new Et({depthTest:!1,uniforms:{t:o.t,m:o.m,paper:o.paper},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:nh(`varying vec2 v;uniform sampler2D t,m;uniform vec3 paper;float him(float x){return textureLod(m,vec2(x,v.y),0.).r;}
      void main(){ float d=2./1200., r=2., l=2.; if(him(v.x)>.02){ for(float i=1.;i<330.;i++){ if(l>1.&&v.x-i*d>0.&&him(v.x-i*d)<.02) l=i*d+3.*d; if(r>1.&&v.x+i*d<1.&&him(v.x+i*d)<.02) r=i*d+3.*d; if(l<1.||r<1.) break; } }
        float x=l>1.&&r>1.?v.x:l<r?v.x-2.*l:v.x+2.*r; vec3 c=l>1.&&r>1.&&him(v.x)>.02?paper:textureLod(t,vec2(x,v.y),0.).rgb; gl_FragColor=vec4(c,1.); }`)}));se.add(ae),xe.setRenderTarget(l),xe.render(se,W),xe.setRenderTarget(null),ae.geometry.dispose(),ae.material.dispose()}let h=[{x0:0,x1:1200,y0:0,y1:768,z:-.78,still:1}];ny.forEach((xe,W)=>{for(let se=0;se<xe.length-1;se++)h.push({x0:W?560:0,x1:W?1200:640,y0:xe[se],y1:xe[se+1],z:-Kn(.14,.7),side:W*2-1})}),h.sort((xe,W)=>xe.z-W.z),iy.forEach(([xe,W,se,ae,Ce])=>h.push({x0:xe,x1:se,y0:W,y1:ae,z:Ce,loose:1,side:xe>560?1:-1}));for(let xe of h)Object.assign(xe,{x:0,v:0,l:0,lift:0,w:Kn(6.5,12),d:Kn(.26,.42),f:[Kn(.17,.5),Kn(.6,1.1),Kn(0,9),Kn(0,9)],g:Kn(.6,1.4)});for(let xe of h)xe.side>0&&xe.y1>236&&xe.y0<350&&(xe.g*=.22);let f=h.length,u=new Float32Array(f*12),d=new Float32Array(f*8),g=new Float32Array(f*16),A=new Float32Array(f*8),p=[];h.forEach((xe,W)=>{for(let se=0;se<4;se++){let ae=se&1,Ce=se>>1,Ee=xe.still||xe.loose?0:.8,dt=Ce?xe.y1+Ee:xe.y0-Ee;d.set([(ae?xe.x1:xe.x0)/1200,1-dt/768],W*8+se*2),g.set([Ce,xe.y1-xe.y0,xe.loose?1:0,ae],W*16+se*4)}p.push(W*4,W*4+2,W*4+1,W*4+1,W*4+2,W*4+3)});let m=new nn().setAttribute("position",new ln(u,3).setUsage(Qs)).setAttribute("uv",new ln(d,2)).setAttribute("box",new ln(g,4)).setAttribute("lit",new ln(A,2).setUsage(Qs));m.setIndex(p);let x=new zt(m,new Et({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...o,t:{value:l.texture}},vertexShader:"attribute vec4 box;attribute vec2 lit;varying vec4 b;varying vec2 v,l;varying vec3 w;void main(){v=uv;b=box;l=lit;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:nh(`varying vec4 b;varying vec2 v,l;varying vec3 w;uniform sampler2D t;uniform vec3 paper,sunAt,sun;uniform float life,time;
    void main(){ float k=l.y*.0014; vec3 c=texture2D(t,v).rgb; if(abs(l.y)>.02) c=vec3(texture2D(t,v+vec2(k,0.)).r,c.g,texture2D(t,v-vec2(k,0.)).b); float ink=smoothstep(.08,.40,distance(c,paper)); // how much of a strip there is here
      // the sun stands behind the bars and shows through what is light
      float r=length(vec2(w.x,w.y)-sunAt.xy)/sunAt.z, white=smoothstep(.38,.80,min(c.b,c.g)); c=mix(c,mix(vec3(1.,.80,.46),vec3(1.,.60,.30),smoothstep(-.8,.9,(sunAt.y-w.y)/sunAt.z)),(1.-smoothstep(.975,1.,r))*white*life*.9); c=mix(c,c*vec3(1.,.90,.74),exp(-r*.75)*white*life*.9); c+=vec3(.22,.08,.01)*exp(-r*1.3)*ink*life*.40;
      // a slice has an edge that takes the light and one that is in shade; they show as it moves
      float px=b.x*b.y, e=smoothstep(1.7,.2,px), s=smoothstep(2.6,.2,b.y-px), a=clamp(abs(l.x)*1.6,0.,1.)*life; c+=vec3(1.,.72,.50)*e*a*.34*ink; c*=1.-s*a*.42*ink;
      vec2 q=min(v,1.-v)*vec2(1200.,768.); c=mix(c,paper,(1.-ink)*life*(1.-smoothstep(0.,90.,min(q.x,q.y+40.*step(.5,1.-v.y))))); // the picture's own edge melts into the page
      float sheen=exp(-pow((w.x-sun.x*1.5-w.y*.35)/.34,2.)); c+=c*vec3(1.,.72,.62)*sheen*ink*life*(.10+.42*a);
      float o=b.z>.5?smoothstep(.0,.04,a)*smoothstep(.06,.3,ink):1.; gl_FragColor=vec4(c,o); }`)}));x.frustumCulled=!1,x.renderOrder=0,r.add(x);let b=document.createElement("canvas"),_=[t.width/3,t.height];b.width=t.width,b.height=t.height;let E=b.getContext("2d",{willReadFrequently:!0});E.drawImage(t,0,0);let T=E.getImageData(0,0,b.width,b.height).data,v=(xe,W,se)=>{W=Cs(W,0,_[0]-1),se=Cs(se,0,_[1]-1);let ae=Math.min(_[0]-2,W|0),Ce=Math.min(_[1]-2,se|0),Ee=W-ae,dt=se-Ce,je=(at,Le)=>T[((Ce+Le)*b.width+xe*_[0]+ae+at)*4];return((je(0,0)*(1-Ee)+je(1,0)*Ee)*(1-dt)+(je(0,1)*(1-Ee)+je(1,1)*Ee)*dt)/255},M=[()=>.004,xe=>-.085+ey*(xe-ih(716))],O=n.map(xe=>{let W=xe.map(ae=>ae.x),se=xe.map(ae=>ae.y);return[Math.min(...W),Math.max(...W),Math.min(...se),Math.max(...se)]}),R=150,N=96,V=new Jt(js,2,R,N),J=V.attributes.position,S=new Float32Array(J.count*4),G=new Float32Array(J.count*3),j=new L;V.translate(hs+js/2,0,0);let K=(xe,W)=>{let se=0;for(let[ae,Ce]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])se+=v(0,xe+ae,W+Ce);return bm+(K_-bm)*se/5};for(let xe=0;xe<J.count;xe++){let W=J.getX(xe),se=J.getY(xe),ae=(W-hs)/js*_[0]-.5,Ce=(1-se)/2*_[1]-.5,Ee=_[0]/js,dt=K(ae,Ce);j.set(-(K(ae+2,Ce)-K(ae-2,Ce))/4*Ee,(K(ae,Ce+2)-K(ae,Ce-2))/4*Ee,1).normalize(),G.set([j.x,j.y,j.z],xe*3),O.forEach((Le,mt)=>{let U=Sm(.07,.02,Math.max(Le[0]-W,W-Le[1],Le[2]-se,se-Le[3]));dt=Math.min(dt,dt+(M[mt](W)-.014-dt)*U)}),J.setZ(xe,dt);let je=(1-se)*Ps,at=(W-hs)*Ps;S.set([1-Sm(395,585,je+(at-480)*.1),v(1,ae,Ce),v(2,ae,Ce),0],xe*4)}V.setAttribute("normal",new ln(G,3)),V.setAttribute("ex",new ln(S,4));let ge=new zt(V,new Et({transparent:!0,uniforms:o,vertexShader:Tm+"attribute vec4 ex;varying vec2 v_;varying vec3 N,w;varying vec4 e;void main(){v_=uv;e=ex;N=normal;vec3 p=posed(position,ex.x);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:nh(`varying vec2 v_;varying vec3 N,w;varying vec4 e;uniform sampler2D t,m;uniform vec3 sun,smear,tear;uniform float life,time;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){ vec2 v=v_; if(tear.x>0.){ vec2 s=gl_FragCoord.xy/tear.yz*2.-1.; float r=floor(s.y*21.); v.x+=(h(vec2(r,floor(tear.x*4.)))-.5)*.05*tear.x*smoothstep(.40,1.,abs(s.x)); } vec2 d=(v-smear.xy)*smear.z; float j=h(gl_FragCoord.xy)-.5; vec4 q=vec4(0.); if(smear.z>.001){ for(float i=-3.;i<4.;i++){ vec2 p=v-d*(i+j)/6.; float a=texture2D(m,p).r; q+=vec4(texture2D(t,p).rgb*a,a); } q/=7.; q.rgb/=max(.001,q.a); } else q=vec4(texture2D(t,v).rgb,texture2D(m,v).r); // what rushes past the camera is smeared
      if(q.a<.004) discard; vec3 c=q.rgb, soft=textureLod(t,v,3.2).rgb; float fine=dot(c-soft,vec3(.4,.45,.15)), y=dot(c,vec3(.3,.55,.15));
      vec3 n=normalize(N), L=normalize(sun), L0=normalize(vec3(.62,.42,.66)); float g=dot(n,L)-dot(n,L0); c*=1.+life*clamp(g*1.15,-.24,.34)*vec3(1.,.90,.80);
      // a slow light runs through the hair and the beard: only strands that already shine take it
      float a=n.x*.80+n.y*.55+n.z*.25, b=dot(L,vec3(.80,.55,.25)), band=exp(-pow((a-b*1.15+.42)/.20,2.)); c+=life*(e.y*band*(max(fine,0.)*1.35+y*.20)*vec3(1.,.74,.44)+e.z*exp(-pow((a-b*1.15+.30)/.26,2.))*max(fine,0.)*1.3*vec3(1.,.70,.42));
      float skin=(1.-e.y)*(1.-e.z)*smoothstep(.02,.10,c.r-c.b)*e.x; vec3 V=normalize(cameraPosition-w); c+=life*skin*vec3(1.,.66,.48)*pow(max(0.,dot(reflect(-L,n),V)),9.)*.13;
      gl_FragColor=vec4(c,q.a); }`)}));ge.frustumCulled=!1,ge.renderOrder=1,r.add(ge);let ee=130,he=new Float32Array(ee*3),ve=new Float32Array(ee*4);for(let xe=0;xe<ee;xe++){let W=xe%3?Kn(-.55,.35):Kn(.35,1.9),se=(4-W)/4;he.set([(.06+Kn(-1.7,1.7))*se,Kn(-1.05,.95)*se,W],xe*3),ve.set([Kn(),Kn(),Kn(),Kn()],xe*4)}let Be=new pi(new nn().setAttribute("position",new ln(he,3)).setAttribute("s",new ln(ve,4)),new Et({transparent:!0,depthWrite:!1,uniforms:{...o,scale:{value:900}},vertexShader:`attribute vec4 s;uniform float time,scale;uniform vec2 wind;varying float o;varying vec3 c;varying float k;void main(){ float life=fract(time*(.018+.02*s.x)+s.y); vec3 p=position; p+=vec3(.16*sin(time*(.11+.13*s.z)+s.w*40.)+.07*sin(time*(.31+.2*s.x)+s.y*30.),-.10+.34*life+.05*sin(time*(.23+.2*s.w)+s.z*20.),.05*sin(time*.2+s.x*30.)); p.xy+=wind*(.35+p.z*.5);
      vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float blur=abs(p.z)*.006; gl_PointSize=scale*(.0045+.006*s.w*s.w+blur)/max(.05,-q.z)*2.; k=.0045/(.0045+blur*1.6); float tw=.55+.45*sin(time*(.5+s.x)+s.z*50.); o=sin(3.1416*life)*tw*smoothstep(.1,.6,-q.z); c=s.x>.62?vec3(1.,.42,.10):s.x>.5?vec3(.90,.10,.32):vec3(1.,.93,.82); }`,fragmentShader:nh("uniform float life;varying float o,k;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c,life*o*k*.85*(1.-smoothstep(1.-k*.2-.55,1.,d)));}")}));Be.frustumCulled=!1,Be.renderOrder=.5;let nt=[0,.35,.6,.78,.88,.94,.975,1],H=n.map((xe,W)=>{let se=xe.slice(0,-1),ae=se.length,Ce=Math.sign(se.reduce((mt,U,bt)=>{let gt=se[(bt+1)%ae];return mt+U.x*gt.y-gt.x*U.y},0)),Ee=se.reduce((mt,U)=>[mt[0]+U.x/ae,mt[1]+U.y/ae],[0,0]),dt=new nn,je=[],at=[],Le=[];return nt.forEach((mt,U)=>se.forEach((bt,gt)=>{let At=Ee[0]+(bt.x-Ee[0])*mt,Ve=Ee[1]+(bt.y-Ee[1])*mt,Pt=se[(gt+ae-1)%ae],ot=se[(gt+1)%ae],vt=(ot.y-Pt.y)*Ce,P=(Pt.x-ot.x)*Ce,y=Math.hypot(vt,P)||1;if(je.push(At,Ve,M[W](At)),at.push(vt/y,P/y,mt),U){let ie=U*ae+gt,Pe=U*ae+(gt+1)%ae;Le.push(ie-ae,ie,Pe,ie-ae,Pe,Pe-ae)}})),dt.setAttribute("position",new Bt(je,3)).setAttribute("e",new Bt(at,3)),dt.setIndex(Le),{geo:dt,box:O[W],mid:Ee}}),Ie=Tm+"attribute vec3 e;varying vec2 p;varying vec3 r,w;void main(){p=position.xy;r=e;vec3 q=posed(position,1.);w=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",Ge={x:0,y:0,vx:0,vy:0,near:0},st=[],Re={yaw:0,pitch:0,roll:0,vy:0,vp:0,vr:0},$e=0,it=0,Qe=(xe,W=[675,322])=>st.push({t:0,s:xe,at:W,hit:new Uint8Array(f)});function Ct(xe,{calm:W,flight:se,life:ae}){for(let Le of st)Le.t+=xe;for(;st.length&&st[0].t>1.4;)st.shift();let Ce=Ge.near*W;h.forEach((Le,mt)=>{if(Le.still)return;let U=(Le.y0+Le.y1)/2,bt=(U-Ge.y)/(Le.loose?120:80),gt=Math.exp(-bt*bt)*Ce,At=Le.loose?1.6:1,Pt=(At*ae*(.01*Math.sin($e*Le.f[0]+Le.f[2])+.006*Math.sin($e*Le.f[1]+Le.f[3]))+Le.side*gt*.034*Le.g*At+Le.side*se*(.16+.42*Le.g)*At-Le.x)*Le.w*Le.w-2*Le.d*Le.w*Le.v+Ge.vx*gt*Le.g*13*At;for(let vt of st){let P=Math.hypot(U-vt.at[1],((Le.x0+Le.x1)/2-vt.at[0])*.35)/620;!vt.hit[mt]&&vt.t>P*.42&&(vt.hit[mt]=1,Le.v+=Le.side*vt.s*Le.g*(1.15-P)*At)}Le.v+=Pt*xe,Le.x+=Le.v*xe;let ot=Cs(Math.abs(Le.v)*1.3+Math.abs(Le.x)*1.6+gt*.35);Le.l+=(ot-Le.l)*Math.min(1,xe*(ot>Le.l?14:3.2)),Le.lift+=(gt*.1*Le.g-Le.lift)*Math.min(1,xe*5)});let Ee=Ge.near*W*Cs((Ge.x-600)/900,-1,1)*.05,dt=Ge.near*W*Cs((Ge.y-330)/700,-1,1)*.034,je=ae*W,at=(Le,mt,U,bt,gt)=>{Re[mt]+=((U-Re[Le])*bt*bt-2*gt*bt*Re[mt])*xe,Re[Le]+=Re[mt]*xe};at("yaw","vy",Ee+je*.007*Math.sin($e*.31),4.2,.62),at("pitch","vp",dt+je*.006*Math.sin($e*.23+1),4.2,.62),at("roll","vr",-Ee*.25+je*.003*Math.sin($e*.19+2),3.4,.6),Ge.vx*=Math.exp(-xe*9),Ge.vy*=Math.exp(-xe*9),o.wind.value.x+=(Ge.vx*.05*Ce-o.wind.value.x*1.2)*xe,o.wind.value.y+=(-Ge.vy*.05*Ce-o.wind.value.y*1.2)*xe}return{S:r,u:o,glass:H,GLASS:Ie,M:Ge,wave:Qe,bake:c,head:Re,plate:l,dust:xe=>{Be.material.uniforms.scale.value=xe},nudge(xe){Re.vp+=xe},tick(xe,W){let se=W.life;$e+=xe;for(let mt=Math.max(1,Math.ceil(xe/.0085)),U=0;U<mt;U++)Ct(xe/mt,W);let ae=o.eye.value;h.forEach((mt,U)=>{let bt=mt.z+mt.lift,gt=(ae.z-bt)/ae.z;for(let At=0;At<4;At++){let Ve=hs+d[U*8+At*2]*js+mt.x,Pt=d[U*8+At*2+1]*2-1;u[U*12+At*3]=ae.x+(Ve-ae.x)*gt,u[U*12+At*3+1]=ae.y+(Pt-ae.y)*gt,u[U*12+At*3+2]=bt,A[U*8+At*2]=mt.l,A[U*8+At*2+1]=Cs(mt.v*1.6,-1,1)}}),m.attributes.position.needsUpdate=m.attributes.lit.needsUpdate=!0,o.turn.value.set(Re.yaw,Re.pitch,Re.roll);let Ce=.5-.5*Math.cos($e*2*Math.PI/4.6);o.air.value.set(se*.0035*Ce,se*.0075*Ce),o.life.value=se,o.time.value=$e;let Ee=$e*2*Math.PI/88,dt=Ge.near*W.calm*Cs((Ge.x-600)/900,-1,1),je=Ge.near*W.calm*Cs((Ge.y-330)/700,-1,1);o.sunAt.value.set(ih(905)+.05*Math.sin(Ee*.7)*se,ff(312)+.07*Math.sin(Ee)*se,.19);let at=o.sun.value,Le=Math.min(1,xe*2.2);at.x+=(.62+se*(.3*Math.sin(Ee*2.3)+.75*dt)-at.x)*Le,at.y+=(.42+se*(.22*Math.sin(Ee*1.7+.6)-.45*je)-at.y)*Le,at.z=.66},rest(){$e=0,h.forEach(xe=>{xe.x=xe.v=xe.l=xe.lift=0});for(let xe in Re)Re[xe]=0;st.length=0},busy:()=>st.length>0}}var Ra=["engineer","researcher","powerlifter"],Ir=(i,e,t)=>i+(e-i)*t,Tn=(i,e,t)=>new L(i,e,t),Yi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bn=(i,e,t)=>{let n=Yi((t-i)/(e-i));return n*n*(3-2*n)},sh=0,Cm=0,Dm=i=>(i-sh>.25&&(Cm+=i-sh-.016),sh=Math.max(sh,i),i-Cm),us=()=>Dm(performance.now()/1e3),sy=(i,e,t,n,s,r)=>{let a=r*r*r,o=a*r,l=o*r;return i+e*s*(r-6*a+8*o-3*l)+(t-i)*(10*a-15*o+6*l)+n*s*(-4*a+7*o-3*l)},ry=(i,e,t,n,s)=>{let r=1-s;return i.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(n,s*s*s)},rh=(i,e)=>new yn().setFromRotationMatrix(new Ht().lookAt(i,e,Tn(0,1,0))),ay=Tn(1,1,1),df=2,Rs=.6,Pm=(i,e)=>[(590+i/5-571)/256,(256-(140+e/5))/256],oy=[[[340,270],[420,253],[500,261],[566,288],[586,314],[560,365],[510,430],[455,472],[390,488],[325,478],[303,440],[306,360],[320,295]],[[650,326],[662,290],[700,256],[760,238],[810,240],[818,262],[795,330],[760,395],[715,442],[674,458],[656,420],[645,370]]],ly=1.75,cy=7e6,pf=[1,.82,.66,.52],hy=2,Rm={wide:.48,tall:.6},mf=900/620,gf=[[0,"#FFC46B"],[24,"#FFF3E6"],[7,"#FF7A33"],[13,"#F0357F"],[26,"#C42848"],[4,"#FF5C4D"],[20,"#FFC46B"],[10,"#FFF3E6"],[29,"#F0357F"],[16,"#FF7A33"]],oh=100/gf.length,uy="linear-gradient("+gf.map(([,i],e)=>`${i} ${e*oh}% ${(e+1)*oh}%`).join()+")",ah=(i,e)=>({opacity:1,clipPath:`polygon(${gf.flatMap(([t],n)=>[`${i+t}% ${n*oh}%`,`${i+t}% ${(n+1)*oh+.1}%`]).join()},${e}% 100%,${e}% 0%)`});async function VS(i){let e=new Lc({canvas:i.canvas,antialias:!0,powerPreference:"high-performance"}),t={};e.debug.checkShaderErrors=!1;try{return await fy(e,t,i)}catch(n){throw t.kill?.(),e.getContext().isContextLost()||e.forceContextLoss(),n}}async function fy(i,e,{canvas:t,veil:n,hub:s,nodes:r,base:a,still:o,fine:l,onLost:c,first:h}){let f=new AbortController,u=(D,te,X)=>D.addEventListener(te,X,{signal:f.signal}),d=!1,g=!1,A=0,p=()=>{},m=()=>n.getAnimations().forEach(D=>D.cancel()),x=e.kill=()=>{d||(d=!0,A++,f.abort(),m(),p(),i.dispose())};u(t,"webglcontextlost",()=>{x(),g&&c()});let b=async D=>{let te=await new mo().loadAsync(a+D+".webp"+(D==="portrait"?"":"?v=4bad3eab"));return/-[mz]$/.test(D)||(te.colorSpace=gn),te.anisotropy=8,te},[_,E,T,...v]=await Promise.all(["portrait","portrait-m","portrait-z",...uf].map(b)),M=async()=>{if(await new Promise(D=>setTimeout(D,0)),d)throw new Error("WebGL context lost while loading")};await M();let O=Object.fromEntries(uf.map((D,te)=>[D,v[te]])),R=1,N=1,V=1,J=()=>R<=860,S=new qn(35,1,.01,500),G=new qn(35,1,.01,500),j=new ze,K=new di;K.background=new Tt(Dr.paper),K.fog=new Za(Dr.paper,8,30);let ge=(D,te,X=4)=>{let tt=new Pn(D,te,{samples:X});return tt.texture.colorSpace=gn,tt},ee=ge(900,620),he=ge(4,4,2),ve=Object.fromEntries(Ra.map(D=>{let te=ge(4,4),X=te.texture;return X.generateMipmaps=!0,X.minFilter=ei,[D,te]})),Be={};for(let[D,te]of wm(O))Be[D]=te(),K.add(Be[D].g),await M();for(let D of[_,E,...v])i.initTexture(D),await M();let nt=oy.map(D=>new ur([...D,D[0]].map(te=>new ze(...Pm(...te)))).getPoints(60)),H=Em({tex:_,mask:E,relief:T.image,shapes:nt,paper:Dr.paper}),Ie=H.S;H.bake(i);let Ge=H.glass.map(({geo:D,box:[te,X,tt,Je]},Vt)=>{let ht=X-te,It=Je-tt,rn=new Et({transparent:!0,side:fn,uniforms:{...H.u,A:{value:null},B:{value:null},mixv:{value:0},on:{value:0},gleam:{value:-9},ex:{value:new ze(1,1)},gain:{value:0},side:{value:Vt?.42:0},shift:{value:new ze},flown:{value:0},map:{value:he.texture},pre:{value:ee.texture},go:{value:0},bb:{value:new Rt(te-ht*.02,tt-It*.02,ht*1.04,It*1.04)},res:{value:new ze(1,1)},thru:{value:0},a:{value:new Rt},b:{value:new Rt},f:{value:new Rt(1,1,1,1)}},vertexShader:H.GLASS,fragmentShader:`varying vec2 p;varying vec3 r,w;uniform sampler2D A,B,map,pre,t;uniform vec4 bb,a,b,f;uniform vec2 res,shift,ex;uniform vec3 sun;uniform float mixv,on,gain,side,flown,go,thru,life,gleam;
      // a room behind dark glass is never brighter than the sunlit skin beside it; on the flight it comes up to its own light
      vec3 tone(vec3 c,float e){ c*=mix(e,1.,flown); float l=dot(c,vec3(.3,.6,.1)); return mix(mix(vec3(l),c,1.25)/(1.+max(0.,l-.34)*1.3),c,flown); }
      float h(float n){return fract(sin(n*91.7+13.1)*4375.5);}
      vec3 seen(vec2 q){ vec2 d=q-b.xy, uv=clamp((q-bb.xy)/bb.zw+shift,.004,.996); float row=h(floor(p.y*52.)), e=smoothstep(0.,.35,mixv*1.35-row), g=smoothstep(0.,.35,go*1.35-row); vec3 c=vec3(0.);
        if(g<1.){ if(e<1.) c+=tone(texture2D(A,uv).rgb,ex.x)*(1.-e); if(e>0.) c+=tone(texture2D(B,uv).rgb,ex.y)*e; }
        if(g>0.){ float s=smoothstep(0.,.14,thru*1.14-row); vec3 z=vec3(0.); if(s<1.) z+=texture2D(pre,(a.xy+d*f.xy-bb.xy)/bb.zw+shift*(1.-thru)).rgb*(1.-s); z=tone(z,ex.y); if(s>0.) z+=texture2D(map,(gl_FragCoord.xy+(a.zw+d*f.zw-p)*b.zw)/res).rgb*s; c=mix(c,z,g); } return c; }
      void main(){ vec2 n=r.xy; float q=r.z; vec3 glass=texture2D(t,vec2((p.x-(${hs.toFixed(5)}))/${js.toFixed(3)},p.y/2.+.5)).rgb, V=normalize(cameraPosition-w);
        vec2 lean=V.xy/max(.25,V.z); float wall=smoothstep(.985,1.015,q-dot(n,lean)*.17); vec2 bend=-n*bb.zw*(.055*pow(q,8.)+wall*.20);
        float split=.14*(1.-wall*.85); vec3 room=vec3(seen(p+bend*(1.-split)).r,seen(p+bend).g,seen(p+bend*(1.+split)).b);
        float x=clamp((p.x-bb.x)/bb.z*.72+(bb.y+bb.w-p.y)/bb.w*.28,0.,1.), open=smoothstep(0.,.32,on*1.32-x), front=(on*1.32-x-.10)/.13; // the sun slides across the black glass and the room wakes behind it
        vec3 dim=glass*.97+room*vec3(.012,.007,.010), awake=room*1.04+glass*.10, c=mix(glass,mix(dim,awake,open),gain);
        c*=1.-gain*open*.60*smoothstep(.74,1.,q)*clamp(n.y*.75+.42,0.,1.)*(1.-.5*flown); // the frame's shadow on the glass
        // what the glass mirrors: the low sun as a streak, a soft sky; the surface is a little domed
        vec3 N=normalize(vec3(n*q*q*.30+vec2(side*.55,.02),1.)), L=normalize(sun), O=reflect(-V,N); float s=max(0.,dot(O,normalize(L+vec3(-.25,.05,.55)))), fr=pow(1.-max(0.,dot(N,V)),3.);
        c+=life*(vec3(1.,.86,.70)*(pow(s,420.)*(.15+1.15*open)+pow(s,60.)*(.003+.142*open))+vec3(1.,.45,.62)*(fr*.35+smoothstep(.10,.55,O.y)*.05)*(.015+.505*open)); // closed, the glass is black: what it mirrors then is next to nothing
        float st=exp(-pow((x-gleam)/.032,2.))+.35*exp(-pow((x-gleam+.085)/.011,2.))+1.1*exp(-front*front)*on*(1.-on)*4.*(1.-flown); c+=life*mix(vec3(1.,.42,.16),vec3(1.,.86,.62),min(1.,st))*st*.72*(.55+.45*(1.-q*q));
        c=mix(c,c*vec3(1.,.74,.76)+vec3(.20,.07,.08),wall*.7*gain); // the side wall
        float line=smoothstep(.945,.972,q)*(1.-smoothstep(.985,1.,q)); c+=gain*line*vec3(1.,.72,.62)*(.10+.75*pow(max(0.,dot(n,normalize(L.xy))),3.))*(.06+.94*open);
        gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),Xt=new zt(D,rn);return Xt.frustumCulled=!1,Xt.renderOrder=2,Ie.add(Xt),rn}),st=new di,Re=new zt(new Jt(2,2),new Et({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},rim:{value:0},tear:{value:0},asp:{value:1}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float k,rim,asp,tear;float h(float n){return fract(sin(n*91.7+3.1)*4375.5);}void main(){ float row=floor(v.y*17.+3.*h(floor(v.y*5.))), g=h(row+floor(tear*3.)*7.); if(tear>0.&&g>.45&&abs(v.x)>1.-tear*.42*(g-.45)/.55-.05*tear*sign(v.x)*h(row+9.)){ float c=h(row*1.7)*4.; vec3 b=c<1.?vec3(.92,.036,.21):c<2.?vec3(1.,.195,.033):c<3.?vec3(1.,.55,.147):vec3(.10,.012,.045); gl_FragColor=vec4(b,1.);
#include <colorspace_fragment>
 return; } float d=length(v*vec2(.86,1.)), s=(v.x*.8+v.y*.6-(1.-rim)*2.6+1.1)/.42, streak=exp(-s*s), a=k*(.35+.65*streak)+rim*smoothstep(.95,1.45,d)*.45; gl_FragColor=vec4(mix(vec3(1.,.62,.50),vec3(1.,.95,.86),streak),clamp(a,0.,1.));
#include <colorspace_fragment>
}`}));Re.frustumCulled=!1,st.add(Re);let $e=Tn(...Pm(440,372),0),it=null,Qe="engineer",Ct=null,xe=null,W=0,se=0,ae=0,Ce=0,Ee=0,dt=0,je=0,at=1,Le=us(),mt=0,U=null,bt=-9,gt=4,At=us(),Ve=!1,Pt=0,ot=null,vt=null,P=1,y=0,ie=0,Pe=0,_e=null,Xe=0,Ze={engineer:.95,researcher:.36,powerlifter:.5},me=[.15,.23],ue=[0,1].map(()=>({cur:"engineer",next:null,k:0,on:0})),Fe={engineer:0,researcher:11,powerlifter:0},F=!1,ye=0,le="engineer",qe=0,Ne=0,De=null,pt=0,Nt=0,Te={in:0,inV:0,back:0,backV:0},rt={x:0,y:0,sx:0,sy:0},Lt=D=>{let te=J()?Be[D].phone:Be[D].cam,X=Tn(...te[0]),tt=Tn(...te[1]),Je=R*.47/N,Vt=Be[D].fit,ht=!J()&&Vt>Je?Math.min(Be[D].wide||90,360/Math.PI*Math.atan(Math.tan(te[2]*Math.PI/360)*Vt/Je)):te[2];return{pos:X,q:rh(X,tt),fov:ht}},He=()=>{gt=4,At=us()},C=D=>{for(let te of Ra)Be[te].g.visible=te===D};function pe(){C(it||Qe),He()}p=()=>{let D=U;U=null,D?.()};let ne=()=>Ct||xe,Ue=()=>{let D=se!==W?Math.min(1,Math.sqrt(21e5/(j.x*j.y))):0;he.setSize(Math.max(4,Math.round(j.x*D)),Math.max(4,Math.round(j.y*D)))};function ft(){se=W,bt=us();let D=Ce;Ce=0,o||(se?Te.inV+=D*df*.5/(1-Rs):(Te.backV-=D*9,H.wave(.75),H.nudge(-.1))),!se&&it&&(Fe[it]=Math.max(0,us()-Le),le=it,qe=Ne,De=null,ue.forEach(te=>{te.cur=it,te.next=null,te.k=0}),Qe=it,it=null),Ue(),pe(),p()}function Me(D){it=D,D&&(Qe=D),W=D?1:0,Ce=0,Pe=D?1:0,Te.in=Te.inV=Te.back=Te.backV=0,Le=bt=us(),se=W,se||(it=null),Ue(),pe(),p()}function kt(D,te){return p(),W=D,ae=se,Ee=D&&!se?.16:Ce,dt=D?.34:-.42,je=us(),at=te,o||se===D?(ft(),Promise.resolve()):(D&&H.wave(-.55),Ue(),He(),new Promise(X=>{U=X}))}let ct={async open(D){let te=++A;if(m(),!(!k&&(await Promise.race([re,new Promise(X=>setTimeout(X,1200))]),te!==A||d)))return it!==D&&(Le=us(),Pe=0),it=Qe=D,pe(),kt(1,mt++?1.45:2)},close(){return A++,m(),it?kt(0,1.25):Promise.resolve()},set(D){A++,m(),Me(D)},async swap(D,te){let X=++A;if(m(),o){Me(D),te();return}n.style.background=uy;try{await n.animate([ah(-30,-40),ah(100,-40)],{duration:230,easing:"cubic-bezier(.45,0,.7,1)",fill:"forwards"}).finished}catch{return}X!==A||d||(m(),Me(D),te(),n.animate([ah(-30,140),ah(100,140)],{duration:300,easing:"cubic-bezier(.3,0,.5,1)"}))},cancel(){A++,m()},still(D){o=D,D&&(rt.x=rt.y=rt.sx=rt.sy=0,H.rest(),Pt=0,y=ie=0,Te.in=Te.inV=Te.back=Te.backV=0,se!==W&&Me(W?it:null)),He()},rest(D){Ve&&!D&&He(),Ve=D},flying:()=>se!==W,skip(){se!==W&&(je=-99)},state:()=>({area:it,shown:Qe,p:se,target:W,ratio:V,q:wt,warm:k,cover:w,world:it||(ne()===Qe?Qe:null),eyes:ue.map(D=>D.next||D.cur),life:Pt,portal:[he.width,he.height]}),freeze(D){se=W=ae=D,Pe=1,He()}},et=Tn(0,0,4),xt=Tn(0,0,4);function Ut(D){let te=R/N,X=J()?Tn(.16,.13,0):Tn(.06,.28,0);et.copy(X);let tt=Math.min(R/1.22,N*.3447,N>520?(N*.5-172)/.81:1e9);et.z=J()?N/2/Math.tan(35*Math.PI/360)/tt:3.98,H.u.eye.value.copy(et),xt.copy(et);let Je=1-Math.exp(-D*4);rt.sx+=(rt.x-rt.sx)*Je,rt.sy+=(rt.y-rt.sy)*Je;let Vt=(Yt,en,dn,Wn,Fi)=>{for(let Zt=0,an=Math.max(1,Math.ceil(D/.01)),pn=D/an;Zt<an;Zt++)en+=((dn-Yt)*Wn*Wn-2*Fi*Wn*en)*pn,Yt+=en*pn;return[Yt,en]};[y,ie]=Vt(y,ie,!it&&!o&&(ne()||_e!==null)?1:0,5.2,.72),[Te.in,Te.inV]=Vt(Te.in,Te.inV,0,7.5,.52),[Te.back,Te.backV]=Vt(Te.back,Te.backV,0,6.8,.5);let ht=1-bn(0,.3,se);xt.x+=(rt.sx*.2+Pt*.03*Math.sin(ye*.27))*ht,xt.y-=(rt.sy*.1+Pt*.016*Math.sin(ye*.21+1))*ht,xt.lerp($e,y*.05),xt.z+=Te.back;let It=Yi(se),rn=rh(xt,X.clone().lerp($e,y*.05)),Xt=xt,_t=rn,tn=35,yt=!1,Qt=0;if(it&&It>0){let Yt=Lt(it);if(It<Rs){let en=It/Rs,dn=.8*en+.2*en**6;Xt=ry(xt,Tn(Ir(xt.x,$e.x,.55)-.55,$e.y-.36,Ir(xt.z,0,.52)),$e.clone().add(Tn(-.03,-.01,.62)),$e.clone().setZ(.012),dn);let Wn=rh(Xt,$e.clone().setZ(Math.min(-.02,Xt.z-.6)).lerp($e,1-bn(.55,.95,dn)));_t=rn.clone().slerp(Wn,bn(0,.55,dn)).slerp(new yn,bn(.62,1,dn)),_t.multiply(new yn().setFromAxisAngle(Tn(0,0,1),-.075*Math.sin(Math.PI*bn(.05,1,dn)))),tn=Ir(35,Yt.fov,bn(.15,1,dn))}else{let en=(It-Rs)/(1-Rs),dn=.8,Wn=.5,Fi=en*(dn+en*(3-2*dn-Wn+en*(dn+Wn-2)));Xt=Yt.pos.clone().add(Tn(0,-.35*Te.in,df*(1-Fi)-Te.in).applyQuaternion(Yt.q)),_t=Yt.q.clone().multiply(new yn().setFromAxisAngle(Tn(1,0,0),-.05*Te.in)),tn=Yt.fov+Math.sin(Math.PI*en)*(J()?3:9),yt=!0,Qt=bn(.2,1,en)}l&&!o&&yt&&(Xt=Xt.clone().add(Tn(rt.sx*.22,-rt.sy*.1,0).multiplyScalar(bn(.9,1,It)).applyQuaternion(_t)))}return S.position.copy(Xt),S.quaternion.copy(_t),S.fov=tn,S.aspect=te,S.near=yt?.15:.004,Qt>0?J()?S.setViewOffset(R,N,0,N*.27*Qt,R,N):S.setViewOffset(R,N,R*.255*Qt,0,R,N):S.clearViewOffset(),S.updateProjectionMatrix(),S.updateMatrixWorld(!0),{e:It,inside:yt}}let qt=D=>{K.background.set(D.bg),K.fog.color.set(D.bg),[K.fog.near,K.fog.far]=D.fog||[50,90]},Dt=(D,te)=>{i.setRenderTarget(D),i.render(K,te),i.setRenderTarget(null)};function z(D,te=1){let X=1.7*te,tt=Yi((S.position.x-et.x)*X,-.7,.7),Je=Yi((S.position.y-et.y)*X,-.35,.35);G.clearViewOffset(),G.position.set(...D.pre[0]),G.position.x+=tt,G.position.y+=Je,G.quaternion.copy(rh(G.position,Tn(...D.pre[1]))),G.fov=D.pre[2],G.aspect=mf,G.near=.15,G.updateProjectionMatrix(),G.updateMatrixWorld(!0)}function fe(D,te){let X=Be[D];C(D),X.small=!1,X.span=1,X.tick(o?6:te,9,o?X.pose:D==="powerlifter"&&!F?0:Fe[D]),qt(X),z(X),Dt(ve[D],G)}function Ae(D,te){Ne+=D,te!==De&&(De=te,pt=Ne),it||(te&&te!==le?(le=te,qe=Ne):!te&&!o&&_e===null&&Ne-qe>9&&!ue[1].next&&(le=Ra[(Ra.indexOf(le)+1)%3],qe=Ne)),ue.forEach((X,tt)=>{let Je=Ne-pt>=me[tt];X.next?(X.k+=D/(te?.34:.95),X.k>=1&&(X.cur=X.next,X.next=null,X.k=0)):!it&&X.cur!==le&&(o||Ne-qe>=(te?me[tt]:tt*.3))&&(o?X.cur=le:(X.next=le,X.k=0));let Vt=it||te&&(Je||o)||_e===tt?1:0,ht=Vt-X.on,It=D/(it?.3:Vt?.46:.75);X.on=o||Math.abs(ht)<=It?Vt:X.on+Math.sign(ht)*It})}let Y=0,be=0,We=0,Oe=0,lt=0,Mt=0,wt=0,w=0,B=D=>{wt=Yi(D,0,pf.length-1),Ra.forEach(te=>Be[te].lite(wt>=hy)),Z()};function q(D){if(d||(requestAnimationFrame(q),document.hidden||!t.clientWidth))return;(t.clientWidth!==R||t.clientHeight!==N)&&Z();let te=se!==W;if(Ve&&!te||o&&gt<=0)return;let X=D?Dm(D/1e3):us();vt??=X;let tt=ne(),Je=!te&&X-At>2.5&&!H.busy();if(!it&&P<=0&&Je&&gt<=0)return;let Vt=it?Je&&X-Le>4&&!Be[it].smooth:Je&&!tt;if(X-Y<(Vt?.03:.007))return;let ht=X-Y,It=Math.min(.05,ht);if(Y=X,gt--,Mt++,!Vt&&ht<.12&&X-vt>2){if(be+=ht,++We>=(te?24:60)){let Ft=be/We;be=We=0,Ft>(te?.026:.022)?(Oe=0,wt<pf.length-1&&B(wt+1)):wt&&!te&&Ft<.0175&&++Oe>=10&&lt<2&&(lt++,Oe=0,B(wt-1))}}else be=We=0;if(te){let Ft=at?Yi((X-je)/at):1,Nn=se;se=sy(ae,Ee,W,dt,at,Ft),ht>0&&(Ce=(se-Nn)/ht),Ft>=1?(Ce=dt,ft()):W&&Ft>.84&&p()}P=Yi(P+(X-At>60&&!it?-It/3:It*2));let rn=It*P;if(ye+=rn,!o&&!it){ot??=X;let Ft=Pt;Pt=bn(.25,2.2,X-ot),!Ft&&Pt&&H.wave(1.35,[400,300])}Ae(It,tt),Pe=Yi(Pe+It/.42*(it?1:-1)),o&&(Pe=it?1:0);let Xt=it||Qe,_t=Be[Xt],tn=o?6:Math.max(0,X-Le);it&&(C(Xt),_t.small=J(),_t.span=J()?1:.47,_t.tick(o?6:X,o?9:tn-(_t.arrive||0),o?_t.pose:tn));let{e:yt,inside:Qt}=Ut(It);it&&qt(_t),(it||s.style.opacity)&&(s.style.opacity=it?1-bn(.02,.17,yt):"",s.style.setProperty("--go",it?bn(0,.22,yt).toFixed(3):0));let Yt=(yt-Rs)/.05,en=it&&!o&&te?Math.exp(-Yt*Yt):0,dn=it&&!o&&Qt?1-bn(0,.1,yt-Rs):0;Nt=it&&!o&&te?Math.max(0,1-Math.abs(yt-Rs)/.055):0,Re.material.uniforms.tear.value=Nt,H.u.tear.value.set(Nt,j.x,j.y),Re.material.uniforms.k.value=en*.38,Re.material.uniforms.rim.value=Qt?dn:1,Re.material.uniforms.asp.value=R/N;let Wn=()=>{en<.004&&dn<.004&&!Nt||(i.autoClear=!1,i.render(st,S),i.autoClear=!0)};if(H.M.near+=((o||!H.M.on?0:X-At<1.6?1:.35)-H.M.near)*(1-Math.exp(-It*2.6)),Qt||H.tick(rn,{calm:1-bn(0,.25,yt),flight:it?bn(.05,.9,yt/Rs):0,life:o?0:Pt}),Qt){if(w=te?0:o?1:bn(.45,1.05,X-bt),w){let Ft=J();if(i.setScissor(0,0,Ft?R:R*Ir(1,Rm.wide,w),N),Ft){let Nn=N*Ir(1,Rm.tall,w);i.setScissor(0,N-Nn,R,Nn)}}i.setScissorTest(w>0),i.render(K,S),i.setScissorTest(!1),Wn();return}let Fi=[...new Set(ue.flatMap(Ft=>[Ft.cur,Ft.next]))].filter(Boolean),Zt=null,an=null;Pe<1&&Fi.forEach((Ft,Nn)=>{o||(Fe[Ft]+=rn),(o||gt>0||te||(Mt+Nn)%(Math.max(Fi.length,2)*(wt?2:1))===0)&&fe(Ft,X)}),it&&(C(Xt),qt(_t),Pe<1&&Xt!=="powerlifter"&&_t.tick(o?6:X,o?9:tn-(_t.arrive||0),o?_t.pose:tn),z(_t,1-bn(.05,.3,yt)),yt<.52&&Dt(ee,G),an=[0,.4].map(Ft=>Tn(..._t.pre[1]).add(Tn(0,Ft,0))),Zt=an.map(Ft=>Ft.clone().project(G)));let pn=it?bn(.35,.52,yt):0;if(pn>0){let Ft=Lt(it);new Ht().compose(Ft.pos.clone().add(Tn(0,0,df).applyQuaternion(Ft.q)),Ft.q,ay).multiply(new Ht().makeTranslation(-$e.x,-$e.y,-$e.z)).multiply(S.matrixWorld).decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.copy(S.projectionMatrix),G.projectionMatrixInverse.copy(S.projectionMatrixInverse),G.updateMatrixWorld(!0),Dt(he,G);let un=$e.clone().project(S),Ni=$e.clone().add(Tn(.01,0,0)).project(S).sub(un).x*100,Ds=$e.clone().add(Tn(0,.01,0)).project(S).sub(un).y*100,[zo,Im]=an.map(Br=>{let Ui=Br.clone().project(G);return[$e.x+(Ui.x-un.x)/Ni,$e.y+(Ui.y-un.y)/Ds]});Ge.forEach(({uniforms:Br})=>{let Ui=Br.bb.value,[vf,lh,Bm]=[Ui.x+(Zt[0].x+1)/2*Ui.z,Ui.y+(Zt[0].y+1)/2*Ui.w,Ui.y+(Zt[1].y+1)/2*Ui.w],ch=Bm-lh,hh=Im[1]-zo[1],ko=ch**(1-pn)*hh**pn,Af=Ui.z/Ui.w/mf;Br.a.value.set(vf,lh,...zo),Br.b.value.set(Ir(vf,zo[0],pn),Ir(lh,zo[1],pn),Ni*j.x/2,Ds*j.y/2),Br.f.value.set(ch/ko*Af**pn,ch/ko,hh/ko*Af**(pn-1),hh/ko)})}else Ge.forEach(({uniforms:Ft})=>{Ft.a.value.set(0,0,0,0),Ft.b.value.set(0,0,0,0),Ft.f.value.set(1,1,1,1)});Ge.forEach(({uniforms:Ft},Nn)=>{let un=ue[Nn];Ft.A.value=ve[un.cur].texture,Ft.B.value=ve[un.next||un.cur].texture,Ft.mixv.value=un.k,Ft.on.value=un.on,Ft.gain.value=o?un.on:bn(.15,.8,it?1:Pt),Ft.ex.value.set(Ze[un.cur],Ze[it||un.next||un.cur]);{let Ni=ot===null?-1:X-ot-1.05-Nn*.1;Ft.gleam.value=o||it||Ni<0?-9:-.12+Ni%23/.5}Ft.go.value=Pe,Ft.thru.value=pn,Ft.flown.value=bn(.1,.5,yt),Ft.shift.value.x=(Nn?-.03:.03)*(1-bn(.05,.3,yt))});let er=bn(.24,.56,yt);H.u.smear.value.set(($e.x-hs)/js,$e.y/2+.5,te?Math.min(.16,Math.abs(Ce)*er*.13):0),H.dust(j.y/2/Math.tan(S.fov*Math.PI/360)),i.render(Ie,S),Wn()}function Z(){R=t.clientWidth||innerWidth,N=t.clientHeight||innerHeight;let D=Math.min(devicePixelRatio,ly,Math.sqrt(cy/(R*N)));V=Math.max(Math.min(D,.75),D*pf[wt]),i.setPixelRatio(V),i.setSize(R,N,!1),i.getDrawingBufferSize(j),Ue();let te=(J()?Math.min(R/1.22,N*.3447):N*.3984)*V,X=Math.round(Yi(te*.24*2.2,160,600));for(let tt of Ra)ve[tt].setSize(X,Math.round(X/mf));Ge.forEach(tt=>tt.uniforms.res.value.copy(j)),He()}Z();let Q=D=>{let te=Math.tan(35*Math.PI/360)*et.z,X=t.getBoundingClientRect();return new ze(et.x+((D.clientX-X.left)/R*2-1)*te*R/N,et.y-((D.clientY-X.top)/N*2-1)*te)},oe=D=>{let te=nt.findIndex(X=>{let tt=!1;for(let Je=0,Vt=X.length-1;Je<X.length;Vt=Je++)X[Je].y>D.y!=X[Vt].y>D.y&&D.x<(X[Vt].x-X[Je].x)*(D.y-X[Je].y)/(X[Vt].y-X[Je].y)+X[Je].x&&(tt=!tt);return tt});return te<0?null:te},de=D=>ue[D].next||ue[D].cur,ce=D=>{if(D===_e)return;_e=D,s.style.cursor=D===null?"":"pointer";let te=D===null?null:de(D);r.forEach(X=>{let tt=X.dataset.area===te;tt!==X.classList.contains("wake")&&(X.classList.toggle("wake",tt),X.dispatchEvent(new CustomEvent("lens",{detail:tt})))}),He()};if(u(s,"click",D=>{if(it||se!==W||D.target.closest("a"))return;let te=Q(D),X=oe(te);if(X!==null){let tt=de(X);ce(null),location.hash=tt}else o||(H.wave(.8,[(te.x-hs)*Ps,(1-te.y)*Ps]),He())}),r.forEach(D=>{let te=D.dataset.area,X=()=>{D.matches(":focus-visible")&&(xe=te),He()};u(D,"pointerenter",()=>{Ct=te,He()}),u(D,"pointerleave",()=>{Ct===te&&(Ct=null),He()}),u(D,"focus",X),u(D,"blur",()=>{xe===te&&(xe=null),He()}),l&&D.matches(":hover")&&(Ct=te),D===document.activeElement&&X()}),l){let D=null;u(window,"pointermove",te=>{if(it||se!==W)D=null,ce(null);else{let X=Q(te),tt=H.M,Je=te.target.closest?.("a");ce(Je?null:oe(X)),D&&!o&&(tt.vx=Yi(tt.vx+(X.x-D.x)*5,-1.4,1.4),tt.vy=Yi(tt.vy+(X.y-D.y)*-5,-1.4,1.4)),D=X,tt.on=!Je,tt.x=(X.x-hs)*Ps,tt.y=(1-X.y)*Ps}o||(rt.x=te.clientX/innerWidth*2-1,rt.y=te.clientY/innerHeight*2-1,At=us())}),u(document.documentElement,"pointerleave",()=>{D=null,rt.x=rt.y=0,H.M.on=!1,ce(null)})}let Se=async(D,...te)=>{i.setRenderTarget(D);let X=te.map(tt=>i.compileAsync(tt,S));if(i.setRenderTarget(null),await Promise.all(X),d)throw new Error("WebGL context lost while compiling")},Ye=()=>Se(null,Ie,st),I=()=>Se(ve.engineer,K),$=()=>Se(null,K),k=!1;h?await $():(await Ye(),await I());let re=(async()=>{h?(await Ye(),await I()):await $(),k=!0})().catch(()=>{});pe(),q(),g=!0;let we=()=>new Promise(D=>(window.requestIdleCallback||(te=>setTimeout(te,60)))(D)),ke=Be.powerlifter;return(async()=>{await we();let D={};await Promise.all(ke.later.map(async te=>{D[te]=await b(te)}));for(let te in D){do await we();while(se!==W&&!d);if(d)return;i.initTexture(D[te])}ke.arrived(D),await I(),await $(),F=!0,Fe.powerlifter=0,He()})().catch(D=>console.warn("The gym story is off:",D?.message||"a picture did not load")),ct}export{VS as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
