var nd=0,Wh=1,id=2;var xo=1,sd=2,ca=3,Qs=0,ei=1,fn=2,Ar=0,ha=1,ua=2,Xh=3,Qh=4,xr=5;var _r=100,rd=101,ad=102,Yl=103,od=104,ld=200,bs=201,cd=202,hd=203,qh=204,_o=205,ud=206,fd=207,dd=208,pd=209,md=210,gd=211,vd=212,Ad=213,xd=214,Al=0,xl=1,_l=2,Kr=3,yl=4,Ml=5,wl=6,Sl=7,Yh=0,_d=1,yd=2,is=0,Zh=1,Jh=2,$h=3,Kh=4,jh=5,eu=6,tu=7;var nu=300,yr=301,fa=302,Zl=303,Jl=304,ks=1e3,$i=1001,cr=1002,On=1003,Md=1004;var yo=1005;var Cn=1006,$l=1007;var ti=1008;var xi=1009,iu=1010,su=1011,da=1012,Kl=1013,_i=1014,Di=1015,Wi=1016,jl=1017,ec=1018,Mr=1020,ru=35902,au=35899,ou=1021,lu=1022,Xi=1023,_s=1026,Es=1027,pa=1028,tc=1029,qs=1030,nc=1031;var ic=1033,Mo=33776,wo=33777,So=33778,bo=33779,sc=35840,rc=35841,ac=35842,oc=35843,lc=36196,cc=37492,hc=37496,uc=37488,fc=37489,Eo=37490,dc=37491,pc=37808,mc=37809,gc=37810,vc=37811,Ac=37812,xc=37813,_c=37814,yc=37815,Mc=37816,wc=37817,Sc=37818,bc=37819,Ec=37820,Tc=37821,Cc=36492,Pc=36494,Rc=36495,Dc=36283,Ic=36284,To=36285,Bc=36286;var Xa=2300,bl=2301,ml=2302,Lh=2303,Fh=2400,Nh=2401,Uh=2402;var wd=3200;var cu=0,Sd=1,Ts="",mn="srgb",Qa="srgb-linear",qa="linear",hn="srgb";var gl=7680;var bd=519,Ed=512,Td=513,Cd=514,Co=515,Pd=516,Rd=517,hu=518,uu=519,Dd=35044,Ys=35048;var fu="300 es",Pi=2e3,Ya=2001;function zm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=jr("canvas");return i.style.display="block",i}var wf={},ea=null;function du(...i){let e="THREE."+i.shift();ea?ea("log",e,...i):console.log(e,...i)}function Bd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=Bd(i);let e="THREE."+i.shift();if(ea)ea("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Gt(...i){i=Bd(i);let e="THREE."+i.shift();if(ea)ea("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ka(...i){let e=i.join(" ");e in wf||(wf[e]=!0,Ot(...i))}function Ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fd={[Al]:Al,[_l]:wl,[yl]:yl,[Kr]:Ml,[xl]:xl,[wl]:_l,[Sl]:Sl,[Ml]:Kr},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,Ga=Math.PI/180,ta=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function Gm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vm(i,e,t){return i!==e?(t-i)/(e-i):0}function Va(i,e,t){return(1-t)*i+t*e}function Hm(i,e,t,n){return Va(i,e,1-Math.exp(-t*n))}function Wm(i,e=1){return e-Math.abs(pu(i,e*2)-e)}function Xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ym(i,e){return i+Math.random()*(e-i)}function Zm(i){return i*(.5-Math.random())}function Jm(i){i!==void 0&&(Sf=i);let e=Sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $m(i){return i*Ga}function Km(i){return i*ta}function jm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function e0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(i,e){if(e.constructor===Float32Array)return i;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ud(i,e){if(e.constructor===Float32Array)return i;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bn={DEG2RAD:Ga,RAD2DEG:ta,generateUUID:wr,clamp:$t,euclideanModulo:pu,mapLinear:Gm,inverseLerp:Vm,lerp:Va,damp:Hm,pingpong:Wm,smoothstep:Xm,smootherstep:Qm,randInt:qm,randFloat:Ym,randFloatSpread:Zm,seededRandom:Jm,degToRad:$m,radToDeg:Km,isPowerOfTwo:jm,ceilPowerOfTwo:e0,floorPowerOfTwo:mu,setQuaternionFromProperEuler:t0,normalize:Ud,denormalize:Nd},ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],A=r[a+3];if(d!==A||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*A;p<0&&(u=-u,f=-f,g=-g,A=-A,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+A*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+A*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this.z=$t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this.z=$t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new F,bf=new yn,Vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],A=s[0],p=s[3],m=s[6],M=s[1],E=s[4],_=s[7],R=s[2],b=s[5],v=s[8];return r[0]=a*A+o*M+l*R,r[3]=a*p+o*E+l*b,r[6]=a*m+o*_+l*v,r[1]=c*A+h*M+d*R,r[4]=c*p+h*E+d*b,r[7]=c*m+h*_+d*v,r[2]=u*A+f*M+g*R,r[5]=u*p+f*E+g*b,r[8]=u*m+f*_+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=d*A,e[1]=(s*c-h*n)*A,e[2]=(o*n-s*a)*A,e[3]=u*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=f*A,e[7]=(n*l-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(e,t)),this}rotate(e){return ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new Vt,Ef=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n0(){let i={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===hn&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===hn&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qa]:{primaries:e,whitePoint:n,transfer:qa,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:hn,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var sn=n0();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,El=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=jr("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xs(t[n]/255)*255):t[n]=xs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i0=0,na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ph(s[a].image)):r.push(ph(s[a]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var s0=0,mh=new F,Zn=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$i,s=$i,r=Cn,a=ti,o=Xi,l=xi,c=i.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=wr(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=nu;Zn.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],A=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-A)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+A)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(f+1)/2,R=(m+1)/2,b=(h+u)/4,v=(d+A)/4,x=(g+p)/4;return E>_&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=v/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=x/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=v/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(d-A)*(d-A)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-A)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this.z=$t(this.z,e.z,t.z),this.w=$t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this.z=$t(this.z,e,t),this.w=$t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new na(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Za=class extends Zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=A,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,A=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-A*c,t[9]=-o*l,t[2]=A-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,A=c*d;t[0]=u+A*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=A+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,A=c*d;t[0]=u-A*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=A-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,A=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+A,t[1]=l*d,t[5]=A*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=A-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-A*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+A,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=A*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r0,e,a0)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ls.crossVectors(n,hi),Ls.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ls.crossVectors(n,hi)),Ls.normalize(),Wo.crossVectors(hi,Ls),s[0]=Ls.x,s[4]=Wo.x,s[8]=hi.x,s[1]=Ls.y,s[5]=Wo.y,s[9]=hi.y,s[2]=Ls.z,s[6]=Wo.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],A=n[6],p=n[10],m=n[14],M=n[3],E=n[7],_=n[11],R=n[15],b=s[0],v=s[4],x=s[8],N=s[12],P=s[1],L=s[5],z=s[9],W=s[13],y=s[2],G=s[6],q=s[10],K=s[14],fe=s[3],ee=s[7],he=s[11],ge=s[15];return r[0]=a*b+o*P+l*y+c*fe,r[4]=a*v+o*L+l*G+c*ee,r[8]=a*x+o*z+l*q+c*he,r[12]=a*N+o*W+l*K+c*ge,r[1]=h*b+d*P+u*y+f*fe,r[5]=h*v+d*L+u*G+f*ee,r[9]=h*x+d*z+u*q+f*he,r[13]=h*N+d*W+u*K+f*ge,r[2]=g*b+A*P+p*y+m*fe,r[6]=g*v+A*L+p*G+m*ee,r[10]=g*x+A*z+p*q+m*he,r[14]=g*N+A*W+p*K+m*ge,r[3]=M*b+E*P+_*y+R*fe,r[7]=M*v+E*L+_*G+R*ee,r[11]=M*x+E*z+_*q+R*he,r[15]=M*N+E*W+_*K+R*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],A=e[7],p=e[11],m=e[15],M=l*f-c*u,E=o*f-c*d,_=o*u-l*d,R=a*f-c*h,b=a*u-l*h,v=a*d-o*h;return t*(A*M-p*E+m*_)-n*(g*M-p*R+m*b)+s*(g*E-A*R+m*v)-r*(g*_-A*b+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],A=e[13],p=e[14],m=e[15],M=t*o-n*a,E=t*l-s*a,_=t*c-r*a,R=n*l-s*o,b=n*c-r*o,v=s*c-r*l,x=h*A-d*g,N=h*p-u*g,P=h*m-f*g,L=d*p-u*A,z=d*m-f*A,W=u*m-f*p,y=M*W-E*z+_*L+R*P-b*N+v*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/y;return e[0]=(o*W-l*z+c*L)*G,e[1]=(s*z-n*W-r*L)*G,e[2]=(A*v-p*b+m*R)*G,e[3]=(u*b-d*v-f*R)*G,e[4]=(l*P-a*W-c*N)*G,e[5]=(t*W-s*P+r*N)*G,e[6]=(p*_-g*v-m*E)*G,e[7]=(h*v-u*_+f*E)*G,e[8]=(a*z-o*P+c*x)*G,e[9]=(n*P-t*z-r*x)*G,e[10]=(g*b-A*_+m*M)*G,e[11]=(d*_-h*b-f*M)*G,e[12]=(o*N-a*L-l*x)*G,e[13]=(t*L-n*N+s*x)*G,e[14]=(A*E-g*R-p*M)*G,e[15]=(h*R-d*E+u*M)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,A=a*h,p=a*d,m=o*d,M=l*c,E=l*h,_=l*d,R=n.x,b=n.y,v=n.z;return s[0]=(1-(A+m))*R,s[1]=(f+_)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+E)*v,s[9]=(p-M)*v,s[10]=(1-(u+A))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zi.copy(this);let c=1/a,h=1/o,d=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=d,zi.elements[9]*=d,zi.elements[10]*=d,t.setFromRotationMatrix(zi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Pi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,A;if(l)g=r/(a-r),A=a*r/(a-r);else if(o===Pi)g=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Ya)g=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pi,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,A;if(l)g=1/(a-r),A=a/(a-r);else if(o===Pi)g=-2/(a-r),A=-(a+r)/(a-r);else if(o===Ya)g=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ur=new F,zi=new Wt,r0=new F(0,0,0),a0=new F(1,1,1),Ls=new F,Wo=new F,hi=new F,Cf=new Wt,Pf=new yn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o0=0,Rf=new F,Or=new yn,ps=new Wt,Xo=new F,Ba=new F,l0=new F,c0=new yn,Df=new F(1,0,0),If=new F(0,1,0),Bf=new F(0,0,1),Lf={type:"added"},h0={type:"removed"},zr={type:"childadded",child:null},gh={type:"childremoved",child:null},fi=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ri,n=new yn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Vt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Df,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Bf,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Df,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xo.copy(e):Xo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Ba,Xo,this.up):ps.lookAt(Xo,Ba,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(ps),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lf),zr.child=e,this.dispatchEvent(zr),zr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h0),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lf),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,l0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fi.DEFAULT_UP=new F(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},u0={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let p=t.getJointPose(A,n),m=this._getHandJoint(c,A);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=sn.workingColorSpace){if(e=pu(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vh(a,r,e+1/3),this.g=vh(a,r,e),this.b=vh(a,r,e-1/3)}return sn.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return sn.workingToColorSpace(qn.copy(this),e),Math.round($t(qn.r*255,0,255))*65536+Math.round($t(qn.g*255,0,255))*256+Math.round($t(qn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=mn){sn.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(Qo);let n=Va(Fs.h,Qo.h,t),s=Va(Fs.s,Qo.s,t),r=Va(Fs.l,Qo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Et;Et.NAMES=Od;var $a=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},di=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new F,ms=new F,Ah=new F,gs=new F,kr=new F,Gr=new F,Ff=new F,xh=new F,_h=new F,yh=new F,Mh=new Rt,wh=new Rt,Sh=new Rt,zs=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ki.subVectors(e,t),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ki.subVectors(s,t),ms.subVectors(n,t),Ah.subVectors(e,t);let a=ki.dot(ki),o=ki.dot(ms),l=ki.dot(Ah),c=ms.dot(ms),h=ms.dot(Ah),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(a,gs.y),l.addScaledVector(o,gs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mh.setScalar(0),wh.setScalar(0),Sh.setScalar(0),Mh.fromBufferAttribute(e,t),wh.fromBufferAttribute(e,n),Sh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mh,r.x),a.addScaledVector(wh,r.y),a.addScaledVector(Sh,r.z),a}static isFrontFacing(e,t,n,s){return ki.subVectors(n,t),ms.subVectors(e,t),ki.cross(ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),ki.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;kr.subVectors(s,n),Gr.subVectors(r,n),xh.subVectors(e,n);let l=kr.dot(xh),c=Gr.dot(xh);if(l<=0&&c<=0)return t.copy(n);_h.subVectors(e,s);let h=kr.dot(_h),d=Gr.dot(_h);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(kr,a);yh.subVectors(e,r);let f=kr.dot(yh),g=Gr.dot(yh);if(g>=0&&f<=g)return t.copy(r);let A=f*c-l*g;if(A<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Gr,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Ff.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Ff,o);let m=1/(p+A+u);return a=A*m,o=u*m,t.copy(n).addScaledVector(kr,a).addScaledVector(Gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ji=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gi):Gi.fromBufferAttribute(r,a),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),Yo.subVectors(this.max,La),Vr.subVectors(e.a,La),Hr.subVectors(e.b,La),Wr.subVectors(e.c,La),Ns.subVectors(Hr,Vr),Us.subVectors(Wr,Hr),sr.subVectors(Vr,Wr);let t=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-sr.z,sr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,sr.z,0,-sr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-sr.y,sr.x,0];return!bh(t,Vr,Hr,Wr,Yo)||(t=[1,0,0,0,1,0,0,0,1],!bh(t,Vr,Hr,Wr,Yo))?!1:(Zo.crossVectors(Ns,Us),t=[Zo.x,Zo.y,Zo.z],bh(t,Vr,Hr,Wr,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new F,new F,new F,new F,new F,new F,new F,new F],Gi=new F,qo=new ji,Vr=new F,Hr=new F,Wr=new F,Ns=new F,Us=new F,sr=new F,La=new F,Yo=new F,Zo=new F,rr=new F;function bh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rr.fromArray(i,r);let o=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tn=new F,Jo=new ke,f0=0,ln=class extends Ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dd,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=e!==void 0?gu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ud(e,this.array)}};var Ka=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ja=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},d0=new ji,Fa=new F,Eh=new F,ys=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(Eh)),this.expandByPoint(Fa.copy(e.center).sub(Eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p0=0,Ci=new Wt,Th=new fi,Xr=new F,ui=new ji,Na=new ji,Un=new F,nn=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zm(e)?ja:Ka)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,n){return Ci.makeTranslation(e,t,n),this.applyMatrix4(Ci),this}scale(e,t,n){return Ci.makeScale(e,t,n),this.applyMatrix4(Ci),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(ui.min,Na.min),ui.expandByPoint(Un),Un.addVectors(ui.max,Na.max),ui.expandByPoint(Un)):(ui.expandByPoint(Na.min),ui.expandByPoint(Na.max))}ui.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(e,c),Un.add(Xr)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let h=new F,d=new F,u=new F,f=new ke,g=new ke,A=new ke,p=new F,m=new F;function M(N,P,L){c[N]=c[P]=c[L]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,P),A.fromBufferAttribute(r,L),d.sub(h),u.sub(h),g.sub(f),A.sub(f);let z=1/(g.x*A.y-A.x*g.y);isFinite(z)&&(p.copy(d).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(z),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-A.x).multiplyScalar(z),o[N].add(p),o[P].add(p),o[L].add(p),l[N].add(m),l[P].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,P=E.length;N<P;++N){let L=E[N],z=L.start,W=L.count;for(let y=z,G=z+W;y<G;y+=3)M(e.getX(y+0),e.getX(y+1),e.getX(y+2))}let _=new F,R=new F,b=new F,v=new F;function x(N){b.fromBufferAttribute(s,N),v.copy(b);let P=o[N];_.copy(P),_.sub(b.multiplyScalar(b.dot(P))).normalize(),R.crossVectors(v,P);let z=R.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,z)}for(let N=0,P=n.count;N<P;++N)c[N]&&x(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),A=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let A=0,p=l.length;A<p;A++){o.isInterleavedBufferAttribute?f=l[A]*o.data.stride+o.offset:f=l[A]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new ln(u,h,d)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ch=new F,m0=new F,g0=new Vt,Vi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ch.subVectors(n,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g0.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v0=0,Gs=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=ha,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=_o,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var As=new F,Ph=new F,$o=new F,Ko=new F,eo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,As)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=As.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(As.copy(this.origin).addScaledVector(this.direction,t),As.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ph.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Ko.copy(this.origin).sub(Ph);let r=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=Ko.dot(this.direction),l=-Ko.dot($o),c=Ko.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let A=1/h;d*=A,u*=A,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ph).addScaledVector($o,u),f}intersectSphere(e,t){if(e.radius<0)return null;As.subVectors(e.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,As)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,A=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,_=Math.abs(l),R=Math.abs(c),b=Math.abs(h),v,x,N,P,L,z,W,y,G,q,K,fe;if(_>=R&&_>=b?(N=l,z=d,G=g,fe=m,l>=0?(v=c,x=h,P=u,L=f,W=A,y=p,q=M,K=E):(v=h,x=c,P=f,L=u,W=p,y=A,q=E,K=M)):R>=b?(N=c,z=u,G=A,fe=M,c>=0?(v=h,x=l,P=f,L=d,W=p,y=g,q=E,K=m):(v=l,x=h,P=d,L=f,W=g,y=p,q=m,K=E)):(N=h,z=f,G=p,fe=E,h>=0?(v=l,x=c,P=d,L=u,W=g,y=A,q=m,K=M):(v=c,x=l,P=u,L=d,W=A,y=g,q=M,K=m)),N===0)return null;let ee=v/N,he=x/N,ge=1/N,Be=P-ee*z,nt=L-he*z,H=W-ee*G,Ie=y-he*G,Ge=q-ee*fe,st=K-he*fe,Re=Ge*Ie-st*H,$e=Be*st-nt*Ge,it=H*nt-Ie*Be;if(s){if(Re<0||$e<0||it<0)return null}else if((Re<0||$e<0||it<0)&&(Re>0||$e>0||it>0))return null;let Qe=Re+$e+it;if(Qe===0)return null;let Ct=ge*(Re*z+$e*G+it*fe);return(Qe>0?Ct<0:Ct>0)?null:this.at(Ct/Qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nf=new Wt,ar=new eo,jo=new ys,Uf=new F,el=new F,tl=new F,nl=new F,Rh=new F,il=new F,Of=new F,sl=new F,zt=class extends fi{constructor(e=new nn,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Rh.fromBufferAttribute(d,e),a?il.addScaledVector(Rh,h):il.addScaledVector(Rh.sub(t),h))}t.add(il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(jo.containsPoint(ar.origin)===!1&&(ar.intersectSphere(jo,Uf)===null||ar.origin.distanceToSquared(Uf)>(e.far-e.near)**2))&&(Nf.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,R=E;_<R;_+=3){let b=o.getX(_),v=o.getX(_+1),x=o.getX(_+2);s=rl(this,m,e,n,c,h,d,b,v,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),A=Math.min(o.count,f.start+f.count);for(let p=g,m=A;p<m;p+=3){let M=o.getX(p),E=o.getX(p+1),_=o.getX(p+2);s=rl(this,a,e,n,c,h,d,M,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,R=E;_<R;_+=3){let b=_,v=_+1,x=_+2;s=rl(this,m,e,n,c,h,d,b,v,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),A=Math.min(l.count,f.start+f.count);for(let p=g,m=A;p<m;p+=3){let M=p,E=p+1,_=p+2;s=rl(this,a,e,n,c,h,d,M,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function A0(i,e,t,n,s,r,a,o){let l;if(e.side===ei?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Qs,o),l===null)return null;sl.copy(o),sl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sl);return c<t.near||c>t.far?null:{distance:c,point:sl.clone(),object:i}}function rl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,el),i.getVertexPosition(l,tl),i.getVertexPosition(c,nl);let h=A0(i,e,t,n,el,tl,nl,Of);if(h){let d=new F;zs.getBarycoord(Of,el,tl,nl,d),s&&(h.uv=zs.getInterpolatedAttribute(s,o,l,c,d,new ke)),r&&(h.uv1=zs.getInterpolatedAttribute(r,o,l,c,d,new ke)),a&&(h.normal=zs.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};zs.getNormal(el,tl,nl,u.normal),h.face=u,h.barycoord=d}return h}var es=class extends Zn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=On,h=On,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new Wt,zf=new Wt,al=[],kf=new ji,x0=new Wt,Ua=new zt,Oa=new ys,hr=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),kf.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Oa.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(n),e.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),zf.multiplyMatrices(n,Qr),Ua.matrixWorld=zf,Ua.raycast(e,al);for(let a=0,o=al.length;a<o;a++){let l=al[a];l.instanceId=r,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,pa,Di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},or=new ys,_0=new ke(.5,.5),ol=new F,ur=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,a=new Vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],A=r[9],p=r[10],m=r[11],M=r[12],E=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-g,R-M).normalize(),s[1].setComponents(c+a,f+h,m+g,R+M).normalize(),s[2].setComponents(c+o,f+d,m+A,R+E).normalize(),s[3].setComponents(c-o,f-d,m-A,R-E).normalize(),n)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,m-p,R-_).normalize();else if(s[4].setComponents(c-l,f-u,m-p,R-_).normalize(),t===Pi)s[5].setComponents(c+l,f+u,m+p,R+_).normalize();else if(t===Ya)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=_0.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new Wt,Pl=class i{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ur),n[s].setFromProjectionMatrix(Gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ur),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fr=class extends Gs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new Wt,Oh=new eo,ll=new ys,cl=new F,pi=class extends fi{constructor(e=new nn,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;Vf.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(Vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,A=f;g<A;g++){let p=c.getX(g);cl.fromBufferAttribute(d,p),Hf(cl,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,A=f;g<A;g++)cl.fromBufferAttribute(d,g),Hf(cl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hf(i,e,t,n,s,r,a){let o=Oh.distanceSqToPoint(i);if(o<t){let l=new F;Oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var to=class extends Zn{constructor(e=[],t=yr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mi=class extends Zn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Zn{constructor(e,t,n=_i,s,r,a,o=On,l=On,c,h=_s,d=1){if(h!==_s&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},no=class extends Hi{constructor(e,t=_i,n=yr,s,r,a=On,o=On,l,c=_s){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},io=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gi=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2));function g(A,p,m,M,E,_,R,b,v,x,N){let P=_/v,L=R/x,z=_/2,W=R/2,y=b/2,G=v+1,q=x+1,K=0,fe=0,ee=new F;for(let he=0;he<q;he++){let ge=he*L-W;for(let Be=0;Be<G;Be++){let nt=Be*P-z;ee[A]=nt*M,ee[p]=ge*E,ee[m]=y,c.push(ee.x,ee.y,ee.z),ee[A]=0,ee[p]=0,ee[m]=b>0?1:-1,h.push(ee.x,ee.y,ee.z),d.push(Be/v),d.push(1-he/x),K+=1}}for(let he=0;he<x;he++)for(let ge=0;ge<v;ge++){let Be=u+ge+G*he,nt=u+ge+G*(he+1),H=u+(ge+1)+G*(he+1),Ie=u+(ge+1)+G*he;l.push(Be,nt,Ie),l.push(nt,H,Ie),fe+=6}o.addGroup(f,fe,N),f+=fe,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ws=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,A=[],p=n/2,m=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function M(){let _=new F,R=new F,b=0,v=(t-e)/n;for(let x=0;x<=r;x++){let N=[],P=x/r,L=P*(t-e)+e;for(let z=0;z<=s;z++){let W=z/s,y=W*l+o,G=Math.sin(y),q=Math.cos(y);R.x=L*G,R.y=-P*n+p,R.z=L*q,d.push(R.x,R.y,R.z),_.set(G,v,q).normalize(),u.push(_.x,_.y,_.z),f.push(W,1-P),N.push(g++)}A.push(N)}for(let x=0;x<s;x++)for(let N=0;N<r;N++){let P=A[N][x],L=A[N+1][x],z=A[N+1][x+1],W=A[N][x+1];(e>0||N!==0)&&(h.push(P,L,W),b+=3),(t>0||N!==r-1)&&(h.push(L,z,W),b+=3)}c.addGroup(m,b,0),m+=b}function E(_){let R=g,b=new ke,v=new F,x=0,N=_===!0?e:t,P=_===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,p*P,0),u.push(0,P,0),f.push(.5,.5),g++;let L=g;for(let z=0;z<=s;z++){let y=z/s*l+o,G=Math.cos(y),q=Math.sin(y);v.x=N*q,v.y=p*P,v.z=N*G,d.push(v.x,v.y,v.z),u.push(0,P,0),b.x=G*.5+.5,b.y=q*.5*P+.5,f.push(b.x,b.y),g++}for(let z=0;z<s;z++){let W=R+z,y=L+z;_===!0?h.push(y,y+1,W):h.push(y+1,y,W),x+=3}c.addGroup(m,x,_===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class i extends ws{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ke:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Wt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sa=class extends vi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ke){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends sa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Wf=new F,Xf=new F,Dh=new vu,Ih=new vu,Bh=new vu,ra=class extends vi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xf.subVectors(s[0],s[1]).add(s[0]),c=Xf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),A=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);A<1e-4&&(A=1),g<1e-4&&(g=A),p<1e-4&&(p=A),Dh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,A,p),Ih.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,A,p),Bh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,A,p)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ih.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Bh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Dh.calc(l),Ih.calc(l),Bh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function y0(i,e){let t=1-i;return t*t*e}function M0(i,e){return 2*(1-i)*i*e}function w0(i,e){return i*i*e}function Ha(i,e,t,n){return y0(i,e)+M0(i,t)+w0(i,n)}function S0(i,e){let t=1-i;return t*t*t*e}function b0(i,e){let t=1-i;return 3*t*t*i*e}function E0(i,e){return 3*(1-i)*i*i*e}function T0(i,e){return i*i*i*e}function Wa(i,e,t,n,s){return S0(i,e)+b0(i,t)+E0(i,n)+T0(i,s)}var ro=class extends vi{constructor(e=new ke,t=new ke,n=new ke,s=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ke){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(e,s.x,r.x,a.x,o.x),Wa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends vi{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(e,s.x,r.x,a.x,o.x),Wa(e,s.y,r.y,a.y,o.y),Wa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends vi{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends vi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends vi{constructor(e=new ke,t=new ke,n=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ke){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ha(e,s.x,r.x,a.x),Ha(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends vi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ha(e,s.x,r.x,a.x),Ha(e,s.y,r.y,a.y),Ha(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pr=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Qf(o,l.x,c.x,h.x,d.x),Qf(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ke().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:ra,CubicBezierCurve:ro,CubicBezierCurve3:Dl,EllipseCurve:sa,LineCurve:ao,LineCurve3:dr,QuadraticBezierCurve:oo,QuadraticBezierCurve3:lo,SplineCurve:pr}),Bl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Il[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},co=class extends Bl{constructor(e){super(),this.type="Path",this.currentPoint=new ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ao(this.currentPoint.clone(),new ke(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new oo(this.currentPoint.clone(),new ke(e,t),new ke(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ro(this.currentPoint.clone(),new ke(e,t),new ke(n,s),new ke(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new pr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new sa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vs=class extends co{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new co().fromJSON(s))}return this}};function C0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=B0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ho(r,a,t,o,l,c,0),a}function zd(i,e,t,n,s){let r;if(s===W0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=qf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=qf(a/n|0,i[a],i[a+1],r);return r&&aa(r,r.next)&&(fo(r),r=r.next),r}function mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(aa(t,t.next)||_n(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(i,e,t,n,s,r,a){if(!i)return;!a&&r&&O0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?R0(i,n,s,r):P0(i)){e.push(l.i,i.i,c.i),fo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=D0(mr(i),e),ho(i,e,t,n,s,r,2)):a===2&&I0(i,e,t,n,s,r):ho(mr(i),e,t,n,s,r,1);break}}}function P0(i){let e=i.prev,t=i,n=i.next;if(_n(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&za(s,o,r,l,a,c,g.x,g.y)&&_n(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function R0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_n(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),A=Math.max(o,l,c),p=Math.max(h,d,u),m=zh(f,g,e,t,n),M=zh(A,p,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=m&&_&&_.z<=M;){if(E.x>=f&&E.x<=A&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&za(o,h,l,d,c,u,E.x,E.y)&&_n(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=A&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&za(o,h,l,d,c,u,_.x,_.y)&&_n(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=A&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&za(o,h,l,d,c,u,E.x,E.y)&&_n(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=A&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&za(o,h,l,d,c,u,_.x,_.y)&&_n(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function D0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!aa(n,s)&&Gd(n,t,t.next,s)&&uo(n,s)&&uo(s,n)&&(e.push(n.i,t.i,s.i),fo(t),fo(t.next),t=i=s),t=t.next}while(t!==i);return mr(t)}function I0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&G0(a,o)){let l=Vd(a,o);a=mr(a,a.next),l=mr(l,l.next),ho(a,e,t,n,s,r,0),ho(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function B0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=zd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(k0(c))}s.sort(L0);for(let r=0;r<s.length;r++)t=F0(s[r],t);return t}function L0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function F0(i,e){let t=N0(i,e);if(!t)return e;let n=Vd(t,i);return mr(n,n.next),mr(t,t.next)}function N0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(aa(i,t))return t;do{if(aa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&kd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);uo(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&U0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function U0(i,e){return _n(i.prev,i,e.prev)<0&&_n(e.next,i,i.next)<0}function O0(i,e,t,n){let s=i;do s.z===0&&(s.z=zh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z0(s)}function z0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function zh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function k0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function za(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&kd(i,e,t,n,s,r,a,o)}function G0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!V0(i,e)&&(uo(i,e)&&uo(e,i)&&H0(i,e)&&(_n(i.prev,i,e.prev)||_n(i,e.prev,e))||aa(i,e)&&_n(i.prev,i,i.next)>0&&_n(e.prev,e,e.next)>0)}function _n(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function aa(i,e){return i.x===e.x&&i.y===e.y}function Gd(i,e,t,n){let s=ul(_n(i,e,t)),r=ul(_n(i,e,n)),a=ul(_n(t,n,i)),o=ul(_n(t,n,e));return!!(s!==r&&a!==o||s===0&&hl(i,t,e)||r===0&&hl(i,n,e)||a===0&&hl(t,i,n)||o===0&&hl(t,e,n))}function hl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ul(i){return i>0?1:i<0?-1:0}function V0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return _n(i.prev,i,i.next)<0?_n(i,e,i.next)>=0&&_n(i,i.prev,e)>=0:_n(i,e,i.prev)<0||_n(i,i.next,e)<0}function H0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Vd(i,e){let t=kh(i.i,i.x,i.y),n=kh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qf(i,e,t,n){let s=kh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Gh=class{static triangulate(e,t,n=2){return C0(e,t,n)}},lr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yf(e),Zf(n,e);let a=e.length;t.forEach(Yf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Zf(n,t[l]);let o=Gh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gr=class i extends nn{constructor(e=new Vs([new ke(.5,.5),new ke(-.5,.5),new ke(-.5,-.5),new ke(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:X0,E,_=!1,R,b,v,x;if(m){E=m.getSpacedPoints(h),_=!0,u=!1;let X=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,X),b=new F,v=new F,x=new F}u||(p=0,f=0,g=0,A=0);let N=o.extractPoints(c),P=N.shape,L=N.holes;if(!lr.isClockWise(P)){P=P.reverse();for(let X=0,se=L.length;X<se;X++){let ae=L[X];lr.isClockWise(ae)&&(L[X]=ae.reverse())}}function W(X){let ae=10000000000000001e-36,Ce=X[0];for(let Te=1;Te<=X.length;Te++){let dt=Te%X.length,je=X[dt],at=je.x-Ce.x,Le=je.y-Ce.y,mt=at*at+Le*Le,O=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(Ce.x),Math.abs(Ce.y)),bt=ae*O*O;if(mt<=bt){X.splice(dt,1),Te--;continue}Ce=je}}W(P),L.forEach(W);let y=L.length,G=P;for(let X=0;X<y;X++){let se=L[X];P=P.concat(se)}function q(X,se,ae){return se||Gt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(se,ae)}let K=P.length;function fe(X,se,ae){let Ce,Te,dt,je=X.x-se.x,at=X.y-se.y,Le=ae.x-X.x,mt=ae.y-X.y,O=je*je+at*at,bt=je*mt-at*Le;if(Math.abs(bt)>Number.EPSILON){let gt=Math.sqrt(O),At=Math.sqrt(Le*Le+mt*mt),Ve=se.x-at/gt,Pt=se.y+je/gt,ot=ae.x-mt/At,vt=ae.y+Le/At,C=((ot-Ve)*mt-(vt-Pt)*Le)/(je*mt-at*Le);Ce=Ve+je*C-X.x,Te=Pt+at*C-X.y;let w=Ce*Ce+Te*Te;if(w<=2)return new ke(Ce,Te);dt=Math.sqrt(w/2)}else{let gt=!1;je>Number.EPSILON?Le>Number.EPSILON&&(gt=!0):je<-Number.EPSILON?Le<-Number.EPSILON&&(gt=!0):Math.sign(at)===Math.sign(mt)&&(gt=!0),gt?(Ce=-at,Te=je,dt=Math.sqrt(O)):(Ce=je,Te=at,dt=Math.sqrt(O/2))}return new ke(Ce/dt,Te/dt)}let ee=[];for(let X=0,se=G.length,ae=se-1,Ce=X+1;X<se;X++,ae++,Ce++)ae===se&&(ae=0),Ce===se&&(Ce=0),ee[X]=fe(G[X],G[ae],G[Ce]);let he=[],ge,Be=ee.concat();for(let X=0,se=y;X<se;X++){let ae=L[X];ge=[];for(let Ce=0,Te=ae.length,dt=Te-1,je=Ce+1;Ce<Te;Ce++,dt++,je++)dt===Te&&(dt=0),je===Te&&(je=0),ge[Ce]=fe(ae[Ce],ae[dt],ae[je]);he.push(ge),Be=Be.concat(ge)}let nt;if(p===0)nt=lr.triangulateShape(G,L);else{let X=[],se=[];for(let ae=0;ae<p;ae++){let Ce=ae/p,Te=f*Math.cos(Ce*Math.PI/2),dt=g*Math.sin(Ce*Math.PI/2)+A;for(let je=0,at=G.length;je<at;je++){let Le=q(G[je],ee[je],dt);$e(Le.x,Le.y,-Te),Ce===0&&X.push(Le)}for(let je=0,at=y;je<at;je++){let Le=L[je];ge=he[je];let mt=[];for(let O=0,bt=Le.length;O<bt;O++){let gt=q(Le[O],ge[O],dt);$e(gt.x,gt.y,-Te),Ce===0&&mt.push(gt)}Ce===0&&se.push(mt)}}nt=lr.triangulateShape(X,se)}let H=nt.length,Ie=g+A;for(let X=0;X<K;X++){let se=u?q(P[X],Be[X],Ie):P[X];_?(v.copy(R.normals[0]).multiplyScalar(se.x),b.copy(R.binormals[0]).multiplyScalar(se.y),x.copy(E[0]).add(v).add(b),$e(x.x,x.y,x.z)):$e(se.x,se.y,0)}for(let X=1;X<=h;X++)for(let se=0;se<K;se++){let ae=u?q(P[se],Be[se],Ie):P[se];_?(v.copy(R.normals[X]).multiplyScalar(ae.x),b.copy(R.binormals[X]).multiplyScalar(ae.y),x.copy(E[X]).add(v).add(b),$e(x.x,x.y,x.z)):$e(ae.x,ae.y,d/h*X)}for(let X=p-1;X>=0;X--){let se=X/p,ae=f*Math.cos(se*Math.PI/2),Ce=g*Math.sin(se*Math.PI/2)+A;for(let Te=0,dt=G.length;Te<dt;Te++){let je=q(G[Te],ee[Te],Ce);$e(je.x,je.y,d+ae)}for(let Te=0,dt=L.length;Te<dt;Te++){let je=L[Te];ge=he[Te];for(let at=0,Le=je.length;at<Le;at++){let mt=q(je[at],ge[at],Ce);_?$e(mt.x,mt.y+E[h-1].y,E[h-1].x+ae):$e(mt.x,mt.y,d+ae)}}}Ge(),st();function Ge(){let X=s.length/3;if(u){let se=0,ae=K*se;for(let Ce=0;Ce<H;Ce++){let Te=nt[Ce];it(Te[2]+ae,Te[1]+ae,Te[0]+ae)}se=h+p*2,ae=K*se;for(let Ce=0;Ce<H;Ce++){let Te=nt[Ce];it(Te[0]+ae,Te[1]+ae,Te[2]+ae)}}else{for(let se=0;se<H;se++){let ae=nt[se];it(ae[2],ae[1],ae[0])}for(let se=0;se<H;se++){let ae=nt[se];it(ae[0]+K*h,ae[1]+K*h,ae[2]+K*h)}}n.addGroup(X,s.length/3-X,0)}function st(){let X=s.length/3,se=0;Re(G,se),se+=G.length;for(let ae=0,Ce=L.length;ae<Ce;ae++){let Te=L[ae];Re(Te,se),se+=Te.length}n.addGroup(X,s.length/3-X,1)}function Re(X,se){let ae=X.length;for(;--ae>=0;){let Ce=ae,Te=ae-1;Te<0&&(Te=X.length-1);for(let dt=0,je=h+p*2;dt<je;dt++){let at=K*dt,Le=K*(dt+1),mt=se+Ce+at,O=se+Te+at,bt=se+Te+Le,gt=se+Ce+Le;Qe(mt,O,bt,gt)}}}function $e(X,se,ae){l.push(X),l.push(se),l.push(ae)}function it(X,se,ae){Ct(X),Ct(se),Ct(ae);let Ce=s.length/3,Te=M.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);xe(Te[0]),xe(Te[1]),xe(Te[2])}function Qe(X,se,ae,Ce){Ct(X),Ct(se),Ct(Ce),Ct(se),Ct(ae),Ct(Ce);let Te=s.length/3,dt=M.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);xe(dt[0]),xe(dt[1]),xe(dt[3]),xe(dt[1]),xe(dt[2]),xe(dt[3])}function Ct(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function xe(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Q0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Il[s.type]().fromJSON(s)),new i(n,e.options)}},X0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ke(r,a),new ke(o,l),new ke(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],A=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ke(a,1-l),new ke(c,1-d),new ke(u,1-g),new ke(A,1-m)]:[new ke(o,1-l),new ke(h,1-d),new ke(f,1-g),new ke(p,1-m)]}};function Q0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var po=class i extends nn{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new F,u=new ke,f=new F,g=new F,A=new F,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,A.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=A.x,f.y+=A.y,f.z+=A.z,f.normalize(),l.push(f.x,f.y,f.z),A.copy(g)}for(let M=0;M<=t;M++){let E=n+M*h*s,_=Math.sin(E),R=Math.cos(E);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*_,d.y=e[b].y,d.z=e[b].x*R,a.push(d.x,d.y,d.z),u.x=M/t,u.y=b/(e.length-1),o.push(u.x,u.y);let v=l[3*b+0]*_,x=l[3*b+1],N=l[3*b+0]*R;c.push(v,x,N)}}for(let M=0;M<t;M++)for(let E=0;E<e.length-1;E++){let _=E+M*e.length,R=_,b=_+e.length,v=_+e.length+1,x=_+1;r.push(R,b,x),r.push(v,x,b)}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("uv",new It(o,2)),this.setAttribute("normal",new It(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Kt=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],A=[],p=[];for(let m=0;m<h;m++){let M=m*u-a;for(let E=0;E<c;E++){let _=E*d-r;g.push(_,-M,0),A.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,_=M+c*(m+1),R=M+1+c*(m+1),b=M+1+c*m;f.push(E,_,b),f.push(_,R,b)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(A,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},mo=class i extends nn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new F,g=new ke;for(let A=0;A<=s;A++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let A=0;A<s;A++){let p=A*(n+1);for(let m=0;m<n;m++){let M=m+p,E=M,_=M+n+1,R=M+n+2,b=M+1;o.push(E,_,b),o.push(_,R,b)}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ts=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],g=[],A=[],p=[];for(let m=0;m<=n;m++){let M=[],E=m/n,_=a+E*o,R=e*Math.cos(_),b=Math.sqrt(e*e-R*R),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let x=0;x<=t;x++){let N=x/t,P=s+N*r;d.x=-b*Math.cos(P),d.y=R,d.z=b*Math.sin(P),g.push(d.x,d.y,d.z),u.copy(d).normalize(),A.push(u.x,u.y,u.z),p.push(N+v,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let E=h[m][M+1],_=h[m][M],R=h[m+1][M],b=h[m+1][M+1];(m!==0||a>0)&&f.push(E,_,b),(m!==n-1||l<Math.PI)&&f.push(_,R,b)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(A,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ns=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,f=new F,g=new F;for(let A=0;A<=n;A++){let p=a+A/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(A/n)}}for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let m=(s+1)*A+p-1,M=(s+1)*(A-1)+p-1,E=(s+1)*(A-1)+p,_=(s+1)*A+p;l.push(m,M,_),l.push(M,E,_)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vr=class i extends nn{constructor(e=new lo(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new ke,h=new F,d=[],u=[],f=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function A(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),M(),m()}function p(E){h=e.getPointAt(E/t,h);let _=a.normals[E],R=a.binormals[E];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,x=Math.sin(v),N=-Math.cos(v);l.x=N*_.x+x*R.x,l.y=N*_.y+x*R.y,l.z=N*_.z+x*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let _=1;_<=s;_++){let R=(s+1)*(E-1)+(_-1),b=(s+1)*E+(_-1),v=(s+1)*E+_,x=(s+1)*(E-1)+_;g.push(R,b,x),g.push(b,v,x)}}function M(){for(let E=0;E<=t;E++)for(let _=0;_<=s;_++)c.x=E/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Il[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Jf(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function Jf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function q0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Au(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}var Hd={clone:Sr,merge:Jn},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends Gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ll=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fl=class extends Gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends Gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:r=e,o=2*t-n;break;case Uh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=e,l=2*n-t;break;case Uh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),A=g*g,p=A*g,m=-u*p+2*u*A-u*g,M=(1+u)*p+(-1.5-2*u)*A+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*A+.5*g,_=f*p-f*A;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+M*a[c+R]+E*a[l+R]+_*a[d+R];return r}},Ol=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},zl=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kl=class extends Hs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),A=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*A+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let A=a[c+g],p=a[l+g],m=f*u+g*2,M=d[m],E=d[m+1],_=e*u+g*2,R=h[_],b=h[_+1],v=$0(n,t,M,R,s);r[g]=Wd(v,A,E,b,p)}return r}};function Wd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function J0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Wd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=J0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fl(e.settings)&&(n.settings={inTangents:qr(e.settings.inTangents,Array),outTangents:qr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case bl:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case Lh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fl(this.settings)&&($f(this.settings.inTangents,e),$f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fl(this.settings)&&(Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&km(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let A=t[d+g];if(A!==t[u+g]||A!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $f(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Kf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=bl;var Ws=class extends Ai{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Xa;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="color";var Vl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="number";var Hl=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Ai{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Xa;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="vector";var vl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(jf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!jf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new Xl,oa=class{constructor(e){this.manager=e!==void 0?e:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=new WeakMap,Ql=class extends oa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Yr.get(a);d===void 0&&(d=[],Yr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=jr("img");function l(){h(),t&&t(this);let d=Yr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Yr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),vl.remove(`image:${e}`);let u=Yr.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var vo=class extends oa{constructor(e){super(e)}load(e,t,n,s){let r=new Zn,a=new Ql(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var dl=new F,pl=new yn,Ji=new F,Ao=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,pl,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(dl,pl,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new F,ed=new ke,td=new ke,Yn=class extends Ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ss=class extends Ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Zr=-90,Jr=1,la=class extends fi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(Zr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new Yn(Zr,Jr,e,t);r.layers=this.layers,this.add(r);let a=new Yn(Zr,Jr,e,t);a.layers=this.layers,this.add(a);let o=new Yn(Zr,Jr,e,t);o.layers=this.layers,this.add(o);let l=new Yn(Zr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new Yn(Zr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ql=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",K0=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",j0="[^"+xu.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",_u),tg=/(WCOD+)?/.source.replace("WCOD",j0),ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),sg=new RegExp("^"+eg+tg+ng+ig+"$"),rg=["material","materials","bones","map"],Vh=class{constructor(e,t,n){let s=n||vn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=Vh;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var Hh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function yu(i,e,t,n){let s=ag(n);switch(t){case ou:return i*e;case pa:return i*e/s.components*s.byteLength;case tc:return i*e/s.components*s.byteLength;case qs:return i*e*2/s.components*s.byteLength;case nc:return i*e*2/s.components*s.byteLength;case lu:return i*e*3/s.components*s.byteLength;case Xi:return i*e*4/s.components*s.byteLength;case ic:return i*e*4/s.components*s.byteLength;case Mo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case sc:case ac:return Math.max(i,8)*Math.max(e,8)/2;case lc:case cc:case uc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hc:case Eo:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Pc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case To:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(i){switch(i){case xi:case iu:return{byteLength:1,components:1};case da:case su:case Wi:return{byteLength:2,components:1};case jl:case ec:return{byteLength:2,components:4};case _i:case Kl:case Di:return{byteLength:4,components:1};case ru:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],A=d[f];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++u,d[u]=A)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let A=d[f];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ev=`#ifdef USE_GRADIENTMAP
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
}`,tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rv=`#ifdef USE_ENVMAP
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
#endif`,av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hv=`PhysicalMaterial material;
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
#endif`,uv=`uniform sampler2D dfgLUT;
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
}`,fv=`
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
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
#endif`,pv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wv=`#if defined( USE_POINTS_UV )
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
#endif`,Sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ev=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pv=`#ifdef USE_MORPHTARGETS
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
#endif`,Rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,Uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kv=`float getShadowMask() {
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
}`,jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eA=`#ifdef USE_SKINNING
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
#endif`,tA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nA=`#ifdef USE_SKINNING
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
#endif`,iA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oA=`#ifdef USE_TRANSMISSION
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
#endif`,lA=`#ifdef USE_TRANSMISSION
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
#endif`,cA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pA=`uniform sampler2D t2D;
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
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gA=`uniform float backgroundBlurriness;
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
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xA=`#include <common>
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
}`,_A=`#if DEPTH_PACKING == 3200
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
}`,yA=`#define DISTANCE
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
}`,MA=`#define DISTANCE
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`uniform float scale;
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
}`,EA=`uniform vec3 diffuse;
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
}`,TA=`#include <common>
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
}`,CA=`uniform vec3 diffuse;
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
}`,PA=`#define LAMBERT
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
}`,RA=`#define LAMBERT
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
}`,DA=`#define MATCAP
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
}`,IA=`#define MATCAP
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
}`,BA=`#define NORMAL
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
}`,LA=`#define NORMAL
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
}`,FA=`#define PHONG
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
}`,NA=`#define PHONG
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
}`,UA=`#define STANDARD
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
}`,OA=`#define STANDARD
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
}`,zA=`#define TOON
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
}`,kA=`#define TOON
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
}`,GA=`uniform float size;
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
}`,VA=`uniform vec3 diffuse;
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
}`,HA=`#include <common>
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
}`,WA=`uniform vec3 color;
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
}`,XA=`uniform float rotation;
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
}`,QA=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:vg,alphatest_fragment:Ag,alphatest_pars_fragment:xg,aomap_fragment:_g,aomap_pars_fragment:yg,batching_pars_vertex:Mg,batching_vertex:wg,begin_vertex:Sg,beginnormal_vertex:bg,bsdfs:Eg,iridescence_fragment:Tg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ig,color_fragment:Bg,color_pars_fragment:Lg,color_pars_vertex:Fg,color_vertex:Ng,common:Ug,defaultnormal_vertex:Og,displacementmap_pars_vertex:zg,displacementmap_vertex:kg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Hg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:qg,envmap_pars_vertex:Yg,envmap_physical_pars_fragment:rv,envmap_vertex:Zg,fog_vertex:Jg,fog_pars_vertex:$g,fog_fragment:Kg,fog_pars_fragment:jg,gradientmap_pars_fragment:ev,lightmap_pars_fragment:tv,lights_lambert_fragment:nv,lights_lambert_pars_fragment:iv,lights_pars_begin:sv,lights_toon_fragment:av,lights_toon_pars_fragment:ov,lights_phong_fragment:lv,lights_phong_pars_fragment:cv,lights_physical_fragment:hv,lights_physical_pars_fragment:uv,lights_fragment_begin:fv,lights_fragment_maps:dv,lights_fragment_end:pv,lightprobes_pars_fragment:mv,logdepthbuf_fragment:gv,logdepthbuf_pars_fragment:vv,logdepthbuf_pars_vertex:Av,logdepthbuf_vertex:xv,map_fragment:_v,map_pars_fragment:yv,map_particle_fragment:Mv,map_particle_pars_fragment:wv,metalnessmap_fragment:Sv,metalnessmap_pars_fragment:bv,morphinstance_vertex:Ev,morphcolor_vertex:Tv,morphnormal_vertex:Cv,morphtarget_pars_vertex:Pv,morphtarget_vertex:Rv,normal_fragment_begin:Dv,normal_fragment_maps:Iv,normal_pars_fragment:Bv,normal_pars_vertex:Lv,normal_vertex:Fv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:Uv,clearcoat_normal_fragment_maps:Ov,clearcoat_pars_fragment:zv,iridescence_pars_fragment:kv,opaque_fragment:Gv,packing:Vv,premultiplied_alpha_fragment:Hv,project_vertex:Wv,dithering_fragment:Xv,dithering_pars_fragment:Qv,roughnessmap_fragment:qv,roughnessmap_pars_fragment:Yv,shadowmap_pars_fragment:Zv,shadowmap_pars_vertex:Jv,shadowmap_vertex:$v,shadowmask_pars_fragment:Kv,skinbase_vertex:jv,skinning_pars_vertex:eA,skinning_vertex:tA,skinnormal_vertex:nA,specularmap_fragment:iA,specularmap_pars_fragment:sA,tonemapping_fragment:rA,tonemapping_pars_fragment:aA,transmission_fragment:oA,transmission_pars_fragment:lA,uv_pars_fragment:cA,uv_pars_vertex:hA,uv_vertex:uA,worldpos_vertex:fA,background_vert:dA,background_frag:pA,backgroundCube_vert:mA,backgroundCube_frag:gA,cube_vert:vA,cube_frag:AA,depth_vert:xA,depth_frag:_A,distance_vert:yA,distance_frag:MA,equirect_vert:wA,equirect_frag:SA,linedashed_vert:bA,linedashed_frag:EA,meshbasic_vert:TA,meshbasic_frag:CA,meshlambert_vert:PA,meshlambert_frag:RA,meshmatcap_vert:DA,meshmatcap_frag:IA,meshnormal_vert:BA,meshnormal_frag:LA,meshphong_vert:FA,meshphong_frag:NA,meshphysical_vert:UA,meshphysical_frag:OA,meshtoon_vert:zA,meshtoon_frag:kA,points_vert:GA,points_frag:VA,shadow_vert:HA,shadow_frag:WA,sprite_vert:XA,sprite_frag:QA},ut={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},rs={basic:{uniforms:Jn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Jn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Jn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Jn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Jn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Et(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Jn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Jn([ut.points,ut.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Jn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Jn([ut.common,ut.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Jn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Jn([ut.sprite,ut.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Jn([ut.common,ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Jn([ut.lights,ut.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};rs.physical={uniforms:Jn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Lc={r:0,b:0,g:0},qA=new Wt,pp=new Vt;pp.set(-1,0,0,0,1,0,0,0,1);function YA(i,e,t,n,s,r){let a=new Et(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let _=M.backgroundBlurriness>0;E=e.get(E,_)}return E}function g(M){let E=!1,_=f(M);_===null?p(a,o):_&&_.isColor&&(p(_,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(M,E){let _=f(E);_&&_.isCubeTexture?(c===void 0&&(c=new zt(new gi(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Sr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qA.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pp),c.material.toneMapped=sn.getTransfer(_.colorSpace)!==hn,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new zt(new Kt(2,2),new Tt({name:"BackgroundMaterial",uniforms:Sr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=sn.getTransfer(_.colorSpace)!==hn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,E){M.getRGB(Lc,Au(i)),t.buffers.color.setClear(Lc.r,Lc.g,Lc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:g,addToRenderList:A,dispose:m}}function ZA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,z,W,y,G){let q=!1,K=d(L,y,W,z);r!==K&&(r=K,c(r.object)),q=f(L,y,W,G),q&&g(L,y,W,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(L,z,W,y),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,z,W,y){let G=y.wireframe===!0,q=n[z.id];q===void 0&&(q={},n[z.id]=q);let K=L.isInstancedMesh===!0?L.id:0,fe=q[K];fe===void 0&&(fe={},q[K]=fe);let ee=fe[W.id];ee===void 0&&(ee={},fe[W.id]=ee);let he=ee[G];return he===void 0&&(he=u(l()),ee[G]=he),he}function u(L){let z=[],W=[],y=[];for(let G=0;G<t;G++)z[G]=0,W[G]=0,y[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:y,object:L,attributes:{},index:null}}function f(L,z,W,y){let G=r.attributes,q=z.attributes,K=0,fe=W.getAttributes();for(let ee in fe)if(fe[ee].location>=0){let ge=G[ee],Be=q[ee];if(Be===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(Be=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(Be=L.instanceColor)),ge===void 0||ge.attribute!==Be||Be&&ge.data!==Be.data)return!0;K++}return r.attributesNum!==K||r.index!==y}function g(L,z,W,y){let G={},q=z.attributes,K=0,fe=W.getAttributes();for(let ee in fe)if(fe[ee].location>=0){let ge=q[ee];ge===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor));let Be={};Be.attribute=ge,ge&&ge.data&&(Be.data=ge.data),G[ee]=Be,K++}r.attributes=G,r.attributesNum=K,r.index=y}function A(){let L=r.newAttributes;for(let z=0,W=L.length;z<W;z++)L[z]=0}function p(L){m(L,0)}function m(L,z){let W=r.newAttributes,y=r.enabledAttributes,G=r.attributeDivisors;W[L]=1,y[L]===0&&(i.enableVertexAttribArray(L),y[L]=1),G[L]!==z&&(i.vertexAttribDivisor(L,z),G[L]=z)}function M(){let L=r.newAttributes,z=r.enabledAttributes;for(let W=0,y=z.length;W<y;W++)z[W]!==L[W]&&(i.disableVertexAttribArray(W),z[W]=0)}function E(L,z,W,y,G,q,K){K===!0?i.vertexAttribIPointer(L,z,W,G,q):i.vertexAttribPointer(L,z,W,y,G,q)}function _(L,z,W,y){A();let G=y.attributes,q=W.getAttributes(),K=z.defaultAttributeValues;for(let fe in q){let ee=q[fe];if(ee.location>=0){let he=G[fe];if(he===void 0&&(fe==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),fe==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),he!==void 0){let ge=he.normalized,Be=he.itemSize,nt=e.get(he);if(nt===void 0)continue;let H=nt.buffer,Ie=nt.type,Ge=nt.bytesPerElement,st=Ie===i.INT||Ie===i.UNSIGNED_INT||he.gpuType===Kl;if(he.isInterleavedBufferAttribute){let Re=he.data,$e=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,it=he.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Qe=0;Qe<ee.locationSize;Qe++)m(ee.location+Qe,Re.meshPerAttribute);L.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Qe=0;Qe<ee.locationSize;Qe++)p(ee.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Qe=0;Qe<ee.locationSize;Qe++)E(ee.location+Qe,Be/ee.locationSize,Ie,ge,$e*Ge,(it+Be/ee.locationSize*Qe)*Ge,st)}else{if(he.isInstancedBufferAttribute){for(let Re=0;Re<ee.locationSize;Re++)m(ee.location+Re,he.meshPerAttribute);L.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Re=0;Re<ee.locationSize;Re++)p(ee.location+Re);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Re=0;Re<ee.locationSize;Re++)E(ee.location+Re,Be/ee.locationSize,Ie,ge,Be*Ge,Be/ee.locationSize*Re*Ge,st)}}else if(K!==void 0){let ge=K[fe];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(ee.location,ge);break;case 3:i.vertexAttrib3fv(ee.location,ge);break;case 4:i.vertexAttrib4fv(ee.location,ge);break;default:i.vertexAttrib1fv(ee.location,ge)}}}}M()}function R(){N();for(let L in n){let z=n[L];for(let W in z){let y=z[W];for(let G in y){let q=y[G];for(let K in q)h(q[K].object),delete q[K];delete y[G]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let W in z){let y=z[W];for(let G in y){let q=y[G];for(let K in q)h(q[K].object),delete q[K];delete y[G]}}delete n[L.id]}function v(L){for(let z in n){let W=n[z];for(let y in W){let G=W[y];if(G[L.id]===void 0)continue;let q=G[L.id];for(let K in q)h(q[K].object),delete q[K];delete G[L.id]}}}function x(L){for(let z in n){let W=n[z],y=L.isInstancedMesh===!0?L.id:0,G=W[y];if(G!==void 0){for(let q in G){let K=G[q];for(let fe in K)h(K[fe].object),delete K[fe];delete G[q]}delete W[y],Object.keys(W).length===0&&delete n[z]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:v,initAttributes:A,enableAttribute:p,disableUnusedAttributes:M}}function JA(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $A(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Xi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let x=v===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==xi&&v!==Di&&!x&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:_,maxSamples:R,samples:b}}function KA(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,A=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,E=M*4,_=m.clippingState||null;l.value=_,_=h(g,u,E,f);for(let R=0;R!==E;++R)_[R]=t[R];m.clippingState=_,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let A=d!==null?d.length:0,p=null;if(A!==0){if(p=l.value,g!==!0||p===null){let m=f+A*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,_=f;E!==A;++E,_+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,p}}var Do=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:Ar});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===ti&&(t.minFilter=Cn),new la(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Qd=256,jA=3,ex=20,mp=256,gp=16,tx=3,nx=new F,ix=new Et,Nc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new la(1,10,null),this._boxMesh=new zt(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=nx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(ix));let p=new la(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=A,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qd,mu(e))}_fromTexture(e,t){e.mapping===yr||e.mapping===fa?this._setSize(e.image.length===0?Qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qd(e,!1,!1),n=Math.log2(e)-jA;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yr||e.mapping===fa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sx(),this._integrationMaterial=rx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(mp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ax());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function qd(i,e,t){return new Do(i,{minFilter:ti,generateMipmaps:e,type:Wi,colorSpace:Qa,depthBuffer:t})}function Io(i,e,t){return new Tt({name:i,uniforms:e,vertexShader:Jt.cube_vert,fragmentShader:t,side:ei,blending:Ar,depthTest:!1,depthWrite:!1})}function sx(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function rx(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function ax(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ex}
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
	`)}function Yd(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ox(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Zl||f===Jl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let A=new Do(g.height);return A.fromEquirectangularTexture(i,u),e.set(u,A),u.addEventListener("dispose",c),o(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Zl||f===Jl,A=f===yr||f===fa;if(g||A){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Nc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||A&&M&&l(M)?(n===null&&(n=new Nc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Zl?u.mapping=yr:f===Jl&&(u.mapping=fa),u}function l(u){let f=0,g=6;for(let A=0;A<g;A++)u[A]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ka("WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let A=r.get(g);A&&(e.remove(A),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function h(g){let A=g.attributes;for(let p in A)e.update(A[p],i.ARRAY_BUFFER)}function d(g){let A=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=A!==null?A.array.length:p.array.length/3-1,E=p.count>=65535?ja:Ka,_=new E(Math.ceil(M/3)*6,1),R=_.array;if(A!==null){let v=A.array;m=A.version;for(let x=0,N=0;x<M;x+=3){let P=v[x+0],L=v[x+1],z=v[x+2];R[N++]=P,R[N++]=L,R[N++]=L,R[N++]=z,R[N++]=z,R[N++]=P}}else{m=p.version;for(let v=0,x=0;v<M;v+=3){let N=v+0,P=v+1,L=v+2;R[x++]=N,R[x++]=P,R[x++]=P,R[x++]=L,R[x++]=L,R[x++]=N}}_.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,_)}function u(g){let A=r.get(g);if(A){let p=g.index;p!==null&&A.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let A=s[g].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function hx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let A=0;for(let p=0;p<f;p++)A+=u[p];t.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ux(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fx(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),A===!0&&(E=3);let _=o.attributes.position.count*E,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*R*4*d),v=new Za(b,_,R,d);v.type=Di,v.needsUpdate=!0;let x=E*4;for(let P=0;P<d;P++){let L=p[P],z=m[P],W=M[P],y=_*R*4*P;for(let G=0;G<L.count;G++){let q=G*x;f===!0&&(s.fromBufferAttribute(L,G),b[y+q+0]=s.x,b[y+q+1]=s.y,b[y+q+2]=s.z,b[y+q+3]=0),g===!0&&(s.fromBufferAttribute(z,G),b[y+q+4]=s.x,b[y+q+5]=s.y,b[y+q+6]=s.z,b[y+q+7]=0),A===!0&&(s.fromBufferAttribute(W,G),b[y+q+8]=s.x,b[y+q+9]=s.y,b[y+q+10]=s.z,b[y+q+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new ke(_,R)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let A=0;A<c.length;A++)f+=c[A];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var px={[Zh]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[tu]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function mx(i,e,t,n,s,r){let a=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let d=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(h,d),f=new Ss(-1,1,1,-1,0,1),g=null,A=null,p=!1,m,M=null,E=[],_=!1;this.setSize=function(R,b){a.setSize(R,b),o!==null&&o.setSize(R,b),l!==null&&l.setSize(R,b);for(let v=0;v<E.length;v++){let x=E[v];x.setSize&&x.setSize(R,b)}},this.setEffects=function(R){E=R,_=E.length>0&&E[0].isRenderPass===!0;let b=a.width,v=a.height;E.length>0&&o===null&&(o=new Pn(b,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(b,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&E.some(N=>N.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Hi(b,v),r===!0&&(c.format=Es,c.type=Mr)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let N=0;N<E.length;N++){let P=E[N];P.setSize&&P.setSize(b,v),x&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(R,b){if(p||R.toneMapping===is&&E.length===0)return!1;if(M=b,b!==null){let v=b.width,x=b.height;(a.width!==v||a.height!==x)&&this.setSize(v,x)}return _===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=is,!0},this.hasRenderPass=function(){return _},this.end=function(R,b){R.toneMapping=m,p=!0;let v=a,x=o;for(let N=0;N<E.length;N++){let P=E[N];P.enabled!==!1&&(P.render(R,x,v,b),P.needsSwap!==!1&&(v=x,x=x===o?l:o))}if(g!==R.outputColorSpace||A!==R.toneMapping){g=R.outputColorSpace,A=R.toneMapping,d.defines={},sn.getTransfer(g)===hn&&(d.defines.SRGB_TRANSFER="");let N=px[A];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(M),R.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var vp=new Zn,Ap=new Hi(1,1),xp=new no(1),_p=new Za,yp=new Cl,Mp=new to,Jd=[],$d=[],Kd=new Float32Array(16),jd=new Float32Array(9),ep=new Float32Array(4);function ga(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oc(i,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Ln(t,n))return;ep.set(n),i.uniformMatrix2fv(this.addr,!1,ep),Fn(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Ln(t,n))return;jd.set(n),i.uniformMatrix3fv(this.addr,!1,jd),Fn(t,n)}}function Mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Ln(t,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),Fn(t,n)}}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function zc(i){return i.version===0&&(i.compareFunction=uu,i.needsUpdate=!0),i}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zc(Ap):r=vp,t.setTexture2D(e||r,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yp,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zc(xp):r=Mp,t.setTextureCube(e||r,s)}function Lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_p,s)}function Fx(i){switch(i){case 5126:return gx;case 35664:return vx;case 35665:return Ax;case 35666:return xx;case 35674:return _x;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return wx;case 35667:case 35671:return Sx;case 35668:case 35672:return bx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return Cx;case 36295:return Px;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return Lx}}function Nx(i,e){i.uniform1fv(this.addr,e)}function Ux(i,e){let t=ga(e,this.size,2);i.uniform2fv(this.addr,t)}function Ox(i,e){let t=ga(e,this.size,3);i.uniform3fv(this.addr,t)}function zx(i,e){let t=ga(e,this.size,4);i.uniform4fv(this.addr,t)}function kx(i,e){let t=ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gx(i,e){let t=ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vx(i,e){let t=ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hx(i,e){i.uniform1iv(this.addr,e)}function Wx(i,e){i.uniform2iv(this.addr,e)}function Xx(i,e){i.uniform3iv(this.addr,e)}function Qx(i,e){i.uniform4iv(this.addr,e)}function qx(i,e){i.uniform1uiv(this.addr,e)}function Yx(i,e){i.uniform2uiv(this.addr,e)}function Zx(i,e){i.uniform3uiv(this.addr,e)}function Jx(i,e){i.uniform4uiv(this.addr,e)}function $x(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zc(Ap):a=vp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Kx(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yp,r[a])}function jx(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zc(xp):a=Mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function e1(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_p,r[a])}function t1(i){switch(i){case 5126:return Nx;case 35664:return Ux;case 35665:return Ox;case 35666:return zx;case 35674:return kx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return Qx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return e1}}var Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fx(t.type)}},bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function tp(i,e){i.seq.push(e),i.map[e.id]=e}function n1(i,e,t){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tp(t,c===void 0?new Su(o,i,e):new bu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Eu(o),tp(t,d)),t=d}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);n1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function np(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i1=37297,s1=0;function r1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ip=new Vt;function a1(i){sn._getMatrix(ip,sn.workingColorSpace,i);let e=`mat3( ${ip.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(i)){case qa:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r1(i.getShaderSource(e),o)}else return r}function o1(i,e){let t=a1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l1={[Zh]:"Linear",[Jh]:"Reinhard",[$h]:"Cineon",[Kh]:"ACESFilmic",[eu]:"AgX",[tu]:"Neutral",[jh]:"Custom"};function c1(i,e){let t=l1[e];return t===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fc=new F;function h1(){sn.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),e=Fc.y.toFixed(4),t=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function f1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ro(i){return i!==""}function rp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(p1,m1)}function m1(i,e){let t=Jt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tu(t)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(i){return i.replace(g1,v1)}function v1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var A1={[xo]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function x1(i){return A1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[fa]:"ENVMAP_MODE_REFRACTION"};function y1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M1={[Yh]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function w1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M1[i.combine]||"ENVMAP_BLENDING_NONE"}function S1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=x1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y1(t),d=w1(t),u=u1(t),f=f1(r),g=s.createProgram(),A,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ro).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ro).join(`
`),p.length>0&&(p+=`
`)):(A=[lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),p=[lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?Jt.tonemapping_pars_fragment:"",t.toneMapping!==is?c1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),a=Tu(a),a=rp(a,t),a=ap(a,t),o=Tu(o),o=rp(o,t),o=ap(o,t),a=op(a),o=op(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",t.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+A+a,E=m+p+o,_=np(s,s.VERTEX_SHADER,M),R=np(s,s.FRAGMENT_SHADER,E);s.attachShader(g,_),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(_)||"",W=s.getShaderInfoLog(R)||"",y=L.trim(),G=z.trim(),q=W.trim(),K=!0,fe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,R);else{let ee=sp(s,_,"vertex"),he=sp(s,R,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+y+`
`+ee+`
`+he)}else y!==""?Ot("WebGLProgram: Program Info Log:",y):(G===""||q==="")&&(fe=!1);fe&&(P.diagnostics={runnable:K,programLog:y,vertexShader:{log:G,prefix:A},fragmentShader:{log:q,prefix:p}})}s.deleteShader(_),s.deleteShader(R),v=new ma(s,g),x=d1(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,i1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=R,this}var b1=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pu(e),t.set(e,n)),n}},Pu=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function E1(i){return i===qs||i===Eo||i===To}function T1(i,e,t,n,s,r){let a=new Ja,o=new Cu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,x,N,P,L,z){let W=P.fog,y=L.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=e.get(v.envMap||G,q),fe=u[v.type],ee=n.precision;v.precision!==null&&(ee=n.getMaxPrecision(v.precision),ee!==v.precision&&Ot("WebGLProgram.getParameters:",v.precision,"not supported, using",ee,"instead."));let he=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ge=he!==void 0?he.length:0,Be=0;y.morphAttributes.position!==void 0&&(Be=1),y.morphAttributes.normal!==void 0&&(Be=2),y.morphAttributes.color!==void 0&&(Be=3);let nt,H,Ie,Ge;if(fe){let He=rs[fe];nt=He.vertexShader,H=He.fragmentShader}else{nt=v.vertexShader,H=v.fragmentShader;let He=o.getVertexShaderStage(v),T=o.getFragmentShaderStage(v);o.update(v,He,T),Ie=He.id,Ge=T.id}let st=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),$e=L.isInstancedMesh===!0,it=L.isBatchedMesh===!0,Qe=!!v.map,Ct=!!v.matcap,xe=!!K,X=xe&&K.isPMREMTexture===!0,se=!!v.aoMap,ae=!!v.lightMap,Ce=!!v.bumpMap&&v.wireframe===!1,Te=!!v.normalMap,dt=!!v.displacementMap,je=!!v.emissiveMap,at=!!v.metalnessMap,Le=!!v.roughnessMap,mt=v.anisotropy>0,O=v.clearcoat>0,bt=v.diffuseRoughness>0,gt=v.dispersion>0,At=v.retroreflectivity>0,Ve=v.iridescence>0,Pt=v.sheen>0,ot=v.transmission>0,vt=mt&&!!v.anisotropyMap,C=O&&!!v.clearcoatMap,w=O&&!!v.clearcoatNormalMap,ie=O&&!!v.clearcoatRoughnessMap,Pe=bt&&!!v.diffuseRoughnessMap,_e=Ve&&!!v.iridescenceMap,Xe=Ve&&!!v.iridescenceThicknessMap,Ze=Pt&&!!v.sheenColorMap,ve=Pt&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Fe=!!v.specularColorMap,U=!!v.specularIntensityMap,ye=ot&&!!v.transmissionMap,le=ot&&!!v.thicknessMap,qe=!!v.gradientMap,Ne=!!v.alphaMap,De=v.alphaTest>0,pt=!!v.alphaHash,Nt=!!v.extensions,Ee=is;v.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let rt=X?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Bt={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:H,defines:v.defines,customVertexShaderID:Ie,customFragmentShaderID:Ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ee,batching:it,batchingColor:it&&L._colorsTexture!==null,instancing:$e,instancingColor:$e&&L.instanceColor!==null,instancingMorph:$e&&L.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qe,matcap:Ct,envMap:xe,envMapMode:xe&&K.mapping,envMapPMREM:X,envMapMaxLod:X?rt.length-1:null,envMapSize:X?rt[0].width:null,aoMap:se,lightMap:ae,bumpMap:Ce,normalMap:Te,displacementMap:dt,emissiveMap:je,normalMapObjectSpace:Te&&v.normalMapType===Sd,normalMapTangentSpace:Te&&v.normalMapType===cu,packedNormalMap:Te&&v.normalMapType===cu&&E1(v.normalMap.format),metalnessMap:at,roughnessMap:Le,anisotropy:mt,anisotropyMap:vt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:ie,diffuseRoughness:bt,diffuseRoughnessMap:Pe,dispersion:gt,retroreflection:At,iridescence:Ve,iridescenceMap:_e,iridescenceThicknessMap:Xe,sheen:Pt,sheenColorMap:Ze,sheenRoughnessMap:ve,specularMap:ue,specularColorMap:Fe,specularIntensityMap:U,transmission:ot,transmissionMap:ye,thicknessMap:le,gradientMap:qe,opaque:v.transparent===!1&&v.blending===ha&&v.alphaToCoverage===!1,alphaMap:Ne,alphaTest:De,alphaHash:pt,combine:v.combine,mapUv:Qe&&f(v.map.channel),aoMapUv:se&&f(v.aoMap.channel),lightMapUv:ae&&f(v.lightMap.channel),bumpMapUv:Ce&&f(v.bumpMap.channel),normalMapUv:Te&&f(v.normalMap.channel),displacementMapUv:dt&&f(v.displacementMap.channel),emissiveMapUv:je&&f(v.emissiveMap.channel),metalnessMapUv:at&&f(v.metalnessMap.channel),roughnessMapUv:Le&&f(v.roughnessMap.channel),anisotropyMapUv:vt&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pe&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ve&&f(v.sheenRoughnessMap.channel),specularMapUv:ue&&f(v.specularMap.channel),specularColorMapUv:Fe&&f(v.specularColorMap.channel),specularIntensityMapUv:U&&f(v.specularIntensityMap.channel),transmissionMapUv:ye&&f(v.transmissionMap.channel),thicknessMapUv:le&&f(v.thicknessMap.channel),alphaMapUv:Ne&&f(v.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(Te||mt),vertexNormals:!!y.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!y.attributes.uv&&(Qe||Ne),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||y.attributes.normal===void 0&&Te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Be,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:z.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Qe&&v.map.isVideoTexture===!0&&sn.getTransfer(v.map.colorSpace)===hn,decodeVideoTextureEmissive:je&&v.emissiveMap.isVideoTexture===!0&&sn.getTransfer(v.emissiveMap.colorSpace)===hn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fn,flipSided:v.side===ei,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Nt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&v.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function A(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)x.push(N),x.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(p(x,v),m(x,v),x.push(i.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function p(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapPMREM),v.push(x.envMapMaxLod),v.push(x.envMapSize),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.diffuseRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.numSunLights),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numSunLightShadows),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.numLightProbeGrids),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function m(v,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let x=u[v.type],N;if(x){let P=rs[x];N=Hd.clone(P.uniforms)}else N=v.uniforms;return N}function E(v,x){let N=h.get(x);return N!==void 0?++N.usedTimes:(N=new S1(i,x,v,s),c.push(N),h.set(x,N)),N}function _(v){if(--v.usedTimes===0){let x=c.indexOf(v);c[x]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:M,acquireProgram:E,releaseProgram:_,releaseShaderCache:R,programs:c,dispose:b}}function C1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function P1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,A,p,m){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:p,group:m},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=A,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function l(u,f,g,A,p,m,M){M.reversedDepth===!0&&(p=-p);let E=o(u,f,g,A,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,A,p,m){let M=o(u,f,g,A,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||P1),n.length>1&&n.sort(f||cp),s.length>1&&s.sort(f||cp)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function R1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hp,i.set(n,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Et};break;case"SpotLight":t={position:new F,direction:new F,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function I1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B1=0;function L1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function F1(i){let e=new D1,t=I1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Wt,a=new Wt;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,g=0,A=0,p=0,m=0,M=0,E=0,_=0,R=0,b=0,v=0,x=0,N=0,P=0;c.sort(L1);for(let z=0,W=c.length;z<W;z++){let y=c[z],G=y.color,q=y.intensity,K=y.distance,fe=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===qs?fe=y.shadow.map.texture:fe=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=G.r*q,d+=G.g*q,u+=G.b*q;else if(y.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(y.sh.coefficients[ee],q);P++}else if(y.isSunLight){let ee=e.get(y);if(ee.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let he=y.shadow,ge=t.get(y);ge.shadowIntensity=he.intensity,ge.shadowBias=he.bias,ge.shadowNormalBias=he.normalBias,ge.shadowRadius=he.radius,ge.shadowMapSize.copy(he.mapSize).multiply(he.getFrameExtents()),n.sunShadow[g]=ge,n.sunShadowMap[g]=fe;let Be=he.getViewportCount();for(let nt=0;nt<Be;nt++)n.sunShadowMatrix[A+nt]=he.getMatrix(nt),n.sunShadowCascade[A+nt]=he._cascadeData[nt];A+=Be,g++}n.sun[f]=ee,f++}else if(y.isDirectionalLight){let ee=e.get(y);if(ee.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let he=y.shadow,ge=t.get(y);ge.shadowIntensity=he.intensity,ge.shadowBias=he.bias,ge.shadowNormalBias=he.normalBias,ge.shadowRadius=he.radius,ge.shadowMapSize=he.mapSize,n.directionalShadow[p]=ge,n.directionalShadowMap[p]=fe,n.directionalShadowMatrix[p]=y.shadow.matrix,R++}n.directional[p]=ee,p++}else if(y.isSpotLight){let ee=e.get(y);ee.position.setFromMatrixPosition(y.matrixWorld),ee.color.copy(G).multiplyScalar(q),ee.distance=K,ee.coneCos=Math.cos(y.angle),ee.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),ee.decay=y.decay,n.spot[M]=ee;let he=y.shadow;if(y.map&&(n.spotLightMap[x]=y.map,x++,he.updateMatrices(y),y.castShadow&&N++),n.spotLightMatrix[M]=he.matrix,y.castShadow){let ge=t.get(y);ge.shadowIntensity=he.intensity,ge.shadowBias=he.bias,ge.shadowNormalBias=he.normalBias,ge.shadowRadius=he.radius,ge.shadowMapSize=he.mapSize,n.spotShadow[M]=ge,n.spotShadowMap[M]=fe,v++}M++}else if(y.isRectAreaLight){let ee=e.get(y);ee.color.copy(G).multiplyScalar(q),ee.halfWidth.set(y.width*.5,0,0),ee.halfHeight.set(0,y.height*.5,0),n.rectArea[E]=ee,E++}else if(y.isPointLight){let ee=e.get(y);if(ee.color.copy(y.color).multiplyScalar(y.intensity),ee.distance=y.distance,ee.decay=y.decay,y.castShadow){let he=y.shadow,ge=t.get(y);ge.shadowIntensity=he.intensity,ge.shadowBias=he.bias,ge.shadowNormalBias=he.normalBias,ge.shadowRadius=he.radius,ge.shadowMapSize=he.mapSize,ge.shadowCameraNear=he.camera.near,ge.shadowCameraFar=he.camera.far,n.pointShadow[m]=ge,n.pointShadowMap[m]=fe,n.pointShadowMatrix[m]=y.shadow.matrix,b++}n.point[m]=ee,m++}else if(y.isHemisphereLight){let ee=e.get(y);ee.skyColor.copy(y.color).multiplyScalar(q),ee.groundColor.copy(y.groundColor).multiplyScalar(q),n.hemi[_]=ee,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==M||L.rectAreaLength!==E||L.hemiLength!==_||L.numSunShadows!==g||L.numDirectionalShadows!==R||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==x||L.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+x-N,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=M,L.rectAreaLength=E,L.hemiLength=_,L.numSunShadows=g,L.numDirectionalShadows=R,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=x,L.numLightProbes=P,n.version=B1++)}function l(c,h){let d=0,u=0,f=0,g=0,A=0,p=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let _=c[M];if(_.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(_.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let R=n.rectArea[A];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),A++}else if(_.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function up(i){let e=new F1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function N1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new up(i),e.set(s,[o])):r>=a.length?(o=new up(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`,z1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],k1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],fp=new Wt,Po=new F,wu=new F;function G1(i,e,t){let n=new ur,s=new ke,r=new ke,a=new Rt,o=new Fl,l=new Nl,c={},h=t.maxTextureSize,d={[Qs]:ei,[ei]:Qs,[fn]:fn},u=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:U1,fragmentShader:O1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new zt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let m=this.type;this.render=function(b,v,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===sd&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ar),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let W=m!==this.type;W&&v.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(G=>G.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,G=b.length;y<G;y++){let q=b[y],K=q.shadow;if(K===void 0){Ot("WebGLShadowMap:",q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let fe=K.getFrameExtents();s.multiply(fe),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,K.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ee,K.map===null||W===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ca){if(q.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Pn(s.x,s.y,{format:qs,type:Wi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),K.map.texture.name=q.name+".shadowMap",K.map.depthTexture=new Hi(s.x,s.y,Di),K.map.depthTexture.name=q.name+".shadowMapDepth",K.map.depthTexture.format=_s,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=On,K.map.depthTexture.magFilter=On}else q.isPointLight?(K.map=new Do(s.x),K.map.depthTexture=new no(s.x,_i)):(K.map=new Pn(s.x,s.y),K.map.depthTexture=new Hi(s.x,s.y,_i)),K.map.depthTexture.name=q.name+".shadowMap",K.map.depthTexture.format=_s,this.type===xo?(K.map.depthTexture.compareFunction=ee?hu:Co,K.map.depthTexture.minFilter=Cn,K.map.depthTexture.magFilter=Cn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=On,K.map.depthTexture.magFilter=On);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let he=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();q.isPointLight!==!0&&K.updateMatrices(q,x);let ge=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:x.layers;for(let Be=0;Be<he;Be++){let nt=K.getCamera(Be);if(q.isPointLight){let H=K.camera,Ie=K.matrix,Ge=q.distance||H.far;Ge!==H.far&&(H.far=Ge,H.updateProjectionMatrix()),Po.setFromMatrixPosition(q.matrixWorld),H.position.copy(Po),wu.copy(H.position),wu.add(z1[Be]),H.up.copy(k1[Be]),H.lookAt(wu),H.updateMatrixWorld(),Ie.makeTranslation(-Po.x,-Po.y,-Po.z),fp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K._frustum.setFromProjectionMatrix(fp,H.coordinateSystem,H.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Be),i.clear();else{Be===0&&(i.setRenderTarget(K.map),i.clear());let H=K.getViewport(Be);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),z.viewport(a)}n=K.getFrustum(Be),_(v,x,nt,q,ge,this.type)}K.isPointLightShadow!==!0&&this.type===ca&&M(K,x),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(N,P,L)};function M(b,v){let x=e.update(A);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Pn(s.x,s.y,{format:qs,type:Wi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,x,u,A,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,x,f,A,null)}function E(b,v,x,N){let P=null,L=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)P=L;else if(P=x.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=P.uuid,W=v.uuid,y=c[z];y===void 0&&(y={},c[z]=y);let G=y[W];G===void 0&&(G=P.clone(),y[W]=G,v.addEventListener("dispose",R)),P=G}if(P.visible=v.visible,P.wireframe=v.wireframe,N===ca?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:d[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=x}return P}function _(b,v,x,N,P,L){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ca)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let y=e.update(b),G=b.material;if(Array.isArray(G)){let q=y.groups;for(let K=0,fe=q.length;K<fe;K++){let ee=q[K],he=G[ee.materialIndex];if(he&&he.visible){let ge=E(b,he,N,L);b.onBeforeShadow(i,b,v,x,y,ge,ee),i.renderBufferDirect(x,null,y,ge,b,ee),b.onAfterShadow(i,b,v,x,y,ge,ee)}}}else if(G.visible){let q=E(b,G,N,L);b.onBeforeShadow(i,b,v,x,y,q,null),i.renderBufferDirect(x,null,y,q,b,null),b.onAfterShadow(i,b,v,x,y,q,null)}}let W=b.children;for(let y=0,G=W.length;y<G;y++)_(W[y],v,x,N,P,L)}function R(b){b.target.removeEventListener("dispose",R);for(let x in c){let N=c[x],P=b.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function V1(i,e){function t(){let U=!1,ye=new Rt,le=null,qe=new Rt(0,0,0,0);return{setMask:function(Ne){le!==Ne&&!U&&(i.colorMask(Ne,Ne,Ne,Ne),le=Ne)},setLocked:function(Ne){U=Ne},setClear:function(Ne,De,pt,Nt,Ee){Ee===!0&&(Ne*=Nt,De*=Nt,pt*=Nt),ye.set(Ne,De,pt,Nt),qe.equals(ye)===!1&&(i.clearColor(Ne,De,pt,Nt),qe.copy(ye))},reset:function(){U=!1,le=null,qe.set(-1,0,0,0)}}}function n(){let U=!1,ye=!1,le=null,qe=null,Ne=null;return{setReversed:function(De){if(ye!==De){let pt=e.get("EXT_clip_control");De?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),ye=De;let Nt=Ne;Ne=null,this.setClear(Nt)}},getReversed:function(){return ye},setTest:function(De){De?Re(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(De){le!==De&&!U&&(i.depthMask(De),le=De)},setFunc:function(De){if(ye&&(De=Fd[De]),qe!==De){switch(De){case Al:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qe=De}},setLocked:function(De){U=De},setClear:function(De){Ne!==De&&(Ne=De,ye&&(De=1-De),i.clearDepth(De))},reset:function(){U=!1,le=null,qe=null,Ne=null,ye=!1}}}function s(){let U=!1,ye=null,le=null,qe=null,Ne=null,De=null,pt=null,Nt=null,Ee=null;return{setTest:function(rt){U||(rt?Re(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(rt){ye!==rt&&!U&&(i.stencilMask(rt),ye=rt)},setFunc:function(rt,Bt,He){(le!==rt||qe!==Bt||Ne!==He)&&(i.stencilFunc(rt,Bt,He),le=rt,qe=Bt,Ne=He)},setOp:function(rt,Bt,He){(De!==rt||pt!==Bt||Nt!==He)&&(i.stencilOp(rt,Bt,He),De=rt,pt=Bt,Nt=He)},setLocked:function(rt){U=rt},setClear:function(rt){Ee!==rt&&(i.clearStencil(rt),Ee=rt)},reset:function(){U=!1,ye=null,le=null,qe=null,Ne=null,De=null,pt=null,Nt=null,Ee=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],A=null,p=!1,m=null,M=null,E=null,_=null,R=null,b=null,v=null,x=new Et(0,0,0),N=0,P=!1,L=null,z=null,W=null,y=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,fe=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(ee)[1]),K=fe>=1):ee.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),K=fe>=2);let he=null,ge={},Be=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),H=new Rt().fromArray(Be),Ie=new Rt().fromArray(nt);function Ge(U,ye,le,qe){let Ne=new Uint8Array(4),De=i.createTexture();i.bindTexture(U,De),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<le;pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,qe,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(ye+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return De}let st={};st[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(Kr),Ce(!1),Te(Wh),Re(i.CULL_FACE),se(Ar);function Re(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function $e(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function it(U,ye){return u[U]!==ye?(i.bindFramebuffer(U,ye),u[U]=ye,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Qe(U,ye){let le=g,qe=!1;if(U){le=f.get(ye),le===void 0&&(le=[],f.set(ye,le));let Ne=U.textures;if(le.length!==Ne.length||le[0]!==i.COLOR_ATTACHMENT0){for(let De=0,pt=Ne.length;De<pt;De++)le[De]=i.COLOR_ATTACHMENT0+De;le.length=Ne.length,qe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,qe=!0);qe&&i.drawBuffers(le)}function Ct(U){return A!==U?(i.useProgram(U),A=U,!0):!1}let xe={[_r]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};xe[Yl]=i.MIN,xe[od]=i.MAX;let X={[ld]:i.ZERO,[bs]:i.ONE,[cd]:i.SRC_COLOR,[qh]:i.SRC_ALPHA,[md]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[pd]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[gd]:i.CONSTANT_COLOR,[vd]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function se(U,ye,le,qe,Ne,De,pt,Nt,Ee,rt){if(U===Ar){p===!0&&($e(i.BLEND),p=!1);return}if(p===!1&&(Re(i.BLEND),p=!0),U!==xr){if(U!==m||rt!==P){if((M!==_r||R!==_r)&&(i.blendEquation(i.FUNC_ADD),M=_r,R=_r),rt)switch(U){case ha:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",U);break}else switch(U){case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",U);break}E=null,_=null,b=null,v=null,x.set(0,0,0),N=0,m=U,P=rt}return}Ne=Ne||ye,De=De||le,pt=pt||qe,(ye!==M||Ne!==R)&&(i.blendEquationSeparate(xe[ye],xe[Ne]),M=ye,R=Ne),(le!==E||qe!==_||De!==b||pt!==v)&&(i.blendFuncSeparate(X[le],X[qe],X[De],X[pt]),E=le,_=qe,b=De,v=pt),(Nt.equals(x)===!1||Ee!==N)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Ee),x.copy(Nt),N=Ee),m=U,P=!1}function ae(U,ye){U.side===fn?$e(i.CULL_FACE):Re(i.CULL_FACE);let le=U.side===ei;ye&&(le=!le),Ce(le),U.blending===ha&&U.transparent===!1?se(Ar):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let qe=U.stencilWrite;o.setTest(qe),qe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),je(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Te(U){U!==nd?(Re(i.CULL_FACE),U!==z&&(U===Wh?i.cullFace(i.BACK):U===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),z=U}function dt(U){U!==W&&(K&&i.lineWidth(U),W=U)}function je(U,ye,le){U?(Re(i.POLYGON_OFFSET_FILL),(y!==ye||G!==le)&&(y=ye,G=le,a.getReversed()&&(ye=-ye,le=-le),i.polygonOffset(ye,le))):$e(i.POLYGON_OFFSET_FILL)}function at(U){U?Re(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function Le(U){U===void 0&&(U=i.TEXTURE0+q-1),he!==U&&(i.activeTexture(U),he=U)}function mt(U,ye,le){le===void 0&&(he===null?le=i.TEXTURE0+q-1:le=he);let qe=ge[le];qe===void 0&&(qe={type:void 0,texture:void 0},ge[le]=qe),(qe.type!==U||qe.texture!==ye)&&(he!==le&&(i.activeTexture(le),he=le),i.bindTexture(U,ye||st[U]),qe.type=U,qe.texture=ye)}function O(){let U=ge[he];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function At(){try{i.texSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function vt(){try{i.texStorage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function w(){try{i.texImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function ie(){try{i.texImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Pe(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function _e(U,ye){d[U]!==ye&&(i.pixelStorei(U,ye),d[U]=ye)}function Xe(U){H.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),H.copy(U))}function Ze(U){Ie.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ie.copy(U))}function ve(U,ye){let le=c.get(ye);le===void 0&&(le=new WeakMap,c.set(ye,le));let qe=le.get(U);qe===void 0&&(qe=i.getUniformBlockIndex(ye,U.name),i.uniformBlockBinding(ye,qe,qe),le.set(U,qe))}function ue(U,ye,le){let Ne=c.get(ye).get(U);l[Ne]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,le),l[Ne]=le)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},he=null,ge={},u={},l={},f=new WeakMap,g=[],A=null,p=!1,m=null,M=null,E=null,_=null,R=null,b=null,v=null,x=new Et(0,0,0),N=0,P=!1,L=null,z=null,W=null,y=null,G=null,H.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:$e,bindFramebuffer:it,drawBuffers:Qe,useProgram:Ct,setBlending:se,setMaterial:ae,setFlipSided:Ce,setCullFace:Te,setLineWidth:dt,setPolygonOffset:je,setScissorTest:at,activeTexture:Le,bindTexture:mt,unbindTexture:O,compressedTexImage2D:bt,compressedTexImage3D:gt,texImage2D:w,texImage3D:ie,pixelStorei:_e,getParameter:Pe,updateUBOMapping:ve,uniformBlockBinding:ue,texStorage2D:vt,texStorage3D:C,texSubImage2D:At,texSubImage3D:Ve,compressedTexSubImage2D:Pt,compressedTexSubImage3D:ot,scissor:Xe,viewport:Ze,reset:Fe}}function H1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,A=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return p?new OffscreenCanvas(C,w):jr("canvas")}function M(C,w,ie){let Pe=1,_e=vt(C);if((_e.width>ie||_e.height>ie)&&(Pe=ie/Math.max(_e.width,_e.height)),Pe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Xe=Math.floor(Pe*_e.width),Ze=Math.floor(Pe*_e.height);u===void 0&&(u=m(Xe,Ze));let ve=w?m(Xe,Ze):u;return ve.width=Xe,ve.height=Ze,ve.getContext("2d").drawImage(C,0,0,Xe,Ze),Ot("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Xe+"x"+Ze+")."),ve}else return"data"in C&&Ot("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),C;return C}function E(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,w,ie,Pe,_e,Xe=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ze;Pe&&(Ze=e.get("EXT_texture_norm16"),Ze||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=w;if(w===i.RED&&(ie===i.FLOAT&&(ve=i.R32F),ie===i.HALF_FLOAT&&(ve=i.R16F),ie===i.UNSIGNED_BYTE&&(ve=i.R8),ie===i.UNSIGNED_SHORT&&Ze&&(ve=Ze.R16_EXT),ie===i.SHORT&&Ze&&(ve=Ze.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.R8UI),ie===i.UNSIGNED_SHORT&&(ve=i.R16UI),ie===i.UNSIGNED_INT&&(ve=i.R32UI),ie===i.BYTE&&(ve=i.R8I),ie===i.SHORT&&(ve=i.R16I),ie===i.INT&&(ve=i.R32I)),w===i.RG&&(ie===i.FLOAT&&(ve=i.RG32F),ie===i.HALF_FLOAT&&(ve=i.RG16F),ie===i.UNSIGNED_BYTE&&(ve=i.RG8),ie===i.UNSIGNED_SHORT&&Ze&&(ve=Ze.RG16_EXT),ie===i.SHORT&&Ze&&(ve=Ze.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RG8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RG16UI),ie===i.UNSIGNED_INT&&(ve=i.RG32UI),ie===i.BYTE&&(ve=i.RG8I),ie===i.SHORT&&(ve=i.RG16I),ie===i.INT&&(ve=i.RG32I)),w===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),ie===i.UNSIGNED_INT&&(ve=i.RGB32UI),ie===i.BYTE&&(ve=i.RGB8I),ie===i.SHORT&&(ve=i.RGB16I),ie===i.INT&&(ve=i.RGB32I)),w===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),ie===i.UNSIGNED_INT&&(ve=i.RGBA32UI),ie===i.BYTE&&(ve=i.RGBA8I),ie===i.SHORT&&(ve=i.RGBA16I),ie===i.INT&&(ve=i.RGBA32I)),w===i.RGB&&(ie===i.UNSIGNED_SHORT&&Ze&&(ve=Ze.RGB16_EXT),ie===i.SHORT&&Ze&&(ve=Ze.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),w===i.RGBA){let ue=Xe?qa:sn.getTransfer(_e);ie===i.FLOAT&&(ve=i.RGBA32F),ie===i.HALF_FLOAT&&(ve=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(ve=ue===hn?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&Ze&&(ve=Ze.RGBA16_EXT),ie===i.SHORT&&Ze&&(ve=Ze.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function v(C,w){let ie;return C?w===null||w===_i||w===Mr?ie=i.DEPTH24_STENCIL8:w===Di?ie=i.DEPTH32F_STENCIL8:w===da&&(ie=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_i||w===Mr?ie=i.DEPTH_COMPONENT24:w===Di?ie=i.DEPTH_COMPONENT32F:w===da&&(ie=i.DEPTH_COMPONENT16),ie}function x(C,w){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==On&&C.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function N(C){let w=new WeakRef(C);n.get(C).__ref=w,g.add(w),A.register(C,w,w)}function P(C){let w=n.get(C).__ref;w!==void 0&&(g.delete(w),A.unregister(w))}function L(C){W(C.target)}function z(C){y(C.target)}function W(C){C.removeEventListener("dispose",L),P(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function y(C){C.removeEventListener("dispose",z),P(C),fe(C)}function G(){for(let C of g){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?y(w):W(w))}g.clear(),d.clear()}function q(C){let w=n.get(C);if(w.__webglInit===void 0)return;let ie=C.source,Pe=f.get(ie);if(Pe){let _e=Pe[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&K(C),Object.keys(Pe).length===0&&f.delete(ie)}n.remove(C)}function K(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let ie=C.source,Pe=f.get(ie);delete Pe[w.__cacheKey],a.memory.textures--}function fe(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ie=C.depthTexture;if(ie&&ie.renderTarget===C&&W(ie),C.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(w.__webglFramebuffer[_e]))for(let Xe=0;Xe<w.__webglFramebuffer[_e].length;Xe++)i.deleteFramebuffer(w.__webglFramebuffer[_e][Xe]);else i.deleteFramebuffer(w.__webglFramebuffer[_e]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[_e])}else{if(Array.isArray(w.__webglFramebuffer))for(let _e=0;_e<w.__webglFramebuffer.length;_e++)i.deleteFramebuffer(w.__webglFramebuffer[_e]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _e=0;_e<w.__webglColorRenderbuffer.length;_e++)w.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[_e]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Pe=C.textures;for(let _e=0,Xe=Pe.length;_e<Xe;_e++){let Ze=n.get(Pe[_e]);Ze.__webglTexture&&(i.deleteTexture(Ze.__webglTexture),a.memory.textures--),n.remove(Pe[_e])}n.remove(C)}let ee=0;function he(){ee=0}function ge(){return ee}function Be(C){ee=C}function nt(){let C=ee;return C>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,C}function H(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Ie(C,w){let ie=n.get(C);if(C.isVideoTexture&&Pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&ie.__version!==C.version){let Pe=C.image;if(Pe===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Pe.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(ie,C,w);return}}else C.isExternalTexture&&(ie.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+w)}function Ge(C,w){let ie=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ie.__version!==C.version){ae(ie,C,w);return}else C.isExternalTexture&&(ie.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+w)}function st(C,w){let ie=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ie.__version!==C.version){ae(ie,C,w);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+w)}function Re(C,w){let ie=n.get(C);if(C.version>0&&ie.__version!==C.version){Ce(ie,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+w)}let $e={[ks]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[cr]:i.MIRRORED_REPEAT},it={[On]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[$l]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},Qe={[Ed]:i.NEVER,[uu]:i.ALWAYS,[Td]:i.LESS,[Co]:i.LEQUAL,[Cd]:i.EQUAL,[hu]:i.GEQUAL,[Pd]:i.GREATER,[Rd]:i.NOTEQUAL};function Ct(C,w){if(w.type===Di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===$l||w.magFilter===yo||w.magFilter===ti||w.minFilter===Cn||w.minFilter===$l||w.minFilter===yo||w.minFilter===ti)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$e[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$e[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$e[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,it[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Qe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===On||w.minFilter!==yo&&w.minFilter!==ti||w.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function xe(C,w){let ie=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),N(w));let Pe=w.source,_e=f.get(Pe);_e===void 0&&(_e={},f.set(Pe,_e));let Xe=H(w);if(Xe!==C.__cacheKey){_e[Xe]===void 0&&(_e[Xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),_e[Xe].usedTimes++;let Ze=_e[C.__cacheKey];Ze!==void 0&&(_e[C.__cacheKey].usedTimes--,Ze.usedTimes===0&&K(w)),C.__cacheKey=Xe,C.__webglTexture=_e[Xe].texture}return ie}function X(C,w,ie){return Math.floor(Math.floor(C/ie)/w)}function se(C,w,ie,Pe){let Xe=C.updateRanges;if(Xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ie,Pe,w.data);else{Xe.sort((U,ye)=>U.start-ye.start);let Ze=0;for(let U=1;U<Xe.length;U++){let ye=Xe[Ze],le=Xe[U],qe=ye.start+ye.count,Ne=X(le.start,w.width,4),De=X(ye.start,w.width,4);le.start<=qe+1&&Ne===De&&X(le.start+le.count-1,w.width,4)===Ne?ye.count=Math.max(ye.count,le.start+le.count-ye.start):(++Ze,Xe[Ze]=le)}Xe.length=Ze+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let U=0,ye=Xe.length;U<ye;U++){let le=Xe[U],qe=Math.floor(le.start/4),Ne=Math.ceil(le.count/4),De=qe%w.width,pt=Math.floor(qe/w.width),Nt=Ne,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,pt),t.texSubImage2D(i.TEXTURE_2D,0,De,pt,Nt,Ee,ie,Pe,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function ae(C,w,ie){let Pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Pe=i.TEXTURE_3D);let _e=xe(C,w),Xe=w.source;t.bindTexture(Pe,C.__webglTexture,i.TEXTURE0+ie);let Ze=n.get(Xe);if(Xe.version!==Ze.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Ee=sn.getPrimaries(sn.workingColorSpace),rt=w.colorSpace===Ts?null:sn.getPrimaries(w.colorSpace),Bt=w.colorSpace===Ts||Ee===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ue=M(w.image,!1,s.maxTextureSize);ue=ot(w,ue);let Fe=r.convert(w.format,w.colorSpace),U=r.convert(w.type),ye=b(w.internalFormat,Fe,U,w.normalized,w.colorSpace,w.isVideoTexture);Ct(Pe,w);let le,qe=w.mipmaps,Ne=w.isVideoTexture!==!0,De=Ze.__version===void 0||_e===!0,pt=Xe.dataReady,Nt=x(w,ue);if(w.isDepthTexture)ye=v(w.format===Es,w.type),De&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,ye,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,ye,ue.width,ue.height,0,Fe,U,null));else if(w.isDataTexture)if(qe.length>0){Ne&&De&&t.texStorage2D(i.TEXTURE_2D,Nt,ye,qe[0].width,qe[0].height);for(let Ee=0,rt=qe.length;Ee<rt;Ee++)le=qe[Ee],Ne?pt&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,le.width,le.height,Fe,U,le.data):t.texImage2D(i.TEXTURE_2D,Ee,ye,le.width,le.height,0,Fe,U,le.data);w.generateMipmaps=!1}else Ne?(De&&t.texStorage2D(i.TEXTURE_2D,Nt,ye,ue.width,ue.height),pt&&se(w,ue,Fe,U)):t.texImage2D(i.TEXTURE_2D,0,ye,ue.width,ue.height,0,Fe,U,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ne&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ye,qe[0].width,qe[0].height,ue.depth);for(let Ee=0,rt=qe.length;Ee<rt;Ee++)if(le=qe[Ee],w.format!==Xi)if(Fe!==null)if(Ne){if(pt)if(w.layerUpdates.size>0){let Bt=yu(le.width,le.height,w.format,w.type);for(let He of w.layerUpdates){let T=le.data.subarray(He*Bt/le.data.BYTES_PER_ELEMENT,(He+1)*Bt/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,He,le.width,le.height,1,Fe,T)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,le.width,le.height,ue.depth,Fe,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,ye,le.width,le.height,ue.depth,0,le.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?pt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,le.width,le.height,ue.depth,Fe,U,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,ye,le.width,le.height,ue.depth,0,Fe,U,le.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ne&&De&&t.texStorage2D(i.TEXTURE_2D,Nt,ye,qe[0].width,qe[0].height);for(let Ee=0,rt=qe.length;Ee<rt;Ee++)le=qe[Ee],w.format!==Xi?Fe!==null?Ne?pt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,le.width,le.height,Fe,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,ye,le.width,le.height,0,le.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?pt&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,le.width,le.height,Fe,U,le.data):t.texImage2D(i.TEXTURE_2D,Ee,ye,le.width,le.height,0,Fe,U,le.data)}else if(w.isDataArrayTexture)if(Ne){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ye,ue.width,ue.height,ue.depth),pt)if(w.layerUpdates.size>0){let Ee=yu(ue.width,ue.height,w.format,w.type);for(let rt of w.layerUpdates){let Bt=ue.data.subarray(rt*Ee/ue.data.BYTES_PER_ELEMENT,(rt+1)*Ee/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ue.width,ue.height,1,Fe,U,Bt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Fe,U,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,ue.width,ue.height,ue.depth,0,Fe,U,ue.data);else if(w.isData3DTexture)Ne?(De&&t.texStorage3D(i.TEXTURE_3D,Nt,ye,ue.width,ue.height,ue.depth),pt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Fe,U,ue.data)):t.texImage3D(i.TEXTURE_3D,0,ye,ue.width,ue.height,ue.depth,0,Fe,U,ue.data);else if(w.isFramebufferTexture){if(De)if(Ne)t.texStorage2D(i.TEXTURE_2D,Nt,ye,ue.width,ue.height);else{let Ee=ue.width,rt=ue.height;for(let Bt=0;Bt<Nt;Bt++)t.texImage2D(i.TEXTURE_2D,Bt,ye,Ee,rt,0,Fe,U,null),Ee>>=1,rt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Ee=i.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),ue.parentNode!==Ee){Ee.appendChild(ue),d.add(w),Ee.onpaint=rt=>{let Bt=rt.changedElements;for(let He of d)Bt.includes(He.image)&&(He.needsUpdate=!0)},Ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{let Bt=i.RGBA,He=i.RGBA,T=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Bt,He,T,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Ne&&De){let Ee=vt(qe[0]);t.texStorage2D(i.TEXTURE_2D,Nt,ye,Ee.width,Ee.height)}for(let Ee=0,rt=qe.length;Ee<rt;Ee++)le=qe[Ee],Ne?pt&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Fe,U,le):t.texImage2D(i.TEXTURE_2D,Ee,ye,Fe,U,le);w.generateMipmaps=!1}else if(Ne){if(De){let Ee=vt(ue);t.texStorage2D(i.TEXTURE_2D,Nt,ye,Ee.width,Ee.height)}pt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,U,ue)}else t.texImage2D(i.TEXTURE_2D,0,ye,Fe,U,ue);E(w)&&w.mipmapsAutoUpdate===!0&&_(Pe),Ze.__version=Xe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ce(C,w,ie){if(w.image.length!==6)return;let Pe=xe(C,w),_e=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ie);let Xe=n.get(_e);if(_e.version!==Xe.__version||Pe===!0){t.activeTexture(i.TEXTURE0+ie);let Ze=sn.getPrimaries(sn.workingColorSpace),ve=w.colorSpace===Ts?null:sn.getPrimaries(w.colorSpace),ue=w.colorSpace===Ts||Ze===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let He=0;He<6;He++)!Fe&&!U?ye[He]=M(w.image[He],!0,s.maxCubemapSize):ye[He]=U?w.image[He].image:w.image[He],ye[He]=ot(w,ye[He]);let le=ye[0],qe=r.convert(w.format,w.colorSpace),Ne=r.convert(w.type),De=b(w.internalFormat,qe,Ne,w.normalized,w.colorSpace),pt=w.isVideoTexture!==!0,Nt=Xe.__version===void 0||Pe===!0,Ee=_e.dataReady,rt=x(w,le);Ct(i.TEXTURE_CUBE_MAP,w);let Bt;if(w.isDepthTexture){if(De=v(w.format===Es,w.type),Nt)if(pt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,le.width,le.height);else for(let He=0;He<6;He++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,le.width,le.height,0,qe,Ne,null)}else if(Fe){pt&&Nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,De,le.width,le.height);for(let He=0;He<6;He++){Bt=ye[He].mipmaps;for(let T=0;T<Bt.length;T++){let me=Bt[T];w.format!==Xi?qe!==null?pt?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,T,0,0,me.width,me.height,qe,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,T,De,me.width,me.height,0,me.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,T,0,0,me.width,me.height,qe,Ne,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,T,De,me.width,me.height,0,qe,Ne,me.data)}}}else{if(Bt=w.mipmaps,pt&&Nt){Bt.length>0&&rt++;let He=vt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,De,He.width,He.height)}for(let He=0;He<6;He++)if(U){pt?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ye[He].width,ye[He].height,qe,Ne,ye[He].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,ye[He].width,ye[He].height,0,qe,Ne,ye[He].data);for(let T=0;T<Bt.length;T++){let ne=Bt[T].image[He].image;pt?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,T+1,0,0,ne.width,ne.height,qe,Ne,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,T+1,De,ne.width,ne.height,0,qe,Ne,ne.data)}}else{pt?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,qe,Ne,ye[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,qe,Ne,ye[He]);for(let T=0;T<Bt.length;T++){let me=Bt[T];pt?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,T+1,0,0,qe,Ne,me.image[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,T+1,De,qe,Ne,me.image[He])}}}E(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Xe.__version=_e.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Te(C,w,ie,Pe,_e,Xe){let Ze=r.convert(ie.format,ie.colorSpace),ve=r.convert(ie.type),ue=b(ie.internalFormat,Ze,ve,ie.normalized,ie.colorSpace),Fe=n.get(w),U=n.get(ie);if(U.__renderTarget=w,!Fe.__hasExternalTextures){let ye=Math.max(1,w.width>>Xe),le=Math.max(1,w.height>>Xe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Xe,ue,ye,le,w.depth,0,Ze,ve,null):t.texImage2D(_e,Xe,ue,ye,le,0,Ze,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,_e,U.__webglTexture,0,At(w)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pe,_e,U.__webglTexture,Xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(C,w,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let Pe=w.depthTexture,_e=Pe&&Pe.isDepthTexture?Pe.type:null,Xe=v(w.stencilBuffer,_e),Ze=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),Xe,w.width,w.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),Xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ze,i.RENDERBUFFER,C)}else{let Pe=w.textures;for(let _e=0;_e<Pe.length;_e++){let Xe=Pe[_e],Ze=r.convert(Xe.format,Xe.colorSpace),ve=r.convert(Xe.type),ue=b(Xe.internalFormat,Ze,ve,Xe.normalized,Xe.colorSpace);Ve(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),ue,w.width,w.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(C,w,ie){let Pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(w.depthTexture);_e.__renderTarget=w;let Xe=Pe?w.depthTexture.image[0]:w.depthTexture.image;(!_e.__webglTexture||Xe.width!==w.width||Xe.height!==w.height)&&(Xe.width=w.width,Xe.height=w.height,w.depthTexture.needsUpdate=!0),Pe?Re(w.depthTexture,0):Ie(w.depthTexture,0);let Ze=_e.__webglTexture,ve=At(w),ue=Pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,Fe=w.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===_s)Ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ue,Ze,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ue,Ze,0);else if(w.depthTexture.format===Es)Ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ue,Ze,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ue,Ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(C){let w=n.get(C),ie=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let Pe=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Pe){let _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Pe.removeEventListener("dispose",_e)};Pe.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=Pe}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(ie)for(let Pe=0;Pe<6;Pe++)je(w.__webglFramebuffer[Pe],C,Pe);else C.texture.mipmaps.length>0?je(w.__webglFramebuffer[0],C,0):je(w.__webglFramebuffer,C,0);else if(ie){w.__webglDepthbuffer=[];for(let Pe=0;Pe<6;Pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Pe]),w.__webglDepthbuffer[Pe]===void 0)w.__webglDepthbuffer[Pe]=i.createRenderbuffer(),dt(w.__webglDepthbuffer[Pe],C,!1);else{let _e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=w.__webglDepthbuffer[Pe];i.bindRenderbuffer(i.RENDERBUFFER,Xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),dt(w.__webglDepthbuffer,C,!1);else{let _e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(C,w,ie){let Pe=n.get(C);w!==void 0&&Te(Pe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&at(C)}function mt(C){let w=C.texture,ie=n.get(C),Pe=n.get(w);C.addEventListener("dispose",z),N(C);let _e=C.textures,Xe=C.isWebGLCubeRenderTarget===!0,Ze=_e.length>1;if(Ze||(Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture()),Pe.__version=w.version,a.memory.textures++),Xe){ie.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps.length>0){ie.__webglFramebuffer[ve]=[];for(let ue=0;ue<w.mipmaps.length;ue++)ie.__webglFramebuffer[ve][ue]=i.createFramebuffer()}else ie.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(w.mipmaps.length>0){ie.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)ie.__webglFramebuffer[ve]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Ze)for(let ve=0,ue=_e.length;ve<ue;ve++){let Fe=n.get(_e[ve]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Ve(C)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let ve=0;ve<_e.length;ve++){let ue=_e[ve];ie.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[ve]);let Fe=r.convert(ue.format,ue.colorSpace),U=r.convert(ue.type),ye=b(ue.internalFormat,Fe,U,ue.normalized,ue.colorSpace,C.isXRRenderTarget===!0),le=At(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,ye,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(ie.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Xe){t.bindTexture(i.TEXTURE_CUBE_MAP,Pe.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Te(ie.__webglFramebuffer[ve][ue],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ue);else Te(ie.__webglFramebuffer[ve],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);E(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ze){for(let ve=0,ue=_e.length;ve<ue;ve++){let Fe=_e[ve],U=n.get(Fe),ye=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,U.__webglTexture),Ct(ye,Fe),Te(ie.__webglFramebuffer,C,Fe,i.COLOR_ATTACHMENT0+ve,ye,0),E(Fe)&&_(ye)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Pe.__webglTexture),Ct(ve,w),w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Te(ie.__webglFramebuffer[ue],C,w,i.COLOR_ATTACHMENT0,ve,ue);else Te(ie.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ve,0);E(w)?_(ve):w.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&at(C)}function O(C){let w=C.textures;for(let ie=0,Pe=w.length;ie<Pe;ie++){let _e=w[ie];if(E(_e)&&_e.mipmapsAutoUpdate===!0){let Xe=R(C),Ze=n.get(_e).__webglTexture;t.bindTexture(Xe,Ze),_(Xe),t.unbindTexture()}}}let bt=[];function gt(C){if(C.samples>0){if(Ve(C)===!1){let w=C.textures,ie=C.width,Pe=C.height,_e=i.COLOR_BUFFER_BIT,Xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ze=n.get(C),ve=w.length>1;if(ve)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[Fe]);let U=n.get(w[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,ie,Pe,0,0,ie,Pe,_e,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+Fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&bt.push(Xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[Fe]);let U=n.get(w[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function At(C){return Math.min(s.maxSamples,C.samples)}function Ve(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function ot(C,w){let ie=C.colorSpace,Pe=C.format,_e=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ie!==Qa&&ie!==Ts&&(sn.getTransfer(ie)===hn?(Pe!==Xi||_e!==xi)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",ie)),w}function vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=he,this.getTextureUnits=ge,this.setTextureUnits=Be,this.setTexture2D=Ie,this.setTexture2DArray=Ge,this.setTexture3D=st,this.setTextureCube=Re,this.rebindTextures=Le,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ve,this.dispose=G}function W1(i,e){function t(n,s=Ts){let r,a=sn.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===da)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===lu)return i.RGB;if(n===Xi)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===pa)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===Mo||n===wo||n===So||n===bo)if(a===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===ac||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===hc||n===uc||n===fc||n===Eo||n===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return a===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uc)return r.COMPRESSED_R11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pc||n===mc||n===gc||n===vc||n===Ac||n===xc||n===_c||n===yc||n===Mc||n===wc||n===Sc||n===bc||n===Ec||n===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Pc||n===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return a===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Ic||n===To||n===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:X1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,A=typeof XRWebGLBinding<"u",p=new Ru,m={},M=t.getContextAttributes(),E=null,_=null,R=[],b=[],v=new ke,x=null,N=null,P=new Yn;P.viewport=new Rt;let L=new Yn;L.viewport=new Rt;let z=[P,L],W=new ql,y=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Ie=R[H];return Ie===void 0&&(Ie=new ia,R[H]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(H){let Ie=R[H];return Ie===void 0&&(Ie=new ia,R[H]=Ie),Ie.getGripSpace()},this.getHand=function(H){let Ie=R[H];return Ie===void 0&&(Ie=new ia,R[H]=Ie),Ie.getHandSpace()};function q(H){let Ie=b.indexOf(H.inputSource);if(Ie===-1)return;let Ge=R[Ie];Ge!==void 0&&(Ge.update(H.inputSource,H.frame,c||a),Ge.dispatchEvent({type:H.type,data:H.inputSource}))}function K(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",fe);for(let H=0;H<R.length;H++){let Ie=b[H];Ie!==null&&(b[H]=null,R[H].disconnect(Ie))}y=null,G=null,p.reset();for(let H in m)delete m[H];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,_=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(v.width,v.height,!1),N!==null){let H=N.camera;H.fov=N.fov,H.zoom=N.zoom,H.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&A&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",K),s.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(v),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,st=null,Re=null;M.depth&&(Re=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=M.stencil?Es:_s,st=M.stencil?Mr:_i);let $e={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Pn(u.textureWidth,u.textureHeight,{format:Xi,type:xi,depthTexture:new Hi(u.textureWidth,u.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Xi,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function fe(H){for(let Ie=0;Ie<H.removed.length;Ie++){let Ge=H.removed[Ie],st=b.indexOf(Ge);st>=0&&(b[st]=null,R[st].disconnect(Ge))}for(let Ie=0;Ie<H.added.length;Ie++){let Ge=H.added[Ie],st=b.indexOf(Ge);if(st===-1){for(let $e=0;$e<R.length;$e++)if($e>=b.length){b.push(Ge),st=$e;break}else if(b[$e]===null){b[$e]=Ge,st=$e;break}if(st===-1)break}let Re=R[st];Re&&Re.connect(Ge)}}function ee(H,Ie){Ie===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Ie.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Ie=H.near,Ge=H.far;p.texture!==null&&(p.depthNear>0&&(Ie=p.depthNear),p.depthFar>0&&(Ge=p.depthFar)),W.near=L.near=P.near=Ie,W.far=L.far=P.far=Ge,(y!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),y=W.near,G=W.far),W.layers.mask=H.layers.mask|6,P.layers.mask=W.layers.mask&-5,L.layers.mask=W.layers.mask&-3;let st=H.parent,Re=W.cameras;ee(W,st);for(let $e=0;$e<Re.length;$e++)ee(Re[$e],st);W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&H.isPerspectiveCamera&&(N={camera:H,fov:H.fov,zoom:H.zoom}),he(H,W,st)};function he(H,Ie,Ge){Ge===null?H.matrix.copy(Ie.matrixWorld):(H.matrix.copy(Ge.matrixWorld),H.matrix.invert(),H.matrix.multiply(Ie.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Ie.projectionMatrix),H.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ta*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(H){return m[H]};let ge=null;function Be(H,Ie){if(h=Ie.getViewerPose(c||a),g=Ie,h!==null){let Ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let st=!1;Ge.length!==W.cameras.length&&(W.cameras.length=0,st=!0);for(let Qe=0;Qe<Ge.length;Qe++){let Ct=Ge[Qe],xe=null;if(f!==null)xe=f.getViewport(Ct);else{let se=d.getViewSubImage(u,Ct);xe=se.viewport,Qe===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let X=z[Qe];X===void 0&&(X=new Yn,X.layers.enable(Qe),X.viewport=new Rt,z[Qe]=X),X.matrix.fromArray(Ct.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Ct.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(xe.x,xe.y,xe.width,xe.height),Qe===0&&(W.matrix.copy(X.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),st===!0&&W.cameras.push(X)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){d=n.getBinding();let Qe=d.getDepthInformation(Ge[0]);Qe&&Qe.isValid&&Qe.texture&&p.init(Qe,s.renderState)}if(Re&&Re.includes("camera-access")&&A){e.state.unbindTexture(),d=n.getBinding();for(let Qe=0;Qe<Ge.length;Qe++){let Ct=Ge[Qe].camera;if(Ct){let xe=m[Ct];xe||(xe=new io,m[Ct]=xe);let X=d.getCameraImage(Ct);xe.sourceTexture=X}}}}for(let Ge=0;Ge<R.length;Ge++){let st=b[Ge],Re=R[Ge];st!==null&&Re!==void 0&&Re.update(st,Ie,c||a)}ge&&ge(H,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),g=null}let nt=new dp;nt.setAnimationLoop(Be),this.setAnimationLoop=function(H){ge=H},this.dispose=function(){}}},q1=new Wt,wp=new Vt;wp.set(-1,0,0,0,1,0,0,0,1);function Y1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Au(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),A(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ei&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ei&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),E=M.envMap,_=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function A(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z1(i,e,t,n){let s={},r={};function a(M,E){let _=E.program;n.uniformBlockBinding(M,_,s[M.id])}function o(M,E){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",p));let R=E.program;n.updateUBOMapping(M,R);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let E=i.createBuffer(),_=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],_=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,v=_.length;b<v;b++){let x=_[b];if(Array.isArray(x))for(let N=0,P=x.length;N<P;N++)h(x[N],b,N,R);else h(x,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,_,R){if(u(M,E,_,R)===!0){let b=M.__offset,v=M.value;if(Array.isArray(v)){let x=0;for(let N=0;N<v.length;N++){let P=v[N],L=A(P,!0);d(P,M.__data,x),x+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,E,_){typeof M=="number"||typeof M=="boolean"?E[_]=M:M.isMatrix3?(E[_]=M.elements[0],E[_+1]=M.elements[1],E[_+2]=M.elements[2],E[_+3]=0,E[_+4]=M.elements[3],E[_+5]=M.elements[4],E[_+6]=M.elements[5],E[_+7]=0,E[_+8]=M.elements[6],E[_+9]=M.elements[7],E[_+10]=M.elements[8],E[_+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-_),_):M.toArray(E,_)}function u(M,E,_,R){let b=M.value,v=E+"_"+_;if(Array.isArray(b)){R[v]===void 0&&(R[v]=[]);let x=R[v],N=!1;for(let P=0;P<b.length;P++)f(b[P],x,P)===!0&&(N=!0);return N}return f(b,R,v)}function f(M,E,_){if(E[_]===void 0)return typeof M=="number"||typeof M=="boolean"?E[_]=M:ArrayBuffer.isView(M)?E[_]=M.slice():E[_]=M.clone(),!0;{let R=E[_];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return E[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function g(M){let E=M.uniforms,_=0,R=16;for(let v=0,x=E.length;v<x;v++){let N=Array.isArray(E[v])?E[v]:[E[v]];for(let P=0,L=N.length;P<L;P++){let z=N[P],W=Array.isArray(z.value)?z.value:[z.value],y=Array.isArray(E[v])||Array.isArray(z.value),G=_;for(let K=0,fe=W.length;K<fe;K++){let ee=W[K],he=A(ee,y),ge=_%R,Be=ge%he.boundary,nt=ge+Be;_+=Be,nt!==0&&R-nt<he.storage&&(_+=R-nt),K===0&&(G=_),_+=he.storage}let q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new q((_-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let b=_%R;return b>0&&(_+=R-b),M.__size=_,M.__cache={},this}function A(M,E){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(M){let E=M.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var J1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function $1(){return ss===null&&(ss=new es(J1,16,16,qs,Wi),ss.name="DFG_LUT",ss.minFilter=Cn,ss.magFilter=Cn,ss.wrapS=$i,ss.wrapT=$i,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Uc=class{constructor(e={}){let{canvas:t=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=xi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let A=f,p=new Set([ic,nc,tc]),m=new Set([xi,_i,da,Mr,jl,ec]),M=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},R=null,b=null,v=[],x=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,z=null,W=null,y=null,G=null;this._outputColorSpace=mn;let q=0,K=0,fe=null,ee=-1,he=null,ge=new Rt,Be=new Rt,nt=null,H=new Et(0),Ie=0,Ge=t.width,st=t.height,Re=1,$e=null,it=null,Qe=new Rt(0,0,Ge,st),Ct=new Rt(0,0,Ge,st),xe=!1,X=new ur,se=new Pl,ae=!1,Ce=!1,Te=new Wt,dt=new F,je=new Rt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function mt(){return fe===null?Re:1}let O=n;function bt(S,B){return t.getContext(S,B)}let gt,At,Ve,Pt,ot,vt,C,w,ie,Pe,_e,Xe,Ze,ve,ue,Fe,U,ye,le,qe,Ne,De,pt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Bt,!1),t.addEventListener("webglcontextcreationerror",He,!1),O===null){let B="webgl2";if(O=bt(B,S),O===null)throw bt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(S){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Bt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Gt("WebGLRenderer: "+S.message),S}function Nt(){gt=new lx(O),gt.init(),Ne=new W1(O,gt),At=new $A(O,gt,e,Ne),Ve=new V1(O,gt),At.reversedDepthBuffer&&u&&Ve.buffers.depth.setReversed(!0),W=O.createFramebuffer(),y=O.createFramebuffer(),G=O.createFramebuffer(),Pt=new ux(O),ot=new C1,vt=new H1(O,gt,Ve,ot,At,Ne,Pt),C=new ox(P),w=new dg(O),De=new ZA(O,w),ie=new cx(O,w,Pt,De),Pe=new dx(O,ie,w,De,Pt),ye=new fx(O,At,vt),ue=new KA(ot),_e=new T1(P,C,gt,At,De,ue),Xe=new Y1(P,ot),Ze=new R1,ve=new N1(gt),U=new YA(P,C,Ve,Pe,g,l),Fe=new G1(P,Pe,At),pt=new Z1(O,Pt,At,Ve),le=new JA(O,gt,Pt),qe=new hx(O,gt,Pt),Pt.programs=_e.programs,P.capabilities=At,P.extensions=gt,P.properties=ot,P.renderLists=Ze,P.shadowMap=Fe,P.state=Ve,P.info=Pt}A!==xi&&(N=new mx(A,t.width,t.height,o,s,r));let Ee=new Du(P,O);this.xr=Ee,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=gt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=gt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(S){S!==void 0&&(Re=S,this.setSize(Ge,st,!1))},this.getSize=function(S){return S.set(Ge,st)},this.setSize=function(S,B,Z=!0){if(Ee.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=S,st=B,t.width=Math.floor(S*Re),t.height=Math.floor(B*Re),Z===!0&&(t.style.width=S+"px",t.style.height=B+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(Ge*Re,st*Re).floor()},this.setDrawingBufferSize=function(S,B,Z){Ge=S,st=B,Re=Z,t.width=Math.floor(S*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(A===xi){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ge)},this.getViewport=function(S){return S.copy(Qe)},this.setViewport=function(S,B,Z,J){S.isVector4?Qe.set(S.x,S.y,S.z,S.w):Qe.set(S,B,Z,J),Ve.viewport(ge.copy(Qe).multiplyScalar(mt()).round())},this.getScissor=function(S){return S.copy(Ct)},this.setScissor=function(S,B,Z,J){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,B,Z,J),Ve.scissor(Be.copy(Ct).multiplyScalar(mt()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(S){Ve.setScissorTest(xe=S)},this.setOpaqueSort=function(S){$e=S},this.setTransparentSort=function(S){it=S},this.getClearColor=function(S){return S.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,Z=!0){let J=0;if(S){let Y=!1;if(fe!==null){let oe=fe.texture.format;Y=p.has(oe)}if(Y){let oe=fe.texture.type,pe=m.has(oe),ce=U.getClearColor(),Se=U.getClearAlpha(),Ye=ce.r,I=ce.g,j=ce.b;pe?(M[0]=Ye,M[1]=I,M[2]=j,M[3]=Se,O.clearBufferuiv(O.COLOR,0,M)):(E[0]=Ye,E[1]=I,E[2]=j,E[3]=Se,O.clearBufferiv(O.COLOR,0,E))}else J|=O.COLOR_BUFFER_BIT}B&&(J|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Bt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),U.dispose(),Ze.dispose(),ve.dispose(),vt.dispose(),ot.dispose(),C.dispose(),Pe.dispose(),ie.dispose(),De.dispose(),pt.dispose(),_e.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",kt),Ee.removeEventListener("sessionend",ct),et.stop()};function rt(S){S.preventDefault(),du("WebGLRenderer: Context Lost."),L=!0}function Bt(){du("WebGLRenderer: Context Restored."),L=!1;let S=Pt.autoReset,B=Fe.enabled,Z=Fe.autoUpdate,J=Fe.needsUpdate,Y=Fe.type;Nt(),Pt.autoReset=S,Fe.enabled=B,Fe.autoUpdate=Z,Fe.needsUpdate=J,Fe.type=Y}function He(S){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function T(S){let B=S.target;B.removeEventListener("dispose",T),me(B)}function me(S){ne(S),ot.remove(S)}function ne(S){let B=ot.get(S).programs;B!==void 0&&(B.forEach(function(Z){_e.releaseProgram(Z)}),S.isShaderMaterial&&_e.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,Z,J,Y,oe){B===null&&(B=at);let pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ce=Oe(S,B,Z,J,Y);Ve.setMaterial(J,pe);let Se=Z.index,Ye=1;if(J.wireframe===!0){if(Se=ie.getWireframeAttribute(Z),Se===void 0)return;Ye=2}let I=Z.drawRange,j=Z.attributes.position,V=I.start*Ye,re=(I.start+I.count)*Ye;oe!==null&&(V=Math.max(V,oe.start*Ye),re=Math.min(re,(oe.start+oe.count)*Ye)),Se!==null?(V=Math.max(V,0),re=Math.min(re,Se.count)):j!=null&&(V=Math.max(V,0),re=Math.min(re,j.count));let we=re-V;if(we<0||we===1/0)return;De.setup(Y,J,ce,Z,Se);let ze,D=le;if(Se!==null&&(ze=w.get(Se),D=qe,D.setIndex(ze)),Y.isMesh)J.wireframe===!0?(Ve.setLineWidth(J.wireframeLinewidth*mt()),D.setMode(O.LINES)):D.setMode(O.TRIANGLES);else if(Y.isLine){let te=J.linewidth;te===void 0&&(te=1),Ve.setLineWidth(te*mt()),Y.isLineSegments?D.setMode(O.LINES):Y.isLineLoop?D.setMode(O.LINE_LOOP):D.setMode(O.LINE_STRIP)}else Y.isPoints?D.setMode(O.POINTS):Y.isSprite&&D.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))D.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let te=Y._multiDrawStarts,Q=Y._multiDrawCounts,tt=Y._multiDrawCount,Je=Se?w.get(Se).bytesPerElement:1,Ht=ot.get(J).currentProgram.getUniforms();for(let ht=0;ht<tt;ht++)Ht.setValue(O,"_gl_DrawID",ht),D.render(te[ht]/Je,Q[ht])}else if(Y.isInstancedMesh)D.renderInstances(V,we,Y.count);else if(Z.isInstancedBufferGeometry){let te=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Q=Math.min(Z.instanceCount,te);D.renderInstances(V,we,Q)}else D.render(V,we)};function Ue(S,B,Z,J){z!==null&&S.isNodeMaterial&&z.setObject(J,S),ae===!0&&ue.setState(S,Z,!1),S.transparent===!0&&S.side===fn&&S.forceSinglePass===!1?(S.side=ei,S.needsUpdate=!0,Ae(S,B,J),S.side=Qs,S.needsUpdate=!0,Ae(S,B,J),S.side=fn):Ae(S,B,J)}this.compile=function(S,B,Z=null){Z===null&&(Z=S),z!==null&&z.renderStart(S,B,Z),b=ve.get(Z),b.init(B),x.push(b),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),S!==Z&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Ce=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,Ce),ae===!0&&ue.setGlobalState(this.clippingPlanes,B),z!==null&&Fe.render(b.state.shadowsArray,Z,B);let J=new Set;return S.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let oe=Y.material;if(oe)if(Array.isArray(oe))for(let pe=0;pe<oe.length;pe++){let ce=oe[pe];Ue(ce,Z,B,Y),J.add(ce)}else Ue(oe,Z,B,Y),J.add(oe)}),b=x.pop(),z!==null&&z.renderEnd(),J},this.compileAsync=function(S,B,Z=null){let J=this.compile(S,B,Z);return new Promise(Y=>{function oe(){if(J.forEach(function(pe){let Se=ot.get(pe).currentProgram;(Se===void 0||Se.isReady())&&J.delete(pe)}),J.size===0){Y(S);return}setTimeout(oe,10)}gt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ft=null;function Me(S){ft&&ft(S)}function kt(){et.stop()}function ct(){et.start()}let et=new dp;et.setAnimationLoop(Me),typeof self<"u"&&et.setContext(self),this.setAnimationLoop=function(S){ft=S,Ee.setAnimationLoop(S),S===null?et.stop():et.start()},Ee.addEventListener("sessionstart",kt),Ee.addEventListener("sessionend",ct),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(S,B);let Z=Ee.enabled===!0&&Ee.isPresenting===!0,J=N!==null&&(fe===null||Z)&&N.begin(P,fe);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(B),B=Ee.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,B,fe),b=ve.get(S,x.length),b.init(B),b.state.textureUnits=vt.getTextureUnits(),x.push(b),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?se.setFromArrayCamera(B):X.setFromProjectionMatrix(Te,Pi,B.reversedDepth),Ce=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,Ce),R=Ze.get(S,v.length),R.init(),v.push(R),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let pe=P.xr.getDepthSensingMesh();pe!==null&&xt(pe,B,-1/0,P.sortObjects)}xt(S,B,0,P.sortObjects),R.finish(),z!==null&&z.updateLights(b.state.lightsArray),P.sortObjects===!0&&R.sort($e,it),Le=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Le&&U.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ue.beginShadows();let Y=b.state.shadowsArray;if(Fe.render(Y,S,B),ae===!0&&ue.endShadows(),(J&&N.hasRenderPass())===!1){let pe=R.opaque,ce=R.transmissive;if(b.setupLights(),B.isArrayCamera){let Se=B.cameras;if(ce.length>0)for(let Ye=0,I=Se.length;Ye<I;Ye++){let j=Se[Ye];qt(pe,ce,S,j)}Le&&U.render(S);for(let Ye=0,I=Se.length;Ye<I;Ye++){let j=Se[Ye];Ut(R,S,j,j.viewport)}}else ce.length>0&&qt(pe,ce,S,B),Le&&U.render(S),Ut(R,S,B)}fe!==null&&K===0&&(vt.updateMultisampleRenderTarget(fe),vt.updateRenderTargetMipmap(fe)),J&&N.end(P),S.isScene===!0&&S.onAfterRender(P,S,B),De.resetDefaultState(),ee=-1,he=null,x.pop(),x.length>0?(b=x[x.length-1],vt.setTextureUnits(b.state.textureUnits),ae===!0&&ue.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,z!==null&&z.renderEnd()};function xt(S,B,Z,J){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let pe=B.isArrayCamera?se:X;if(!S.frustumCulled||S.intersectsFrustum(pe)){J&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Te);let ce=Pe.update(S),Se=S.material;Se.visible&&R.push(S,ce,Se,Z,je.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let pe=B.isArrayCamera?se:X;if(!S.frustumCulled||S.intersectsFrustum(pe)){let ce=Pe.update(S),Se=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),je.copy(ce.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(Te)),Array.isArray(Se)){let Ye=ce.groups;for(let I=0,j=Ye.length;I<j;I++){let V=Ye[I],re=Se[V.materialIndex];re&&re.visible&&R.push(S,ce,re,Z,je.z,V,B)}}else Se.visible&&R.push(S,ce,Se,Z,je.z,null,B)}}}let oe=S.children;for(let pe=0,ce=oe.length;pe<ce;pe++)xt(oe[pe],B,Z,J)}function Ut(S,B,Z,J){let{opaque:Y,transmissive:oe,transparent:pe}=S;b.setupLightsView(Z),ae===!0&&ue.setGlobalState(P.clippingPlanes,Z),J&&Ve.viewport(ge.copy(J)),Y.length>0&&Lt(Y,B,Z),oe.length>0&&Lt(oe,B,Z),pe.length>0&&Lt(pe,B,Z),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function qt(S,B,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let V=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new Pn(1,1,{generateMipmaps:!0,type:V?Wi:xi,minFilter:ti,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}let oe=b.state.transmissionRenderTarget[J.id],pe=J.viewport||ge;oe.setSize(pe.z*P.transmissionResolutionScale,pe.w*P.transmissionResolutionScale);let ce=P.getRenderTarget(),Se=P.getActiveCubeFace(),Ye=P.getActiveMipmapLevel();P.setRenderTarget(oe),P.getClearColor(H),Ie=P.getClearAlpha(),Ie<1&&P.setClearColor(16777215,.5),P.clear(),Le&&U.render(Z);let I=P.toneMapping;P.toneMapping=is;let j=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),ae===!0&&ue.setGlobalState(P.clippingPlanes,J),Lt(S,Z,J),vt.updateMultisampleRenderTarget(oe),vt.updateRenderTargetMipmap(oe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let V=!1;for(let re=0,we=B.length;re<we;re++){let ze=B[re],{object:D,geometry:te,material:Q,group:tt}=ze;if(Q.side===fn&&D.layers.test(J.layers)){let Je=Q.side;Q.side=ei,Q.needsUpdate=!0,k(D,Z,J,te,Q,tt),Q.side=Je,Q.needsUpdate=!0,V=!0}}V===!0&&(vt.updateMultisampleRenderTarget(oe),vt.updateRenderTargetMipmap(oe))}P.setRenderTarget(ce,Se,Ye),P.setClearColor(H,Ie),j!==void 0&&(J.viewport=j),P.toneMapping=I}function Lt(S,B,Z){let J=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,oe=S.length;Y<oe;Y++){let pe=S[Y],{object:ce,geometry:Se,group:Ye}=pe,I=pe.material;I.allowOverride===!0&&J!==null&&(I=J),ce.layers.test(Z.layers)&&k(ce,B,Z,Se,I,Ye)}}function k(S,B,Z,J,Y,oe){z!==null&&Y.isNodeMaterial&&z.setObject(S,Y),S.onBeforeRender(P,B,Z,J,Y,oe),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(P,B,Z,J,S,oe),Y.transparent===!0&&Y.side===fn&&Y.forceSinglePass===!1?(Y.side=ei,Y.needsUpdate=!0,P.renderBufferDirect(Z,B,J,Y,S,oe),Y.side=Qs,Y.needsUpdate=!0,P.renderBufferDirect(Z,B,J,Y,S,oe),Y.side=fn):P.renderBufferDirect(Z,B,J,Y,S,oe),S.onAfterRender(P,B,Z,J,Y,oe)}function de(S){let B=0;for(let Z of S)Z.texture!==null&&B++;return B}function Ae(S,B,Z){B.isScene!==!0&&(B=at);let J=ot.get(S),Y=b.state.lights,oe=b.state.shadowsArray,pe=Y.state.version,ce=_e.getParameters(S,Y.state,oe,B,Z,b.state.lightProbeGridArray),Se=_e.getProgramCacheKey(ce),Ye=J.programs;J.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let I=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;J.envMap=C.get(S.envMap||J.environment,I),J.envMapRotation=J.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Ye===void 0&&(S.addEventListener("dispose",T),Ye=new Map,J.programs=Ye,J.programVariants=new Map);let j=Ye.get(Se);if(j!==void 0){if(J.currentProgram===j&&J.lightsStateVersion===pe)return We(S,ce),j}else ce.uniforms=_e.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,Z,ce),S.onBeforeCompile(ce,P),j=_e.acquireProgram(ce,Se),Ye.set(Se,j),J.uniforms=ce.uniforms;let V=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(V.clippingPlanes=ue.uniform),We(S,ce),J.needsLights=wt(S),J.lightsStateVersion=pe,J.needsLights&&(V.ambientLightColor.value=Y.state.ambient,V.lightProbe.value=Y.state.probe,V.sunLights.value=Y.state.sun,V.sunLightShadows.value=Y.state.sunShadow,V.directionalLights.value=Y.state.directional,V.directionalLightShadows.value=Y.state.directionalShadow,V.spotLights.value=Y.state.spot,V.spotLightShadows.value=Y.state.spotShadow,V.rectAreaLights.value=Y.state.rectArea,V.ltc_1.value=Y.state.rectAreaLTC1,V.ltc_2.value=Y.state.rectAreaLTC2,V.pointLights.value=Y.state.point,V.pointLightShadows.value=Y.state.pointShadow,V.hemisphereLights.value=Y.state.hemi,V.sunShadowMatrix.value=Y.state.sunShadowMatrix,V.sunShadowCascade.value=Y.state.sunShadowCascade,V.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,V.spotLightMatrix.value=Y.state.spotLightMatrix,V.spotLightMap.value=Y.state.spotLightMap,V.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.numLightProbeGrids=de(b.state.lightProbeGridArray),J.currentProgram=j,J.uniformsList=null,j}function $(S,B,Z,J,Y){let oe=ot.get(S),pe=oe.currentProgram.id+","+J+","+Y,ce=oe.programVariants.get(pe);return ce===void 0?(ce=Ae(S,B,Z),oe.programVariants.set(pe,ce)):(oe.currentProgram=ce,oe.uniformsList=null,oe.outputColorSpace=J,oe.toneMapping=Y),ce}function be(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=ma.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function We(S,B){let Z=ot.get(S);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Oe(S,B,Z,J,Y){B.isScene!==!0&&(B=at),vt.resetTextureUnits();let oe=B.fog,pe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,ce=fe===null?P.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:sn.workingColorSpace,Se=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ye=C.get(J.envMap||pe,Se),I=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,j=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),V=!!Z.morphAttributes.position,re=!!Z.morphAttributes.normal,we=!!Z.morphAttributes.color,ze=is;J.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ze=P.toneMapping);let D=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,te=D!==void 0?D.length:0,Q=ot.get(J),tt=b.state.lights;if(ae===!0&&(Ce===!0||S!==he)){let Qt=S===he&&J.id===ee;ue.setState(J,S,Qt)}let Je=!1,Ht=!1;J.version===Q.__version?Q.needsLights&&Q.lightsStateVersion!==tt.state.version||Y.isBatchedMesh&&Q.batching===!1||!Y.isBatchedMesh&&Q.batching===!0||Y.isBatchedMesh&&Q.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Q.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Q.instancing===!1||!Y.isInstancedMesh&&Q.instancing===!0||Y.isSkinnedMesh&&Q.skinning===!1||!Y.isSkinnedMesh&&Q.skinning===!0||Y.isInstancedMesh&&Q.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Q.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Q.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Q.instancingMorph===!1&&Y.morphTexture!==null||Q.envMap!==Ye||J.fog===!0&&Q.fog!==oe||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==ue.numPlanes||Q.numIntersection!==ue.numIntersection)||Q.vertexAlphas!==I||Q.vertexTangents!==j||Q.morphTargets!==V||Q.morphNormals!==re||Q.morphColors!==we||Q.morphTargetsCount!==te||Q.numLightProbeGrids!==de(b.state.lightProbeGridArray)?Je=!0:(Q.outputColorSpace!==ce||Q.toneMapping!==ze)&&(Ht=!0):(Je=!0,Q.__version=J.version);let ht=Q.currentProgram;(Je===!0||Ht===!0)&&(ht=Ht===!0?$(J,B,Y,ce,ze):Ae(J,B,Y),z&&J.isNodeMaterial&&z.onUpdateProgram(J,ht,Q));let Dt=!1,rn=!1,Xt=!1,_t=ht.getUniforms(),tn=Q.uniforms;if(Ve.useProgram(ht.program)&&(Dt=!0,rn=!0,Xt=!0),J.id!==ee&&(ee=J.id,rn=!0),Dt||he!==S){Ve.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),_t.setValue(O,"projectionMatrix",S.projectionMatrix),_t.setValue(O,"viewMatrix",S.matrixWorldInverse);let Yt=_t.map.cameraPosition;Yt!==void 0&&Yt.setValue(O,dt.setFromMatrixPosition(S.matrixWorld)),At.logarithmicDepthBuffer&&_t.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_t.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),he!==S&&(he=S,rn=!0,Xt=!0)}if(Q.needsLights&&(tt.state.sunShadowMap.length>0&&_t.setValue(O,"sunShadowMap",tt.state.sunShadowMap,vt),tt.state.directionalShadowMap.length>0&&_t.setValue(O,"directionalShadowMap",tt.state.directionalShadowMap,vt),tt.state.spotShadowMap.length>0&&_t.setValue(O,"spotShadowMap",tt.state.spotShadowMap,vt),tt.state.pointShadowMap.length>0&&_t.setValue(O,"pointShadowMap",tt.state.pointShadowMap,vt)),Y.isSkinnedMesh){_t.setOptional(O,Y,"bindMatrix"),_t.setOptional(O,Y,"bindMatrixInverse");let Qt=Y.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),_t.setValue(O,"boneTexture",Qt.boneTexture,vt))}Y.isBatchedMesh&&(_t.setOptional(O,Y,"batchingTexture"),_t.setValue(O,"batchingTexture",Y._matricesTexture,vt),_t.setOptional(O,Y,"batchingIdTexture"),_t.setValue(O,"batchingIdTexture",Y._indirectTexture,vt),_t.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_t.setValue(O,"batchingColorTexture",Y._colorsTexture,vt));let yt=Z.morphAttributes;if((yt.position!==void 0||yt.normal!==void 0||yt.color!==void 0)&&ye.update(Y,Z,ht),(rn||Q.receiveShadow!==Y.receiveShadow)&&(Q.receiveShadow=Y.receiveShadow,_t.setValue(O,"receiveShadow",Y.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(tn.envMapIntensity.value=B.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=$1()),rn){if(_t.setValue(O,"toneMappingExposure",P.toneMappingExposure),Q.needsLights&&lt(tn,Xt),oe&&J.fog===!0&&Xe.refreshFogUniforms(tn,oe),Xe.refreshMaterialUniforms(tn,J,Re,st,b.state.transmissionRenderTarget[S.id]),Q.needsLights&&Q.numLightProbeGrids>0){let Qt=_,Yt=0;for(let en of b.state.lightProbeGridArray)en.texture!==null&&(Qt.textures[Yt]=en.texture,Qt.min[Yt]=en.boundingBox.min,Qt.max[Yt]=en.boundingBox.max,Qt.resolution[Yt]=en.resolution,Yt++);for(let en in Qt)Qt[en].length=Yt;tn.probesSH.value=Qt.textures,tn.probesMin.value=Qt.min,tn.probesMax.value=Qt.max,tn.probesResolution.value=Qt.resolution}ma.upload(O,be(Q),tn,vt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ma.upload(O,be(Q),tn,vt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_t.setValue(O,"center",Y.center),_t.setValue(O,"modelViewMatrix",Y.modelViewMatrix),_t.setValue(O,"normalMatrix",Y.normalMatrix),_t.setValue(O,"modelMatrix",Y.matrixWorld),J.uniformsGroups!==void 0){let Qt=J.uniformsGroups;for(let Yt=0,en=Qt.length;Yt<en;Yt++){let dn=Qt[Yt];pt.update(dn,ht),pt.bind(dn,ht)}}return ht}function lt(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function wt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(S,B,Z){let J=ot.get(S);J.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ot.get(S.texture).__webglTexture=B,ot.get(S.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let Z=ot.get(S);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,Z=0){fe=S,q=B,K=Z;let J=null,Y=!1,oe=!1;if(S){let ce=ot.get(S);if(ce.__useDefaultFramebuffer!==void 0){Ve.bindFramebuffer(O.FRAMEBUFFER,ce.__webglFramebuffer),ge.copy(S.viewport),Be.copy(S.scissor),nt=S.scissorTest,Ve.viewport(ge),Ve.scissor(Be),Ve.setScissorTest(nt),ee=-1;return}else if(ce.__webglFramebuffer===void 0)vt.setupRenderTarget(S);else if(ce.__hasExternalTextures)vt.rebindTextures(S,ot.get(S.texture).__webglTexture,ot.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let I=S.depthTexture;if(ce.__boundDepthTexture!==I){if(I!==null&&ot.has(I)&&(S.width!==I.image.width||S.height!==I.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(S)}}let Se=S.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(oe=!0);let Ye=ot.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?J=Ye[B][Z]:J=Ye[B],Y=!0):S.samples>0&&vt.useMultisampledRTT(S)===!1?J=ot.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?J=Ye[Z]:J=Ye,ge.copy(S.viewport),Be.copy(S.scissor),nt=S.scissorTest}else ge.copy(Qe).multiplyScalar(Re).floor(),Be.copy(Ct).multiplyScalar(Re).floor(),nt=xe;if(Z!==0&&(J=W),Ve.bindFramebuffer(O.FRAMEBUFFER,J)&&Ve.drawBuffers(S,J),Ve.viewport(ge),Ve.scissor(Be),Ve.setScissorTest(nt),Y){let ce=ot.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,ce.__webglTexture,Z)}else if(oe){let ce=B;for(let Se=0;Se<S.textures.length;Se++){let Ye=ot.get(S.textures[Se]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Se,Ye.__webglTexture,Z,ce)}}else if(S!==null&&Z!==0){let ce=ot.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ce.__webglTexture,Z)}ee=-1};function St(S){let B=ot.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=At.textureFormatReadable(S.format),B.__typeReadable=At.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,Z,J,Y,oe,pe,ce=0){if(!(S&&S.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe],Array.isArray(Se)&&(Se=Se[0])),Se){Ve.bindFramebuffer(O.FRAMEBUFFER,Se);try{let Ye=S.textures[ce],I=Ye.format,j=Ye.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ce);let V=St(Ye);if(V.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(V.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-J&&Z>=0&&Z<=S.height-Y&&O.readPixels(B,Z,J,Y,Ne.convert(I),Ne.convert(j),oe)}finally{let Ye=fe!==null?ot.get(fe).__webglFramebuffer:null;Ve.bindFramebuffer(O.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(S,B,Z,J,Y,oe,pe,ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe],Array.isArray(Se)&&(Se=Se[0])),Se)if(B>=0&&B<=S.width-J&&Z>=0&&Z<=S.height-Y){Ve.bindFramebuffer(O.FRAMEBUFFER,Se);let Ye=S.textures[ce],I=Ye.format,j=Ye.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ce);let V=St(Ye);if(V.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(V.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.bufferData(O.PIXEL_PACK_BUFFER,oe.byteLength,O.STREAM_READ),O.readPixels(B,Z,J,Y,Ne.convert(I),Ne.convert(j),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let we=fe!==null?ot.get(fe).__webglFramebuffer:null;Ve.bindFramebuffer(O.FRAMEBUFFER,we);let ze=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ld(O,ze,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,oe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(re),O.deleteSync(ze),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,Z=0){let J=Math.pow(2,-Z),Y=Math.floor(S.image.width*J),oe=Math.floor(S.image.height*J),pe=B!==null?B.x:0,ce=B!==null?B.y:0;vt.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,pe,ce,Y,oe),Ve.unbindTexture()},this.copyTextureToTexture=function(S,B,Z=null,J=null,Y=0,oe=0){let pe,ce,Se,Ye,I,j,V,re,we,ze=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(Z!==null)pe=Z.max.x-Z.min.x,ce=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Ye=Z.min.x,I=Z.min.y,j=Z.isBox3?Z.min.z:0;else{let _t=Math.pow(2,-Y);pe=Math.floor(ze.width*_t),ce=Math.floor(ze.height*_t),S.isDataArrayTexture?Se=ze.depth:S.isData3DTexture?Se=Math.floor(ze.depth*_t):Se=1,Ye=0,I=0,j=0}J!==null?(V=J.x,re=J.y,we=J.z):(V=0,re=0,we=0);let D=Ne.convert(B.format),te=Ne.convert(B.type),Q;B.isData3DTexture?(vt.setTexture3D(B,0),Q=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(vt.setTexture2DArray(B,0),Q=O.TEXTURE_2D_ARRAY):(vt.setTexture2D(B,0),Q=O.TEXTURE_2D),Ve.activeTexture(O.TEXTURE0),Ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),Ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ve.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let tt=Ve.getParameter(O.UNPACK_ROW_LENGTH),Je=Ve.getParameter(O.UNPACK_IMAGE_HEIGHT),Ht=Ve.getParameter(O.UNPACK_SKIP_PIXELS),ht=Ve.getParameter(O.UNPACK_SKIP_ROWS),Dt=Ve.getParameter(O.UNPACK_SKIP_IMAGES);Ve.pixelStorei(O.UNPACK_ROW_LENGTH,ze.width),Ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ze.height),Ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Ye),Ve.pixelStorei(O.UNPACK_SKIP_ROWS,I),Ve.pixelStorei(O.UNPACK_SKIP_IMAGES,j);let rn=S.isDataArrayTexture||S.isData3DTexture,Xt=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let _t=ot.get(S),tn=ot.get(B),yt=ot.get(_t.__renderTarget),Qt=ot.get(tn.__renderTarget);Ve.bindFramebuffer(O.READ_FRAMEBUFFER,yt.__webglFramebuffer),Ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Yt=0;Yt<Se;Yt++)rn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.get(S).__webglTexture,Y,j+Yt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.get(B).__webglTexture,oe,we+Yt)),O.blitFramebuffer(Ye,I,Ye+pe,I+ce,V,re,V+pe,re+ce,O.DEPTH_BUFFER_BIT,O.NEAREST);Ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||S.isRenderTargetTexture||ot.has(S)){let _t=ot.get(S),tn=ot.get(B);Ve.bindFramebuffer(O.READ_FRAMEBUFFER,y),Ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let yt=0;yt<Se;yt++)rn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.__webglTexture,Y,j+yt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,Y),Xt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tn.__webglTexture,oe,we+yt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,tn.__webglTexture,oe),Y!==0?O.blitFramebuffer(Ye,I,Ye+pe,I+ce,V,re,V+pe,re+ce,O.COLOR_BUFFER_BIT,O.NEAREST):Xt?O.copyTexSubImage3D(Q,oe,V,re,we+yt,Ye,I,pe,ce):O.copyTexSubImage2D(Q,oe,V,re,Ye,I,pe,ce);Ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Xt?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Q,oe,V,re,we,pe,ce,Se,D,te,ze.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Q,oe,V,re,we,pe,ce,Se,D,ze.data):O.texSubImage3D(Q,oe,V,re,we,pe,ce,Se,D,te,ze):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,oe,V,re,pe,ce,D,te,ze.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,oe,V,re,ze.width,ze.height,D,ze.data):O.texSubImage2D(O.TEXTURE_2D,oe,V,re,pe,ce,D,te,ze);Ve.pixelStorei(O.UNPACK_ROW_LENGTH,tt),Ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Je),Ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Ht),Ve.pixelStorei(O.UNPACK_SKIP_ROWS,ht),Ve.pixelStorei(O.UNPACK_SKIP_IMAGES,Dt),oe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Q),Ve.unbindTexture()},this.initRenderTarget=function(S){ot.get(S).__webglFramebuffer===void 0&&vt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?vt.setTextureCube(S,0):S.isData3DTexture?vt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?vt.setTexture2DArray(S,0):vt.setTexture2D(S,0),Ve.unbindTexture()},this.resetState=function(){q=0,K=0,fe=null,Ve.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}};var Bo=[-4,-34.5],Er=[[-10.6,-34.5],[2.6,-44],[-7.8,-30.8],[-1,-30.2],[-9.6,-44],[2,-31.5]],Sp=[.75,1.5,2.6,1.05,1.9,3.5],Iu=.4,va=30,K1=.75,kc=1.9,Cp=.5,Bu=20,Pp=.0045,bp=i=>Er.reduce((e,t)=>e+t[i],0)/6,Ep=Er.map(i=>[(bp(0)-i[0])/va,(bp(1)-i[1])/va]),Rp=(i,e,t)=>-K1*Math.exp(-((e-i[0])**2+(t-i[1])**2)/(2*kc*kc)),j1=(i,e)=>Cp*(Math.hypot(e-Bo[1],Bu)-Bu)+Pp*(i-Bo[0])**2,Lu=(i,e)=>j1(i,e)+Er.reduce((t,n)=>t+Rp(n,i,e),0);function Tp(i,e,t){let n=Er[i],s=6*Rp(n,e,t)/(kc*kc);return[2*Pp*(e-Bo[0])+Ep[i][0]-s*(e-n[0]),Cp*(t-Bo[1])/Math.hypot(t-Bo[1],Bu)+Ep[i][1]-s*(t-n[1])]}function Dp(i,e=[3,-100]){let t=11,n=()=>(t=t*16807%2147483647)/2147483647,s=Er.map(()=>e.slice()),r=Er.map(()=>[]),a=[{t:0,p:e.slice(),i:-1}],o=e.slice(),l=Er.map((c,h)=>{let d=Tp(h,...o);return{i:h,t0:0,t1:Sp[h]*(.7+.3*n()),to:[o[0]-va*d[0],o[1]-va*d[1]]}});for(;;){let c=l.reduce((f,g)=>g.t1<f.t1?g:f);if(c.t1>i)break;let{i:h}=c,d=s[h];r[h].push({t0:c.t0,t1:c.t1,a:d.slice(),b:c.to.slice()}),o=[o[0]+(c.to[0]-d[0])/6,o[1]+(c.to[1]-d[1])/6],s[h]=c.to,a.push({t:c.t1+Iu/2,p:o.slice(),i:h});let u=Tp(h,...o);c.t0=c.t1+Iu,c.t1=c.t0+Sp[h]*(.85+.3*n()),c.to=[o[0]-va*u[0],o[1]-va*u[1]]}return{rides:r,shared:a,link:Iu}}function $n(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ip(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let A=0;A<a[h].length;++A)f.push(a[h][A][u]);let g=Ip(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Ip(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ln(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let A=h.getComponent(u,g);o.setComponent(u+d,g,A)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var yi=16774114,e_=15904908,t_=15237226,Lo=2760236,Bp=16751150;function Ke(i,e,{tint:t=0,at:n=[0,0,0],rot:s=[0,0,0],scale:r=[1,1,1],yaw:a=0}={}){let o=i.index?i.toNonIndexed():i,l=new Wt().compose(new F(...n),new yn().setFromEuler(new Ri(...s)),new F(...r));o.applyMatrix4(l),a&&o.applyMatrix4(new Wt().makeRotationY(a));let c=o.attributes.position.count,h=new Et(e);return o.deleteAttribute("uv"),o.setAttribute("color",new It(Float32Array.from({length:c*3},(d,u)=>[h.r,h.g,h.b][u%3]),3)),o.setAttribute("tint",new It(new Float32Array(c).fill(t),1)),o}var Kn=(i,e=22,t=16)=>new ts(i,e,t),n_=i=>new po(i.map(e=>new ke(...e)),28),Np=(i,e,t)=>new vr(new dr(new F(...i),new F(...e)),1,t,12);function i_(){let t=new Vs;t.absellipse(.5-.115,0,.115,.115,-Math.PI/2,Math.PI/2),t.absellipse(-.5+.115,0,.115,.115,Math.PI/2,Math.PI*1.5);let n=new gr(t,{depth:.022,bevelEnabled:!0,bevelSize:.01,bevelThickness:.008,bevelSegments:2,curveSegments:14,steps:1});n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)+1.5*Math.max(0,Math.abs(s.getX(r))-.3)**2);return n.computeVertexNormals(),n}var li=(i,e=1,t=0,n=0,s=0)=>{let r=i.attributes.position,a=new Float32Array(r.count*4);for(let o=0;o<r.count;o++)a.set([typeof e=="function"?e(r.getY(o)):e,t,n,s],o*4);return i.setAttribute("limb",new It(a,4)),i},Lp=(i,e,t)=>new vr(new dr(new F(...i),new F(...e)),6,t,8);function s_(i){let e=new ra([[0,0,0],[0,.13,-.012],[0,.27*i,-.05],[0,.385*i,-.125*i],[0,.44*i,-.225*i]].map(r=>new F(...r))),t=new vr(e,18,1,16),n=t.attributes.position,s=new F;for(let r=0;r<=18;r++){let a=r/18;e.getPointAt(a,s);let o=.146*Math.pow(1-a,.8)+.012;for(let l=0;l<=16;l++){let c=r*17+l;n.setXYZ(c,s.x+(n.getX(c)-s.x)*o,s.y+(n.getY(c)-s.y)*o,s.z+(n.getZ(c)-s.z)*o)}}return t.computeVertexNormals(),[t,[s.x,s.y+.735,s.z]]}var r_=.5,a_=1.02;function Up({left:i=!1,belly:e=1,long:t=1,beard:n=1,braid:s=!1,eyes:r=!1,pack:a=!1,mitt:o=1,lens:l=Bp}={}){let c=(A,p,m={})=>Ke(A,p,{yaw:r_,...m}),h=(A,p,m={},M=0)=>li(Ke(A,p,{yaw:a_,...m}),1,1,0,M),[d,u]=s_(t),f=(A=11,p=8)=>[A,p],g=$n([li(Ke(i_(),yi,{tint:.82,at:[0,.012,0]}),0),...[-.17,.17].flatMap(A=>[li(Ke(Kn(.075,...f()),Lo,{at:[A,.085,.012],scale:[.95,.78,1.45]}),0),li(Ke(new gi(.035,.02,.17),l,{at:[A,.105,.02]}),0),li(Ke(Lp([A,.11,0],[A*.55,.27,0],.066),Lo),p=>Bn.smoothstep(p,.1,.27))]),li(c(n_([[0,.2],[.13,.205],[.195,.25],[.212,.32],[.195,.41],[.15,.5],[.09,.56],[0,.575]]),yi,{tint:1,scale:[e,1,e]})),li(c(new ns(.206*e,.022,6,24),Lo,{rot:[Math.PI/2,0,0],at:[0,.315,0]})),li(c(new gi(.07,.06,.03),Bp,{at:[0,.315,.215*e]})),...a?[li(c(Kn(1,...f()),8010530,{at:[0,.4,-.21],scale:[.13,.15,.09]})),li(c(Kn(1,...f()),15319178,{at:[0,.5,-.22],scale:[.12,.045,.05]}))]:[],...[-1,1].flatMap(A=>[li(c(Lp([A*.15,.47,0],[A*.33,.43,.06],.056),yi,{tint:1}),1,0,A),li(c(Kn(.056,...f()),yi,{tint:1,at:[A*.33,.43,.06]}),1,0,A),li(c(Kn(.066*o,...f()),yi,{at:[A*.385,.425,.08]}),1,0,A)]),h(Kn(.145,16,12),e_,{at:[0,.64,.01]}),h(Kn(1,18,12),yi,{at:[0,.545,.092],scale:[.135,.175*Math.sqrt(n),.088]}),...s?[0,1,2].map(A=>h(Kn(.052-.009*A,...f()),A%2?16769728:yi,{at:[0,.425-.062*A,.15-.004*A]})):[h(Kn(1,14,10),yi,{at:[0,.545-.115*n,.135],scale:[.075,.12*n,.05],rot:[-.25,0,0]})],...[-1,1].map(A=>h(Kn(1,...f()),yi,{at:[A*.055,.607,.15],scale:[.066,.03,.035],rot:[0,0,-A*.35]})),h(Kn(.048,...f()),t_,{at:[0,.64,.172]}),...r?[-1,1].flatMap(A=>[h(Kn(.04,...f()),16777215,{at:[A*.052,.692,.128]}),h(Kn(.017,10,8),Lo,{at:[A*.05,.69,.164]})]):[h(Kn(1,16,10),Lo,{at:[0,.692,.052],scale:[.138,.05,.112]}),h(Kn(1,16,10),l,{at:[0,.692,.082],scale:[.108,.036,.094]})],h(new ns(.152,.04,9,22),yi,{rot:[Math.PI/2-.1,0,0],at:[0,.742,0]}),h(d,yi,{tint:1,at:[0,.735,0]},1),h(Kn(.04,...f()),yi,{at:[u[0],u[1]+.003,u[2]-.007]},1),li(c(new ns(.115,.036,8,18),yi,{tint:.35,rot:[Math.PI/2+.12,0,0],at:[0,.545,.005]}))]);if(i){g.scale(1,1,-1);let A=g.attributes;for(let p of Object.keys(A)){let m=A[p],M=m.itemSize;for(let E=0;E<m.count;E+=3)for(let _=0;_<M;_++){let R=m.array,b=(E+1)*M+_,v=(E+2)*M+_,x=R[b];R[b]=R[v],R[v]=x}}}return g}var Fp=`attribute vec3 color;attribute float tint;attribute vec4 limb;uniform vec3 up,tip;uniform vec4 pose,arms;uniform float side,nod;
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
    p=mix(a,d+e,w); n=normalize(mix(na,nd,w)); }`,Op=`varying vec3 k,n,w;varying float day;uniform float show;uniform vec4 pt;void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=SUN; if(!gl_FrontFacing) N=-N; float d=dot(N,L)*.5+.5, r=pow(1.-max(0.,dot(N,V)),3.), s=smoothstep(.30,.86,d)*(.35+.65*day);
    vec3 c=k*mix(vec3(.40,.24,.46),vec3(1.26,1.09,.94),s); c+=k*vec3(.34,.18,.28)*max(0.,-N.y)*.8; c+=vec3(1.,.62,.46)*r*(.12+.55*day)*smoothstep(.35,.85,d); c+=vec3(.34,.30,.26)*day*pow(max(0.,dot(reflect(-L,N),V)),28.);
    vec3 g=pt.xyz-w; float a=dot(g,g); c+=(k*.8+.2)*vec3(1.,.10,.36)*pt.w*max(0.,dot(N,g)/sqrt(a)+.35)*1.3/(1.+a*.10); gl_FragColor=vec4(c,show); }`;function zp(i,e,t,n,s){let r={c:{value:new Et(i)},up:{value:new F(0,1,0)},tip:{value:new F},pose:{value:new Rt},arms:{value:new Rt},side:{value:e?-1:1},nod:{value:0},show:{value:1},foot:{value:new F},flat_:{value:new F(0,1,0)}},a={...t,...r};return{uniforms:r,skin:new Tt({transparent:!0,uniforms:a,vertexShader:`${n}${Fp}uniform vec3 c;varying vec3 k,n,w;varying float day;void main(){vec3 p,m;ride(p,m);k=mix(color,c,tint);n=normalize(mat3(modelMatrix)*m);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:s(n+Op)}),shade:new Tt({...Gc,uniforms:a,vertexShader:`${n}${Fp}uniform vec3 foot,flat_;varying vec3 w;varying float up_;void main(){vec3 p,m;ride(p,m);vec3 q=(modelMatrix*vec4(p,1.)).xyz;up_=dot(q-foot,flat_);w=q-SUN*(up_/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:s(n+"varying vec3 w;varying float up_;uniform float show;void main(){gl_FragColor=vec4(mix(vec3(1.),dark(w),show*(1.-smoothstep(1.,6.5,up_)*.45)),1.);}")})}}var Gc={blending:xr,blendEquation:Yl,blendSrc:bs,blendDst:bs,depthTest:!1,depthWrite:!1,transparent:!0,side:fn},kp=(i,e,t)=>new Tt({transparent:!0,side:fn,uniforms:{...i,show:{value:1}},vertexShader:`${e}attribute vec3 color;varying vec3 k,n,w;varying float day;void main(){k=color;n=normal;w=position;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:t(e+Op)});var{smoothstep:Vn,clamp:gn}=Bn,kn=(i,e,t)=>i+(e-i)*t,An=(()=>{let i=23;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),Cs=(i,e,t)=>new F(i,e,t),o_=Cs(1,1,1),Si=Math.PI*2,Pr=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),wi=(i,e)=>{if(i<=e[0])return e[1];for(let t=2;t<e.length;t+=2)if(i<e[t])return kn(e[t-1],e[t+1],Vn(i,e[t-2],e[t]));return e.at(-1)},Ps=-4,Gn=36,Yp=16752262,Yu=14.2,Rn=2824243,ci=16774114,wa=15903036,Zp=15742335,Sa=1778496,Xc=1226144,bi=14274518,Ei=7.5,Fu=2,Qc=Ei+2.75,Uo=Qc+1,Hn=21,Qu=30,l_=[.3,3.1,6.1,7.3,9.6,11.8,14.2,17,20,23.4,27.5,31.5],Wn=-1,xn=-2,qc=-3,Nu=-4,c_=64,h_=65,Gp=66,Vp=67,Jp=68,u_=69,f_=70,Js=Cs(-.17,.45,-1).normalize(),Cr=[-31,-64,60],d_=i=>i.toArray().map(e=>e.toFixed(4)).join(),$p=`uniform float time,plain;uniform sampler2D nz;const vec3 S=vec3(${d_(Js)});
  float hash(float n){return fract(sin(n*91.7)*4375.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float ns(vec2 p){vec2 i=floor(p),f=p-i;return texture2D(nz,(i+f*f*(3.-2.*f)+.5)/128.).r;}
  vec3 rim(float a){return mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a));}
  vec3 haze(vec3 c,vec3 w){ float d=length(w-cameraPosition); return mix(c,rim((w.x-cameraPosition.x)/max(8.,cameraPosition.z-w.z)),smoothstep(34.,120.,d)*.92); }
  // what a shiny surface sees: the evening sky, the glow round the light, and the glitter path under the disc
  vec3 sky(vec3 d,float sun){ float s=max(0.,dot(d,S)); vec3 c=mix(rim(d.x/(.35+abs(d.z))),vec3(.80,.30,.52),smoothstep(0.,.75,d.y)); if(d.y<0.) c=mix(c,vec3(.55,.05,.20),smoothstep(0.,-.25,d.y));
    float p=d.z<0.?d.x/-d.z+.10:9.; c=mix(c,vec3(dot(c,vec3(.4,.4,.2)))*vec3(1.05,.95,1.),.30); return c+sun*(vec3(1.,.72,.36)*(pow(s,420.)*7.+pow(s,30.)*.75)+vec3(1.,.62,.30)*exp(-p*p*70.)*exp(-max(d.y,0.)*4.)*.7); }`,Kp=`${$p} uniform highp sampler2DShadow s0,s1; uniform mat4 m0,m1; uniform sampler2D lm; uniform float lk;
  float look(highp sampler2DShadow m,vec3 u,float r){ if(any(lessThan(u,vec3(.002)))||any(greaterThan(u,vec3(.998)))) return 1.; if(plain>.5) return texture(m,u); return (texture(m,u)+texture(m,u+vec3(r,.35*r,0.))+texture(m,u+vec3(-.8*r,.7*r,0.))+texture(m,u+vec3(-.2*r,-r,0.)))*.25; }
  float fixed_(vec3 w){ return look(s0,(m0*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.0012),.0009); }
  float moving(vec3 w){ return look(s1,(m1*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.002),.0016); }
  float cloud(vec2 p){ if(plain>.5) return .85; return mix(.66,1.,smoothstep(.30,.62,ns(p*.055+vec2(time*.035,-time*.012))*.75+ns(p*.13+vec2(time*.05,3.))*.25)); }
  vec2 baked(vec2 p){ vec2 u=(p-vec2(${Cr[0]}.,${Cr[1]}.))/${Cr[2]}.; vec2 e=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(0.),vec2(.04),1.-u); return texture2D(lm,u).rg*lk*e.x*e.y; } // how much of the sun and of the sky is hidden
  vec3 lit(vec3 k,vec3 N,float sun,float ao){ vec3 a=mix(vec3(.46,.12,.26),vec3(.40,.34,.56),N.y*.5+.5)+vec3(.46,.44,.44)*max(0.,N.z); return k*(a*ao+vec3(2.75,1.62,.86)*max(0.,dot(N,S))*sun); }
  // everything that lies flat on the board
  vec3 flat_(vec3 k,vec3 N,vec3 w,float shine,float metal){ vec2 b=baked(w.xz); float hi=smoothstep(.16,.20,w.y-(${Ps}.)), sun=mix(1.-b.x,hi>0.?fixed_(w+vec3(0,.05,0)):1.,hi)*moving(w)*cloud(w.xz), ao=1.-b.y*.9*(1.-hi); vec3 V=normalize(cameraPosition-w), R=reflect(-V,N); float F=.04+.96*pow(1.-max(0.,dot(N,V)),4.);
    return mix(lit(k,N,sun,ao)+sky(R,sun)*F*shine*ao*(.45+.55*sun),k*(sky(R,sun)*(.50+.70*sun)*1.35+vec3(.06)+vec3(1.6,1.2,.7)*max(0.,dot(N,S))*sun)*ao,metal); }`,p_="varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",Uu=(i,e,t)=>{let n=new Pn(e,t||e,{depthTexture:new Hi(e,t||e,_i)});return n.depthTexture.compareFunction=Co,n.depthTexture.minFilter=n.depthTexture.magFilter=Cn,n.depthTexture.name=i,n},Ou=(i,e,t,n)=>{let s=new Ss(-t,t,n,-n,1,260);return s.position.copy(e).addScaledVector(i,130),s.up.set(0,1,0),Math.abs(i.y)>.99&&s.up.set(0,0,-1),s.lookAt(e),s.updateMatrixWorld(!0),s},zu=i=>new Wt().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ba=new es(Uint8Array.from({length:16384},()=>An(0,256)),128,128,pa);ba.wrapS=ba.wrapT=ks;ba.magFilter=ba.minFilter=Cn;ba.needsUpdate=!0;var Mi={time:{value:0},nz:{value:ba},plain:{value:0},s0:{value:null},s1:{value:null},m0:{value:new Wt},m1:{value:new Wt},lm:{value:null},lk:{value:0}},Aa=(i={},e=!1)=>new Tt({uniforms:{...Mi,pw:{value:99},fl:{value:new F(.66,.64,7)},warn:{value:0},dim:{value:0},idle:{value:0},brown:{value:1},quiet:{value:0},...i},defines:e?{CAB:1}:{},vertexShader:`attribute vec3 color;attribute float tint;varying vec3 k,n,w,o;varying float l;varying vec4 lamp;
    #ifdef CAB
    attribute vec4 ia;attribute vec4 ib;
    #endif
    void main(){ k=color;l=tint;o=position;lamp=vec4(0.); vec3 p=position,q=normal; mat4 M=modelMatrix;
    #ifdef CAB
      lamp=ia; float c,s; if(l<-3.5){ vec2 a=vec2(sign(p.x)*.46,.18); c=cos(ib.x/.18);s=sin(ib.x/.18); p.xy-=a; p.xy=vec2(p.x*c+p.y*s,p.y*c-p.x*s); q.xy=vec2(q.x*c+q.y*s,q.y*c-q.x*s); if(a.x>0.){ c=cos(ib.y);s=sin(ib.y); float z=sign(p.z)*.33; p.z-=z; p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); p.z+=z; q.xz=vec2(q.x*c+q.z*s,q.z*c-q.x*s); } p.xy+=a; }
      else { c=cos(ib.z);s=sin(ib.z); p.y-=.2; p.xy=vec2(p.x*c-p.y*s,p.y*c+p.x*s); q.xy=vec2(q.x*c-q.y*s,q.y*c+q.x*s); c=cos(ib.w);s=sin(ib.w); p.yz=vec2(p.y*c-p.z*s,p.z*c+p.y*s); q.yz=vec2(q.y*c-q.z*s,q.z*c+q.y*s); p.y+=.2; }
      M=modelMatrix*instanceMatrix;
    #endif
      n=normalize(mat3(M)*q); vec4 g=M*vec4(p,1.); w=g.xyz; gl_Position=projectionMatrix*viewMatrix*g; }`,fragmentShader:Pr(`${Kp} varying vec3 k,n,w,o;varying float l;varying vec4 lamp;uniform float pw,warn,idle,dim,brown,quiet;uniform vec3 fl;
    void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),R=reflect(-V,N); float h=w.y-(${Ps}.), F=pow(1.-max(0.,dot(N,V)),4.);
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
        vec3 off=vec3(.018,.016,.05)+sky(R,sun)*(.07+F*.5), in_=mix(vec3(1.05,.62,.20),vec3(1.1,.90,.50),q)*v*(1.12-.34*smoothstep(.9,-.9,y)); float rack=smoothstep(-.02,-.10,y)*step(.10,fract(o.x*4.35+id)), led=step(.55,x)*step(x,.80)*step(abs(y+.42),.13); in_=mix(mix(off*1.6,in_,smoothstep(.2,.5,v)),in_*vec3(.62,.50,.46),rack*.6); in_*=brown; in_+=vec3(.10,.95,.62)*led*.8*step(.45,hash(floor(time*(2.+q*5.))+floor(o.x*8.7+id)*11.)); // racks with their lamps
        off+=idle*vec3(.10,1.,.62)*step(.55,x)*step(x,.80)*step(abs(y+.42),.15)*(.25+.75*smoothstep(.2,1.,sin(time*2.1-f*.9+q*1.2)))*.9; c=mix(off,in_+sky(R,sun)*F*.25,on); }
      else if(l<64.5) c=mix(vec3(.55,.50,.45),vec3(1.5,1.35,1.),.9);
      else if(l<65.5) c=mix(k*.55+sky(R,sun)*.06,vec3(2.2,.16,.10),lamp.x);
      else if(l<66.5) c=mix(k*.6,vec3(2.,.80,.05),lamp.y); else if(l<67.5) c=mix(k*.6,vec3(2.,.80,.05),lamp.z);
      else if(l<68.5) c=vec3(1.25,1.0,.62);
      else if(l<69.5){ float on=smoothstep(.0,.5,pw)*(pw<1.?step(.4,hash(floor(time*17.))):1.); c=mix(vec3(.03,.02,.05)+vec3(.05,.03,.06)*step(.5,fract(o.y*7.))+sky(R,sun)*.05,mix(vec3(1.,.46,.12),vec3(1.25,.98,.58),smoothstep(0.,1.5,o.y))*brown,on); }
      else c=mix(vec3(.30,.03,.04),vec3(2.4,.18,.12),warn);
      c*=1.-.72*dim*step(l,69.5); c*=1.-.30*idle*step(l,.5); c+=k*vec3(1.6,.05,.04)*warn*exp(-length(o.xy-vec2(2.18,5.6))*.9)*.5;
      c=mix(c,vec3(.36,.05,.17)*(.35+.9*dot(c,vec3(.3,.5,.2))),quiet); gl_FragColor=vec4(mix(haze(c,w),c,dim*.85),1.); }`)}),jp=new es(new Uint8Array([255,255,255,255]),1,1);jp.needsUpdate=!0;var Fo=(i,{c:e=16777215,shine:t=.6,metal:n=0,map:s,...r}={})=>new Tt({side:fn,transparent:!!s,depthWrite:!s,uniforms:{...Mi,kind:{value:i},c:{value:new Et(e)},shine:{value:t},metal:{value:n},map:{value:s||jp},head:{value:1e4},from:{value:-1},hot:{value:0},skip:{value:new ke(-9,-9)},run:{value:new ke(-9,0)},...r},vertexShader:`attribute vec2 a;attribute float e;varying vec3 w,n;varying vec2 v,u;varying float q;uniform float head;uniform int kind;
    void main(){ v=uv;u=a;q=e;n=normal; vec3 p=position; if(kind>2) p.y*=smoothstep(head+.02,head-.7,a.x); w=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:Pr(`${Kp} varying vec3 w,n;varying vec2 v,u;varying float q;uniform int kind;uniform vec3 c;uniform float shine,metal,head,from,hot;uniform vec2 skip,run;uniform sampler2D map;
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
      vec3 o=flat_(k,N,w,sh,me)+add; if(hot>0.) o=mix(o,vec3(1.7,.60,.10)+vec3(.5,.35,.1)*ns(w.xz*7.+time),clamp(hot*exp(-(head-u.x)*.75),0.,.92)); gl_FragColor=vec4(haze(o,w),a); }`)}),jt=(i,e,t)=>new gi(i,e,t),Mn=(i,e,t,n=24)=>new ws(i,e,t,n);function ni(i,e,t,n,s=.04){let r=new Vs,a=i/2-n,o=t/2-n;n=Math.max(.02,n-s+.04),r.absarc(a,o,n,0,Math.PI/2),r.absarc(-a,o,n,Math.PI/2,Math.PI),r.absarc(-a,-o,n,Math.PI,Math.PI*1.5),r.absarc(a,-o,n,Math.PI*1.5,Si);let l=new gr(r,{depth:e-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2,curveSegments:5});return l.rotateX(-Math.PI/2),l.translate(0,s,0),l}var em=(i,e,t,n,s=1)=>[Ke(jt(.34*s,.1*s,.26*s),wa,{tint:Wn,at:[i+n*.14*s,e,t]}),Ke(jt(.1*s,e,.26*s),wa,{tint:Wn,at:[i+n*.28*s,e/2,t]}),Ke(jt(.42*s,.1*s,.26*s),wa,{tint:Wn,at:[i+n*.46*s,.06*s,t]}),Ke(jt(.62*s,.05*s,.4*s),bi,{tint:Wn,at:[i+n*.46*s,.03*s,t]})],tm=i=>i.rows||7,nm=i=>(i.h-.85)/(tm(i)-1);function m_(i){let{w:e,h:t,d:n,body:s=3873880,trim:r=Zp}=i,a=[Ke(ni(e,t,n,.22),s,{tint:xn,at:[0,.3,0]}),Ke(ni(e+.14,.2,n+.14,.24),r,{tint:xn,at:[0,t+.22,0]}),Ke(ni(e-.5,.1,n-.5,.12),Rn,{at:[0,t+.38,0]}),Ke(ni(e+.12,.14,n+.12,.24),r,{tint:xn,at:[0,.26,0]})],o=6;for(let d of[-1,1])for(let u=0;u<o;u++)a.push(...em(d*e/2,.86,(u-(o-1)/2)*n/(o+.2),d));let l=6,c=tm(i),h=d=>(d-(l-1)/2)*e*.15;for(let d=0;d<c;d++){let u=.66+d*nm(i);u>1.62&&a.push(Ke(jt(e*.93,.035,.09),s,{tint:xn,at:[0,u-.17,n/2+.045]}));for(let f=0;f<l;f++)(Math.abs(h(f))>1.2||u>1.62)&&a.push(Ke(jt(e*.124,.27,.04),Sa,{tint:1+d+f/16,at:[h(f),u,n/2+.045]}))}a.push(Ke(jt(2.24,1.34,.09),r,{tint:xn,at:[0,.8,n/2+.03]}),Ke(jt(2.02,1.2,.05),Sa,{at:[0,.72,n/2+.06],tint:u_}),Ke(jt(2.5,.07,.42),r,{tint:xn,at:[0,1.52,n/2+.2]}),Ke(jt(.05,1.2,.06),r,{at:[0,.72,n/2+.07]}));for(let d of[-1,1])a.push(Ke(Mn(.55,.62,.24),ci,{tint:xn,at:[d*e*.24,t+.52,-.1]}),Ke(Mn(.46,.46,.05),Rn,{at:[d*e*.24,t+.635,-.1]}));return a.push(Ke(jt(.7,.34,.5),bi,{at:[0,t+.6,-n*.28]}),Ke(Mn(.05,.05,.7,8),Rn,{at:[e*.42,t+.75,n*.3]}),Ke(Mn(.13,.16,.26,14),13836602,{tint:f_,at:[e*.42,t+1.16,n*.3]}),Ke(Mn(.1,.1,.02,16),ci,{at:[-e*.4,t+.43,n*.34]})),$n(a)}var g_=()=>$n([0,1,2,3].map(i=>Ke(jt(.86,.03,.13),ci,{tint:xn,rot:[0,i*Math.PI/4,0]})).concat(Ke(Mn(.1,.1,.07,12),Rn)));function v_(){let e=(t,n,s)=>Array.from({length:8},(r,a)=>Ke(jt(.085,.07,.03),(a+s)%2?Rn:ci,{at:[-.3+a*.085,n,t*.402]}));return $n([Ke(ni(1.5,.32,.74,.17,.06),16761876,{tint:xn,at:[0,.2,0]}),Ke(ni(.84,.31,.64,.15,.07),16761876,{tint:xn,at:[-.08,.5,0]}),Ke(jt(.66,.17,.735),Sa,{tint:qc,at:[-.08,.65,0]}),Ke(jt(.935,.17,.48),Sa,{tint:qc,at:[-.08,.65,0]}),Ke(jt(.28,.14,.2),ci,{at:[-.08,.87,0],tint:Jp}),Ke(jt(1.36,.1,.66),Rn,{at:[0,.17,0]}),...[-1,1].map(t=>Ke(jt(.07,.09,.7),bi,{tint:Wn,at:[t*.755,.24,0]})),...[-1,1].flatMap(t=>[...e(t,.44,0),...e(t,.37,1),Ke(jt(.1,.06,.08),16761876,{tint:xn,at:[.22,.6,t*.4]}),...[-.46,.46].flatMap(n=>[Ke(Mn(.18,.18,.15,18),Rn,{tint:Nu,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),Ke(Mn(.1,.1,.165,14),bi,{tint:Nu,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),Ke(jt(.17,.045,.17),Rn,{tint:Nu,at:[n,.18,t*.33]})]),Ke(jt(.05,.11,.17),ci,{at:[.78,.39,t*.23],tint:c_}),Ke(jt(.05,.11,.17),10228264,{at:[-.78,.39,t*.23],tint:h_}),Ke(jt(.055,.11,.07),14711312,{at:[-.776,.39,t*.345],tint:t<0?Gp:Vp}),Ke(jt(.055,.09,.06),14711312,{at:[.776,.39,t*.35],tint:t<0?Gp:Vp})])])}var A_=()=>$n([-1,1].flatMap(i=>[Ke(ni(2.1,.5,.42,.2),Rn,{at:[0,.02,i*.62]}),...[-.7,-.23,.23,.7].map(e=>Ke(Mn(.15,.15,.46,14),ci,{at:[e,.27,i*.62],rot:[Math.PI/2,0,0]})),...Array.from({length:9},(e,t)=>Ke(jt(.08,.04,.46),bi,{at:[-.84+t*.21,.525,i*.62]}))]).concat(Ke(Mn(.42,.46,.16,20),Rn,{at:[0,.52,0]}))),x_=()=>$n([Ke(ni(1.9,.62,1.25,.2,.07),Xc,{tint:xn,at:[-.12,.58,0]}),Ke(ni(.86,.95,.62,.12,.05),Xc,{tint:xn,at:[.22,1.16,.3]}),Ke(jt(.955,.54,.46),Sa,{tint:qc,at:[.22,1.68,.3]}),Ke(jt(.66,.54,.715),Sa,{tint:qc,at:[.24,1.68,.3]}),Ke(ni(.5,.3,1.16,.1),ci,{tint:xn,at:[-.95,.86,0]}),Ke(Mn(.07,.07,.5,10),Rn,{at:[-.55,1.4,-.35]}),Ke(Mn(.1,.12,.16,12),16742943,{at:[.22,2.18,.3],tint:Jp}),...[0,1,2].map(i=>Ke(jt(.3,.03,.03),Rn,{at:[-.55,1,.64]})).map((i,e)=>i.translate(0,-e*.09,0))]),Hp=(i,e)=>Ke(Np([0,0,0],[i,0,0],e),Xc,{tint:xn}),Wp=i=>Ke(Mn(i,i,.34,16),ci,{tint:xn,rot:[Math.PI/2,0,0]}),__=()=>$n([Ke(new ws(.34,.34,.66,16,1,!1,0,Math.PI),wa,{tint:Wn,rot:[Math.PI/2,0,0],at:[.2,-.06,0]}),...[-.24,-.08,.08,.24].map(i=>Ke(new so(.055,.2,6),ci,{at:[-.02,-.42,i],rot:[0,0,Math.PI*.85]}))]),y_={can:i=>({r:.8,g:[Ke(Mn(.54,.54,1.02),i,{tint:xn,at:[0,.62,0]}),Ke(Mn(.5,.54,.05),i,{tint:xn,at:[0,1.155,0]}),Ke(Mn(.5,.5,.04),bi,{tint:Wn,at:[0,1.185,0]}),Ke(Mn(.505,.54,.07),i,{tint:xn,at:[0,.08,0]}),...[0,1].map(e=>Ke(jt(.72,.012,.05),Rn,{at:[0,1.208,0],rot:[0,Math.PI/4+e*Math.PI/2,0]})),Ke(new ws(.545,.545,.98,8,1,!0,-.35,.7),ci,{at:[0,.62,0]}),...[.3,.56,.82].map(e=>Ke(jt(.16,.05,.02),Rn,{at:[0,e+.06,.548]})),Ke(Mn(.64,.66,.05),Rn,{at:[0,.025,0]})]}),res:()=>({r:.85,g:[Ke(jt(.92,.3,.6),1905702,{tint:xn,at:[0,.19,0]}),...[-1,1].flatMap(i=>[Ke(jt(.2,.335,.62),bi,{tint:Wn,at:[i*.5,.19,0]}),Ke(new ws(.02,.16,.2,4,1,!1,Math.PI/4),bi,{tint:Wn,scale:[1,1,2.6],at:[i*.62,.1,0]})])]}),cap:()=>({r:.75,g:[Ke(ni(.7,.4,.56,.06),13208154,{tint:xn,at:[0,.03,0]}),...[-1,1].map(i=>Ke(ni(.2,.44,.6,.05),bi,{tint:Wn,at:[i*.4,.02,0]}))]}),chip:()=>({r:1.5,g:[Ke(ni(1.8,.42,1.8,.08),2167851,{tint:xn,at:[0,.16,0]}),Ke(Mn(.1,.1,.012,14),ci,{at:[-.66,.586,.66]}),...[-1,1].flatMap(i=>[-.6,-.2,.2,.6].flatMap(e=>em(i*.9,.3,e,i,.62)))]}),xtal:()=>({r:1,g:[Ke(ni(1.4,.4,.6,.29,.07),bi,{tint:Wn,at:[0,.06,0]}),Ke(ni(1.56,.07,.76,.37,.02),bi,{tint:Wn,at:[0,.02,0]})]}),coil:()=>({r:.95,g:[Ke(new ns(.46,.17,10,30),3107644,{rot:[Math.PI/2,0,0],at:[0,.27,0]}),...Array.from({length:17},(i,e)=>{let t=e/19*Si+.5;return Ke(new ns(.215,.042,6,12),14711354,{tint:Wn,rot:[0,-t,0],at:[Math.cos(t)*.46,.27,Math.sin(t)*.46]})})]})};function No(i,e=.9){let t=i.map(s=>new ke(...s)),n=[t[0].clone()];for(let s=1;s<t.length-1;s++){let r=t[s-1],a=t[s],o=t[s+1],l=Math.min(e,r.distanceTo(a)/2,a.distanceTo(o)/2),c=a.clone().lerp(r,l/r.distanceTo(a)),h=a.clone().lerp(o,l/a.distanceTo(o));for(let d=0;d<=8;d++){let u=d/8;n.push(new ke(c.x*(1-u)**2+2*a.x*u*(1-u)+h.x*u*u,c.y*(1-u)**2+2*a.y*u*(1-u)+h.y*u*u))}}return n.push(t.at(-1).clone()),im(n)}function im(i){let e=[0];for(let s=1;s<i.length;s++)e.push(e[s-1]+i[s].distanceTo(i[s-1]));let t=e.at(-1),n=s=>{s=gn(s,0,t);let r=1,a=e.length-1;for(;r<a;){let l=r+a>>1;e[l]<s?r=l+1:a=l}let o=(s-e[r-1])/(e[r]-e[r-1]||1);return[kn(i[r-1].x,i[r].x,o),kn(i[r-1].y,i[r].y,o)]};return{out:i,at:e,len:t,pos:n,dir:(s,r=.35)=>{s=gn(s,r,t-r);let a=n(s-r),o=n(s+r);return Math.atan2(-(o[1]-a[1]),o[0]-a[0])}}}var sm=i=>i.map((e,t)=>{let n=i[Math.max(0,t-1)],s=i[Math.min(i.length-1,t+1)],r=t&&t<i.length-1,a=e.clone().sub(n).normalize(),o=s.clone().sub(e).normalize(),l=(r?a.clone().add(o):t?a:o).normalize(),c=1/Math.max(.5,r?l.dot(a):1);return[-l.y*c,l.x*c]}),ku=(i,e,t)=>{let n=sm(i.out),s=i.out.map((r,a)=>new ke(r.x+n[a][0]*e,r.y+n[a][1]*e));return im(t?s.reverse():s)};function Gu(i,e,t=[]){let n=[],s=[],r=[],a=[],o=[];i.forEach((c,h)=>{let d=sm(c.out);for(let u=0;u<e.length-1;u++){let[f,g]=e[u],[A,p]=e[u+1],m=Math.hypot(A-f,p-g),M=-(p-g)/m,E=(A-f)/m,_=n.length/3;c.out.forEach((R,b)=>{let[v,x]=d[b];for(let[N,P]of[e[u],e[u+1]])n.push(R.x+v*N,P,R.y+x*N),s.push(v*M,E,x*M),r.push(c.at[b],N),a.push(t[h]||0);b&&o.push(_+2*b-2,_+2*b-1,_+2*b,_+2*b,_+2*b-1,_+2*b+1)})}});let l=new nn().setAttribute("position",new It(n,3)).setAttribute("normal",new It(s,3)).setAttribute("a",new It(r,2)).setAttribute("e",new It(a,1));return l.setIndex(o),l}var Vc=1.5,Xp=4.7,Vu=2,M_=2.6,Ma=9;function Hu({i,o:e,fi:t,fo:n},{every:s,seed:r=0,inside:a=3,fork:o=0,line:l=0,calls:c}){let h=.03333333333333333,d={i,o:e,fi:t,fo:n},u={};for(let x in d)if(d[x]){let N=d[x],P=Math.ceil(N.len*4),L=Array.from({length:P+1},(z,W)=>{let y=W/4,G=Math.abs(N.dir(y+.45)-N.dir(y-.45))/.9,q=x==="i"||x==="fi"?N.len-y:y;return Math.min(Xp,Math.sqrt(1.9/Math.max(.02,G)),q<3.5?2.5:9)});for(let z=P-1;z>=0;z--)L[z]=Math.min(L[z],Math.sqrt(L[z+1]**2+2*1.7*.25));u[x]=z=>L[gn(Math.round(z*4),0,P)]}let f=(x,N,P)=>{let L=[1e9],z=Array.from({length:Math.ceil(N.len*5)},(W,y)=>N.pos(y/5));for(let W=P;W<x.len;W+=.2){let[y,G]=x.pos(W);z.forEach(([q,K],fe)=>{let ee=Math.hypot(y-q,G-K);ee<L[0]&&(L=[ee,W,fe/5])})}return L},g=1e9,A=-1e9,p=0;if(t){let x=f(t,e,o-3);g=x[1],A=e.len-x[2];for(let N=n.len;N>0;N-=.1){let[P,L]=n.pos(N),z=n.len-N,[W,y]=e.pos(e.len-z);if(Math.hypot(P-W,L-y)>.12){p=z;break}}}let m=c?c.length:Math.round(Gn/s),M=[],E=[],_=[],R=c||Array.from({length:m},(x,N)=>(N+.5+.22*Math.sin(N*2.4+r))*s),b=[],v=0;for(let x=0;x<Gn*30*4;x++){let N=x*h,P=N%Gn,L=t&&P>Ei+.25&&P<Hn+.7,z=t&&P>Ei+.25&&P<Hn-1.2;for(;v<m*4&&R[v%m]+Gn*Math.floor(v/m)<=N;)b.push(0),v++;let W=(y,G)=>M.push({way:y,s:0,v:G,a:0,p:0,q:0,on:0,l:0,r:0,born:N,rec:[],roll:0});b.length&&!M.some(y=>(y.way==="i"||y.way==="fi")&&y.s<3)&&(b.pop(),W("i",Xp));for(let y of E)if(!y.gone&&y.at<=N&&!(y.way==="o"&&t&&P>Ei-3&&P<Hn+.7)&&!M.some(G=>G.way===y.way&&G.s<3)){y.gone=!0,W(y.way,1);break}for(let y of M){let G=d[y.way],q=y.way==="o"||y.way==="fo",K=G.len-y.s,fe=u[y.way](y.s+.3),ee=1e9,he=0,ge=H=>{H-y.s-Vc/2<ee&&H>y.s&&(ee=H-y.s-Vc/2,he=y.v)};!q&&t&&(y.way==="i"&&z&&y.s<o-3.2&&(y.way="fi"),y.way==="fi"&&!z&&P>Hn-1.2&&y.s<o-5&&(y.way="i"),y.s<o&&P>Ei+.25&&P<Uo&&(fe=Math.min(fe,2.7)),y.way==="fi"&&P>Ei&&P<Uo+.1&&y.s<o-2.8&&ge(o-1.95),y.way==="i"&&L&&y.s<l&&ge(l)),y.way==="fi"&&y.s<g-2.4&&M.some(H=>{let Ie=d[H.way].len-H.s;return H.way==="o"&&Ie>A-1.6&&Ie<A+2.2+(H.v+1)*1.7})&&ge(g-1.75),y.way==="o"&&K>A+2.2&&M.some(H=>H.way==="fi"&&H.s>g-2.2&&H.s<g+2)&&ge(G.len-A-1.7),y.way==="fo"&&K>p+2&&M.some(H=>{let Ie=d[H.way].len-H.s;return H.way==="o"&&Ie>p-1.4&&Ie<p+2+H.v*1.05})&&ge(G.len-p-1.1);for(let H of M)if(H!==y){let Ie=d[H.way];if((H.way==="o"||H.way==="fo")!==q)continue;let st=H.way===y.way,Re=q?K-(Ie.len-H.s):H.s-y.s;if(Re<=0||!st&&(q?Ie.len-H.s>p+.4:H.s>o+1.3||y.s>o+1.3))continue;Re-Vc<ee&&(ee=Re-Vc,he=y.v-H.v)}let Be=.75+Math.max(0,y.v*.85+y.v*he/(2*Math.sqrt(Vu*M_))),nt=gn(Vu*(1-(y.v/Math.max(.3,fe))**4-(ee<900?(Be/Math.max(.05,ee))**2:0)),-6,Vu);y.a+=(nt-y.a)*.4}for(let y of M){let G=d[y.way],q=Math.max(0,y.v+y.a*h);y.a=(q-y.v)/h,y.s+=(y.v+q)/2*h,y.v=q,y.roll+=q*h,y.q+=((-y.a*.03-y.p)*150-y.q*11)*h,y.p+=y.q*h;let K=y.a<-.55||y.v<.12?1:0,fe=y.way==="i"&&L&&y.s>o&&y.v<1.2&&y.s>l-9;y.on+=(K-y.on)*.36,y.l+=((fe||y.way==="fi"&&y.s<o+2.6?1:0)-y.l)*.5,y.r+=((fe||y.way==="fo"&&G.len-y.s>p-1.5?1:0)-y.r)*.5;{let[ee,he]=G.pos(y.s),ge=G.dir(y.s,.5),Be=y.rec.length?y.rec.at(-Ma+2):ge,nt=ge;for(;nt-Be>Math.PI;)nt-=Si;for(;nt-Be<-Math.PI;)nt+=Si;let H=gn(G.dir(y.s+.7)-G.dir(y.s-.1),-.6,.6);y.rec.push(ee,he,nt,y.on,y.l,y.r,y.p,y.roll,H*y.v)}}for(let y=M.length;y--;){let G=M[y],q=d[G.way];G.s<q.len-.02||(M.splice(y,1),(G.way==="i"||G.way==="fi")&&E.push({way:G.way==="i"?"o":"fo",at:N+a}),G.born>=Gn*2&&G.born<Gn*3&&_.push(G))}}return _.map(x=>({fresh:x.way[0]==="f",gate:x.way==="fi",t0:x.born-Gn*2,n:x.rec.length/Ma,d:new Float32Array(x.rec)}))}var Hc=2.7,qu=.2,Wc=2,zn=qu+Wc*Hc,xa=[-5,-17.2],w_=[[-5.2,-20.35],[-5.9,-20.5]];function rm(i){let e=new In,t=new In,n=Ps,s=new di,r=new di,a=new oi({colorWrite:!1,side:fn});e.add(t);let o=(I,j,V=0,re=0,we=n)=>{let ze=new zt(I,j);return ze.position.set(V,we,re),ze.frustumCulled=!1,t.add(ze),ze},l=(I,j=0,V=0,re=n)=>{let we=new zt(I,a);we.position.set(j,re,V),we.frustumCulled=!1,s.add(we)},c=o(new Kt(900,320),new Tt({depthWrite:!1,uniforms:{time:Mi.time,plain:Mi.plain,nz:Mi.nz},vertexShader:p_,fragmentShader:Pr(`${$p}varying vec3 w;void main(){ vec2 a=(w.xy-cameraPosition.xy)/(cameraPosition.z-w.z); vec3 c=mix(rim(a.x),mix(vec3(1.,.13,.45),vec3(1.,.62,.30),smoothstep(-.4,.4,a.x)),smoothstep(0.,.25,a.y));
    float r=length(a-vec2(-.10,.05)), e=fwidth(r); vec3 disc=mix(vec3(1.,.62,.26),vec3(1.,.88,.58),smoothstep(-.03,.11,a.y)); c+=vec3(.42,.24,.06)*exp(-r*7.)+vec3(.5,.25,.05)*exp(-max(0.,r-.084)*42.)*.55; c=mix(c,disc,1.-smoothstep(.0845-e,.0845+e,r));
    if(plain<.5&&a.y>.01&&a.y<.31){ vec2 q=vec2(a.x*3.2-time*.0035,a.y*19.); float f=ns(q)*.55+ns(q*vec2(2.3,2.1)+7.)*.28+ns(q*vec2(5.1,4.3)+time*.01)*.17, k=smoothstep(.50,.78,f)*smoothstep(.015,.06,a.y)*(1.-smoothstep(.17,.30,a.y)), up=smoothstep(.50,.78,ns(q+vec2(0.,-.30))*.55+ns(q*vec2(2.3,2.1)+vec2(7.,6.4))*.28+.085); // thin clouds, burning on the side of the sun
    vec3 cl=mix(vec3(1.,.70,.40),vec3(.93,.25,.44),clamp(up+r*.9,0.,1.)); c=mix(c,cl,k*(r<.0845?.62:.55)); } gl_FragColor=vec4(c,1.); }`)}),0,-240,40);c.renderOrder=.6;let h=o(new nn().setAttribute("position",new It(new Float32Array(9),3)),new oi({colorWrite:!1,depthWrite:!1}));h.renderOrder=-9,e.add(h),o(new Kt(320,240).rotateX(-Math.PI/2),Fo(1,{shine:.62}),0,-100).renderOrder=.5;let d=[{x:-9.5,z:-38,k:"1"},{x:1,z:-41.5,k:"2"},{x:7.6,z:-39,k:"N"}],u={x:-2.9,z:-23.6},f={w:5.2,h:4.6,d:3.6},g={w:3.9,h:3.5,d:2.9,rows:6,body:Xc,trim:ci},A={two:No([[1,-3],[1,-25],[1,-41.2]],2),one:No([[-16,-18],[-16,-22],[-9.5,-28.5],[-9.5,-37.7]],2),n:No([[17,-21],[17,-24],[7.6,-33.4],[7.6,-38.7]],2),fresh:No([[1,-3],[1,-14.9],[-2.9,-18.8],[-2.9,-23.7]],2.2)},p=11.9,m=A.fresh.len-1.55,M=[...d.map(I=>[I.x,I.z,4.1]),[u.x,u.z,3.6],[...xa,1],[-5.5,-20.4,1.9],[-2.7,-12.2,1.2],[-1.1,-11.5,1.1],[-4.4,-14.4,1.2],[-1.5,-14.7,1]],E=(I,j,V)=>M.every(re=>Math.hypot(re[0]-I,re[1]-j)>re[2]+V);for(let I of Object.values(A))for(let j=0;j<=I.len;j+=.8)M.push([...I.pos(j),1.75]);let _=[],R=[],b=[],v=(I,j)=>{let V=No(I,.02),re=[];for(let we=0;we<=V.len;we+=.6){let ze=V.pos(we);if(!E(...ze,j*.15))return;re.push([...ze,j*.15+.1])}M.push(...re);for(let we=0;we<j;we++){let ze=(we-(j-1)/2)*.3;_.push(ku(V,ze)),R.push(An(0,60));for(let[D,te,Q]of[[0,0,1],[V.len,I.length-2,I.length-1]]){let tt=V.pos(D),Je=Math.atan2(I[Q][1]-I[te][1],I[Q][0]-I[te][0]);b.push([tt[0]-Math.sin(Je)*ze,tt[1]+Math.cos(Je)*ze])}}};v([[-9,-9],[-5.4,-9],[-4.2,-10.2],[-2.6,-10.2]],4),v([[4.4,-12],[4.4,-19],[8.4,-23],[8.4,-27]],5),v([[-1.6,-28],[-1.6,-33],[-4.4,-35.8],[-4.4,-50]],6),v([[-6.3,-24],[-6.3,-27.6],[-4.7,-29.2],[-4.7,-34]],5),v([[-9.6,-14.6],[-7.6,-14.6],[-7,-15.2],[-7,-18]],3);for(let I=0;I<1300&&_.length<220;I++){let j=An()**(I<400?3.5:1.2),V=3+Math.floor(An(0,4)),re=Math.floor(An(0,8))*Math.PI/4,we=re+(An()<.5?1:-1)*Math.PI/4,ze=An()<.5?re:we,D=[[An(-1,1)*(8+j*26),-8-j*62]];for(let[te,Q]of[[re,An(2,6)],[we,An(1.5,4)],[ze,An(1,5)]]){let tt=D.at(-1);D.push([tt[0]+Math.cos(te)*Q,tt[1]+Math.sin(te)*Q])}v(D,V)}o(Gu(_,[[-.055,.004],[-.03,.03],[.03,.03],[.055,.004]],R),Fo(2,{c:16749977,shine:1.2,metal:.25})),o($n(b.map(([I,j])=>new mo(.055,.15,14).rotateX(-Math.PI/2).translate(I,.034,j))),Fo(0,{c:16756832,metal:.7}));let x=document.createElement("canvas");x.width=1024,x.height=512;let N=x.getContext("2d"),P=[],L=I=>{let j=P.indexOf(I);return j<0&&(j=P.push(I)-1),j},z=[],W=[],y=(I,j,V,re,we,ze,D)=>{let te=L(I),Q=new Kt(j,j*(D?.25:.4)),tt=Q.attributes.uv;for(let Je=0;Je<4;Je++)tt.setXY(Je,(te%4+tt.getX(Je))/4,1-(Math.floor(te/4)+1-tt.getY(Je))/8);D||Q.rotateX(-Math.PI/2),W.push(Q.translate(re,we,ze).applyMatrix4(V))},G=["503","404","200","502","504","429","301","418"],q=["NE555","RAFT","PAXOS","SRE-1"],K=[3057382,9059824,1911659,3057382],fe=0,ee=(I,j,V,re,we)=>{let ze=y_[I](K[we%4]),D=new Wt().makeRotationY(re).setPosition(j,0,V),te=Math.abs(re)>.8?new Wt().makeRotationY(0).setPosition(j,0,V):D;return z.push(...ze.g.map(Q=>Q.applyMatrix4(D))),I==="res"&&y(G[we%8],1.05,D,0,.352,0),I==="chip"&&(y(q[we%4],1.5,D,0,.592,-.12),y("2026",.9,D,.18,.592,.34)),I==="can"&&y("100\xB5F",1,te,0,1.215,0),I==="xtal"&&y("16.000",1.1,D,0,.472,0),y({can:"C",res:"R",cap:"C",chip:"U",xtal:"Y",coil:"L"}[I]+ ++fe,.9,new Wt().setPosition(j,0,V),I==="chip"?-1:.1,.018,ze.r*(I==="chip"?.95:1)+.22),M.push([j,V,ze.r]),ze.r};ee("res",-1.1,-11.5,0,0),ee("can",-2.7,-12.2,.4,0),ee("cap",-6.2,-11.6,-Math.PI/4,0),ee("chip",-9,-21.6,0,0),ee("coil",-4.4,-14.4,0,0),ee("xtal",-1.5,-14.7,Math.PI/4,0),ee("res",3.9,-19.5,0,1);let he=["res","can","chip","cap","res","coil","cap","xtal","res"];for(let I=0,j=0;I<900&&j<58;I++){let V=An()**(I<200?3:1.2),re=-11-V*62,we=An(-1,1)*(7+V*30),ze=he[j%9];E(we,re,{chip:1.55,can:.85}[ze]||1)&&(ee(ze,we,re,Math.floor(An(-1,2))*Math.PI/4,j+2),j++)}for(let I=0;I<46;I++){let j=I*2.4,V=.09*Math.sqrt(I)*1.25,re=Math.max(0,.52-V*.75);z.push(Ke(new ts(.125,9,7),wa,{tint:Wn,at:[xa[0]+Math.cos(j)*V,.11+re,xa[1]+Math.sin(j)*V]}))}for(let I=0;I<46;I++){let j=(I-22.5)*4.4+An(-1.5,1.5),V=-An(76,104),re=An()**2*6+1.4,we=An(2.4,5.6);z.push(Ke(jt(we,re,3),4856914,{at:[j,re/2,V]}),Ke(jt(we+.4,.25,3.3),Zp,{at:[j,re,V]})),I%3===0&&z.push(Ke(Mn(.06,.06,3,6),Rn,{at:[j+we*.3,re+1.5,V]}))}let ge=$n(z);o(ge,Aa({quiet:{value:.22}})),l(ge);let Be=1.16,nt=(I,j,V,re)=>{let we=o(Gu(I,V?[[-.99,j+.1],[-.975,j+.116],[.975,j+.116],[.99,j+.1]]:[[-Be,0],[-Be+.02,j+.07],[-Be+.07,j+.1],[Be-.07,j+.1],[Be-.02,j+.07],[Be,0]]),Fo(V?4:3,{c:16628844,shine:V?j?.4:.42:1,metal:V?0:1,...re}));we.renderOrder=V?.2:.3},H=[A.one,A.two,A.n],Ie={value:m},Ge={value:0},st={value:new ke(-9,0)},Re={value:p-2.3};nt(H,0,0),nt(H,0,1,{skip:{value:new ke(p-2.4,p+3.4)}}),nt([A.fresh],-.004,0,{head:Ie,from:Re,hot:Ge}),nt([A.fresh],-.004,1,{head:Ie,from:Re,hot:Ge,run:st,skip:{value:new ke(-9,p+3)}});let $e=(I,j)=>{let V=o(Gu(I,[[-1.62,.01],[-1.16,.01],[1.16,.01],[1.62,.01]]),new Tt({side:fn,transparent:!0,depthWrite:!1,uniforms:{head:{value:1e4},from:{value:-1},plan:{value:0},...j},vertexShader:"attribute vec2 a;varying vec2 u;varying vec3 w;void main(){u=a;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Pr("varying vec2 u;varying vec3 w;uniform float head,from,plan;void main(){ if(u.x<from) discard; float v=abs(u.y), e=fwidth(u.y); vec4 c=vec4(.10,.0,.06,.62*pow(1.-smoothstep(1.10,1.60,v),1.6)*(1.-smoothstep(40.,80.,-w.z))); if(u.x>head) c=vec4(1.,.88,.78,plan*.85*(1.-smoothstep(.035,.035+e,abs(v-1.05)))*step(.24,abs(fract(u.x/.9)-.5))); gl_FragColor=c; }")}));return V.renderOrder=0,V},it={value:0};$e(H),$e([A.fresh],{head:Ie,from:Re,plan:it});let Qe=(I,j,V,re,we)=>{let ze=document.createElement("canvas");ze.width=512,ze.height=Math.round(512*we/re);let D=ze.getContext("2d"),te=new mi(ze);te.colorSpace=mn,te.anisotropy=4;let Q=()=>{D.fillStyle=j,D.fillRect(0,0,ze.width,ze.height),D.strokeStyle=V,D.lineWidth=16,D.strokeRect(18,18,ze.width-36,ze.height-36),D.fillStyle=V,D.textAlign="center",D.textBaseline="middle",D.font=`700 ${ze.height*.66}px Oswald,"Arial Narrow",sans-serif`,D.fillText(I,ze.width/2,ze.height*.545),te.needsUpdate=!0};return Q(),document.fonts?.load("700 40px Oswald").then(Q,()=>{}),new zt(new Kt(re,we),new oi({map:te,fog:!1}))},Ct=new Kt(1,1).rotateX(-Math.PI/2).translate(0,0,.5),xe=g_(),X=[],se=(I,j,V,re,we,ze,D)=>{let te=m_(j),Q=j.h+1.02,tt=$n([...[-1,1].flatMap(Xt=>[Ke(jt(.12,.8,.12),Rn,{at:[Xt*re*.32,j.h+.7,.44]}),Ke(jt(.07,.9,.07),Rn,{at:[Xt*re*.32,j.h+.72,.16],rot:[-.42,0,0]})]),Ke(jt(re+.08,we+.08,.1),Rn,{at:[0,Q+we/2,.435]}),Ke(jt(re+.14,.07,.18),bi,{tint:Wn,at:[0,Q+we+.05,.44]})]),Je=o(te,Aa({fl:{value:new F(.66,nm(j),I.x)}}),I.x,I.z),Ht=o(tt,Aa(),I.x,I.z),ht=Qe(V,ze,D,re,we);ht.position.set(I.x,n+Q+we/2,I.z+.5),ht.frustumCulled=!1,t.add(ht),l(te,I.x,I.z),l(tt,I.x,I.z);let Dt=o(Ct,new Tt({transparent:!0,depthWrite:!1,blending:ua,uniforms:{a:{value:1}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x*2.,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Pr("varying vec2 u;uniform float a;void main(){ float x=abs(u.x)/(.42+u.y*.58); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(1.-smoothstep(.15,1.,x))*pow(1.-u.y,1.7)*smoothstep(0.,.03,u.y),1.); }")}),I.x,I.z+j.d/2+.06,n+.135);Dt.scale.set(j.w*1.25,1,5.2),Dt.renderOrder=1;let rn=[-1,1].map(Xt=>o(xe,Aa(),I.x+Xt*j.w*.24,I.z-.1,n+j.h+.675));return X.push(rn),{u:Je.material.uniforms,s:ht.material.color,l:Dt.material.uniforms.a}},ae=d.map((I,j)=>se(I,j===1?{...f,w:5.5,h:5.1}:f,I.k,2.3,1.7,"#2B1833","#FFF3E2")),Ce=se(u,g,"N+1",2.7,1.4,"#F0357F","#FFF6EA");[...d,u].forEach((I,j)=>y("U"+(j+1)+"0",1.7,new Wt,I.x-(j<3?3.9:3),.018,I.z+(j<3?2.4:2.2)));let Te=new mi(x),dt=()=>{N.clearRect(0,0,1024,512),N.fillStyle="#fff",N.textAlign="center",N.textBaseline="middle",N.font='700 52px "Space Mono",Menlo,monospace',P.forEach((I,j)=>N.fillText(I,j%4*256+128,Math.floor(j/4)*64+34,244)),Te.needsUpdate=!0};Te.anisotropy=8;let je=W.filter(I=>I.attributes.uv.getY(3)>=0);dt(),document.fonts?.load('700 40px "Space Mono"').then(dt,()=>{}),o($n(je),Fo(0,{c:16771542,map:Te,shine:.3})).renderOrder=1;let at=I=>({i:ku(I,.5),o:ku(I,-.5,!0)}),Le=at(A.two),mt=at(A.fresh),O=[Hu({...Le,fi:mt.i,fo:mt.o},{every:3,calls:l_,fork:p,line:A.two.len-4.3}),Hu(at(A.one),{every:Gn/5,seed:1,inside:4}),Hu(at(A.n),{every:Gn/4,seed:4,inside:5})].flat(),bt=34,gt=v_(),At=new Ms(new Float32Array(bt*4),4).setUsage(Ys),Ve=new Ms(new Float32Array(bt*4),4).setUsage(Ys);gt.setAttribute("ia",At).setAttribute("ib",Ve);let Pt=new hr(gt,Aa({},!0),bt);Pt.instanceMatrix.setUsage(Ys),Pt.position.y=n,Pt.frustumCulled=!1,t.add(Pt);let ot=new hr(gt,a,bt);ot.instanceMatrix=Pt.instanceMatrix,ot.position.y=n,ot.frustumCulled=!1,r.add(ot);let vt=new Kt(6.4,2.2).rotateX(-Math.PI/2).translate(1.2,.125,0);vt.setAttribute("ia",At);let C=new hr(vt,new Tt({transparent:!0,depthWrite:!1,blending:xr,blendSrc:bs,blendDst:_o,vertexShader:"attribute vec4 ia;varying vec2 u;varying vec4 l;varying float z;void main(){u=position.xz;l=ia;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);z=-w.z;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 u;varying vec4 l;varying float z;void main(){ vec2 d=max(abs(u)-vec2(.66,.27),0.); float s=1.-smoothstep(0.,.26,length(d)); float x=u.x-.75, f=x>0.?exp(-x*.75)*smoothstep(0.,.3,x)*(1.-smoothstep(.10,.42,abs(abs(u.y)-.10)/(.6+x*.35))):0., r=-u.x-.75; float b=r>0.?exp(-r*2.2)*(1.-smoothstep(.2,.9,abs(u.y))):0.; float fog=1.-smoothstep(36.,90.,z)*.8; gl_FragColor=vec4((vec3(1.,.74,.36)*f*.42+vec3(1.,.06,.03)*b*l.x*.85+vec3(1.,.35,.0)*(l.y*step(u.y,0.)+l.z*step(0.,u.y))*(1.-smoothstep(.0,.5,length(vec2(abs(u.x)-.8,abs(u.y)-.5))))*.5)*fog,s*.72*fog); }"}),bt);C.instanceMatrix=Pt.instanceMatrix,C.position.y=n,C.frustumCulled=!1,C.renderOrder=1,t.add(C);let w=new In,ie=Aa(),Pe=[],_e=(I,j,V=0,re=0,we=0)=>{let ze=new zt(I,ie),D=new zt(I,a);return ze.position.set(V,re,we),ze.frustumCulled=D.frustumCulled=!1,D.matrixAutoUpdate=D.matrixWorldAutoUpdate=!1,D.matrixWorld=ze.matrixWorld,j.add(ze),r.add(D),ze};_e(A_(),w);let Xe=_e(x_(),w),Ze=_e($n([Hp(1.75,.15),Wp(.2),Ke(jt(.9,.1,.1),ci,{tint:xn,at:[.95,.17,0]})]),Xe,.75,1.15),ve=_e($n([Hp(1.25,.12),Wp(.17)]),Ze,1.75),ue=_e(__(),ve,1.25),Fe=_e($n(Array.from({length:13},(I,j)=>Ke(new ts(.12,8,6),wa,{tint:Wn,at:[.2+(j%4-1.5)*.13,.02+j%3*.045,(j*5%7-3)*.085]}))),ue),U=_e(Ke(Mn(.055,.055,1,10),bi,{tint:Wn}),Xe),ye=_e(Ke(Mn(.085,.085,1,10),Rn,{tint:xn}),Xe),le=.115;w.scale.setScalar(1.05),t.add(w);let qe=(I,j,V)=>{let re=I/1.05-.75,we=j/1.05-1.15,ze=gn(Math.hypot(re,we),.7,2.97),D=1.75,te=1.25,Q=Math.acos(gn((D*D+ze*ze-te*te)/(2*D*ze),-1,1)),tt=Math.acos(gn((D*D+te*te-ze*ze)/(2*D*te),-1,1)),Je=Math.atan2(we,re)+Q;Ze.rotation.z=Je,ve.rotation.z=tt-Math.PI,ue.rotation.z=V-(Je+tt-Math.PI);let Ht=Cs(.42,.95,0),ht=Cs(.75+Math.cos(Je)*.95+Math.sin(Je)*.05,1.15+Math.sin(Je)*.95-.14,0),Dt=ht.clone().sub(Ht),rn=Dt.length();Dt.normalize();let Xt=new yn().setFromUnitVectors(Cs(0,1,0),Dt);for(let[_t,tn,yt]of[[ye,.32,.62],[U,rn-.32,.64]])_t.position.copy(Ht).addScaledVector(Dt,tn),_t.quaternion.copy(Xt),_t.scale.set(1,yt,1)},Ne=30,De=new Float32Array(Ne*3),pt=new nn().setAttribute("position",new ln(De,3)),Nt=Array.from({length:Ne},()=>[An(-1,1),An(0,1),An(-1,1)]),Ee=document.createElement("canvas");Ee.width=Ee.height=32;{let I=Ee.getContext("2d"),j=I.createRadialGradient(16,16,0,16,16,16);j.addColorStop(0,"#fff"),j.addColorStop(.55,"rgba(255,255,255,.8)"),j.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=j,I.fillRect(0,0,32,32)}let rt=new mi(Ee),Bt=new pi(pt,new fr({map:rt,color:16758858,size:.24,transparent:!0,depthWrite:!1,fog:!1}));Bt.frustumCulled=!1,Bt.renderOrder=3,t.add(Bt);let He=46,T=new Float32Array(He*3),me=new nn().setAttribute("position",new ln(T,3)),ne=Array.from({length:He},()=>[An(-7,5),An(.2,6.5),An(-20,-4),An(0,Si)]),Ue=new pi(me,new fr({map:rt,color:16767392,size:.055,transparent:!0,opacity:.75,depthWrite:!1,blending:ua,fog:!1}));Ue.frustumCulled=!1,Ue.renderOrder=3,t.add(Ue);let ft=Cs(-1,Ps,-34),Me=[];for(let I=0;I<48;I++){let j=.052*Math.sqrt((I+.5)/48),V=I*2.39996;Me.push([Js.clone().add(Cs(Math.cos(V)*j,Math.sin(V)*j,0)).normalize(),1,0]);let re=Math.acos(Math.sqrt(1-(I+.5)/48*.97)),we=I*2.39996+1;Me.push([Cs(Math.sin(re)*Math.cos(we),Math.cos(re),Math.sin(re)*Math.sin(we)).normalize(),0,1])}let kt=new Ss(-1,1,1,-1,0,1),ct=new Tt({depthTest:!1,depthWrite:!1,transparent:!0,blending:xr,blendSrc:bs,blendDst:bs,uniforms:{m:{value:null},M:{value:new Wt},ch:{value:new ke}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform highp sampler2DShadow m;uniform mat4 M;uniform vec2 ch;void main(){ vec4 w=vec4(${Cr[0]}.+u.x*${Cr[2]}.,${Ps}.+.02,${Cr[1]}.+u.y*${Cr[2]}.,1.); vec3 q=(M*w).xyz*.5+.5; float s=1.-texture(m,vec3(q.xy,q.z-.0006)); gl_FragColor=vec4(ch*s*4./255.,0.,0.); }`}),et=new di;et.add(new zt(new Kt(2,2),ct)),et.children[0].frustumCulled=!1;let xt=null,Ut=null,qt=null,Lt=null,k=0,de=!0,Ae=null,$=!1,be=(I,j,V,re,we=!0)=>{I.setRenderTarget(re),we&&I.clear(),I.render(j,V)},We=(I,j)=>{if(!de&&k>=Me.length)return;let V=I.getRenderTarget(),re=I.autoClear,we=I.getClearColor(new Et),ze=I.getClearAlpha();if(I.autoClear=!1,I.setClearColor(0,0),!xt){let D=innerWidth<=860;xt=Uu("still",D?1024:2048);let te=Ou(Js,ft,34,24);be(I,s,te,xt),Mi.s0.value=xt.depthTexture,Mi.m0.value.copy(zu(te)),Ut=Uu("moving",D?768:1280,D?640:1024),Ae=Ou(Js,Cs(-1,Ps,-28),13,10.5),Mi.s1.value=Ut.depthTexture,Mi.m1.value.copy(zu(Ae)),qt=Uu("brush",D?1024:1536),Lt=new Pn(D?1024:2048,D?1024:2048,{depthBuffer:!1}),I.setRenderTarget(Lt),I.clear(),Mi.lm.value=Lt.texture}for(let D=j;D>0&&k<Me.length;D--,k++){let[te,Q,tt]=Me[k],Je=Ou(te,ft,Q?34:44,Q?24:44);be(I,s,Je,qt),ct.uniforms.m.value=qt.depthTexture,ct.uniforms.M.value.copy(zu(Je)),ct.uniforms.ch.value.set(Q,tt),be(I,et,kt,Lt,!1),Mi.lk.value=255/4/Math.ceil((k+1)/2),k===Me.length-1&&(qt.dispose(),qt.depthTexture.dispose())}de&&(be(I,r,Ae,Ut),de=!1),I.setRenderTarget(V),I.autoClear=re,I.setClearColor(we,ze)};h.onBeforeRender=I=>We(I,$?Me.length:8);let Oe=I=>7.4*(1-gn((I-Ei)/Fu,0,1.08)+gn((I-Hn)/1.9,0,1.08)),lt=I=>6.6*(gn((I-Qc)/1.7,0,1)-gn((I-Qu)/2.6,0,1)),wt=I=>{let j=Gn*30,V=new Float32Array(j+1),re=0,we=0;for(let D=0;D<j*2;D++)re+=(I(D%j/30)-re)/30/1.3,D>=j&&(V[D-j]=we),D>=j&&(we+=re*7/30);let ze=Math.round(we/(Math.PI/4))*(Math.PI/4)/(we||1);return V[j]=we,D=>{let te=D*30,Q=Math.min(j-1,Math.floor(te));return kn(V[Q],V[Q+1],te-Q)*ze}},St=[()=>1,I=>gn(Oe(I)/7,0,1),()=>.9,I=>gn(lt(I)/6,0,1)].map(wt),S=new yn,B=new Ri,Z=new F,J=new Wt,Y=(I,j)=>Math.atan2(-(j[1]-I[1]),j[0]-I[0]),oe=[p+4,p+5.8,m],pe=-.75;function ce(I){let j=I-qu,V=gn(Math.floor(j/Hc),0,Wc-1),re=gn(j/Hc-V,0,1),we=pn=>w_[Math.min(Wc-1,pn)],ze=Vn(re,.86,1)*(V<Wc-1?1:0),D=[0,1].map(pn=>kn(we(V)[pn],we(V+1)[pn],ze)),te=I<zn,Q=kn(oe[V],oe[V+1],Vn(re,.5,.84)),tt=A.fresh.pos(oe[V+1]-.55),Je=Y(D,tt),Ht=Y(D,xa),ht=Math.hypot(tt[0]-D[0],tt[1]-D[1])-.25,Dt=Math.hypot(xa[0]-D[0],xa[1]-D[1])-.15;Ie.value=te?Q:m,Ge.value=te?wi(I,[0,.5,qu+.4,.6]):.95*(1-Vn(I,zn-.2,zn+4.5)),it.value=1-Vn(I,zn-.6,zn+.4);let rn=wi(re,[0,0,.2,0,.46,1,.86,1,1,0]),Xt=wi(re,[0,Dt,.2,Dt,.33,2.3,.47,ht,.84,ht+.12,1,Dt]),_t=wi(re,[0,.95,.07,.42,.17,.5,.34,1.75,.48,1.35,.57,1.15,.63,.42,.68,.85,.74,.4,.79,.75,.84,.42,.9,1.3,1,.95]),tn=wi(re,[0,.75,.08,.55,.2,-.45,.46,-.5,.56,.85,.63,.2,1,.75]),yt=Vn(I,zn+.32,zn+1.15),Qt=(pn,ir,Ft)=>pn>0?Math.exp(-pn*Ft)*Math.sin(pn*ir*Si):0,Yt=I>zn&&I<zn+.32?Math.abs(Math.sin((I-zn)/.16*Math.PI)):0,en=.17*Qt(I-zn-1.05,2.1,3.2),dn=Math.sin(I*1.1)*.012*yt,Xn=kn(Ht,Je,I>zn?1:rn),Ni=-.62;w.position.set(D[0],n+.02+(te?Math.abs(Math.sin(I*17))*.008:0),D[1]),w.rotation.y=pe,Xe.rotation.y=kn(Xn-pe,Ni-pe,yt),Xe.position.y=(te?.012*Math.sin(I*41):.004*Math.sin(I*33)*(1-Vn(I,zn+2,zn+3.5)))-en*.12;let Zt=I>zn;qe(kn(Zt?ht+.12:Xt,2.35,yt),kn(Zt?.42+.3*Yt:_t,.4,yt)+dn-en,kn(Zt?.2:tn,.35,yt)),Fe.visible=te&&re>.12&&re<.58,Fe.scale.setScalar(Vn(re,.1,.18)*(1-Vn(re,.5,.58))+.001);let an=te&&re>.47&&re<.7;if(Bt.visible=an,an){let[pn,ir]=[D[0]+Math.cos(Je)*(ht+.3),D[1]-Math.sin(Je)*(ht+.3)];Nt.forEach((Ft,Nn)=>{let un=(re-.47-Ft[1]*.09)*Hc,Ui=1-4.9*un*un*1.2,Bs=Math.max(0,un-.37);De[Nn*3]=pn+Ft[0]*(.16+Bs*1.6),De[Nn*3+1]=un<0||un>.62?-99:n+.15+(un<.37?Math.max(0,Ui):Math.max(0,Bs*1.6-Bs*Bs*7)),De[Nn*3+2]=ir+Ft[2]*(.16+Bs*1.6)}),pt.attributes.position.needsUpdate=!0}}let Se=(I,j)=>{I=Math.max(0,I);let V=I%Gn,re=I%7200;$=!!j,de=!0,Mi.time.value=re,ce(I);let we=Oe(V),ze=lt(V),D=1-gn(we/7.4,0,1);ae[1].u.pw.value=we,ae[1].u.dim.value=Vn(D,.1,1);{let ht=V-Ei;ae[1].u.brown.value=ht>-.55&&ht<Fu?1-.72*Vn(ht,-.55,-.45)*(1-Vn(ht,-.36,-.26))-.8*Vn(ht,-.16,-.08)*(1-Vn(ht,.02,.12))-.3*Vn(ht,.2,.5):1}ae[1].u.warn.value=V>Ei+.5&&V<Hn+.8?Math.pow(.5+.5*Math.sin((V-Ei-.5)*3.6-1.57),3):0,Ce.u.pw.value=ze,Ce.u.idle.value=1-Vn(ze,0,2),st.value.set(I<zn?-9:kn(p+1,m+1.5,Vn(I,zn+.15,zn+1.5)),.1+.75*gn(ze/6,0,1));let te=(ht,Dt)=>ht>=1?1:ht<=0?0:ht*(Math.sin(Dt*61)*Math.sin(Dt*37)>-.2?1:.25),Q=te(gn(we,0,1),V),tt=te(gn(ze-.4,0,1),V);ae.forEach((ht,Dt)=>{ht.l.value=Dt===1?Q*.95*ae[1].u.brown.value*gn(we/5,.15,1):.95}),Ce.l.value=tt*1.25,ae[1].s.setRGB(1,1,1).lerp(new Et(.13,.06,.16),V>Ei&&V<Hn+2.2?1-te(V<Hn?gn((Ei+Fu+.75-V)/.45,0,1):gn(we-5,0,1),V):0),Ce.s.setRGB(1,1,1).lerp(new Et(.34,.18,.36),1-te(gn(ze-4.6,0,1),V+3)),X.forEach((ht,Dt)=>ht.forEach((rn,Xt)=>{rn.rotation.y=(Xt?-1:1)*St[Dt](V)}));let Je=0,Ht=V*1.5%1<.55?1:0;for(let ht of O)for(let Dt of[V,V+Gn]){let rn=(Dt-ht.t0)*30;if(rn<0||rn>=ht.n-1||Je>=bt||Dt>V&&ht.fresh&&I<Gn)continue;let Xt=Math.floor(rn),_t=rn-Xt,tn=ht.d,yt=en=>kn(tn[Xt*Ma+en],tn[(Xt+1)*Ma+en],_t),Qt=Math.sin(yt(7)*2.1)*.006;B.set(0,yt(2),0),Z.set(yt(0),.116+Qt,yt(1)),J.compose(Z,S.setFromEuler(B),o_),Pt.setMatrixAt(Je,J);let Yt=(tn[(Xt+1)*Ma+7]-tn[Xt*Ma+7])*30;At.setXYZW(Je,yt(3),yt(4)*Ht,yt(5)*Ht,0),Ve.setXYZW(Je,yt(7)%(Si*.18*5),Yt>.05?yt(8)/Yt:0,yt(6),yt(8)*-.055),Je++}Pt.count=C.count=ot.count=Je,Pt.instanceMatrix.needsUpdate=At.needsUpdate=Ve.needsUpdate=!0,ne.forEach((ht,Dt)=>{T[Dt*3]=ht[0]+Math.sin(re*.16+ht[3])*1.1,T[Dt*3+1]=n+(ht[1]+re*.1+ht[3])%6.6,T[Dt*3+2]=ht[2]+Math.cos(re*.12+ht[3]*2)*.9}),me.attributes.position.needsUpdate=!0},Ye=Math.min(...O.filter(I=>I.gate).map(I=>I.t0+I.n/30).filter(I=>I>Uo));return{g:e,tick:Se,hail:Ye,lite:I=>{Mi.plain.value=I?1:0}}}var Tr=977,_a=2138,as=[690,370,287,940],Zs=[850,485],ya=[890,805],Wu=Math.atan2(320,40),Xu=Math.atan2(370,-40),Qp=[[824,427],[850,435],[872,420],[977,500],[977,1262],[875,1250],[847,1263],[812,1286],[786,1290],[777,1281],[780,1260],[798,1230],[801,1200],[801,1157],[796,1212],[785,1229],[769,1236],[758,1228],[765,1200],[774,1162],[779,1145],[798,1115],[819,1096],[829,1062],[831,980],[824,970],[819,950],[816,912],[820,900],[821,875],[820,850],[824,835],[818,815],[816,798],[809,777],[796,735],[784,662],[784,620],[790,555],[804,487],[813,452],[819,437]],qp=`uniform vec4 neck,pose;uniform vec3 more;uniform float H;
  vec3 live(vec3 p){ float h=p.y/H, a=pose.y*smoothstep(.815,.85,h), t=smoothstep(.80,.845,h); vec2 o=vec2(neck.x,.815*H), q=p.xy-o; float r=exp(-q.x*q.x/.0225)*t; q.x+=sin(more.x)*(r*.062+t*.022); q.y-=more.z*(r*.017+t*.008); p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); // the head turns, nods and tilts
    p.y+=pose.x*smoothstep(.50,.74,h); float c=clamp(h/.815,0.,1.2), tool=(1.-smoothstep(-.275,-.235,p.x))*(1.-smoothstep(.55,.62,h)); p.x+=pose.w*mix(c*c,.55*h/.585,tool)+more.y*mix(exp(-pow((h-.50)/.17,2.))-.35*smoothstep(.62,.80,h),0.,tool); p.y-=abs(more.y)*.16*smoothstep(.12,.45,h)*(1.-tool); return p; }`;function am(i,e,t,n=1.98){let s=n*Tr/_a,r=new In,a=b=>{let v=document.createElement("canvas");v.width=as[2],v.height=as[3];let x=v.getContext("2d");x.translate(-as[0],-as[1]),b(x);let N=new mi(v);return N.colorSpace=mn,N.anisotropy=8,N},o=(b,v)=>{b.beginPath(),v.forEach(x=>b.lineTo(...x)),b.closePath()},l=i.image,c=(b,v)=>{b.save(),v(b),b.clip(),o(b,Qp),b.clip(),b.drawImage(l,0,0),b.restore()},h=a(b=>{b.drawImage(l,0,0),b.globalCompositeOperation="destination-out",o(b,Qp),b.fill(),b.lineWidth=2.5,b.stroke(),b.globalCompositeOperation="destination-over";let v=b.createLinearGradient(752,0,815,0);v.addColorStop(0,"#737f88"),v.addColorStop(.62,"#7f8b93"),v.addColorStop(.86,"#59646e"),v.addColorStop(1,"#3a434c"),b.fillStyle=v,o(b,[[748,1062],[790,1062],[797,1118],[803,1180],[809,1240],[813,1296],[748,1300]]),b.fill(),c(b,x=>{x.beginPath(),x.arc(842,482,74,0,Si)}),b.globalCompositeOperation="source-atop",b.strokeStyle="rgba(38,58,82,.55)",b.lineWidth=5,b.beginPath(),b.arc(842,482,73,-.5,2.2),b.stroke()}),d=a(b=>c(b,v=>{v.beginPath(),v.rect(600,300,500,ya[1]-300),v.arc(...ya,70,0,Si)})),u=a(b=>c(b,v=>{v.beginPath(),v.rect(600,ya[1],500,600),v.arc(ya[0],ya[1],70,0,Si)})),f={zm:{value:e},pose:{value:new Rt},more:{value:new F},neck:{value:new Rt(.067,0,0,0)},H:{value:n},cut:{value:0},under:{value:h},map:{value:i},warm:{value:0}},g=(b,v,x,N)=>{let P=b?10:90,L=b?30:130,z=new Kt(1,1,P,L),W=z.attributes.position,y=z.attributes.uv;for(let q=0;q<W.count;q++)W.setXY(q,v[0]+y.getX(q)*v[2],v[1]+(1-y.getY(q))*v[3]);let G=new zt(z,new Tt({transparent:!0,side:fn,depthWrite:!b,depthTest:!N,uniforms:{...f,own:{value:b||h},piece:{value:b?1:0},A:{value:new Vt}},vertexShader:`${qp}varying vec2 u,v;uniform sampler2D zm;uniform mat3 A;void main(){ u=uv; vec2 q=(A*vec3(position.xy,1.)).xy; v=vec2(position.x/${Tr}.,1.-position.y/${_a}.); vec3 p=live(vec3((q.x/${Tr}.-.5)*${s.toFixed(5)},(1.-q.y/${_a}.)*H,0.)); p.z+=texture2D(zm,v).r*.16; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:Pr(`varying vec2 u,v;uniform sampler2D map,under,own;uniform float cut,warm,piece;void main(){ vec4 c; float e,e2; if(piece>.5){ c=texture2D(own,u); e=texture2D(own,u+vec2(-.017,.0050)).a; e2=texture2D(own,u+vec2(-.007,.0066)).a; } else { c=texture2D(map,v); e=texture2D(map,v+vec2(-.0050,.0022)).a; e2=texture2D(map,v+vec2(-.0020,.0030)).a; } vec2 b=(vec2(v.x*${Tr}.,(1.-v.y)*${_a}.)-vec2(${as[0]}.,${as[1]}.))/vec2(${as[2]}.,${as[3]}.); vec4 d=texture2D(under,vec2(b.x,1.-b.y)); if(piece<.5&&cut>.5&&b.x>.10&&b.x<1.&&b.y>.01&&b.y<.99) c=d; if(c.a<.01) discard;
        // the sun behind him draws his edge: where the drawing ends towards the light
        float r=c.a*(1.-min(e,e2)); vec3 k=c.rgb*vec3(1.03,.965,.985); k=mix(k,vec3(1.,.58,.27),r*.80)+vec3(1.,.42,.12)*r*.30; k+=c.rgb*vec3(.10,.07,.02)*warm*(1.-smoothstep(.08,.40,v.x)); vec2 g=(v-vec2(.514,.8965))/vec2(.078,.0165); float dark=(1.-piece)*(1.-smoothstep(.02,.09,dot(c.rgb,vec3(.33))))*step(abs(g.x),1.)*step(abs(g.y),1.); k+=dark*(vec3(.30,.05,.12)*smoothstep(-.9,.8,g.y)*.26+vec3(1.,.66,.30)*warm*.75*smoothstep(.13,.07,abs(abs(g.x+.10)-.52))*smoothstep(.34,.20,abs(g.y+.05))*step(.35,fract(g.y*3.2))); // what he looks at is in his glasses
        gl_FragColor=vec4(k,c.a); }`)}));return G.frustumCulled=!1,G.renderOrder=x,r.add(G),G},A=g(null,[0,0,Tr,_a],2),p=g(d,as,1.9),m=g(u,as,2.1,!0),M=new zt(A.geometry,new Tt({transparent:!0,depthWrite:!1,side:fn,uniforms:f,vertexShader:`${qp}varying vec2 v;varying float h;void main(){ v=vec2(position.x/${Tr}.,1.-position.y/${_a}.); vec3 p=live(vec3((position.x/${Tr}.-.5)*${s.toFixed(5)},v.y*H-.035,0.)); h=p.y; vec4 w=modelMatrix*vec4(p.x+max(0.,p.y)*${(-Js.x/Js.y).toFixed(4)},.006,max(-.02,p.y)*${(-Js.z/Js.y*.8).toFixed(4)},1.); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Pr("varying vec2 v;varying float h;uniform sampler2D map;void main(){ float a=0.; for(int i=0;i<5;i++) a+=texture2D(map,v+vec2(float(i)-2.,0.)*(.003+h*.012),1.5+h*3.).a; gl_FragColor=vec4(.012,.0,.02,a/5.*.62*exp(-h*.75)); }")}));M.frustumCulled=!1,M.renderOrder=1,r.add(M);let E=(b,v,x,N=1,P=0)=>{let L=Math.cos(P),z=Math.sin(P),W=Math.cos(P+v),y=Math.sin(P+v),G=W*N*L+y*z,q=W*N*z-y*L,K=y*N*L-W*z,fe=y*N*z+W*L;return[G,q,x[0]-G*b[0]-q*b[1],K,fe,x[1]-K*b[0]-fe*b[1],0,0,1]},_=(b,v,x)=>{let N=b>5e-4||v>5e-4;if(f.cut.value=N?1:0,p.visible=m.visible=N,!N)return;let P=322*.62,L=372,z=[x[0]-Zs[0],x[1]-Zs[1]],W=Math.min(P+L-1,Math.hypot(...z)),y=Math.atan2(z[1],z[0])+Math.acos(gn((P*P+W*W-L*L)/(2*P*W),-1,1)),G=y>0?y-Si:y,q=[Zs[0]+P*Math.cos(G),Zs[1]+P*Math.sin(G)],K=Math.atan2(x[1]-q[1],x[0]-q[0]);K<0&&(K+=Si);let fe=kn(1,.62,b)-.5*Math.sin(Math.PI*b),ee=kn(Wu,G,b),he=kn(Xu,K,v),ge=[Zs[0]+322*fe*Math.cos(ee),Zs[1]+322*fe*Math.sin(ee)];p.material.uniforms.A.value.set(...E(Zs,ee-Wu,Zs,fe,Wu)),m.material.uniforms.A.value.set(...E(ya,he-Xu,ge,1-.22*Math.sin(Math.PI*v),Xu))};return{g:r,tick:(b,v)=>{let x=t-1,N=wi(v,[x,0,x+.85,1,x+1.75,1,x+2.8,0]),P=wi(v,[x+.1,0,x+.95,1,x+1.85,1,x+2.75,0]),L=wi(v,[x+.85,0,x+1.25,1,x+1.8,.15]);_(N,P,[kn(596,706,L),kn(196,176,L)-6*Math.sin(Math.PI*gn(L,0,1))]);let z=Ei+.32,W=wi(v,[z,0,z+.3,1.22,z+.52,.94,z+.8,1,x+2.4,1,x+3.8,.35,Hn+.5,.35,Hn+.9,1,Hn+4,.9,Hn+5.6,0]),y=wi(v,[t+.3,0,t+.62,.8,t+1.1,0,Hn+2.6,0,Hn+2.95,.75,Hn+3.6,0]),G=wi(v,[.6,0,2.6,.7,z+.1,.7,z+.55,-1.25,z+.95,-.85,x,-.85,x+3.5,.6,Hn-1,.6,Hn+1.4,-.4,Gn-4.5,-.4,Gn-2,0]),q=wi(v,[z+.16,0,z+.42,1.15,z+.8,1,Uo+.6,1,Uo+1.8,0]);f.pose.value.set(.017*(.5-.5*Math.cos(Si*b/3.9))+.014*q,.03*Math.sin(b*.61)+.055*N-.035*W+.05*y,.067,.02*Math.sin(b*.47)+.026*G),f.more.value.set(-.95*W+.1*Math.sin(b*.33)*(1-W)+.16*N,.03*G,y+.3*N*(1-P*.3)-.5*q),f.warm.value=wi(v,[Qc+.4,0,Qc+1.6,1,Qu,1,Qu+2.4,0])}}}var om=(...i)=>`vec3(${i.map(e=>e.toFixed(3)).join()})`,S_=[1,.84,.62],b_=[1,.82,.58],Zu=[.98,.66,.94],lm=[.86,.66,1.12],Yc=om(...S_),cm=om(...b_);var hm={sumo:{box:[520,110],step:16,w:28,h:46,data:"9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27PXs9ez17PXs9ez17PTs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez07PTs9Oz07PTs9Oz17PXs9ez17PXs9ez17PXs9ez17Pfs9+z37Pbs9uz27Pbs9uz17PXs9ez07PTs9Ov06/Tr9Oz07PTs9ez17PXs9ez17PXs9ez17PXs9+z37fft9+327fbt9u327fXs9ez07PTs8+vy6/Lq8+vz6/Ts9Oz17PXs9ez17PXs9ez17PXs9ez37fft9+337fft9u327fbt9e317fTs8uzx6/Dr8Orx6vLr8+z07PXs9ez17PXs9ez17PXs9ez17Pft9+337fft9+337fbt9u317fTt8+3w7O7s7uzu7O/s8Ozz7PTs9ez17PXs9ez17PXs9ez17PXs+O347fjt9+337fft9+327fXt9O3z7e/t7u3u7e7t7+3w7PLs9O317fXs9ez17PXs9ez27Pbs9uz47fjt+O347fjt9+337fft9u717vPu7+7u7u7u7+7v7vDu8u307fXt9e317Pbs9uz27Pbs9uz27Pjs+O347fjt+O347fjt9+737vXv8+/w7u/v7+/w7/Hv8e7z7fXt9e327fbt9uz27Pbs9uz26/br+ez57Pns+e357fnt+O747vjw9/H18fLw8fHv8PLx8/L08PXu9u727vbt9u327Pbs9uz26/br9uv57Pns+ez57Pnt+e357vrv+vP69vj19vX0+fP69fr2+Pf2+PP58vnx+O/37fbs9uz26/br9uv26/rs+uz67Prs+u367fru+/D89fv4+vn5+vb79fz2/Pf6+fr7+fz3/PX78vjt9+z26/br9ur26vbq+uz67Prs+uz67Prt++788f30+/n7/Pn89/z2/Pf8+fz7/Pv8/fr9+P32+e/36/br9ur26vbq9un76/vr++v76/vs++z77vvy+/b6+/r9+f33/ff8+f36/fr9+/38/P35/vf67/fr9un26fbp9ej16Pvr++v76/vr++v77Prt+vL5+fn8+P33//X+9f73/ff++P75/vv9/fr99frs9+n25/Xn9eb15vXm/Or86vzq++r76vvr+uz58Pn29fvw/+8C7wLwAvAC8QLzAfX/9/v49Pnr+Ob25PXk9OP04/Ti8+L96f3p/en86fzp++n66vns+PHz+O3+6wXsBe0E7wXvBfEG8f/w8/Hq9uT34vbg9N/z3vLe8t7y3v7o/uj+6P3n/Of75fjk9ef07/P27/rsBOwK7QzwDPIL8Qbt+Ozu8OT23PfZ9dnz2vHa8drx2vDa/+f/5//m/+b+4/vc99r14fXq8vTv+e777f/tAu4D7v/t+ezz6+zs4PHS9cv0zfLV8Njw2PDZ8NkB5gHmAeUB5ADe/9X/1f3c/On18e/37fns+O327vbv9+/07O/m5+Pd6c/ux/DG8M7v1u/X79jv2ALmAuYC5QPjBNsF1AbUBtoG5f/p9+vw8O3x7/Dx8PPy8u3p4uHd3tfkzenG68bsy+7V79fv2O/YA+YD5gPlBOMH3AjXCdUL1w7aCdv/3fXj8ur06/bs9+v14+bT3czbyuLJ58joyerN7dXv2O/Y79gD5gPmBOYF5AjfCdwJ2AzUEs8PzgPU+uD46Pjp+On56fbj5s3bwNvB48bpzOrP7NLu1+/Z79nv2QPnA+cE5wXmB+MI4AndCtkO0grSAtv85fro+en56fnp+Ofx3OXK4sbpzO7T7tfv2fDc8Nzw3PDbA+gD6QTpBeoF6wXpBuUG4gXiA+P/5/3p++n66frp+en56fjn9OLx3fHc8t/y4fPj8+Tz4vPi8+ID6wPrA+wD7QTwA/ED8APsAusA6/7r/ev86/vr++v66vrq+ur56vjp9uj37Pft9uz26/bq9un26QLuAu4C7gLvAvAC8gHyAfEA7//u/u397f3s/Oz87Pvs++z77Pvt++377vvv+vD58Pnw+e/57/nvAvEC8QLxAvEC8QHyAfIA8f/w/+/+7/7u/e797vzu/O787vzu/O/87/3w/vH98fzx+/L78/vz+/MB9gH2AfYB9QL0AfQA8wDy//H/8P7w/u/97/3v/e/97/3v/e/98P3x/vL/9P/0/vX99/33/ff99wH8AfwB/AD9AP0A/QD7//X/8v7x/vD+8P3w/e/97/3w/fD98P3x/fL+9QD8AP3//f/9//z+/P78AP4A/gD/AP8AAAAAAP//+f/z/vL+8f7w/vD98P3w/fD98P3x/fL+8//5AP8AAAAAAP/////+//4A/wD/AAAAAAAAAAAAAAD7//T+8v7x/vH+8P3w/fD98P3x/fH+8v71//sAAAAAAAAAAAAAAP8A/wAAAAAAAAAAAAAAAAAAAPz/9f7z/vL+8f7x/vH98f3x/fH98v7z/vb//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/P/2/vP+8v7x/vH+8f3x/fH98f7y/vP+9v/8AP8AAAAAAAAAAAAAAAAFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEQURBREFEgUSBhIGEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMFEwQTBBIEEgQSBBIEEgQSBBIEEgURBhEGEQYRBhIGEgYSBhIGEgYSBhMFEwUTBRMFEwUTBRMFEwUTBBMEEgQSBBIEEgQSBBIEEgQSBhEGEQYRBhEGEQYSBhIGEgYSBhMGEwYTBRMFEwUTBRMFEwUTBRMEEwQSBBIEEgQSBBIEEgQRBBEGEQYRBhEGEQYRBhEGEgYSBhIGEwYTBhMGEwYUBRQFFAUTBRMEEwQTBBIEEgQSBBIEEQQRBBEEEQYQBhAGEQYRBhEGEQYRBhIGEgYTBhMGEwYUBhQFFAUUBRQFEwQTBBMEEgQSBBIEEQQRBBEEEQQRBhAGEAYQBhAGEQYRBhEGEgYSBhMGEwYUBhUGFQYVBRUFFAUUBBMEEwQSBBIEEQQRBBEEEQMRAxEFEAYQBhAGEAYQBhEGEQYRBhIGEwcTBxUIFwkaCBsGGQUWBRQEEwQTBBIEEgQRBBEDEQMQAxADEAUPBQ8FDwYPBhAGEAYRBhEGEgcTBxQJFwwdDB8LIAcfBRoFFQQTBBIEEgQRAxEDEAMQAxADEAMQBQ4FDgUOBQ8GDwYPBhAGEQYSBxMIFQwaDh0NHQweCh8HHQUWBBMEEgQRAxEDEAMQAxADDwMPAw8FDQUNBQ4FDgUOBQ8GDwYQBhEHEgkVDRoNGw0aDBwLHQkcBhcEEwQSAxEDEAMQAw8DDwMPAw8DDwUMBQwFDAUNBQ0FDgUOBQ8GEAcSCRUNGg4aDRoMGgsbCBwFFwQTAxEDEAMPAw8DDgMOAw4CDgIOBQsFCwULBQsFCwUMBQ0FDgUPBhEIFQwaDRoMGQsZCRoGHAMYAxIDEAMPAw4CDQINAg0CDQIMAgwFCQUJBQkFCQQJBAoDCgMLAw0EDwYUChgMFwsWChUFFQAZ/xYBEAINAgwCDAILAgsCCwILAgsCCwUGBQYFBgQGBAcDBwIIAQgACAAKAg0HDgoLCA0GDQAK/Qv8DP4KAQgBCQEJAQkBCQEJAQkBCQEJBQMFAwUDBAMDBAIEAAX+BfwF/AX+BgMEBwYGCQQK/wb8A/0E/wYBBQEGAQYBBgEGAAYABgAGAAYFAAUABQAEAAMBAQH/AvwE+Qb2A/b9/v4EAAMGAQb9Afz/AP8FAQMEAQUBBAAEAAQABP8D/wP/Awb9Bv0G/QX9A/0B/v7/+QH0A+//7/f29gD3/v3+AAD7//cG9wr6BPoC/QEAAAD/Af8B/gH+Af4BB/oH+gb6BvoE+gL6/fn2+PX08e/t6fLj+uH84QPeCdkJ3gvrDO0I6wbyA/r//f7+/v79/v3//f8I9wj3CPcH9gb2BPUA9Pjt+uLz3e/T9Mf5wv/GCMIOvRDEEtcR3wzgCecE9P77/fz9/Pz9/P38/Qn0CfQJ9AnzCPMH8gXwAOX91vjQ9MD0rfil/akJrg2vELYSxw/UCtUF4v/0/fr8+/z7+/v7/Pv8CvIK8gryCvEK8QnxCPAF6QDX/87+wfin+KH8oweoC6sMsAbGBtMJ2QHs/Pf7+fv6+/r7+/v7+/sL8AvwC/AL8ArwCvAJ8AnwCe0O7gnU/qr8pfqjAKYFrAa0/dP48Pv0+/j7+fv5+/r6+vr6+vr6+gzvDO8M7wzvC+8L8ArxCfMM9xH5DOoCxv69+rP5s/y7AMb85fb49/r6+vv5+/n6+fr6+vr5+vn6De4N7g3uDe4M7gvvCvEN8xf2HPkW/gwBBP8D9wLyAPD97vfz7ffq+PL7+/r6+fn5+fn5+fn6+foO7A7sDuwO7A7sDusO7BjvLPI2+DH8HwMIDQMNAQ0ADfYD4vnZ9t716vf2+Pj4+Pn4+fn5+fn5+Q/rD+sP6hDqEegS5RPkHeUu6T3wOvUn/Q4IBAz/DPoO6wfT89Hv3/Ln8/D19ff2+Pj5+Pn4+fj5D+oP6hDqEOkV4xffGeAf4CrhOeE36CD4DQMDBv4G+Afp/tHsz+nf7ujy7/Py9fT29/n4+fj5+PkP6g/qEOoR6BXhF94Z4BzgJeAx3i3kFfcH/wIB/wH8AfP73u3W5+Tt7PLw8/Pz9PT3+Pj5+fr5+g/rD+sP6hDpE+IU3xTnFOkW6RrqFPEI+wP+Af////7/+/32+e/08fXz9/P49fX19fj5+fr5+vn7DuwO7A7sDuwP6RDqDvEO8A7xC/UH+gP9Av4B/gD+//79/vz9+fz4+/f79/z5/Pr8+/37/fv8+/wM7wzvC/AK8wn3C/oL+gv4CfgG+gP9Av4B/gD+AP7//v7+/f78/vr9+f75Af0E/wT+Af4A/f/9/wf1B/YG9wX6BP4GAAgACP0F/QP9Av4B/gH+AP4A/v/////+//7//f/7Af0GAQgCCAAD/wH/AP8AA/sD/AL9Af7/AwAEAgMDAQL/Av8B/gH+Af8A/wD/AP//////////AP8DAgoDCwQJAQMAAf8B/wEB/gH+Af8AAP0G/Qn+BQABAQAB/wH/Af8A/wD/AP8A/wD/////AAAAAQIECQQMBQkBAwABAAEAAQH/Af8A/wAA/gX9Cf4EAAAAAAH/Af8B/wD/AP8A/wD/AP8AAAAAAAABAQMFAwkDBwECAAEAAQABAP8AAAAAAAAAAf8CAAEAAAAAAAAA/wD/AP8A/wD/AP8A/wAAAAAAAAAAAQEBAgECAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5QPlA+UD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+UD5QPlA+UD5QPlA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPoA+cD5wPnA+cD5wPnA+cD5gPmA+YD5QPlA+UD5QPlA+UD5QPmA+YD5gPnA+cD5wPnA+cD5wPnA+gD6APoA+cD5wPnA+cD5wPmA+YD5QPlA+UD5APkA+QD5QPlA+YD5gPmA+cD5wPnA+cD5wPnA+cD6APoA+gD6APoA+cD5wPnA+YD5gPlA+UD5ALjAuMD4wPkA+UD5gPmA+YD5wPnA+cD5wPoA+gD6APoA+gD6APoA+gD6APnA+cD5gPmA+UD5ALhAd0B3ALeAuMD5QPmA+YD5wPnA+cD6APoA+gD6APoA+gD6APoA+gD6APoA+gD5wPnA+YC5QLjAtwB2AHYAdkC3wLkA+YD5gPnA+cD6APoA+gD6APoA+gD6QPpA+kD6QPoA+gD6APoAucC5gLlAuIB2gHXANcB2QHeAuMD5gPnA+cD6APoA+gD6APoA+gD6APpA+kD6QPpA+kD6QPpAugC6ALnAuUB4QHZAdcB1wDYAN0C4wPmA+cD6APoA+gD6APpA+kD6QPpA+oD6gPqA+oD6gPpAukC6QLpAugC5gHhANkB1gHVAdYB3ALkA+cD6APoA+kD6QPpA+kE6QTpBOkD6gPqA+oD6gPqAuoC6gLqAuoC6gHpAuQB2QHUAdQB1QHcAucD6QPpA+kD6QTpBOkE6QTpBOoE6gPrA+sD6wPrAusC6wLrAuwB7ADuAPEB7gHaAdMB0gLVA+QF8AXuBOsE6gTqBOoE6gTqBOoE6gTqA+sD6wPrAuwC7ALsAuwC7QDx//X+9P/uAN0B0wHSA9UH4wjyB/MF8ATsBOsE6wTqBOoE6gTqBOoD7ALsAuwC7ALsAu0C7QHw//T99P7v/un/3QHVAdME1wjeCOcI7wbyBe8F7ATrBOsE6wTrBOsE6wLtAu0C7QLtAu0C7gLuAfH/9Pvw/Ov85f7cANUC0wbXCNwJ4wrqCO8G8AXtBewF7ATsBOwE7ATsAu0C7QLtAu4C7gLuAu8B8P7x+u366fzi/tr/0wHQA9MH2QviDOkK7wfwBu4F7QXsBewF7ATsBOwC7gLuAu4C7gLuAu4C7wHv/Oz66frk+9v91/3T/s8AzwbUDd8N6AvtCe8H7gbtBe0F7QXtBe0F7QLwAu8C7wLvAu8C7wLu/+j64/jh99f40PzR/dD+zgHMCs4R1RDgDuYL6QjsB+0G7gXuBe4F7wXvAvIC8gLyAvEC8QLwAe/+5PjX9dD0yfXF+cT9xAHEBsQOxhPKFdET2A7hCewH7wbwBvAF8QXxBfEC9wL3AvYC9gL2AfUB9P7w+uT22PXR9sj5wf69BL4JwA3EFNAW2BLhDewJ8gf0BvUG9Qb2BfYF9gIAAv8C/wL/Av8B/gD+//38+/r2+uz90//FBb4JvwzED80T4xL0D/kM/An9CP0H/gb+Bv4G/gb+AgoCCgIKAgoCCwELAQv/DP4M/A38Bf7mAdEHxgzFEM4T2xL6DwsNCwsJCQgICAcIBgcGBwYHBgcCFAIUAhQCFAIVAhYBFwAa/x79HvwV/f7/6wPfDdoT5RL2Dw0MFwsZChQIEAcPBw4GDQYNBg0GDQEaARoCGgIbAhwCHQIgASYAKQAjAhgBD/4CAvUK8wz/CwwIEQcZCiMKIAgVBxIHEQYRBhAGEAYQAR0BHQEeAh4CHwMhAyUAK/st/iMFGAUUAg8DCQYIBgwFEAQUCR4PJQ4kCRkHFAcTBhIGEgYSBhEBHwEfAR8CIAIhAyMDJ/sw8TbyNP0jBhgIFgcSBRAEDwUQDSIVLRgqFSQLGQcUBxQGEwYTBhIGEgEgASABIAIhAiMEJwIt+zX1OfQ69zQDIgkaCBgFFgMTBhUSKBYtFigUJQ4cCBUHFAYUBhMGEwYTASABIAEhASICJgQyATf9OPk3+TT9MAgiChkIFwUVAhQEFw0hESETIBEkDSMIHQYWBhQGFAYTBhMBIAEhASEBIwErATj/Ovw5/DQAKgkhDBwJFwYUBBMCEgASARAHEw4aECMOJgkkBxoGFQUUBRQFEwAgACAAIQAjACz/OP45/DQALAQiBxoHFgYTBRIEEQMQAg8CDgQPCRMNHQwkCiUIHAUVBRQFEwUTACAAIAAhACL/Kf40/TL+KgAiAxkEFQUSBBEEEAMPAw8DDgMOBA8GEQkWCRsIIwcdBRUFEwUTBRMAHwAfAB8AIAAj/ir+Jv8eABcCEwMRAxADDwMPAw4DDgMOAw4DDgUQBxMGFQQbAxcDEwQSBBIEEgEcARwBHAEcAhoAGgAWARIBEQIQAg8CDgIOAg4CDQINAg0CDQINAw0EDgMOAQ//DwEPAhADEAMQARYBFgEVAhMDEAIPAgwCDQINAg0CDQINAg0CDAIMAgwCDAIMAgsBCgEH/wX9Bv0H/woBDAINAg0BDwEPAg4DDQQMAwsCCwILAgsCDAIMAgwCDAILAgsBCwELAQoBCgAJ/wb8A/wE+wX+BwAJAQoBCgEJAQkCCAMIBAgECQMJAgoCCgEKAQsBCwELAQoBCgEKAQoBCQAJAAj+BvsE+wP7BP0F/wYABwAHAQUBBQEFAgQDBAMFAgcCCAEJAQkBCgEKAQoBCgEKAQkBCQEJAAgAB/4G/AT8A/wD/gP/BAAEAAQAAwACAAIBAgEBAQEBAwEGAQgBCAEJAQkBCQEJAQkBCQEJAQgABwAG/wX/A/8B/wH/AQACAAIAAgABAAEAAQAAAAAAAAABAAQBBwEIAQgBCQEJAQkBCQEIAQgACAAHAAYABAABAAAAAAAAAAEAAQABAAEAAQAAAAAAAAAAAAAAAwEGAQcBCAEIAQgBCAEIAQgBCAAHAAcABQADAAEAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAADAQYBBwEHAQgBCAEIAQgBCAEIAAcABgAFAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAMBBQEHAQcBCAEIAQgBCAEIAQcABwAGAAUAAgABAAAAAAAAAAAAAAAAAg4CDgIOAg4BDgEOAQ4BDwEPAQ8BDwAPABAAEAAQAA//D/8P/w//D/8O/w7+Dv4O/g7+Df4N/g0CDgIOAg4CDgEOAQ4BDgEPAQ8BDwEPAQ8AEAAQABAAD/8P/w//D/8P/w7/Dv4O/g7+Dv4N/g3+DQIOAg4CDgIOAg4BDgEOAQ8BDwEPAQ8BEAAQABAAEAAQ/w//D/8P/w//Dv8O/g7+Dv4O/g3+Df4NAg4CDgIOAg4CDgEOAQ4BDwEPAQ8BEAEQABAAEAAQ/xD/EP8P/w//D/8O/g7+Dv4O/g3+Df4N/g0CDgIOAg4CDgIOAg4BDgEPAQ8BDwEQARAAEAARABH/EP8Q/w//D/8P/w7+Dv4O/g7+Df4N/g3+DQIOAg4CDgIOAg4CDgIOAQ8BDwEQARABEQERABIAEv8R/xD/EP8P/w/+Dv4O/g7+Df4N/g3+Df4NAg0CDQIOAg4CDgIOAg4CDwEPARABEAERARMAFP8U/xP+Ef8Q/g/+D/4O/g7+Df4N/g3+Df4N/g0CDQINAg0CDQIOAg4CDgIPAg8BEAERARIBFAAUABT/E/4S/hD+D/4P/g7+Dv4N/g3+Df4N/g3+DQINAg0CDQINAg0CDgIOAg8CDwIQAREBEgETABMAE/8T/hL+EP4P/g7+Dv4N/g3+Df4N/gz+DP4MAg0CDQINAg0CDQINAg4CDgIPAhACEQETARMBEwAT/xP/Ev8Q/g/+Dv4O/g3+Df4N/gz+DP4M/gwDDAMMAwwDDQMNAw0DDgMOAg8CEAIRARMBEwETABMAEv8S/xH+D/4O/g3+Df4M/gz+DP4M/gz+DAMMAwwDDAMMAwwDDQMNAw4DDwMQAxICFAIUARIAEgAS/xL+Ef4P/g7+Df4M/Qz9DP0L/Qv9C/0LAwsDCwMLAwwDDAMMAw0EDQQOAxADEgQUAxMBEQAQ/xD+Ef4Q/g7+Df0M/Qz9C/0L/Qv9C/0L/QsDCwMLAwsDCwMLBAwEDAQNBQ4FDwQQBA8FDAILAQv/Cv0K/wz+Df0M/Qz9C/0L/Qr9Cv0K/Qr9CgMKAwoDCgMKBAoECwULBgwHDQYNBQsFBwYEBAMBAf8A/gL/Bv4J/Qr8CvwK/Ar9Cv0K/Qn9Cf0JAwkDCQMJBAoECgUKBQoHCwgLBwsFCAYDCAAG/gL9AP7/AAAE/wb9CPsI+wn8CfwJ/An9Cf0J/QkDCQMJAwkECQQJBQkGCQgJCAkGCAUEBgAH/gf8A/0B/wABAAP/BPwG+wf7CPwI/Aj8CPwI/Aj9CAMIAwgDCAQIBAgFCAYICAgIBQYDBAAD/AP6A/sC/AL+AAD+Av0D/AX7BvsH+wf8B/wH/Af8B/wHAwgDCAMIAwcEBwQHBQYHBAcBBv4E+wH5AfgB+QL5AvoB+/7+/AH7AfoD+gX7BvwG/Af8B/wH/AcDBwMHAwcDBwMHBAYEBQUCBf4F+wT5AvYB9gH1AfUB9gD2/fn7/fr++gH7BPsF/Ab8BvwG/Ab8BgMHAwcDBwMGAwYDBgMFAwQEAQT9BPoD9AHwAO3/7v7v/PH79/v/+gD7A/sE/AX8BfwG/Ab8BvwGAwYDBgMGAwYDBgMGAwUDBQMEAwID/wP2AfH/7v/u/e/68/r7+gH6AvsE+wT8BfwF/AX8BfwF/AYDBgMGAwYDBgMGAgYCBgIFAgUCBAICA/sB9f7x/PD68vn2+P75AvoD+wT8BfwF/AX8BfwF/AX8BQIGAgYCBgIGAgYCBgIGAgYCBgIGAgQB/v/3/fP68vj0+Pj3//gD+gT7BfwF/AX8BfwF/AX8BfwFAgYCBgIGAgYCBgIGAgYCBwEIAQkBBwAB//v99vv1+Pb4+vgC+Qb7BvwG/AX8BfwF/AX8BfwF/QUCBgIGAgYCBgIGAgYBBwEJ/w/+Ef8L/gX9/v36/Pr6/PsA+wb8C/wL/Aj8BvwF/AX8Bf0F/QT9BAIFAgUCBQIGAgYBBwEI/RD6G/ob/g4AA/7//f38/vz//AL9Bv0O/BH9Df0H/QX9Bf0E/QT9BP0EAgUCBQIFAgUCBgEH/gz5GPcf9xn+CQACAP3+/P38/f3+/wEBAAr9Ev0S/Qr9Bv0F/QT9BP0E/QQCBAIEAgQCBQIFAQb7EPgc+h/6FvwE/v4A+wD5/vn++QH6BP0CDP4Y/hgAD/4G/QT9BP0D/QP9AwMEAwQDBAIEAgQBBPwM/Bv+HgEZ/w3/AAP4Avf+9/35AP0CBf4V/Bv9Gv8P/gX9A/0D/QL9Av0CAwMDAwMDAwIDAgIAAv8GBwkLCw4ECQT8BvYD9//4/Pn+/gIE+QvyCvMF+QL9Af0C/QL9Av0C/QIEAgQCAwIDAQMAA/0F9gz0EfES8AnuCO0F9QH4//j++P3y//L28+rx7fH1+Pv+/AD8AfwB/QH9AQQBBAEEAQQABP8G+QrxDu4S6RDnC+YI6wP2AfgA+f/4/fP77vXt7O7t8fT1+Pr7//wA/AD9AP0ABAEEAQQBBAAF/QnzDu4R8RHuDuwJ8AT2AvkB+gD6//n9+Pv29/Tx9e758fb19fv9/P/9AP0A/QAFAQUBBQAF/wX7CfEP8xH4D/cL9wb5A/oC+wH7APv/+/77/Pv5+/b88f7x+vbz+/v9//3//QD9AAUBBQEFAAX/BPsH9BD6EP8N/gn8BfwD/AL8AfwA/P/8/vz8/fr9+P/0//P4+vT++f3+/f/9AP0ABQEFAQUABQAF/Qf9DgAOAQ0AB/4E/gP+Av4B/gD+//7+/v3++/75//b89ff69/37/f/9//0A/QAFAQUBBQEFAAcCCgcMBQ0BCwEG/wT/Av8B/wH+AP7//v///f/8//n/9vz1+vj9+v79//0A/QD9AAQBBAEFAQUBCQcMDw0IDAIIAQQAA/8C/wH/Af8A/wD////+//3/+//4//f/+P/4//0A/QD+AP4ABAEEAQQBBQELBQ0LDQcKAwUBAwACAAIAAQABAAAAAAD/AP8A/gD9APsB+QL4Afn//QD+AP4A/gADAAMBAwEDAQcCCQQJBQUCAwECAAIAAQABAAEAAAAAAAAA/wD/AP4A/QH8A/sC/QD+AP8A/wD/AAIAAgACAAEAAQACAQICAgECAQEAAQABAAEAAQAAAAAAAAD/AP8A/wD/Af8B/wAAAP8A/wD/AP8AAQABAAEAAAAAAAAAAAAAAAEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAQEBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADAAMAAwADAAQABAAEAAQABAAEAAQABQAFAAUABQAEAAQABAAE/wP/A/8D/wP/A/8D/wP/AgADAAMAAwADAAMABAAEAAQABAAEAAQABAAFAAUABQAFAAQABAAEAAT/A/8D/wP/A/8D/wP/Av8CAAMAAwADAAMAAwAEAAQABAAEAAQABAAFAAUABQAFAAUABQAEAAT/BP8D/wP/A/8D/wP/A/8C/wIAAwADAAMAAwADAAQABAAEAAQABAAEAAUABQAFAAUABQAFAAQABP8E/wP/A/8D/wP/A/8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAEAAUABQAFAAUABQAGAAUABQAE/wT/A/8D/wP/A/8C/wL/Av8CAAMAAwADAAMAAwADAAQABAAEAAQABQAFAAUABQAFAAYABgAFAAT/BP8D/wP/A/8C/wL/Av8C/wIAAwADAAMAAwADAAMABAAEAAQABQAFAAYABgEFAAUABgAGAAX/BP8E/wP/A/8D/wL/Av8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAFAAUABwEHAQYABQAGAAcABv8E/wT/A/8D/wL/Av8C/wL/Av8CAAMAAwADAAMAAwADAAMABAAEAAUABgAIAAgBBwAG/wcACP8G/wT/A/8D/wL/Av8C/wL/Av8C/wIAAwADAAMAAwADAAMAAwAEAAQABQAGAAkBCQEH/wb+B/4J/wb/BP8D/wL/Av8C/wL/Av8B/wH/AQACAAIAAgADAAMAAwADAAT/BP8F/wYACQAJAAP/Af0E/Qf9Bf4D/gL+Av4C/gL/Af8B/wH/Af8BAAIAAgACAAIAAwAD/wP/BP8E/gX+Bf4G/Qb+Af7//gD9Av0C/QL9Av4C/gH+Af4B/wH/Af8B/wEAAgACAAIAAgAC/wP/A/8E/gX9BP0D/QL9Av0B/v/9/vz9/P/8Af0B/QH+Af4B/gH+Af8B/wD/AAACAAIAAgAC/wL/Av8D/gX9Bv0F/QL+AP/+//7+/f37/Pz8//wC/AL9Av0B/gH+AP4A/wD/AP8AAAEAAQAB/wH/Av8C/wP+Bf0H/Qb9Af7/APwA+//6//j+/P0A/AL8AvwC/QH+AP4A/wD/AP8A/wAAAQAB/wH/Af8B/wL/Av4E/Qf9Bv0B/f39+/z6/fr/9//4/vz9//0B/QL9Af4A/gD///////////8A/wD/AP8A/wH/Af8B/gP9A/0B/v79+/z6/Pr8+v74//X/9/76//7+AP4A/v///////////////wD/AP8A/wD/AP8A/wD+//79//sA+v/5/vj+9/73/vX/8//0/vb/+v/9//7//v/+//7//v/+//7/AP8A/wD////////////9APsB+QH4AvUC8wL0AfP/8f/w/vH+9P/4//z//f/+//7//v/+//7//v/////////////////+AP0A+wH5AvcD8wPxA/EB8P/w//D/8f71//kA/AD9AP0A/QD+AP4A/gD+/////////////v/+AP4A/QH8AvoD9wPyA+4C6wHsAO7/8P/y//cA+gD8APwA/QD9AP0A/QD+AP7//////////v/+//4A/gD9AfwC+gP2Au8D7ALrAusB7QDw//QA+QD7APwA/AD9AP0A/QD9AP0A/f/+//7//v/+//7//gD+AP0B/QP7A/YD7wPtAuwC7AHtAPD/9QD6AfwB/AH9Af0A/QD9AP0A/QD9/v7+/v7+//7//v/+AP4A/gH9A/0C+gPzA/AD7gLuAfAB9AH6AfwB/QH9Af0B/QH9Af0B/QH9Af3+/v7+/v7+/v7+//7//gD+Av4C/gH9AfsC+AP2A/YE+AP8Av8B/gH9Af0B/QH9Af0B/QH9Af0B/f7+/v7+/v7+/v7+/v/+AP4C/gL+AP8A/wH+Av0D/gQAAgH/A/4CAf4C/QL9Av0B/QH9Af0B/QH9/f79/v3+/f79/v3+/v7//wH+Af7///8AAQECAQIBAQIAAgAC/QT/AgP/Av4C/QL9Av0B/QH9Af39/v3+/f79/v3+/P78//wA/v/+/v3//wABAQEBAQAAAQEBBAIBBP8FBQEE/gL9Av0C/QL9Av0C/f39/f38/fz+/P77/vr++v/7/vv+/f4BAQMBAQAAAP4B/wMDAQQABf8G/wX+A/4C/QL9Av0C/QL9/P38/fz9/P37/fr9+P34/ff8+v3+/QIAAgAB/wD//wH+AgH/A/4G/gb+Bf4D/gP9Av0C/QL9Av38/fz9/P37/fv9+f32/PX79fv4+/z8//0A/gD+AP4A/wH+Av4F/gb+Bv8F/wP+A/0C/QL9Av0C/fz9/P38/fv9+v34/PT79Pv1+/f7+vv9/P/9AP4A/gD+Af4E/wb/Bv8G/wb/BP4D/QL9Av0C/QL9/P38/fz9+/36/ff89Pv0+/X79vv5/P39//0A/gD+Af4B/gT/Bv8G/wb/Bv4E/gL9Av0C/QL9Av38/fz9/P37/fr99/z0/PT89fz2/Pv8/v3//f/+AP4B/gH+A/8F/wb/Bf4F/gP9Av0C/QL9Af0B/f39/f38/fz9+vz4/Pb89v32/Pj9/P3+/f/9//4A/gD+Af4C/gP/BP8E/gP9A/0C/QH9Af4B/gH+/f39/f39/P37/fn9+P34/fj++v79/v7+//7//gD+AP4B/gH+Av4D/gP+Av0C/QH9Af4B/gH+Af7+/f79/v39/f39+/36/fr++v78/v7+//7//v/+AP4A/gH+Af4B/gL+Av4C/QH9Af4B/gH+Af4B/v7+/v7+/f79/v39/fz9+/78//7+/v7//v/+AP4A/gD+AP4B/gH+Af8B/wH+Af4A/gD+AP4A/gD+//7//v/+//4A/gD+//7+/v7+//7//v/+//4A/gD+AP4A/gD+AP8A/wD/AP8A/v/+AP4A/wD/AP///v/+AP4A/gH/Af8B/wD/AP7//v/+//4A/gD+AP4A/gD+AP8A/wD///////////8A/wD/AP8A/wD/AP8A/wD/Af8C/wL/Af8A/wD+AP4A/gD+AP4A/gD/AP8A/wD/AP///////////wD/AP8A/wD/AP8A/wD/AP8AAAEAAQAA/wD/AP8A/wD/AP4A/wD/AP8A/wD/AP8A/wD//wD/AAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAL/AgACAAIAAgACAAEAAQABAQEBAQEBAgAD/wP/A/4D/gL+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8CAAIAAgACAAIAAQABAAEBAQEBAQECAAMABP8E/gP+A/4C/gH+Af4B/gH+AP4A/gD+AP4A/gAC/wL/AgACAAIAAgACAAEAAQEBAQEBAQIBAwAF/gX+BP4D/gL+Af4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wIAAgACAAIAAQABAQEBAQEBAgIDAAH/AP0C/QP+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8CAAIAAgACAAEBAQEBAQECAQAA/AD9/v/+Av4C/gL+Af4B/gH+AP4A/gD+AP4A/gAC/wL/Av8C/wL/AgACAAIAAgABAQECAQIA/wD6//n//P8C/wL+Av4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wL/Av8C/wIAAgACAAEBAQIBAgAAAPkA+P/8/wL/Av8C/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8C/wL/AgACAAIAAgEBAgADAAIA/AD4////A/8D/wL/Av8B/gH+AP4A/wD/AP8A/wAC/gL+Av8C/wL/Av8C/wIAAgACAQEDAAYABAD9APsA//8F/wX/A/8C/wH/Af8A/wD/AP///////wL+Av4C/gL+Av8C/wL/AgADAAIBAQMABQD/APkB9wH5AQIBBwAG/wT/Av8B/wD/AP//////////Av4C/gL+Av4C/gL+A/8D/wMAAwECAAD7AfQB8QHwAfID+QMCAAb/Bv8D/wH/AP////////////8C/QL9Av0C/gP+A/4D/gT+BP4D/AH3//UA8gDvAO4A8QL3BPwCAP8E/gP/Af8A//////////7//gL9Av0C/QL9A/0D/QP9BPwE+gH1//L+9fz6/Pf89P31AvYE9wP7AAH/Av8A///////+//7//v/+Av0C/QL9A/0D/QP8A/wE+wP3AfL/8P31/QD+9v/tAvEF9AX0BPcB/gAAAAAA/wD+AP4A/gD+AP4C/AL8AvwD/AP8A/wE+wT7AvUB8QDs/+v/8gHoAuQF6AfuBe8D9QH7AP///wD+AP0A/QD9AP0A/QL8AvwC/AL8A/sD+wP7A/gC8gHuAOX/3ADbANsB3QXcB94E5QLxAvYB+wD9AP0A/QD9AP0A/QD9AvwC/AL8AvsC+wL7A/oC9gHwAuwA4v7X/tX/1QHWBNYG2QTiAu4D8wL4AfsB/AH8AfwB/AH8AfwC/AL8AvsC+wL7AvoC+QL2AfAB7P/k/df+1P/SAdIE1QXaBOYD7wLzAvgC+gL7AfsB/AH8AfwB/AL8AvwC+wL7AvsC+gL5AvcB8QDsAOb/2//VANIB0gPWBN0D5wPvA/QC+AL6AvsC+wL8AvwC/AL8AvwC/AL7AvsC+wL6AvkC+AHzAOwA5QDeANcB0gLSA9cE3gTmBO4D9QP4A/oC+wL7AvsC/AL8AvwC/AL8AvwC+wL7AvsC+gH5AfYA7gDkAN0B1wLTAtME1wXcBeQE7gP3A/kD+gP7A/sC+wL8AvwC/AL8AvwC/AL8AvsC+wL6AfoB+ADzAOcA3gHXAtMC0wTVBNsE5QTyBPkE+gP7A/sD+wP8A/wD/AP8AvwC/AL8AvwC/AL7AfsB+gD6APj/8f7o/94A2AHYA9wF5AXwBPgE+gT7BPsD+wP8A/wD/AP8A/wC/QL9Av0C/AL8AvwB+wH7APv/+//5/fL86v7kAeQF6gbyBvsG/gb8BfwE/AT8BPwD/AP8A/wD/AP9Av0C/QL9Av0C/AL8AfwA/AD8AP4A/P31/vAB7gT0BvwHAQgACf4G/QX9BP0E/QT9A/0D/QP9A/4D/gP+A/0C/QL9Av0C/AH8AP0B/gH+AfsB9wL1BPkF/gYBCQEK/wj/Bv4F/QT9BP0D/QP9A/0D/gP+A/4D/gP+Av4C/gL9Av0E/wX/Bv0F/AT5A/gE+QT8AwEIAgsBCQEG/wX+BP4E/gT+A/4D/gP/A/8D/wP/A/8D/wIAAAMCBgUNCAoIBAcABv4E/QX+BQEEBwgKDQgMBggBBf8E/gT+A/4D/gP+BP8E/wT/BP8EAAMAAQP+DP8TABUCEQMFBv8H/wT+Bf4JAQkMDBEPEQ4MCQMF/wT/BP8D/gP+A/4E/wT/BAAEAAQABAEDBAELARIBFAIOBAII/Qf9Bf0F/An+CwkMDg0OCwcHAgUABP8D/wP/A/8D/wUABQAFAAUABQAFAQUEBQcGCQYIBgIH+wf7BvwG/AX6B/gI/Aj/BwEHAgYBBAAD/wP/A/8C/wL/BQAFAAUABgAGAAcBCQMKBAkDCQEI/gf9B/0G/Qb8BvwH+Qf5BvsE/QP/BAAD/wL/Av8C/wL/Av8GAAYABgAGAAcACAELAgwDDAILAgkAB/4G/gb+Bf0F/QX9BvwE/QL+Af4B/gH/Af8B/wH/Af8B/wYABgAGAAcACAAKAAwBDQMMBAsECQEHAAb/Bf8F/gT+BP4E/wMAAQAA///9AP4A/wD/AP8A/wD/BgAGAAYABwAIAAv/DAANAwwFCgQIAgYABgAF/wT/BP8DAAMAAgEAAf4A/f39/P/+//////8A/wAGAAYABwAHAAkACwEMAgwFDAYJBAcCBgEFAAQABAADAAMAAgEBAf8C/QH7/Pv7/f3+/////wD/AAYABgAGAAcACQEMAwwEDAUMBgkEBgIFAQQBBAADAAMBAgEBAQAC/gP8Avr9+vr7/P7//v/+AP4ABgAGAAYABwAKAAwBDQMMBAwFCAMGAgUBBAEDAQMBAgECAQEBAAL9A/oD+P/4+/n8/f/+//4A/gAFAAUABgAHAAr/DQANAwwECgMGAgUBBAEDAQMBAgECAQEBAQEAAv0C9wP1AfX9+P39//4A/gD+AAQABAAFAAYACf8MAA0DCwMHAgUCBAEDAQMBAgECAQEBAQEAAQAB/gL3AvMC9P/4/v3//gD+AP4AAwADAAMABAAGAAgACQIHAgQBAwEDAQMBAgECAQIBAQEBAQABAAH/AfsC9wL3AfoA/QD+AP4A/gACAAIAAgABAAEAAQACAQIBAgECAQIBAgECAQIBAQEBAQEBAAEAAQAB/wH+Af4A/gD/AP8A/wD/AAEAAQABAAAAAAAAAAAAAQECAQIBAgECAQIBAQEBAQEBAQEAAQABAAEAAQAAAAAAAAAA/wD/AP8AAQAAAAAAAAAAAAAAAAAAAAEBAQEBAQIBAQEBAQEBAQEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAA"}};var Qi=(i,e,t)=>i+(e-i)*t,ju=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},um=-200,fm=[-106,367],Zc=[-5,30.8],Ju=[-6.2,-91.3],$u=[-7.5,133.2],Ea=Math.hypot(...Ju),E_=Math.hypot(...$u),qi=132,Oo=342;function ef(i,e=0){let t=[fm[0],fm[1]+e],n=0,s=0,r,a,o,l=1-.24*Math.sin(Math.PI*Math.min(1,Math.max(0,(i-qi)/(Oo-qi)))),c=E_*l;for(let h=0;h<24;h++){n=s/2;let d=Math.cos(n),u=Math.sin(n);r=[um+d*Zc[0]-u*Zc[1],i+u*Zc[0]+d*Zc[1]];let f=t[0]-r[0],g=t[1]-r[1],A=Math.min(Math.hypot(f,g),Ea+c-.01),p=Math.atan2(g,f)+Math.acos((Ea*Ea+A*A-c*c)/(2*Ea*A));a=[r[0]+Ea*Math.cos(p),r[1]+Ea*Math.sin(p)],s+=.6*(p-Math.atan2(-Ju[1],-Ju[0])-s)}return o=Math.atan2(a[1]-t[1],a[0]-t[0])-Math.atan2($u[1],$u[0]),{"bench-fist":[um,i,n],"bench-fore":[...a,s],"bench-upper":[...t,o,l]}}var zo=(...i)=>e=>{let t=0;for(;t<i.length-1&&e>=i[t+1][0];)t++;return e<=i[0][0]||t===i.length-1?i[t][1]:Qi(i[t][1],i[t+1][1],ju(i[t][0],i[t+1][0],e))},$s=240,Ku=i=>e=>{let t=Math.min(i.length-1.001,Math.max(0,e*$s)),n=t|0;return Qi(i[n],i[n+1],t-n)};function Dr(...i){let e=zo(...i),t=Math.ceil(i.at(-1)[0]*$s)+1,n=new Float32Array(t);for(let s=1;s<t;s++)n[s]=n[s-1]+e((s-.5)/$s);return Ku(n.map(s=>s/n[t-1]))}function tf(i,e,{g:t,hz:n,damp:s,floor:r=1e9,back:a=0}){let o=Math.ceil(e*$s)+2,l=2*Math.PI*n,c=new Float32Array(o),h=new Float32Array(o),d=[],u=1/$s/4,f=Math.min(r,i(0)+t/l/l),g=0,A=i(0);for(let p=0;p<o;p++){c[p]=f-i(p/$s),h[p]=r-f;for(let m=1;m<=4;m++){let M=i(p/$s+m*u),E=(M-A)/u;A=M,g+=(t-l*l*(f-M)-2*s*l*(g-E))*u,f+=g*u,f>r&&(f=r,g>45?(d.push([p/$s,g]),g*=-a):g=0)}}return{drop:Ku(c),lift:Ku(h),hits:d}}var dm=(i,e)=>[[452,i],[1051,i],[516,i],[955,i],...e,[598,764],[869,764],[575,812],[888,812]],nf=i=>18*(1-ju(.3,1,(734.8-i)/208.4)),T_=i=>{let e=(734.8-i)/208.4,t=i-254+nf(i),n=585-72*e-52*e*e;return dm(i,[[633,i-40],[833,i-40],[641,i-144],[829.5,i-144],[665.5,t],[807,t],[738,t-40-37*e],[687.5,n],[778,n],[607+33*e*e,625-11*e*e],[861-38*e*e,625-11*e*e]])},Rr=(i,...e)=>[i,dm(i,[[e[0],i-40],[e[1],i-40],...e.slice(2)])],Ta={sumo:{keys:[Rr(734.8,652,806,[653,578],[810,593],[667,490],[798,490],[732,447],[683,588],[774,589],[609,627],[856,626]),Rr(693.2,652,806,[654,548],[811,550],[667,454],[800,454],[737,415],[689,551],[779,552],[607,625],[862,628]),Rr(650.4,632,836,[640,507],[829,507],[665,413],[808,413],[737,359],[685,541],[786,542],[597,627],[870,624]),Rr(610,633,833,[641,469],[829,468],[666,367],[807,367],[737,306],[687,524],[782,525],[600,632],[863,634]),Rr(565.2,634,832,[641,421],[830,421],[664,317],[808,317],[737,251],[686,483],[785,484],[618,610],[849,611]),Rr(549.2,635,832,[642,409],[829,408],[665,298],[809,299],[737,229],[685,476],[785,477],[624,609],[845,609]),Rr(526.4,636,832,[643,384],[828,385],[665,271],[808,271],[737,192],[685,461],[784,462],[636,610],[829,611])],path:T_,fade:[.25,.75],end:[.4,.8],flow:hm.sumo,feet:764,shapes:[[8,8,46,8,50],[9,9,46,8,50],[10,10,52,8],[8,9,24,5],[8,11,20,3],[9,12,20,3],[11,12,30,4],[11,13,28,5],[12,14,28,5],[13,15,24,6],[14,16,24,6],[15,17,32,30],[16,18,32,30]]}};function C_({keys:i,path:e,shapes:t},n,s){let r=e(n),a=i[s][1],o=i[s+1][1],l=t.map(([c,h,d,u,f])=>{let g=r[c],A=f?g:r[h],p=v=>[r[v],a[v],o[v]],[m,M,E]=p(c),[_,R,b]=p(f?c:h);return[g[0],g[1],A[0]-g[0],A[1]-g[1],d,u,f||0,M[0]-m[0],M[1]-m[1],R[0]-_[0],R[1]-_[1],E[0]-m[0],E[1]-m[1],b[0]-_[0],b[1]-_[1]]});return(c,h)=>{let d=0,u=0,f=0,g=0,A=0;for(let p of l){let m=c-p[0],M=h-p[1],E=0,_;if(p[6]){let b=Math.hypot(m/p[4],M/p[6]);_=b<=1?0:(b-1)*Math.min(p[4],p[6])}else{let b=p[2]*p[2]+p[3]*p[3];E=b?Math.min(1,Math.max(0,(m*p[2]+M*p[3])/b)):0,_=Math.max(0,Math.hypot(m-E*p[2],M-E*p[3])-p[4])}let R=p[5]/(_*_+40);d+=R,u+=R*Qi(p[7],p[9],E),f+=R*Qi(p[8],p[10],E),g+=R*Qi(p[11],p[13],E),A+=R*Qi(p[12],p[14],E)}return[u/d,f/d,g/d,A/d]}}function P_({box:[i,e],step:t,w:n,h:s,data:r}){let a=atob(r),o=Int8Array.from(a,l=>l.charCodeAt(0));return(l,c,h,d)=>{let u=Math.min(n-1.001,Math.max(0,(c-i)/t)),f=Math.min(s-1.001,Math.max(0,(h-e)/t)),g=u|0,A=f|0,p=u-g,m=f-A,M=2*(l*n*s+A*n+g),E=2*n;for(let _ of[0,1])d[_]=Qi(Qi(o[M+_],o[M+_+2],p),Qi(o[M+E+_],o[M+E+_+2],p),m)/4;return d}}function pm(i,e,t,n,s,r,a=52,o=44){let{keys:l,flow:c,feet:h,order:d=2.1,fade:u=[.3,.7],end:f}=i,g=Math.min(...t.map(y=>y[0]))-16,A=Math.min(...t.map(y=>y[1]))-16,p=Math.max(...t.map(y=>y[2]))+24,m=Math.max(...t.map(y=>y[3]))+6,M=new Kt(1,1,a,o),E=M.attributes.position,_=E.count,R=new Float32Array(_),b=new Float32Array(_),v=new Float32Array(_*2),x=new Float32Array(_*2);for(let y=0;y<_;y++)R[y]=Qi(g,p,E.getX(y)+.5),b[y]=Qi(A,m,.5-E.getY(y)),E.setXYZ(y,...n(R[y],b[y]),0);M.setAttribute("ua",new ln(v,2)).setAttribute("ub",new ln(x,2));let N=new Tt({transparent:!0,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},m:{value:0},...r.uniforms},vertexShader:"attribute vec2 ua,ub;varying vec2 p,q,w;void main(){p=ua;q=ub;w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(r.glsl+"varying vec2 p,q,w;uniform sampler2D a,b;uniform float m;vec4 s(sampler2D t,vec2 u){ vec4 c=texture2D(t,u); c.a*=step(0.,min(min(u.x,u.y),min(1.-u.x,1.-u.y))); return vec4(c.rgb*c.a,c.a); } void main(){ vec4 c=mix(s(a,p),s(b,q),m); if(c.a<.01)discard; vec2 e=2./vec2(textureSize(a,0)); vec4 n=mix(s(a,p+e)+s(a,p-e)+s(a,p+vec2(e.x,-e.y))+s(a,p-vec2(e.x,-e.y)),s(b,q+e)+s(b,q-e)+s(b,q+vec2(e.x,-e.y))+s(b,q-vec2(e.x,-e.y)),m); gl_FragColor=vec4(alive(c.rgb/c.a,n.rgb/max(.01,n.a),w),c.a); }")}),P=new zt(M,N);P.frustumCulled=!1,P.renderOrder=d;let L=null;P.other={};let z=c?.data&&P_(c),W=[0,0];return P.pose=(y,G)=>{let q=y+(G?1e4:0),K=H=>G&&P.other[H]||e[H];if(q===L)return;L=q;let fe=0;for(;fe<l.length-2&&(y-l[fe+1][0])*(l[1][0]-l[0][0])>0;)fe++;let ee=t[fe],he=t[fe+1],ge=C_(i,y,fe),Be=(y-l[fe][0])/(l[fe+1][0]-l[fe][0]),nt=y-(l[fe][0]+l[fe+1][0])/2;N.uniforms.a.value=K(fe),N.uniforms.b.value=K(fe+1),N.uniforms.m.value=ju(...fe===l.length-2&&f||u,Be);for(let H=0;H<_;H++){let Ie=R[H],Ge=b[H],[st,Re,$e,it]=ge(Ie,Ge);z&&z(fe,Ie,Ge-nt*(h?Math.min(1,Math.max(0,(h-Ge)/214)):1),W);let Qe=Be*W[0],Ct=Be*W[1],xe=(1-Be)*W[0],X=(1-Be)*W[1];v[H*2]=(Ie+st-Qe-ee[0])/(ee[2]-ee[0]),v[H*2+1]=1-(Ge+Re-Ct-ee[1])/(ee[3]-ee[1]),x[H*2]=(Ie+$e+xe-he[0])/(he[2]-he[0]),x[H*2+1]=1-(Ge+it+X-he[1])/(he[3]-he[1])}M.attributes.ua.needsUpdate=M.attributes.ub.needsUpdate=!0},P}var Ks={"bench-body":[275,70,876,837],"bench-legs":[332,449,819,641],"bench-chest":[465,304,687,437],"bench-bar":[21,705,1130,957],"bench-fist":[543.7,809.4,614.9,874.1],"bench-fore":[540.1,737.6,604.1,859.2],"bench-upper":[530.3,811.2,623.1,990.4],sumo0:[543.2,369.6,928.8,831.2],sumo1:[543.2,332,928.8,831.2],sumo2:[543.2,288,928.8,831.2],sumo3:[543.2,227.2,928.8,831.2],sumo4:[543.2,178.4,928.8,831.2],sumo5:[543.2,158.4,928.8,831.2],sumo6:[543.2,124,928.8,831.2],sarm:[618.4,333.6,860.8,518.4],sbar:[420,652.8,1052,816.8],sl:[640,693.6,691.2,756],sr:[780.8,693.6,835.2,756],coach0:[176,64,452.8,838.4],coach1:[176.8,64,460,838.4],coach2:[176,64,452.8,838.4],desk:[178,88,975,836],...Object.fromEntries([0,1,2,3,4].map(i=>["turn"+i,[612,92,944,432]]))},R_=[[276,102],[587,122],[599,329],[290,366]],cf=["bench-body","bench-upper","bench-chest","bench-fore","bench-legs","bench-bar","bench-fist"],Am=["gym",...cf.map(i=>"gym-"+i)],D_=[...Object.keys(Ks).filter(i=>!cf.includes(i)).map(i=>"gym-"+i),...[1,2,3,4].map(i=>"gym-down"+i),"gym-icon","gym-app"],js=9.3,Ca=10.35,xm=10.4,I_=js+Ca+xm,B_=1.1,sf=.3,Li=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Mt=(i,e,t)=>{let n=Li((t-i)/(e-i));return n*n*(3-2*n)},cn=(i,e,t)=>i+(e-i)*t,Bi=(i,e,t)=>i>0?Math.exp(-i/t)*Math.sin(2*Math.PI*i/e):0,Ir=1,eh=2.8,si=3.6,wn=6.85,L_=Dr([0,0],[.45,.8],[1.1,1],[1.55,.45],[eh-Ir,0]),F_=Dr([0,0],[.24,.8],[.62,.36],[.95,.09],[1.32,.045],[1.42,0],[1.64,0],[1.86,.3],[2.2,.5],[2.6,.72],[2.95,.34],[wn-si,0]),ko=si+1.4,er=si+1.64,_m=i=>Mt(ko-.05,ko,i)*(1-Mt(er,er+.05,i)),$c=i=>(1-_m(i))*Mt(4.3,4.7,i)*(1-Mt(5.5,6.1,i))*(.8*Math.sin(i*57)+.5*Math.sin(i*83+1)),of=i=>i<Ir?qi:i<si?cn(qi,Oo,L_(i-Ir)):cn(Oo,qi,F_(i-si))+$c(i),N_=tf(of,js,{g:5160,hz:4.1,damp:.07}),U_=zo([0,.12],[Ir,.25],[eh,.55],[si,.62],[4.4,1],[5.6,1],[wn,.72],[wn+1.9,.28]),O_=zo([Ir,0],[eh,.22],[si,.22],[si+.3,.5],[4.6,.62],[5.7,.45],[wn,.08],[wn+1.2,0]),Pa=.65,tr=3,Go=3.92,Fi=5.1,ii=7.95,os=8.1,Jc=8.42,ls=9.02,hf=ls+Go-tr,z_=Dr([0,0],[.28,.11],[.5,.13],[.9,.62],[1.25,.72],[1.6,.36],[1.8,0]),k_=Dr([0,0],[.35,.09],[.8,.09],[1.25,.3],[1.75,.6],[2.1,.4],[2.4,.26],[2.65,.24],[ii-Fi,0]),mm=Dr([0,0],[.35,.62],[.66,1],[Go-tr,.92]),ym=i=>i<Pa?0:i<tr?z_(i-Pa):i<Fi?1-mm(i-tr):i<ls?k_(i-Fi):1-mm(i-ls),Kc=Ta.sumo.keys[0][0],G_=Ta.sumo.keys.at(-1)[0],Mm=i=>cn(Kc,G_,ym(i))+7*Bi(i-(i<Fi?Go:hf),.3,.12),lf=tf(Mm,Ca,{g:4360,hz:2.9,damp:.08,floor:Kc,back:.3}),rf=lf.hits.filter(i=>i[0]>tr),V_=zo([0,.1],[Pa,.35],[1.4,.75],[2.4,.35],[tr,.25],[Go,.5],[4.5,.2],[Fi,.4],[6.2,1],[7.4,1],[ii,.75],[ls,.5],[hf,.55]),Yi=5.32,Ii=5.78,H_=6.3,gm=24,jc=Dr(...[0,.95,1.9,2.75,3.55].flatMap((i,e)=>[[i+.12,0],[i+.2,1],[i+[.62,.72,.55,.55,.42][e],1],[i+[.7,.8,.63,.63,.5][e],0]])),vm=i=>Li((jc(i+.05)-jc(i-.05))*28),af=`uniform vec4 heat,lamp;uniform vec3 amb,lampc;float rnd2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
vec3 alive(vec3 c,vec3 near,vec2 w){ float l=dot(c,vec3(.3,.6,.1)), s=smoothstep(.08,.24,c.r-c.b)*smoothstep(.08,.20,c.b/max(c.r,.01))*smoothstep(.12,.32,c.r), b=exp(-pow((w.x*.5+w.y-heat.y)/.15,2.));
  c=max(vec3(0.),c+(c-near)*s*(heat.x*1.9-.5)); c.gb*=1.-heat.z*vec2(.15,.18)*s; c+=${Yc}*(s*smoothstep(.30,.62,l)*heat.x*(.06+.50*b)+(1.-s)*l*b*.35);
  float f=lamp.z/(1.+pow(distance(w,lamp.xy)/.55,2.)); return c*amb+(c*1.7+.012)*lampc*f; }`,W_="uniform vec4 abc;uniform float drop;vec2 bow(vec2 p){ float x=abs(p.x), a=abc.x, L=abc.z-a, k=drop/(a*L+L*L/3.); if(x<a) return vec2(p.x,p.y+k*(a*a-x*x)*.5); float t=min(x,abc.y)-a, w=-k*(a*t+t*t*.5-t*t*t/(6.*L)); if(x<abc.y) return vec2(p.x,p.y+w); float e=atan(k*(a+t-t*t/(2.*L))), d=x-abc.y; return vec2(sign(p.x)*(abc.y+d*cos(e)-p.y*sin(e)),w+p.y*cos(e)-d*sin(e)); }",X_={"bench-bar":{n:3,arc:[135,108.6,82],rx:33,cy:126,ry:123,hub:[190,221,103,154],abc:[200,350,384],R:121},sbar:{n:2,arc:[101,78.6,0],rx:27,cy:103,ry:99,hub:[138,159,83,122],abc:[71,190,232],R:78}};function wm(i,{projector:e,shadow:t,quad:n,frag:s,rnd:r,LIVE:a,breath:o}){let l=[{fit:1.08,y:[1.04,.82],x:[0,0],z:4.75,pz:5.6,flip:1,off:0},{fit:1.06,y:[1.06,.9],x:[-.22,.02],z:4.75,pz:5.5,flip:-1,off:-.28},{fit:.78,y:[1.14,.86],x:[.3,.04],z:4.7,pz:4.25,flip:1,off:1.35}],c=new In,h=e(i.gym,{src:[0,.9,4],f:1.0164,hy:.4814,far:16228990,back:-3.4,rim:1}),d=14,u=-3.4,f=h.uniforms;Object.assign(f,{blur:{value:0},dim:{value:new F(1,1,1)},pool:{value:new Rt(0,1.2,1.5,0)},gloss:{value:new ke(0,0)},lite:{value:0}}),h.fragmentShader=`uniform float blur,lite;uniform vec3 dim;uniform vec4 pool;uniform vec2 gloss;
`+h.fragmentShader.replace("vec3 c=texture2D(map,uv).rgb;",`vec3 c=texture2D(map,uv).rgb; float soft=blur*(al>.5?smoothstep(.2,3.,-w.z)+.4*smoothstep(1.6,3.4,w.z):1.); vec2 ux=dFdx(uv)*2048., uy=dFdy(uv)*2048.;
      if(soft>.02){ float lod=max(0.,.5*log2(max(dot(ux,ux),dot(uy,uy)))); vec3 wide=vec3(0.); if(lite>.5) wide=textureLod(map,uv,lod+soft*2.8).rgb; else for(int i=0;i<8;i++){ float n=float(i), q=sqrt((n+.5)*.125); wide+=textureLod(map,uv+vec2(cos(n*2.4),sin(n*2.4))*q*soft*.0062,lod+soft*1.8).rgb*.125; } c=mix(c,wide,min(1.,soft*5.)); } if(dim.g<.985&&lite<.5){ float l0=max(0.,.5*log2(max(dot(ux,ux),dot(uy,uy)))); c=max(c*.25,c+(c-textureLod(map,uv,l0+3.2).rgb)*(1.-dim.g)*1.1); } float wood=al>.5?smoothstep(.16,.34,c.r-c.b):0.;`).replace("gl_FragColor=vec4(c*gain,1.);","c+=wood*gloss.y*exp(-pow((w.x-gloss.x-w.z*.16)/.26,2.))*smoothstep(.02,.34,c.g)*vec3(1.,.84,.58); vec2 o2=vec2(w.x-pool.x,al>.5?(w.z<0.?w.z*pool.y/-3.4:w.z*.6):w.y-pool.y)*.8; float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.+(1.-dim.g)*(.9-wood)); c*=mix(dim,vec3(1.10,1.02,.90),pool.w*exp(-dot(o2,o2)/(pool.z*pool.z))); gl_FragColor=vec4(c*gain,1.);");let g=[n([-d,0,u],[d,0,u],[d,0,6],[-d,0,6],h,48),n([-d,0,u],[d,0,u],[d,8,u],[-d,8,u],h,48)];c.add(...g);let A=[0,1,2].map(T=>{let me=new In;return me.visible=!T,c.add(me),me}),p={},m=[[.0019,576],[.00225,655],[.00206,560]],M=834,E={b:0,c:1,s:1,d:2,t:2},_=45,R={value:1},b=[0,1,2].map(()=>({heat:{value:new Rt(0,-9,0,0)},lamp:{value:new Rt(-.25,1.24,0,0)},amb:{value:new F(1,1,1)},lampc:{value:new Et(1,1,1)}})),v={value:new ke},x={value:[0,1,2].map(()=>new Rt)},N={value:[0,1,2].map(()=>new Rt)},P={value:new Et(1,1,1)},L={value:new Rt},z=T=>(me,ne)=>[(me-m[T][1])*m[T][0],(M-ne)*m[T][0]];function W(T,me){let ne=E[T[0]],[Ue,ft,Me,kt]=Ks[T],[ct,et]=z(ne)(Ue,ft),[xt,Ut]=z(ne)(Me,kt),qt=new Kt(xt-ct,et-Ut,.../[ctd]/.test(T[0])?[48,80]:/body|legs/.test(T)?[30,40]:[1,1]);qt.translate((ct+xt)/2,(et+Ut)/2,0);let Lt=new zt(qt,new Tt({transparent:!0,depthWrite:!1,side:fn,uniforms:{map:{value:me},glow:R,cut:{value:0},pen:{value:T[0]==="d"?new Rt(.035,.835,0,0):new Rt(-.69,1.13,0,0)},from:{value:T[0]==="t"?.33:-9},body:{value:T[0]==="t"?new Rt(.9,1.16,1.19,1.27):new Rt(.95,1.34,1.4,1.47)},grip:{value:T[0]==="c"&&T!=="coach2"?.17:.085},seec:P,pose:{value:new Rt(0,0,T[0]==="t"?.55:-.79,0)},give:/body|legs/.test(T)?v:{value:new ke},...b[ne],...T[0]==="c"?{heat:L}:{},see:T[0]==="t"?x:N},vertexShader:a+"varying vec2 u,w;uniform vec4 pen;uniform float grip;uniform vec2 give;uniform float from;void main(){u=uv;vec3 p=mix(position,live(position),smoothstep(from-.04,from+.04,position.x));vec2 h=(position.xy-pen.xy)/grip;p.xy+=pen.zw*exp(-dot(h,h)); float x=abs(position.x),y=position.y; p.y-=give.x*smoothstep(.37,.54,y)*(1.-smoothstep(mix(.19,.33,smoothstep(.55,.62,y)),mix(.25,.42,smoothstep(.55,.62,y)),x)); p.y-=give.y*smoothstep(.06,.13,y)*(1.-smoothstep(.13,.5,y))*step(.25,x); w=p.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:s(af+"varying vec2 u,w;uniform sampler2D map;uniform float glow,cut;uniform vec4 see[3];uniform vec3 seec;void main(){vec4 c=texture2D(map,u);float q=texture2D(map,u+vec2(0.,cut)).a*step(u.y+cut,1.);c.a=min(c.a,mix(c.a,q,step(.0001,cut)*smoothstep(.62,.74,u.y)));if(c.a<.01)discard;vec2 e=2./vec2(textureSize(map,0));vec3 near=(texture2D(map,u+e).rgb+texture2D(map,u-e).rgb+texture2D(map,u+vec2(e.x,-e.y)).rgb+texture2D(map,u-vec2(e.x,-e.y)).rgb)*.25; float rim=0.; if(lamp.w>0.){ float a=texture2D(map,u-vec2(e.x*2.2,e.y*1.5)).a+texture2D(map,u-vec2(e.x*2.2,-e.y*1.5)).a; rim=max(0.,c.a-a)*lamp.w/(.4+pow(distance(w,lamp.xy)/.5,2.))*smoothstep(.31,.42,w.x)*step(w.x,.76); } c.rgb*=mix(1.,glow,smoothstep(.60,.80,c.r-c.b)); float dark=1.-smoothstep(.02,.09,c.g); c.rgb=alive(c.rgb,near,w)+lampc*rim; if(see[0].z>0.){ vec2 q=vec2(u.x,1.-u.y)*vec2(textureSize(map,0)); for(int i=0;i<2;i++){ vec4 z=see[i]; vec2 d=q-z.xy; d.y+=d.x*.14; float row=floor((q.y+see[2].x)/2.6), on=mix(step(.4,fract((q.y+see[2].x)/2.6))*step(d.x,z.z*(rnd2(vec2(row,3.))*1.5-.4)),.5*smoothstep(1.6,-.9,d.y/z.w+d.x/z.z),see[2].y); c.rgb+=seec*dark*on*see[2].z*(1.-smoothstep(z.z-.6,z.z+.4,abs(d.x)))*(1.-smoothstep(z.w-.6,z.w+.4,abs(d.y))); } } gl_FragColor=c;}")}));return Lt.renderOrder=2,Lt.frustumCulled=!1,Lt.visible=!1,A[ne].add(Lt),p[T]=Lt}function y(T,me){let ne=E[T[0]],Ue=X_[T],[ft,Me,kt,ct]=Ks[T],et=m[ne][0],xt=ne?_:0,[Ut,qt]=z(ne)(ft+xt,Me),[Lt,k]=z(ne)(kt+xt,ct),de=ne?[(ft+kt)/2+xt-m[1][1],M-Kc]:[0,0],Ae=new Kt(Lt-Ut,qt-k,96,2);Ae.translate((Ut+Lt)/2-de[0]*et,(qt+k)/2-de[1]*et,0);let $=new zt(Ae,new Tt({transparent:!0,depthWrite:!1,uniforms:{map:{value:me},abc:{value:new Rt(...Ue.abc,et)},drop:{value:0},left:{value:new F},right:{value:new F},arc:{value:new F(...Ue.arc)},disc:{value:new Rt(Ue.rx,Ue.cy,Ue.ry,Ue.hub[1]+(ne?8:10))},hub:{value:new Rt(...Ue.hub)},...b[ne]},vertexShader:W_+"varying vec2 u,w;void main(){u=uv;vec2 p=bow(position.xy/abc.w)*abc.w;vec4 q=modelMatrix*vec4(p,0.,1.);w=q.xy;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:s(af+`varying vec2 u,w;uniform sampler2D map;uniform vec3 left,right,arc;uniform vec4 disc,hub;void main(){ vec2 S=vec2(textureSize(map,0)), q=vec2(u.x*S.x,(1.-u.y)*S.y); bool r=q.x>S.x*.5; float X=r?S.x-q.x:q.x, y=q.y, on=1.; vec3 o=r?right:left;
        if(X<disc.w&&!(X>hub.x&&y>hub.z&&y<hub.w)){ on=0.; for(int i=0;i<${Ue.n};i++){ float v=q.y-o[i], e=1.-pow((v-disc.y)/disc.z,2.); if(e>0.&&X>arc[i]+disc.x*(1.-sqrt(e))-3.){ y=v; on=1.; break; } } if(on<.5&&X<arc[${Ue.n-1}]+8.&&abs(y-disc.y)<48.) on=1.; }
        vec4 c=textureGrad(map,vec2(u.x,1.-y/S.y),dFdx(u),dFdy(u)); c.a*=on; if(c.a<.01)discard; gl_FragColor=vec4(alive(c.rgb,c.rgb,w),c.a); }`)}));return $.frustumCulled=!1,$.userData.mid=de,$.position.set(de[0]*et,de[1]*et,0),A[ne].add($),p[T]=$}let G=(T,me)=>[T.material.uniforms.left,T.material.uniforms.right].forEach((ne,Ue)=>ne.value.set(...[0,1,2].map(ft=>me((2-ft)*.045+Ue*.018,ft))));cf.forEach((T,me)=>{let ne=(T==="bench-bar"?y:W)(T,i["gym-"+T]);ne.visible=!0,ne.renderOrder=2+me*.01});let q=new In,K=(743-m[1][1]+_)*m[1][0];A[1].add(q);let fe={},ee=new In;ee.scale.x=-1,A[0].add(ee);for(let T of["bench-upper","bench-fore","bench-fist"]){let me=fe[T]=new zt(p[T].geometry,p[T].material);me.renderOrder=p[T].renderOrder,me.frustumCulled=!1,ee.add(me)}function he(T,me,ne=600,Ue=264){let ft=document.createElement("canvas");ft.width=1152/2,ft.height=Ue/2;let Me=ft.getContext("2d");Me.scale(.5,.5),Me.translate(0,-ne);for(let[k,de,Ae,$,be,We]of me){let Oe=Math.max(1,Math.round(Math.hypot(Ae-k,$-de)/(be*.6))+1);for(let lt=0;lt<Oe;lt++){let wt=Oe>1?lt/(Oe-1):0;Me.save(),Me.translate(cn(k,Ae,wt),cn(de,$,wt)),Me.scale(1,.26);let St=Me.createRadialGradient(0,0,0,0,0,be);St.addColorStop(0,`rgba(30,14,12,${We})`),St.addColorStop(.5,`rgba(30,14,12,${We*.45})`),St.addColorStop(1,"rgba(30,14,12,0)"),Me.fillStyle=St,Me.fillRect(-be,-be,2*be,2*be),Me.restore()}}let kt=new mi(ft);kt.colorSpace=mn;let[ct,et]=z(T)(0,ne),[xt,Ut]=z(T)(1152,ne+Ue),qt=new Kt(xt-ct,et-Ut);qt.translate((ct+xt)/2,(et+Ut)/2,-.002);let Lt=new zt(qt,new oi({map:kt,transparent:!0,depthWrite:!1,fog:!1}));return Lt.renderOrder=1,Lt.frustumCulled=!1,A[T].add(Lt),Lt}he(0,[[330,806,822,806,190,.07],[322,792,408,786,36,.5],[744,786,830,792,36,.5],[300,648,304,648,36,.42],[848,648,852,648,36,.42],[500,828,652,828,38,.55]]),he(1,[[240,826,420,806,120,.12],[210,812,282,828,36,.5],[342,786,436,799,34,.46],[600,822,960,822,120,.07],[600,820,666,800,34,.48],[898,800,966,820,34,.48]]),he(2,[[300,800,860,800,200,.07],[222,744,222,744,30,.5],[378,824,462,824,46,.5],[583,639,583,639,24,.4],[556,762,650,764,36,.5],[690,710,740,710,28,.4],[702,757,702,757,22,.45],[808,794,808,794,22,.45],[930,768,930,768,22,.45],[897,721,897,721,18,.35],[808,772,808,772,120,.22]]);let ge=he(1,[[561,806,561,806,52,.75],[1e3,806,1e3,806,52,.75]]),Be=he(0,[[150,818,230,818,60,.42],[922,818,1002,818,60,.42],[230,816,922,816,26,.1]]),nt={value:new Rt},H={value:new Rt},Ie="uniform vec4 beam,back;float ray(vec2 p,vec4 b){ float u=clamp((b.y-p.y)/b.y,0.,1.); return exp(-1.4*pow((p.x-mix(b.x,b.z,u))/mix(.12,b.w,u),2.)); }",Ge=T=>(T.onBeforeRender=(me,ne,Ue)=>{let ft=me.getRenderTarget();T.material.uniforms.H.value=(ft?ft.height:me.domElement.height)*.5,T.material.uniformsNeedUpdate=!0},T.frustumCulled=!1,T),st={value:1},Re={value:0},$e=[[-1.1,1,1.2],[.55,.24,3.2]].map(([T,me,ne])=>{let Ue=new zt(new Kt(7,3.9).translate(0,1.95,0),new Tt({transparent:!0,depthWrite:!1,uniforms:{beam:nt,back:H,air:st,sec:Re,a:{value:me}},vertexShader:"varying vec2 w;void main(){w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(Ie+`varying vec2 w;uniform float air,sec,a;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ if(ray(w,beam)+ray(w,back)<.004)discard; vec2 q=w*vec2(1.5,.9)+vec2(sec*.05,-sec*.035); float n=ns(q+ns(q*1.7+sec*.04)*1.1)*.65+ns(q*2.9-sec*.06)*.35, f=smoothstep(0.,.5,w.y)*(1.-.45*smoothstep(1.2,3.4,w.y)), r=ray(w,beam), p=ray(w,back)*.55; float k=a*air*f*(.45+.75*n)*(r+p); if(k<.003)discard; gl_FragColor=vec4(mix(vec3(1.,.50,.60),${cm},r/(r+p+.001)),min(.42,k*.6)); }`)}));return Ue.position.z=T,Ue.renderOrder=ne,Ue.frustumCulled=!1,c.add(Ue),Ue}),it=170,Qe=new nn().setAttribute("position",new It(Array.from({length:it},()=>[r(-1.7,1.7),r(0,2.9),r(-1,1.2)]).flat(),3)).setAttribute("v",new It(Array.from({length:it},()=>[r(.015,.06),r(0,6.3),r(.007,.019)]).flat(),3)),Ct={value:new F},xe=Ge(new pi(Qe,new Tt({transparent:!0,depthWrite:!1,uniforms:{beam:nt,back:H,sec:Re,air:st,kick:Ct,H:{value:1}},vertexShader:Ie+"attribute vec3 v;uniform float sec,H,air;uniform vec3 kick;varying float o;void main(){ vec3 p=position; p.y=mod(p.y+v.x*sec,2.9); p.x+=.05*sin(sec*.37+v.y)+.02*sin(sec*1.1+v.y*3.); vec2 d=p.xy-kick.xy; p.xy+=normalize(d+.001)*kick.z*exp(-dot(d,d)*1.2); o=(.10+.95*air*max(ray(p.xy,beam),.6*ray(p.xy,back)))*(.55+.45*sin(sec*1.7*(.5+v.x*9.)+v.y))*smoothstep(0.,.2,p.y)*(1.-smoothstep(2.5,2.9,p.y)); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.6,v.z*projectionMatrix[1][1]*H/-q.z); }",fragmentShader:s("varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.86,o*(1.-d*d));}")})));xe.renderOrder=3,c.add(xe);let X=[0,1,2].map(()=>({value:0}));function se(T,me,ne=3,Ue=[.97,.9,.82]){let ft=(ct,et)=>new It(me.flatMap(et),ct),Me=new nn().setAttribute("position",ft(3,ct=>ct.slice(0,3))).setAttribute("v",ft(3,ct=>ct.slice(3,6))).setAttribute("q",ft(4,ct=>ct.slice(6,10))).setAttribute("f",ft(4,ct=>ct.slice(10,14))),kt=Ge(new pi(Me,new Tt({transparent:!0,depthWrite:!1,uniforms:{sec:X[T],H:{value:1}},vertexShader:"attribute vec3 v;attribute vec4 q,f;uniform float sec,H;varying float o,r;void main(){ float t=sec-q.x, u=t/q.y; o=0.; gl_Position=vec4(9.); gl_PointSize=1.; if(u>0.&&u<1.){ r=position.x*91.+v.x*57.+q.x*13.; vec3 p=position+v*(1.-exp(-f.x*t))/f.x; p.y=max(.012,p.y-f.y*t-f.z*t*t); p.x+=sin(t*1.7+r)*.03*u*step(.05,q.w); vec4 e=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*e; o=f.w*smoothstep(0.,.06,u)*pow(1.-u,1.4); gl_PointSize=max(1.8,mix(q.z,q.w,1.-pow(1.-u,2.5))*projectionMatrix[1][1]*H/-e.z); } }",fragmentShader:s(`varying float o,r;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec2 p=gl_PointCoord-.5; float d=length(p)*2., a=o*smoothstep(1.,.1,d+.32*ns(p*3.2+r)-.16); if(a<.004)discard; gl_FragColor=vec4(vec3(${Ue.map(ct=>ct.toFixed(2)).join()})*(1.05-.22*d*ns(p*3.-r)),a); }`)})));kt.renderOrder=ne,A[T].add(kt)}let ae=(T,me)=>Array.from({length:T},(ne,Ue)=>me(Ue,r(0,2*Math.PI),r())),Ce=T=>(M-T)*m[0][0],Te=ef(of(5.2))["bench-fore"];se(0,[...ae(70,(T,me,ne)=>[(T%2?1:-1)*(.38+.05*Math.cos(me)),Ce(qi)-.02+.03*Math.sin(me),T%3?-.03:.05,(.1+.34*ne)*Math.cos(me),.16*Math.sin(me)-.03,.1*ne,.22+.45*ne,1.6+1.9*ne,.02,.14+.2*ne,2.4,.06+.12*ne,0,.1+.16*r()**2]),...ae(40,(T,me,ne)=>[(T%2?1:-1)*(.38+.04*Math.cos(me)),Ce(qi)-.02,T%3?-.03:.05,(.1+.3*ne)*Math.cos(me),.14*Math.sin(me),.1*ne,wn-.12+.2*ne,1.3+1.4*ne,.02,.12+.16*ne,2.6,.07+.1*ne,0,.1+.14*r()**2]),...ae(15,(T,me,ne)=>[.02*Math.cos(me),Ce(292),.06,.1*Math.cos(me),.42+.25*ne,.25,wn+.42+.35*T/15,.9+.7*ne,.03,.2+.14*ne,2.6,-.03,0,.24]),[Te[0]*m[0][0],Ce(Te[1])-.02,.03,0,0,0,5.2,Math.sqrt(Ce(Te[1])/4.9),.017,.017,1,0,4.9,1],...ae(7,(T,me,ne)=>[Te[0]*m[0][0],.015,.03,.35*Math.cos(me),0,.1,5.2+Math.sqrt(Ce(Te[1])/4.9),.22+.1*ne,.009,.007,1,-.5-.4*ne,2.4,.95])]);let dt=T=>z(1)(T%2?1e3:561,0)[0],[je]=rf[0],[at]=rf.find(T=>T[0]>ls)||[hf],Le=T=>T<ls?je:at;se(1,[...ae(18,(T,me,ne)=>[z(1)(T%2?853:711,0)[0],(M-Kc)*m[1][0],.05,.12*Math.cos(me),.1*Math.sin(me),.1*ne,.12+.2*ne,1.1+ne,.02,.1+.08*ne,3,.06+.05*ne,0,.3]),...ae(60,(T,me,ne)=>[r(-.75,1.25),.012,r(-.2,.5),.1*Math.cos(me),.35+.65*ne,0,(T%2?je:at)+.02*ne,.55,.009,.006,.6,0,3.4,.9]),...ae(20,(T,me,ne)=>[-.42+.17*Math.cos(me),1.76+.14*Math.sin(me),.03,(.5+.4*ne)*Math.cos(me),(.4+.4*ne)*Math.sin(me),0,Jc,.45+.4*ne,.02,.07+.05*ne,5,.05,0,.6])]),se(1,[je,at].flatMap(T=>ae(46,(me,ne,Ue)=>[dt(me)+.05*Math.cos(ne),.03,.06*Math.sin(ne),(.9+3.4*Ue)*Math.cos(ne),.5+1.5*r()**2,(.2+.8*Ue)*Math.sin(ne),T+.02*Ue,.36+.36*Ue,.05,.15+.22*Ue,9,-.02,0,.42])),1.7,[.93,.79,.68]),se(2,ae(46,(T,me,ne)=>[-.247+.022*Math.cos(me),.85,.01,.02*Math.cos(me),.16+.07*ne,0,-2+T*.27,2.1+ne,.02,.09+.05*ne,.55,0,0,.24]));let mt=(T,me,ne)=>{let Ue=document.createElement("canvas");Ue.width=T,Ue.height=me;let ft=Ue.getContext("2d");ne(ft);let Me=new mi(Ue);return Me.colorSpace=mn,{x:ft,tx:Me}},O="#1B1712",bt=mt(256,256,T=>{T.lineJoin=T.lineCap="round",T.fillStyle="#fff",T.strokeStyle=O,T.lineWidth=11,T.beginPath(),T.ellipse(128,108,108,90,0,2.35,2.35+5.7),T.lineTo(34,238),T.closePath(),T.fill(),T.stroke()}),gt=mt(256,256,T=>{T.lineJoin=T.lineCap="round";for(let[me,ne,Ue]of[["rgba(120,10,50,.28)",28,7],["#F0357F",28,0],["#FF7FB0",7,-6]])T.strokeStyle=me,T.lineWidth=ne,T.beginPath(),T.moveTo(82,110+Ue),T.lineTo(115,143+Ue),T.lineTo(176,76+Ue),T.stroke()}),[At,Ve]=[bt,gt].map(({tx:T},me)=>{let ne=new zt(new Kt(.46,.46).translate(me?0:.23,me?-.036:.23,0),new oi({map:T,transparent:!0,depthWrite:!1,fog:!1}));return ne.position.set(me?.23:-.66,me?.266:1.5,.02),ne.renderOrder=4+me*.1,ne});At.add(Ve),At.visible=!1,A[1].add(At);let Pt=720,ot=450,vt=mt(Pt,ot,()=>{}),[C,w]=m[2],ie=R_.map(([T,me])=>[(T-w)*C,(M-me)*C]);{let T=new Kt(1,1,20,14),me=T.attributes.position,[ne,Ue,ft,Me]=ie,kt=Ue[0]-ft[0],ct=Me[0]-ft[0],et=Ue[1]-ft[1],xt=Me[1]-ft[1],Ut=ne[0]-Ue[0]+ft[0]-Me[0],qt=ne[1]-Ue[1]+ft[1]-Me[1],Lt=kt*xt-ct*et,k=(Ut*xt-ct*qt)/Lt,de=(kt*qt-Ut*et)/Lt;for(let $=0;$<me.count;$++){let be=me.getX($)+.5,We=.5-me.getY($),Oe=k*be+de*We+1;me.setXYZ($,((Ue[0]-ne[0]+k*Ue[0])*be+(Me[0]-ne[0]+de*Me[0])*We+ne[0])/Oe,((Ue[1]-ne[1]+k*Ue[1])*be+(Me[1]-ne[1]+de*Me[1])*We+ne[1])/Oe,0)}let Ae=new zt(T,new oi({map:vt.tx,fog:!1,depthWrite:!1,transparent:!0}));Ae.renderOrder=1.5,Ae.frustumCulled=!1,A[2].add(Ae)}let Pe=new zt(new Kt(3.4,2.8),new Tt({transparent:!0,depthWrite:!1,uniforms:{lampc:b[2].lampc,k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s("varying vec2 u;uniform vec3 lampc;uniform float k;void main(){float d=length(u*vec2(1.,1.1));gl_FragColor=vec4(lampc*1.3+.05,k*pow(max(0.,1.-d),1.5));}")}));Pe.position.set(-.25,1.24,-.2),Pe.renderOrder=1.1,Pe.frustumCulled=!1,A[2].add(Pe);let _e=["#FF7A33","#F0357F","#FFC46B","#2EA6E6","#EFE3D2"],Xe=Array.from({length:40},(T,me)=>{let ne=[0,1,1,2,2,3,2,1][me%8],Ue=1+Math.floor(r(1,4));return{ind:ne,bits:Array.from({length:Ue},()=>[r(34,130),_e[Math.floor(r(0,5))]])}}),Ze=-1;function ve(T){let me=gm*jc(T),ne=T-Ii,Ue=Mt(Yi+.02,Yi+.1,T),ft=ne<0?Math.floor(Ue*20)*100+Math.floor(me*4)+(T>4.1?Math.floor((T-4.1)*30):0):ne<2.9?1e3+Math.floor(ne*40):9999;if(ft===Ze)return;Ze=ft;let Me=vt.x;Me.setTransform(1,0,0,1,0,0),Me.fillStyle="#1E1821",Me.fillRect(0,0,Pt,ot),Me.fillStyle="#2B2230",Me.fillRect(0,0,Pt,34),["#FF5F57","#FEBC2E","#28C840"].forEach((ct,et)=>{Me.fillStyle=ct,Me.beginPath(),Me.arc(24+et*24,17,7,0,7),Me.fill()});let kt=Math.max(0,me-12);for(let ct=Math.floor(kt);ct<me;ct++){let et=Xe[ct%40],xt=60+(ct-kt)*31;if(xt<40)continue;Me.globalAlpha=1-Ue;let Ut=Mt(0,.16,T-4.25-(ct-kt)*.065);Me.fillStyle="#6B5C72",Ut<1&&Me.fillRect(22,xt+3,14,7),Ut>0&&(Me.strokeStyle="#3DDC84",Me.lineWidth=5,Me.lineCap=Me.lineJoin="round",Me.beginPath(),Me.moveTo(29-9*Ut,xt+7),Me.lineTo(29-2*Ut,xt+7+7*Ut),Me.lineTo(29+10*Ut,xt+7-8*Ut),Me.stroke());let qt=58+et.ind*34,Lt=(me-ct)*et.bits.reduce((k,de)=>k+de[0]+12,0);for(let[k,de]of et.bits){let Ae=Li(Lt,0,k);if(Ae>3&&(Me.fillStyle=de,Me.beginPath(),Me.roundRect(qt,xt,Ae,14,7),Me.fill()),qt+=k+12,Lt-=k+12,Lt<=0)break}ct+1>=me&&ne<0&&Math.floor(T*3)%2===0&&(Me.fillStyle="#fff",Me.fillRect(qt,xt-4,4,22)),Me.globalAlpha=1}if(ne>.1){let ct=.65+.38*Mt(.1,.36,ne)-.03*Mt(.36,.5,ne),et=Mt(1,1.45,ne),xt=Mt(1.25,1.95,ne),Ut=cn(320,200,et)*ct,qt=cn(Pt/2,Pt*.225,et),Lt=242;if(Me.save(),Me.globalAlpha=Mt(.1,.28,ne),Me.translate(qt,Lt),Me.beginPath(),Me.roundRect(-Ut/2,-Ut/2,Ut,Ut,Ut*.22),Me.shadowColor="rgba(255,122,51,.9)",Me.shadowBlur=46,Me.fillStyle="#000",Me.fill(),Me.shadowBlur=0,Me.clip(),Me.drawImage(i["gym-icon"].image,-Ut/2,-Ut/2,Ut,Ut),Me.restore(),xt>0){let k=i["gym-app"].image,de=700,Ae=de*k.width/k.height,$=Pt*.45,be=cn(ot+10,54,xt);Me.save(),Me.beginPath(),Me.roundRect($,be,Ae,de,24),Me.fillStyle="#000",Me.fill(),Me.lineWidth=9,Me.strokeStyle="#4A4048",Me.stroke(),Me.clip(),Me.drawImage(k,$,be,Ae,de),Me.restore()}}vt.tx.needsUpdate=!0}ve(0);let ue=new zt(new Kt(2,2),new Tt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},span:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:s(`varying vec2 u;uniform float k,span;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){ float n=floor(u.y*11.+.15*u.x), d=h(n)*.30, a=clamp((k*1.9-d)/.62,0.,1.), b=clamp((k*1.9-.98-d)/.62,0.,1.), x=u.x/span; a=mix(a,a*a*(3.-2.*a),.5); b=mix(b,b*b*(3.-2.*b),.5); if(x>a||x<b) discard; float c=mod(n*2.+floor(n/3.),6.)+.5; vec3 v=c<1.?vec3(.96,.21,.50):c<2.?vec3(1.,.48,.20):c<3.?vec3(1.,.77,.42):c<4.?vec3(.77,.16,.28):c<5.?vec3(1.,.95,.90):vec3(1.,.36,.30); gl_FragColor=vec4(pow(v,vec3(2.2)),1.); }`)}));ue.renderOrder=20,ue.frustumCulled=!1,ue.visible=!1,c.add(ue);let Fe=!1,U=null,ye=-1,le={g:c,smooth:!0,arrive:1.1,pose:0,glimpse:0,fit:.96,wide:62,bg:16228990,cam:[[.3,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5],[0,.96,0],49],pre:[[.15,1.1,4],[0,1.05,0],27]},qe=(T,me)=>cn(Ta[T].keys[0][0],Ta[T].keys.at(-1)[0],me);function Ne(T,me=0){let ne=m[0][0],Ue=ef(T,me);p["bench-bar"].position.y=(M-T)*ne;for(let ft in Ue)for(let Me of[p[ft],fe[ft]])Me.position.set(Ue[ft][0]*ne,(M-Ue[ft][1])*ne,0),Me.rotation.z=-Ue[ft][2],Me.scale.y=Ue[ft][3]||1}Ne(qi);function De(T,me){let ne=m[1][0];p.pull.pose(T,me),p.sarm.material.uniforms.cut.value=nf(T)/(Ks.sarm[3]-Ks.sarm[1]);for(let[Ue,ft,Me]of[["sarm",0,526.4],["sl",-19,734.8],["sr",27,734.8]])p[Ue].position.set((_+ft)*ne,(Me-T)*ne,0);p.sbar.position.y=(M-T)*ne}let pt=0;function Nt(T,me,ne,Ue,ft=Zu,Me=.3,kt=0){Ue*=pt;let ct=b[T];ct.heat.value.set(me,ne,me*.9,0),L.value.set(.22,ne-.5,0,0),f.dim.value.set(...ft.map(et=>cn(1,et,Math.min(1,Ue*2))*(1-Ue))),ct.amb.value.set(...ft.map(et=>1-Ue*Me*(2-et))),f.pool.value.w=Math.min(1,Ue*2.2),f.blur.value=kt*pt,st.value=.3+.7*Ue}function Ee(T){let me=of(T),ne=U_(T),Ue=N_.drop(T),ft=Li((me-qi)/(Oo-qi)),Me=T>si?Mt(si,si+.15,T)*(1-Mt(wn-.5,wn+.2,T)):0,kt=2.2+1.6*(Ue/7.8-1)+1.8*Me;Ne(me,kt),v.value.set(kt*m[0][0],(1.2+3.4*Me)*m[0][0]);let ct=p["bench-bar"].material.uniforms;ct.drop.value=Ue,G(p["bench-bar"],de=>1.5*Bi(T-si-.1-de,.12,.13)+2.6*Bi(T-wn+.12-de,.13,.2)),Be.material.opacity=.35+.65*ft;let et=o(T,2.3),xt=Mt(.25,Ir,T)*(1-Mt(5.6,wn+.55,T)),Ut=p["bench-chest"],qt=1+.08*xt-.035*Mt(.93,1,ft)+.022*et*(1-xt);Ut.scale.y=qt,Ut.position.y=z(0)(0,437)[1]*(1-qt)-kt*m[0][0];for(let de of["bench-fore","bench-upper"])p[de].scale.x=fe[de].scale.x=1+.045*ne;R.value=.72+O_(T)+.03*$c(T);let Lt=Mt(wn-.1,wn+.7,T);Nt(0,ne,T<si?cn(-.4,2.2,Mt(eh-.5,si+.2,T)):T<wn?cn(.35,1.75,Mt(si+.6,wn-.3,T)):cn(-.2,2.6,Mt(wn,wn+1.1,T)),(.14+.3*ne+.07*_m(T))*(1-.38*Lt),Zu,.3,.35*Mt(4.3,ko,T)*(1-Mt(er,wn-.2,T)));let k=T>er?Math.exp(-(T-er)/.45)*Mt(er,er+.1,T):0;return f.pool.value.set(0,1.15,1.05+.55*Lt+.35*k,f.pool.value.w*(1+.35*k)),f.gloss.value.set(cn(-1,1,Mt(.2,js-.4,T)),.34+.55*Lt),st.value+=.45*Lt*(1-Mt(wn+.7,wn+2.3,T))+.5*k,nt.value.set(1.45,3.5,.16+.02*Math.sin(T*.7),.52+.16*Lt),H.value.set(-1.5,3.3,-.72,.46),Ct.value.set(0,Ce(me),.05*Lt+.16*k),[.0011*$c(T),.0016*$c(T+.4)+.004*Bi(T-wn,.5,.35),-.01+.035*Mt(Ir,5.2,T)-.035*Mt(5.9,wn+.9,T)]}function rt(T){let me=V_(T),ne=T>os,Ue=T>4.18&&T<Fi-.1,ft=Mt(4,4.18,T)*(1-Mt(Fi-.1,Fi+.08,T)),Me=T>ii,kt=Me&&T<ls?T-ii:T>Pa+1.8&&T<tr?T-Pa-1.8:0,ct=ym(T),et=kt?Mt(0,.4,kt)*(Me?1-Mt(ls-.12,ls,T):1):0;De(Mm(T)+et*((Me?3:1.4)*o(kt,1.5)+(Me?.55:.2)*(.6*Math.sin(T*51)+.4*Math.sin(T*77+1))),T>=tr&&T<Go+.2||T>=ls);{let lt=et*.0065*Math.sin(kt*4.1);q.rotation.z=lt,q.position.set(K*(1-Math.cos(lt)),-K*Math.sin(lt),0)}let xt=T<os?Mt(os-.16,os,T):1-Mt(os,os+.2,T);p.coach0.visible=!ne&&!Ue,p.coach1.visible=ne,p.coach2.visible=Ue;let Ut=Ue?.007*Math.sin(T*23)*Math.sin(T*7.3):0;p.coach2.material.uniforms.pen.value.set(-.69,1.13,Ut,Ut*.35),Ue||(p.coach0.material.uniforms.pen.value.set(-.596,1.089,.02*xt,-.115*xt),p.coach1.material.uniforms.pen.value.set(-.533,.74,-.02*xt,.115*xt));let qt=lf.lift(T);ge.material.opacity=1-.85*Mt(0,80,qt),p.sbar.material.uniforms.drop.value=lf.drop(T),G(p.sbar,(lt,wt)=>{let St=T-Le(T)-lt;return(St>0?-6.5*Math.exp(-St/.17)*Math.abs(Math.sin(Math.PI*St/.15)):0)+1.6*Bi(T-ii+.1-lt,.13,.2)+1.2*Bi(T-Pa-.62-lt,.12,.14)});let Lt=T-os-.08,k=T-Jc;At.visible=Lt>0,Lt>0&&(At.scale.setScalar(Math.max(.01,1.08*Mt(0,.16,Lt)-.08*Mt(.16,.28,Lt))+.006*Math.sin(Lt*3)-.13*Bi(k+.02,.26,.14)),Ve.visible=k>-.16,Ve.scale.setScalar(1+2.2*Li(-k/.16)**1.6-.16*Bi(k,.22,.12)),Ve.rotation.z=.35*Li(-k/.16),Ve.material.opacity=Mt(-.16,-.06,k));let de=Mt(0,.05,T-Le(T))*Math.exp(-Math.max(0,T-Le(T))/.22),Ae=Bi(T-Jc,.3,.14);for(let lt of["coach0","coach1","coach2"])p[lt].material.uniforms.pose.value.set(.02*o(T,2.6)-.01*de-.022*xt,(ne?.09*xt-.05*Mt(os,os+.2,T)+.09*Math.sin(Math.PI*Li((T-Jc-.05)/.5))+.13*(1-ct):Ue?.06*Mt(4.18,4.4,T)*(1-Mt(Fi-.32,Fi-.1,T))-.07:.13*(1-ct)-.03+.12*ft+.12*(T<os?xt:0))-.05*de,-.79,.03*(o(T,5.3)-.5));let $=Mt(ii-.1,ii+.7,T);Nt(1,me,T<Fi?cn(-.6,2.4,Mt(1.5,3,T)):T<ii?cn(.1,1.7,Mt(5.8,ii-.2,T)):cn(-.4,2.6,Mt(ii,ii+1.2,T)),(.14+.27*me)*(1-.38*$));let be=.1*Bi(T-Le(T),1.35,1.3);f.pool.value.set(.18+be*.6,1.1,1.25+.4*$,f.pool.value.w),f.gloss.value.set(cn(-.5,1.5,Mt(.3,Ca-.5,T))+be,.32+.5*$),st.value+=.45*$*(1-Mt(ii+.7,ii+2.1,T)),nt.value.set(-1.05+be*.2,3.5,.24+be,.56+.14*$),H.value.set(1.9,3.3,1.1-be,.44);let We=Math.max(0,T-Le(T));Ct.value.set(.18,.05,We>0?.42*(1-Math.exp(-We*5))*Math.exp(-We/1.6):0);let Oe=0;for(let[lt,wt]of rf)Oe-=.02*(wt/330)*Bi(T-lt,.115,.13);return[.004*Bi(T-Le(T),.09,.12),Oe-.004*Ae,.045*Mt(Fi,7.2,T)-.03*Mt(ii-.2,ii+.8,T)]}let Bt=T=>vm(T)*(.55*Math.max(0,Math.sin(T*37))+.45*Math.max(0,Math.sin(T*53+1)));function He(T){let me=T-H_,ne=me<0?0:me<.1?1:me<.21?2:me<.34?3:4,Ue=me>.9?.075*Math.sin(Math.PI*Li((me-.9)/.42))+.05*Math.sin(Math.PI*Li((me-1.34)/.42)):0,ft=o(T,3.4),Me=1.5*Mt(Yi-.42,Yi-.12,T)*(1-Mt(Yi-.07,Yi,T))-.35*Math.sin(Math.PI*Li((T-Yi)/.22));for(let be=0;be<5;be++)p["turn"+be].visible=be===ne;p.desk.visible=!0,ve(T),p.desk.material.uniforms.pen.value.set(.035,.835,.004*Math.sin(T*9)*vm(T),.004-.013*Bt(T)+.016*Me),p["turn"+ne].material.uniforms.pose.value.set(.01*ft,ne?-Ue-.02*o(me,3.1):-.035*o(T,2.9)+.05*Mt(Yi,Yi+.12,T)-.09*Mt(Ii+.02,Ii+.3,T),.55,0);let kt=Mt(Yi+.02,Yi+.1,T)*(1-Mt(Ii+.02,Ii+.3,T)),ct=Mt(4.2,4.6,T)*(1-Mt(5.3,5.5,T)),et=Mt(Ii+.05,Ii+.35,T),xt=Mt(Ii+.1,Ii+1.5,T),Ut=et*Math.exp(-Math.max(0,T-Ii-.35)/.8),qt=cn(.5+.08*kt,.08,xt),Lt=b[2];Nt(2,0,-9,qt,lm,.62),f.pool.value.set(-.25,1.24,.35+2.4*xt,xt),st.value=.22+.35*xt,f.gloss.value.set(-1.4,.1+.35*xt),nt.value.set(1.6,3.5,.55,.6),H.value.set(-1.7,3.3,-.9,.5),Ct.value.set(-.25,1.24,.25*Ut),Lt.lampc.value.setRGB(cn(cn(.62,.55,ct),1,et),cn(cn(.64,.74,ct),.5,et),cn(cn(1.02,.9,ct),.26,et)),P.value.setRGB(cn(cn(.6,.1,ct),1,et),cn(cn(.62,1.25,ct),.5,et),cn(cn(1.05,.45,ct),.26,et));let k=(.72+.05*Bt(T))*(1-.92*kt)*(1-.5*xt)+1*Ut;Lt.lamp.value.set(-.25,1.24,k*.9,1.1*k);let[de,Ae,$]=x.value;return ne?(de.set(146,100,5.5,6),Ae.set(184,97,7,5.5)):(de.set(146,100,3.6,8),Ae.set(-99,0,1,1)),$.set(Math.floor(gm*jc(T))*2.6,et,(.9+.8*Ut)*(1-.45*xt)*(1-kt),0),Pe.material.uniforms.k.value=Math.min(.8,.16*k+.75*et*k),[0,0,.03*Mt(0,5,T)+.03*Mt(Ii,Ii+.5,T)]}return le.lite=T=>{f.lite.value=T?1:0,$e[1].visible=!T},le.tick=(T,me,ne)=>{pt=Mt(0,.7,ne),Fe&&(U===null||ne<ye-.5)&&(U=Math.max(B_,ne)),ye=ne;let Ue=Fe?Math.max(0,ne-U)%I_:0,ft=Ue<js?0:Ue<js+Ca?1:2,Me=Ue-[0,js,js+Ca][ft],kt=[js,Ca,xm][ft],ct=l[ft];A.forEach((Ae,$)=>Ae.visible=$===ft),X[ft].value=Fe?Me:-1,Re.value=T-(ft?0:Li(Me-ko,0,er-ko));let[et,xt,Ut]=[Ee,rt,He][ft](Me),qt=1-.03*Me/kt-Ut,Lt=Math.min(Me,kt-Me),k=Me<kt/2?.5+Me/sf/2:.5-(kt-Me)/sf/2,de=ne-U<kt/2;ue.visible=Fe&&Lt<sf&&!de,ue.material.uniforms.span.value=le.span||1,ue.material.uniforms.k.value=Li(k),h.uniforms.flip.value=ct.flip,h.uniforms.off.value=ct.off,le.fit=ct.fit*qt;for(let[Ae,$]of[[le.cam,ct.z],[le.phone,ct.pz]])Ae[0][0]=ct.x[0]+et,Ae[0][1]=ct.y[0]+xt,Ae[0][2]=$*qt,Ae[1][0]=ct.x[1]+et,Ae[1][1]=ct.y[1]+xt},le.later=D_,le.arrived=T=>{Object.assign(i,T);for(let ne in Ks)!p[ne]&&!/^sumo\d/.test(ne)&&(ne==="sbar"?y:W)(ne,i["gym-"+ne]);let me=Object.keys(Ks).filter(ne=>/^sumo\d/.test(ne));p.pull=pm(Ta.sumo,me.map(ne=>i["gym-"+ne]),me.map(ne=>Ks[ne]),(ne,Ue)=>z(1)(ne+_,Ue),s,{glsl:af,uniforms:b[1]});for(let ne of[1,2,3,4])p.pull.other[ne]=i["gym-down"+ne];q.add(p.pull),["sarm","sbar","sl","sr"].forEach((ne,Ue)=>{q.add(p[ne]),p[ne].visible=!0,p[ne].renderOrder=2.11+Ue*.01}),ve(0),Fe=!0},le}var Br={cyan:3057382,pink:15742335,navy:1319739,paper:16774118,card:16776440,brass:13013036,iron:1380877,ink:1775378},Tm=(()=>{let i=11;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),Dn=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),nh="uniform vec4 body;uniform vec4 pose;vec3 live(vec3 p){ float a=pose.y*smoothstep(body.z,body.w,p.y); vec2 o=vec2(pose.z,body.z), q=p.xy-o; p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); p.y+=pose.x*smoothstep(body.x,body.y,p.y); float h=clamp(p.y/body.z,0.,1.2); p.x+=pose.w*h*h; return p; }",th=(i,e)=>.5-.5*Math.cos(2*Math.PI*i/e);function Q_(i,{src:e,f:t,hy:n,far:s,back:r,rim:a=0}){return i.wrapS=i.wrapT=cr,new Tt({side:fn,uniforms:{map:{value:i},src:{value:new F(...e)},f:{value:t},hy:{value:n},asp:{value:i.image.width/i.image.height},far:{value:new Et(s)},gain:{value:1},flip:{value:1},off:{value:0},back:{value:r},rim:{value:a}},vertexShader:"attribute float along;varying vec3 w;varying float al;void main(){al=along;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Dn(`varying vec3 w;varying float al;uniform sampler2D map;uniform vec3 src,far;uniform float f,hy,asp,gain,flip,off,back,rim;
    void main(){ vec3 d=w-src; d.x=(d.x+off)*flip; // the same picture, mirrored or from a step aside: another corner of the room
      float z=-d.z;
      // closer than the picture reaches: mirror in world space, so floor boards and racks run on straight
      if(al>.5){ float e=f*max(abs(d.y)/(d.y<0.?hy:1.-hy),abs(d.x)/(.5*asp)); if(z<e) z=2.*e-z; }
      z=max(.35,z); vec2 uv=vec2(.5+d.x/z*f/asp,hy+d.y/z*f); vec3 c=texture2D(map,uv).rgb;
      vec2 o=max(vec2(0.),abs(uv-.5)-.5); if(al>.5) o.x=max(0.,abs(d.x/(src.z-back)*f/asp)-.5)*(1.-smoothstep(0.,4.,w.z-back)); // the haze of the wall runs out over the floor
      c=mix(c,far,.7*smoothstep(0.,.42,max(o.x,o.y)));
      // rim: evening light floods in where the picture ends and deepens outwards, so its mirrored copies never show
      float m=al>.5?(abs(d.x)-1.1-.345*max(0.,-d.z))*.14:max(abs(uv.x-.5)-.5,(uv.y-1.)*2.); c=mix(c,mix(vec3(1.,.84,.70),vec3(.80,.43,.40),smoothstep(.05,.75,m))/gain,rim*smoothstep(-.12,.20,m)); vec2 g=floor(gl_FragCoord.xy*.75); c*=1.+(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5)-.5)*.10; gl_FragColor=vec4(c*gain,1.); }`)})}function q_(i,e,{height:t=1.85,y:n=0,turn:s=0,fade:r=0,deep:a=.16,neck:o=0}){let l=i.image.width/i.image.height,c=new Kt(t*l,t,Math.round(90*Math.max(1,l)),130);c.translate(0,t/2,0);let h=new Tt({transparent:!0,side:fn,uniforms:{map:{value:i},zm:{value:e},deep:{value:a},gain:{value:1},fade:{value:r},body:{value:new Rt(.5,.74,.815,.85).multiplyScalar(t)},pose:{value:new Rt(0,0,o,0)}},vertexShader:nh+"varying vec2 u;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Dn("varying vec2 u;uniform sampler2D map;uniform float gain,fade;void main(){vec4 c=texture2D(map,u);c.a*=fade>0.?smoothstep(.01,fade,u.y):1.;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*gain,c.a);}")}),d=new zt(c,h);return d.position.y=n,d.rotation.y=s,d.renderOrder=2,d.frustumCulled=!1,d}var us=(i,e,t,n=0,s=0,r=.004)=>{let a=new zt(new Kt(i,e),new Tt({transparent:!0,depthWrite:!1,uniforms:{a:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn("varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(.005,.0035,.0023,a*pow(max(0.,1.-length(u)),1.5));}")}));return a.rotation.x=-Math.PI/2,a.position.set(n,r,s),a.renderOrder=1,a},Y_=(i,e,t,n,s,r=24)=>{let a=new Kt(1,1,r,r),o=a.attributes.position,l=new F(...i),c=new F(...e),h=new F(...t),d=new F(...n),u=new F,f=new F;for(let A=0;A<o.count;A++){let p=o.getX(A)+.5,m=o.getY(A)+.5;u.lerpVectors(l,c,p),f.lerpVectors(d,h,p),u.lerp(f,m),o.setXYZ(A,u.x,u.y,u.z)}a.setAttribute("along",new It(new Float32Array(o.count).fill(Math.abs(i[2]-t[2])>.1?1:0),1));let g=new zt(a,s);return g.frustumCulled=!1,g};function Z_(i){let{g:e,tick:t,hail:n,lite:s}=rm(us),r=.75,a=1.54,o=new zt(new gi(20,-Ps,6.2),new Tt({vertexShader:"varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Dn(`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float e=w.z+.85; vec3 c=mix(vec3(.055,.018,.07),vec3(.12,.042,.095),smoothstep(-2.5,3.,w.x)); c*=1.+(h(floor(w.xz*70.))-.5)*.20+(ns(w.xz*5.)-.5)*.16;
      c+=vec3(1.,.42,.20)*(.085*exp(-max(e,0.)*2.2)+.018)*(.75+.5*ns(vec2(w.x*2.,w.z*24.))); // the low sun runs over the moulded top
      vec2 q=w.xz*70.,i=floor(q); c+=vec3(1.,.70,.42)*step(.997,h(i))*(1.-smoothstep(.1,.45,length(fract(q)-.5)))*.5*h(i+4.);
      c=mix(c,vec3(1.,.60,.28),(1.-smoothstep(.0,.035,e))*.95); c=mix(c,vec3(.95,.84,.72),(1.-smoothstep(.012,.022,abs(e-.22)))*.70);
      float d=length(w.xz-vec2(-.42,-.10)); c*=1.-.45*(1.-smoothstep(.0,.13,d)); c=mix(c,vec3(1.,.86,.70),(1.-smoothstep(.010,.022,abs(d-.13)))*.85); if(n.y<.5) c*=.6; gl_FragColor=vec4(c,1.); }`)}));o.position.set(0,Ps/2,2.25),o.renderOrder=-1,o.frustumCulled=!1,e.add(o);let l=am(i["me-engineer"],i["me-engineer-z"],n);l.g.position.set(a,0,0),e.add(us(1.1,.34,.55,a,-.05),us(.4,.13,1.5,a-.13,-.07),us(.28,.12,1.5,a+.27,-.01),us(.26,.1,1.4,a-.38,-.08),l.g);let c=[[r,2.7,4.55],[r,1.72,0],42],h=[[r,2.7,4.5],[r,1.82,0],62];return{g:e,tick:(u,f,g)=>{let A=g===Yu&&f===9,p=Math.max(0,g)%Gn;t(g,A),l.tick(A?0:Math.max(0,g),p);let m=A?0:.11*Math.sin(2*Math.PI*p/Gn);for(let M of[c,h])M[0][0]=r+m,M[1][0]=r+m*.1},lite:s,smooth:!0,pose:Yu,fit:.75,bg:Yp,cam:c,phone:h,pre:[[r+.1,2.5,4.2],[r+.2,1.6,0],44]}}var Sn=19.6,hs=5.4,df=1.9,Ti=19.15,Ra=Sn+hs+df,Sm=.84,on=60,ff=9.8,cs=[16761370,2002918,9059824,16738835,1027735,13111342],bm=[{turn:7.4,wide:.95,low:.62,open:.15,hop:.4,look:{long:.82,belly:1.06,lens:3065318}},{turn:9.5,wide:1.05,low:.42,open:.55,hop:.62,spin:1,look:{left:!0,braid:!0}},{turn:10.5,wide:1.25,low:.5,open:.1,hop:0,drag:1,look:{long:1.32,belly:.9,beard:1.25,lens:15742335}},{turn:9,wide:1.15,low:.55,open:.75,hop:.56,look:{left:!0,belly:1.12,lens:9236680}},{turn:8,wide:.7,low:.2,open:1.05,hop:0,shy:1,look:{eyes:!0,mitt:1.32,long:.95,beard:.75}},{turn:12,wide:1.15,low:.28,open:-.25,hop:0,look:{left:!0,pack:!0,beard:1.7,long:1.1}}],pf=-2,J_=Lu(0,pf),ai=(i,e)=>{let t=e-pf,n=pf+.5*(t-Math.sqrt(t*t+1.2)),s=Bn.smoothstep(-e,100,122),r=Bn.smoothstep(Math.abs(i),18,60);return Lu(i,n)-J_+s*(4.4*Math.abs(Math.sin(i*.05+.9+e*.03))+2.2*Math.abs(Math.sin(i*.105+e*.17))+1*Math.abs(Math.sin(i*.27-e*.25))-3.2)+r*(1.8*Math.sin(i*.13+e*.09)+1.1*Math.sin(e*.21-i*.07))},Da=(i,e,t,n)=>n.set(ai(i-t,e)-ai(i+t,e),2*t,ai(i,e-t)-ai(i,e+t)).normalize();function $_(){let n=new Uint8Array(262144),s=c=>Float32Array.from({length:4096},(h,d)=>{let u=Math.sin(d*127.1+c*311.7+(d>>6)*74.7)*43758.5453;return u-Math.floor(u)}),r=s(1),a=s(2),o=(c,h,d)=>{let u=Math.floor(h),f=Math.floor(d),g=h-u,A=d-f,p=g*g*(3-2*g),m=A*A*(3-2*A),M=(N,P)=>c[(P&63)*64+(N&63)],E=M(u,f),_=M(u+1,f),R=M(u,f+1),b=M(u+1,f+1),v=E+(_-E)*p,x=R+(b-R)*p;return[v+(x-v)*m,((_-E)*(1-m)+(b-R)*m)*6*g*(1-g),(x-v)*6*A*(1-A)]};for(let c=0;c<256;c++)for(let h=0;h<256;h++){let[d,u,f]=o(r,(h+.5)/4,(c+.5)/4),g=(c*256+h)*4;n[g]=d*255,n[g+1]=(u/3+.5)*255,n[g+2]=(f/3+.5)*255,n[g+3]=o(a,(h+.5)/4,(c+.5)/4)[0]*255}let l=new es(n,256,256);return l.wrapS=l.wrapT=ks,l.magFilter=Cn,l.minFilter=ti,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var K_=i=>Math.min(1,Math.max(0,i)),ri=`const vec3 SUN=vec3(.8457,.4440,.2960);uniform sampler2D nz;uniform float T,eve;
  vec4 tn(vec2 p){return texture2D(nz,p/64.);}
  float dusk(vec2 q){float r=4.6*abs(sin(q.x*.13+1.1))+2.4*abs(sin(q.x*.31+.5))+.9*abs(sin(q.x*.83));return smoothstep(-2.2,2.2,q.y+9.+58.*eve+r);}
  float cloud(vec2 q){return smoothstep(.46,.76,tn(q*vec2(.045,.060)-vec2(T*.115,T*.012)).r*.72+tn(q*.13-vec2(T*.33,0.)).a*.28);}
  float sunlit(vec2 q){return (1.-.62*cloud(q))*(1.-.88*dusk(q));}
  vec3 haze(float a){return mix(vec3(.86,.36,.56),vec3(1.,.56,.32),smoothstep(-.45,.45,a));}
  vec3 far_(vec3 c,vec3 w){return mix(c,haze(w.x/max(12.,-w.z)),smoothstep(45.,190.,length(w-cameraPosition))*.62);}
  vec3 dark(vec3 w){return far_(mix(vec3(.60,.32,.58),vec3(.50,.29,.60),dusk(w.xz))*(.94+.12*tn(w.xz*2.1).r),w);}
`,Em=`uniform float gust,plain,few,rep[6],bri[6];uniform vec4 pt,seg[6];uniform vec3 col[6];
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float wisps(vec2 q){ float g=smoothstep(.40,.75,tn(q*vec2(.035,.05)-vec2(T*.21,0.)).a+.35*(gust-1.)); return smoothstep(.50,.92,tn(vec2(q.x*.42-T*2.9,q.y*1.9+sin(q.x*.5-T*1.3)*.35)).r*.62+tn(vec2(q.x*.95-T*7.,q.y*4.3)).a*.38)*g; }
  vec3 snow(vec3 w,vec3 n,float open,float lines){ vec2 q=w.xz; float d=length(w-cameraPosition);
    vec4 A=tn(q*vec2(.16,.10)), B=tn(q*vec2(.9,.6)+7.), C=tn(q*4.1+3.); vec2 s=(A.gb-.5)*vec2(.72,.45)+(B.gb-.5)*vec2(.54,.36)+(C.gb-.5)*.62; if(plain<.5) s+=(tn(q*13.).gb-.5)*.47;
    s+=(tn(vec2(q.x*.55+q.y*.2,q.y*2.6-q.x*.3)+B.a*1.3).gb-.5)*vec2(.22,.95)*smoothstep(.35,.7,A.a); // ridges left by the wind
    vec3 N=normalize(n-vec3(s.x,0.,s.y)*.40); float day=sunlit(q)*open, dk=dusk(q), sun=clamp(dot(N,SUN),0.,1.), lit=smoothstep(.16,.80,sun);
    vec3 c=mix(mix(vec3(.62,.33,.57),vec3(.52,.31,.63),dk)*(.90+.20*lit),mix(vec3(.66,.36,.57),${Yc},lit),day); c+=vec3(.17,.12,.07)*smoothstep(.72,.98,sun)*day;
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
`;function j_(i){let e=new In,t=new F,n=new Et(Br.pink),s=k=>{let de=new Et(k);return new F(de.r,de.g,de.b)},r=(()=>{let k=7;return(de=0,Ae=1)=>(k=k*16807%2147483647,de+(Ae-de)*(k/2147483647))})();for(let k=0;k<288;k++)Tm();let a=(...k)=>({value:k.length?k[0]:0}),o=a(),l=a(-99),c={plain:a(0),nz:a($_()),T:a(),eve:a(),gust:a(1),pt:a(new Rt),seg:a(cs.map(()=>new Rt)),col:a(cs.map(s)),rep:a(cs.map(()=>9)),bri:a(cs.map(()=>0)),few:a(0),met:a(-1),now:o,wipe:l},h="uniform float wipe;float kept(vec2 q){return smoothstep(-1.6,1.6,q.x-wipe+(tn(q*.5).r-.5)*7.);}",d=new Kt(1,1,170,230),u=d.attributes.position,f=[];for(let k=0;k<u.count;k++){let de=u.getX(k)*2,Ae=u.getY(k)+.5,$=Math.sign(de)*Math.pow(Math.abs(de),1.5)*95-2,be=7-Math.pow(Ae,1.35)*133;u.setXYZ(k,$,ai($,be),be),Da($,be,.15,t),f.push(t.x,t.y,t.z)}d.setAttribute("normal",new It(f,3));let g=new zt(d,new Tt({side:fn,uniforms:c,vertexShader:"varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`${ri}${Em}varying vec3 w,n;void main(){gl_FragColor=vec4(snow(w,normalize(n),1.,1.),1.);}`)}));g.frustumCulled=!1,e.add(g),i.peaks.wrapS=i.peaks.wrapT=cr;let A=new zt(new Kt(1200,420),new Tt({depthWrite:!1,uniforms:{...c,map:{value:i.peaks}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x/204.+.42,position.y/115.+.16);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`${ri}varying vec2 u;uniform sampler2D map;uniform float gust;
    float plume(vec2 p,vec2 o,float s){ vec2 d=(p-o)/s; if(d.x<0.||d.x>1.) return 0.; float y=d.y-.10*sqrt(d.x)-.05*(tn(vec2(d.x*4.-T*.7,o.x*50.)).r-.5), h=.02+.20*d.x; return exp(-y*y/(h*h))*(1.-d.x)*smoothstep(0.,.05,d.x)*smoothstep(.25,.75,tn(vec2(d.x*7.-T*1.1,d.y*16.+o.x*90.)).r*.7+tn(vec2(d.x*19.-T*2.3,d.y*30.)).a*.4); }
    void main(){ vec3 c=texture2D(map,vec2(u.x,min(u.y,.97))).rgb*1.12; float rock=1.-smoothstep(.50,.575,u.y), low=smoothstep(.06,-.06,u.y-.34-.16*eve-.03*sin(u.x*23.)-.02*sin(u.x*61.)); c=mix(c,c*vec3(.72,.62,.92)+vec3(.02,.0,.05),rock*low*.8);
      c+=vec3(1.,.72,.60)*.42*min(1.,plume(u,vec2(.237,.574),.13)+plume(u,vec2(.655,.545),.12)+plume(u,vec2(.832,.578),.14)+plume(u,vec2(.555,.562),.09))*(.6+.4*gust);
      float ci=smoothstep(.45,.85,tn(vec2(u.x*7.-T*.020,u.y*26.+u.x*5.)).r*.6+tn(vec2(u.x*19.-T*.05,u.y*60.+u.x*16.)).a*.4)*smoothstep(.56,.72,u.y); c=mix(c,vec3(1.,.70,.62),ci*.30); gl_FragColor=vec4(c,1.); }`)}));A.position.set(0,42,-300),A.renderOrder=-1,e.add(A);let{rides:p,shared:m,link:M}=Dp(Sn),E=Sn*on+1,_=(k,de)=>{let Ae=Math.ceil(de*on*3),$=Array.from({length:2*Ae+1},(Oe,lt)=>Math.exp(-.5*((lt-Ae)/(de*on))**2)),be=$.reduce((Oe,lt)=>Oe+lt),We=Array.from({length:E},(Oe,lt)=>k(lt/on));return We.map((Oe,lt)=>[0,1].map(wt=>$.reduce((St,S,B)=>St+S*We[Math.min(E-1,Math.max(0,lt+B-Ae))][wt],0)/be))},R=new F(0,2.35,4.4),b=k=>Math.max(1,Math.hypot(k.x-R.x,k.z-R.z)/42),v=k=>2.35*Math.pow(b(k),.75),x=Bn.smoothstep,N=[15.1,17.15,3],P=p.map((k,de)=>{let Ae=bm[de],$=_(oe=>{let pe=k.findLast(Se=>Se.t0<=oe)||k[0],ce=Bn.clamp((oe-pe.t0)/(pe.t1-pe.t0),0,1);return[pe.a[0]+(pe.b[0]-pe.a[0])*ce,pe.a[1]+(pe.b[1]-pe.a[1])*ce]},.5),be=[],We=de*.37,Oe=0,lt=1,[wt,St,S]=N,B=oe=>de===1&&oe>wt*on&&oe<St*on?(oe/on-wt)/(St-wt)*S:-1;if(de===1){let oe=$.slice();for(let pe=Math.ceil(wt*on);pe<St*on;pe++){let ce=B(pe),Se=Math.floor(ce),Ye=x(ce-Se,.34,.86),I=(Se+Ye)/S*(St-wt)*on+wt*on,j=Math.min(E-2,Math.floor(I)),V=I-j;$[pe]=[0,1].map(re=>oe[j][re]+(oe[j+1][re]-oe[j][re])*V)}}$.forEach((oe,pe)=>{let ce=$[Math.max(0,pe-1)],Se=$[Math.min(E-1,pe+1)],Ye=(Se[0]-ce[0])*on/2,I=(Se[1]-ce[1])*on/2,j=Math.hypot(Ye,I);We+=j/on/Ae.turn;let V=B(pe)>=0?0:Math.min(1.35,j*.26)*Ae.wide*(de===1?1-x(pe/on,wt-.5,wt)+x(pe/on,St,St+.5):1)*Math.sin(2*Math.PI*We),re=j>.05?1/j:0;be.push({x:oe[0]-I*re*V,z:oe[1]+Ye*re*V,t:pe/on})});let Z=oe=>be[Math.min(E-1,Math.max(0,oe))],J=6,Y=be.map((oe,pe)=>[0,1].map(ce=>{let Se=ce?"z":"x";return(Z(pe+J)[Se]-2*oe[Se]+Z(pe-J)[Se])*(on/J)**2}));if(be.forEach((oe,pe)=>{let ce=Z(pe-1),Se=Z(pe+1),Ye=Se.x-ce.x,I=Se.z-ce.z,j=Math.hypot(Ye,I)*on/2,V=Math.min(1,j/1.2)*.2;if(j>.05){Oe+=(Ye/(j/on*2)-Oe)*V,lt+=(I/(j/on*2)-lt)*V;let D=Math.hypot(Oe,lt)||1;Oe/=D,lt/=D}let re=0,we=0;for(let D=-4;D<=4;D++){let te=Y[Math.min(E-1,Math.max(0,pe+D))];re+=te[0]/9,we+=te[1]/9}let ze=Math.min(1,(Ae.shy?6:4+5.2*x(pe/on,.3,2.4))/(Math.hypot(re,we)||1));Object.assign(oe,{v:j,hx:Oe,hz:lt,ax:re*ze,az:we*ze,y:ai(oe.x,oe.z),air:0,low:0,spin:0}),oe.lean=Math.atan2(oe.az*oe.hx-oe.ax*oe.hz,ff)}),Ae.hop)for(let oe=Math.round((2.2+de*.6)*on),pe=Ae.spin?1:3;oe<E-3*on&&pe;oe++){let ce=be[oe],Se=Math.round(Ae.hop*on);if(Math.abs(ce.lean)>.12||ce.v<2.6||be[oe+Se].v<2)continue;let Ye=(Ae.spin?1.15:.95)*ff*Ae.hop**2/8*1.6;for(let I=-22;I<Se+34;I++){let j=Z(oe+I),V=I/Se;if(I>=0&&I<=Se)j.air=4*Ye*V*(1-V),j.low=Math.max(j.low,.85*Math.sin(Math.PI*V)),Ae.spin&&(j.spin=2*Math.PI*V*V*(3-2*V));else if(I<0)j.low=Math.max(j.low,1.05*x(I,-22,-7)*(1-x(I,-6,1)));else{let re=(I-Se)/34;j.low=Math.max(j.low,1.25*Math.min(1,re*9)*(1-x(re,.12,1)))}}be[oe+Se].land=1,pe--,oe+=Math.round(on*(3.4+de*.5))}if(de===1)for(let oe=Math.ceil(wt*on);oe<St*on;oe++){let pe=B(oe),ce=Math.floor(pe),Se=pe-ce,Ye=be[oe],I=K_((Se-.34)/.5);Ye.air=Se>.34&&Se<.84?4*.62*I*(1-I):0,Ye.low=Math.max(Ye.low,Se<.34?1.15*x(Se,0,.26)*(1-x(Se,.27,.36)):Se<.84?.35:1.1*(1-x(Se,.86,1))),Ye.lean*=.3,ce>0&&Se<.34&&(Ye.low=Math.max(Ye.low,1.1*(1-x(Se,0,.1)))),Math.floor(B(oe+1))===ce&&Se<.84&&B(oe+1)-ce>=.84&&(Ye.land=1)}return be}),L=["x","z","t","v","hx","hz","ax","az","y","air","low","spin","lean"],z=(k,de,Ae,$=L)=>{let be=Bn.clamp(de*on,0,E-1),We=Math.min(E-2,Math.floor(be)),Oe=be-We,lt=k[We],wt=k[We+1];for(let St of $)Ae[St]=lt[St]+(wt[St]-lt[St])*Oe;return Ae},W=(k,de,Ae)=>{let $=new zt(k,de);return $.frustumCulled=!1,$.renderOrder=Ae,e.add($),$};function y(k,de,Ae,$,be){let We=[],Oe=[],lt=[],wt=[],St=[],S=k.filter((pe,ce,Se)=>ce%2===0),B=null,Z=0,J=S.filter(pe=>B&&Math.hypot(pe.x-B.x,pe.z-B.z)<.1?!1:(B=pe,!0));J.forEach((pe,ce)=>{let Se=J[Math.max(0,ce-1)],Ye=J[Math.min(J.length-1,ce+1)],I=Ye.x-Se.x,j=Ye.z-Se.z,V=Math.hypot(I,j)||1,re=de*(be?b(pe):v(pe));Z+=Math.hypot(pe.x-Se.x,pe.z-Se.z),Da(pe.x,pe.z,.2,t);for(let we of[-1,1]){let ze=pe.x-j/V*we*re,D=pe.z+I/V*we*re;We.push(ze,ai(ze,D)+.1,D),Oe.push(pe.t,we,pe.lean||0,Math.min(1,(pe.air||0)*7)),lt.push(-j/V,I/V,Z),wt.push(t.x,t.y,t.z)}ce&&St.push(2*ce-2,2*ce-1,2*ce,2*ce,2*ce-1,2*ce+1)});let Y=(pe,ce)=>new It(pe,ce),oe=new nn().setAttribute("position",Y(We,3)).setAttribute("normal",Y(wt,3)).setAttribute("a",Y(Oe,4)).setAttribute("b",Y(lt,3));oe.setIndex(St),W(oe,new Tt({transparent:!0,depthWrite:!1,side:fn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{...c,c:{value:new Et(Ae)},len:{value:Z}},vertexShader:"attribute vec4 a;attribute vec3 b;varying vec4 u;varying vec3 w,n,r;void main(){u=a;r=b;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`${ri}${Em}${h}varying vec4 u;varying vec3 w,n,r;uniform float now,met,len;uniform vec3 c;
      const float GW=${be?".46":".36"};
      float cut(float s,float l,float k){ float x=abs(s-l*.10), g=GW*(1.-.22*abs(l)), side=s>l*.10?1.:-1., e=(x-g*1.62)/.17; return ${be?"-pow(max(0.,1.-x*x/(g*g*1.5)),.8)":"-(1.-smoothstep(g*.62,g*1.18,x))"}+exp(-e*e)*(.10+.80*max(0.,-side*l))*k; }
      void main(){ float age=now-u.x; if(age<0.) discard; float s=u.y, l=clamp(u.z*1.4,-1.,1.), fine=1.-smoothstep(.16,.62,fwidth(s)), x=abs(s-l*.10), g=GW*(1.-.22*abs(l));
        float k=.25+1.5*tn(vec2(r.z*3.4,s*5.+9.)).r, dh=(cut(s+.07,l,k)-cut(s-.07,l,k))/.14, fl=1.-smoothstep(g*.70,g*1.20,x), e=(x-g*1.62)/.26, body=max(fl,exp(-e*e)*(.10+.85*max(0.,-sign(s-l*.10)*l))*k*(1.-smoothstep(.78,1.,abs(s))));
        vec3 N=normalize(n-vec3(r.x,0.,r.y)*dh*.62*fine), S=snow(w,N,1.-.35*fl*fine,0.); float day=sunlit(w.xz), old=smoothstep(0.,9.,age);
        float side=dot(vec2(r.x,r.y),SUN.xz)>0.?1.:-1., wall=smoothstep(.02,.22,side*(s-l*.10)/g), lee=smoothstep(.45,.95,-side*(s-l*.10)/g); // the wall next to the sun throws its shadow on the floor
        vec3 T_=c*mix(vec3(.50,.36,.66),vec3(1.16,1.05,.96),day*(1.-wall*fine))*(.80+.42*tn(vec2(r.z*7.,s*9.)).r); T_=mix(T_,vec3(1.,.86,.76),lee*fine*(.20+.45*day)); S=mix(S,far_(T_,w),mix(1.-smoothstep(.40,.95,abs(s)),fl,fine)*mix(${$[0].toFixed(2)},${$[1].toFixed(2)},old));
        ${be?"S+=vec3(1.,.20,.42)*fl*(.10+.6*exp(-age*1.6)*pt.w);":""}
        if(met>0.){ float z=(1.-r.z/len)-met, up=exp(-pow(z/.036,2.)), tail=step(z,0.)*exp(z*7.); S+=(mix(c,vec3(1.,.90,.74),up*.8)*1.5*up+(c*.9+vec3(.12,.06,.05))*.55*tail*(1.-met*.5))*(fl*.85+.15)*(1.-smoothstep(1.,1.25,met)); } // the ring of light on its way up
        gl_FragColor=vec4(S,body*(1.-smoothstep(.02,.6,u.w))*kept(w.xz)*(1.-.25*old)); }`)}),1)}P.forEach((k,de)=>y(k,.31,cs[de],[.95,.8]));let G=_(k=>(m.findLast(de=>de.t<=k)||m[0]).p,.28).map((k,de)=>({x:k[0],z:k[1],t:de/on,y:ai(...k)}));y(G.filter((k,de,Ae)=>!de||Math.hypot(k.x-Ae[de-1].x,k.z-Ae[de-1].z)>.004),.86,Br.pink,[.95,.88],!0);let q=[new yn];for(let k=1;k<E;k++){let de=G[k-1],Ae=G[k],$=Ae.x-de.x,be=Ae.z-de.z,We=Math.hypot($,be);q.push(We<1e-6?q[k-1]:new yn().setFromAxisAngle(t.set(be/We,0,-$/We),We/(.7*b(Ae))).multiply(q[k-1]))}let K=k=>Math.min(1.25,m.reduce((de,Ae)=>{let $=k-Ae.t;return Ae.i>=0&&$>0&&$<2.5?de+Math.min(1,$/.07)*Math.exp(-$*5.2):de},0)),fe={...c,show:a(1),power:a(0)},ee=W(new ts(1,40,28),new Tt({transparent:!0,uniforms:fe,vertexShader:"varying vec3 o,w,n;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Dn(`${ri}varying vec3 o,w,n;uniform vec3 col[6];uniform float show,power,rep[6];void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w); float f=max(0.,dot(N,V)), day=sunlit(w.xz);
      float a=(atan(o.z,o.x)/6.2832+.5)*6.+o.y*1.7+(tn(o.xy*3.+o.z*2.).r-.5)*1.3, id=mod(floor(a),6.), e=abs(fract(a)-.5), band=(1.-smoothstep(.07,.17,e))*(1.-smoothstep(.80,.98,abs(o.y))); vec3 q=vec3(0.); float hot=0.; for(int i=0;i<6;i++) if(abs(float(i)-id)<.5){ q=col[i]; hot=rep[i]<.2?0.:exp(-(rep[i]-.2)*2.6); }
      vec3 c=mix(vec3(.93,.05,.30),q*1.05+.03,band*(.55+.45*hot)); c*=.62+.55*(dot(N,SUN)*.5+.5)*(.5+.5*day); c+=q*hot*band*.7;
      c=mix(c,vec3(1.,.93,.84),min(1.,smoothstep(.80,1.,f)*(.34+.42*power)+.10*power*f)); c+=vec3(1.,.62,.70)*pow(1.-f,2.6)*.85; c+=vec3(1.)*pow(max(0.,dot(reflect(-SUN,N),V)),60.)*(.4+.6*day); float sheen=smoothstep(.90,.99,dot(N,normalize(V+vec3(-.75,.95,.1)))); c=mix(min(c,vec3(1.)),vec3(1.,.97,.95),sheen*.32); gl_FragColor=vec4(c,show); }`)}),2),he=new Kt(1,1,1,1);he.translate(0,.5,0);let ge=W(he,new Tt({transparent:!0,depthWrite:!1,uniforms:{...c,c:{value:n},a:{value:1},ph:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`${ri}varying vec2 u;uniform vec3 c;uniform float a,ph;void main(){float x=abs(u.x*2.-1.),e=(u.y-ph)/.16;gl_FragColor=vec4(mix(c,vec3(1.,.75,.78),.55*exp(-x*x*30.)),a*pow(1.-u.y,1.5)*(exp(-x*x*5.)*(1.-x))*(.62+.5*tn(vec2(u.x*3.,u.y*7.-T*.9)).r+.8*exp(-e*e)));}`)}),2),Be=cs.map((k,de)=>{let Ae=bm[de],$=!!Ae.look.left,be=Up(Ae.look),We=zp(k,$,c,ri,Dn),Oe=W(be,We.skin,3),lt=W(be,We.shade,1.5);return lt.matrixAutoUpdate=!1,lt.matrix=Oe.matrix,lt.matrixWorldAutoUpdate=!1,lt.matrixWorld=Oe.matrixWorld,{m:Oe,sh:lt,u:We.uniforms,who:Ae,side:$?-1:1,X:new F(1,0,0),Y:new F(0,1,0),Z:new F,up:new F,neck:new F,tip:new F,tv:new F,q:{},L:[]}}),nt=10,H=new Float32Array(6*nt*2*3),Ie=new Float32Array(6*nt*2*3),Ge=[],st=[];cs.forEach((k,de)=>{let Ae=new Et(k),$=new Et(16774114);for(let be=0;be<nt;be++){let We=be%4<2?Ae:$;if(Ge.push(We.r,We.g,We.b,We.r,We.g,We.b),be){let Oe=(de*nt+be)*2;st.push(Oe-2,Oe-1,Oe,Oe,Oe-1,Oe+1)}}});let Re=new nn().setAttribute("position",new ln(H,3)).setAttribute("normal",new ln(Ie,3)).setAttribute("color",new It(Ge,3));Re.setIndex(st);let $e=W(Re,kp(c,ri,Dn),3),it=new F(0,1,0),Qe=new F,Ct=new Wt,xe=new F,X=new F,se=()=>(3.6+1.3*Math.sin(c.T.value*.9)*Math.sin(c.T.value*.37+1))*c.gust.value;function ae(k,de,Ae){let $=z(de,Ae,k.q),be=k.H=v($);Da($.x,$.z,.3*be/2.35,k.Y);let We=$.air>.01?Math.min(1,$.air*2):0;k.Y.lerp(it,We*.55).normalize(),k.X.set($.hx,0,$.hz),$.spin&&k.X.applyAxisAngle(it,-$.spin*k.side),k.X.addScaledVector(k.Y,-k.X.dot(k.Y)).normalize(),k.Z.crossVectors(k.X,k.Y),Qe.set($.ax*(1-We),ff,$.az*(1-We)).normalize(),k.up.set(Qe.dot(k.X),Qe.dot(k.Y),Qe.dot(k.Z)),k.edge=Math.atan2(k.up.z,k.up.y)*1.12*(1-We);let Oe=Math.min(1,Math.abs($.lean)/.8),lt=1-x($.v,.3,1.6);k.low=Bn.clamp((k.who.low*(1-lt)+.12*lt)*(.55+.75*Oe)+$.low,0,1.25),k.pos=k.m.position.set($.x,$.y+.04+$.air,$.z);let wt=.115*Bn.clamp(k.edge*8,-1,1),St=.545+.07-.15*k.low,S=k.low*.4;return Qe.set(Math.sin(.5)*S*.28,St-.02,Math.cos(.5)*k.side*(S*.28-k.low*.07)-wt),xe.set(k.up.z,0,-k.up.x),X.crossVectors(xe,Qe),Qe.addScaledVector(X,1),X.cross(xe).multiplyScalar(-1/(1+k.up.y)),Qe.add(X),Qe.z+=wt,k.neck.copy(k.pos).addScaledVector(k.X,Qe.x*be).addScaledVector(k.Y,Qe.y*be).addScaledVector(k.Z,Qe.z*be),k}let Ce=-99,Te=new F;function dt(k){let de=k-Ce;(de<0||de>.35)&&(Ce=k-1.1,de=1.1,Be.forEach((We,Oe)=>{ae(We,P[Oe],Ce),We.L=Array.from({length:nt},(lt,wt)=>({p:We.neck.clone().add(t.set(.03*wt,-.05*wt,0)),v:new F})),We.was=We.neck.clone(),We.tip.set(0,0,0),We.tv.set(0,0,0),We.vel=new F}));let Ae=Math.max(1,Math.ceil(de*60-.2)),$=de/Ae;if(de<=0)return;let be=se();for(let We=1;We<=Ae;We++)Be.forEach((Oe,lt)=>{let wt=Ce+$*We;ae(Oe,P[lt],wt);let St=Oe.H,S=.098*St;Te.subVectors(Oe.neck,Oe.was).divideScalar($),Te.length()>25&&Te.set(0,0,0),Oe.was.copy(Oe.neck),Qe.set(be,0,0).sub(Te).multiplyScalar(.17),Qe.addScaledVector(t.subVectors(Te,Oe.vel),-.35/Math.max($*60,.5)),Oe.vel.copy(Te),Qe.y=Qe.y*.6,Qe.clampLength(0,1.7),Oe.tv.addScaledVector(t.subVectors(Qe,Oe.tip),110*$).multiplyScalar(Math.exp(-7.5*$)),Oe.tip.addScaledVector(Oe.tv,$),Oe.L.forEach((B,Z)=>{if(!Z){B.p.copy(Oe.neck);return}let J=Math.sin(wt*13+Z*1.15+lt*2)*(.8+.25*be);B.o??=new F,B.o.copy(B.p),B.v.y-=7.5*$,t.set(be,0,0).sub(B.v),B.v.addScaledVector(t,Math.min(1,5.5*$)),B.v.y+=J*$*9,B.v.z+=Math.cos(wt*10.4+Z*.9+lt)*$*7*(.6+.1*be),B.p.addScaledVector(B.v,$)});for(let B=0;B<4;B++)for(let Z=1;Z<nt;Z++){let J=Oe.L[Z-1].p,Y=Oe.L[Z].p;t.subVectors(Y,J);let oe=t.length()||1;if(Z===1)Y.copy(J).addScaledVector(t,S/oe);else{let pe=(oe-S)/oe*.5;Z>1&&J.addScaledVector(t,Z===1?0:pe),Y.addScaledVector(t,-pe)}Oe.L[0].p.copy(Oe.neck)}for(let B=1;B<nt;B++){let Z=Oe.L[B];Z.p.y=Math.max(Z.p.y,Oe.q.y-.5),Z.v.subVectors(Z.p,Z.o).divideScalar($).clampLength(0,18)}});Ce=k}let je={o:[],v:[],b:[]},at=(k,de,Ae,$,be,We)=>{je.o.push(...k),je.v.push(...de),je.b.push(Ae,$,be,We)},Le=(k,de,Ae,$,be,We,Oe,lt)=>{let wt=.06;for(;wt<1.6&&!(de+be*wt-3.5*wt*wt<ai(k+$*wt,Ae+We*wt)+.02);wt+=.05);at([k,de,Ae],[$,be,We],Oe,wt,lt,r(0,.45))};P.forEach((k,de)=>{let Ae=0,$=0;k.forEach((be,We)=>{let Oe=v(be)/2.35,lt=Math.abs(be.lean),wt=Math.max(0,-(be.ax*be.hx+be.az*be.hz))*.05,St=be.air>.02?0:(Math.min(1,lt*1.5)**1.4+wt)*Math.min(1,be.v/3.2),S=Math.sign(be.lean)||1,B=-be.hz,Z=be.hx,J=(Y,oe)=>{let pe=r(),ce=r(-.5,.5),Se=be.x+B*S*.2*Oe+be.hx*ce*Oe,Ye=be.z+Z*S*.2*Oe+be.hz*ce*Oe,I=oe?r(-2.2,2.2):-S*(.7+2.6*pe)*(.5+lt),j=be.v*(oe?.7:r(.25,.75)),V=B*I+be.hx*j+r(-.4,.4),re=Z*I+be.hz*j+r(-.4,.4),we=(oe?r(1,2.6):r(.9,1.2+2.6*lt))*Math.sqrt(Oe),ze=ai(Se,Ye)+.06;Y?at([Se,ze+.1,Ye],[V*.9,we*.62,re*.9],be.t+r(0,.016),r(.7,1.5),r(.7,1.5)*Oe,1+r(0,.9)):Le(Se,ze,Ye,V,we,re,be.t+r(0,.016),r(.05,.16)*Oe)};for(Ae+=St*2.6;Ae>1;Ae--)J(!1);for($+=St*.95;$>1;$--)J(!0);if(be.land)for(let Y=0;Y<34;Y++)J(Y%3===0,!0)})});let mt=k=>-46+92*Bn.clamp((k-Sn-hs)/(df-.5),0,1.2),O=k=>Sn+hs+(k+46)/92*(df-.5);for(let k=0;k<430;k++){let de=-5-92*Math.pow(r(),1.25),Ae=r(-1,1)*(4.5+.42*-de)-1,$=(1.3+.05*-de)*r(.7,1.5);at([Ae-5,ai(Ae,de)+r(.1,.9)*$,de],[r(9,17),r(.2,1.4),r(-.5,1.4)],O(Ae)-r(.25,.6),r(1,1.7),$,2+r(0,.9))}P.forEach((k,de)=>{let Ae=k[E-1];for(let $=0;$<16;$++)at([Ae.x-4.5+r(-1,1),Ae.y+r(.1,1.9),Ae.z+r(.2,1.6)],[r(9,14),r(0,1),r(-.4,.4)],O(Ae.x)-r(.3,.55),r(.9,1.4),r(2.2,3.6),2+r(0,.9));for(let $=0;$<22;$++)at([Ae.x-3.4+r(-.7,.7),Ae.y+r(.2,2.2),Ae.z+r(.5,1.8)],[r(6,9),r(0,.7),r(-.3,.3)],O(Ae.x)-r(.34,.44),r(.75,1),r(3.2,4.4),2+r(.4,.9))});for(let k=0;k<70;k++){let de=[3+r(-4.2,4.2),ai(3,-100)+r(.2,4.2),-100+r(-1,3.5)],Ae=[r(-2,4.5),r(.2,1.6),r(0,5)],$=-r(.35,.85),be=r(1.5,2.3),We=r(4,7.5),Oe=2+r(.3,.9);at(de,Ae,$,be,We,Oe),at(de,Ae,$+Ra,be,We,Oe)}for(let k=0;k<60;k++){let de=3+r(-1,1)*26,Ae=-100+r(-4,3),$=[de,ai(de,Ae)+r(.1,1.6),Ae],be=[r(1,8),r(.1,.9),r(0,3)],We=-r(.1,1.1),Oe=r(1.2,2.4),lt=r(2.2,5.5),wt=2+r(.2,.9);at($,be,We,Oe,lt,wt),at($,be,We+Ra,Oe,lt,wt)}{let k=G[Math.round(Ti*on)];for(let de=0;de<46;de++){let Ae=r(0,6.283),$=Math.cos(Ae),be=Math.sin(Ae),We=b(k);de%2?at([k.x+$*.5*We,k.y+.1,k.z+be*.5*We],[$*r(1.2,3.4)*We,r(.5,1.6)*We,be*r(1.2,3.4)*We],Ti+r(0,.05),r(.5,1),r(.5,1.1)*We,1+r(0,.9)):Le(k.x+$*.5*We,k.y+.1,k.z+be*.5*We,$*r(1,3)*We,r(1.2,2.8)*We,be*r(1,3)*We,Ti+r(0,.04),r(.06,.15)*We)}}let bt=(k,de)=>new It(k,de),gt=new nn().setAttribute("position",bt(je.o,3)).setAttribute("v",bt(je.v,3)).setAttribute("b",bt(je.b,4)),At=a(900),Ve={transparent:!0,depthWrite:!1},Pt=k=>(k.onBeforeRender=de=>{let Ae=de.getRenderTarget();At.value=Ae?Ae.height:de.domElement.height,k.material.uniformsNeedUpdate=!0},k),ot=(k,de,Ae)=>{let $=Pt(new pi(k,de));return $.frustumCulled=!1,$.renderOrder=Ae,e.add($),$};ot(gt,new Tt({...Ve,uniforms:{...c,high:At},vertexShader:`${ri}attribute vec3 v;attribute vec4 b;uniform float now,high,gust;varying vec4 o;varying float day;
    void main(){ float age=now-b.x, f=0.; vec3 p=position; gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); o=vec4(0.); day=0.; float end=b.w<1.?b.y+1.5:b.y; if(age<0.||age>end) return; float sz=b.z;
      if(b.w<1.){ float t=min(age,b.y); p+=v*t; p.y-=3.5*t*t; f=smoothstep(0.,.03,age)*(1.-smoothstep(b.y+.2,end,age)); if(age>b.y) sz*=1.-.3*smoothstep(b.y,end,age); }
      else { float u=age/b.y; p+=v*(1.-exp(-2.6*age))/2.6; p.x+=1.6*gust*age*age*.5; p.y+=.18*age; sz*=.45+1.1*sqrt(u); f=smoothstep(0.,b.w<2.?.10:.30,u)*pow(1.-u,1.4)*(b.w<2.?.62:.80); }
      day=sunlit(p.xz); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float s=projectionMatrix[1][1]*sz*high*.5/-q.z; o=vec4(f*min(1.,s/1.6),b.w,clamp((p.y-position.y)*.4+.55,0.,1.),1.); gl_PointSize=clamp(s,1.6,420.); }`,fragmentShader:Dn(`${ri}varying vec4 o;varying float day;void main(){ vec2 c=gl_PointCoord-.5; float d=length(c)*2.; if(d>1.) discard; vec3 lit=mix(vec3(.74,.52,.78),vec3(1.,.93,.85),clamp(day*(.55+.6*(c.x-c.y))+.12,0.,1.)); float a=o.x;
      if(o.y<1.) a*=smoothstep(1.,.55,d)*.95; else a*=(1.-d*d)*(1.-d*d)*smoothstep(.18,.72,tn(c*2.6+o.y*41.).r*.65+tn(c*6.+o.y*17.).a*.35+.18*(1.-d)); gl_FragColor=vec4(lit,a); }`)}),4);let vt=[],C=[];for(let k=0;k<230;k++)vt.push(r(-7,7),r(-.8,6.5),1.2-26*r()**1.4),C.push(r(),r(.5,1.4),r(.01,.022));ot(new nn().setAttribute("position",bt(vt,3)).setAttribute("b",bt(C,3)),new Tt({...Ve,uniforms:{...c,high:At},vertexShader:"attribute vec3 b;uniform float T,high,gust;varying float a;void main(){ vec3 p=position; float w=7.+.35*max(0.,-p.z); p.x=mod(p.x+T*b.y*.55+w,2.*w)-w; p.y=mod(p.y-T*.13*b.y+.3*sin(T*.5*b.y+b.x*40.)+1.,7.5)-1.; p.z+=.4*sin(T*.3+b.x*20.); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.4,projectionMatrix[1][1]*b.z*high*.5/-q.z); a=(.16+.84*pow(max(0.,sin(T*(.8+1.6*b.y)+b.x*50.)),10.))*smoothstep(.6,2.,-q.z); }",fragmentShader:Dn("varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.88,a*(1.-d*d)*.9);}")}),4);let w=[],ie=[],Pe=[],_e=[],Xe=[],Ze=a(cs.map(()=>0));p.forEach((k,de)=>{let Ae=k[k.length-1].b,$=Ae[0]+1.1,be=Ae[1]-.8,We=ai($,be)-.05,Oe=2.05,lt=new Et(cs[de]),wt=new Et(Br.ink),St=Da($,be,.3,new F),S=(Y,oe,pe,ce,Se)=>(w.push(Y,oe,pe),ie.push(ce.r,ce.g,ce.b),Pe.push($,We,be,de),_e.push(Se,St.x,St.y,St.z),w.length/3-1);for(let Y=0;Y<6;Y++){let[oe,pe]=[Y,Y+1].map(Se=>Se/6*Math.PI*2),ce=[[oe,0],[pe,0],[oe,Oe],[pe,Oe]].map(([Se,Ye])=>S(Math.cos(Se)*.045,Ye,Math.sin(Se)*.045,wt,0));Xe.push(ce[0],ce[2],ce[1],ce[1],ce[2],ce[3])}let B=12,Z=3,J=w.length/3;for(let Y=0;Y<=B;Y++)for(let oe=0;oe<=Z;oe++){let pe=Y/B;if(S(pe*1.08,Oe-.02-.7*(oe/Z*(1-pe)+pe*.5),0,lt,pe+.001),Y&&oe){let ce=J+Y*(Z+1)+oe;Xe.push(ce,ce-1,ce-Z-1,ce-1,ce-Z-2,ce-Z-1)}}});let ve=new nn().setAttribute("position",bt(w,3)).setAttribute("color",bt(ie,3)).setAttribute("o",bt(Pe,4)).setAttribute("e",bt(_e,4));ve.setIndex(Xe);let ue=`${ri}attribute vec3 color;attribute vec4 o,e;uniform float gust,kick[6];vec3 fly(out float f){ vec3 p=position; float k=0.; for(int i=0;i<6;i++) if(abs(float(i)-o.w)<.5) k=kick[i]; float g=gust*(.82+.18*sin(T*.9+o.w))+k*.7, a=e.x, t=T*(5.+3.*g)+o.w*1.7; f=cos(a*7.-t); p.z+=a*(.10+.13*g)*sin(a*7.-t); p.y-=a*a*.34*max(0.,1.25-g)-a*.05*sin(a*5.-t*1.1); p.x*=1.-.10*a*abs(f); float b=.012*p.y*p.y*(g+1.6*k*sin(T*19.)); p.x+=b; return p+o.xyz; }`;W(ve,new Tt({side:fn,uniforms:{...c,kick:Ze},vertexShader:`${ue}varying vec3 k;varying float s;void main(){ float f; vec3 p=fly(f); float day=sunlit(p.xz); k=color*mix(vec3(.66,.52,.80),vec3(1.12,1.04,.98),day); s=e.x*f; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:Dn("varying vec3 k;varying float s;void main(){gl_FragColor=vec4(k*(1.+.30*s)+.05*max(0.,s),1.);}")}),0),W(ve,new Tt({...Gc,uniforms:{...c,kick:Ze},vertexShader:`${ue}varying vec3 w;void main(){ float f; vec3 p=fly(f), n=e.yzw; w=p-SUN*(dot(p-o.xyz,n)/dot(SUN,n)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:Dn(`${ri}varying vec3 w;void main(){gl_FragColor=vec4(dark(w),1.);}`)}),1.5);let Fe=q_(i["me-researcher"],i["me-researcher-z"],{height:1.5,neck:-.05}),U=ai(.5,0);Fe.position.set(.86,U-.02,0),e.add(us(1.05,.49,.38,.93,-.1,U+.02),us(.33,.2,.4,.67,-.05,U+.03),us(.33,.2,.4,.96,-.05,U+.03),us(.24,.16,.5,1.19,-.02,U+.03),Fe);let ye=Fe.material.uniforms={...Fe.material.uniforms,...c,see:a(new Rt)};Fe.renderOrder=5;let le=`uniform float gust;vec2 blown(vec2 u){ float a=sin(T*2.1+u.y*30.)*.5+sin(T*5.3+u.x*24.+u.y*17.)*.32+sin(T*8.7-u.x*41.)*.18, g=min(gust,1.75), hair=smoothstep(.948,.992,u.y)*smoothstep(.26,.36,u.x);
    float L=smoothstep(.565,.485,u.y)*smoothstep(.462,.474,u.y)*smoothstep(.02,.07,u.x)*smoothstep(.27,.17,u.x), R=smoothstep(.76,.52,u.y)*smoothstep(.455,.505,u.y)*smoothstep(.53,.62,u.x)*(1.-smoothstep(.655,.69,u.x)), hood=smoothstep(.835,.862,u.y)*smoothstep(.905,.885,u.y)*smoothstep(.17,.21,u.x)*smoothstep(.33,.27,u.x);
    vec2 d=vec2(hair*(.010+.010*a+.0035*sin(u.x*170.+T*11.)),hair*(.0012*a-.0012)); d+=L*vec2(.010*a+.004,.0030*sin(T*6.1+u.x*30.))+R*vec2(.009*a+.006,.0025*sin(T*7.3+1.))+hood*vec2(.006*a,.003*sin(T*4.7)); return u-d*g; }`;Fe.material.vertexShader=nh+"varying vec2 u;varying vec3 w;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;w=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",Fe.material.fragmentShader=Dn(`${ri}${le}varying vec2 u;varying vec3 w;uniform sampler2D map;uniform float gain;uniform vec4 pt,see;
    void main(){ vec2 q=blown(u); vec4 c=texture2D(map,q); if(c.a<.01) discard; float shade=1.-(1.-.62*cloud(vec2(.86,0.)))*(1.-.45*eve), coat=smoothstep(.10,.34,c.r-c.g)*smoothstep(.01,.06,c.b-c.g);
      float f=tn(vec2(q.x*9.-T*1.5*gust,q.y*15.+q.x*6.)).r*.65+tn(vec2(q.x*20.-T*3.1,q.y*30.)).a*.35; c.rgb*=1.+coat*(f-.5)*.55; // folds that run through the jacket
      c.rgb*=mix(vec3(1.05,1.02,.98),vec3(.86,.82,.94),shade); float rim=c.a-texture2D(map,q+vec2(.016,.004)).a, cold=c.a-texture2D(map,q+vec2(-.007,.001)).a; c.rgb+=vec3(1.,.62,.36)*max(0.,rim)*.55*(1.-shade)+vec3(1.,.10,.34)*max(0.,cold)*see.w*.35;
      vec2 a=(q-vec2(.449,.9315))*vec2(.4504,1.), b=(q-vec2(.532,.9285))*vec2(.4504,1.); float l=1.-smoothstep(.02,.10,max(c.r,max(c.g,c.b))), in_=l*max(1.-smoothstep(.0145,.0165,length(a*vec2(.95,1.15))),1.-smoothstep(.0135,.0155,length(b*vec2(1.05,1.15)))); // the glasses: sky, snow, and the pink point on its way down
      vec2 e=abs(a.x)<abs(b.x)?a:b; vec3 sky=mix(vec3(.55,.18,.34),vec3(1.,.50,.24),smoothstep(.002,.013,e.y)); c.rgb+=in_*(sky*(.07*smoothstep(-.003,.004,e.y)+.015)+vec3(1.,.12,.40)*see.z*1.6*exp(-dot(e-see.xy,e-see.xy)*180000.)+vec3(1.,.7,.6)*.16*exp(-pow((e.x*.8+e.y-.004+.010*sin(T*.21))*420.,2.)));
      gl_FragColor=vec4(c.rgb*gain,c.a); }`),Da(.86,-.6,.6,t),W(Fe.geometry,new Tt({...Gc,uniforms:{...ye,flat_:a(t.clone()),foot:a(Fe.position.clone())},vertexShader:`${ri}${nh}uniform vec3 flat_,foot;varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=(modelMatrix*vec4(live(position),1.)).xyz;w=p-SUN*(dot(p-foot,flat_)/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:Dn(`${ri}${le}varying vec2 u;varying vec3 w;uniform sampler2D map;void main(){float a=texture2D(map,blown(u)).a;if(a<.5)discard;gl_FragColor=vec4(mix(vec3(1.),dark(w),.55*sunlit(vec2(.86,0.))+.25),1.);}`)}),1.4).position.copy(Fe.position);let qe=[];for(let k=0;k<26;k++)qe.push(k/26,r(),r(-1,1));ot(new nn().setAttribute("position",bt(qe,3)),new Tt({...Ve,uniforms:{...c,high:At,at:a(new F(.86-.012,U+1.335,.17))},vertexShader:`uniform float T,high,gust;uniform vec3 at;varying vec2 o;void main(){ float c=T/4.2+.0, t0=.50+position.x*.26, age=(fract(c)-t0)*4.2; if(age<0.) age+=4.2; float life=1.5+.7*position.y, u=age/life; o=vec2(0.); gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); if(u>1.) return;
      float s=(1.-exp(-3.*age))/3.; vec3 p=at+vec3(.62,-.10,.34)*s*(1.1-.5*position.x)+vec3(.10*gust,.045,0.)*age*age*.8+vec3(.02,.03,.02)*position.z*(.3+age); vec4 q=viewMatrix*modelMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=projectionMatrix[1][1]*(.035+.21*sqrt(u))*high*.5/-q.z; o=vec2(smoothstep(0.,.08,u)*pow(1.-u,1.6)*(1.-.5*position.x),position.y); }`,fragmentShader:Dn(`${ri}varying vec2 o;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;gl_FragColor=vec4(mix(vec3(.92,.80,.90),vec3(1.,.95,.90),.5+c.x-c.y),o.x*(1.-d*d)*(1.-d*d)*.34*smoothstep(.15,.75,tn(c*2.4+o.y*31.+vec2(0.,T*.25)).r*.7+tn(c*5.5+o.y*13.).a*.3+.15));}`)}),6);let Ne=document.createElement("canvas");Ne.width=1150+Sn*130,Ne.height=220;let De=Ne.getContext("2d"),pt=new mi(Ne);pt.colorSpace=mn;let Nt=k=>"#"+k.toString(16).padStart(6,"0"),Ee=130,rt=1150,Bt=rt+Sn*Ee,He=198,T=k=>rt+k*Ee,me=k=>14+k*28;De.lineWidth=2,De.strokeStyle="rgba(255,255,255,.45)";for(let k=0;k<6;k++)De.beginPath(),De.moveTo(0,me(k)),De.lineTo(Bt,me(k)),De.stroke();p.forEach((k,de)=>k.forEach(Ae=>{De.strokeStyle="rgba(255,255,255,.8)",De.beginPath(),De.moveTo(T(Ae.t1),me(de)),De.lineTo(T(Ae.t1),He),De.stroke(),De.fillStyle=Nt(cs[de]),De.beginPath(),De.roundRect(T(Ae.t0),me(de)-9,T(Ae.t1)-T(Ae.t0),18,5),De.fill()})),De.fillStyle="#FFF6EA";for(let k of m)k.i>=0&&(De.beginPath(),De.arc(T(k.t-M/2),He,8,0,7),De.fill());pt.anisotropy=4;let ne={...c,map:{value:pt},off:a(),show:a(1)},Ue=new zt(new Kt(4.9,.9*250/220),new Tt({transparent:!0,depthWrite:!1,uniforms:ne,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn(`varying vec2 u;uniform sampler2D map;uniform float off,show,rep[6];uniform vec3 col[6];uniform vec4 pt;void main(){ vec2 p=vec2(u.x*${rt}.,(1.-u.y)*250.-15.); float r=${rt}.-p.x, wave=0., glow=0., lane=clamp(floor(p.y/28.),0.,5.), y=p.y; vec4 bead=vec4(0.);
      for(int i=0;i<6;i++){ float t=rep[i]; if(t>4.) continue; float k=float(i), age=max(0.,t-.2); wave+=t>.2?sin((r-age*520.)*.045)*exp(-abs(r-age*520.)*.012)*exp(-age*1.7)*7.:0.; glow+=t>.2?exp(-pow((r-age*520.)/60.,2.))*exp(-age*1.5):0.;
        if(abs(k-lane)<.5){ float c=14.+28.*k, s=exp(-t*4.)*exp(-max(0.,r-t*${Ee}.)*.006); y=c+(p.y-c)/(1.+.42*s); }
        float f=min(1.,t/.2), by=mix(14.+28.*k,${He}.,f*f), d=length(vec2(r-t*${Ee}.,p.y-by)); if(t<.45) bead=max(bead,vec4(mix(col[i],vec3(1.),.45),(1.-smoothstep(7.,10.,d)+.5*exp(-d*d*.004))*(1.-smoothstep(.2,.45,t)))); }
      if(p.y>168.) y=p.y-wave; vec4 c=texture2D(map,vec2((off+p.x)/${Bt.toFixed(1)},1.-y/220.)); if(y<0.||y>220.) c=vec4(0.);
      if(c.a>.01) c.rgb/=c.a; float l=(1.-smoothstep(3.2,5.,abs(p.y-wave-${He}.))), dot_=step(.72,min(c.r,min(c.g,c.b)))*c.a*step(180.,p.y); c=mix(c,vec4(vec3(.871,.036,.212)+vec3(.3,.35,.35)*glow,1.),l*(1.-dot_)); c.rgb+=vec3(.5,.25,.3)*glow*exp(-abs(p.y-${He}.)*.10); c.a=max(c.a,.45*glow*exp(-abs(p.y-${He}.)*.10));
      c.rgb+=.35*exp(-r*.035)*c.a; c=mix(c,vec4(bead.rgb,1.),min(1.,bead.a)); gl_FragColor=vec4(c.rgb,c.a*show*smoothstep(0.,110.,p.x)); }`)}));Ue.position.set(0,5.14,-5.6),Ue.renderOrder=1,e.add(Ue);let ft=W(new Kt(.018,.87),new oi({color:16774890,fog:!1,transparent:!0}),1);ft.position.set(2.45,5.14,-5.59);let Me={x:0,y:0,z:0},kt=(k,de)=>{let Ae=ct.phone,$=de?x(k,1.3,3.6)*(1-x(k,Ti-5.2,Ti-1.2)):0,be=Be.length;Me.x=Me.y=Me.z=0;let We=5;for(let St of Be)Me.x+=St.q.x/be,Me.y+=St.q.y/be,Me.z+=St.q.z/be;for(let St of Be)We=Math.max(We,Math.abs(St.q.x-Me.x)+3.1);let Oe=4.9-Me.z,lt=Math.tan(35*Math.PI/180),wt=Math.min(lt,We/Oe/.462);Ae[1][0]=Me.x*4.9/Oe*$,Ae[1][1]=2.35+Bn.lerp(-.6,(Me.y+1.6-2.35)*4.9/Oe,$),Ae[2]=360/Math.PI*Math.atan(Math.exp(Bn.lerp(Math.log(lt),Math.log(wt),$)))},ct={},et={},xt=["x","z","y"],Ut={},qt=p.map((k,de)=>k.map(Ae=>z(P[de],Ae.t1+.06,{},["x","z"])));return Object.assign(ct,{g:e,tick:(k,de,Ae)=>{let $=Math.max(0,Ae*Sm)%Ra,be=x($,Sn+hs-.7,Sn+hs+.5)*(1-x($,Ra-.9,Ra)),We=x($,0,.5),Oe=$-Ti,lt=Oe>0&&$<Sn+hs,wt=lt?Math.min(1,Oe/.1)*Math.exp(-Math.max(0,Oe-.1)*1.5):0;c.met.value=lt?Oe/1.55:-1,c.few.value=ct.small?1:0,o.value=$,c.T.value=k%3600,c.eve.value=1-Math.exp(-Math.max(0,de)/34),c.gust.value=(.95+.35*Math.sin(k*.53)*Math.sin(k*.31+2)+.2*Math.sin(k*1.7))*(1+1.9*be);let St=l.value=$>Sn+hs?mt($):-99;if(ye.pose.value.set(.016*th(k,4.2),.09*(th(k,8)-.5),-.05,.04*(th(k,9.7)-.5)+.012*be),lt){let V=Math.max(0,1-Math.abs((Oe-.75)/.62-.5)*2);ye.pose.value.y+=.115*V*V*(3-2*V)}z(G,$,et,xt);let S=b(et),B=K($),Z=$>Sn+hs?x(et.x-St,-3,1):1,J=.13*(1+Math.sin(k*1.1))*x($,Sn+.6,Sn+2),Y=lt?.42*(1-Math.exp(-Oe*9)*Math.cos(Oe*15)*(1+Oe*2))*Math.min(1,Oe/.08):0,oe=.62*S*(1+.07*B*(1-x($,Ti-2,Ti))+.1*wt);ee.position.set(et.x,et.y+oe*(.8-Y),et.z);let pe=Math.min(E-1,$*on),ce=Math.min(E-2,Math.floor(pe));ee.quaternion.copy(q[ce]).slerp(q[ce+1],pe-ce),ee.scale.setScalar(oe),fe.show.value=Z,fe.power.value=B+J,ee.visible=Z>.01,c.pt.value.set(et.x,et.y+oe,et.z,(.4+.34*B*(1-x($,Ti-1.5,Ti))+.9*wt+J)*Z),ge.position.set(et.x,et.y+oe,et.z),ge.rotation.y=Math.atan2(R.x-et.x,R.z-et.z),ge.scale.set((1.5+.5*B)*S,(11+2*B)*S,1);let Se=m.findLast(V=>V.i>=0&&V.t<=$);ge.material.uniforms.a.value=(.45*(1-x($,.8,3.2))+.62*wt)*Z,ge.material.uniforms.ph.value=Se?($-Se.t)*1.7:9,dt($);let Ye=-1,I=9;p.forEach((V,re)=>{let we=V.findLast(ze=>ze.t1<=$);we&&$-we.t1<I&&Math.hypot(we.b[0]-we.a[0],we.b[1]-we.a[1])>2&&(I=$-we.t1,Ye=re)}),Be.forEach((V,re)=>{ae(V,P[re],$);let{q:we,H:ze,who:D,u:te}=V,Q=z(P[re],$+.42,Ut,["x","z","hx","hz","v"]),tt=1-x(we.v,.25,1.4),Je=x($,Sn-.4,Sn+.8)*(1-.82*x($,Sn+1.9,Sn+3.2)),Ht=$-Sn+re*.7,ht=lt?Math.max(0,1-Math.abs((Oe-.1-re*.045)/.34-.5)*2):0,Dt=$>Sn+hs?x(we.x-St,-1.2,.2):1;V.m.visible=V.sh.visible=Dt>.01,te.show.value=Dt,$e.material.uniforms.show.value=1,V.m.quaternion.setFromRotationMatrix(Ct.makeBasis(V.X,V.Y,V.Z)),V.m.scale.setScalar(ze),V.m.updateMatrix(),V.m.updateMatrixWorld(!0);let rn=Math.asin(Bn.clamp(-(we.hx*Q.hz-we.hz*Q.hx),-1,1))*1.15*(1-tt);if(tt>0){let Zt=et.x-we.x,an=et.z-we.z;rn+=tt*Bn.clamp(-Math.atan2(we.hx*an-we.hz*Zt,we.hx*Zt+we.hz*an)+.55*V.side,-1.2,1.2)}let Xt=D.open+.55*Math.min(1,Math.abs(we.lean))+we.air*.55,_t=re===1?.55*Math.exp(-Math.max(0,$-N[1])*2.2)*x($,N[0],N[1])*Math.sin(($-N[1])*11):D.shy?Math.sin($*7.3)*.22*(1-tt)+Math.sin($*11.1)*.1*(1-tt):0,tn=D.drag?Math.min(1,Math.max(0,we.lean*V.side)*1.7):0,yt=[Xt+_t+Math.sin($*3.1+re)*.06,Xt-_t-tn*1.9+Math.cos($*2.7+re)*.06,.25*we.lean,-.25*we.lean],Qt=V.low,Yt=.1*(1-tt)+.05*Math.sin($*2.2+re),en=0;if(Je>0){let Zt=Math.max(0,Math.sin(Ht*2.4)),an=pn=>pn*Je;re===0&&(en=.1*Math.abs(Math.sin(Ht*5.2))*Je*(Math.sin(Ht*1.3)>0?1:0),Qt+=an(.25*Math.abs(Math.cos(Ht*5.2))*(Math.sin(Ht*1.3)>0?1:0))),re===1&&(yt[0]+=an(1.25+.35*Math.sin(Ht*8)*Zt)),re===2&&(yt[0]+=an(-.95),yt[1]+=an(-.95)),re===3&&(yt[0]+=an(1.1*Zt),yt[1]+=an(1.1*Zt),Qt+=an(.35*(1-Zt)*Math.abs(Math.sin(Ht*2.4)))),re===4&&(Qt+=an(.55+.12*Math.sin(Ht*4.4)),yt[0]+=an(-1.5),yt[1]+=an(-1.5),Yt+=an(.3)),re===5&&(Yt+=an(.16*Math.sin(Ht*1.1)),yt[0]+=an(-.45),yt[2]+=an(1))}if(ht>0){let Zt=Math.sin(Math.PI*Math.min(1,ht)*.5);en=Math.max(en,.42*Zt),yt[0]+=1*Zt,yt[1]+=1*Zt,Qt=Math.max(0,Qt-.25*Zt)}en&&(V.m.position.y+=en*ze*.4,V.m.updateMatrix(),V.m.updateMatrixWorld(!0)),te.pose.value.set(V.edge,Qt,rn*.45,rn),te.up.value.copy(V.up),te.arms.value.fromArray(yt),te.nod.value=Yt,te.foot.value.set(we.x,we.y+.03,we.z),Da(we.x,we.z,.6,te.flat_.value),te.tip.value.set(V.tip.dot(V.X),V.tip.y*.6,V.tip.dot(V.Z));for(let Zt=0;Zt<nt;Zt++){let an=V.L[Zt].p,pn=V.L[Math.min(nt-1,Zt+1)].p,ir=V.L[Math.max(0,Zt-1)].p,Ft=(re*nt+Zt)*6,Nn=.058*ze*(Zt?1:.7)*Dt;t.subVectors(pn,ir).normalize(),Qe.copy(V.Y).addScaledVector(t,-V.Y.dot(t)),Qe.lengthSq()<.02&&Qe.copy(V.Z),Qe.normalize().applyAxisAngle(t,.5*Math.sin($*4+Zt*.5+re)),X.crossVectors(t,Qe);for(let un of[0,1]){let Ui=un?Nn:-Nn;H[Ft+un*3]=an.x+Qe.x*Ui,H[Ft+un*3+1]=an.y+Qe.y*Ui,H[Ft+un*3+2]=an.z+Qe.z*Ui,Ie[Ft+un*3]=X.x,Ie[Ft+un*3+1]=X.y,Ie[Ft+un*3+2]=X.z}}let dn=p[re].findLastIndex(Zt=>Zt.t1<=$),Xn=dn<0?9:$-p[re][dn].t1;if(c.rep.value[re]=$>Ti+.9?9:Xn,dn>=0){let Zt=p[re][dn],an=x(Math.hypot(Zt.b[0]-Zt.a[0],Zt.b[1]-Zt.a[1]),1.2,7);c.bri.value[re]=an*(Ye===re?1:.22)*(1-x($,Ti,Ti+.8))*(ct.small?0:1)}Xn<2&&c.seg.value[re].set(qt[re][dn].x,qt[re][dn].z,et.x,et.z);let Ni=p[re][p[re].length-1].b;Ze.value[re]=Math.exp(-((we.x-Ni[0]-1.1)**2+(we.z-Ni[1]+.8)**2)/5)*Math.min(1,we.v/1.8)+(lt?1.5*Math.exp(-Math.max(0,Oe-re*.05)*3.2)*Math.min(1,Oe*12):0)}),ct.small&&kt($,de!==9),Re.attributes.position.needsUpdate=Re.attributes.normal.needsUpdate=!0;let j=1-Math.min(1,(-et.z-34)/66);ye.see.value.set(-.005+et.x*.0012,.006-.013*j,(.55+.45*B)*Z,j*j*(.35+.65*B)*Z),ne.off.value=Math.min($,Sn)*Ee,ne.show.value=ct.small?0:We*(1-x($,Sn+hs+.2,Ra-.5)),Ue.visible=ft.visible=ne.show.value>.002,ft.material.opacity=ne.show.value},lite:k=>{c.plain.value=k?1:0},smooth:!0,pose:12.5/Sm,fit:.75,bg:16229774,cam:[[0,2.35,4.4],[0,2.22,0],42],phone:[[0,2.35,4.9],[0,2.02,0],70],pre:[[.1,2.15,3.4],[.1,2.26,0],38]}),ct}var mf=["peaks","me-engineer","me-engineer-z","me-researcher","me-researcher-z",...Am],Cm=i=>[["engineer",()=>Z_(i)],["researcher",()=>j_(i)],["powerlifter",()=>wm(i,{projector:Q_,shadow:us,quad:Y_,frag:Dn,rnd:Tm,LIVE:nh,breath:th})]];var fs=-343/256,nr=3.125,Ds=384,sh=i=>fs+i/Ds,gf=i=>1-i/Ds,Rs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Pm=(i,e,t)=>{let n=Rs((t-i)/(e-i));return n*n*(3-2*n)},ey=.09,Rm=-.54,ty=[sh(480),gf(505),-.27],ny=-.73,iy=i=>i.toFixed(4),ih=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),jn=(i=>(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647)))(77),Dm=`uniform vec3 eye;uniform vec3 turn;uniform vec2 air;
vec3 ray(vec3 p){ return vec3(eye.xy+(p.xy-eye.xy)*(eye.z-p.z)/eye.z,p.z); }
vec3 posed(vec3 p,float w){ p=ray(p); vec3 o=vec3(${ty.map(iy).join()}), q=p-o; vec3 a=turn*w; float c=cos(a.x),s=sin(a.x); q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x); c=cos(a.y);s=sin(a.y); q=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z); c=cos(a.z);s=sin(a.z); q=vec3(c*q.x-s*q.y,s*q.x+c*q.y,q.z); return o+q+vec3(0.,air.x*w+air.y*(1.-w)*smoothstep(-1.,-.62,p.y),0.); }`,sy=[[0,24,38,51,64,88,112,127,136,144,160,178,204,217,224,237,246,261,270,295,308,321,341,351,360,383,395,409,428,440,448,458,475,490,498,524,545,572,602,640,690,768],[0,14,32,54,70,86,102,120,138,164,192,204,220,232,250,258,281,310,324,332,340,352,359,374,395,404,419,433,444,468,478,498,518,538,550,561,568,575,582,589,608,629,659,681,688,705,712,729,768]],ry=[[262,51,382,64,.34],[186,295,284,308,.52],[205,224,300,237,.2],[230,140,328,145,.62],[94,112,300,116,.1],[120,458,186,475,.44],[202,395,262,409,.24],[196,440,262,458,.7],[828,83,908,88,.46],[868,250,932,258,.26],[968,332,1053,337,.6],[720,540,790,558,.16],[806,358,890,362,.34],[800,433,858,439,.55],[896,204,968,220,.3],[784,192,830,204,.12]];function Im({tex:i,mask:e,relief:t,shapes:n,paper:s}){let r=new di,a=new Et(s);r.background=a;let o={eye:{value:new F(0,0,4)},turn:{value:new F},air:{value:new ke},life:{value:0},time:{value:0},sun:{value:new F(.6,.4,.7)},sunAt:{value:new F(sh(905),gf(300),.19)},smear:{value:new F},tear:{value:new F(0,1,1)},wind:{value:new ke},t:{value:i},m:{value:e},paper:{value:a}},l=new Pn(1200,768,{generateMipmaps:!0,minFilter:ti,depthBuffer:!1});l.texture.colorSpace=mn,l.texture.anisotropy=4;function c(xe){let X=new Ss(-1,1,1,-1,0,1),se=new di,ae=new zt(new Kt(2,2),new Tt({depthTest:!1,uniforms:{t:o.t,m:o.m,paper:o.paper},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ih(`varying vec2 v;uniform sampler2D t,m;uniform vec3 paper;float him(float x){return textureLod(m,vec2(x,v.y),0.).r;}
      void main(){ float d=2./1200., r=2., l=2.; if(him(v.x)>.02){ for(float i=1.;i<330.;i++){ if(l>1.&&v.x-i*d>0.&&him(v.x-i*d)<.02) l=i*d+3.*d; if(r>1.&&v.x+i*d<1.&&him(v.x+i*d)<.02) r=i*d+3.*d; if(l<1.||r<1.) break; } }
        float x=l>1.&&r>1.?v.x:l<r?v.x-2.*l:v.x+2.*r; vec3 c=l>1.&&r>1.&&him(v.x)>.02?paper:textureLod(t,vec2(x,v.y),0.).rgb; gl_FragColor=vec4(c,1.); }`)}));se.add(ae),xe.setRenderTarget(l),xe.render(se,X),xe.setRenderTarget(null),ae.geometry.dispose(),ae.material.dispose()}let h=[{x0:0,x1:1200,y0:0,y1:768,z:-.78,still:1}];sy.forEach((xe,X)=>{for(let se=0;se<xe.length-1;se++)h.push({x0:X?560:0,x1:X?1200:640,y0:xe[se],y1:xe[se+1],z:-jn(.14,.7),side:X*2-1})}),h.sort((xe,X)=>xe.z-X.z),ry.forEach(([xe,X,se,ae,Ce])=>h.push({x0:xe,x1:se,y0:X,y1:ae,z:Ce,loose:1,side:xe>560?1:-1}));for(let xe of h)Object.assign(xe,{x:0,v:0,l:0,lift:0,w:jn(6.5,12),d:jn(.26,.42),f:[jn(.17,.5),jn(.6,1.1),jn(0,9),jn(0,9)],g:jn(.6,1.4)});for(let xe of h)xe.side>0&&xe.y1>236&&xe.y0<350&&(xe.g*=.22);let d=h.length,u=new Float32Array(d*12),f=new Float32Array(d*8),g=new Float32Array(d*16),A=new Float32Array(d*8),p=[];h.forEach((xe,X)=>{for(let se=0;se<4;se++){let ae=se&1,Ce=se>>1,Te=xe.still||xe.loose?0:.8,dt=Ce?xe.y1+Te:xe.y0-Te;f.set([(ae?xe.x1:xe.x0)/1200,1-dt/768],X*8+se*2),g.set([Ce,xe.y1-xe.y0,xe.loose?1:0,ae],X*16+se*4)}p.push(X*4,X*4+2,X*4+1,X*4+1,X*4+2,X*4+3)});let m=new nn().setAttribute("position",new ln(u,3).setUsage(Ys)).setAttribute("uv",new ln(f,2)).setAttribute("box",new ln(g,4)).setAttribute("lit",new ln(A,2).setUsage(Ys));m.setIndex(p);let M=new zt(m,new Tt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...o,t:{value:l.texture}},vertexShader:"attribute vec4 box;attribute vec2 lit;varying vec4 b;varying vec2 v,l;varying vec3 w;void main(){v=uv;b=box;l=lit;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:ih(`varying vec4 b;varying vec2 v,l;varying vec3 w;uniform sampler2D t;uniform vec3 paper,sunAt,sun;uniform float life,time;
    void main(){ float k=l.y*.0014; vec3 c=texture2D(t,v).rgb; if(abs(l.y)>.02) c=vec3(texture2D(t,v+vec2(k,0.)).r,c.g,texture2D(t,v-vec2(k,0.)).b); float ink=smoothstep(.08,.40,distance(c,paper)); // how much of a strip there is here
      // the sun stands behind the bars and shows through what is light
      float r=length(vec2(w.x,w.y)-sunAt.xy)/sunAt.z, white=smoothstep(.38,.80,min(c.b,c.g)); c=mix(c,mix(vec3(1.,.80,.46),vec3(1.,.60,.30),smoothstep(-.8,.9,(sunAt.y-w.y)/sunAt.z)),(1.-smoothstep(.975,1.,r))*white*life*.9); c=mix(c,c*vec3(1.,.90,.74),exp(-r*.75)*white*life*.9); c+=vec3(.22,.08,.01)*exp(-r*1.3)*ink*life*.40;
      // a slice has an edge that takes the light and one that is in shade; they show as it moves
      float px=b.x*b.y, e=smoothstep(1.7,.2,px), s=smoothstep(2.6,.2,b.y-px), a=clamp(abs(l.x)*1.6,0.,1.)*life; c+=vec3(1.,.72,.50)*e*a*.34*ink; c*=1.-s*a*.42*ink;
      vec2 q=min(v,1.-v)*vec2(1200.,768.); c=mix(c,paper,(1.-ink)*life*(1.-smoothstep(0.,90.,min(q.x,q.y+40.*step(.5,1.-v.y))))); // the picture's own edge melts into the page
      float sheen=exp(-pow((w.x-sun.x*1.5-w.y*.35)/.34,2.)); c+=c*vec3(1.,.72,.62)*sheen*ink*life*(.10+.42*a);
      float o=b.z>.5?smoothstep(.0,.04,a)*smoothstep(.06,.3,ink):1.; gl_FragColor=vec4(c,o); }`)}));M.frustumCulled=!1,M.renderOrder=0,r.add(M);let E=document.createElement("canvas"),_=[t.width/3,t.height];E.width=t.width,E.height=t.height;let R=E.getContext("2d",{willReadFrequently:!0});R.drawImage(t,0,0);let b=R.getImageData(0,0,E.width,E.height).data,v=(xe,X,se)=>{X=Rs(X,0,_[0]-1),se=Rs(se,0,_[1]-1);let ae=Math.min(_[0]-2,X|0),Ce=Math.min(_[1]-2,se|0),Te=X-ae,dt=se-Ce,je=(at,Le)=>b[((Ce+Le)*E.width+xe*_[0]+ae+at)*4];return((je(0,0)*(1-Te)+je(1,0)*Te)*(1-dt)+(je(0,1)*(1-Te)+je(1,1)*Te)*dt)/255},x=[()=>.004,xe=>-.085+ny*(xe-sh(716))],N=n.map(xe=>{let X=xe.map(ae=>ae.x),se=xe.map(ae=>ae.y);return[Math.min(...X),Math.max(...X),Math.min(...se),Math.max(...se)]}),P=150,L=96,z=new Kt(nr,2,P,L),W=z.attributes.position,y=new Float32Array(W.count*4),G=new Float32Array(W.count*3),q=new F;z.translate(fs+nr/2,0,0);let K=(xe,X)=>{let se=0;for(let[ae,Ce]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])se+=v(0,xe+ae,X+Ce);return Rm+(ey-Rm)*se/5};for(let xe=0;xe<W.count;xe++){let X=W.getX(xe),se=W.getY(xe),ae=(X-fs)/nr*_[0]-.5,Ce=(1-se)/2*_[1]-.5,Te=_[0]/nr,dt=K(ae,Ce);q.set(-(K(ae+2,Ce)-K(ae-2,Ce))/4*Te,(K(ae,Ce+2)-K(ae,Ce-2))/4*Te,1).normalize(),G.set([q.x,q.y,q.z],xe*3),N.forEach((Le,mt)=>{let O=Pm(.07,.02,Math.max(Le[0]-X,X-Le[1],Le[2]-se,se-Le[3]));dt=Math.min(dt,dt+(x[mt](X)-.014-dt)*O)}),W.setZ(xe,dt);let je=(1-se)*Ds,at=(X-fs)*Ds;y.set([1-Pm(395,585,je+(at-480)*.1),v(1,ae,Ce),v(2,ae,Ce),0],xe*4)}z.setAttribute("normal",new ln(G,3)),z.setAttribute("ex",new ln(y,4));let fe=new zt(z,new Tt({transparent:!0,uniforms:o,vertexShader:Dm+"attribute vec4 ex;varying vec2 v_;varying vec3 N,w;varying vec4 e;void main(){v_=uv;e=ex;N=normal;vec3 p=posed(position,ex.x);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:ih(`varying vec2 v_;varying vec3 N,w;varying vec4 e;uniform sampler2D t,m;uniform vec3 sun,smear,tear;uniform float life,time;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){ vec2 v=v_; if(tear.x>0.){ vec2 s=gl_FragCoord.xy/tear.yz*2.-1.; float r=floor(s.y*21.); v.x+=(h(vec2(r,floor(tear.x*4.)))-.5)*.05*tear.x*smoothstep(.40,1.,abs(s.x)); } vec2 d=(v-smear.xy)*smear.z; float j=h(gl_FragCoord.xy)-.5; vec4 q=vec4(0.); if(smear.z>.001){ for(float i=-3.;i<4.;i++){ vec2 p=v-d*(i+j)/6.; float a=texture2D(m,p).r; q+=vec4(texture2D(t,p).rgb*a,a); } q/=7.; q.rgb/=max(.001,q.a); } else q=vec4(texture2D(t,v).rgb,texture2D(m,v).r); // what rushes past the camera is smeared
      if(q.a<.004) discard; vec3 c=q.rgb, soft=textureLod(t,v,3.2).rgb; float fine=dot(c-soft,vec3(.4,.45,.15)), y=dot(c,vec3(.3,.55,.15));
      vec3 n=normalize(N), L=normalize(sun), L0=normalize(vec3(.62,.42,.66)); float g=dot(n,L)-dot(n,L0); c*=1.+life*clamp(g*1.15,-.24,.34)*vec3(1.,.90,.80);
      // a slow light runs through the hair and the beard: only strands that already shine take it
      float a=n.x*.80+n.y*.55+n.z*.25, b=dot(L,vec3(.80,.55,.25)), band=exp(-pow((a-b*1.15+.42)/.20,2.)); c+=life*(e.y*band*(max(fine,0.)*1.35+y*.20)*vec3(1.,.74,.44)+e.z*exp(-pow((a-b*1.15+.30)/.26,2.))*max(fine,0.)*1.3*vec3(1.,.70,.42));
      float skin=(1.-e.y)*(1.-e.z)*smoothstep(.02,.10,c.r-c.b)*e.x; vec3 V=normalize(cameraPosition-w); c+=life*skin*vec3(1.,.66,.48)*pow(max(0.,dot(reflect(-L,n),V)),9.)*.13;
      gl_FragColor=vec4(c,q.a); }`)}));fe.frustumCulled=!1,fe.renderOrder=1,r.add(fe);let ee=130,he=new Float32Array(ee*3),ge=new Float32Array(ee*4);for(let xe=0;xe<ee;xe++){let X=xe%3?jn(-.55,.35):jn(.35,1.9),se=(4-X)/4;he.set([(.06+jn(-1.7,1.7))*se,jn(-1.05,.95)*se,X],xe*3),ge.set([jn(),jn(),jn(),jn()],xe*4)}let Be=new pi(new nn().setAttribute("position",new ln(he,3)).setAttribute("s",new ln(ge,4)),new Tt({transparent:!0,depthWrite:!1,uniforms:{...o,scale:{value:900}},vertexShader:`attribute vec4 s;uniform float time,scale;uniform vec2 wind;varying float o;varying vec3 c;varying float k;void main(){ float life=fract(time*(.018+.02*s.x)+s.y); vec3 p=position; p+=vec3(.16*sin(time*(.11+.13*s.z)+s.w*40.)+.07*sin(time*(.31+.2*s.x)+s.y*30.),-.10+.34*life+.05*sin(time*(.23+.2*s.w)+s.z*20.),.05*sin(time*.2+s.x*30.)); p.xy+=wind*(.35+p.z*.5);
      vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float blur=abs(p.z)*.006; gl_PointSize=scale*(.0045+.006*s.w*s.w+blur)/max(.05,-q.z)*2.; k=.0045/(.0045+blur*1.6); float tw=.55+.45*sin(time*(.5+s.x)+s.z*50.); o=sin(3.1416*life)*tw*smoothstep(.1,.6,-q.z); c=s.x>.62?vec3(1.,.42,.10):s.x>.5?vec3(.90,.10,.32):vec3(1.,.93,.82); }`,fragmentShader:ih("uniform float life;varying float o,k;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c,life*o*k*.85*(1.-smoothstep(1.-k*.2-.55,1.,d)));}")}));Be.frustumCulled=!1,Be.renderOrder=.5;let nt=[0,.35,.6,.78,.88,.94,.975,1],H=n.map((xe,X)=>{let se=xe.slice(0,-1),ae=se.length,Ce=Math.sign(se.reduce((mt,O,bt)=>{let gt=se[(bt+1)%ae];return mt+O.x*gt.y-gt.x*O.y},0)),Te=se.reduce((mt,O)=>[mt[0]+O.x/ae,mt[1]+O.y/ae],[0,0]),dt=new nn,je=[],at=[],Le=[];return nt.forEach((mt,O)=>se.forEach((bt,gt)=>{let At=Te[0]+(bt.x-Te[0])*mt,Ve=Te[1]+(bt.y-Te[1])*mt,Pt=se[(gt+ae-1)%ae],ot=se[(gt+1)%ae],vt=(ot.y-Pt.y)*Ce,C=(Pt.x-ot.x)*Ce,w=Math.hypot(vt,C)||1;if(je.push(At,Ve,x[X](At)),at.push(vt/w,C/w,mt),O){let ie=O*ae+gt,Pe=O*ae+(gt+1)%ae;Le.push(ie-ae,ie,Pe,ie-ae,Pe,Pe-ae)}})),dt.setAttribute("position",new It(je,3)).setAttribute("e",new It(at,3)),dt.setIndex(Le),{geo:dt,box:N[X],mid:Te}}),Ie=Dm+"attribute vec3 e;varying vec2 p;varying vec3 r,w;void main(){p=position.xy;r=e;vec3 q=posed(position,1.);w=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",Ge={x:0,y:0,vx:0,vy:0,near:0},st=[],Re={yaw:0,pitch:0,roll:0,vy:0,vp:0,vr:0},$e=0,it=0,Qe=(xe,X=[675,322])=>st.push({t:0,s:xe,at:X,hit:new Uint8Array(d)});function Ct(xe,{calm:X,flight:se,life:ae}){for(let Le of st)Le.t+=xe;for(;st.length&&st[0].t>1.4;)st.shift();let Ce=Ge.near*X;h.forEach((Le,mt)=>{if(Le.still)return;let O=(Le.y0+Le.y1)/2,bt=(O-Ge.y)/(Le.loose?120:80),gt=Math.exp(-bt*bt)*Ce,At=Le.loose?1.6:1,Pt=(At*ae*(.01*Math.sin($e*Le.f[0]+Le.f[2])+.006*Math.sin($e*Le.f[1]+Le.f[3]))+Le.side*gt*.034*Le.g*At+Le.side*se*(.16+.42*Le.g)*At-Le.x)*Le.w*Le.w-2*Le.d*Le.w*Le.v+Ge.vx*gt*Le.g*13*At;for(let vt of st){let C=Math.hypot(O-vt.at[1],((Le.x0+Le.x1)/2-vt.at[0])*.35)/620;!vt.hit[mt]&&vt.t>C*.42&&(vt.hit[mt]=1,Le.v+=Le.side*vt.s*Le.g*(1.15-C)*At)}Le.v+=Pt*xe,Le.x+=Le.v*xe;let ot=Rs(Math.abs(Le.v)*1.3+Math.abs(Le.x)*1.6+gt*.35);Le.l+=(ot-Le.l)*Math.min(1,xe*(ot>Le.l?14:3.2)),Le.lift+=(gt*.1*Le.g-Le.lift)*Math.min(1,xe*5)});let Te=Ge.near*X*Rs((Ge.x-600)/900,-1,1)*.05,dt=Ge.near*X*Rs((Ge.y-330)/700,-1,1)*.034,je=ae*X,at=(Le,mt,O,bt,gt)=>{Re[mt]+=((O-Re[Le])*bt*bt-2*gt*bt*Re[mt])*xe,Re[Le]+=Re[mt]*xe};at("yaw","vy",Te+je*.007*Math.sin($e*.31),4.2,.62),at("pitch","vp",dt+je*.006*Math.sin($e*.23+1),4.2,.62),at("roll","vr",-Te*.25+je*.003*Math.sin($e*.19+2),3.4,.6),Ge.vx*=Math.exp(-xe*9),Ge.vy*=Math.exp(-xe*9),o.wind.value.x+=(Ge.vx*.05*Ce-o.wind.value.x*1.2)*xe,o.wind.value.y+=(-Ge.vy*.05*Ce-o.wind.value.y*1.2)*xe}return{S:r,u:o,glass:H,GLASS:Ie,M:Ge,wave:Qe,bake:c,head:Re,plate:l,dust:xe=>{Be.material.uniforms.scale.value=xe},nudge(xe){Re.vp+=xe},tick(xe,X){let se=X.life;$e+=xe;for(let mt=Math.max(1,Math.ceil(xe/.0085)),O=0;O<mt;O++)Ct(xe/mt,X);let ae=o.eye.value;h.forEach((mt,O)=>{let bt=mt.z+mt.lift,gt=(ae.z-bt)/ae.z;for(let At=0;At<4;At++){let Ve=fs+f[O*8+At*2]*nr+mt.x,Pt=f[O*8+At*2+1]*2-1;u[O*12+At*3]=ae.x+(Ve-ae.x)*gt,u[O*12+At*3+1]=ae.y+(Pt-ae.y)*gt,u[O*12+At*3+2]=bt,A[O*8+At*2]=mt.l,A[O*8+At*2+1]=Rs(mt.v*1.6,-1,1)}}),m.attributes.position.needsUpdate=m.attributes.lit.needsUpdate=!0,o.turn.value.set(Re.yaw,Re.pitch,Re.roll);let Ce=.5-.5*Math.cos($e*2*Math.PI/4.6);o.air.value.set(se*.0035*Ce,se*.0075*Ce),o.life.value=se,o.time.value=$e;let Te=$e*2*Math.PI/88,dt=Ge.near*X.calm*Rs((Ge.x-600)/900,-1,1),je=Ge.near*X.calm*Rs((Ge.y-330)/700,-1,1);o.sunAt.value.set(sh(905)+.05*Math.sin(Te*.7)*se,gf(312)+.07*Math.sin(Te)*se,.19);let at=o.sun.value,Le=Math.min(1,xe*2.2);at.x+=(.62+se*(.3*Math.sin(Te*2.3)+.75*dt)-at.x)*Le,at.y+=(.42+se*(.22*Math.sin(Te*1.7+.6)-.45*je)-at.y)*Le,at.z=.66},rest(){$e=0,h.forEach(xe=>{xe.x=xe.v=xe.l=xe.lift=0});for(let xe in Re)Re[xe]=0;st.length=0},busy:()=>st.length>0}}var Ia=["engineer","researcher","powerlifter"],Lr=(i,e,t)=>i+(e-i)*t,En=(i,e,t)=>new F(i,e,t),Zi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bn=(i,e,t)=>{let n=Zi((t-i)/(e-i));return n*n*(3-2*n)},rh=0,Bm=0,Nm=i=>(i-rh>.25&&(Bm+=i-rh-.016),rh=Math.max(rh,i),i-Bm),ds=()=>Nm(performance.now()/1e3),ay=(i,e,t,n,s,r)=>{let a=r*r*r,o=a*r,l=o*r;return i+e*s*(r-6*a+8*o-3*l)+(t-i)*(10*a-15*o+6*l)+n*s*(-4*a+7*o-3*l)},oy=(i,e,t,n,s)=>{let r=1-s;return i.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(n,s*s*s)},ah=(i,e)=>new yn().setFromRotationMatrix(new Wt().lookAt(i,e,En(0,1,0))),ly=En(1,1,1),vf=2,Is=.6,Lm=(i,e)=>[(590+i/5-571)/256,(256-(140+e/5))/256],cy=[[[340,270],[420,253],[500,261],[566,288],[586,314],[560,365],[510,430],[455,472],[390,488],[325,478],[303,440],[306,360],[320,295]],[[650,326],[662,290],[700,256],[760,238],[810,240],[818,262],[795,330],[760,395],[715,442],[674,458],[656,420],[645,370]]],hy=1.75,uy=7e6,Af=[1,.82,.66,.52],fy=2,Fm={wide:.48,tall:.6},xf=900/620,_f=[[0,"#FFC46B"],[24,"#FFF3E6"],[7,"#FF7A33"],[13,"#F0357F"],[26,"#C42848"],[4,"#FF5C4D"],[20,"#FFC46B"],[10,"#FFF3E6"],[29,"#F0357F"],[16,"#FF7A33"]],lh=100/_f.length,dy="linear-gradient("+_f.map(([,i],e)=>`${i} ${e*lh}% ${(e+1)*lh}%`).join()+")",oh=(i,e)=>({opacity:1,clipPath:`polygon(${_f.flatMap(([t],n)=>[`${i+t}% ${n*lh}%`,`${i+t}% ${(n+1)*lh+.1}%`]).join()},${e}% 100%,${e}% 0%)`});async function W2(i){let e=new Uc({canvas:i.canvas,antialias:!0,powerPreference:"high-performance"}),t={};try{return await py(e,t,i)}catch(n){throw t.kill?.(),e.getContext().isContextLost()||e.forceContextLoss(),n}}async function py(i,e,{canvas:t,veil:n,hub:s,nodes:r,base:a,still:o,fine:l,onLost:c,first:h}){let d=new AbortController,u=(D,te,Q)=>D.addEventListener(te,Q,{signal:d.signal}),f=!1,g=!1,A=0,p=()=>{},m=()=>n.getAnimations().forEach(D=>D.cancel()),M=e.kill=()=>{f||(f=!0,A++,d.abort(),m(),p(),i.dispose())};u(t,"webglcontextlost",()=>{M(),g&&c()});let E=async D=>{let te=await new vo().loadAsync(a+D+".webp"+(D==="portrait"?"":"?v=4898a8a4"));return/-[mz]$/.test(D)||(te.colorSpace=mn),te.anisotropy=8,te},[_,R,b,...v]=await Promise.all(["portrait","portrait-m","portrait-z",...mf].map(E)),x=async()=>{if(await new Promise(D=>setTimeout(D,0)),f)throw new Error("WebGL context lost while loading")};await x();let N=Object.fromEntries(mf.map((D,te)=>[D,v[te]])),P=1,L=1,z=1,W=()=>P<=860,y=new Yn(35,1,.01,500),G=new Yn(35,1,.01,500),q=new ke,K=new di;K.background=new Et(Br.paper),K.fog=new $a(Br.paper,8,30);let fe=(D,te,Q=4)=>{let tt=new Pn(D,te,{samples:Q});return tt.texture.colorSpace=mn,tt},ee=fe(900,620),he=fe(4,4,2),ge=Object.fromEntries(Ia.map(D=>{let te=fe(4,4),Q=te.texture;return Q.generateMipmaps=!0,Q.minFilter=ti,[D,te]})),Be={};for(let[D,te]of Cm(N))Be[D]=te(),K.add(Be[D].g),await x();for(let D of[_,R,...v])i.initTexture(D),await x();let nt=cy.map(D=>new pr([...D,D[0]].map(te=>new ke(...Lm(...te)))).getPoints(60)),H=Im({tex:_,mask:R,relief:b.image,shapes:nt,paper:Br.paper}),Ie=H.S;H.bake(i);let Ge=H.glass.map(({geo:D,box:[te,Q,tt,Je]},Ht)=>{let ht=Q-te,Dt=Je-tt,rn=new Tt({transparent:!0,side:fn,uniforms:{...H.u,A:{value:null},B:{value:null},mixv:{value:0},on:{value:0},gleam:{value:-9},ex:{value:new ke(1,1)},gain:{value:0},side:{value:Ht?.42:0},shift:{value:new ke},flown:{value:0},map:{value:he.texture},pre:{value:ee.texture},go:{value:0},bb:{value:new Rt(te-ht*.02,tt-Dt*.02,ht*1.04,Dt*1.04)},res:{value:new ke(1,1)},thru:{value:0},a:{value:new Rt},b:{value:new Rt},f:{value:new Rt(1,1,1,1)}},vertexShader:H.GLASS,fragmentShader:`varying vec2 p;varying vec3 r,w;uniform sampler2D A,B,map,pre,t;uniform vec4 bb,a,b,f;uniform vec2 res,shift,ex;uniform vec3 sun;uniform float mixv,on,gain,side,flown,go,thru,life,gleam;
      // a room behind dark glass is never brighter than the sunlit skin beside it; on the flight it comes up to its own light
      vec3 tone(vec3 c,float e){ c*=mix(e,1.,flown); float l=dot(c,vec3(.3,.6,.1)); return mix(mix(vec3(l),c,1.25)/(1.+max(0.,l-.34)*1.3),c,flown); }
      float h(float n){return fract(sin(n*91.7+13.1)*4375.5);}
      vec3 seen(vec2 q){ vec2 d=q-b.xy, uv=clamp((q-bb.xy)/bb.zw+shift,.004,.996); float row=h(floor(p.y*52.)), e=smoothstep(0.,.35,mixv*1.35-row), g=smoothstep(0.,.35,go*1.35-row); vec3 c=vec3(0.);
        if(g<1.){ if(e<1.) c+=tone(texture2D(A,uv).rgb,ex.x)*(1.-e); if(e>0.) c+=tone(texture2D(B,uv).rgb,ex.y)*e; }
        if(g>0.){ float s=smoothstep(0.,.14,thru*1.14-row); vec3 z=vec3(0.); if(s<1.) z+=texture2D(pre,(a.xy+d*f.xy-bb.xy)/bb.zw+shift*(1.-thru)).rgb*(1.-s); z=tone(z,ex.y); if(s>0.) z+=texture2D(map,(gl_FragCoord.xy+(a.zw+d*f.zw-p)*b.zw)/res).rgb*s; c=mix(c,z,g); } return c; }
      void main(){ vec2 n=r.xy; float q=r.z; vec3 glass=texture2D(t,vec2((p.x-(${fs.toFixed(5)}))/${nr.toFixed(3)},p.y/2.+.5)).rgb, V=normalize(cameraPosition-w);
        vec2 lean=V.xy/max(.25,V.z); float wall=smoothstep(.985,1.015,q-dot(n,lean)*.17); vec2 bend=-n*bb.zw*(.055*pow(q,8.)+wall*.20);
        float split=.14*(1.-wall*.85); vec3 room=vec3(seen(p+bend*(1.-split)).r,seen(p+bend).g,seen(p+bend*(1.+split)).b);
        float x=clamp((p.x-bb.x)/bb.z*.72+(bb.y+bb.w-p.y)/bb.w*.28,0.,1.), open=smoothstep(0.,.32,on*1.32-x), front=(on*1.32-x-.10)/.13; // the sun slides across the black glass and the room wakes behind it
        vec3 dim=glass*.85+room*vec3(.062,.036,.052), awake=room*1.04+glass*.10, c=mix(glass,mix(dim,awake,open),gain);
        c*=1.-gain*open*.60*smoothstep(.74,1.,q)*clamp(n.y*.75+.42,0.,1.)*(1.-.5*flown); // the frame's shadow on the glass
        // what the glass mirrors: the low sun as a streak, a soft sky; the surface is a little domed
        vec3 N=normalize(vec3(n*q*q*.30+vec2(side*.55,.02),1.)), L=normalize(sun), O=reflect(-V,N); float s=max(0.,dot(O,normalize(L+vec3(-.25,.05,.55)))), fr=pow(1.-max(0.,dot(N,V)),3.);
        c+=life*(vec3(1.,.86,.70)*(pow(s,420.)*1.3+pow(s,60.)*(.035+.11*open))+vec3(1.,.45,.62)*(fr*.35+smoothstep(.10,.55,O.y)*.05)*(.12+.40*open));
        float st=exp(-pow((x-gleam)/.085,2.))+.35*exp(-pow((x-gleam+.20)/.03,2.))+1.1*exp(-front*front)*on*(1.-on)*4.*(1.-flown); c+=life*mix(vec3(1.,.42,.16),vec3(1.,.86,.62),min(1.,st))*st*.72*(.55+.45*(1.-q*q));
        c=mix(c,c*vec3(1.,.74,.76)+vec3(.20,.07,.08),wall*.7*gain); // the side wall
        float line=smoothstep(.945,.972,q)*(1.-smoothstep(.985,1.,q)); c+=gain*line*vec3(1.,.72,.62)*(.10+.75*pow(max(0.,dot(n,normalize(L.xy))),3.))*(.30+.70*open);
        gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),Xt=new zt(D,rn);return Xt.frustumCulled=!1,Xt.renderOrder=2,Ie.add(Xt),rn}),st=new di,Re=new zt(new Kt(2,2),new Tt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},rim:{value:0},tear:{value:0},asp:{value:1}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float k,rim,asp,tear;float h(float n){return fract(sin(n*91.7+3.1)*4375.5);}void main(){ float row=floor(v.y*17.+3.*h(floor(v.y*5.))), g=h(row+floor(tear*3.)*7.); if(tear>0.&&g>.45&&abs(v.x)>1.-tear*.42*(g-.45)/.55-.05*tear*sign(v.x)*h(row+9.)){ float c=h(row*1.7)*4.; vec3 b=c<1.?vec3(.92,.036,.21):c<2.?vec3(1.,.195,.033):c<3.?vec3(1.,.55,.147):vec3(.10,.012,.045); gl_FragColor=vec4(b,1.);
#include <colorspace_fragment>
 return; } float d=length(v*vec2(.86,1.)), s=(v.x*.8+v.y*.6-(1.-rim)*2.6+1.1)/.42, streak=exp(-s*s), a=k*(.35+.65*streak)+rim*smoothstep(.95,1.45,d)*.45; gl_FragColor=vec4(mix(vec3(1.,.62,.50),vec3(1.,.95,.86),streak),clamp(a,0.,1.));
#include <colorspace_fragment>
}`}));Re.frustumCulled=!1,st.add(Re);let $e=En(...Lm(440,372),0),it=null,Qe="engineer",Ct=null,xe=null,X=0,se=0,ae=0,Ce=0,Te=0,dt=0,je=0,at=1,Le=ds(),mt=0,O=null,bt=-9,gt=4,At=ds(),Ve=!1,Pt=0,ot=null,vt=null,C=1,w=0,ie=0,Pe=0,_e=null,Xe=0,Ze={engineer:.95,researcher:.36,powerlifter:.5},ve=[.15,.23],ue=[0,1].map(()=>({cur:"engineer",next:null,k:0,on:0})),Fe={engineer:0,researcher:11,powerlifter:0},U=!1,ye=0,le="engineer",qe=0,Ne=0,De=null,pt=0,Nt=0,Ee={in:0,inV:0,back:0,backV:0},rt={x:0,y:0,sx:0,sy:0},Bt=D=>{let te=W()?Be[D].phone:Be[D].cam,Q=En(...te[0]),tt=En(...te[1]),Je=P*.47/L,Ht=Be[D].fit,ht=!W()&&Ht>Je?Math.min(Be[D].wide||90,360/Math.PI*Math.atan(Math.tan(te[2]*Math.PI/360)*Ht/Je)):te[2];return{pos:Q,q:ah(Q,tt),fov:ht}},He=()=>{gt=4,At=ds()},T=D=>{for(let te of Ia)Be[te].g.visible=te===D};function me(){T(it||Qe),He()}p=()=>{let D=O;O=null,D?.()};let ne=()=>Ct||xe,Ue=()=>{let D=se!==X?Math.min(1,Math.sqrt(21e5/(q.x*q.y))):0;he.setSize(Math.max(4,Math.round(q.x*D)),Math.max(4,Math.round(q.y*D)))};function ft(){se=X,bt=ds();let D=Ce;Ce=0,o||(se?Ee.inV+=D*vf*.5/(1-Is):(Ee.backV-=D*9,H.wave(.75),H.nudge(-.1))),!se&&it&&(Fe[it]=Math.max(0,ds()-Le),le=it,qe=Ne,De=null,ue.forEach(te=>{te.cur=it,te.next=null,te.k=0}),Qe=it,it=null),Ue(),me(),p()}function Me(D){it=D,D&&(Qe=D),X=D?1:0,Ce=0,Pe=D?1:0,Ee.in=Ee.inV=Ee.back=Ee.backV=0,Le=bt=ds(),se=X,se||(it=null),Ue(),me(),p()}function kt(D,te){return p(),X=D,ae=se,Te=D&&!se?.16:Ce,dt=D?.34:-.42,je=ds(),at=te,o||se===D?(ft(),Promise.resolve()):(D&&H.wave(-.55),Ue(),He(),new Promise(Q=>{O=Q}))}let ct={async open(D){let te=++A;if(m(),!(!V&&(await Promise.race([re,new Promise(Q=>setTimeout(Q,1200))]),te!==A||f)))return it!==D&&(Le=ds(),Pe=0),it=Qe=D,me(),kt(1,mt++?1.45:2)},close(){return A++,m(),it?kt(0,1.25):Promise.resolve()},set(D){A++,m(),Me(D)},async swap(D,te){let Q=++A;if(m(),o){Me(D),te();return}n.style.background=dy;try{await n.animate([oh(-30,-40),oh(100,-40)],{duration:230,easing:"cubic-bezier(.45,0,.7,1)",fill:"forwards"}).finished}catch{return}Q!==A||f||(m(),Me(D),te(),n.animate([oh(-30,140),oh(100,140)],{duration:300,easing:"cubic-bezier(.3,0,.5,1)"}))},cancel(){A++,m()},still(D){o=D,D&&(rt.x=rt.y=rt.sx=rt.sy=0,H.rest(),Pt=0,w=ie=0,Ee.in=Ee.inV=Ee.back=Ee.backV=0,se!==X&&Me(X?it:null)),He()},rest(D){Ve&&!D&&He(),Ve=D},flying:()=>se!==X,skip(){se!==X&&(je=-99)},state:()=>({area:it,shown:Qe,p:se,target:X,ratio:z,q:St,warm:V,cover:S,world:it||(ne()===Qe?Qe:null),eyes:ue.map(D=>D.next||D.cur),life:Pt,portal:[he.width,he.height]}),freeze(D){se=X=ae=D,Pe=1,He()}},et=En(0,0,4),xt=En(0,0,4);function Ut(D){let te=P/L,Q=W()?En(.16,.13,0):En(.06,.28,0);et.copy(Q);let tt=Math.min(P/1.22,L*.3447,L>520?(L*.5-172)/.81:1e9);et.z=W()?L/2/Math.tan(35*Math.PI/360)/tt:3.98,H.u.eye.value.copy(et),xt.copy(et);let Je=1-Math.exp(-D*4);rt.sx+=(rt.x-rt.sx)*Je,rt.sy+=(rt.y-rt.sy)*Je;let Ht=(Yt,en,dn,Xn,Ni)=>{for(let Zt=0,an=Math.max(1,Math.ceil(D/.01)),pn=D/an;Zt<an;Zt++)en+=((dn-Yt)*Xn*Xn-2*Ni*Xn*en)*pn,Yt+=en*pn;return[Yt,en]};[w,ie]=Ht(w,ie,!it&&!o&&(ne()||_e!==null)?1:0,5.2,.72),[Ee.in,Ee.inV]=Ht(Ee.in,Ee.inV,0,7.5,.52),[Ee.back,Ee.backV]=Ht(Ee.back,Ee.backV,0,6.8,.5);let ht=1-bn(0,.3,se);xt.x+=(rt.sx*.2+Pt*.03*Math.sin(ye*.27))*ht,xt.y-=(rt.sy*.1+Pt*.016*Math.sin(ye*.21+1))*ht,xt.lerp($e,w*.05),xt.z+=Ee.back;let Dt=Zi(se),rn=ah(xt,Q.clone().lerp($e,w*.05)),Xt=xt,_t=rn,tn=35,yt=!1,Qt=0;if(it&&Dt>0){let Yt=Bt(it);if(Dt<Is){let en=Dt/Is,dn=.8*en+.2*en**6;Xt=oy(xt,En(Lr(xt.x,$e.x,.55)-.55,$e.y-.36,Lr(xt.z,0,.52)),$e.clone().add(En(-.03,-.01,.62)),$e.clone().setZ(.012),dn);let Xn=ah(Xt,$e.clone().setZ(Math.min(-.02,Xt.z-.6)).lerp($e,1-bn(.55,.95,dn)));_t=rn.clone().slerp(Xn,bn(0,.55,dn)).slerp(new yn,bn(.62,1,dn)),_t.multiply(new yn().setFromAxisAngle(En(0,0,1),-.075*Math.sin(Math.PI*bn(.05,1,dn)))),tn=Lr(35,Yt.fov,bn(.15,1,dn))}else{let en=(Dt-Is)/(1-Is),dn=.8,Xn=.5,Ni=en*(dn+en*(3-2*dn-Xn+en*(dn+Xn-2)));Xt=Yt.pos.clone().add(En(0,-.35*Ee.in,vf*(1-Ni)-Ee.in).applyQuaternion(Yt.q)),_t=Yt.q.clone().multiply(new yn().setFromAxisAngle(En(1,0,0),-.05*Ee.in)),tn=Yt.fov+Math.sin(Math.PI*en)*(W()?3:9),yt=!0,Qt=bn(.2,1,en)}l&&!o&&yt&&(Xt=Xt.clone().add(En(rt.sx*.22,-rt.sy*.1,0).multiplyScalar(bn(.9,1,Dt)).applyQuaternion(_t)))}return y.position.copy(Xt),y.quaternion.copy(_t),y.fov=tn,y.aspect=te,y.near=yt?.15:.004,Qt>0?W()?y.setViewOffset(P,L,0,L*.27*Qt,P,L):y.setViewOffset(P,L,P*.255*Qt,0,P,L):y.clearViewOffset(),y.updateProjectionMatrix(),y.updateMatrixWorld(!0),{e:Dt,inside:yt}}let qt=D=>{K.background.set(D.bg),K.fog.color.set(D.bg),[K.fog.near,K.fog.far]=D.fog||[50,90]},Lt=(D,te)=>{i.setRenderTarget(D),i.render(K,te),i.setRenderTarget(null)};function k(D,te=1){let Q=1.7*te,tt=Zi((y.position.x-et.x)*Q,-.7,.7),Je=Zi((y.position.y-et.y)*Q,-.35,.35);G.clearViewOffset(),G.position.set(...D.pre[0]),G.position.x+=tt,G.position.y+=Je,G.quaternion.copy(ah(G.position,En(...D.pre[1]))),G.fov=D.pre[2],G.aspect=xf,G.near=.15,G.updateProjectionMatrix(),G.updateMatrixWorld(!0)}function de(D,te){let Q=Be[D];T(D),Q.small=!1,Q.span=1,Q.tick(o?6:te,9,o?Q.pose:D==="powerlifter"&&!U?0:Fe[D]),qt(Q),k(Q),Lt(ge[D],G)}function Ae(D,te){Ne+=D,te!==De&&(De=te,pt=Ne),it||(te&&te!==le?(le=te,qe=Ne):!te&&!o&&_e===null&&Ne-qe>9&&!ue[1].next&&(le=Ia[(Ia.indexOf(le)+1)%3],qe=Ne)),ue.forEach((Q,tt)=>{let Je=Ne-pt>=ve[tt];Q.next?(Q.k+=D/(te?.34:.95),Q.k>=1&&(Q.cur=Q.next,Q.next=null,Q.k=0)):!it&&Q.cur!==le&&(o||Ne-qe>=(te?ve[tt]:tt*.3))&&(o?Q.cur=le:(Q.next=le,Q.k=0));let Ht=it||te&&(Je||o)||_e===tt?1:0,ht=Ht-Q.on,Dt=D/(it?.3:Ht?.46:.75);Q.on=o||Math.abs(ht)<=Dt?Ht:Q.on+Math.sign(ht)*Dt})}let $=0,be=0,We=0,Oe=0,lt=0,wt=0,St=0,S=0,B=D=>{St=Zi(D,0,Af.length-1),Ia.forEach(te=>Be[te].lite(St>=fy)),J()};function Z(D){if(f||(requestAnimationFrame(Z),document.hidden||!t.clientWidth))return;(t.clientWidth!==P||t.clientHeight!==L)&&J();let te=se!==X;if(Ve&&!te||o&&gt<=0)return;let Q=D?Nm(D/1e3):ds();vt??=Q;let tt=ne(),Je=!te&&Q-At>2.5&&!H.busy();if(!it&&C<=0&&Je&&gt<=0)return;let Ht=it?Je&&Q-Le>4&&!Be[it].smooth:Je&&!tt;if(Q-$<(Ht?.03:.007))return;let ht=Q-$,Dt=Math.min(.05,ht);if($=Q,gt--,wt++,!Ht&&ht<.12&&Q-vt>2){if(be+=ht,++We>=(te?24:60)){let Ft=be/We;be=We=0,Ft>(te?.026:.022)?(Oe=0,St<Af.length-1&&B(St+1)):St&&!te&&Ft<.0175&&++Oe>=10&&lt<2&&(lt++,Oe=0,B(St-1))}}else be=We=0;if(te){let Ft=at?Zi((Q-je)/at):1,Nn=se;se=ay(ae,Te,X,dt,at,Ft),ht>0&&(Ce=(se-Nn)/ht),Ft>=1?(Ce=dt,ft()):X&&Ft>.84&&p()}C=Zi(C+(Q-At>60&&!it?-Dt/3:Dt*2));let rn=Dt*C;if(ye+=rn,!o&&!it){ot??=Q;let Ft=Pt;Pt=bn(.25,2.2,Q-ot),!Ft&&Pt&&H.wave(1.35,[400,300])}Ae(Dt,tt),Pe=Zi(Pe+Dt/.42*(it?1:-1)),o&&(Pe=it?1:0);let Xt=it||Qe,_t=Be[Xt],tn=o?6:Math.max(0,Q-Le);it&&(T(Xt),_t.small=W(),_t.span=W()?1:.47,_t.tick(o?6:Q,o?9:tn-(_t.arrive||0),o?_t.pose:tn));let{e:yt,inside:Qt}=Ut(Dt);it&&qt(_t),(it||s.style.opacity)&&(s.style.opacity=it?1-bn(.02,.17,yt):"",s.style.setProperty("--go",it?bn(0,.22,yt).toFixed(3):0));let Yt=(yt-Is)/.05,en=it&&!o&&te?Math.exp(-Yt*Yt):0,dn=it&&!o&&Qt?1-bn(0,.1,yt-Is):0;Nt=it&&!o&&te?Math.max(0,1-Math.abs(yt-Is)/.055):0,Re.material.uniforms.tear.value=Nt,H.u.tear.value.set(Nt,q.x,q.y),Re.material.uniforms.k.value=en*.38,Re.material.uniforms.rim.value=Qt?dn:1,Re.material.uniforms.asp.value=P/L;let Xn=()=>{en<.004&&dn<.004&&!Nt||(i.autoClear=!1,i.render(st,y),i.autoClear=!0)};if(H.M.near+=((o||!H.M.on?0:Q-At<1.6?1:.35)-H.M.near)*(1-Math.exp(-Dt*2.6)),Qt||H.tick(rn,{calm:1-bn(0,.25,yt),flight:it?bn(.05,.9,yt/Is):0,life:o?0:Pt}),Qt){if(S=te?0:o?1:bn(.45,1.05,Q-bt),S){let Ft=W();if(i.setScissor(0,0,Ft?P:P*Lr(1,Fm.wide,S),L),Ft){let Nn=L*Lr(1,Fm.tall,S);i.setScissor(0,L-Nn,P,Nn)}}i.setScissorTest(S>0),i.render(K,y),i.setScissorTest(!1),Xn();return}let Ni=[...new Set(ue.flatMap(Ft=>[Ft.cur,Ft.next]))].filter(Boolean),Zt=null,an=null;Pe<1&&Ni.forEach((Ft,Nn)=>{o||(Fe[Ft]+=rn),(o||gt>0||te||(wt+Nn)%(Math.max(Ni.length,2)*(St?2:1))===0)&&de(Ft,Q)}),it&&(T(Xt),qt(_t),Pe<1&&Xt!=="powerlifter"&&_t.tick(o?6:Q,o?9:tn-(_t.arrive||0),o?_t.pose:tn),k(_t,1-bn(.05,.3,yt)),yt<.52&&Lt(ee,G),an=[0,.4].map(Ft=>En(..._t.pre[1]).add(En(0,Ft,0))),Zt=an.map(Ft=>Ft.clone().project(G)));let pn=it?bn(.35,.52,yt):0;if(pn>0){let Ft=Bt(it);new Wt().compose(Ft.pos.clone().add(En(0,0,vf).applyQuaternion(Ft.q)),Ft.q,ly).multiply(new Wt().makeTranslation(-$e.x,-$e.y,-$e.z)).multiply(y.matrixWorld).decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.copy(y.projectionMatrix),G.projectionMatrixInverse.copy(y.projectionMatrixInverse),G.updateMatrixWorld(!0),Lt(he,G);let un=$e.clone().project(y),Ui=$e.clone().add(En(.01,0,0)).project(y).sub(un).x*100,Bs=$e.clone().add(En(0,.01,0)).project(y).sub(un).y*100,[Vo,Um]=an.map(Fr=>{let Oi=Fr.clone().project(G);return[$e.x+(Oi.x-un.x)/Ui,$e.y+(Oi.y-un.y)/Bs]});Ge.forEach(({uniforms:Fr})=>{let Oi=Fr.bb.value,[yf,ch,Om]=[Oi.x+(Zt[0].x+1)/2*Oi.z,Oi.y+(Zt[0].y+1)/2*Oi.w,Oi.y+(Zt[1].y+1)/2*Oi.w],hh=Om-ch,uh=Um[1]-Vo[1],Ho=hh**(1-pn)*uh**pn,Mf=Oi.z/Oi.w/xf;Fr.a.value.set(yf,ch,...Vo),Fr.b.value.set(Lr(yf,Vo[0],pn),Lr(ch,Vo[1],pn),Ui*q.x/2,Bs*q.y/2),Fr.f.value.set(hh/Ho*Mf**pn,hh/Ho,uh/Ho*Mf**(pn-1),uh/Ho)})}else Ge.forEach(({uniforms:Ft})=>{Ft.a.value.set(0,0,0,0),Ft.b.value.set(0,0,0,0),Ft.f.value.set(1,1,1,1)});Ge.forEach(({uniforms:Ft},Nn)=>{let un=ue[Nn];Ft.A.value=ge[un.cur].texture,Ft.B.value=ge[un.next||un.cur].texture,Ft.mixv.value=un.k,Ft.on.value=un.on,Ft.gain.value=o?un.on:bn(.15,.8,it?1:Pt),Ft.ex.value.set(Ze[un.cur],Ze[it||un.next||un.cur]);{let Ui=ot===null?-1:Q-ot-1.05-Nn*.1;Ft.gleam.value=o||it||Ui<0?-9:-.25+Ui%13/.72}Ft.go.value=Pe,Ft.thru.value=pn,Ft.flown.value=bn(.1,.5,yt),Ft.shift.value.x=(Nn?-.03:.03)*(1-bn(.05,.3,yt))});let ir=bn(.24,.56,yt);H.u.smear.value.set(($e.x-fs)/nr,$e.y/2+.5,te?Math.min(.16,Math.abs(Ce)*ir*.13):0),H.dust(q.y/2/Math.tan(y.fov*Math.PI/360)),i.render(Ie,y),Xn()}function J(){P=t.clientWidth||innerWidth,L=t.clientHeight||innerHeight;let D=Math.min(devicePixelRatio,hy,Math.sqrt(uy/(P*L)));z=Math.max(Math.min(D,.75),D*Af[St]),i.setPixelRatio(z),i.setSize(P,L,!1),i.getDrawingBufferSize(q),Ue();let te=(W()?Math.min(P/1.22,L*.3447):L*.3984)*z,Q=Math.round(Zi(te*.24*2.2,160,600));for(let tt of Ia)ge[tt].setSize(Q,Math.round(Q/xf));Ge.forEach(tt=>tt.uniforms.res.value.copy(q)),He()}J();let Y=D=>{let te=Math.tan(35*Math.PI/360)*et.z,Q=t.getBoundingClientRect();return new ke(et.x+((D.clientX-Q.left)/P*2-1)*te*P/L,et.y-((D.clientY-Q.top)/L*2-1)*te)},oe=D=>{let te=nt.findIndex(Q=>{let tt=!1;for(let Je=0,Ht=Q.length-1;Je<Q.length;Ht=Je++)Q[Je].y>D.y!=Q[Ht].y>D.y&&D.x<(Q[Ht].x-Q[Je].x)*(D.y-Q[Je].y)/(Q[Ht].y-Q[Je].y)+Q[Je].x&&(tt=!tt);return tt});return te<0?null:te},pe=D=>ue[D].next||ue[D].cur,ce=D=>{if(D===_e)return;_e=D,s.style.cursor=D===null?"":"pointer";let te=D===null?null:pe(D);r.forEach(Q=>{let tt=Q.dataset.area===te;tt!==Q.classList.contains("wake")&&(Q.classList.toggle("wake",tt),Q.dispatchEvent(new CustomEvent("lens",{detail:tt})))}),He()};if(u(s,"click",D=>{if(it||se!==X||D.target.closest("a"))return;let te=Y(D),Q=oe(te);if(Q!==null){let tt=pe(Q);ce(null),location.hash=tt}else o||(H.wave(.8,[(te.x-fs)*Ds,(1-te.y)*Ds]),He())}),r.forEach(D=>{let te=D.dataset.area,Q=()=>{D.matches(":focus-visible")&&(xe=te),He()};u(D,"pointerenter",()=>{Ct=te,He()}),u(D,"pointerleave",()=>{Ct===te&&(Ct=null),He()}),u(D,"focus",Q),u(D,"blur",()=>{xe===te&&(xe=null),He()}),l&&D.matches(":hover")&&(Ct=te),D===document.activeElement&&Q()}),l){let D=null;u(window,"pointermove",te=>{if(it||se!==X)D=null,ce(null);else{let Q=Y(te),tt=H.M,Je=te.target.closest?.("a");ce(Je?null:oe(Q)),D&&!o&&(tt.vx=Zi(tt.vx+(Q.x-D.x)*5,-1.4,1.4),tt.vy=Zi(tt.vy+(Q.y-D.y)*-5,-1.4,1.4)),D=Q,tt.on=!Je,tt.x=(Q.x-fs)*Ds,tt.y=(1-Q.y)*Ds}o||(rt.x=te.clientX/innerWidth*2-1,rt.y=te.clientY/innerHeight*2-1,At=ds())}),u(document.documentElement,"pointerleave",()=>{D=null,rt.x=rt.y=0,H.M.on=!1,ce(null)})}let Se=async(D,...te)=>{i.setRenderTarget(D);let Q=te.map(tt=>i.compileAsync(tt,y));if(i.setRenderTarget(null),await Promise.all(Q),f)throw new Error("WebGL context lost while compiling")},Ye=()=>Se(null,Ie,st),I=()=>Se(ge.engineer,K),j=()=>Se(null,K),V=!1;h?await j():(await Ye(),await I());let re=(async()=>{h?(await Ye(),await I()):await j(),V=!0})().catch(()=>{});me(),Z(),g=!0;let we=()=>new Promise(D=>(window.requestIdleCallback||(te=>setTimeout(te,60)))(D)),ze=Be.powerlifter;return(async()=>{await we();let D={};await Promise.all(ze.later.map(async te=>{D[te]=await E(te)}));for(let te in D){do await we();while(se!==X&&!f);if(f)return;i.initTexture(D[te])}ze.arrived(D),await I(),await j(),U=!0,Fe.powerlifter=0,He()})().catch(D=>console.warn("The gym story is off:",D?.message||"a picture did not load")),ct}export{W2 as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
