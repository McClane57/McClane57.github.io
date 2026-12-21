var Kf=0,kh=1,jf=2;var go=1,ed=2,aa=3,Ws=0,qn=1,ln=2,mr=0,oa=1,la=2,Gh=3,Vh=4,gr=5;var vr=100,td=101,nd=102,Wl=103,id=104,sd=200,ys=201,rd=202,ad=203,Hh=204,vo=205,od=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,pl=0,ml=1,gl=2,Zr=3,vl=4,Al=5,xl=6,_l=7,Wh=0,gd=1,vd=2,es=0,Xh=1,Qh=2,qh=3,Yh=4,Zh=5,Jh=6,$h=7;var Kh=300,Ar=301,ca=302,Xl=303,Ql=304,Os=1e3,Yi=1001,ar=1002,Bn=1003,Ad=1004;var Ao=1005;var Mn=1006,ql=1007;var Yn=1008;var mi=1009,jh=1010,eu=1011,ha=1012,Yl=1013,gi=1014,Si=1015,Oi=1016,Zl=1017,Jl=1018,xr=1020,tu=35902,nu=35899,iu=1021,su=1022,zi=1023,gs=1026,Ms=1027,ua=1028,$l=1029,Xs=1030,Kl=1031;var jl=1033,xo=33776,_o=33777,yo=33778,Mo=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,lc=37489,wo=37490,cc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,vc=37815,Ac=37816,xc=37817,_c=37818,yc=37819,Mc=37820,wc=37821,Sc=36492,bc=36494,Ec=36495,Tc=36283,Cc=36284,So=36285,Pc=36286;var Va=2300,yl=2301,ul=2302,Rh=2303,Dh=2400,Ih=2401,Bh=2402;var xd=3200;var ru=0,_d=1,ws="",cn="srgb",Ha="srgb-linear",Wa="linear",on="srgb";var fl=7680;var yd=519,Md=512,wd=513,Sd=514,bo=515,bd=516,Ed=517,au=518,ou=519,Td=35044,Qs=35048;var lu="300 es",Mi=2e3,Xa=2001;function Nm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=Jr("canvas");return i.style.display="block",i}var xf={},$r=null;function cu(...i){let e="THREE."+i.shift();$r?$r("log",e,...i):console.log(e,...i)}function Pd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=Pd(i);let e="THREE."+i.shift();if($r)$r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function zt(...i){i=Pd(i);let e="THREE."+i.shift();if($r)$r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ua(...i){let e=i.join(" ");e in xf||(xf[e]=!0,Nt(...i))}function Rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dd={[pl]:pl,[gl]:xl,[vl]:vl,[Zr]:Al,[ml]:ml,[xl]:gl,[_l]:_l,[Al]:Zr},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=1234567,Oa=Math.PI/180,Kr=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function hu(i,e){return(i%e+e)%e}function Om(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zm(i,e,t){return i!==e?(t-i)/(e-i):0}function za(i,e,t){return(1-t)*i+t*e}function km(i,e,t,n){return za(i,e,1-Math.exp(-t*n))}function Gm(i,e=1){return e-Math.abs(hu(i,e*2)-e)}function Vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xm(i,e){return i+Math.random()*(e-i)}function Qm(i){return i*(.5-Math.random())}function qm(i){i!==void 0&&(_f=i);let e=_f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ym(i){return i*Oa}function Zm(i){return i*Kr}function Jm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $m(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Km(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(i,e){if(e.constructor===Float32Array)return i;let t=fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bd(i,e){if(e.constructor===Float32Array)return i;let t=fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fn={DEG2RAD:Oa,RAD2DEG:Kr,generateUUID:_r,clamp:$t,euclideanModulo:hu,mapLinear:Om,inverseLerp:zm,lerp:za,damp:km,pingpong:Gm,smoothstep:Vm,smootherstep:Hm,randInt:Wm,randFloat:Xm,randFloatSpread:Qm,seededRandom:qm,degToRad:Ym,radToDeg:Zm,isPowerOfTwo:Jm,ceilPowerOfTwo:$m,floorPowerOfTwo:uu,setQuaternionFromProperEuler:Km,normalize:Bd,denormalize:Id},Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],A=r[a+3];if(d!==A||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*A;p<0&&(u=-u,f=-f,g=-g,A=-A,p=-p);let m=1-o;if(p<.9995){let w=Math.acos(p),E=Math.sin(w);m=Math.sin(m*w)/E,o=Math.sin(o*w)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+A*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+A*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this.z=$t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this.z=$t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lh=new F,yf=new pn,kt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],A=s[0],p=s[3],m=s[6],w=s[1],E=s[4],_=s[7],b=s[2],S=s[5],v=s[8];return r[0]=a*A+o*w+l*b,r[3]=a*p+o*E+l*S,r[6]=a*m+o*_+l*v,r[1]=c*A+h*w+d*b,r[4]=c*p+h*E+d*S,r[7]=c*m+h*_+d*v,r[2]=u*A+f*w+g*b,r[5]=u*p+f*E+g*S,r[8]=u*m+f*_+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=d*A,e[1]=(s*c-h*n)*A,e[2]=(o*n-s*a)*A,e[3]=u*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=f*A,e[7]=(n*l-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(e,t)),this}rotate(e){return Ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return Ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ch=new kt,Mf=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){let i={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===on&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===on&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ha]:{primaries:e,whitePoint:n,transfer:Wa,toXYZ:Mf,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:on,toXYZ:Mf,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var nn=jm();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Br,Ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Br===void 0&&(Br=Jr("canvas")),Br.width=e.width,Br.height=e.height;let s=Br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e0=0,jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hh(s[a].image)):r.push(hh(s[a]))}else r=hh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var t0=0,uh=new F,Gn=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=Mn,a=Yn,o=zi,l=mi,c=i.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=_r(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Kh;Gn.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],A=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-A)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+A)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(f+1)/2,b=(m+1)/2,S=(h+u)/4,v=(d+A)/4,y=(g+p)/4;return E>_&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=v/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=y/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=v/r,s=y/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(d-A)*(d-A)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(d-A)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this.z=$t(this.z,e.z,t.z),this.w=$t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this.z=$t(this.z,e,t),this.w=$t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qa=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,A,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=A,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,A=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-A*c,t[9]=-o*l,t[2]=A-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,A=c*d;t[0]=u+A*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=A+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,A=c*d;t[0]=u-A*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=A-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,A=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+A,t[1]=l*d,t[5]=A*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=A-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-A*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+A,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=A*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n0,e,i0)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Is.crossVectors(n,ai),Is.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Is.crossVectors(n,ai)),Is.normalize(),ko.crossVectors(ai,Is),s[0]=Is.x,s[4]=ko.x,s[8]=ai.x,s[1]=Is.y,s[5]=ko.y,s[9]=ai.y,s[2]=Is.z,s[6]=ko.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],A=n[6],p=n[10],m=n[14],w=n[3],E=n[7],_=n[11],b=n[15],S=s[0],v=s[4],y=s[8],N=s[12],D=s[1],I=s[5],V=s[9],R=s[13],T=s[2],W=s[6],$=s[10],q=s[14],le=s[3],te=s[7],ae=s[11],ge=s[15];return r[0]=a*S+o*D+l*T+c*le,r[4]=a*v+o*I+l*W+c*te,r[8]=a*y+o*V+l*$+c*ae,r[12]=a*N+o*R+l*q+c*ge,r[1]=h*S+d*D+u*T+f*le,r[5]=h*v+d*I+u*W+f*te,r[9]=h*y+d*V+u*$+f*ae,r[13]=h*N+d*R+u*q+f*ge,r[2]=g*S+A*D+p*T+m*le,r[6]=g*v+A*I+p*W+m*te,r[10]=g*y+A*V+p*$+m*ae,r[14]=g*N+A*R+p*q+m*ge,r[3]=w*S+E*D+_*T+b*le,r[7]=w*v+E*I+_*W+b*te,r[11]=w*y+E*V+_*$+b*ae,r[15]=w*N+E*R+_*q+b*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],A=e[7],p=e[11],m=e[15],w=l*f-c*u,E=o*f-c*d,_=o*u-l*d,b=a*f-c*h,S=a*u-l*h,v=a*d-o*h;return t*(A*w-p*E+m*_)-n*(g*w-p*b+m*S)+s*(g*E-A*b+m*v)-r*(g*_-A*S+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],A=e[13],p=e[14],m=e[15],w=t*o-n*a,E=t*l-s*a,_=t*c-r*a,b=n*l-s*o,S=n*c-r*o,v=s*c-r*l,y=h*A-d*g,N=h*p-u*g,D=h*m-f*g,I=d*p-u*A,V=d*m-f*A,R=u*m-f*p,T=w*R-E*V+_*I+b*D-S*N+v*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/T;return e[0]=(o*R-l*V+c*I)*W,e[1]=(s*V-n*R-r*I)*W,e[2]=(A*v-p*S+m*b)*W,e[3]=(u*S-d*v-f*b)*W,e[4]=(l*D-a*R-c*N)*W,e[5]=(t*R-s*D+r*N)*W,e[6]=(p*_-g*v-m*E)*W,e[7]=(h*v-u*_+f*E)*W,e[8]=(a*V-o*D+c*y)*W,e[9]=(n*D-t*V-r*y)*W,e[10]=(g*S-A*_+m*w)*W,e[11]=(d*_-h*S-f*w)*W,e[12]=(o*N-a*I-l*y)*W,e[13]=(t*I-n*N+s*y)*W,e[14]=(A*E-g*b-p*w)*W,e[15]=(h*b-d*E+u*w)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,A=a*h,p=a*d,m=o*d,w=l*c,E=l*h,_=l*d,b=n.x,S=n.y,v=n.z;return s[0]=(1-(A+m))*b,s[1]=(f+_)*b,s[2]=(g-E)*b,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(u+m))*S,s[6]=(p+w)*S,s[7]=0,s[8]=(g+E)*v,s[9]=(p-w)*v,s[10]=(1-(u+A))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bi.copy(this);let c=1/a,h=1/o,d=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=d,Bi.elements[9]*=d,Bi.elements[10]*=d,t.setFromRotationMatrix(Bi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Mi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,A;if(l)g=r/(a-r),A=a*r/(a-r);else if(o===Mi)g=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Xa)g=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mi,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,A;if(l)g=1/(a-r),A=a/(a-r);else if(o===Mi)g=-2/(a-r),A=-(a+r)/(a-r);else if(o===Xa)g=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lr=new F,Bi=new Vt,n0=new F(0,0,0),i0=new F(1,1,1),Is=new F,ko=new F,ai=new F,Sf=new Vt,bf=new pn,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s0=0,Ef=new F,Fr=new pn,hs=new Vt,Go=new F,Ra=new F,r0=new F,a0=new pn,Tf=new F(1,0,0),Cf=new F(0,1,0),Pf=new F(0,0,1),Rf={type:"added"},o0={type:"removed"},Nr={type:"childadded",child:null},fh={type:"childremoved",child:null},li=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new wi,n=new pn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new kt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Go.copy(e):Go.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Ra,Go,this.up):hs.lookAt(Go,Ra,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(hs),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,r0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,a0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};li.DEFAULT_UP=new F(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},l0={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let p=t.getJointPose(A,n),m=this._getHandJoint(c,A);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function dh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,nn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nn.workingColorSpace){if(e=hu(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=dh(a,r,e+1/3),this.g=dh(a,r,e),this.b=dh(a,r,e-1/3)}return nn.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return nn.workingToColorSpace(zn.copy(this),e),Math.round($t(zn.r*255,0,255))*65536+Math.round($t(zn.g*255,0,255))*256+Math.round($t(zn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nn.workingColorSpace){nn.workingToColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nn.workingColorSpace){return nn.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=cn){nn.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(Vo);let n=za(Bs.h,Vo.h,t),s=za(Bs.s,Vo.s,t),r=za(Bs.l,Vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Et;Et.NAMES=Ld;var Ya=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ci=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Li=new F,us=new F,ph=new F,fs=new F,Ur=new F,Or=new F,Df=new F,mh=new F,gh=new F,vh=new F,Ah=new Rt,xh=new Rt,_h=new Rt,Us=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Li.subVectors(s,t),us.subVectors(n,t),ph.subVectors(e,t);let a=Li.dot(Li),o=Li.dot(us),l=Li.dot(ph),c=us.dot(us),h=us.dot(ph),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ah.setScalar(0),xh.setScalar(0),_h.setScalar(0),Ah.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,n),_h.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ah,r.x),a.addScaledVector(xh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(e,t,n,s){return Li.subVectors(n,t),us.subVectors(e,t),Li.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Li.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ur.subVectors(s,n),Or.subVectors(r,n),mh.subVectors(e,n);let l=Ur.dot(mh),c=Or.dot(mh);if(l<=0&&c<=0)return t.copy(n);gh.subVectors(e,s);let h=Ur.dot(gh),d=Or.dot(gh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ur,a);vh.subVectors(e,r);let f=Ur.dot(vh),g=Or.dot(vh);if(g>=0&&f<=g)return t.copy(r);let A=f*c-l*g;if(A<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Or,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Df.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Df,o);let m=1/(p+A+u);return a=A*m,o=u*m,t.copy(n).addScaledVector(Ur,a).addScaledVector(Or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ji=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),Wo.subVectors(this.max,Da),zr.subVectors(e.a,Da),kr.subVectors(e.b,Da),Gr.subVectors(e.c,Da),Ls.subVectors(kr,zr),Fs.subVectors(Gr,kr),tr.subVectors(zr,Gr);let t=[0,-Ls.z,Ls.y,0,-Fs.z,Fs.y,0,-tr.z,tr.y,Ls.z,0,-Ls.x,Fs.z,0,-Fs.x,tr.z,0,-tr.x,-Ls.y,Ls.x,0,-Fs.y,Fs.x,0,-tr.y,tr.x,0];return!yh(t,zr,kr,Gr,Wo)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,zr,kr,Gr,Wo))?!1:(Xo.crossVectors(Ls,Fs),t=[Xo.x,Xo.y,Xo.z],yh(t,zr,kr,Gr,Wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new F,new F,new F,new F,new F,new F,new F,new F],Fi=new F,Ho=new Ji,zr=new F,kr=new F,Gr=new F,Ls=new F,Fs=new F,tr=new F,Da=new F,Wo=new F,Xo=new F,nr=new F;function yh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){nr.fromArray(i,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new F,Qo=new Oe,c0=0,rn=class extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}};var Za=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ja=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},h0=new Ji,Ia=new F,Mh=new F,vs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):h0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Mh)),this.expandByPoint(Ia.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},u0=0,yi=new Vt,wh=new li,Vr=new F,oi=new Ji,Ba=new Ji,In=new F,tn=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nm(e)?Ja:Za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(oi.min,Ba.min),oi.expandByPoint(In),In.addVectors(oi.max,Ba.max),oi.expandByPoint(In)):(oi.expandByPoint(Ba.min),oi.expandByPoint(Ba.max))}oi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)In.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(e,c),In.add(Vr)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let h=new F,d=new F,u=new F,f=new Oe,g=new Oe,A=new Oe,p=new F,m=new F;function w(N,D,I){c[N]=c[D]=c[I]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,D),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,D),A.fromBufferAttribute(r,I),d.sub(h),u.sub(h),g.sub(f),A.sub(f);let V=1/(g.x*A.y-A.x*g.y);isFinite(V)&&(p.copy(d).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(V),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-A.x).multiplyScalar(V),o[N].add(p),o[D].add(p),o[I].add(p),l[N].add(m),l[D].add(m),l[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,D=E.length;N<D;++N){let I=E[N],V=I.start,R=I.count;for(let T=V,W=V+R;T<W;T+=3)w(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let _=new F,b=new F,S=new F,v=new F;function y(N){S.fromBufferAttribute(s,N),v.copy(S);let D=o[N];_.copy(D),_.sub(S.multiplyScalar(S.dot(D))).normalize(),b.crossVectors(v,D);let V=b.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,V)}for(let N=0,D=n.count;N<D;++N)c[N]&&y(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),A=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let A=0,p=l.length;A<p;A++){o.isInterleavedBufferAttribute?f=l[A]*o.data.stride+o.offset:f=l[A]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new rn(u,h,d)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sh=new F,f0=new F,d0=new kt,Ni=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sh.subVectors(n,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},p0=0,zs=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=oa,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=vo,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ps=new F,bh=new F,qo=new F,Yo=new F,$a=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bh.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let A=1/h;d*=A,u*=A,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bh).addScaledVector(qo,u),f}intersectSphere(e,t){if(e.radius<0)return null;ps.subVectors(e.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,A=t.y-a.y,p=t.z-a.z,m=n.x-a.x,w=n.y-a.y,E=n.z-a.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(h),v,y,N,D,I,V,R,T,W,$,q,le;if(_>=b&&_>=S?(N=l,V=d,W=g,le=m,l>=0?(v=c,y=h,D=u,I=f,R=A,T=p,$=w,q=E):(v=h,y=c,D=f,I=u,R=p,T=A,$=E,q=w)):b>=S?(N=c,V=u,W=A,le=w,c>=0?(v=h,y=l,D=f,I=d,R=p,T=g,$=E,q=m):(v=l,y=h,D=d,I=f,R=g,T=p,$=m,q=E)):(N=h,V=f,W=p,le=E,h>=0?(v=l,y=c,D=d,I=u,R=g,T=A,$=m,q=w):(v=c,y=l,D=u,I=d,R=A,T=g,$=w,q=m)),N===0)return null;let te=v/N,ae=y/N,ge=1/N,Te=D-te*V,Fe=I-ae*V,J=R-te*W,He=T-ae*W,Ne=$-te*le,et=q-ae*le,Be=Ne*He-et*J,$e=Te*et-Fe*Ne,Re=J*Fe-He*Te;if(s){if(Be<0||$e<0||Re<0)return null}else if((Be<0||$e<0||Re<0)&&(Be>0||$e>0||Re>0))return null;let vt=Be+$e+Re;if(vt===0)return null;let wt=ge*(Be*V+$e*W+Re*le);return(vt>0?wt<0:wt>0)?null:this.at(wt/vt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},If=new Vt,ir=new $a,Zo=new vs,Bf=new F,Jo=new F,$o=new F,Ko=new F,Eh=new F,jo=new F,Lf=new F,el=new F,Ot=class extends li{constructor(e=new tn,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Eh.fromBufferAttribute(d,e),a?jo.addScaledVector(Eh,h):jo.addScaledVector(Eh.sub(t),h))}t.add(jo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Zo.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Zo,Bf)===null||ir.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(If.copy(r).invert(),ir.copy(e.ray).applyMatrix4(If),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=w,b=E;_<b;_+=3){let S=o.getX(_),v=o.getX(_+1),y=o.getX(_+2);s=tl(this,m,e,n,c,h,d,S,v,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),A=Math.min(o.count,f.start+f.count);for(let p=g,m=A;p<m;p+=3){let w=o.getX(p),E=o.getX(p+1),_=o.getX(p+2);s=tl(this,a,e,n,c,h,d,w,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],m=a[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=w,b=E;_<b;_+=3){let S=_,v=_+1,y=_+2;s=tl(this,m,e,n,c,h,d,S,v,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),A=Math.min(l.count,f.start+f.count);for(let p=g,m=A;p<m;p+=3){let w=p,E=p+1,_=p+2;s=tl(this,a,e,n,c,h,d,w,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function m0(i,e,t,n,s,r,a,o){let l;if(e.side===qn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ws,o),l===null)return null;el.copy(o),el.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:i}}function tl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Jo),i.getVertexPosition(l,$o),i.getVertexPosition(c,Ko);let h=m0(i,e,t,n,Jo,$o,Ko,Lf);if(h){let d=new F;Us.getBarycoord(Lf,Jo,$o,Ko,d),s&&(h.uv=Us.getInterpolatedAttribute(s,o,l,c,d,new Oe)),r&&(h.uv1=Us.getInterpolatedAttribute(r,o,l,c,d,new Oe)),a&&(h.normal=Us.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Us.getNormal(Jo,$o,Ko,u.normal),h.face=u,h.barycoord=d}return h}var $i=class extends Gn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Bn,h=Bn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new Vt,Ff=new Vt,nl=[],Nf=new Ji,g0=new Vt,La=new Ot,Fa=new vs,or=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,g0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Nf.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Fa.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(n),e.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),Ff.multiplyMatrices(n,Hr),La.matrixWorld=Ff,La.raycast(e,nl);for(let a=0,o=nl.length;a<o;a++){let l=nl[a];l.instanceId=r,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,ua,Si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sr=new vs,v0=new Oe(.5,.5),il=new F,lr=class{constructor(e=new Ni,t=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],A=r[9],p=r[10],m=r[11],w=r[12],E=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-g,b-w).normalize(),s[1].setComponents(c+a,f+h,m+g,b+w).normalize(),s[2].setComponents(c+o,f+d,m+A,b+E).normalize(),s[3].setComponents(c-o,f-d,m-A,b-E).normalize(),n)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,m-p,b-_).normalize();else if(s[4].setComponents(c-l,f-u,m-p,b-_).normalize(),t===Mi)s[5].setComponents(c+l,f+u,m+p,b+_).normalize();else if(t===Xa)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=v0.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(il.x=s.normal.x>0?e.max.x:e.min.x,il.y=s.normal.y>0?e.max.y:e.min.y,il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new Vt,bl=class i{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new lr),n[s].setFromProjectionMatrix(Uf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new lr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var cr=class extends zs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Of=new Vt,Lh=new $a,sl=new vs,rl=new F,hi=class extends li{constructor(e=new tn,t=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;Of.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(Of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,A=f;g<A;g++){let p=c.getX(g);rl.fromBufferAttribute(d,p),zf(rl,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,A=f;g<A;g++)rl.fromBufferAttribute(d,g),zf(rl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zf(i,e,t,n,s,r,a){let o=Lh.distanceSqToPoint(i);if(o<t){let l=new F;Lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ka=class extends Gn{constructor(e=[],t=Ar,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ui=class extends Gn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Gn{constructor(e,t,n=gi,s,r,a,o=Bn,l=Bn,c,h=gs,d=1){if(h!==gs&&h!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends Ui{constructor(e,t=gi,n=Ar,s,r,a=Bn,o=Bn,l,c=gs){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2));function g(A,p,m,w,E,_,b,S,v,y,N){let D=_/v,I=b/y,V=_/2,R=b/2,T=S/2,W=v+1,$=y+1,q=0,le=0,te=new F;for(let ae=0;ae<$;ae++){let ge=ae*I-R;for(let Te=0;Te<W;Te++){let Fe=Te*D-V;te[A]=Fe*w,te[p]=ge*E,te[m]=T,c.push(te.x,te.y,te.z),te[A]=0,te[p]=0,te[m]=S>0?1:-1,h.push(te.x,te.y,te.z),d.push(Te/v),d.push(1-ae/y),q+=1}}for(let ae=0;ae<y;ae++)for(let ge=0;ge<v;ge++){let Te=u+ge+W*ae,Fe=u+ge+W*(ae+1),J=u+(ge+1)+W*(ae+1),He=u+(ge+1)+W*ae;l.push(Te,Fe,He),l.push(Fe,J,He),le+=6}o.addGroup(f,le,N),f+=le,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xs=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,A=[],p=n/2,m=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function w(){let _=new F,b=new F,S=0,v=(t-e)/n;for(let y=0;y<=r;y++){let N=[],D=y/r,I=D*(t-e)+e;for(let V=0;V<=s;V++){let R=V/s,T=R*l+o,W=Math.sin(T),$=Math.cos(T);b.x=I*W,b.y=-D*n+p,b.z=I*$,d.push(b.x,b.y,b.z),_.set(W,v,$).normalize(),u.push(_.x,_.y,_.z),f.push(R,1-D),N.push(g++)}A.push(N)}for(let y=0;y<s;y++)for(let N=0;N<r;N++){let D=A[N][y],I=A[N+1][y],V=A[N+1][y+1],R=A[N][y+1];(e>0||N!==0)&&(h.push(D,I,R),S+=3),(t>0||N!==r-1)&&(h.push(I,V,R),S+=3)}c.addGroup(m,S,0),m+=S}function E(_){let b=g,S=new Oe,v=new F,y=0,N=_===!0?e:t,D=_===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,p*D,0),u.push(0,D,0),f.push(.5,.5),g++;let I=g;for(let V=0;V<=s;V++){let T=V/s*l+o,W=Math.cos(T),$=Math.sin(T);v.x=N*$,v.y=p*D,v.z=N*W,d.push(v.x,v.y,v.z),u.push(0,D,0),S.x=W*.5+.5,S.y=$*.5*D+.5,f.push(S.x,S.y),g++}for(let V=0;V<s;V++){let R=b+V,T=I+V;_===!0?h.push(T,T+1,R):h.push(T+1,T,R),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class i extends xs{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Oe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Vt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends di{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends ta{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var kf=new F,Gf=new F,Th=new du,Ch=new du,Ph=new du,na=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),c=Gf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),A=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);A<1e-4&&(A=1),g<1e-4&&(g=A),p<1e-4&&(p=A),Th.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,A,p),Ch.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,A,p),Ph.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,A,p)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ch.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ph.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Th.calc(l),Ch.calc(l),Ph.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function A0(i,e){let t=1-i;return t*t*e}function x0(i,e){return 2*(1-i)*i*e}function _0(i,e){return i*i*e}function ka(i,e,t,n){return A0(i,e)+x0(i,t)+_0(i,n)}function y0(i,e){let t=1-i;return t*t*t*e}function M0(i,e){let t=1-i;return 3*t*t*i*e}function w0(i,e){return 3*(1-i)*i*i*e}function S0(i,e){return i*i*i*e}function Ga(i,e,t,n,s){return y0(i,e)+M0(i,t)+w0(i,n)+S0(i,s)}var no=class extends di{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ga(e,s.x,r.x,a.x,o.x),Ga(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends di{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ga(e,s.x,r.x,a.x,o.x),Ga(e,s.y,r.y,a.y,o.y),Ga(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends di{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends di{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends di{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends di{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y),ka(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Vf(o,l.x,c.x,h.x,d.x),Vf(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:na,CubicBezierCurve:no,CubicBezierCurve3:Tl,EllipseCurve:ta,LineCurve:io,LineCurve3:hr,QuadraticBezierCurve:so,QuadraticBezierCurve3:ro,SplineCurve:ur}),Pl=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ao=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new io(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new so(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new no(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s),new Oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ta(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ks=class extends ao{constructor(e){super(e),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ao().fromJSON(s))}return this}};function b0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=R0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return oo(r,a,t,o,l,c,0),a}function Fd(i,e,t,n,s){let r;if(s===G0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Hf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Hf(a/n|0,i[a],i[a+1],r);return r&&ia(r,r.next)&&(co(r),r=r.next),r}function fr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ia(t,t.next)||dn(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&F0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?T0(i,n,s,r):E0(i)){e.push(l.i,i.i,c.i),co(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=C0(fr(i),e),oo(i,e,t,n,s,r,2)):a===2&&P0(i,e,t,n,s,r):oo(fr(i),e,t,n,s,r,1);break}}}function E0(i){let e=i.prev,t=i,n=i.next;if(dn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Na(s,o,r,l,a,c,g.x,g.y)&&dn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function T0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(dn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),A=Math.max(o,l,c),p=Math.max(h,d,u),m=Fh(f,g,e,t,n),w=Fh(A,p,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=m&&_&&_.z<=w;){if(E.x>=f&&E.x<=A&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Na(o,h,l,d,c,u,E.x,E.y)&&dn(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=A&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Na(o,h,l,d,c,u,_.x,_.y)&&dn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=A&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Na(o,h,l,d,c,u,E.x,E.y)&&dn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=A&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Na(o,h,l,d,c,u,_.x,_.y)&&dn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function C0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ia(n,s)&&Ud(n,t,t.next,s)&&lo(n,s)&&lo(s,n)&&(e.push(n.i,t.i,s.i),co(t),co(t.next),t=i=s),t=t.next}while(t!==i);return fr(t)}function P0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&O0(a,o)){let l=Od(a,o);a=fr(a,a.next),l=fr(l,l.next),oo(a,e,t,n,s,r,0),oo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function R0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Fd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(U0(c))}s.sort(D0);for(let r=0;r<s.length;r++)t=I0(s[r],t);return t}function D0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function I0(i,e){let t=B0(i,e);if(!t)return e;let n=Od(t,i);return fr(n,n.next),fr(t,t.next)}function B0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ia(i,t))return t;do{if(ia(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Nd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);lo(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&L0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function L0(i,e){return dn(i.prev,i,e.prev)<0&&dn(e.next,i,i.next)<0}function F0(i,e,t,n){let s=i;do s.z===0&&(s.z=Fh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,N0(s)}function N0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Fh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function U0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Na(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Nd(i,e,t,n,s,r,a,o)}function O0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!z0(i,e)&&(lo(i,e)&&lo(e,i)&&k0(i,e)&&(dn(i.prev,i,e.prev)||dn(i,e.prev,e))||ia(i,e)&&dn(i.prev,i,i.next)>0&&dn(e.prev,e,e.next)>0)}function dn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ia(i,e){return i.x===e.x&&i.y===e.y}function Ud(i,e,t,n){let s=ol(dn(i,e,t)),r=ol(dn(i,e,n)),a=ol(dn(t,n,i)),o=ol(dn(t,n,e));return!!(s!==r&&a!==o||s===0&&al(i,t,e)||r===0&&al(i,n,e)||a===0&&al(t,i,n)||o===0&&al(t,e,n))}function al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ol(i){return i>0?1:i<0?-1:0}function z0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function lo(i,e){return dn(i.prev,i,i.next)<0?dn(i,e,i.next)>=0&&dn(i,i.prev,e)>=0:dn(i,e,i.prev)<0||dn(i,i.next,e)<0}function k0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Od(i,e){let t=Nh(i.i,i.x,i.y),n=Nh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hf(i,e,t,n){let s=Nh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uh=class{static triangulate(e,t,n=2){return b0(e,t,n)}},rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wf(e),Xf(n,e);let a=e.length;t.forEach(Wf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Xf(n,t[l]);let o=Uh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dr=class i extends tn{constructor(e=new ks([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:V0,E,_=!1,b,S,v,y;if(m){E=m.getSpacedPoints(h),_=!0,u=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,Y),S=new F,v=new F,y=new F}u||(p=0,f=0,g=0,A=0);let N=o.extractPoints(c),D=N.shape,I=N.holes;if(!rr.isClockWise(D)){D=D.reverse();for(let Y=0,j=I.length;Y<j;Y++){let ie=I[Y];rr.isClockWise(ie)&&(I[Y]=ie.reverse())}}function R(Y){let ie=10000000000000001e-36,we=Y[0];for(let Ee=1;Ee<=Y.length;Ee++){let at=Ee%Y.length,Ke=Y[at],_t=Ke.x-we.x,Pe=Ke.y-we.y,At=_t*_t+Pe*Pe,L=Math.max(Math.abs(Ke.x),Math.abs(Ke.y),Math.abs(we.x),Math.abs(we.y)),Gt=ie*L*L;if(At<=Gt){Y.splice(at,1),Ee--;continue}we=Ke}}R(D),I.forEach(R);let T=I.length,W=D;for(let Y=0;Y<T;Y++){let j=I[Y];D=D.concat(j)}function $(Y,j,ie){return j||zt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(j,ie)}let q=D.length;function le(Y,j,ie){let we,Ee,at,Ke=Y.x-j.x,_t=Y.y-j.y,Pe=ie.x-Y.x,At=ie.y-Y.y,L=Ke*Ke+_t*_t,Gt=Ke*At-_t*Pe;if(Math.abs(Gt)>Number.EPSILON){let ht=Math.sqrt(L),yt=Math.sqrt(Pe*Pe+At*At),De=j.x-_t/ht,Dt=j.y+Ke/ht,ut=ie.x-At/yt,ft=ie.y+Pe/yt,C=((ut-De)*At-(ft-Dt)*Pe)/(Ke*At-_t*Pe);we=De+Ke*C-Y.x,Ee=Dt+_t*C-Y.y;let M=we*we+Ee*Ee;if(M<=2)return new Oe(we,Ee);at=Math.sqrt(M/2)}else{let ht=!1;Ke>Number.EPSILON?Pe>Number.EPSILON&&(ht=!0):Ke<-Number.EPSILON?Pe<-Number.EPSILON&&(ht=!0):Math.sign(_t)===Math.sign(At)&&(ht=!0),ht?(we=-_t,Ee=Ke,at=Math.sqrt(L)):(we=Ke,Ee=_t,at=Math.sqrt(L/2))}return new Oe(we/at,Ee/at)}let te=[];for(let Y=0,j=W.length,ie=j-1,we=Y+1;Y<j;Y++,ie++,we++)ie===j&&(ie=0),we===j&&(we=0),te[Y]=le(W[Y],W[ie],W[we]);let ae=[],ge,Te=te.concat();for(let Y=0,j=T;Y<j;Y++){let ie=I[Y];ge=[];for(let we=0,Ee=ie.length,at=Ee-1,Ke=we+1;we<Ee;we++,at++,Ke++)at===Ee&&(at=0),Ke===Ee&&(Ke=0),ge[we]=le(ie[we],ie[at],ie[Ke]);ae.push(ge),Te=Te.concat(ge)}let Fe;if(p===0)Fe=rr.triangulateShape(W,I);else{let Y=[],j=[];for(let ie=0;ie<p;ie++){let we=ie/p,Ee=f*Math.cos(we*Math.PI/2),at=g*Math.sin(we*Math.PI/2)+A;for(let Ke=0,_t=W.length;Ke<_t;Ke++){let Pe=$(W[Ke],te[Ke],at);$e(Pe.x,Pe.y,-Ee),we===0&&Y.push(Pe)}for(let Ke=0,_t=T;Ke<_t;Ke++){let Pe=I[Ke];ge=ae[Ke];let At=[];for(let L=0,Gt=Pe.length;L<Gt;L++){let ht=$(Pe[L],ge[L],at);$e(ht.x,ht.y,-Ee),we===0&&At.push(ht)}we===0&&j.push(At)}}Fe=rr.triangulateShape(Y,j)}let J=Fe.length,He=g+A;for(let Y=0;Y<q;Y++){let j=u?$(D[Y],Te[Y],He):D[Y];_?(v.copy(b.normals[0]).multiplyScalar(j.x),S.copy(b.binormals[0]).multiplyScalar(j.y),y.copy(E[0]).add(v).add(S),$e(y.x,y.y,y.z)):$e(j.x,j.y,0)}for(let Y=1;Y<=h;Y++)for(let j=0;j<q;j++){let ie=u?$(D[j],Te[j],He):D[j];_?(v.copy(b.normals[Y]).multiplyScalar(ie.x),S.copy(b.binormals[Y]).multiplyScalar(ie.y),y.copy(E[Y]).add(v).add(S),$e(y.x,y.y,y.z)):$e(ie.x,ie.y,d/h*Y)}for(let Y=p-1;Y>=0;Y--){let j=Y/p,ie=f*Math.cos(j*Math.PI/2),we=g*Math.sin(j*Math.PI/2)+A;for(let Ee=0,at=W.length;Ee<at;Ee++){let Ke=$(W[Ee],te[Ee],we);$e(Ke.x,Ke.y,d+ie)}for(let Ee=0,at=I.length;Ee<at;Ee++){let Ke=I[Ee];ge=ae[Ee];for(let _t=0,Pe=Ke.length;_t<Pe;_t++){let At=$(Ke[_t],ge[_t],we);_?$e(At.x,At.y+E[h-1].y,E[h-1].x+ie):$e(At.x,At.y,d+ie)}}}Ne(),et();function Ne(){let Y=s.length/3;if(u){let j=0,ie=q*j;for(let we=0;we<J;we++){let Ee=Fe[we];Re(Ee[2]+ie,Ee[1]+ie,Ee[0]+ie)}j=h+p*2,ie=q*j;for(let we=0;we<J;we++){let Ee=Fe[we];Re(Ee[0]+ie,Ee[1]+ie,Ee[2]+ie)}}else{for(let j=0;j<J;j++){let ie=Fe[j];Re(ie[2],ie[1],ie[0])}for(let j=0;j<J;j++){let ie=Fe[j];Re(ie[0]+q*h,ie[1]+q*h,ie[2]+q*h)}}n.addGroup(Y,s.length/3-Y,0)}function et(){let Y=s.length/3,j=0;Be(W,j),j+=W.length;for(let ie=0,we=I.length;ie<we;ie++){let Ee=I[ie];Be(Ee,j),j+=Ee.length}n.addGroup(Y,s.length/3-Y,1)}function Be(Y,j){let ie=Y.length;for(;--ie>=0;){let we=ie,Ee=ie-1;Ee<0&&(Ee=Y.length-1);for(let at=0,Ke=h+p*2;at<Ke;at++){let _t=q*at,Pe=q*(at+1),At=j+we+_t,L=j+Ee+_t,Gt=j+Ee+Pe,ht=j+we+Pe;vt(At,L,Gt,ht)}}}function $e(Y,j,ie){l.push(Y),l.push(j),l.push(ie)}function Re(Y,j,ie){wt(Y),wt(j),wt(ie);let we=s.length/3,Ee=w.generateTopUV(n,s,we-3,we-2,we-1);ce(Ee[0]),ce(Ee[1]),ce(Ee[2])}function vt(Y,j,ie,we){wt(Y),wt(j),wt(we),wt(j),wt(ie),wt(we);let Ee=s.length/3,at=w.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);ce(at[0]),ce(at[1]),ce(at[3]),ce(at[1]),ce(at[2]),ce(at[3])}function wt(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function ce(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return H0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,e.options)}},V0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Oe(r,a),new Oe(o,l),new Oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],A=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Oe(a,1-l),new Oe(c,1-d),new Oe(u,1-g),new Oe(A,1-m)]:[new Oe(o,1-l),new Oe(h,1-d),new Oe(f,1-g),new Oe(p,1-m)]}};function H0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ho=class i extends tn{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new F,u=new Oe,f=new F,g=new F,A=new F,p=0,m=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:p=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,f.x=m*1,f.y=-p,f.z=m*0,A.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:p=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=A.x,f.y+=A.y,f.z+=A.z,f.normalize(),l.push(f.x,f.y,f.z),A.copy(g)}for(let w=0;w<=t;w++){let E=n+w*h*s,_=Math.sin(E),b=Math.cos(E);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*b,a.push(d.x,d.y,d.z),u.x=w/t,u.y=S/(e.length-1),o.push(u.x,u.y);let v=l[3*S+0]*_,y=l[3*S+1],N=l[3*S+0]*b;c.push(v,y,N)}}for(let w=0;w<t;w++)for(let E=0;E<e.length-1;E++){let _=E+w*e.length,b=_,S=_+e.length,v=_+e.length+1,y=_+1;r.push(b,S,y),r.push(v,y,S)}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("uv",new It(o,2)),this.setAttribute("normal",new It(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Kt=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],A=[],p=[];for(let m=0;m<h;m++){let w=m*u-a;for(let E=0;E<c;E++){let _=E*d-r;g.push(_,-w,0),A.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let E=w+c*m,_=w+c*(m+1),b=w+1+c*(m+1),S=w+1+c*m;f.push(E,_,S),f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(A,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},uo=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new F,g=new Oe;for(let A=0;A<=s;A++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let A=0;A<s;A++){let p=A*(n+1);for(let m=0;m<n;m++){let w=m+p,E=w,_=w+n+1,b=w+n+2,S=w+1;o.push(E,_,S),o.push(_,b,S)}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ki=class i extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],g=[],A=[],p=[];for(let m=0;m<=n;m++){let w=[],E=m/n,_=a+E*o,b=e*Math.cos(_),S=Math.sqrt(e*e-b*b),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){let N=y/t,D=s+N*r;d.x=-S*Math.cos(D),d.y=b,d.z=S*Math.sin(D),g.push(d.x,d.y,d.z),u.copy(d).normalize(),A.push(u.x,u.y,u.z),p.push(N+v,1-E),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let E=h[m][w+1],_=h[m][w],b=h[m+1][w],S=h[m+1][w+1];(m!==0||a>0)&&f.push(E,_,S),(m!==n-1||l<Math.PI)&&f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(A,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ji=class i extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,f=new F,g=new F;for(let A=0;A<=n;A++){let p=a+A/n*o;for(let m=0;m<=s;m++){let w=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(w),f.y=(e+t*Math.cos(p))*Math.sin(w),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(w),u.y=e*Math.sin(w),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(A/n)}}for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let m=(s+1)*A+p-1,w=(s+1)*(A-1)+p-1,E=(s+1)*(A-1)+p,_=(s+1)*A+p;l.push(m,w,_),l.push(w,E,_)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var pr=class i extends tn{constructor(e=new ro(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Oe,h=new F,d=[],u=[],f=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function A(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),w(),m()}function p(E){h=e.getPointAt(E/t,h);let _=a.normals[E],b=a.binormals[E];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,y=Math.sin(v),N=-Math.cos(v);l.x=N*_.x+y*b.x,l.y=N*_.y+y*b.y,l.z=N*_.z+y*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let _=1;_<=s;_++){let b=(s+1)*(E-1)+(_-1),S=(s+1)*E+(_-1),v=(s+1)*E+_,y=(s+1)*(E-1)+_;g.push(b,S,y),g.push(S,v,y)}}function w(){for(let E=0;E<=t;E++)for(let _=0;_<=s;_++)c.x=E/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qf(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=yr(i[t]);for(let s in n)e[s]=n[s]}return e}function Qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function W0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nn.workingColorSpace}var zd={clone:yr,merge:Vn},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=W0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rl=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Dl=class extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends Gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=e,o=2*t-n;break;case Bh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=e,l=2*n-t;break;case Bh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),A=g*g,p=A*g,m=-u*p+2*u*A-u*g,w=(1+u)*p+(-1.5-2*u)*A+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*A+.5*g,_=f*p-f*A;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+w*a[c+b]+E*a[l+b]+_*a[d+b];return r}},Ll=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Fl=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends Gs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),A=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*A+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let A=a[c+g],p=a[l+g],m=f*u+g*2,w=d[m],E=d[m+1],_=e*u+g*2,b=h[_],S=h[_+1],v=Y0(n,t,w,b,s);r[g]=kd(v,A,E,S,p)}return r}};function kd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function q0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Y0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=kd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=q0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(t,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ll(e.settings)&&(n.settings={inTangents:Wr(e.settings.inTangents,Array),outTangents:Wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case yl:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth;break;case Rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ll(this.settings)&&(qf(this.settings.inTangents,e),qf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ll(this.settings)&&(Yf(this.settings.inTangents,e),Yf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Um(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ul,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let A=t[d+g];if(A!==t[u+g]||A!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=yl;var Vs=class extends pi{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Va;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};Ul.prototype.ValueTypeName="color";var Ol=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};Ol.prototype.ValueTypeName="number";var zl=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},fo=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends pi{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Va;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="vector";var dl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Gl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new Gl,sa=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=new WeakMap,Vl=class extends sa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=dl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Xr.get(a);d===void 0&&(d=[],Xr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Jr("img");function l(){h(),t&&t(this);let d=Xr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Xr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),dl.remove(`image:${e}`);let u=Xr.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),dl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var po=class extends sa{constructor(e){super(e)}load(e,t,n,s){let r=new Gn,a=new Vl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var cl=new F,hl=new pn,qi=new F,mo=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cl,hl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(cl,hl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new F,Jf=new Oe,$f=new Oe,kn=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Jf,$f),t.subVectors($f,Jf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _s=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qr=-90,qr=1,ra=class extends li{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Qr,qr,e,t);s.layers=this.layers,this.add(s);let r=new kn(Qr,qr,e,t);r.layers=this.layers,this.add(r);let a=new kn(Qr,qr,e,t);a.layers=this.layers,this.add(a);let o=new kn(Qr,qr,e,t);o.layers=this.layers,this.add(o);let l=new kn(Qr,qr,e,t);l.layers=this.layers,this.add(l);let c=new kn(Qr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hl=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mu="\\[\\]\\.:\\/",Z0=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",J0="[^"+mu.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",gu),K0=/(WCOD+)?/.source.replace("WCOD",J0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),tg=new RegExp("^"+$0+K0+j0+eg+"$"),ng=["material","materials","bones","map"],Oh=class{constructor(e,t,n){let s=n||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(e){let t=tg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Oh;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var zh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function vu(i,e,t,n){let s=ig(n);switch(t){case iu:return i*e;case ua:return i*e/s.components*s.byteLength;case $l:return i*e/s.components*s.byteLength;case Xs:return i*e*2/s.components*s.byteLength;case Kl:return i*e*2/s.components*s.byteLength;case su:return i*e*3/s.components*s.byteLength;case zi:return i*e*4/s.components*s.byteLength;case jl:return i*e*4/s.components*s.byteLength;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(i,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(i,8)*Math.max(e,8)/2;case sc:case rc:case oc:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:case wo:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case bc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case So:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(i){switch(i){case mi:case jh:return{byteLength:1,components:1};case ha:case eu:case Oi:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case gi:case Yl:case Si:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],A=d[f];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++u,d[u]=A)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let A=d[f];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,lv=`uniform sampler2D dfgLUT;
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
}`,cv=`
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_v=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zv=`float getShadowMask() {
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
}`,Jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,eA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sA=`#ifdef USE_TRANSMISSION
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
#endif`,rA=`#ifdef USE_TRANSMISSION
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uA=`uniform sampler2D t2D;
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
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`uniform float backgroundBlurriness;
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
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gA=`#include <common>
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
}`,vA=`#if DEPTH_PACKING == 3200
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
}`,AA=`#define DISTANCE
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
}`,xA=`#define DISTANCE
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
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MA=`uniform float scale;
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
}`,wA=`uniform vec3 diffuse;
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
}`,SA=`#include <common>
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
}`,bA=`uniform vec3 diffuse;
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
}`,EA=`#define LAMBERT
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
}`,TA=`#define LAMBERT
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
}`,CA=`#define MATCAP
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
}`,PA=`#define MATCAP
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
}`,RA=`#define NORMAL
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
}`,DA=`#define NORMAL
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
}`,IA=`#define PHONG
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
}`,BA=`#define PHONG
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
}`,LA=`#define STANDARD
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
}`,FA=`#define STANDARD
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
}`,NA=`#define TOON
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
}`,UA=`#define TOON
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
}`,OA=`uniform float size;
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
}`,zA=`uniform vec3 diffuse;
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
}`,kA=`#include <common>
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
}`,GA=`uniform vec3 color;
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
}`,VA=`uniform float rotation;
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
}`,HA=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ug,alphahash_pars_fragment:fg,alphamap_fragment:dg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:vg,aomap_pars_fragment:Ag,batching_pars_vertex:xg,batching_vertex:_g,begin_vertex:yg,beginnormal_vertex:Mg,bsdfs:wg,iridescence_fragment:Sg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Pg,color_fragment:Rg,color_pars_fragment:Dg,color_pars_vertex:Ig,color_vertex:Bg,common:Lg,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Ug,emissivemap_fragment:Og,emissivemap_pars_fragment:zg,colorspace_fragment:kg,colorspace_pars_fragment:Gg,envmap_fragment:Vg,envmap_common_pars_fragment:Hg,envmap_pars_fragment:Wg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:nv,envmap_vertex:Qg,fog_vertex:qg,fog_pars_vertex:Yg,fog_fragment:Zg,fog_pars_fragment:Jg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Kg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:ev,lights_pars_begin:tv,lights_toon_fragment:iv,lights_toon_pars_fragment:sv,lights_phong_fragment:rv,lights_phong_pars_fragment:av,lights_physical_fragment:ov,lights_physical_pars_fragment:lv,lights_fragment_begin:cv,lights_fragment_maps:hv,lights_fragment_end:uv,lightprobes_pars_fragment:fv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:pv,logdepthbuf_pars_vertex:mv,logdepthbuf_vertex:gv,map_fragment:vv,map_pars_fragment:Av,map_particle_fragment:xv,map_particle_pars_fragment:_v,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:wv,morphcolor_vertex:Sv,morphnormal_vertex:bv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Tv,normal_fragment_begin:Cv,normal_fragment_maps:Pv,normal_pars_fragment:Rv,normal_pars_vertex:Dv,normal_vertex:Iv,normalmap_pars_fragment:Bv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Fv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Uv,opaque_fragment:Ov,packing:zv,premultiplied_alpha_fragment:kv,project_vertex:Gv,dithering_fragment:Vv,dithering_pars_fragment:Hv,roughnessmap_fragment:Wv,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:qv,shadowmap_vertex:Yv,shadowmask_pars_fragment:Zv,skinbase_vertex:Jv,skinning_pars_vertex:$v,skinning_vertex:Kv,skinnormal_vertex:jv,specularmap_fragment:eA,specularmap_pars_fragment:tA,tonemapping_fragment:nA,tonemapping_pars_fragment:iA,transmission_fragment:sA,transmission_pars_fragment:rA,uv_pars_fragment:aA,uv_pars_vertex:oA,uv_vertex:lA,worldpos_vertex:cA,background_vert:hA,background_frag:uA,backgroundCube_vert:fA,backgroundCube_frag:dA,cube_vert:pA,cube_frag:mA,depth_vert:gA,depth_frag:vA,distance_vert:AA,distance_frag:xA,equirect_vert:_A,equirect_frag:yA,linedashed_vert:MA,linedashed_frag:wA,meshbasic_vert:SA,meshbasic_frag:bA,meshlambert_vert:EA,meshlambert_frag:TA,meshmatcap_vert:CA,meshmatcap_frag:PA,meshnormal_vert:RA,meshnormal_frag:DA,meshphong_vert:IA,meshphong_frag:BA,meshphysical_vert:LA,meshphysical_frag:FA,meshtoon_vert:NA,meshtoon_frag:UA,points_vert:OA,points_frag:zA,shadow_vert:kA,shadow_frag:GA,sprite_vert:VA,sprite_frag:HA},ct={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ns={basic:{uniforms:Vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Vn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Vn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Et(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Vn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Vn([ct.points,ct.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Vn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Vn([ct.common,ct.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Vn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Vn([ct.sprite,ct.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Vn([ct.common,ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Vn([ct.lights,ct.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ns.physical={uniforms:Vn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Rc={r:0,b:0,g:0},WA=new Vt,hp=new kt;hp.set(-1,0,0,0,1,0,0,0,1);function XA(i,e,t,n,s,r){let a=new Et(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let _=w.backgroundBlurriness>0;E=e.get(E,_)}return E}function g(w){let E=!1,_=f(w);_===null?p(a,o):_&&_.isColor&&(p(_,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(w,E){let _=f(E);_&&_.isCubeTexture?(c===void 0&&(c=new Ot(new fi(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:yr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WA.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=nn.getTransfer(_.colorSpace)!==on,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ot(new Kt(2,2),new Tt({name:"BackgroundMaterial",uniforms:yr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=nn.getTransfer(_.colorSpace)!==on,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,E){w.getRGB(Rc,pu(i)),t.buffers.color.setClear(Rc.r,Rc.g,Rc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,p(a,o)},render:g,addToRenderList:A,dispose:m}}function QA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,V,R,T,W){let $=!1,q=d(I,T,R,V);r!==q&&(r=q,c(r.object)),$=f(I,T,R,W),$&&g(I,T,R,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(I,V,R,T),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,V,R,T){let W=T.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let q=I.isInstancedMesh===!0?I.id:0,le=$[q];le===void 0&&(le={},$[q]=le);let te=le[R.id];te===void 0&&(te={},le[R.id]=te);let ae=te[W];return ae===void 0&&(ae=u(l()),te[W]=ae),ae}function u(I){let V=[],R=[],T=[];for(let W=0;W<t;W++)V[W]=0,R[W]=0,T[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:R,attributeDivisors:T,object:I,attributes:{},index:null}}function f(I,V,R,T){let W=r.attributes,$=V.attributes,q=0,le=R.getAttributes();for(let te in le)if(le[te].location>=0){let ge=W[te],Te=$[te];if(Te===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(Te=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(Te=I.instanceColor)),ge===void 0||ge.attribute!==Te||Te&&ge.data!==Te.data)return!0;q++}return r.attributesNum!==q||r.index!==T}function g(I,V,R,T){let W={},$=V.attributes,q=0,le=R.getAttributes();for(let te in le)if(le[te].location>=0){let ge=$[te];ge===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor));let Te={};Te.attribute=ge,ge&&ge.data&&(Te.data=ge.data),W[te]=Te,q++}r.attributes=W,r.attributesNum=q,r.index=T}function A(){let I=r.newAttributes;for(let V=0,R=I.length;V<R;V++)I[V]=0}function p(I){m(I,0)}function m(I,V){let R=r.newAttributes,T=r.enabledAttributes,W=r.attributeDivisors;R[I]=1,T[I]===0&&(i.enableVertexAttribArray(I),T[I]=1),W[I]!==V&&(i.vertexAttribDivisor(I,V),W[I]=V)}function w(){let I=r.newAttributes,V=r.enabledAttributes;for(let R=0,T=V.length;R<T;R++)V[R]!==I[R]&&(i.disableVertexAttribArray(R),V[R]=0)}function E(I,V,R,T,W,$,q){q===!0?i.vertexAttribIPointer(I,V,R,W,$):i.vertexAttribPointer(I,V,R,T,W,$)}function _(I,V,R,T){A();let W=T.attributes,$=R.getAttributes(),q=V.defaultAttributeValues;for(let le in $){let te=$[le];if(te.location>=0){let ae=W[le];if(ae===void 0&&(le==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),le==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),ae!==void 0){let ge=ae.normalized,Te=ae.itemSize,Fe=e.get(ae);if(Fe===void 0)continue;let J=Fe.buffer,He=Fe.type,Ne=Fe.bytesPerElement,et=He===i.INT||He===i.UNSIGNED_INT||ae.gpuType===Yl;if(ae.isInterleavedBufferAttribute){let Be=ae.data,$e=Be.isInterleavedBuffer===!0?Be.stride:Be.itemSize,Re=ae.offset;if(Be.isInstancedInterleavedBuffer||Be.isInstancedBufferAttribute){for(let vt=0;vt<te.locationSize;vt++)m(te.location+vt,Be.meshPerAttribute);I.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let vt=0;vt<te.locationSize;vt++)p(te.location+vt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let vt=0;vt<te.locationSize;vt++)E(te.location+vt,Te/te.locationSize,He,ge,$e*Ne,(Re+Te/te.locationSize*vt)*Ne,et)}else{if(ae.isInstancedBufferAttribute){for(let Be=0;Be<te.locationSize;Be++)m(te.location+Be,ae.meshPerAttribute);I.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Be=0;Be<te.locationSize;Be++)p(te.location+Be);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Be=0;Be<te.locationSize;Be++)E(te.location+Be,Te/te.locationSize,He,ge,Te*Ne,Te/te.locationSize*Be*Ne,et)}}else if(q!==void 0){let ge=q[le];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(te.location,ge);break;case 3:i.vertexAttrib3fv(te.location,ge);break;case 4:i.vertexAttrib4fv(te.location,ge);break;default:i.vertexAttrib1fv(te.location,ge)}}}}w()}function b(){N();for(let I in n){let V=n[I];for(let R in V){let T=V[R];for(let W in T){let $=T[W];for(let q in $)h($[q].object),delete $[q];delete T[W]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let V=n[I.id];for(let R in V){let T=V[R];for(let W in T){let $=T[W];for(let q in $)h($[q].object),delete $[q];delete T[W]}}delete n[I.id]}function v(I){for(let V in n){let R=n[V];for(let T in R){let W=R[T];if(W[I.id]===void 0)continue;let $=W[I.id];for(let q in $)h($[q].object),delete $[q];delete W[I.id]}}}function y(I){for(let V in n){let R=n[V],T=I.isInstancedMesh===!0?I.id:0,W=R[T];if(W!==void 0){for(let $ in W){let q=W[$];for(let le in q)h(q[le].object),delete q[le];delete W[$]}delete R[T],Object.keys(R).length===0&&delete n[V]}}}function N(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:D,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:A,enableAttribute:p,disableUnusedAttributes:w}}function qA(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function YA(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==zi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==mi&&v!==Si&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:_,maxSamples:b,samples:S}}function ZA(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ni,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,A=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,E=w*4,_=m.clippingState||null;l.value=_,_=h(g,u,E,f);for(let b=0;b!==E;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let A=d!==null?d.length:0,p=null;if(A!==0){if(p=l.value,g!==!0||p===null){let m=f+A*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,_=f;E!==A;++E,_+=4)a.copy(d[E]).applyMatrix4(w,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,p}}var Co=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:mr});r.uniforms.tEquirect.value=t;let a=new Ot(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Mn),new ra(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vd=256,JA=3,$A=20,up=256,fp=16,KA=3,jA=new F,ex=new Et,Ic=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ra(1,10,null),this._boxMesh=new Ot(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jA}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(ex));let p=new ra(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=A,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vd,uu(e))}_fromTexture(e,t){e.mapping===Ar||e.mapping===ca?this._setSize(e.image.length===0?Vd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hd(e,!1,!1),n=Math.log2(e)-JA;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ar||e.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tx(),this._integrationMaterial=nx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-KA)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Hd(i,e,t){return new Co(i,{minFilter:Yn,generateMipmaps:e,type:Oi,colorSpace:Ha,depthBuffer:t})}function Po(i,e,t){return new Tt({name:i,uniforms:e,vertexShader:Jt.cube_vert,fragmentShader:t,side:qn,blending:mr,depthTest:!1,depthWrite:!1})}function tx(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function nx(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function ix(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$A}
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
	`)}function Wd(){return Po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xd(){return Po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xl||f===Ql)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let A=new Co(g.height);return A.fromEquirectangularTexture(i,u),e.set(u,A),u.addEventListener("dispose",c),o(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Xl||f===Ql,A=f===Ar||f===ca;if(g||A){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ic(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let w=u.image;return g&&w&&w.height>0||A&&w&&l(w)?(n===null&&(n=new Ic(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Xl?u.mapping=Ar:f===Ql&&(u.mapping=ca),u}function l(u){let f=0,g=6;for(let A=0;A<g;A++)u[A]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function rx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ua("WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let A=r.get(g);A&&(e.remove(A),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function h(g){let A=g.attributes;for(let p in A)e.update(A[p],i.ARRAY_BUFFER)}function d(g){let A=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let w=A!==null?A.array.length:p.array.length/3-1,E=p.count>=65535?Ja:Za,_=new E(Math.ceil(w/3)*6,1),b=_.array;if(A!==null){let v=A.array;m=A.version;for(let y=0,N=0;y<w;y+=3){let D=v[y+0],I=v[y+1],V=v[y+2];b[N++]=D,b[N++]=I,b[N++]=I,b[N++]=V,b[N++]=V,b[N++]=D}}else{m=p.version;for(let v=0,y=0;v<w;v+=3){let N=v+0,D=v+1,I=v+2;b[y++]=N,b[y++]=D,b[y++]=D,b[y++]=I,b[y++]=I,b[y++]=N}}_.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function u(g){let A=r.get(g);if(A){let p=g.index;p!==null&&A.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let A=s[g].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ox(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let A=0;for(let p=0;p<f;p++)A+=u[p];t.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),A===!0&&(E=3);let _=o.attributes.position.count*E,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*b*4*d),v=new Qa(S,_,b,d);v.type=Si,v.needsUpdate=!0;let y=E*4;for(let D=0;D<d;D++){let I=p[D],V=m[D],R=w[D],T=_*b*4*D;for(let W=0;W<I.count;W++){let $=W*y;f===!0&&(s.fromBufferAttribute(I,W),S[T+$+0]=s.x,S[T+$+1]=s.y,S[T+$+2]=s.z,S[T+$+3]=0),g===!0&&(s.fromBufferAttribute(V,W),S[T+$+4]=s.x,S[T+$+5]=s.y,S[T+$+6]=s.z,S[T+$+7]=0),A===!0&&(s.fromBufferAttribute(R,W),S[T+$+8]=s.x,S[T+$+9]=s.y,S[T+$+10]=s.z,S[T+$+11]=R.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Oe(_,b)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let A=0;A<c.length;A++)f+=c[A];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ux={[Xh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function fx(i,e,t,n,s,r){let a=new wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let d=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(h,d),f=new _s(-1,1,1,-1,0,1),g=null,A=null,p=!1,m,w=null,E=[],_=!1;this.setSize=function(b,S){a.setSize(b,S),o!==null&&o.setSize(b,S),l!==null&&l.setSize(b,S);for(let v=0;v<E.length;v++){let y=E[v];y.setSize&&y.setSize(b,S)}},this.setEffects=function(b){E=b,_=E.length>0&&E[0].isRenderPass===!0;let S=a.width,v=a.height;E.length>0&&o===null&&(o=new wn(S,v,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new wn(S,v,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&E.some(N=>N.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ui(S,v),r===!0&&(c.format=Ms,c.type=xr)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let N=0;N<E.length;N++){let D=E[N];D.setSize&&D.setSize(S,v),y&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,S){if(p||b.toneMapping===es&&E.length===0)return!1;if(w=S,S!==null){let v=S.width,y=S.height;(a.width!==v||a.height!==y)&&this.setSize(v,y)}return _===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=es,!0},this.hasRenderPass=function(){return _},this.end=function(b,S){b.toneMapping=m,p=!0;let v=a,y=o;for(let N=0;N<E.length;N++){let D=E[N];D.enabled!==!1&&(D.render(b,y,v,S),D.needsSwap!==!1&&(v=y,y=y===o?l:o))}if(g!==b.outputColorSpace||A!==b.toneMapping){g=b.outputColorSpace,A=b.toneMapping,d.defines={},nn.getTransfer(g)===on&&(d.defines.SRGB_TRANSFER="");let N=ux[A];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(w),b.render(u,f),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var dp=new Gn,pp=new Ui(1,1),mp=new ja(1),gp=new Qa,vp=new Sl,Ap=new Ka,Qd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function da(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),Pn(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),Pn(t,n)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Pn(t,n)}}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function Sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function Fc(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(pp):r=dp,t.setTexture2D(e||r,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vp,s)}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(mp):r=Ap,t.setTextureCube(e||r,s)}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gp,s)}function Ix(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return vx;case 35675:return Ax;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return wx;case 5125:return Sx;case 36294:return bx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Bx(i,e){i.uniform1fv(this.addr,e)}function Lx(i,e){let t=da(e,this.size,2);i.uniform2fv(this.addr,t)}function Fx(i,e){let t=da(e,this.size,3);i.uniform3fv(this.addr,t)}function Nx(i,e){let t=da(e,this.size,4);i.uniform4fv(this.addr,t)}function Ux(i,e){let t=da(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ox(i,e){let t=da(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zx(i,e){let t=da(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kx(i,e){i.uniform1iv(this.addr,e)}function Gx(i,e){i.uniform2iv(this.addr,e)}function Vx(i,e){i.uniform3iv(this.addr,e)}function Hx(i,e){i.uniform4iv(this.addr,e)}function Wx(i,e){i.uniform1uiv(this.addr,e)}function Xx(i,e){i.uniform2uiv(this.addr,e)}function Qx(i,e){i.uniform3uiv(this.addr,e)}function qx(i,e){i.uniform4uiv(this.addr,e)}function Yx(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fc(pp):a=dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zx(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vp,r[a])}function Jx(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fc(mp):a=Ap;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $x(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gp,r[a])}function Kx(i){switch(i){case 5126:return Bx;case 35664:return Lx;case 35665:return Fx;case 35666:return Nx;case 35674:return Ux;case 35675:return Ox;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return Xx;case 36295:return Qx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return $x}}var _u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}},yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}},Mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function $d(i,e){i.seq.push(e),i.map[e.id]=e}function jx(i,e,t){let n=i.name,s=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),a=Au.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$d(t,c===void 0?new _u(o,i,e):new yu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Mu(o),$d(t,d)),t=d}}}var fa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var e1=37297,t1=0;function n1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jd=new kt;function i1(i){nn._getMatrix(jd,nn.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(nn.getTransfer(i)){case Wa:return[e,"LinearTransferOETF"];case on:return[e,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ep(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n1(i.getShaderSource(e),o)}else return r}function s1(i,e){let t=i1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r1={[Xh]:"Linear",[Qh]:"Reinhard",[qh]:"Cineon",[Yh]:"ACESFilmic",[Jh]:"AgX",[$h]:"Neutral",[Zh]:"Custom"};function a1(i,e){let t=r1[e];return t===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new F;function o1(){nn.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function c1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function To(i){return i!==""}function tp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(u1,f1)}function f1(i,e){let t=Jt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wu(t)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(d1,p1)}function p1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var m1={[go]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function g1(i){return m1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v1={[ca]:"ENVMAP_MODE_REFRACTION"};function A1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":v1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x1={[Wh]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function _1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x1[i.combine]||"ENVMAP_BLENDING_NONE"}function y1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=g1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A1(t),d=_1(t),u=l1(t),f=c1(r),g=s.createProgram(),A,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(To).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(To).join(`
`),p.length>0&&(p+=`
`)):(A=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?Jt.tonemapping_pars_fragment:"",t.toneMapping!==es?a1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,s1("linearToOutputTexel",t.outputColorSpace),o1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),a=wu(a),a=tp(a,t),a=np(a,t),o=wu(o),o=tp(o,t),o=np(o,t),a=ip(a),o=ip(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=m+A+a,E=m+p+o,_=Kd(s,s.VERTEX_SHADER,w),b=Kd(s,s.FRAGMENT_SHADER,E);s.attachShader(g,_),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(D){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(_)||"",R=s.getShaderInfoLog(b)||"",T=I.trim(),W=V.trim(),$=R.trim(),q=!0,le=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,b);else{let te=ep(s,_,"vertex"),ae=ep(s,b,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+T+`
`+te+`
`+ae)}else T!==""?Nt("WebGLProgram: Program Info Log:",T):(W===""||$==="")&&(le=!1);le&&(D.diagnostics={runnable:q,programLog:T,vertexShader:{log:W,prefix:A},fragmentShader:{log:$,prefix:p}})}s.deleteShader(_),s.deleteShader(b),v=new fa(s,g),y=h1(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,e1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}var M1=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=M1++,this.code=e,this.usedTimes=0}};function w1(i){return i===Xs||i===wo||i===So}function S1(i,e,t,n,s,r){let a=new qa,o=new Su,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,y,N,D,I,V){let R=D.fog,T=I.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=e.get(v.envMap||W,$),le=u[v.type],te=n.precision;v.precision!==null&&(te=n.getMaxPrecision(v.precision),te!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",te,"instead."));let ae=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ge=ae!==void 0?ae.length:0,Te=0;T.morphAttributes.position!==void 0&&(Te=1),T.morphAttributes.normal!==void 0&&(Te=2),T.morphAttributes.color!==void 0&&(Te=3);let Fe,J,He,Ne;if(le){let ke=ns[le];Fe=ke.vertexShader,J=ke.fragmentShader}else{Fe=v.vertexShader,J=v.fragmentShader;let ke=o.getVertexShaderStage(v),P=o.getFragmentShaderStage(v);o.update(v,ke,P),He=ke.id,Ne=P.id}let et=i.getRenderTarget(),Be=i.state.buffers.depth.getReversed(),$e=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,vt=!!v.map,wt=!!v.matcap,ce=!!q,Y=ce&&q.isPMREMTexture===!0,j=!!v.aoMap,ie=!!v.lightMap,we=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,at=!!v.displacementMap,Ke=!!v.emissiveMap,_t=!!v.metalnessMap,Pe=!!v.roughnessMap,At=v.anisotropy>0,L=v.clearcoat>0,Gt=v.diffuseRoughness>0,ht=v.dispersion>0,yt=v.retroreflectivity>0,De=v.iridescence>0,Dt=v.sheen>0,ut=v.transmission>0,ft=At&&!!v.anisotropyMap,C=L&&!!v.clearcoatMap,M=L&&!!v.clearcoatNormalMap,ne=L&&!!v.clearcoatRoughnessMap,_e=Gt&&!!v.diffuseRoughnessMap,pe=De&&!!v.iridescenceMap,Ye=De&&!!v.iridescenceThicknessMap,Ze=Dt&&!!v.sheenColorMap,de=Dt&&!!v.sheenRoughnessMap,oe=!!v.specularMap,ze=!!v.specularColorMap,z=!!v.specularIntensityMap,ve=ut&&!!v.transmissionMap,se=ut&&!!v.thicknessMap,Xe=!!v.gradientMap,ye=!!v.alphaMap,Qe=v.alphaTest>0,xt=!!v.alphaHash,St=!!v.extensions,Me=es;v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Me=i.toneMapping);let st=Y?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Pt={shaderID:le,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:J,defines:v.defines,customVertexShaderID:He,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:te,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:$e,instancingColor:$e&&I.instanceColor!==null,instancingMorph:$e&&I.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:nn.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:vt,matcap:wt,envMap:ce,envMapMode:ce&&q.mapping,envMapPMREM:Y,envMapMaxLod:Y?st.length-1:null,envMapSize:Y?st[0].width:null,aoMap:j,lightMap:ie,bumpMap:we,normalMap:Ee,displacementMap:at,emissiveMap:Ke,normalMapObjectSpace:Ee&&v.normalMapType===_d,normalMapTangentSpace:Ee&&v.normalMapType===ru,packedNormalMap:Ee&&v.normalMapType===ru&&w1(v.normalMap.format),metalnessMap:_t,roughnessMap:Pe,anisotropy:At,anisotropyMap:ft,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:ne,diffuseRoughness:Gt,diffuseRoughnessMap:_e,dispersion:ht,retroreflection:yt,iridescence:De,iridescenceMap:pe,iridescenceThicknessMap:Ye,sheen:Dt,sheenColorMap:Ze,sheenRoughnessMap:de,specularMap:oe,specularColorMap:ze,specularIntensityMap:z,transmission:ut,transmissionMap:ve,thicknessMap:se,gradientMap:Xe,opaque:v.transparent===!1&&v.blending===oa&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:Qe,alphaHash:xt,combine:v.combine,mapUv:vt&&f(v.map.channel),aoMapUv:j&&f(v.aoMap.channel),lightMapUv:ie&&f(v.lightMap.channel),bumpMapUv:we&&f(v.bumpMap.channel),normalMapUv:Ee&&f(v.normalMap.channel),displacementMapUv:at&&f(v.displacementMap.channel),emissiveMapUv:Ke&&f(v.emissiveMap.channel),metalnessMapUv:_t&&f(v.metalnessMap.channel),roughnessMapUv:Pe&&f(v.roughnessMap.channel),anisotropyMapUv:ft&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:de&&f(v.sheenRoughnessMap.channel),specularMapUv:oe&&f(v.specularMap.channel),specularColorMapUv:ze&&f(v.specularColorMap.channel),specularIntensityMapUv:z&&f(v.specularIntensityMap.channel),transmissionMapUv:ve&&f(v.transmissionMap.channel),thicknessMapUv:se&&f(v.thicknessMap.channel),alphaMapUv:ye&&f(v.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Ee||At),vertexNormals:!!T.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!T.attributes.uv&&(vt||ye),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||T.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Be,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Te,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:V.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:vt&&v.map.isVideoTexture===!0&&nn.getTransfer(v.map.colorSpace)===on,decodeVideoTextureEmissive:Ke&&v.emissiveMap.isVideoTexture===!0&&nn.getTransfer(v.emissiveMap.colorSpace)===on,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===qn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:St&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&v.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function A(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)y.push(N),y.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(p(y,v),m(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function p(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let y=u[v.type],N;if(y){let D=ns[y];N=zd.clone(D.uniforms)}else N=v.uniforms;return N}function E(v,y){let N=h.get(y);return N!==void 0?++N.usedTimes:(N=new y1(i,y,v,s),c.push(N),h.set(y,N)),N}function _(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:w,acquireProgram:E,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function b1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ap(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,A,p,m){let w=i[e];return w===void 0?(w={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:p,group:m},i[e]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=g,w.materialVariant=a(u),w.groupOrder=A,w.renderOrder=u.renderOrder,w.z=p,w.group=m),e++,w}function l(u,f,g,A,p,m,w){w.reversedDepth===!0&&(p=-p);let E=o(u,f,g,A,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,A,p,m){let w=o(u,f,g,A,p,m);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,f){t.length>1&&t.sort(u||E1),n.length>1&&n.sort(f||rp),s.length>1&&s.sort(f||rp)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function T1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ap,i.set(n,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Et};break;case"SpotLight":t={position:new F,direction:new F,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function P1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R1=0;function D1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I1(i){let e=new C1,t=P1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Vt,a=new Vt;function o(c){let h=0,d=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,g=0,A=0,p=0,m=0,w=0,E=0,_=0,b=0,S=0,v=0,y=0,N=0,D=0;c.sort(D1);for(let V=0,R=c.length;V<R;V++){let T=c[V],W=T.color,$=T.intensity,q=T.distance,le=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Xs?le=T.shadow.map.texture:le=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=W.r*$,d+=W.g*$,u+=W.b*$;else if(T.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(T.sh.coefficients[te],$);D++}else if(T.isSunLight){let te=e.get(T);if(te.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ae=T.shadow,ge=t.get(T);ge.shadowIntensity=ae.intensity,ge.shadowBias=ae.bias,ge.shadowNormalBias=ae.normalBias,ge.shadowRadius=ae.radius,ge.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[g]=ge,n.sunShadowMap[g]=le;let Te=ae.getViewportCount();for(let Fe=0;Fe<Te;Fe++)n.sunShadowMatrix[A+Fe]=ae.getMatrix(Fe),n.sunShadowCascade[A+Fe]=ae._cascadeData[Fe];A+=Te,g++}n.sun[f]=te,f++}else if(T.isDirectionalLight){let te=e.get(T);if(te.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ae=T.shadow,ge=t.get(T);ge.shadowIntensity=ae.intensity,ge.shadowBias=ae.bias,ge.shadowNormalBias=ae.normalBias,ge.shadowRadius=ae.radius,ge.shadowMapSize=ae.mapSize,n.directionalShadow[p]=ge,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=T.shadow.matrix,b++}n.directional[p]=te,p++}else if(T.isSpotLight){let te=e.get(T);te.position.setFromMatrixPosition(T.matrixWorld),te.color.copy(W).multiplyScalar($),te.distance=q,te.coneCos=Math.cos(T.angle),te.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),te.decay=T.decay,n.spot[w]=te;let ae=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,ae.updateMatrices(T),T.castShadow&&N++),n.spotLightMatrix[w]=ae.matrix,T.castShadow){let ge=t.get(T);ge.shadowIntensity=ae.intensity,ge.shadowBias=ae.bias,ge.shadowNormalBias=ae.normalBias,ge.shadowRadius=ae.radius,ge.shadowMapSize=ae.mapSize,n.spotShadow[w]=ge,n.spotShadowMap[w]=le,v++}w++}else if(T.isRectAreaLight){let te=e.get(T);te.color.copy(W).multiplyScalar($),te.halfWidth.set(T.width*.5,0,0),te.halfHeight.set(0,T.height*.5,0),n.rectArea[E]=te,E++}else if(T.isPointLight){let te=e.get(T);if(te.color.copy(T.color).multiplyScalar(T.intensity),te.distance=T.distance,te.decay=T.decay,T.castShadow){let ae=T.shadow,ge=t.get(T);ge.shadowIntensity=ae.intensity,ge.shadowBias=ae.bias,ge.shadowNormalBias=ae.normalBias,ge.shadowRadius=ae.radius,ge.shadowMapSize=ae.mapSize,ge.shadowCameraNear=ae.camera.near,ge.shadowCameraFar=ae.camera.far,n.pointShadow[m]=ge,n.pointShadowMap[m]=le,n.pointShadowMatrix[m]=T.shadow.matrix,S++}n.point[m]=te,m++}else if(T.isHemisphereLight){let te=e.get(T);te.skyColor.copy(T.color).multiplyScalar($),te.groundColor.copy(T.groundColor).multiplyScalar($),n.hemi[_]=te,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==w||I.rectAreaLength!==E||I.hemiLength!==_||I.numSunShadows!==g||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==y||I.numLightProbes!==D)&&(n.sun.length=f,n.directional.length=p,n.spot.length=w,n.rectArea.length=E,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=D,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=w,I.rectAreaLength=E,I.hemiLength=_,I.numSunShadows=g,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=y,I.numLightProbes=D,n.version=R1++)}function l(c,h){let d=0,u=0,f=0,g=0,A=0,p=0,m=h.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let _=c[w];if(_.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(_.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let b=n.rectArea[A];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),A++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function op(i){let e=new I1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new op(i),e.set(s,[o])):r>=a.length?(o=new op(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`,N1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],U1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],lp=new Vt,Eo=new F,xu=new F;function O1(i,e,t){let n=new lr,s=new Oe,r=new Oe,a=new Rt,o=new Dl,l=new Il,c={},h=t.maxTextureSize,d={[Ws]:qn,[qn]:Ws,[ln]:ln},u=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:L1,fragmentShader:F1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ot(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let m=this.type;this.render=function(S,v,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ed&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=go);let N=i.getRenderTarget(),D=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(mr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let R=m!==this.type;R&&v.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(W=>W.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,W=S.length;T<W;T++){let $=S[T],q=$.shadow;if(q===void 0){Nt("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let le=q.getFrameExtents();s.multiply(le),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,q.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=te,q.map===null||R===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===aa){if($.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new wn(s.x,s.y,{format:Xs,type:Oi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new Ui(s.x,s.y,Si),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=gs,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Bn,q.map.depthTexture.magFilter=Bn}else $.isPointLight?(q.map=new Co(s.x),q.map.depthTexture=new ja(s.x,gi)):(q.map=new wn(s.x,s.y),q.map.depthTexture=new Ui(s.x,s.y,gi)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=gs,this.type===go?(q.map.depthTexture.compareFunction=te?au:bo,q.map.depthTexture.minFilter=Mn,q.map.depthTexture.magFilter=Mn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Bn,q.map.depthTexture.magFilter=Bn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ae=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,y);let ge=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:y.layers;for(let Te=0;Te<ae;Te++){let Fe=q.getCamera(Te);if($.isPointLight){let J=q.camera,He=q.matrix,Ne=$.distance||J.far;Ne!==J.far&&(J.far=Ne,J.updateProjectionMatrix()),Eo.setFromMatrixPosition($.matrixWorld),J.position.copy(Eo),xu.copy(J.position),xu.add(N1[Te]),J.up.copy(U1[Te]),J.lookAt(xu),J.updateMatrixWorld(),He.makeTranslation(-Eo.x,-Eo.y,-Eo.z),lp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),q._frustum.setFromProjectionMatrix(lp,J.coordinateSystem,J.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(q.map),i.clear());let J=q.getViewport(Te);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),V.viewport(a)}n=q.getFrustum(Te),_(v,y,Fe,$,ge,this.type)}q.isPointLightShadow!==!0&&this.type===aa&&w(q,y),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(N,D,I)};function w(S,v){let y=e.update(A);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:Xs,type:Oi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,y,u,A,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,y,f,A,null)}function E(S,v,y,N){let D=null,I=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)D=I;else if(D=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=D.uuid,R=v.uuid,T=c[V];T===void 0&&(T={},c[V]=T);let W=T[R];W===void 0&&(W=D.clone(),T[R]=W,v.addEventListener("dispose",b)),D=W}if(D.visible=v.visible,D.wireframe=v.wireframe,N===aa?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:d[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,y.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=i.properties.get(D);V.light=y}return D}function _(S,v,y,N,D,I){if(S.visible===!1)return;if(S.layers.test(D)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===aa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let T=e.update(S),W=S.material;if(Array.isArray(W)){let $=T.groups;for(let q=0,le=$.length;q<le;q++){let te=$[q],ae=W[te.materialIndex];if(ae&&ae.visible){let ge=E(S,ae,N,I);S.onBeforeShadow(i,S,v,y,T,ge,te),i.renderBufferDirect(y,null,T,ge,S,te),S.onAfterShadow(i,S,v,y,T,ge,te)}}}else if(W.visible){let $=E(S,W,N,I);S.onBeforeShadow(i,S,v,y,T,$,null),i.renderBufferDirect(y,null,T,$,S,null),S.onAfterShadow(i,S,v,y,T,$,null)}}let R=S.children;for(let T=0,W=R.length;T<W;T++)_(R[T],v,y,N,D,I)}function b(S){S.target.removeEventListener("dispose",b);for(let y in c){let N=c[y],D=S.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function z1(i,e){function t(){let z=!1,ve=new Rt,se=null,Xe=new Rt(0,0,0,0);return{setMask:function(ye){se!==ye&&!z&&(i.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){z=ye},setClear:function(ye,Qe,xt,St,Me){Me===!0&&(ye*=St,Qe*=St,xt*=St),ve.set(ye,Qe,xt,St),Xe.equals(ve)===!1&&(i.clearColor(ye,Qe,xt,St),Xe.copy(ve))},reset:function(){z=!1,se=null,Xe.set(-1,0,0,0)}}}function n(){let z=!1,ve=!1,se=null,Xe=null,ye=null;return{setReversed:function(Qe){if(ve!==Qe){let xt=e.get("EXT_clip_control");Qe?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),ve=Qe;let St=ye;ye=null,this.setClear(St)}},getReversed:function(){return ve},setTest:function(Qe){Qe?Be(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(Qe){se!==Qe&&!z&&(i.depthMask(Qe),se=Qe)},setFunc:function(Qe){if(ve&&(Qe=Dd[Qe]),Xe!==Qe){switch(Qe){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xe=Qe}},setLocked:function(Qe){z=Qe},setClear:function(Qe){ye!==Qe&&(ye=Qe,ve&&(Qe=1-Qe),i.clearDepth(Qe))},reset:function(){z=!1,se=null,Xe=null,ye=null,ve=!1}}}function s(){let z=!1,ve=null,se=null,Xe=null,ye=null,Qe=null,xt=null,St=null,Me=null;return{setTest:function(st){z||(st?Be(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(st){ve!==st&&!z&&(i.stencilMask(st),ve=st)},setFunc:function(st,Pt,ke){(se!==st||Xe!==Pt||ye!==ke)&&(i.stencilFunc(st,Pt,ke),se=st,Xe=Pt,ye=ke)},setOp:function(st,Pt,ke){(Qe!==st||xt!==Pt||St!==ke)&&(i.stencilOp(st,Pt,ke),Qe=st,xt=Pt,St=ke)},setLocked:function(st){z=st},setClear:function(st){Me!==st&&(i.clearStencil(st),Me=st)},reset:function(){z=!1,ve=null,se=null,Xe=null,ye=null,Qe=null,xt=null,St=null,Me=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],A=null,p=!1,m=null,w=null,E=null,_=null,b=null,S=null,v=null,y=new Et(0,0,0),N=0,D=!1,I=null,V=null,R=null,T=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,le=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(te)[1]),q=le>=1):te.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),q=le>=2);let ae=null,ge={},Te=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),J=new Rt().fromArray(Te),He=new Rt().fromArray(Fe);function Ne(z,ve,se,Xe){let ye=new Uint8Array(4),Qe=i.createTexture();i.bindTexture(z,Qe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<se;xt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Xe,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ve+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Qe}let et={};et[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Be(i.DEPTH_TEST),a.setFunc(Zr),we(!1),Ee(kh),Be(i.CULL_FACE),j(mr);function Be(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function $e(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Re(z,ve){return u[z]!==ve?(i.bindFramebuffer(z,ve),u[z]=ve,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function vt(z,ve){let se=g,Xe=!1;if(z){se=f.get(ve),se===void 0&&(se=[],f.set(ve,se));let ye=z.textures;if(se.length!==ye.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Qe=0,xt=ye.length;Qe<xt;Qe++)se[Qe]=i.COLOR_ATTACHMENT0+Qe;se.length=ye.length,Xe=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Xe=!0);Xe&&i.drawBuffers(se)}function wt(z){return A!==z?(i.useProgram(z),A=z,!0):!1}let ce={[vr]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};ce[Wl]=i.MIN,ce[id]=i.MAX;let Y={[sd]:i.ZERO,[ys]:i.ONE,[rd]:i.SRC_COLOR,[Hh]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[vo]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function j(z,ve,se,Xe,ye,Qe,xt,St,Me,st){if(z===mr){p===!0&&($e(i.BLEND),p=!1);return}if(p===!1&&(Be(i.BLEND),p=!0),z!==gr){if(z!==m||st!==D){if((w!==vr||b!==vr)&&(i.blendEquation(i.FUNC_ADD),w=vr,b=vr),st)switch(z){case oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",z);break}else switch(z){case oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",z);break}E=null,_=null,S=null,v=null,y.set(0,0,0),N=0,m=z,D=st}return}ye=ye||ve,Qe=Qe||se,xt=xt||Xe,(ve!==w||ye!==b)&&(i.blendEquationSeparate(ce[ve],ce[ye]),w=ve,b=ye),(se!==E||Xe!==_||Qe!==S||xt!==v)&&(i.blendFuncSeparate(Y[se],Y[Xe],Y[Qe],Y[xt]),E=se,_=Xe,S=Qe,v=xt),(St.equals(y)===!1||Me!==N)&&(i.blendColor(St.r,St.g,St.b,Me),y.copy(St),N=Me),m=z,D=!1}function ie(z,ve){z.side===ln?$e(i.CULL_FACE):Be(i.CULL_FACE);let se=z.side===qn;ve&&(se=!se),we(se),z.blending===oa&&z.transparent===!1?j(mr):j(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Xe=z.stencilWrite;o.setTest(Xe),Xe&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ke(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Be(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function Ee(z){z!==Kf?(Be(i.CULL_FACE),z!==V&&(z===kh?i.cullFace(i.BACK):z===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),V=z}function at(z){z!==R&&(q&&i.lineWidth(z),R=z)}function Ke(z,ve,se){z?(Be(i.POLYGON_OFFSET_FILL),(T!==ve||W!==se)&&(T=ve,W=se,a.getReversed()&&(ve=-ve,se=-se),i.polygonOffset(ve,se))):$e(i.POLYGON_OFFSET_FILL)}function _t(z){z?Be(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function Pe(z){z===void 0&&(z=i.TEXTURE0+$-1),ae!==z&&(i.activeTexture(z),ae=z)}function At(z,ve,se){se===void 0&&(ae===null?se=i.TEXTURE0+$-1:se=ae);let Xe=ge[se];Xe===void 0&&(Xe={type:void 0,texture:void 0},ge[se]=Xe),(Xe.type!==z||Xe.texture!==ve)&&(ae!==se&&(i.activeTexture(se),ae=se),i.bindTexture(z,ve||et[z]),Xe.type=z,Xe.texture=ve)}function L(){let z=ge[ae];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function yt(){try{i.texSubImage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function De(){try{i.texSubImage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function ft(){try{i.texStorage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function C(){try{i.texStorage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function M(){try{i.texImage2D(...arguments)}catch(z){zt("WebGLState:",z)}}function ne(){try{i.texImage3D(...arguments)}catch(z){zt("WebGLState:",z)}}function _e(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function pe(z,ve){d[z]!==ve&&(i.pixelStorei(z,ve),d[z]=ve)}function Ye(z){J.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),J.copy(z))}function Ze(z){He.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),He.copy(z))}function de(z,ve){let se=c.get(ve);se===void 0&&(se=new WeakMap,c.set(ve,se));let Xe=se.get(z);Xe===void 0&&(Xe=i.getUniformBlockIndex(ve,z.name),i.uniformBlockBinding(ve,Xe,Xe),se.set(z,Xe))}function oe(z,ve,se){let ye=c.get(ve).get(z);l[ye]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,se),l[ye]=se)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ae=null,ge={},u={},l={},f=new WeakMap,g=[],A=null,p=!1,m=null,w=null,E=null,_=null,b=null,S=null,v=null,y=new Et(0,0,0),N=0,D=!1,I=null,V=null,R=null,T=null,W=null,J.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Be,disable:$e,bindFramebuffer:Re,drawBuffers:vt,useProgram:wt,setBlending:j,setMaterial:ie,setFlipSided:we,setCullFace:Ee,setLineWidth:at,setPolygonOffset:Ke,setScissorTest:_t,activeTexture:Pe,bindTexture:At,unbindTexture:L,compressedTexImage2D:Gt,compressedTexImage3D:ht,texImage2D:M,texImage3D:ne,pixelStorei:pe,getParameter:_e,updateUBOMapping:de,uniformBlockBinding:oe,texStorage2D:ft,texStorage3D:C,texSubImage2D:yt,texSubImage3D:De,compressedTexSubImage2D:Dt,compressedTexSubImage3D:ut,scissor:Ye,viewport:Ze,reset:ze}}function k1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,A=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return p?new OffscreenCanvas(C,M):Jr("canvas")}function w(C,M,ne){let _e=1,pe=ft(C);if((pe.width>ne||pe.height>ne)&&(_e=ne/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ye=Math.floor(_e*pe.width),Ze=Math.floor(_e*pe.height);u===void 0&&(u=m(Ye,Ze));let de=M?m(Ye,Ze):u;return de.width=Ye,de.height=Ze,de.getContext("2d").drawImage(C,0,0,Ye,Ze),Nt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ye+"x"+Ze+")."),de}else return"data"in C&&Nt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),C;return C}function E(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,M,ne,_e,pe,Ye=!1){if(C!==null){if(i[C]!==void 0)return i[C];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ze;_e&&(Ze=e.get("EXT_texture_norm16"),Ze||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=M;if(M===i.RED&&(ne===i.FLOAT&&(de=i.R32F),ne===i.HALF_FLOAT&&(de=i.R16F),ne===i.UNSIGNED_BYTE&&(de=i.R8),ne===i.UNSIGNED_SHORT&&Ze&&(de=Ze.R16_EXT),ne===i.SHORT&&Ze&&(de=Ze.R16_SNORM_EXT)),M===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.R8UI),ne===i.UNSIGNED_SHORT&&(de=i.R16UI),ne===i.UNSIGNED_INT&&(de=i.R32UI),ne===i.BYTE&&(de=i.R8I),ne===i.SHORT&&(de=i.R16I),ne===i.INT&&(de=i.R32I)),M===i.RG&&(ne===i.FLOAT&&(de=i.RG32F),ne===i.HALF_FLOAT&&(de=i.RG16F),ne===i.UNSIGNED_BYTE&&(de=i.RG8),ne===i.UNSIGNED_SHORT&&Ze&&(de=Ze.RG16_EXT),ne===i.SHORT&&Ze&&(de=Ze.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RG8UI),ne===i.UNSIGNED_SHORT&&(de=i.RG16UI),ne===i.UNSIGNED_INT&&(de=i.RG32UI),ne===i.BYTE&&(de=i.RG8I),ne===i.SHORT&&(de=i.RG16I),ne===i.INT&&(de=i.RG32I)),M===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(de=i.RGB16UI),ne===i.UNSIGNED_INT&&(de=i.RGB32UI),ne===i.BYTE&&(de=i.RGB8I),ne===i.SHORT&&(de=i.RGB16I),ne===i.INT&&(de=i.RGB32I)),M===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),ne===i.UNSIGNED_INT&&(de=i.RGBA32UI),ne===i.BYTE&&(de=i.RGBA8I),ne===i.SHORT&&(de=i.RGBA16I),ne===i.INT&&(de=i.RGBA32I)),M===i.RGB&&(ne===i.UNSIGNED_SHORT&&Ze&&(de=Ze.RGB16_EXT),ne===i.SHORT&&Ze&&(de=Ze.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),M===i.RGBA){let oe=Ye?Wa:nn.getTransfer(pe);ne===i.FLOAT&&(de=i.RGBA32F),ne===i.HALF_FLOAT&&(de=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(de=oe===on?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Ze&&(de=Ze.RGBA16_EXT),ne===i.SHORT&&Ze&&(de=Ze.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function v(C,M){let ne;return C?M===null||M===gi||M===xr?ne=i.DEPTH24_STENCIL8:M===Si?ne=i.DEPTH32F_STENCIL8:M===ha&&(ne=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gi||M===xr?ne=i.DEPTH_COMPONENT24:M===Si?ne=i.DEPTH_COMPONENT32F:M===ha&&(ne=i.DEPTH_COMPONENT16),ne}function y(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bn&&C.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function N(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),A.register(C,M,M)}function D(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),A.unregister(M))}function I(C){R(C.target)}function V(C){T(C.target)}function R(C){C.removeEventListener("dispose",I),D(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function T(C){C.removeEventListener("dispose",V),D(C),le(C)}function W(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?T(M):R(M))}g.clear(),d.clear()}function $(C){let M=n.get(C);if(M.__webglInit===void 0)return;let ne=C.source,_e=f.get(ne);if(_e){let pe=_e[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&q(C),Object.keys(_e).length===0&&f.delete(ne)}n.remove(C)}function q(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let ne=C.source,_e=f.get(ne);delete _e[M.__cacheKey],a.memory.textures--}function le(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ne=C.depthTexture;if(ne&&ne.renderTarget===C&&R(ne),C.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(M.__webglFramebuffer[pe]))for(let Ye=0;Ye<M.__webglFramebuffer[pe].length;Ye++)i.deleteFramebuffer(M.__webglFramebuffer[pe][Ye]);else i.deleteFramebuffer(M.__webglFramebuffer[pe]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[pe])}else{if(Array.isArray(M.__webglFramebuffer))for(let pe=0;pe<M.__webglFramebuffer.length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[pe]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pe=0;pe<M.__webglColorRenderbuffer.length;pe++)M.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[pe]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let _e=C.textures;for(let pe=0,Ye=_e.length;pe<Ye;pe++){let Ze=n.get(_e[pe]);Ze.__webglTexture&&(i.deleteTexture(Ze.__webglTexture),a.memory.textures--),n.remove(_e[pe])}n.remove(C)}let te=0;function ae(){te=0}function ge(){return te}function Te(C){te=C}function Fe(){let C=te;return C>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,C}function J(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function He(C,M){let ne=n.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&ne.__version!==C.version){let _e=C.image;if(_e===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(ne,C,M);return}}else C.isExternalTexture&&(ne.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+M)}function Ne(C,M){let ne=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ne.__version!==C.version){ie(ne,C,M);return}else C.isExternalTexture&&(ne.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+M)}function et(C,M){let ne=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ne.__version!==C.version){ie(ne,C,M);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+M)}function Be(C,M){let ne=n.get(C);if(C.version>0&&ne.__version!==C.version){we(ne,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+M)}let $e={[Os]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[ar]:i.MIRRORED_REPEAT},Re={[Bn]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[ql]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},vt={[Md]:i.NEVER,[ou]:i.ALWAYS,[wd]:i.LESS,[bo]:i.LEQUAL,[Sd]:i.EQUAL,[au]:i.GEQUAL,[bd]:i.GREATER,[Ed]:i.NOTEQUAL};function wt(C,M){if(M.type===Si&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===ql||M.magFilter===Ao||M.magFilter===Yn||M.minFilter===Mn||M.minFilter===ql||M.minFilter===Ao||M.minFilter===Yn)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$e[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$e[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$e[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Re[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Re[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,vt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bn||M.minFilter!==Ao&&M.minFilter!==Yn||M.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ce(C,M){let ne=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",I),N(M));let _e=M.source,pe=f.get(_e);pe===void 0&&(pe={},f.set(_e,pe));let Ye=J(M);if(Ye!==C.__cacheKey){pe[Ye]===void 0&&(pe[Ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),pe[Ye].usedTimes++;let Ze=pe[C.__cacheKey];Ze!==void 0&&(pe[C.__cacheKey].usedTimes--,Ze.usedTimes===0&&q(M)),C.__cacheKey=Ye,C.__webglTexture=pe[Ye].texture}return ne}function Y(C,M,ne){return Math.floor(Math.floor(C/ne)/M)}function j(C,M,ne,_e){let Ye=C.updateRanges;if(Ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ne,_e,M.data);else{Ye.sort((z,ve)=>z.start-ve.start);let Ze=0;for(let z=1;z<Ye.length;z++){let ve=Ye[Ze],se=Ye[z],Xe=ve.start+ve.count,ye=Y(se.start,M.width,4),Qe=Y(ve.start,M.width,4);se.start<=Xe+1&&ye===Qe&&Y(se.start+se.count-1,M.width,4)===ye?ve.count=Math.max(ve.count,se.start+se.count-ve.start):(++Ze,Ye[Ze]=se)}Ye.length=Ze+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),ze=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let z=0,ve=Ye.length;z<ve;z++){let se=Ye[z],Xe=Math.floor(se.start/4),ye=Math.ceil(se.count/4),Qe=Xe%M.width,xt=Math.floor(Xe/M.width),St=ye,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,xt),t.texSubImage2D(i.TEXTURE_2D,0,Qe,xt,St,Me,ne,_e,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function ie(C,M,ne){let _e=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(_e=i.TEXTURE_3D);let pe=ce(C,M),Ye=M.source;t.bindTexture(_e,C.__webglTexture,i.TEXTURE0+ne);let Ze=n.get(Ye);if(Ye.version!==Ze.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Me=nn.getPrimaries(nn.workingColorSpace),st=M.colorSpace===ws?null:nn.getPrimaries(M.colorSpace),Pt=M.colorSpace===ws||Me===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let oe=w(M.image,!1,s.maxTextureSize);oe=ut(M,oe);let ze=r.convert(M.format,M.colorSpace),z=r.convert(M.type),ve=S(M.internalFormat,ze,z,M.normalized,M.colorSpace,M.isVideoTexture);wt(_e,M);let se,Xe=M.mipmaps,ye=M.isVideoTexture!==!0,Qe=Ze.__version===void 0||pe===!0,xt=Ye.dataReady,St=y(M,oe);if(M.isDepthTexture)ve=v(M.format===Ms,M.type),Qe&&(ye?t.texStorage2D(i.TEXTURE_2D,1,ve,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,ve,oe.width,oe.height,0,ze,z,null));else if(M.isDataTexture)if(Xe.length>0){ye&&Qe&&t.texStorage2D(i.TEXTURE_2D,St,ve,Xe[0].width,Xe[0].height);for(let Me=0,st=Xe.length;Me<st;Me++)se=Xe[Me],ye?xt&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,ze,z,se.data):t.texImage2D(i.TEXTURE_2D,Me,ve,se.width,se.height,0,ze,z,se.data);M.generateMipmaps=!1}else ye?(Qe&&t.texStorage2D(i.TEXTURE_2D,St,ve,oe.width,oe.height),xt&&j(M,oe,ze,z)):t.texImage2D(i.TEXTURE_2D,0,ve,oe.width,oe.height,0,ze,z,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ye&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,St,ve,Xe[0].width,Xe[0].height,oe.depth);for(let Me=0,st=Xe.length;Me<st;Me++)if(se=Xe[Me],M.format!==zi)if(ze!==null)if(ye){if(xt)if(M.layerUpdates.size>0){let Pt=vu(se.width,se.height,M.format,M.type);for(let ke of M.layerUpdates){let P=se.data.subarray(ke*Pt/se.data.BYTES_PER_ELEMENT,(ke+1)*Pt/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ke,se.width,se.height,1,ze,P)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,se.width,se.height,oe.depth,ze,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ve,se.width,se.height,oe.depth,0,se.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?xt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,se.width,se.height,oe.depth,ze,z,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ve,se.width,se.height,oe.depth,0,ze,z,se.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ye&&Qe&&t.texStorage2D(i.TEXTURE_2D,St,ve,Xe[0].width,Xe[0].height);for(let Me=0,st=Xe.length;Me<st;Me++)se=Xe[Me],M.format!==zi?ze!==null?ye?xt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,ze,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ve,se.width,se.height,0,se.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?xt&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,ze,z,se.data):t.texImage2D(i.TEXTURE_2D,Me,ve,se.width,se.height,0,ze,z,se.data)}else if(M.isDataArrayTexture)if(ye){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,St,ve,oe.width,oe.height,oe.depth),xt)if(M.layerUpdates.size>0){let Me=vu(oe.width,oe.height,M.format,M.type);for(let st of M.layerUpdates){let Pt=oe.data.subarray(st*Me/oe.data.BYTES_PER_ELEMENT,(st+1)*Me/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,oe.width,oe.height,1,ze,z,Pt)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ze,z,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,oe.width,oe.height,oe.depth,0,ze,z,oe.data);else if(M.isData3DTexture)ye?(Qe&&t.texStorage3D(i.TEXTURE_3D,St,ve,oe.width,oe.height,oe.depth),xt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ze,z,oe.data)):t.texImage3D(i.TEXTURE_3D,0,ve,oe.width,oe.height,oe.depth,0,ze,z,oe.data);else if(M.isFramebufferTexture){if(Qe)if(ye)t.texStorage2D(i.TEXTURE_2D,St,ve,oe.width,oe.height);else{let Me=oe.width,st=oe.height;for(let Pt=0;Pt<St;Pt++)t.texImage2D(i.TEXTURE_2D,Pt,ve,Me,st,0,ze,z,null),Me>>=1,st>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),oe.parentNode!==Me){Me.appendChild(oe),d.add(M),Me.onpaint=st=>{let Pt=st.changedElements;for(let ke of d)Pt.includes(ke.image)&&(ke.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let Pt=i.RGBA,ke=i.RGBA,P=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pt,ke,P,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xe.length>0){if(ye&&Qe){let Me=ft(Xe[0]);t.texStorage2D(i.TEXTURE_2D,St,ve,Me.width,Me.height)}for(let Me=0,st=Xe.length;Me<st;Me++)se=Xe[Me],ye?xt&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ze,z,se):t.texImage2D(i.TEXTURE_2D,Me,ve,ze,z,se);M.generateMipmaps=!1}else if(ye){if(Qe){let Me=ft(oe);t.texStorage2D(i.TEXTURE_2D,St,ve,Me.width,Me.height)}xt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,z,oe)}else t.texImage2D(i.TEXTURE_2D,0,ve,ze,z,oe);E(M)&&M.mipmapsAutoUpdate===!0&&_(_e),Ze.__version=Ye.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function we(C,M,ne){if(M.image.length!==6)return;let _e=ce(C,M),pe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ne);let Ye=n.get(pe);if(pe.version!==Ye.__version||_e===!0){t.activeTexture(i.TEXTURE0+ne);let Ze=nn.getPrimaries(nn.workingColorSpace),de=M.colorSpace===ws?null:nn.getPrimaries(M.colorSpace),oe=M.colorSpace===ws||Ze===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ze=M.isCompressedTexture||M.image[0].isCompressedTexture,z=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let ke=0;ke<6;ke++)!ze&&!z?ve[ke]=w(M.image[ke],!0,s.maxCubemapSize):ve[ke]=z?M.image[ke].image:M.image[ke],ve[ke]=ut(M,ve[ke]);let se=ve[0],Xe=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),Qe=S(M.internalFormat,Xe,ye,M.normalized,M.colorSpace),xt=M.isVideoTexture!==!0,St=Ye.__version===void 0||_e===!0,Me=pe.dataReady,st=y(M,se);wt(i.TEXTURE_CUBE_MAP,M);let Pt;if(M.isDepthTexture){if(Qe=v(M.format===Ms,M.type),St)if(xt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Qe,se.width,se.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Qe,se.width,se.height,0,Xe,ye,null)}else if(ze){xt&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Qe,se.width,se.height);for(let ke=0;ke<6;ke++){Pt=ve[ke].mipmaps;for(let P=0;P<Pt.length;P++){let ue=Pt[P];M.format!==zi?Xe!==null?xt?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,P,0,0,ue.width,ue.height,Xe,ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,P,Qe,ue.width,ue.height,0,ue.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,P,0,0,ue.width,ue.height,Xe,ye,ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,P,Qe,ue.width,ue.height,0,Xe,ye,ue.data)}}}else{if(Pt=M.mipmaps,xt&&St){Pt.length>0&&st++;let ke=ft(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Qe,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(z){xt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ve[ke].width,ve[ke].height,Xe,ye,ve[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Qe,ve[ke].width,ve[ke].height,0,Xe,ye,ve[ke].data);for(let P=0;P<Pt.length;P++){let K=Pt[P].image[ke].image;xt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,P+1,0,0,K.width,K.height,Xe,ye,K.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,P+1,Qe,K.width,K.height,0,Xe,ye,K.data)}}else{xt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Xe,ye,ve[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Qe,Xe,ye,ve[ke]);for(let P=0;P<Pt.length;P++){let ue=Pt[P];xt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,P+1,0,0,Xe,ye,ue.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,P+1,Qe,Xe,ye,ue.image[ke])}}}E(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ye.__version=pe.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Ee(C,M,ne,_e,pe,Ye){let Ze=r.convert(ne.format,ne.colorSpace),de=r.convert(ne.type),oe=S(ne.internalFormat,Ze,de,ne.normalized,ne.colorSpace),ze=n.get(M),z=n.get(ne);if(z.__renderTarget=M,!ze.__hasExternalTextures){let ve=Math.max(1,M.width>>Ye),se=Math.max(1,M.height>>Ye);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ye,oe,ve,se,M.depth,0,Ze,de,null):t.texImage2D(pe,Ye,oe,ve,se,0,Ze,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),De(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,pe,z.__webglTexture,0,yt(M)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,pe,z.__webglTexture,Ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,M,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let _e=M.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,Ye=v(M.stencilBuffer,pe),Ze=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;De(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(M),Ye,M.width,M.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(M),Ye,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ye,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ze,i.RENDERBUFFER,C)}else{let _e=M.textures;for(let pe=0;pe<_e.length;pe++){let Ye=_e[pe],Ze=r.convert(Ye.format,Ye.colorSpace),de=r.convert(Ye.type),oe=S(Ye.internalFormat,Ze,de,Ye.normalized,Ye.colorSpace);De(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(M),oe,M.width,M.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(M),oe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,oe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(C,M,ne){let _e=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(M.depthTexture);pe.__renderTarget=M;let Ye=_e?M.depthTexture.image[0]:M.depthTexture.image;(!pe.__webglTexture||Ye.width!==M.width||Ye.height!==M.height)&&(Ye.width=M.width,Ye.height=M.height,M.depthTexture.needsUpdate=!0),_e?Be(M.depthTexture,0):He(M.depthTexture,0);let Ze=pe.__webglTexture,de=yt(M),oe=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,ze=M.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===gs)De(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ze,oe,Ze,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,ze,oe,Ze,0);else if(M.depthTexture.format===Ms)De(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ze,oe,Ze,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,ze,oe,Ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(C){let M=n.get(C),ne=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let _e=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),_e){let pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=_e}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)Ke(M.__webglFramebuffer[_e],C,_e);else C.texture.mipmaps.length>0?Ke(M.__webglFramebuffer[0],C,0):Ke(M.__webglFramebuffer,C,0);else if(ne){M.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[_e]),M.__webglDepthbuffer[_e]===void 0)M.__webglDepthbuffer[_e]=i.createRenderbuffer(),at(M.__webglDepthbuffer[_e],C,!1);else{let pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=M.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),at(M.__webglDepthbuffer,C,!1);else{let pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(C,M,ne){let _e=n.get(C);M!==void 0&&Ee(_e.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&_t(C)}function At(C){let M=C.texture,ne=n.get(C),_e=n.get(M);C.addEventListener("dispose",V),N(C);let pe=C.textures,Ye=C.isWebGLCubeRenderTarget===!0,Ze=pe.length>1;if(Ze||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=M.version,a.memory.textures++),Ye){ne.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps.length>0){ne.__webglFramebuffer[de]=[];for(let oe=0;oe<M.mipmaps.length;oe++)ne.__webglFramebuffer[de][oe]=i.createFramebuffer()}else ne.__webglFramebuffer[de]=i.createFramebuffer()}else{if(M.mipmaps.length>0){ne.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)ne.__webglFramebuffer[de]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ze)for(let de=0,oe=pe.length;de<oe;de++){let ze=n.get(pe[de]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&De(C)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let de=0;de<pe.length;de++){let oe=pe[de];ne.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[de]);let ze=r.convert(oe.format,oe.colorSpace),z=r.convert(oe.type),ve=S(oe.internalFormat,ze,z,oe.normalized,oe.colorSpace,C.isXRRenderTarget===!0),se=yt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ve,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ne.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),at(ne.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ye){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),wt(i.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)Ee(ne.__webglFramebuffer[de][oe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,oe);else Ee(ne.__webglFramebuffer[de],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);E(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ze){for(let de=0,oe=pe.length;de<oe;de++){let ze=pe[de],z=n.get(ze),ve=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,z.__webglTexture),wt(ve,ze),Ee(ne.__webglFramebuffer,C,ze,i.COLOR_ATTACHMENT0+de,ve,0),E(ze)&&_(ve)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,_e.__webglTexture),wt(de,M),M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)Ee(ne.__webglFramebuffer[oe],C,M,i.COLOR_ATTACHMENT0,de,oe);else Ee(ne.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,de,0);E(M)?_(de):M.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&_t(C)}function L(C){let M=C.textures;for(let ne=0,_e=M.length;ne<_e;ne++){let pe=M[ne];if(E(pe)&&pe.mipmapsAutoUpdate===!0){let Ye=b(C),Ze=n.get(pe).__webglTexture;t.bindTexture(Ye,Ze),_(Ye),t.unbindTexture()}}}let Gt=[];function ht(C){if(C.samples>0){if(De(C)===!1){let M=C.textures,ne=C.width,_e=C.height,pe=i.COLOR_BUFFER_BIT,Ye=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ze=n.get(C),de=M.length>1;if(de)for(let ze=0;ze<M.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let ze=0;ze<M.length;ze++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[ze]);let z=n.get(M[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,pe,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+ze),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Gt.push(Ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ze=0;ze<M.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[ze]);let z=n.get(M[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function yt(C){return Math.min(s.maxSamples,C.samples)}function De(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Dt(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function ut(C,M){let ne=C.colorSpace,_e=C.format,pe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ne!==Ha&&ne!==ws&&(nn.getTransfer(ne)===on?(_e!==zi||pe!==mi)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",ne)),M}function ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=ae,this.getTextureUnits=ge,this.setTextureUnits=Te,this.setTexture2D=He,this.setTexture2DArray=Ne,this.setTexture3D=et,this.setTextureCube=Be,this.rebindTextures=Pe,this.setupRenderTarget=At,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=De,this.dispose=W}function G1(i,e){function t(n,s=ws){let r,a=nn.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===eu)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===zi)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===ua)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===xo||n===_o||n===yo||n===Mo)if(a===on)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===wo||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return a===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===Ac||n===xc||n===_c||n===yc||n===Mc||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===bc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return a===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Cc||n===So||n===Pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:V1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends Zi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,A=typeof XRWebGLBinding<"u",p=new Eu,m={},w=t.getContextAttributes(),E=null,_=null,b=[],S=[],v=new Oe,y=null,N=null,D=new kn;D.viewport=new Rt;let I=new kn;I.viewport=new Rt;let V=[D,I],R=new Hl,T=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let He=b[J];return He===void 0&&(He=new ea,b[J]=He),He.getTargetRaySpace()},this.getControllerGrip=function(J){let He=b[J];return He===void 0&&(He=new ea,b[J]=He),He.getGripSpace()},this.getHand=function(J){let He=b[J];return He===void 0&&(He=new ea,b[J]=He),He.getHandSpace()};function $(J){let He=S.indexOf(J.inputSource);if(He===-1)return;let Ne=b[He];Ne!==void 0&&(Ne.update(J.inputSource,J.frame,c||a),Ne.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",le);for(let J=0;J<b.length;J++){let He=S[J];He!==null&&(S[J]=null,b[J].disconnect(He))}T=null,W=null,p.reset();for(let J in m)delete m[J];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,_=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&A&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",q),s.addEventListener("inputsourceschange",le),w.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,et=null,Be=null;w.depth&&(Be=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=w.stencil?Ms:gs,et=w.stencil?xr:gi);let $e={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new wn(u.textureWidth,u.textureHeight,{format:zi,type:mi,depthTexture:new Ui(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ne={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new wn(f.framebufferWidth,f.framebufferHeight,{format:zi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(J){for(let He=0;He<J.removed.length;He++){let Ne=J.removed[He],et=S.indexOf(Ne);et>=0&&(S[et]=null,b[et].disconnect(Ne))}for(let He=0;He<J.added.length;He++){let Ne=J.added[He],et=S.indexOf(Ne);if(et===-1){for(let $e=0;$e<b.length;$e++)if($e>=S.length){S.push(Ne),et=$e;break}else if(S[$e]===null){S[$e]=Ne,et=$e;break}if(et===-1)break}let Be=b[et];Be&&Be.connect(Ne)}}function te(J,He){He===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(He.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let He=J.near,Ne=J.far;p.texture!==null&&(p.depthNear>0&&(He=p.depthNear),p.depthFar>0&&(Ne=p.depthFar)),R.near=I.near=D.near=He,R.far=I.far=D.far=Ne,(T!==R.near||W!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),T=R.near,W=R.far),R.layers.mask=J.layers.mask|6,D.layers.mask=R.layers.mask&-5,I.layers.mask=R.layers.mask&-3;let et=J.parent,Be=R.cameras;te(R,et);for(let $e=0;$e<Be.length;$e++)te(Be[$e],et);R.projectionMatrix.copy(D.projectionMatrix),R.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),ae(J,R,et)};function ae(J,He,Ne){Ne===null?J.matrix.copy(He.matrixWorld):(J.matrix.copy(Ne.matrixWorld),J.matrix.invert(),J.matrix.multiply(He.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(He.projectionMatrix),J.projectionMatrixInverse.copy(He.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Kr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(J){return m[J]};let ge=null;function Te(J,He){if(h=He.getViewerPose(c||a),g=He,h!==null){let Ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let et=!1;Ne.length!==R.cameras.length&&(R.cameras.length=0,et=!0);for(let vt=0;vt<Ne.length;vt++){let wt=Ne[vt],ce=null;if(f!==null)ce=f.getViewport(wt);else{let j=d.getViewSubImage(u,wt);ce=j.viewport,vt===0&&(e.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(_))}let Y=V[vt];Y===void 0&&(Y=new kn,Y.layers.enable(vt),Y.viewport=new Rt,V[vt]=Y),Y.matrix.fromArray(wt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(wt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ce.x,ce.y,ce.width,ce.height),vt===0&&(R.matrix.copy(Y.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),et===!0&&R.cameras.push(Y)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){d=n.getBinding();let vt=d.getDepthInformation(Ne[0]);vt&&vt.isValid&&vt.texture&&p.init(vt,s.renderState)}if(Be&&Be.includes("camera-access")&&A){e.state.unbindTexture(),d=n.getBinding();for(let vt=0;vt<Ne.length;vt++){let wt=Ne[vt].camera;if(wt){let ce=m[wt];ce||(ce=new eo,m[wt]=ce);let Y=d.getCameraImage(wt);ce.sourceTexture=Y}}}}for(let Ne=0;Ne<b.length;Ne++){let et=S[Ne],Be=b[Ne];et!==null&&Be!==void 0&&Be.update(et,He,c||a)}ge&&ge(J,He),He.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:He}),g=null}let Fe=new cp;Fe.setAnimationLoop(Te),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}},W1=new Vt,xp=new kt;xp.set(-1,0,0,0,1,0,0,0,1);function X1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,pu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),A(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,w,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),E=w.envMap,_=w.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function A(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q1(i,e,t,n){let s={},r={};function a(w,E){let _=E.program;n.uniformBlockBinding(w,_,s[w.id])}function o(w,E){let _=s[w.id];_===void 0&&(g(w),_=l(w),s[w.id]=_,w.addEventListener("dispose",p));let b=E.program;n.updateUBOMapping(w,b);let S=e.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function l(w){let E=i.createBuffer(),_=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(w){let E=s[w.id],_=w.uniforms,b=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,v=_.length;S<v;S++){let y=_[S];if(Array.isArray(y))for(let N=0,D=y.length;N<D;N++)h(y[N],S,N,b);else h(y,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,E,_,b){if(u(w,E,_,b)===!0){let S=w.__offset,v=w.value;if(Array.isArray(v)){let y=0;for(let N=0;N<v.length;N++){let D=v[N],I=A(D,!0);d(D,w.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}function d(w,E,_){typeof w=="number"||typeof w=="boolean"?E[_]=w:w.isMatrix3?(E[_]=w.elements[0],E[_+1]=w.elements[1],E[_+2]=w.elements[2],E[_+3]=0,E[_+4]=w.elements[3],E[_+5]=w.elements[4],E[_+6]=w.elements[5],E[_+7]=0,E[_+8]=w.elements[6],E[_+9]=w.elements[7],E[_+10]=w.elements[8],E[_+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-_),_):w.toArray(E,_)}function u(w,E,_,b){let S=w.value,v=E+"_"+_;if(Array.isArray(S)){b[v]===void 0&&(b[v]=[]);let y=b[v],N=!1;for(let D=0;D<S.length;D++)f(S[D],y,D)===!0&&(N=!0);return N}return f(S,b,v)}function f(w,E,_){if(E[_]===void 0)return typeof w=="number"||typeof w=="boolean"?E[_]=w:ArrayBuffer.isView(w)?E[_]=w.slice():E[_]=w.clone(),!0;{let b=E[_];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return E[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function g(w){let E=w.uniforms,_=0,b=16;for(let v=0,y=E.length;v<y;v++){let N=Array.isArray(E[v])?E[v]:[E[v]];for(let D=0,I=N.length;D<I;D++){let V=N[D],R=Array.isArray(V.value)?V.value:[V.value],T=Array.isArray(E[v])||Array.isArray(V.value),W=_;for(let q=0,le=R.length;q<le;q++){let te=R[q],ae=A(te,T),ge=_%b,Te=ge%ae.boundary,Fe=ge+Te;_+=Te,Fe!==0&&b-Fe<ae.storage&&(_+=b-Fe),q===0&&(W=_),_+=ae.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((_-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}let S=_%b;return S>0&&(_+=b-S),w.__size=_,w.__cache={},this}function A(w,E){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=16,_.storage=48):w.isMatrix4?(_.boundary=16,_.storage=64):w.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(_.boundary=16,_.storage=w.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(w){let E=w.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:m}}var q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function Y1(){return ts===null&&(ts=new $i(q1,16,16,Xs,Oi),ts.name="DFG_LUT",ts.minFilter=Mn,ts.magFilter=Mn,ts.wrapS=Yi,ts.wrapT=Yi,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Bc=class{constructor(e={}){let{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=mi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let A=f,p=new Set([jl,Kl,$l]),m=new Set([mi,gi,ha,xr,Zl,Jl]),w=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,S=null,v=[],y=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,I=!1,V=null,R=null,T=null,W=null;this._outputColorSpace=cn;let $=0,q=0,le=null,te=-1,ae=null,ge=new Rt,Te=new Rt,Fe=null,J=new Et(0),He=0,Ne=t.width,et=t.height,Be=1,$e=null,Re=null,vt=new Rt(0,0,Ne,et),wt=new Rt(0,0,Ne,et),ce=!1,Y=new lr,j=new bl,ie=!1,we=!1,Ee=new Vt,at=new F,Ke=new Rt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function At(){return le===null?Be:1}let L=n;function Gt(x,O){return t.getContext(x,O)}let ht,yt,De,Dt,ut,ft,C,M,ne,_e,pe,Ye,Ze,de,oe,ze,z,ve,se,Xe,ye,Qe,xt;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),L===null){let O="webgl2";if(L=Gt(O,x),L===null)throw Gt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(x){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),zt("WebGLRenderer: "+x.message),x}function St(){ht=new rx(L),ht.init(),ye=new G1(L,ht),yt=new YA(L,ht,e,ye),De=new z1(L,ht),yt.reversedDepthBuffer&&u&&De.buffers.depth.setReversed(!0),R=L.createFramebuffer(),T=L.createFramebuffer(),W=L.createFramebuffer(),Dt=new lx(L),ut=new b1,ft=new k1(L,ht,De,ut,yt,ye,Dt),C=new sx(D),M=new hg(L),Qe=new QA(L,M),ne=new ax(L,M,Dt,Qe),_e=new hx(L,ne,M,Qe,Dt),ve=new cx(L,yt,ft),oe=new ZA(ut),pe=new S1(D,C,ht,yt,Qe,oe),Ye=new X1(D,ut),Ze=new T1,de=new B1(ht),z=new XA(D,C,De,_e,g,l),ze=new O1(D,_e,yt),xt=new Q1(L,Dt,yt,De),se=new qA(L,ht,Dt),Xe=new ox(L,ht,Dt),Dt.programs=pe.programs,D.capabilities=yt,D.extensions=ht,D.properties=ut,D.renderLists=Ze,D.shadowMap=ze,D.state=De,D.info=Dt}A!==mi&&(N=new fx(A,t.width,t.height,o,s,r));let Me=new Tu(D,L);this.xr=Me,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let x=ht.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ht.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(x){x!==void 0&&(Be=x,this.setSize(Ne,et,!1))},this.getSize=function(x){return x.set(Ne,et)},this.setSize=function(x,O,k=!0){if(Me.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=x,et=O,t.width=Math.floor(x*Be),t.height=Math.floor(O*Be),k===!0&&(t.style.width=x+"px",t.style.height=O+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,x,O)},this.getDrawingBufferSize=function(x){return x.set(Ne*Be,et*Be).floor()},this.setDrawingBufferSize=function(x,O,k){Ne=x,et=O,Be=k,t.width=Math.floor(x*k),t.height=Math.floor(O*k),this.setViewport(0,0,x,O)},this.setEffects=function(x){if(A===mi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let O=0;O<x.length;O++)if(x[O].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ge)},this.getViewport=function(x){return x.copy(vt)},this.setViewport=function(x,O,k,U){x.isVector4?vt.set(x.x,x.y,x.z,x.w):vt.set(x,O,k,U),De.viewport(ge.copy(vt).multiplyScalar(At()).round())},this.getScissor=function(x){return x.copy(wt)},this.setScissor=function(x,O,k,U){x.isVector4?wt.set(x.x,x.y,x.z,x.w):wt.set(x,O,k,U),De.scissor(Te.copy(wt).multiplyScalar(At()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(x){De.setScissorTest(ce=x)},this.setOpaqueSort=function(x){$e=x},this.setTransparentSort=function(x){Re=x},this.getClearColor=function(x){return x.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(x=!0,O=!0,k=!0){let U=0;if(x){let H=!1;if(le!==null){let Ce=le.texture.format;H=p.has(Ce)}if(H){let Ce=le.texture.type,it=m.has(Ce),Le=z.getClearColor(),B=z.getClearAlpha(),Z=Le.r,he=Le.g,Ae=Le.b;it?(w[0]=Z,w[1]=he,w[2]=Ae,w[3]=B,L.clearBufferuiv(L.COLOR,0,w)):(E[0]=Z,E[1]=he,E[2]=Ae,E[3]=B,L.clearBufferiv(L.COLOR,0,E))}else U|=L.COLOR_BUFFER_BIT}O&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),V=x},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),z.dispose(),Ze.dispose(),de.dispose(),ft.dispose(),ut.dispose(),C.dispose(),_e.dispose(),ne.dispose(),Qe.dispose(),xt.dispose(),pe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ft),Me.removeEventListener("sessionend",pt),mt.stop()};function st(x){x.preventDefault(),cu("WebGLRenderer: Context Lost."),I=!0}function Pt(){cu("WebGLRenderer: Context Restored."),I=!1;let x=Dt.autoReset,O=ze.enabled,k=ze.autoUpdate,U=ze.needsUpdate,H=ze.type;St(),Dt.autoReset=x,ze.enabled=O,ze.autoUpdate=k,ze.needsUpdate=U,ze.type=H}function ke(x){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function P(x){let O=x.target;O.removeEventListener("dispose",P),ue(O)}function ue(x){K(x),ut.remove(x)}function K(x){let O=ut.get(x).programs;O!==void 0&&(O.forEach(function(k){pe.releaseProgram(k)}),x.isShaderMaterial&&pe.releaseShaderCache(x))}this.renderBufferDirect=function(x,O,k,U,H,Ce){O===null&&(O=_t);let it=H.isMesh&&H.matrixWorld.determinantAffine()<0,Le=qt(x,O,k,U,H);De.setMaterial(U,it);let B=k.index,Z=1;if(U.wireframe===!0){if(B=ne.getWireframeAttribute(k),B===void 0)return;Z=2}let he=k.drawRange,Ae=k.attributes.position,fe=he.start*Z,Ve=(he.start+he.count)*Z;Ce!==null&&(fe=Math.max(fe,Ce.start*Z),Ve=Math.min(Ve,(Ce.start+Ce.count)*Z)),B!==null?(fe=Math.max(fe,0),Ve=Math.min(Ve,B.count)):Ae!=null&&(fe=Math.max(fe,0),Ve=Math.min(Ve,Ae.count));let We=Ve-fe;if(We<0||We===1/0)return;Qe.setup(H,U,Le,k,B);let ot,X=se;if(B!==null&&(ot=M.get(B),X=Xe,X.setIndex(ot)),H.isMesh)U.wireframe===!0?(De.setLineWidth(U.wireframeLinewidth*At()),X.setMode(L.LINES)):X.setMode(L.TRIANGLES);else if(H.isLine){let re=U.linewidth;re===void 0&&(re=1),De.setLineWidth(re*At()),H.isLineSegments?X.setMode(L.LINES):H.isLineLoop?X.setMode(L.LINE_LOOP):X.setMode(L.LINE_STRIP)}else H.isPoints?X.setMode(L.POINTS):H.isSprite&&X.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))X.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let re=H._multiDrawStarts,Q=H._multiDrawCounts,dt=H._multiDrawCount,Je=B?M.get(B).bytesPerElement:1,bt=ut.get(U).currentProgram.getUniforms();for(let Ut=0;Ut<dt;Ut++)bt.setValue(L,"_gl_DrawID",Ut),X.render(re[Ut]/Je,Q[Ut])}else if(H.isInstancedMesh)X.renderInstances(fe,We,H.count);else if(k.isInstancedBufferGeometry){let re=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Q=Math.min(k.instanceCount,re);X.renderInstances(fe,We,Q)}else X.render(fe,We)};function Ue(x,O,k,U){V!==null&&x.isNodeMaterial&&V.setObject(U,x),ie===!0&&oe.setState(x,k,!1),x.transparent===!0&&x.side===ln&&x.forceSinglePass===!1?(x.side=qn,x.needsUpdate=!0,Ie(x,O,U),x.side=Ws,x.needsUpdate=!0,Ie(x,O,U),x.side=ln):Ie(x,O,U)}this.compile=function(x,O,k=null){k===null&&(k=x),V!==null&&V.renderStart(x,O,k),S=de.get(k),S.init(O),y.push(S),k.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),x!==k&&x.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),we=this.localClippingEnabled,ie=oe.init(this.clippingPlanes,we),ie===!0&&oe.setGlobalState(this.clippingPlanes,O),V!==null&&ze.render(S.state.shadowsArray,k,O);let U=new Set;return x.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Ce=H.material;if(Ce)if(Array.isArray(Ce))for(let it=0;it<Ce.length;it++){let Le=Ce[it];Ue(Le,k,O,H),U.add(Le)}else Ue(Ce,k,O,H),U.add(Ce)}),S=y.pop(),V!==null&&V.renderEnd(),U},this.compileAsync=function(x,O,k=null){let U=this.compile(x,O,k);return new Promise(H=>{function Ce(){if(U.forEach(function(it){let B=ut.get(it).currentProgram;(B===void 0||B.isReady())&&U.delete(it)}),U.size===0){H(x);return}setTimeout(Ce,10)}ht.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let qe=null;function be(x){qe&&qe(x)}function Ft(){mt.stop()}function pt(){mt.start()}let mt=new cp;mt.setAnimationLoop(be),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(x){qe=x,Me.setAnimationLoop(x),x===null?mt.stop():mt.start()},Me.addEventListener("sessionstart",Ft),Me.addEventListener("sessionend",pt),this.render=function(x,O){if(O!==void 0&&O.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;V!==null&&V.renderStart(x,O);let k=Me.enabled===!0&&Me.isPresenting===!0,U=N!==null&&(le===null||k)&&N.begin(D,le);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(O),O=Me.getCamera()),x.isScene===!0&&x.onBeforeRender(D,x,O,le),S=de.get(x,y.length),S.init(O),S.state.textureUnits=ft.getTextureUnits(),y.push(S),Ee.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?j.setFromArrayCamera(O):Y.setFromProjectionMatrix(Ee,Mi,O.reversedDepth),we=this.localClippingEnabled,ie=oe.init(this.clippingPlanes,we),b=Ze.get(x,v.length),b.init(),v.push(b),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let it=D.xr.getDepthSensingMesh();it!==null&&G(it,O,-1/0,D.sortObjects)}G(x,O,0,D.sortObjects),b.finish(),V!==null&&V.updateLights(S.state.lightsArray),D.sortObjects===!0&&b.sort($e,Re),Pe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Pe&&z.addToRenderList(b,x),this.info.autoReset===!0&&this.info.reset(),ie===!0&&oe.beginShadows();let H=S.state.shadowsArray;if(ze.render(H,x,O),ie===!0&&oe.endShadows(),(U&&N.hasRenderPass())===!1){let it=b.opaque,Le=b.transmissive;if(S.setupLights(),O.isArrayCamera){let B=O.cameras;if(Le.length>0)for(let Z=0,he=B.length;Z<he;Z++){let Ae=B[Z];Se(it,Le,x,Ae)}Pe&&z.render(x);for(let Z=0,he=B.length;Z<he;Z++){let Ae=B[Z];me(b,x,Ae,Ae.viewport)}}else Le.length>0&&Se(it,Le,x,O),Pe&&z.render(x),me(b,x,O)}le!==null&&q===0&&(ft.updateMultisampleRenderTarget(le),ft.updateRenderTargetMipmap(le)),U&&N.end(D),x.isScene===!0&&x.onAfterRender(D,x,O),Qe.resetDefaultState(),te=-1,ae=null,y.pop(),y.length>0?(S=y[y.length-1],ft.setTextureUnits(S.state.textureUnits),ie===!0&&oe.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,V!==null&&V.renderEnd()};function G(x,O,k,U){if(x.visible===!1)return;if(x.layers.test(O.layers)){if(x.isGroup)k=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(O);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let it=O.isArrayCamera?j:Y;if(!x.frustumCulled||x.intersectsFrustum(it)){U&&Ke.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ee);let Le=_e.update(x),B=x.material;B.visible&&b.push(x,Le,B,k,Ke.z,null,O)}}else if(x.isMesh||x.isLine||x.isPoints){let it=O.isArrayCamera?j:Y;if(!x.frustumCulled||x.intersectsFrustum(it)){let Le=_e.update(x),B=x.material;if(U&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ke.copy(x.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ke.copy(Le.boundingSphere.center)),Ke.applyMatrix4(x.matrixWorld).applyMatrix4(Ee)),Array.isArray(B)){let Z=Le.groups;for(let he=0,Ae=Z.length;he<Ae;he++){let fe=Z[he],Ve=B[fe.materialIndex];Ve&&Ve.visible&&b.push(x,Le,Ve,k,Ke.z,fe,O)}}else B.visible&&b.push(x,Le,B,k,Ke.z,null,O)}}}let Ce=x.children;for(let it=0,Le=Ce.length;it<Le;it++)G(Ce[it],O,k,U)}function me(x,O,k,U){let{opaque:H,transmissive:Ce,transparent:it}=x;S.setupLightsView(k),ie===!0&&oe.setGlobalState(D.clippingPlanes,k),U&&De.viewport(ge.copy(U)),H.length>0&&ee(H,O,k),Ce.length>0&&ee(Ce,O,k),it.length>0&&ee(it,O,k),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Se(x,O,k,U){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[U.id]===void 0){let fe=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[U.id]=new wn(1,1,{generateMipmaps:!0,type:fe?Oi:mi,minFilter:Yn,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nn.workingColorSpace})}let Ce=S.state.transmissionRenderTarget[U.id],it=U.viewport||ge;Ce.setSize(it.z*D.transmissionResolutionScale,it.w*D.transmissionResolutionScale);let Le=D.getRenderTarget(),B=D.getActiveCubeFace(),Z=D.getActiveMipmapLevel();D.setRenderTarget(Ce),D.getClearColor(J),He=D.getClearAlpha(),He<1&&D.setClearColor(16777215,.5),D.clear(),Pe&&z.render(k);let he=D.toneMapping;D.toneMapping=es;let Ae=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),S.setupLightsView(U),ie===!0&&oe.setGlobalState(D.clippingPlanes,U),ee(x,k,U),ft.updateMultisampleRenderTarget(Ce),ft.updateRenderTargetMipmap(Ce),ht.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Ve=0,We=O.length;Ve<We;Ve++){let ot=O[Ve],{object:X,geometry:re,material:Q,group:dt}=ot;if(Q.side===ln&&X.layers.test(U.layers)){let Je=Q.side;Q.side=qn,Q.needsUpdate=!0,xe(X,k,U,re,Q,dt),Q.side=Je,Q.needsUpdate=!0,fe=!0}}fe===!0&&(ft.updateMultisampleRenderTarget(Ce),ft.updateRenderTargetMipmap(Ce))}D.setRenderTarget(Le,B,Z),D.setClearColor(J,He),Ae!==void 0&&(U.viewport=Ae),D.toneMapping=he}function ee(x,O,k){let U=O.isScene===!0?O.overrideMaterial:null;for(let H=0,Ce=x.length;H<Ce;H++){let it=x[H],{object:Le,geometry:B,group:Z}=it,he=it.material;he.allowOverride===!0&&U!==null&&(he=U),Le.layers.test(k.layers)&&xe(Le,O,k,B,he,Z)}}function xe(x,O,k,U,H,Ce){V!==null&&H.isNodeMaterial&&V.setObject(x,H),x.onBeforeRender(D,O,k,U,H,Ce),x.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),H.onBeforeRender(D,O,k,U,x,Ce),H.transparent===!0&&H.side===ln&&H.forceSinglePass===!1?(H.side=qn,H.needsUpdate=!0,D.renderBufferDirect(k,O,U,H,x,Ce),H.side=Ws,H.needsUpdate=!0,D.renderBufferDirect(k,O,U,H,x,Ce),H.side=ln):D.renderBufferDirect(k,O,U,H,x,Ce),x.onAfterRender(D,O,k,U,H,Ce)}function Ge(x){let O=0;for(let k of x)k.texture!==null&&O++;return O}function Ie(x,O,k){O.isScene!==!0&&(O=_t);let U=ut.get(x),H=S.state.lights,Ce=S.state.shadowsArray,it=H.state.version,Le=pe.getParameters(x,H.state,Ce,O,k,S.state.lightProbeGridArray),B=pe.getProgramCacheKey(Le),Z=U.programs;U.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?O.environment:null,U.fog=O.fog;let he=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;U.envMap=C.get(x.envMap||U.environment,he),U.envMapRotation=U.environment!==null&&x.envMap===null?O.environmentRotation:x.envMapRotation,Z===void 0&&(x.addEventListener("dispose",P),Z=new Map,U.programs=Z,U.programVariants=new Map);let Ae=Z.get(B);if(Ae!==void 0){if(U.currentProgram===Ae&&U.lightsStateVersion===it)return Lt(x,Le),Ae}else Le.uniforms=pe.getUniforms(x),V!==null&&x.isNodeMaterial&&V.build(x,k,Le),x.onBeforeCompile(Le,D),Ae=pe.acquireProgram(Le,B),Z.set(B,Ae),U.uniforms=Le.uniforms;let fe=U.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(fe.clippingPlanes=oe.uniform),Lt(x,Le),U.needsLights=gt(x),U.lightsStateVersion=it,U.needsLights&&(fe.ambientLightColor.value=H.state.ambient,fe.lightProbe.value=H.state.probe,fe.sunLights.value=H.state.sun,fe.sunLightShadows.value=H.state.sunShadow,fe.directionalLights.value=H.state.directional,fe.directionalLightShadows.value=H.state.directionalShadow,fe.spotLights.value=H.state.spot,fe.spotLightShadows.value=H.state.spotShadow,fe.rectAreaLights.value=H.state.rectArea,fe.ltc_1.value=H.state.rectAreaLTC1,fe.ltc_2.value=H.state.rectAreaLTC2,fe.pointLights.value=H.state.point,fe.pointLightShadows.value=H.state.pointShadow,fe.hemisphereLights.value=H.state.hemi,fe.sunShadowMatrix.value=H.state.sunShadowMatrix,fe.sunShadowCascade.value=H.state.sunShadowCascade,fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,fe.spotLightMatrix.value=H.state.spotLightMatrix,fe.spotLightMap.value=H.state.spotLightMap,fe.pointShadowMatrix.value=H.state.pointShadowMatrix),U.numLightProbeGrids=Ge(S.state.lightProbeGridArray),U.currentProgram=Ae,U.uniformsList=null,Ae}function tt(x,O,k,U,H){let Ce=ut.get(x),it=Ce.currentProgram.id+","+U+","+H,Le=Ce.programVariants.get(it);return Le===void 0?(Le=Ie(x,O,k),Ce.programVariants.set(it,Le)):(Ce.currentProgram=Le,Ce.uniformsList=null,Ce.outputColorSpace=U,Ce.toneMapping=H),Le}function rt(x){if(x.uniformsList===null){let O=x.currentProgram.getUniforms();x.uniformsList=fa.seqWithValue(O.seq,x.uniforms)}return x.uniformsList}function Lt(x,O){let k=ut.get(x);k.outputColorSpace=O.outputColorSpace,k.batching=O.batching,k.batchingColor=O.batchingColor,k.instancing=O.instancing,k.instancingColor=O.instancingColor,k.instancingMorph=O.instancingMorph,k.skinning=O.skinning,k.morphTargets=O.morphTargets,k.morphNormals=O.morphNormals,k.morphColors=O.morphColors,k.morphTargetsCount=O.morphTargetsCount,k.numClippingPlanes=O.numClippingPlanes,k.numIntersection=O.numClipIntersection,k.vertexAlphas=O.vertexAlphas,k.vertexTangents=O.vertexTangents,k.toneMapping=O.toneMapping}function qt(x,O,k,U,H){O.isScene!==!0&&(O=_t),ft.resetTextureUnits();let Ce=O.fog,it=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?O.environment:null,Le=le===null?D.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:nn.workingColorSpace,B=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Z=C.get(U.envMap||it,B),he=U.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ae=!!k.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),fe=!!k.morphAttributes.position,Ve=!!k.morphAttributes.normal,We=!!k.morphAttributes.color,ot=es;U.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ot=D.toneMapping);let X=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,re=X!==void 0?X.length:0,Q=ut.get(U),dt=S.state.lights;if(ie===!0&&(we===!0||x!==ae)){let Yt=x===ae&&U.id===te;oe.setState(U,x,Yt)}let Je=!1,bt=!1;U.version===Q.__version?Q.needsLights&&Q.lightsStateVersion!==dt.state.version||H.isBatchedMesh&&Q.batching===!1||!H.isBatchedMesh&&Q.batching===!0||H.isBatchedMesh&&Q.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Q.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Q.instancing===!1||!H.isInstancedMesh&&Q.instancing===!0||H.isSkinnedMesh&&Q.skinning===!1||!H.isSkinnedMesh&&Q.skinning===!0||H.isInstancedMesh&&Q.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Q.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Q.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Q.instancingMorph===!1&&H.morphTexture!==null||Q.envMap!==Z||U.fog===!0&&Q.fog!==Ce||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==oe.numPlanes||Q.numIntersection!==oe.numIntersection)||Q.vertexAlphas!==he||Q.vertexTangents!==Ae||Q.morphTargets!==fe||Q.morphNormals!==Ve||Q.morphColors!==We||Q.morphTargetsCount!==re||Q.numLightProbeGrids!==Ge(S.state.lightProbeGridArray)?Je=!0:(Q.outputColorSpace!==Le||Q.toneMapping!==ot)&&(bt=!0):(Je=!0,Q.__version=U.version);let Ut=Q.currentProgram;(Je===!0||bt===!0)&&(Ut=bt===!0?tt(U,O,H,Le,ot):Ie(U,O,H),V&&U.isNodeMaterial&&V.onUpdateProgram(U,Ut,Q));let Ht=!1,Wt=!1,Bt=!1,lt=Ut.getUniforms(),sn=Q.uniforms;if(De.useProgram(Ut.program)&&(Ht=!0,Wt=!0,Bt=!0),U.id!==te&&(te=U.id,Wt=!0),Ht||ae!==x){De.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),lt.setValue(L,"projectionMatrix",x.projectionMatrix),lt.setValue(L,"viewMatrix",x.matrixWorldInverse);let Qt=lt.map.cameraPosition;Qt!==void 0&&Qt.setValue(L,at.setFromMatrixPosition(x.matrixWorld)),yt.logarithmicDepthBuffer&&lt.setValue(L,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&lt.setValue(L,"isOrthographic",x.isOrthographicCamera===!0),ae!==x&&(ae=x,Wt=!0,Bt=!0)}if(Q.needsLights&&(dt.state.sunShadowMap.length>0&&lt.setValue(L,"sunShadowMap",dt.state.sunShadowMap,ft),dt.state.directionalShadowMap.length>0&&lt.setValue(L,"directionalShadowMap",dt.state.directionalShadowMap,ft),dt.state.spotShadowMap.length>0&&lt.setValue(L,"spotShadowMap",dt.state.spotShadowMap,ft),dt.state.pointShadowMap.length>0&&lt.setValue(L,"pointShadowMap",dt.state.pointShadowMap,ft)),H.isSkinnedMesh){lt.setOptional(L,H,"bindMatrix"),lt.setOptional(L,H,"bindMatrixInverse");let Yt=H.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),lt.setValue(L,"boneTexture",Yt.boneTexture,ft))}H.isBatchedMesh&&(lt.setOptional(L,H,"batchingTexture"),lt.setValue(L,"batchingTexture",H._matricesTexture,ft),lt.setOptional(L,H,"batchingIdTexture"),lt.setValue(L,"batchingIdTexture",H._indirectTexture,ft),lt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&lt.setValue(L,"batchingColorTexture",H._colorsTexture,ft));let Xt=k.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&ve.update(H,k,Ut),(Wt||Q.receiveShadow!==H.receiveShadow)&&(Q.receiveShadow=H.receiveShadow,lt.setValue(L,"receiveShadow",H.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&O.environment!==null&&(sn.envMapIntensity.value=O.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Y1()),Wt){if(lt.setValue(L,"toneMappingExposure",D.toneMappingExposure),Q.needsLights&&nt(sn,Bt),Ce&&U.fog===!0&&Ye.refreshFogUniforms(sn,Ce),Ye.refreshMaterialUniforms(sn,U,Be,et,S.state.transmissionRenderTarget[x.id]),Q.needsLights&&Q.numLightProbeGrids>0){let Yt=_,Qt=0;for(let en of S.state.lightProbeGridArray)en.texture!==null&&(Yt.textures[Qt]=en.texture,Yt.min[Qt]=en.boundingBox.min,Yt.max[Qt]=en.boundingBox.max,Yt.resolution[Qt]=en.resolution,Qt++);for(let en in Yt)Yt[en].length=Qt;sn.probesSH.value=Yt.textures,sn.probesMin.value=Yt.min,sn.probesMax.value=Yt.max,sn.probesResolution.value=Yt.resolution}fa.upload(L,rt(Q),sn,ft)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(fa.upload(L,rt(Q),sn,ft),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&lt.setValue(L,"center",H.center),lt.setValue(L,"modelViewMatrix",H.modelViewMatrix),lt.setValue(L,"normalMatrix",H.normalMatrix),lt.setValue(L,"modelMatrix",H.matrixWorld),U.uniformsGroups!==void 0){let Yt=U.uniformsGroups;for(let Qt=0,en=Yt.length;Qt<en;Qt++){let _n=Yt[Qt];xt.update(_n,Ut),xt.bind(_n,Ut)}}return Ut}function nt(x,O){x.ambientLightColor.needsUpdate=O,x.lightProbe.needsUpdate=O,x.sunLights.needsUpdate=O,x.sunLightShadows.needsUpdate=O,x.directionalLights.needsUpdate=O,x.directionalLightShadows.needsUpdate=O,x.pointLights.needsUpdate=O,x.pointLightShadows.needsUpdate=O,x.spotLights.needsUpdate=O,x.spotLightShadows.needsUpdate=O,x.rectAreaLights.needsUpdate=O,x.hemisphereLights.needsUpdate=O}function gt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(x,O,k){let U=ut.get(x);U.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),ut.get(x.texture).__webglTexture=O,ut.get(x.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:k,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,O){let k=ut.get(x);k.__webglFramebuffer=O,k.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(x,O=0,k=0){le=x,$=O,q=k;let U=null,H=!1,Ce=!1;if(x){let Le=ut.get(x);if(Le.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(L.FRAMEBUFFER,Le.__webglFramebuffer),ge.copy(x.viewport),Te.copy(x.scissor),Fe=x.scissorTest,De.viewport(ge),De.scissor(Te),De.setScissorTest(Fe),te=-1;return}else if(Le.__webglFramebuffer===void 0)ft.setupRenderTarget(x);else if(Le.__hasExternalTextures)ft.rebindTextures(x,ut.get(x.texture).__webglTexture,ut.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let he=x.depthTexture;if(Le.__boundDepthTexture!==he){if(he!==null&&ut.has(he)&&(x.width!==he.image.width||x.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(x)}}let B=x.texture;(B.isData3DTexture||B.isDataArrayTexture||B.isCompressedArrayTexture)&&(Ce=!0);let Z=ut.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Z[O])?U=Z[O][k]:U=Z[O],H=!0):x.samples>0&&ft.useMultisampledRTT(x)===!1?U=ut.get(x).__webglMultisampledFramebuffer:Array.isArray(Z)?U=Z[k]:U=Z,ge.copy(x.viewport),Te.copy(x.scissor),Fe=x.scissorTest}else ge.copy(vt).multiplyScalar(Be).floor(),Te.copy(wt).multiplyScalar(Be).floor(),Fe=ce;if(k!==0&&(U=R),De.bindFramebuffer(L.FRAMEBUFFER,U)&&De.drawBuffers(x,U),De.viewport(ge),De.scissor(Te),De.setScissorTest(Fe),H){let Le=ut.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Le.__webglTexture,k)}else if(Ce){let Le=O;for(let B=0;B<x.textures.length;B++){let Z=ut.get(x.textures[B]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+B,Z.__webglTexture,k,Le)}}else if(x!==null&&k!==0){let Le=ut.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Le.__webglTexture,k)}te=-1};function Ct(x){let O=ut.get(x);return(O.__readFormat!==x.format||O.__readType!==x.type)&&(O.__readFormat=x.format,O.__readType=x.type,O.__formatReadable=yt.textureFormatReadable(x.format),O.__typeReadable=yt.textureTypeReadable(x.type)),O}this.readRenderTargetPixels=function(x,O,k,U,H,Ce,it,Le=0){if(!(x&&x.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B=ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&it!==void 0&&(B=B[it],Array.isArray(B)&&(B=B[0])),B){De.bindFramebuffer(L.FRAMEBUFFER,B);try{let Z=x.textures[Le],he=Z.format,Ae=Z.type;x.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Le);let fe=Ct(Z);if(fe.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=x.width-U&&k>=0&&k<=x.height-H&&L.readPixels(O,k,U,H,ye.convert(he),ye.convert(Ae),Ce)}finally{let Z=le!==null?ut.get(le).__webglFramebuffer:null;De.bindFramebuffer(L.FRAMEBUFFER,Z)}}},this.readRenderTargetPixelsAsync=async function(x,O,k,U,H,Ce,it,Le=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B=ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&it!==void 0&&(B=B[it],Array.isArray(B)&&(B=B[0])),B)if(O>=0&&O<=x.width-U&&k>=0&&k<=x.height-H){De.bindFramebuffer(L.FRAMEBUFFER,B);let Z=x.textures[Le],he=Z.format,Ae=Z.type;x.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Le);let fe=Ct(Z);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.bufferData(L.PIXEL_PACK_BUFFER,Ce.byteLength,L.STREAM_READ),L.readPixels(O,k,U,H,ye.convert(he),ye.convert(Ae),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let We=le!==null?ut.get(le).__webglFramebuffer:null;De.bindFramebuffer(L.FRAMEBUFFER,We);let ot=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Rd(L,ot,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ce),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ve),L.deleteSync(ot),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,O=null,k=0){let U=Math.pow(2,-k),H=Math.floor(x.image.width*U),Ce=Math.floor(x.image.height*U),it=O!==null?O.x:0,Le=O!==null?O.y:0;ft.setTexture2D(x,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,it,Le,H,Ce),De.unbindTexture()},this.copyTextureToTexture=function(x,O,k=null,U=null,H=0,Ce=0){let it,Le,B,Z,he,Ae,fe,Ve,We,ot=x.isCompressedTexture?x.mipmaps[Ce]:x.image;if(k!==null)it=k.max.x-k.min.x,Le=k.max.y-k.min.y,B=k.isBox3?k.max.z-k.min.z:1,Z=k.min.x,he=k.min.y,Ae=k.isBox3?k.min.z:0;else{let lt=Math.pow(2,-H);it=Math.floor(ot.width*lt),Le=Math.floor(ot.height*lt),x.isDataArrayTexture?B=ot.depth:x.isData3DTexture?B=Math.floor(ot.depth*lt):B=1,Z=0,he=0,Ae=0}U!==null?(fe=U.x,Ve=U.y,We=U.z):(fe=0,Ve=0,We=0);let X=ye.convert(O.format),re=ye.convert(O.type),Q;O.isData3DTexture?(ft.setTexture3D(O,0),Q=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ft.setTexture2DArray(O,0),Q=L.TEXTURE_2D_ARRAY):(ft.setTexture2D(O,0),Q=L.TEXTURE_2D),De.activeTexture(L.TEXTURE0),De.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),De.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),De.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let dt=De.getParameter(L.UNPACK_ROW_LENGTH),Je=De.getParameter(L.UNPACK_IMAGE_HEIGHT),bt=De.getParameter(L.UNPACK_SKIP_PIXELS),Ut=De.getParameter(L.UNPACK_SKIP_ROWS),Ht=De.getParameter(L.UNPACK_SKIP_IMAGES);De.pixelStorei(L.UNPACK_ROW_LENGTH,ot.width),De.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ot.height),De.pixelStorei(L.UNPACK_SKIP_PIXELS,Z),De.pixelStorei(L.UNPACK_SKIP_ROWS,he),De.pixelStorei(L.UNPACK_SKIP_IMAGES,Ae);let Wt=x.isDataArrayTexture||x.isData3DTexture,Bt=O.isDataArrayTexture||O.isData3DTexture;if(x.isDepthTexture){let lt=ut.get(x),sn=ut.get(O),Xt=ut.get(lt.__renderTarget),Yt=ut.get(sn.__renderTarget);De.bindFramebuffer(L.READ_FRAMEBUFFER,Xt.__webglFramebuffer),De.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Qt=0;Qt<B;Qt++)Wt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(x).__webglTexture,H,Ae+Qt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(O).__webglTexture,Ce,We+Qt)),L.blitFramebuffer(Z,he,Z+it,he+Le,fe,Ve,fe+it,Ve+Le,L.DEPTH_BUFFER_BIT,L.NEAREST);De.bindFramebuffer(L.READ_FRAMEBUFFER,null),De.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||x.isRenderTargetTexture||ut.has(x)){let lt=ut.get(x),sn=ut.get(O);De.bindFramebuffer(L.READ_FRAMEBUFFER,T),De.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let Xt=0;Xt<B;Xt++)Wt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,lt.__webglTexture,H,Ae+Xt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,H),Bt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,Ce,We+Xt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,Ce),H!==0?L.blitFramebuffer(Z,he,Z+it,he+Le,fe,Ve,fe+it,Ve+Le,L.COLOR_BUFFER_BIT,L.NEAREST):Bt?L.copyTexSubImage3D(Q,Ce,fe,Ve,We+Xt,Z,he,it,Le):L.copyTexSubImage2D(Q,Ce,fe,Ve,Z,he,it,Le);De.bindFramebuffer(L.READ_FRAMEBUFFER,null),De.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Bt?x.isDataTexture||x.isData3DTexture?L.texSubImage3D(Q,Ce,fe,Ve,We,it,Le,B,X,re,ot.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Q,Ce,fe,Ve,We,it,Le,B,X,ot.data):L.texSubImage3D(Q,Ce,fe,Ve,We,it,Le,B,X,re,ot):x.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ce,fe,Ve,it,Le,X,re,ot.data):x.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ce,fe,Ve,ot.width,ot.height,X,ot.data):L.texSubImage2D(L.TEXTURE_2D,Ce,fe,Ve,it,Le,X,re,ot);De.pixelStorei(L.UNPACK_ROW_LENGTH,dt),De.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je),De.pixelStorei(L.UNPACK_SKIP_PIXELS,bt),De.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),De.pixelStorei(L.UNPACK_SKIP_IMAGES,Ht),Ce===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&L.generateMipmap(Q),De.unbindTexture()},this.initRenderTarget=function(x){ut.get(x).__webglFramebuffer===void 0&&ft.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ft.setTextureCube(x,0):x.isData3DTexture?ft.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ft.setTexture2DArray(x,0):ft.setTexture2D(x,0),De.unbindTexture()},this.resetState=function(){$=0,q=0,le=null,De.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}};var Ro=[-4,-34.5],wr=[[-10.6,-34.5],[2.6,-44],[-7.8,-30.8],[-1,-30.2],[-9.6,-44],[2,-31.5]],_p=[.75,1.5,2.6,1.05,1.9,3.5],Cu=.4,pa=30,Z1=.75,Nc=1.9,Sp=.5,Pu=20,bp=.0045,yp=i=>wr.reduce((e,t)=>e+t[i],0)/6,Mp=wr.map(i=>[(yp(0)-i[0])/pa,(yp(1)-i[1])/pa]),Ep=(i,e,t)=>-Z1*Math.exp(-((e-i[0])**2+(t-i[1])**2)/(2*Nc*Nc)),J1=(i,e)=>Sp*(Math.hypot(e-Ro[1],Pu)-Pu)+bp*(i-Ro[0])**2,Ru=(i,e)=>J1(i,e)+wr.reduce((t,n)=>t+Ep(n,i,e),0);function wp(i,e,t){let n=wr[i],s=6*Ep(n,e,t)/(Nc*Nc);return[2*bp*(e-Ro[0])+Mp[i][0]-s*(e-n[0]),Sp*(t-Ro[1])/Math.hypot(t-Ro[1],Pu)+Mp[i][1]-s*(t-n[1])]}function Tp(i,e=[3,-100]){let t=11,n=()=>(t=t*16807%2147483647)/2147483647,s=wr.map(()=>e.slice()),r=wr.map(()=>[]),a=[{t:0,p:e.slice(),i:-1}],o=e.slice(),l=wr.map((c,h)=>{let d=wp(h,...o);return{i:h,t0:0,t1:_p[h]*(.7+.3*n()),to:[o[0]-pa*d[0],o[1]-pa*d[1]]}});for(;;){let c=l.reduce((f,g)=>g.t1<f.t1?g:f);if(c.t1>i)break;let{i:h}=c,d=s[h];r[h].push({t0:c.t0,t1:c.t1,a:d.slice(),b:c.to.slice()}),o=[o[0]+(c.to[0]-d[0])/6,o[1]+(c.to[1]-d[1])/6],s[h]=c.to,a.push({t:c.t1+Cu/2,p:o.slice(),i:h});let u=wp(h,...o);c.t0=c.t1+Cu,c.t1=c.t0+_p[h]*(.85+.3*n()),c.to=[o[0]-pa*u[0],o[1]-pa*u[1]]}return{rides:r,shared:a,link:Cu}}function Hn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Cp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let A=0;A<a[h].length;++A)f.push(a[h][A][u]);let g=Cp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Cp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new rn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let A=h.getComponent(u,g);o.setComponent(u+d,g,A)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var vi=16774114,$1=15904908,K1=15237226,Do=2760236,Pp=16751150;function je(i,e,{tint:t=0,at:n=[0,0,0],rot:s=[0,0,0],scale:r=[1,1,1],yaw:a=0}={}){let o=i.index?i.toNonIndexed():i,l=new Vt().compose(new F(...n),new pn().setFromEuler(new wi(...s)),new F(...r));o.applyMatrix4(l),a&&o.applyMatrix4(new Vt().makeRotationY(a));let c=o.attributes.position.count,h=new Et(e);return o.deleteAttribute("uv"),o.setAttribute("color",new It(Float32Array.from({length:c*3},(d,u)=>[h.r,h.g,h.b][u%3]),3)),o.setAttribute("tint",new It(new Float32Array(c).fill(t),1)),o}var Wn=(i,e=22,t=16)=>new Ki(i,e,t),j1=i=>new ho(i.map(e=>new Oe(...e)),28),Ip=(i,e,t)=>new pr(new hr(new F(...i),new F(...e)),1,t,12);function e_(){let t=new ks;t.absellipse(.5-.115,0,.115,.115,-Math.PI/2,Math.PI/2),t.absellipse(-.5+.115,0,.115,.115,Math.PI/2,Math.PI*1.5);let n=new dr(t,{depth:.022,bevelEnabled:!0,bevelSize:.01,bevelThickness:.008,bevelSegments:2,curveSegments:14,steps:1});n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)+1.5*Math.max(0,Math.abs(s.getX(r))-.3)**2);return n.computeVertexNormals(),n}var ii=(i,e=1,t=0,n=0,s=0)=>{let r=i.attributes.position,a=new Float32Array(r.count*4);for(let o=0;o<r.count;o++)a.set([typeof e=="function"?e(r.getY(o)):e,t,n,s],o*4);return i.setAttribute("limb",new It(a,4)),i},Rp=(i,e,t)=>new pr(new hr(new F(...i),new F(...e)),6,t,8);function t_(i){let e=new na([[0,0,0],[0,.13,-.012],[0,.27*i,-.05],[0,.385*i,-.125*i],[0,.44*i,-.225*i]].map(r=>new F(...r))),t=new pr(e,18,1,16),n=t.attributes.position,s=new F;for(let r=0;r<=18;r++){let a=r/18;e.getPointAt(a,s);let o=.146*Math.pow(1-a,.8)+.012;for(let l=0;l<=16;l++){let c=r*17+l;n.setXYZ(c,s.x+(n.getX(c)-s.x)*o,s.y+(n.getY(c)-s.y)*o,s.z+(n.getZ(c)-s.z)*o)}}return t.computeVertexNormals(),[t,[s.x,s.y+.735,s.z]]}var n_=.5,i_=1.02;function Bp({left:i=!1,belly:e=1,long:t=1,beard:n=1,braid:s=!1,eyes:r=!1,pack:a=!1,mitt:o=1,lens:l=Pp}={}){let c=(A,p,m={})=>je(A,p,{yaw:n_,...m}),h=(A,p,m={},w=0)=>ii(je(A,p,{yaw:i_,...m}),1,1,0,w),[d,u]=t_(t),f=(A=11,p=8)=>[A,p],g=Hn([ii(je(e_(),vi,{tint:.82,at:[0,.012,0]}),0),...[-.17,.17].flatMap(A=>[ii(je(Wn(.075,...f()),Do,{at:[A,.085,.012],scale:[.95,.78,1.45]}),0),ii(je(new fi(.035,.02,.17),l,{at:[A,.105,.02]}),0),ii(je(Rp([A,.11,0],[A*.55,.27,0],.066),Do),p=>Fn.smoothstep(p,.1,.27))]),ii(c(j1([[0,.2],[.13,.205],[.195,.25],[.212,.32],[.195,.41],[.15,.5],[.09,.56],[0,.575]]),vi,{tint:1,scale:[e,1,e]})),ii(c(new ji(.206*e,.022,6,24),Do,{rot:[Math.PI/2,0,0],at:[0,.315,0]})),ii(c(new fi(.07,.06,.03),Pp,{at:[0,.315,.215*e]})),...a?[ii(c(Wn(1,...f()),8010530,{at:[0,.4,-.21],scale:[.13,.15,.09]})),ii(c(Wn(1,...f()),15319178,{at:[0,.5,-.22],scale:[.12,.045,.05]}))]:[],...[-1,1].flatMap(A=>[ii(c(Rp([A*.15,.47,0],[A*.33,.43,.06],.056),vi,{tint:1}),1,0,A),ii(c(Wn(.056,...f()),vi,{tint:1,at:[A*.33,.43,.06]}),1,0,A),ii(c(Wn(.066*o,...f()),vi,{at:[A*.385,.425,.08]}),1,0,A)]),h(Wn(.145,16,12),$1,{at:[0,.64,.01]}),h(Wn(1,18,12),vi,{at:[0,.545,.092],scale:[.135,.175*Math.sqrt(n),.088]}),...s?[0,1,2].map(A=>h(Wn(.052-.009*A,...f()),A%2?16769728:vi,{at:[0,.425-.062*A,.15-.004*A]})):[h(Wn(1,14,10),vi,{at:[0,.545-.115*n,.135],scale:[.075,.12*n,.05],rot:[-.25,0,0]})],...[-1,1].map(A=>h(Wn(1,...f()),vi,{at:[A*.055,.607,.15],scale:[.066,.03,.035],rot:[0,0,-A*.35]})),h(Wn(.048,...f()),K1,{at:[0,.64,.172]}),...r?[-1,1].flatMap(A=>[h(Wn(.04,...f()),16777215,{at:[A*.052,.692,.128]}),h(Wn(.017,10,8),Do,{at:[A*.05,.69,.164]})]):[h(Wn(1,16,10),Do,{at:[0,.692,.052],scale:[.138,.05,.112]}),h(Wn(1,16,10),l,{at:[0,.692,.082],scale:[.108,.036,.094]})],h(new ji(.152,.04,9,22),vi,{rot:[Math.PI/2-.1,0,0],at:[0,.742,0]}),h(d,vi,{tint:1,at:[0,.735,0]},1),h(Wn(.04,...f()),vi,{at:[u[0],u[1]+.003,u[2]-.007]},1),ii(c(new ji(.115,.036,8,18),vi,{tint:.35,rot:[Math.PI/2+.12,0,0],at:[0,.545,.005]}))]);if(i){g.scale(1,1,-1);let A=g.attributes;for(let p of Object.keys(A)){let m=A[p],w=m.itemSize;for(let E=0;E<m.count;E+=3)for(let _=0;_<w;_++){let b=m.array,S=(E+1)*w+_,v=(E+2)*w+_,y=b[S];b[S]=b[v],b[v]=y}}}return g}var Dp=`attribute vec3 color;attribute float tint;attribute vec4 limb;uniform vec3 up,tip;uniform vec4 pose,arms;uniform float side,nod;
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
    vec3 g=pt.xyz-w; float a=dot(g,g); c+=(k*.8+.2)*vec3(1.,.10,.36)*pt.w*max(0.,dot(N,g)/sqrt(a)+.35)*1.3/(1.+a*.10); gl_FragColor=vec4(c,show); }`;function Fp(i,e,t,n,s){let r={c:{value:new Et(i)},up:{value:new F(0,1,0)},tip:{value:new F},pose:{value:new Rt},arms:{value:new Rt},side:{value:e?-1:1},nod:{value:0},show:{value:1},foot:{value:new F},flat_:{value:new F(0,1,0)}},a={...t,...r};return{uniforms:r,skin:new Tt({transparent:!0,uniforms:a,vertexShader:`${n}${Dp}uniform vec3 c;varying vec3 k,n,w;varying float day;void main(){vec3 p,m;ride(p,m);k=mix(color,c,tint);n=normalize(mat3(modelMatrix)*m);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:s(n+Lp)}),shade:new Tt({...Uc,uniforms:a,vertexShader:`${n}${Dp}uniform vec3 foot,flat_;varying vec3 w;varying float up_;void main(){vec3 p,m;ride(p,m);vec3 q=(modelMatrix*vec4(p,1.)).xyz;up_=dot(q-foot,flat_);w=q-SUN*(up_/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:s(n+"varying vec3 w;varying float up_;uniform float show;void main(){gl_FragColor=vec4(mix(vec3(1.),dark(w),show*(1.-smoothstep(1.,6.5,up_)*.45)),1.);}")})}}var Uc={blending:gr,blendEquation:Wl,blendSrc:ys,blendDst:ys,depthTest:!1,depthWrite:!1,transparent:!0,side:ln},Np=(i,e,t)=>new Tt({transparent:!0,side:ln,uniforms:{...i,show:{value:1}},vertexShader:`${e}attribute vec3 color;varying vec3 k,n,w;varying float day;void main(){k=color;n=normal;w=position;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:t(e+Lp)});var{smoothstep:ki,clamp:mn}=Fn,Nn=(i,e,t)=>i+(e-i)*t,un=(()=>{let i=23;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),Ss=(i,e,t)=>new F(i,e,t),s_=Ss(1,1,1),Ei=Math.PI*2,Er=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),bi=(i,e)=>{if(i<=e[0])return e[1];for(let t=2;t<e.length;t+=2)if(i<e[t])return Nn(e[t-1],e[t+1],ki(i,e[t-2],e[t]));return e.at(-1)},bs=-4,Rn=38,Wp=16752262,Hu=20.6,Sn=2824243,si=16774114,_a=15903036,Xp=15742335,ya=1778496,kc=1226144,xi=14274518,_i=12.6,r_=2.1,Gc=_i+2.7,Gi=Gc+1.1,Zn=25,Gu=34.2,Un=-1,fn=-2,Vc=-3,Du=-4,a_=64,o_=65,Up=66,Op=67,Qp=68,l_=69,c_=70,Ys=Ss(-.17,.45,-1).normalize(),br=[-31,-64,60],h_=i=>i.toArray().map(e=>e.toFixed(4)).join(),qp=`uniform float time,plain;uniform sampler2D nz;const vec3 S=vec3(${h_(Ys)});
  float hash(float n){return fract(sin(n*91.7)*4375.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float ns(vec2 p){vec2 i=floor(p),f=p-i;return texture2D(nz,(i+f*f*(3.-2.*f)+.5)/128.).r;}
  vec3 rim(float a){return mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a));}
  vec3 haze(vec3 c,vec3 w){ float d=length(w-cameraPosition); return mix(c,rim((w.x-cameraPosition.x)/max(8.,cameraPosition.z-w.z)),smoothstep(34.,120.,d)*.92); }
  // what a shiny surface sees: the evening sky, the glow round the light, and the glitter path under the disc
  vec3 sky(vec3 d,float sun){ float s=max(0.,dot(d,S)); vec3 c=mix(rim(d.x/(.35+abs(d.z))),vec3(.80,.30,.52),smoothstep(0.,.75,d.y)); if(d.y<0.) c=mix(c,vec3(.55,.05,.20),smoothstep(0.,-.25,d.y));
    float p=d.z<0.?d.x/-d.z+.10:9.; c=mix(c,vec3(dot(c,vec3(.4,.4,.2)))*vec3(1.05,.95,1.),.30); return c+sun*(vec3(1.,.72,.36)*(pow(s,420.)*7.+pow(s,30.)*.75)+vec3(1.,.62,.30)*exp(-p*p*70.)*exp(-max(d.y,0.)*4.)*.7); }`,Yp=`${qp} uniform highp sampler2DShadow s0,s1; uniform mat4 m0,m1; uniform sampler2D lm; uniform float lk;
  float look(highp sampler2DShadow m,vec3 u,float r){ if(any(lessThan(u,vec3(.002)))||any(greaterThan(u,vec3(.998)))) return 1.; if(plain>.5) return texture(m,u); return (texture(m,u)+texture(m,u+vec3(r,.35*r,0.))+texture(m,u+vec3(-.8*r,.7*r,0.))+texture(m,u+vec3(-.2*r,-r,0.)))*.25; }
  float fixed_(vec3 w){ return look(s0,(m0*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.0012),.0009); }
  float moving(vec3 w){ return look(s1,(m1*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.002),.0016); }
  float cloud(vec2 p){ if(plain>.5) return .85; return mix(.66,1.,smoothstep(.30,.62,ns(p*.055+vec2(time*.035,-time*.012))*.75+ns(p*.13+vec2(time*.05,3.))*.25)); }
  vec2 baked(vec2 p){ vec2 u=(p-vec2(${br[0]}.,${br[1]}.))/${br[2]}.; vec2 e=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(0.),vec2(.04),1.-u); return texture2D(lm,u).rg*lk*e.x*e.y; } // how much of the sun and of the sky is hidden
  vec3 lit(vec3 k,vec3 N,float sun,float ao){ vec3 a=mix(vec3(.46,.12,.26),vec3(.40,.34,.56),N.y*.5+.5)+vec3(.46,.44,.44)*max(0.,N.z); return k*(a*ao+vec3(2.75,1.62,.86)*max(0.,dot(N,S))*sun); }
  // everything that lies flat on the board
  vec3 flat_(vec3 k,vec3 N,vec3 w,float shine,float metal){ vec2 b=baked(w.xz); float hi=smoothstep(.16,.20,w.y-(${bs}.)), sun=mix(1.-b.x,hi>0.?fixed_(w+vec3(0,.05,0)):1.,hi)*moving(w)*cloud(w.xz), ao=1.-b.y*.9*(1.-hi); vec3 V=normalize(cameraPosition-w), R=reflect(-V,N); float F=.04+.96*pow(1.-max(0.,dot(N,V)),4.);
    return mix(lit(k,N,sun,ao)+sky(R,sun)*F*shine*ao*(.45+.55*sun),k*(sky(R,sun)*(.50+.70*sun)*1.35+vec3(.06)+vec3(1.6,1.2,.7)*max(0.,dot(N,S))*sun)*ao,metal); }`,u_="varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",Iu=(i,e,t)=>{let n=new wn(e,t||e,{depthTexture:new Ui(e,t||e,gi)});return n.depthTexture.compareFunction=bo,n.depthTexture.minFilter=n.depthTexture.magFilter=Mn,n.depthTexture.name=i,n},Bu=(i,e,t,n)=>{let s=new _s(-t,t,n,-n,1,260);return s.position.copy(e).addScaledVector(i,130),s.up.set(0,1,0),Math.abs(i.y)>.99&&s.up.set(0,0,-1),s.lookAt(e),s.updateMatrixWorld(!0),s},Lu=i=>new Vt().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ma=new $i(Uint8Array.from({length:16384},()=>un(0,256)),128,128,ua);Ma.wrapS=Ma.wrapT=Os;Ma.magFilter=Ma.minFilter=Mn;Ma.needsUpdate=!0;var Ai={time:{value:0},nz:{value:Ma},plain:{value:0},s0:{value:null},s1:{value:null},m0:{value:new Vt},m1:{value:new Vt},lm:{value:null},lk:{value:0}},ma=(i={},e=!1)=>new Tt({uniforms:{...Ai,pw:{value:99},fl:{value:new F(.66,.64,7)},warn:{value:0},dim:{value:0},idle:{value:0},...i},defines:e?{CAB:1}:{},vertexShader:`attribute vec3 color;attribute float tint;varying vec3 k,n,w,o;varying float l;varying vec4 lamp;
    #ifdef CAB
    attribute vec4 ia;attribute vec4 ib;
    #endif
    void main(){ k=color;l=tint;o=position;lamp=vec4(0.); vec3 p=position,q=normal; mat4 M=modelMatrix;
    #ifdef CAB
      lamp=ia; float c,s; if(l<-3.5){ vec2 a=vec2(sign(p.x)*.46,.18); c=cos(ib.x/.18);s=sin(ib.x/.18); p.xy-=a; p.xy=vec2(p.x*c+p.y*s,p.y*c-p.x*s); q.xy=vec2(q.x*c+q.y*s,q.y*c-q.x*s); if(a.x>0.){ c=cos(ib.y);s=sin(ib.y); float z=sign(p.z)*.33; p.z-=z; p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); p.z+=z; q.xz=vec2(q.x*c+q.z*s,q.z*c-q.x*s); } p.xy+=a; }
      else { c=cos(ib.z);s=sin(ib.z); p.y-=.2; p.xy=vec2(p.x*c-p.y*s,p.y*c+p.x*s); q.xy=vec2(q.x*c-q.y*s,q.y*c+q.x*s); c=cos(ib.w);s=sin(ib.w); p.yz=vec2(p.y*c-p.z*s,p.z*c+p.y*s); q.yz=vec2(q.y*c-q.z*s,q.z*c+q.y*s); p.y+=.2; }
      M=modelMatrix*instanceMatrix;
    #endif
      n=normalize(mat3(M)*q); vec4 g=M*vec4(p,1.); w=g.xyz; gl_Position=projectionMatrix*viewMatrix*g; }`,fragmentShader:Er(`${Yp} varying vec3 k,n,w,o;varying float l;varying vec4 lamp;uniform float pw,warn,idle,dim;uniform vec3 fl;
    void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),R=reflect(-V,N); float h=w.y-(${bs}.), F=pow(1.-max(0.,dot(N,V)),4.);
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
      gl_FragColor=vec4(haze(c,w),1.); }`)}),Zp=new $i(new Uint8Array([255,255,255,255]),1,1);Zp.needsUpdate=!0;var Io=(i,{c:e=16777215,shine:t=.6,metal:n=0,map:s,...r}={})=>new Tt({side:ln,transparent:!!s,depthWrite:!s,uniforms:{...Ai,kind:{value:i},c:{value:new Et(e)},shine:{value:t},metal:{value:n},map:{value:s||Zp},head:{value:1e4},from:{value:-1},hot:{value:0},skip:{value:new Oe(-9,-9)},...r},vertexShader:`attribute vec2 a;attribute float e;varying vec3 w,n;varying vec2 v,u;varying float q;uniform float head;uniform int kind;
    void main(){ v=uv;u=a;q=e;n=normal; vec3 p=position; if(kind>2) p.y*=smoothstep(head+.02,head-.7,a.x); w=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:Er(`${Yp} varying vec3 w,n;varying vec2 v,u;varying float q;uniform int kind;uniform vec3 c;uniform float shine,metal,head,from,hot;uniform vec2 skip;uniform sampler2D map;
    void main(){ vec3 N=vec3(0.,1.,0.), k=c, add=vec3(0.); float a=1., sh=shine, me=metal, d=length(w-cameraPosition), near=plain<.5?1.-smoothstep(12.,34.,d):0., e=fwidth(u.y);
      if(kind==0){ a=texture2D(map,v).a; if(a<.02) discard; }
      else if(kind==1){ k=mix(vec3(.50,.022,.19),vec3(.66,.060,.17),smoothstep(-16.,12.,w.x)); vec2 g=w.xz/1.5, f=abs(fract(g)-.5), s=fwidth(g); float l=max(1.-smoothstep(0.,s.x*1.2,.5-f.x),1.-smoothstep(0.,s.y*1.2,.5-f.y)); k*=1.+.14*l*(1.-smoothstep(.15,.5,max(s.x,s.y))); k*=1.+(ns(w.xz*.7)-.5)*.10;
        float weave=sin(w.x*56.5)*sin(w.z*56.5)*.012; N=normalize(vec3(((ns(w.xz*2.1)-.5)*.035+weave)*near,1.,((ns(w.xz*2.1+9.)-.5)*.035+weave)*near)); } // the glass cloth under the varnish
      else if(kind==2){ N=normalize(n); float p=smoothstep(56.5,59.9,fract((u.x-time*7.+q)/60.)*60.); add=vec3(1.5,1.05,.45)*p*p; }
      else { float edge=head-.10*sin(u.y*9.)*hot; if(u.x<from||u.x>edge) discard; N=normalize(n);
        if(kind==3){ float s=ns(vec2(u.x*1.3,u.y*60.)); N=normalize(N+vec3((s-.5)*.10,0.,(ns(vec2(u.x*3.,u.y*40.+9.))-.5)*.10)); vec2 q2=w.xz*24.,i2=floor(q2); float g=step(.991,h2(i2))*(1.-smoothstep(.15,.5,length(fract(q2)-.5))); add=vec3(2.,1.5,.8)*g*smoothstep(.5,1.,sin(time*1.3+h2(i2+3.)*40.+cameraPosition.x*9.))*near; }
        else { float x=abs(u.y), l=abs(fract(u.x/1.5)-.5), s=e*.8; bool open=u.x>skip.x&&u.x<skip.y; k=vec3(.050,.022,.074)*(1.+(ns(w.xz*14.)-.5)*.22+(ns(w.xz*1.1)-.5)*.35); k*=1.-.22*(1.-smoothstep(.05,.13,abs(abs(x-.5)-.31))); // the wheels polish two tracks in each lane
          float paint=open?0.:(1.-smoothstep(.045,.045+s,x))*smoothstep(.27,.25,l); paint=max(paint,(1.-smoothstep(.016,.016+s,abs(x-.90)))*.55*(open&&(shine>.41||u.y<0.)?0.:1.)); k=mix(k,vec3(.95,.80,.62)*(.8+.2*ns(w.xz*9.)),paint); N=normalize(N+vec3(ns(w.xz*11.)-.5,0.,ns(w.xz*11.+5.)-.5)*.10); } }
      vec3 o=flat_(k,N,w,sh,me)+add; if(hot>0.) o=mix(o,vec3(1.7,.60,.10)+vec3(.5,.35,.1)*ns(w.xz*7.+time),clamp(hot*exp(-(head-u.x)*.75),0.,.92)); gl_FragColor=vec4(haze(o,w),a); }`)}),jt=(i,e,t)=>new fi(i,e,t),gn=(i,e,t,n=24)=>new xs(i,e,t,n);function Jn(i,e,t,n,s=.04){let r=new ks,a=i/2-n,o=t/2-n;n=Math.max(.02,n-s+.04),r.absarc(a,o,n,0,Math.PI/2),r.absarc(-a,o,n,Math.PI/2,Math.PI),r.absarc(-a,-o,n,Math.PI,Math.PI*1.5),r.absarc(a,-o,n,Math.PI*1.5,Ei);let l=new dr(r,{depth:e-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2,curveSegments:5});return l.rotateX(-Math.PI/2),l.translate(0,s,0),l}var Jp=(i,e,t,n,s=1)=>[je(jt(.34*s,.1*s,.26*s),_a,{tint:Un,at:[i+n*.14*s,e,t]}),je(jt(.1*s,e,.26*s),_a,{tint:Un,at:[i+n*.28*s,e/2,t]}),je(jt(.42*s,.1*s,.26*s),_a,{tint:Un,at:[i+n*.46*s,.06*s,t]}),je(jt(.62*s,.05*s,.4*s),xi,{tint:Un,at:[i+n*.46*s,.03*s,t]})],$p=i=>i.rows||7,Kp=i=>(i.h-.85)/($p(i)-1);function f_(i){let{w:e,h:t,d:n,body:s=3873880,trim:r=Xp}=i,a=[je(Jn(e,t,n,.22),s,{tint:fn,at:[0,.3,0]}),je(Jn(e+.14,.2,n+.14,.24),r,{tint:fn,at:[0,t+.22,0]}),je(Jn(e-.5,.1,n-.5,.12),Sn,{at:[0,t+.38,0]}),je(Jn(e+.12,.14,n+.12,.24),r,{tint:fn,at:[0,.26,0]})],o=6;for(let d of[-1,1])for(let u=0;u<o;u++)a.push(...Jp(d*e/2,.86,(u-(o-1)/2)*n/(o+.2),d));let l=6,c=$p(i),h=d=>(d-(l-1)/2)*e*.15;for(let d=0;d<c;d++){let u=.66+d*Kp(i);u>1.62&&a.push(je(jt(e*.93,.035,.09),s,{tint:fn,at:[0,u-.17,n/2+.045]}));for(let f=0;f<l;f++)(Math.abs(h(f))>1.2||u>1.62)&&a.push(je(jt(e*.124,.27,.04),ya,{tint:1+d+f/16,at:[h(f),u,n/2+.045]}))}a.push(je(jt(2.24,1.34,.09),r,{tint:fn,at:[0,.8,n/2+.03]}),je(jt(2.02,1.2,.05),ya,{at:[0,.72,n/2+.06],tint:l_}),je(jt(2.5,.07,.42),r,{tint:fn,at:[0,1.52,n/2+.2]}),je(jt(.05,1.2,.06),r,{at:[0,.72,n/2+.07]}));for(let d of[-1,1])a.push(je(gn(.55,.62,.24),si,{tint:fn,at:[d*e*.24,t+.52,-.1]}),je(gn(.46,.46,.05),Sn,{at:[d*e*.24,t+.635,-.1]}));return a.push(je(jt(.7,.34,.5),xi,{at:[0,t+.6,-n*.28]}),je(gn(.05,.05,.7,8),Sn,{at:[e*.42,t+.75,n*.3]}),je(gn(.13,.16,.26,14),13836602,{tint:c_,at:[e*.42,t+1.16,n*.3]}),je(gn(.1,.1,.02,16),si,{at:[-e*.4,t+.43,n*.34]})),Hn(a)}var d_=()=>Hn([0,1,2,3].map(i=>je(jt(.86,.03,.13),si,{tint:fn,rot:[0,i*Math.PI/4,0]})).concat(je(gn(.1,.1,.07,12),Sn)));function p_(){let e=(t,n,s)=>Array.from({length:8},(r,a)=>je(jt(.085,.07,.03),(a+s)%2?Sn:si,{at:[-.3+a*.085,n,t*.402]}));return Hn([je(Jn(1.5,.32,.74,.17,.06),16761876,{tint:fn,at:[0,.2,0]}),je(Jn(.84,.31,.64,.15,.07),16761876,{tint:fn,at:[-.08,.5,0]}),je(jt(.66,.17,.735),ya,{tint:Vc,at:[-.08,.65,0]}),je(jt(.935,.17,.48),ya,{tint:Vc,at:[-.08,.65,0]}),je(jt(.28,.14,.2),si,{at:[-.08,.87,0],tint:Qp}),je(jt(1.36,.1,.66),Sn,{at:[0,.17,0]}),...[-1,1].map(t=>je(jt(.07,.09,.7),xi,{tint:Un,at:[t*.755,.24,0]})),...[-1,1].flatMap(t=>[...e(t,.44,0),...e(t,.37,1),je(jt(.1,.06,.08),16761876,{tint:fn,at:[.22,.6,t*.4]}),...[-.46,.46].flatMap(n=>[je(gn(.18,.18,.15,18),Sn,{tint:Du,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),je(gn(.1,.1,.165,14),xi,{tint:Du,at:[n,.18,t*.33],rot:[Math.PI/2,0,0]}),je(jt(.17,.045,.17),Sn,{tint:Du,at:[n,.18,t*.33]})]),je(jt(.05,.11,.17),si,{at:[.78,.39,t*.23],tint:a_}),je(jt(.05,.11,.17),10228264,{at:[-.78,.39,t*.23],tint:o_}),je(jt(.055,.11,.07),14711312,{at:[-.776,.39,t*.345],tint:t<0?Up:Op}),je(jt(.055,.09,.06),14711312,{at:[.776,.39,t*.35],tint:t<0?Up:Op})])])}var m_=()=>Hn([-1,1].flatMap(i=>[je(Jn(2.1,.5,.42,.2),Sn,{at:[0,.02,i*.62]}),...[-.7,-.23,.23,.7].map(e=>je(gn(.15,.15,.46,14),si,{at:[e,.27,i*.62],rot:[Math.PI/2,0,0]})),...Array.from({length:9},(e,t)=>je(jt(.08,.04,.46),xi,{at:[-.84+t*.21,.525,i*.62]}))]).concat(je(gn(.42,.46,.16,20),Sn,{at:[0,.52,0]}))),g_=()=>Hn([je(Jn(1.9,.62,1.25,.2,.07),kc,{tint:fn,at:[-.12,.58,0]}),je(Jn(.86,.95,.62,.12,.05),kc,{tint:fn,at:[.22,1.16,.3]}),je(jt(.955,.54,.46),ya,{tint:Vc,at:[.22,1.68,.3]}),je(jt(.66,.54,.715),ya,{tint:Vc,at:[.24,1.68,.3]}),je(Jn(.5,.3,1.16,.1),si,{tint:fn,at:[-.95,.86,0]}),je(gn(.07,.07,.5,10),Sn,{at:[-.55,1.4,-.35]}),je(gn(.1,.12,.16,12),16742943,{at:[.22,2.18,.3],tint:Qp}),...[0,1,2].map(i=>je(jt(.3,.03,.03),Sn,{at:[-.55,1,.64]})).map((i,e)=>i.translate(0,-e*.09,0))]),zp=(i,e)=>je(Ip([0,0,0],[i,0,0],e),kc,{tint:fn}),kp=i=>je(gn(i,i,.34,16),si,{tint:fn,rot:[Math.PI/2,0,0]}),v_=()=>Hn([je(new xs(.34,.34,.66,16,1,!1,0,Math.PI),_a,{tint:Un,rot:[Math.PI/2,0,0],at:[.2,-.06,0]}),...[-.24,-.08,.08,.24].map(i=>je(new to(.055,.2,6),si,{at:[-.02,-.42,i],rot:[0,0,Math.PI*.85]}))]),A_={can:i=>({r:.8,g:[je(gn(.54,.54,1.02),i,{tint:fn,at:[0,.62,0]}),je(gn(.5,.54,.05),i,{tint:fn,at:[0,1.155,0]}),je(gn(.5,.5,.04),xi,{tint:Un,at:[0,1.185,0]}),je(gn(.505,.54,.07),i,{tint:fn,at:[0,.08,0]}),...[0,1].map(e=>je(jt(.72,.012,.05),Sn,{at:[0,1.208,0],rot:[0,Math.PI/4+e*Math.PI/2,0]})),je(new xs(.545,.545,.98,8,1,!0,-.35,.7),si,{at:[0,.62,0]}),...[.3,.56,.82].map(e=>je(jt(.16,.05,.02),Sn,{at:[0,e+.06,.548]})),je(gn(.64,.66,.05),Sn,{at:[0,.025,0]})]}),res:()=>({r:.85,g:[je(jt(.92,.3,.6),1905702,{tint:fn,at:[0,.19,0]}),...[-1,1].flatMap(i=>[je(jt(.2,.335,.62),xi,{tint:Un,at:[i*.5,.19,0]}),je(new xs(.02,.16,.2,4,1,!1,Math.PI/4),xi,{tint:Un,scale:[1,1,2.6],at:[i*.62,.1,0]})])]}),cap:()=>({r:.75,g:[je(Jn(.7,.4,.56,.06),13208154,{tint:fn,at:[0,.03,0]}),...[-1,1].map(i=>je(Jn(.2,.44,.6,.05),xi,{tint:Un,at:[i*.4,.02,0]}))]}),chip:()=>({r:1.5,g:[je(Jn(1.8,.42,1.8,.08),2167851,{tint:fn,at:[0,.16,0]}),je(gn(.1,.1,.012,14),si,{at:[-.66,.586,.66]}),...[-1,1].flatMap(i=>[-.6,-.2,.2,.6].flatMap(e=>Jp(i*.9,.3,e,i,.62)))]}),xtal:()=>({r:1,g:[je(Jn(1.4,.4,.6,.29,.07),xi,{tint:Un,at:[0,.06,0]}),je(Jn(1.56,.07,.76,.37,.02),xi,{tint:Un,at:[0,.02,0]})]}),coil:()=>({r:.95,g:[je(new ji(.46,.17,10,30),3107644,{rot:[Math.PI/2,0,0],at:[0,.27,0]}),...Array.from({length:17},(i,e)=>{let t=e/19*Ei+.5;return je(new ji(.215,.042,6,12),14711354,{tint:Un,rot:[0,-t,0],at:[Math.cos(t)*.46,.27,Math.sin(t)*.46]})})]})};function Bo(i,e=.9){let t=i.map(s=>new Oe(...s)),n=[t[0].clone()];for(let s=1;s<t.length-1;s++){let r=t[s-1],a=t[s],o=t[s+1],l=Math.min(e,r.distanceTo(a)/2,a.distanceTo(o)/2),c=a.clone().lerp(r,l/r.distanceTo(a)),h=a.clone().lerp(o,l/a.distanceTo(o));for(let d=0;d<=8;d++){let u=d/8;n.push(new Oe(c.x*(1-u)**2+2*a.x*u*(1-u)+h.x*u*u,c.y*(1-u)**2+2*a.y*u*(1-u)+h.y*u*u))}}return n.push(t.at(-1).clone()),jp(n)}function jp(i){let e=[0];for(let s=1;s<i.length;s++)e.push(e[s-1]+i[s].distanceTo(i[s-1]));let t=e.at(-1),n=s=>{s=mn(s,0,t);let r=1,a=e.length-1;for(;r<a;){let l=r+a>>1;e[l]<s?r=l+1:a=l}let o=(s-e[r-1])/(e[r]-e[r-1]||1);return[Nn(i[r-1].x,i[r].x,o),Nn(i[r-1].y,i[r].y,o)]};return{out:i,at:e,len:t,pos:n,dir:(s,r=.35)=>{s=mn(s,r,t-r);let a=n(s-r),o=n(s+r);return Math.atan2(-(o[1]-a[1]),o[0]-a[0])}}}var em=i=>i.map((e,t)=>{let n=i[Math.max(0,t-1)],s=i[Math.min(i.length-1,t+1)],r=t&&t<i.length-1,a=e.clone().sub(n).normalize(),o=s.clone().sub(e).normalize(),l=(r?a.clone().add(o):t?a:o).normalize(),c=1/Math.max(.5,r?l.dot(a):1);return[-l.y*c,l.x*c]}),Fu=(i,e,t)=>{let n=em(i.out),s=i.out.map((r,a)=>new Oe(r.x+n[a][0]*e,r.y+n[a][1]*e));return jp(t?s.reverse():s)};function Nu(i,e,t=[]){let n=[],s=[],r=[],a=[],o=[];i.forEach((c,h)=>{let d=em(c.out);for(let u=0;u<e.length-1;u++){let[f,g]=e[u],[A,p]=e[u+1],m=Math.hypot(A-f,p-g),w=-(p-g)/m,E=(A-f)/m,_=n.length/3;c.out.forEach((b,S)=>{let[v,y]=d[S];for(let[N,D]of[e[u],e[u+1]])n.push(b.x+v*N,D,b.y+y*N),s.push(v*w,E,y*w),r.push(c.at[S],N),a.push(t[h]||0);S&&o.push(_+2*S-2,_+2*S-1,_+2*S,_+2*S,_+2*S-1,_+2*S+1)})}});let l=new tn().setAttribute("position",new It(n,3)).setAttribute("normal",new It(s,3)).setAttribute("a",new It(r,2)).setAttribute("e",new It(a,1));return l.setIndex(o),l}var Oc=1.5,Gp=4.7,Uu=2,x_=2.6,xa=9;function Ou({i,o:e,fi:t,fo:n},{every:s,seed:r=0,inside:a=3,fork:o=0,line:l=0}){let c=.03333333333333333,h={i,o:e,fi:t,fo:n},d={};for(let v in h)if(h[v]){let y=h[v],N=Math.ceil(y.len*4),D=Array.from({length:N+1},(I,V)=>{let R=V/4,T=Math.abs(y.dir(R+.45)-y.dir(R-.45))/.9,W=v==="i"||v==="fi"?y.len-R:R;return Math.min(Gp,Math.sqrt(1.9/Math.max(.02,T)),W<3.5?2.5:9)});for(let I=N-1;I>=0;I--)D[I]=Math.min(D[I],Math.sqrt(D[I+1]**2+2*1.7*.25));d[v]=I=>D[mn(Math.round(I*4),0,N)]}let u=(v,y,N)=>{let D=[1e9],I=Array.from({length:Math.ceil(y.len*5)},(V,R)=>y.pos(R/5));for(let V=N;V<v.len;V+=.2){let[R,T]=v.pos(V);I.forEach(([W,$],q)=>{let le=Math.hypot(R-W,T-$);le<D[0]&&(D=[le,V,q/5])})}return D},f=1e9,g=-1e9,A=0;if(t){let v=u(t,e,o-3);f=v[1],g=e.len-v[2];for(let y=n.len;y>0;y-=.1){let[N,D]=n.pos(y),I=n.len-y,[V,R]=e.pos(e.len-I);if(Math.hypot(N-V,D-R)>.12){A=I;break}}}let p=Math.round(Rn/s),m=[],w=[],E=[],_=Array.from({length:p},(v,y)=>(y+.5+.22*Math.sin(y*2.4+r))*s),b=[],S=0;for(let v=0;v<Rn*30*4;v++){let y=v*c,N=y%Rn,D=t&&N>_i+.25&&N<Zn+.7,I=t&&N>_i+.25&&N<Zn-1.2;for(;S<p*4&&_[S%p]+Rn*Math.floor(S/p)<=y;)b.push(0),S++;let V=(R,T)=>m.push({way:R,s:0,v:T,a:0,p:0,q:0,on:0,l:0,r:0,born:y,rec:[],roll:0});b.length&&!m.some(R=>(R.way==="i"||R.way==="fi")&&R.s<3)&&(b.pop(),V("i",Gp));for(let R of w)if(!R.gone&&R.at<=y&&!(R.way==="o"&&t&&N>_i-4&&N<Zn+.7)&&!m.some(T=>T.way===R.way&&T.s<3)){R.gone=!0,V(R.way,1);break}for(let R of m){let T=h[R.way],W=R.way==="o"||R.way==="fo",$=T.len-R.s,q=d[R.way](R.s+.3),le=1e9,te=0,ae=Fe=>{Fe-R.s-Oc/2<le&&Fe>R.s&&(le=Fe-R.s-Oc/2,te=R.v)};!W&&t&&(R.way==="i"&&I&&R.s<o-3.2&&(R.way="fi"),R.way==="fi"&&!I&&N>Zn-1.2&&R.s<o-5&&(R.way="i"),R.s<o&&N>_i+.25&&N<Gi&&(q=Math.min(q,2.7)),R.way==="fi"&&N>_i&&N<Gi+.1&&R.s<o-2.8&&ae(o-1.95),R.way==="i"&&D&&R.s<l&&ae(l)),R.way==="fi"&&R.s<f-2.4&&m.some(Fe=>{let J=h[Fe.way].len-Fe.s;return Fe.way==="o"&&J>g-1.6&&J<g+2.2+(Fe.v+1)*1.7})&&ae(f-1.75),R.way==="o"&&$>g+2.2&&m.some(Fe=>Fe.way==="fi"&&Fe.s>f-2.2&&Fe.s<f+2)&&ae(T.len-g-1.7),R.way==="fo"&&$>A+2&&m.some(Fe=>{let J=h[Fe.way].len-Fe.s;return Fe.way==="o"&&J>A-1.4&&J<A+2+Fe.v*1.05})&&ae(T.len-A-1.1);for(let Fe of m)if(Fe!==R){let J=h[Fe.way];if((Fe.way==="o"||Fe.way==="fo")!==W)continue;let Ne=Fe.way===R.way,et=W?$-(J.len-Fe.s):Fe.s-R.s;if(et<=0||!Ne&&(W?J.len-Fe.s>A+.4:Fe.s>o+1.3||R.s>o+1.3))continue;et-Oc<le&&(le=et-Oc,te=R.v-Fe.v)}let ge=.75+Math.max(0,R.v*.85+R.v*te/(2*Math.sqrt(Uu*x_))),Te=mn(Uu*(1-(R.v/Math.max(.3,q))**4-(le<900?(ge/Math.max(.05,le))**2:0)),-6,Uu);R.a+=(Te-R.a)*.4}for(let R of m){let T=h[R.way],W=Math.max(0,R.v+R.a*c);R.a=(W-R.v)/c,R.s+=(R.v+W)/2*c,R.v=W,R.roll+=W*c,R.q+=((-R.a*.03-R.p)*150-R.q*11)*c,R.p+=R.q*c;let $=R.a<-.55||R.v<.12?1:0,q=R.way==="i"&&D&&R.s>o&&R.v<1.2&&R.s>l-9;R.on+=($-R.on)*.36,R.l+=((q||R.way==="fi"&&R.s<o+2.6?1:0)-R.l)*.5,R.r+=((q||R.way==="fo"&&T.len-R.s>A-1.5?1:0)-R.r)*.5;{let[le,te]=T.pos(R.s),ae=T.dir(R.s,.5),ge=R.rec.length?R.rec.at(-xa+2):ae,Te=ae;for(;Te-ge>Math.PI;)Te-=Ei;for(;Te-ge<-Math.PI;)Te+=Ei;let Fe=mn(T.dir(R.s+.7)-T.dir(R.s-.1),-.6,.6);R.rec.push(le,te,Te,R.on,R.l,R.r,R.p,R.roll,Fe*R.v)}}for(let R=m.length;R--;){let T=m[R],W=h[T.way];T.s<W.len-.02||(m.splice(R,1),(T.way==="i"||T.way==="fi")&&w.push({way:T.way==="i"?"o":"fo",at:y+a}),T.born>=Rn*2&&T.born<Rn*3&&E.push(T))}}return E.map(v=>({fresh:v.way[0]==="f",t0:v.born-Rn*2,n:v.rec.length/xa,d:new Float32Array(v.rec)}))}var zc=2.6,Vu=.3,ss=Vu+3*zc,ga=[-5,-17.2],__=[[-4.4,-20.2],[-5.4,-20.4],[-5.9,-20.5]];function tm(i){let e=new Tn,t=new Tn,n=bs,s=new ci,r=new ci,a=new ni({colorWrite:!1,side:ln});e.add(t);let o=(B,Z,he=0,Ae=0,fe=n)=>{let Ve=new Ot(B,Z);return Ve.position.set(he,fe,Ae),Ve.frustumCulled=!1,t.add(Ve),Ve},l=(B,Z=0,he=0,Ae=n)=>{let fe=new Ot(B,a);fe.position.set(Z,Ae,he),fe.frustumCulled=!1,s.add(fe)},c=o(new Kt(900,320),new Tt({depthWrite:!1,uniforms:{time:Ai.time,plain:Ai.plain,nz:Ai.nz},vertexShader:u_,fragmentShader:Er(`${qp}varying vec3 w;void main(){ vec2 a=(w.xy-cameraPosition.xy)/(cameraPosition.z-w.z); vec3 c=mix(rim(a.x),mix(vec3(1.,.13,.45),vec3(1.,.62,.30),smoothstep(-.4,.4,a.x)),smoothstep(0.,.25,a.y));
    float r=length(a-vec2(-.10,.05)), e=fwidth(r); vec3 disc=mix(vec3(1.,.62,.26),vec3(1.,.88,.58),smoothstep(-.03,.11,a.y)); c+=vec3(.42,.24,.06)*exp(-r*7.)+vec3(.5,.25,.05)*exp(-max(0.,r-.084)*42.)*.55; c=mix(c,disc,1.-smoothstep(.0845-e,.0845+e,r));
    if(plain<.5&&a.y>.01&&a.y<.31){ vec2 q=vec2(a.x*3.2-time*.0035,a.y*19.); float f=ns(q)*.55+ns(q*vec2(2.3,2.1)+7.)*.28+ns(q*vec2(5.1,4.3)+time*.01)*.17, k=smoothstep(.50,.78,f)*smoothstep(.015,.06,a.y)*(1.-smoothstep(.17,.30,a.y)), up=smoothstep(.50,.78,ns(q+vec2(0.,-.30))*.55+ns(q*vec2(2.3,2.1)+vec2(7.,6.4))*.28+.085); // thin clouds, burning on the side of the sun
    vec3 cl=mix(vec3(1.,.70,.40),vec3(.93,.25,.44),clamp(up+r*.9,0.,1.)); c=mix(c,cl,k*(r<.0845?.62:.55)); } gl_FragColor=vec4(c,1.); }`)}),0,-240,40);c.renderOrder=.6;let h=o(new tn().setAttribute("position",new It(new Float32Array(9),3)),new ni({colorWrite:!1,depthWrite:!1}));h.renderOrder=-9,e.add(h),o(new Kt(320,240).rotateX(-Math.PI/2),Io(1,{shine:.62}),0,-100).renderOrder=.5;let d=[{x:-9.5,z:-38,k:"1"},{x:1,z:-47,k:"2"},{x:7.6,z:-39,k:"N"}],u={x:-2.9,z:-23.6},f={w:5.2,h:4.6,d:3.6},g={w:3.9,h:3.5,d:2.9,rows:6,body:kc,trim:si},A={two:Bo([[1,-3],[1,-25],[1,-46.7]],2),one:Bo([[-16,-18],[-16,-22],[-9.5,-28.5],[-9.5,-37.7]],2),n:Bo([[17,-21],[17,-24],[7.6,-33.4],[7.6,-38.7]],2),fresh:Bo([[1,-3],[1,-14.9],[-2.9,-18.8],[-2.9,-23.7]],2.2)},p=11.9,m=A.fresh.len-1.55,w=[...d.map(B=>[B.x,B.z,4.1]),[u.x,u.z,3.6],[...ga,1],[-5.5,-20.4,1.9],[-2.7,-12.2,1.2],[-1.1,-11.5,1.1],[-4.4,-14.4,1.2],[-1.5,-14.7,1]],E=(B,Z,he)=>w.every(Ae=>Math.hypot(Ae[0]-B,Ae[1]-Z)>Ae[2]+he);for(let B of Object.values(A))for(let Z=0;Z<=B.len;Z+=.8)w.push([...B.pos(Z),1.75]);let _=[],b=[],S=[],v=(B,Z)=>{let he=Bo(B,.02),Ae=[];for(let fe=0;fe<=he.len;fe+=.6){let Ve=he.pos(fe);if(!E(...Ve,Z*.15))return;Ae.push([...Ve,Z*.15+.1])}w.push(...Ae);for(let fe=0;fe<Z;fe++){let Ve=(fe-(Z-1)/2)*.3;_.push(Fu(he,Ve)),b.push(un(0,60));for(let[We,ot,X]of[[0,0,1],[he.len,B.length-2,B.length-1]]){let re=he.pos(We),Q=Math.atan2(B[X][1]-B[ot][1],B[X][0]-B[ot][0]);S.push([re[0]-Math.sin(Q)*Ve,re[1]+Math.cos(Q)*Ve])}}};v([[-9,-9],[-5.4,-9],[-4.2,-10.2],[-2.6,-10.2]],4),v([[4.4,-12],[4.4,-19],[8.4,-23],[8.4,-27]],5),v([[-1.6,-28],[-1.6,-33],[-4.4,-35.8],[-4.4,-50]],6),v([[-6.3,-24],[-6.3,-27.6],[-4.7,-29.2],[-4.7,-34]],5),v([[-9.6,-14.6],[-7.6,-14.6],[-7,-15.2],[-7,-18]],3);for(let B=0;B<1300&&_.length<220;B++){let Z=un()**(B<400?3.5:1.2),he=3+Math.floor(un(0,4)),Ae=Math.floor(un(0,8))*Math.PI/4,fe=Ae+(un()<.5?1:-1)*Math.PI/4,Ve=un()<.5?Ae:fe,We=[[un(-1,1)*(8+Z*26),-8-Z*62]];for(let[ot,X]of[[Ae,un(2,6)],[fe,un(1.5,4)],[Ve,un(1,5)]]){let re=We.at(-1);We.push([re[0]+Math.cos(ot)*X,re[1]+Math.sin(ot)*X])}v(We,he)}o(Nu(_,[[-.055,.004],[-.03,.03],[.03,.03],[.055,.004]],b),Io(2,{c:16749977,shine:1.2,metal:.25})),o(Hn(S.map(([B,Z])=>new uo(.055,.15,14).rotateX(-Math.PI/2).translate(B,.034,Z))),Io(0,{c:16756832,metal:.7}));let y=document.createElement("canvas");y.width=1024,y.height=512;let N=y.getContext("2d"),D=[],I=B=>{let Z=D.indexOf(B);return Z<0&&(Z=D.push(B)-1),Z},V=[],R=[],T=(B,Z,he,Ae,fe,Ve,We)=>{let ot=I(B),X=new Kt(Z,Z*(We?.25:.4)),re=X.attributes.uv;for(let Q=0;Q<4;Q++)re.setXY(Q,(ot%4+re.getX(Q))/4,1-(Math.floor(ot/4)+1-re.getY(Q))/8);We||X.rotateX(-Math.PI/2),R.push(X.translate(Ae,fe,Ve).applyMatrix4(he))},W=["503","404","200","502","504","429","301","418"],$=["NE555","RAFT","PAXOS","SRE-1"],q=[3057382,9059824,1911659,3057382],le=0,te=(B,Z,he,Ae,fe)=>{let Ve=A_[B](q[fe%4]),We=new Vt().makeRotationY(Ae).setPosition(Z,0,he),ot=Math.abs(Ae)>.8?new Vt().makeRotationY(0).setPosition(Z,0,he):We;return V.push(...Ve.g.map(X=>X.applyMatrix4(We))),B==="res"&&T(W[fe%8],1.05,We,0,.352,0),B==="chip"&&(T($[fe%4],1.5,We,0,.592,-.12),T("2026",.9,We,.18,.592,.34)),B==="can"&&T("100\xB5F",1,ot,0,1.215,0),B==="xtal"&&T("16.000",1.1,We,0,.472,0),T({can:"C",res:"R",cap:"C",chip:"U",xtal:"Y",coil:"L"}[B]+ ++le,.9,new Vt().setPosition(Z,0,he),B==="chip"?-1:.1,.018,Ve.r*(B==="chip"?.95:1)+.22),w.push([Z,he,Ve.r]),Ve.r};te("res",-1.1,-11.5,0,0),te("can",-2.7,-12.2,.4,0),te("cap",-6.2,-11.6,-Math.PI/4,0),te("chip",-9,-21.6,0,0),te("coil",-4.4,-14.4,0,0),te("xtal",-1.5,-14.7,Math.PI/4,0),te("res",3.9,-19.5,0,1);let ae=["res","can","chip","cap","res","coil","cap","xtal","res"];for(let B=0,Z=0;B<900&&Z<58;B++){let he=un()**(B<200?3:1.2),Ae=-11-he*62,fe=un(-1,1)*(7+he*30),Ve=ae[Z%9];E(fe,Ae,{chip:1.55,can:.85}[Ve]||1)&&(te(Ve,fe,Ae,Math.floor(un(-1,2))*Math.PI/4,Z+2),Z++)}for(let B=0;B<46;B++){let Z=B*2.4,he=.09*Math.sqrt(B)*1.25,Ae=Math.max(0,.52-he*.75);V.push(je(new Ki(.125,9,7),_a,{tint:Un,at:[ga[0]+Math.cos(Z)*he,.11+Ae,ga[1]+Math.sin(Z)*he]}))}for(let B=0;B<46;B++){let Z=(B-22.5)*4.4+un(-1.5,1.5),he=-un(76,104),Ae=un()**2*6+1.4,fe=un(2.4,5.6);V.push(je(jt(fe,Ae,3),4856914,{at:[Z,Ae/2,he]}),je(jt(fe+.4,.25,3.3),Xp,{at:[Z,Ae,he]})),B%3===0&&V.push(je(gn(.06,.06,3,6),Sn,{at:[Z+fe*.3,Ae+1.5,he]}))}let ge=Hn(V);o(ge,ma()),l(ge);let Te=1.16,Fe=(B,Z,he,Ae)=>{let fe=o(Nu(B,he?[[-.99,Z+.1],[-.975,Z+.116],[.975,Z+.116],[.99,Z+.1]]:[[-Te,0],[-Te+.02,Z+.07],[-Te+.07,Z+.1],[Te-.07,Z+.1],[Te-.02,Z+.07],[Te,0]]),Io(he?4:3,{c:16628844,shine:he?Z?.4:.42:1,metal:he?0:1,...Ae}));fe.renderOrder=he?.2:.3},J=[A.one,A.two,A.n],He={value:m},Ne={value:0},et={value:p-2.3};Fe(J,0,0),Fe(J,0,1,{skip:{value:new Oe(p-2.4,p+3.4)}}),Fe([A.fresh],-.004,0,{head:He,from:et,hot:Ne}),Fe([A.fresh],-.004,1,{head:He,from:et,hot:Ne,skip:{value:new Oe(-9,p+3)}});let Be=(B,Z)=>{let he=o(Nu(B,[[-1.62,.01],[-1.16,.01],[1.16,.01],[1.62,.01]]),new Tt({side:ln,transparent:!0,depthWrite:!1,uniforms:{head:{value:1e4},from:{value:-1},plan:{value:0},...Z},vertexShader:"attribute vec2 a;varying vec2 u;varying vec3 w;void main(){u=a;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Er("varying vec2 u;varying vec3 w;uniform float head,from,plan;void main(){ if(u.x<from) discard; float v=abs(u.y), e=fwidth(u.y); vec4 c=vec4(.10,.0,.06,.62*pow(1.-smoothstep(1.10,1.60,v),1.6)*(1.-smoothstep(40.,80.,-w.z))); if(u.x>head) c=vec4(1.,.88,.78,plan*.85*(1.-smoothstep(.035,.035+e,abs(v-1.05)))*step(.24,abs(fract(u.x/.9)-.5))); gl_FragColor=c; }")}));return he.renderOrder=0,he},$e={value:0};Be(J),Be([A.fresh],{head:He,from:et,plan:$e});let Re=(B,Z,he,Ae,fe)=>{let Ve=document.createElement("canvas");Ve.width=512,Ve.height=Math.round(512*fe/Ae);let We=Ve.getContext("2d"),ot=new ui(Ve);ot.colorSpace=cn,ot.anisotropy=4;let X=()=>{We.fillStyle=Z,We.fillRect(0,0,Ve.width,Ve.height),We.strokeStyle=he,We.lineWidth=16,We.strokeRect(18,18,Ve.width-36,Ve.height-36),We.fillStyle=he,We.textAlign="center",We.textBaseline="middle",We.font=`700 ${Ve.height*.66}px Oswald,"Arial Narrow",sans-serif`,We.fillText(B,Ve.width/2,Ve.height*.545),ot.needsUpdate=!0};return X(),document.fonts?.load("700 40px Oswald").then(X,()=>{}),new Ot(new Kt(Ae,fe),new ni({map:ot,fog:!1}))},vt=new Kt(1,1).rotateX(-Math.PI/2).translate(0,0,.5),wt=d_(),ce=[],Y=(B,Z,he,Ae,fe,Ve,We)=>{let ot=f_(Z),X=Z.h+1.02,re=Hn([...[-1,1].flatMap(Ht=>[je(jt(.12,.8,.12),Sn,{at:[Ht*Ae*.32,Z.h+.7,.44]}),je(jt(.07,.9,.07),Sn,{at:[Ht*Ae*.32,Z.h+.72,.16],rot:[-.42,0,0]})]),je(jt(Ae+.08,fe+.08,.1),Sn,{at:[0,X+fe/2,.435]}),je(jt(Ae+.14,.07,.18),xi,{tint:Un,at:[0,X+fe+.05,.44]})]),Q=o(ot,ma({fl:{value:new F(.66,Kp(Z),B.x)}}),B.x,B.z),dt=o(re,ma(),B.x,B.z),Je=Re(he,Ve,We,Ae,fe);Je.position.set(B.x,n+X+fe/2,B.z+.5),Je.frustumCulled=!1,t.add(Je),l(ot,B.x,B.z),l(re,B.x,B.z);let bt=o(vt,new Tt({transparent:!0,depthWrite:!1,blending:la,uniforms:{a:{value:1}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x*2.,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Er("varying vec2 u;uniform float a;void main(){ float x=abs(u.x)/(.42+u.y*.58); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(1.-smoothstep(.15,1.,x))*pow(1.-u.y,1.7)*smoothstep(0.,.03,u.y),1.); }")}),B.x,B.z+Z.d/2+.06,n+.135);bt.scale.set(Z.w*1.25,1,5.2),bt.renderOrder=1;let Ut=[-1,1].map(Ht=>o(wt,ma(),B.x+Ht*Z.w*.24,B.z-.1,n+Z.h+.675));return ce.push(Ut),{u:Q.material.uniforms,s:Je.material.color,l:bt.material.uniforms.a}},j=d.map(B=>Y(B,f,B.k,2.3,1.7,"#2B1833","#FFF3E2")),ie=Y(u,g,"N+1",2.7,1.4,"#F0357F","#FFF6EA");[...d,u].forEach((B,Z)=>T("U"+(Z+1)+"0",1.7,new Vt,B.x-(Z<3?3.9:3),.018,B.z+(Z<3?2.4:2.2)));let we=new ui(y),Ee=()=>{N.clearRect(0,0,1024,512),N.fillStyle="#fff",N.textAlign="center",N.textBaseline="middle",N.font='700 52px "Space Mono",Menlo,monospace',D.forEach((B,Z)=>N.fillText(B,Z%4*256+128,Math.floor(Z/4)*64+34,244)),we.needsUpdate=!0};we.anisotropy=8;let at=R.filter(B=>B.attributes.uv.getY(3)>=0);Ee(),document.fonts?.load('700 40px "Space Mono"').then(Ee,()=>{}),o(Hn(at),Io(0,{c:16771542,map:we,shine:.3})).renderOrder=1;let Ke=B=>({i:Fu(B,.5),o:Fu(B,-.5,!0)}),_t=Ke(A.two),Pe=Ke(A.fresh),At=[Ou({..._t,fi:Pe.i,fo:Pe.o},{every:Rn/12,fork:p,line:A.two.len-4.3}),Ou(Ke(A.one),{every:Rn/6,seed:1,inside:4}),Ou(Ke(A.n),{every:Rn/5,seed:4,inside:5})].flat(),L=34,Gt=p_(),ht=new As(new Float32Array(L*4),4).setUsage(Qs),yt=new As(new Float32Array(L*4),4).setUsage(Qs);Gt.setAttribute("ia",ht).setAttribute("ib",yt);let De=new or(Gt,ma({},!0),L);De.instanceMatrix.setUsage(Qs),De.position.y=n,De.frustumCulled=!1,t.add(De);let Dt=new or(Gt,a,L);Dt.instanceMatrix=De.instanceMatrix,Dt.position.y=n,Dt.frustumCulled=!1,r.add(Dt);let ut=new Kt(6.4,2.2).rotateX(-Math.PI/2).translate(1.2,.125,0);ut.setAttribute("ia",ht);let ft=new or(ut,new Tt({transparent:!0,depthWrite:!1,blending:gr,blendSrc:ys,blendDst:vo,vertexShader:"attribute vec4 ia;varying vec2 u;varying vec4 l;varying float z;void main(){u=position.xz;l=ia;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);z=-w.z;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 u;varying vec4 l;varying float z;void main(){ vec2 d=max(abs(u)-vec2(.66,.27),0.); float s=1.-smoothstep(0.,.26,length(d)); float x=u.x-.75, f=x>0.?exp(-x*.75)*smoothstep(0.,.3,x)*(1.-smoothstep(.10,.42,abs(abs(u.y)-.10)/(.6+x*.35))):0., r=-u.x-.75; float b=r>0.?exp(-r*2.2)*(1.-smoothstep(.2,.9,abs(u.y))):0.; float fog=1.-smoothstep(36.,90.,z)*.8; gl_FragColor=vec4((vec3(1.,.74,.36)*f*.42+vec3(1.,.06,.03)*b*l.x*.85+vec3(1.,.35,.0)*(l.y*step(u.y,0.)+l.z*step(0.,u.y))*(1.-smoothstep(.0,.5,length(vec2(abs(u.x)-.8,abs(u.y)-.5))))*.5)*fog,s*.72*fog); }"}),L);ft.instanceMatrix=De.instanceMatrix,ft.position.y=n,ft.frustumCulled=!1,ft.renderOrder=1,t.add(ft);let C=new Tn,M=ma(),ne=[],_e=(B,Z,he=0,Ae=0,fe=0)=>{let Ve=new Ot(B,M),We=new Ot(B,a);return Ve.position.set(he,Ae,fe),Ve.frustumCulled=We.frustumCulled=!1,We.matrixAutoUpdate=We.matrixWorldAutoUpdate=!1,We.matrixWorld=Ve.matrixWorld,Z.add(Ve),r.add(We),Ve};_e(m_(),C);let pe=_e(g_(),C),Ye=_e(Hn([zp(1.75,.15),kp(.2),je(jt(.9,.1,.1),si,{tint:fn,at:[.95,.17,0]})]),pe,.75,1.15),Ze=_e(Hn([zp(1.25,.12),kp(.17)]),Ye,1.75),de=_e(v_(),Ze,1.25),oe=_e(Hn(Array.from({length:13},(B,Z)=>je(new Ki(.12,8,6),_a,{tint:Un,at:[.2+(Z%4-1.5)*.13,.02+Z%3*.045,(Z*5%7-3)*.085]}))),de),ze=_e(je(gn(.055,.055,1,10),xi,{tint:Un}),pe),z=_e(je(gn(.085,.085,1,10),Sn,{tint:fn}),pe),ve=.115;C.scale.setScalar(1.05),t.add(C);let se=(B,Z,he)=>{let Ae=B/1.05-.75,fe=Z/1.05-1.15,Ve=mn(Math.hypot(Ae,fe),.7,2.97),We=1.75,ot=1.25,X=Math.acos(mn((We*We+Ve*Ve-ot*ot)/(2*We*Ve),-1,1)),re=Math.acos(mn((We*We+ot*ot-Ve*Ve)/(2*We*ot),-1,1)),Q=Math.atan2(fe,Ae)+X;Ye.rotation.z=Q,Ze.rotation.z=re-Math.PI,de.rotation.z=he-(Q+re-Math.PI);let dt=Ss(.42,.95,0),Je=Ss(.75+Math.cos(Q)*.95+Math.sin(Q)*.05,1.15+Math.sin(Q)*.95-.14,0),bt=Je.clone().sub(dt),Ut=bt.length();bt.normalize();let Ht=new pn().setFromUnitVectors(Ss(0,1,0),bt);for(let[Wt,Bt,lt]of[[z,.32,.62],[ze,Ut-.32,.64]])Wt.position.copy(dt).addScaledVector(bt,Bt),Wt.quaternion.copy(Ht),Wt.scale.set(1,lt,1)},Xe=30,ye=new Float32Array(Xe*3),Qe=new tn().setAttribute("position",new rn(ye,3)),xt=Array.from({length:Xe},()=>[un(-1,1),un(0,1),un(-1,1)]),St=document.createElement("canvas");St.width=St.height=32;{let B=St.getContext("2d"),Z=B.createRadialGradient(16,16,0,16,16,16);Z.addColorStop(0,"#fff"),Z.addColorStop(.55,"rgba(255,255,255,.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),B.fillStyle=Z,B.fillRect(0,0,32,32)}let Me=new ui(St),st=new hi(Qe,new cr({map:Me,color:16758858,size:.24,transparent:!0,depthWrite:!1,fog:!1}));st.frustumCulled=!1,st.renderOrder=3,t.add(st);let Pt=46,ke=new Float32Array(Pt*3),P=new tn().setAttribute("position",new rn(ke,3)),ue=Array.from({length:Pt},()=>[un(-7,5),un(.2,6.5),un(-20,-4),un(0,Ei)]),K=new hi(P,new cr({map:Me,color:16767392,size:.055,transparent:!0,opacity:.75,depthWrite:!1,blending:la,fog:!1}));K.frustumCulled=!1,K.renderOrder=3,t.add(K);let Ue=Ss(-1,bs,-34),qe=[];for(let B=0;B<48;B++){let Z=.052*Math.sqrt((B+.5)/48),he=B*2.39996;qe.push([Ys.clone().add(Ss(Math.cos(he)*Z,Math.sin(he)*Z,0)).normalize(),1,0]);let Ae=Math.acos(Math.sqrt(1-(B+.5)/48*.97)),fe=B*2.39996+1;qe.push([Ss(Math.sin(Ae)*Math.cos(fe),Math.cos(Ae),Math.sin(Ae)*Math.sin(fe)).normalize(),0,1])}let be=new _s(-1,1,1,-1,0,1),Ft=new Tt({depthTest:!1,depthWrite:!1,transparent:!0,blending:gr,blendSrc:ys,blendDst:ys,uniforms:{m:{value:null},M:{value:new Vt},ch:{value:new Oe}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform highp sampler2DShadow m;uniform mat4 M;uniform vec2 ch;void main(){ vec4 w=vec4(${br[0]}.+u.x*${br[2]}.,${bs}.+.02,${br[1]}.+u.y*${br[2]}.,1.); vec3 q=(M*w).xyz*.5+.5; float s=1.-texture(m,vec3(q.xy,q.z-.0006)); gl_FragColor=vec4(ch*s*4./255.,0.,0.); }`}),pt=new ci;pt.add(new Ot(new Kt(2,2),Ft)),pt.children[0].frustumCulled=!1;let mt=null,G=null,me=null,Se=null,ee=0,xe=!0,Ge=null,Ie=!1,tt=(B,Z,he,Ae,fe=!0)=>{B.setRenderTarget(Ae),fe&&B.clear(),B.render(Z,he)},rt=(B,Z)=>{if(!xe&&ee>=qe.length)return;let he=B.getRenderTarget(),Ae=B.autoClear,fe=B.getClearColor(new Et),Ve=B.getClearAlpha();if(B.autoClear=!1,B.setClearColor(0,0),!mt){let We=innerWidth<=860;mt=Iu("still",We?1024:2048);let ot=Bu(Ys,Ue,34,24);tt(B,s,ot,mt),Ai.s0.value=mt.depthTexture,Ai.m0.value.copy(Lu(ot)),G=Iu("moving",We?768:1280,We?640:1024),Ge=Bu(Ys,Ss(-1,bs,-28),13,10.5),Ai.s1.value=G.depthTexture,Ai.m1.value.copy(Lu(Ge)),me=Iu("brush",We?1024:1536),Se=new wn(We?1024:2048,We?1024:2048,{depthBuffer:!1}),B.setRenderTarget(Se),B.clear(),Ai.lm.value=Se.texture}for(let We=Z;We>0&&ee<qe.length;We--,ee++){let[ot,X,re]=qe[ee],Q=Bu(ot,Ue,X?34:44,X?24:44);tt(B,s,Q,me),Ft.uniforms.m.value=me.depthTexture,Ft.uniforms.M.value.copy(Lu(Q)),Ft.uniforms.ch.value.set(X,re),tt(B,pt,be,Se,!1),Ai.lk.value=255/4/Math.ceil((ee+1)/2),ee===qe.length-1&&(me.dispose(),me.depthTexture.dispose())}xe&&(tt(B,r,Ge,G),xe=!1),B.setRenderTarget(he),B.autoClear=Ae,B.setClearColor(fe,Ve)};h.onBeforeRender=B=>rt(B,Ie?qe.length:8);let Lt=B=>7.4*(1-mn((B-_i)/r_,0,1.08)+mn((B-Zn)/1.9,0,1.08)),qt=B=>6.6*(mn((B-Gc)/1.7,0,1)-mn((B-Gu)/2.6,0,1)),nt=B=>{let Z=Rn*30,he=new Float32Array(Z+1),Ae=0,fe=0;for(let We=0;We<Z*2;We++)Ae+=(B(We%Z/30)-Ae)/30/1.3,We>=Z&&(he[We-Z]=fe),We>=Z&&(fe+=Ae*7/30);let Ve=Math.round(fe/(Math.PI/4))*(Math.PI/4)/(fe||1);return he[Z]=fe,We=>{let ot=We*30,X=Math.min(Z-1,Math.floor(ot));return Nn(he[X],he[X+1],ot-X)*Ve}},gt=[()=>1,B=>mn(Lt(B)/7,0,1),()=>.9,B=>mn(qt(B)/6,0,1)].map(nt),Ct=new pn,x=new wi,O=new F,k=new Vt,U=(B,Z)=>Math.atan2(-(Z[1]-B[1]),Z[0]-B[0]),H=[p+3,p+4.4,p+6,m],Ce=-.75;function it(B){let Z=B-Vu,he=mn(Math.floor(Z/zc),0,2),Ae=mn(Z/zc-he,0,1),fe=en=>__[Math.min(2,en)],Ve=ki(Ae,.86,1)*(he<2?1:0),We=[0,1].map(en=>Nn(fe(he)[en],fe(he+1)[en],Ve)),ot=B<ss,X=Nn(H[he],H[he+1],ki(Ae,.5,.84)),re=A.fresh.pos(H[he+1]-.55),Q=U(We,re),dt=U(We,ga),Je=Math.hypot(re[0]-We[0],re[1]-We[1])-.25,bt=Math.hypot(ga[0]-We[0],ga[1]-We[1])-.15;He.value=ot?X:m,Ne.value=ot?bi(B,[0,.5,Vu+.4,.6]):.95*(1-ki(B,ss-.2,ss+4.5)),$e.value=1-ki(B,ss-.6,ss+.4);let Ut=bi(Ae,[0,0,.2,0,.46,1,.86,1,1,0]),Ht=bi(Ae,[0,bt,.2,bt,.33,2.3,.47,Je,.84,Je+.12,1,bt]),Wt=bi(Ae,[0,.95,.07,.42,.17,.5,.34,1.75,.48,1.35,.57,1.15,.63,.42,.68,.85,.74,.4,.79,.75,.84,.42,.9,1.3,1,.95]),Bt=bi(Ae,[0,.75,.08,.55,.2,-.45,.46,-.5,.56,.85,.63,.2,1,.75]),lt=ki(B,ss-.05,ss+1.5),sn=Math.sin(B*1.1)*.012*lt,Xt=Nn(dt,Q,Ut),Yt=-.62;C.position.set(We[0],n+.02+(ot?Math.abs(Math.sin(B*17))*.008:0),We[1]),C.rotation.y=Ce,pe.rotation.y=Nn(Xt-Ce,Yt-Ce,lt),pe.position.y=ot?.012*Math.sin(B*41):.004*Math.sin(B*33)*(1-ki(B,ss+2,ss+3.5)),se(Nn(Ht,2.35,lt),Nn(Wt,.4,lt)+sn,Nn(Bt,.35,lt)),oe.visible=ot&&Ae>.12&&Ae<.58,oe.scale.setScalar(ki(Ae,.1,.18)*(1-ki(Ae,.5,.58))+.001);let Qt=ot&&Ae>.47&&Ae<.7;if(st.visible=Qt,Qt){let[en,_n]=[We[0]+Math.cos(Q)*(Je+.3),We[1]-Math.sin(Q)*(Je+.3)];xt.forEach((Qn,Qi)=>{let ei=(Ae-.47-Qn[1]*.09)*zc,Ds=1-4.9*ei*ei*1.2,Ln=Math.max(0,ei-.37);ye[Qi*3]=en+Qn[0]*(.16+Ln*1.6),ye[Qi*3+1]=ei<0||ei>.62?-99:n+.15+(ei<.37?Math.max(0,Ds):Math.max(0,Ln*1.6-Ln*Ln*7)),ye[Qi*3+2]=_n+Qn[2]*(.16+Ln*1.6)}),Qe.attributes.position.needsUpdate=!0}}return{g:e,tick:(B,Z)=>{B=Math.max(0,B);let he=B%Rn,Ae=B%7200;Ie=!!Z,xe=!0,Ai.time.value=Ae,it(B);let fe=Lt(he),Ve=qt(he),We=1-mn(fe/7.4,0,1);j[1].u.pw.value=fe,j[1].u.dim.value=ki(We,.1,1),j[1].u.warn.value=he>_i+.5&&he<Zn+.8?Math.pow(.5+.5*Math.sin((he-_i-.5)*3.6-1.57),3):0,ie.u.pw.value=Ve,ie.u.idle.value=1-ki(Ve,0,2);let ot=(Je,bt)=>Je>=1?1:Je<=0?0:Je*(Math.sin(bt*61)*Math.sin(bt*37)>-.2?1:.25),X=ot(mn(fe,0,1),he),re=ot(mn(Ve-.4,0,1),he);j.forEach((Je,bt)=>{Je.l.value=bt===1?X*.95:.95}),ie.l.value=re*1.25,j[1].s.setRGB(1,1,1).lerp(new Et(.2,.1,.22),1-ot(mn(fe-5,0,1),he)),ie.s.setRGB(1,1,1).lerp(new Et(.34,.18,.36),1-ot(mn(Ve-4.6,0,1),he+3)),ce.forEach((Je,bt)=>Je.forEach((Ut,Ht)=>{Ut.rotation.y=(Ht?-1:1)*gt[bt](he)}));let Q=0,dt=he*1.5%1<.55?1:0;for(let Je of At)for(let bt of[he,he+Rn]){let Ut=(bt-Je.t0)*30;if(Ut<0||Ut>=Je.n-1||Q>=L||bt>he&&Je.fresh&&B<Rn)continue;let Ht=Math.floor(Ut),Wt=Ut-Ht,Bt=Je.d,lt=Yt=>Nn(Bt[Ht*xa+Yt],Bt[(Ht+1)*xa+Yt],Wt),sn=Math.sin(lt(7)*2.1)*.006;x.set(0,lt(2),0),O.set(lt(0),.116+sn,lt(1)),k.compose(O,Ct.setFromEuler(x),s_),De.setMatrixAt(Q,k);let Xt=(Bt[(Ht+1)*xa+7]-Bt[Ht*xa+7])*30;ht.setXYZW(Q,lt(3),lt(4)*dt,lt(5)*dt,0),yt.setXYZW(Q,lt(7)%(Ei*.18*5),Xt>.05?lt(8)/Xt:0,lt(6),lt(8)*-.055),Q++}De.count=ft.count=Dt.count=Q,De.instanceMatrix.needsUpdate=ht.needsUpdate=yt.needsUpdate=!0,ue.forEach((Je,bt)=>{ke[bt*3]=Je[0]+Math.sin(Ae*.16+Je[3])*1.1,ke[bt*3+1]=n+(Je[1]+Ae*.1+Je[3])%6.6,ke[bt*3+2]=Je[2]+Math.cos(Ae*.12+Je[3]*2)*.9}),P.attributes.position.needsUpdate=!0},lite:B=>{Ai.plain.value=B?1:0}}}var Sr=977,va=2138,is=[690,370,287,940],qs=[850,485],Aa=[890,805],zu=Math.atan2(320,40),ku=Math.atan2(370,-40),Vp=[[824,427],[850,435],[872,420],[977,500],[977,1262],[875,1250],[847,1263],[812,1286],[786,1290],[777,1281],[780,1260],[798,1230],[801,1200],[801,1157],[796,1212],[785,1229],[769,1236],[758,1228],[765,1200],[774,1162],[779,1145],[798,1115],[819,1096],[829,1062],[831,980],[824,970],[819,950],[816,912],[820,900],[821,875],[820,850],[824,835],[818,815],[816,798],[809,777],[796,735],[784,662],[784,620],[790,555],[804,487],[813,452],[819,437]],Hp=`uniform vec4 neck,pose;uniform vec3 more;uniform float H;
  vec3 live(vec3 p){ float h=p.y/H, a=pose.y*smoothstep(.815,.85,h), t=smoothstep(.80,.845,h); vec2 o=vec2(neck.x,.815*H), q=p.xy-o; float r=exp(-q.x*q.x/.0225)*t; q.x+=sin(more.x)*(r*.062+t*.022); q.y-=more.z*(r*.017+t*.008); p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); // the head turns, nods and tilts
    p.y+=pose.x*smoothstep(.50,.74,h); float c=clamp(h/.815,0.,1.2), tool=(1.-smoothstep(-.275,-.235,p.x))*(1.-smoothstep(.55,.62,h)); p.x+=pose.w*mix(c*c,.55*h/.585,tool)+more.y*mix(exp(-pow((h-.50)/.17,2.))-.35*smoothstep(.62,.80,h),0.,tool); p.y-=abs(more.y)*.16*smoothstep(.12,.45,h)*(1.-tool); return p; }`;function nm(i,e,t=1.98){let n=t*Sr/va,s=new Tn,r=b=>{let S=document.createElement("canvas");S.width=is[2],S.height=is[3];let v=S.getContext("2d");v.translate(-is[0],-is[1]),b(v);let y=new ui(S);return y.colorSpace=cn,y.anisotropy=8,y},a=(b,S)=>{b.beginPath(),S.forEach(v=>b.lineTo(...v)),b.closePath()},o=i.image,l=(b,S)=>{b.save(),S(b),b.clip(),a(b,Vp),b.clip(),b.drawImage(o,0,0),b.restore()},c=r(b=>{b.drawImage(o,0,0),b.globalCompositeOperation="destination-out",a(b,Vp),b.fill(),b.lineWidth=2.5,b.stroke(),b.globalCompositeOperation="destination-over";let S=b.createLinearGradient(752,0,815,0);S.addColorStop(0,"#737f88"),S.addColorStop(.62,"#7f8b93"),S.addColorStop(.86,"#59646e"),S.addColorStop(1,"#3a434c"),b.fillStyle=S,a(b,[[748,1062],[790,1062],[797,1118],[803,1180],[809,1240],[813,1296],[748,1300]]),b.fill(),l(b,v=>{v.beginPath(),v.arc(842,482,74,0,Ei)}),b.globalCompositeOperation="source-atop",b.strokeStyle="rgba(38,58,82,.55)",b.lineWidth=5,b.beginPath(),b.arc(842,482,73,-.5,2.2),b.stroke()}),h=r(b=>l(b,S=>{S.beginPath(),S.rect(600,300,500,Aa[1]-300),S.arc(...Aa,70,0,Ei)})),d=r(b=>l(b,S=>{S.beginPath(),S.rect(600,Aa[1],500,600),S.arc(Aa[0],Aa[1],70,0,Ei)})),u={zm:{value:e},pose:{value:new Rt},more:{value:new F},neck:{value:new Rt(.067,0,0,0)},H:{value:t},cut:{value:0},under:{value:c},map:{value:i},warm:{value:0}},f=(b,S,v,y)=>{let N=b?10:90,D=b?30:130,I=new Kt(1,1,N,D),V=I.attributes.position,R=I.attributes.uv;for(let W=0;W<V.count;W++)V.setXY(W,S[0]+R.getX(W)*S[2],S[1]+(1-R.getY(W))*S[3]);let T=new Ot(I,new Tt({transparent:!0,side:ln,depthWrite:!b,depthTest:!y,uniforms:{...u,own:{value:b||c},piece:{value:b?1:0},A:{value:new kt}},vertexShader:`${Hp}varying vec2 u,v;uniform sampler2D zm;uniform mat3 A;void main(){ u=uv; vec2 q=(A*vec3(position.xy,1.)).xy; v=vec2(position.x/${Sr}.,1.-position.y/${va}.); vec3 p=live(vec3((q.x/${Sr}.-.5)*${n.toFixed(5)},(1.-q.y/${va}.)*H,0.)); p.z+=texture2D(zm,v).r*.16; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:Er(`varying vec2 u,v;uniform sampler2D map,under,own;uniform float cut,warm,piece;void main(){ vec4 c; float e,e2; if(piece>.5){ c=texture2D(own,u); e=texture2D(own,u+vec2(-.017,.0050)).a; e2=texture2D(own,u+vec2(-.007,.0066)).a; } else { c=texture2D(map,v); e=texture2D(map,v+vec2(-.0050,.0022)).a; e2=texture2D(map,v+vec2(-.0020,.0030)).a; } vec2 b=(vec2(v.x*${Sr}.,(1.-v.y)*${va}.)-vec2(${is[0]}.,${is[1]}.))/vec2(${is[2]}.,${is[3]}.); vec4 d=texture2D(under,vec2(b.x,1.-b.y)); if(piece<.5&&cut>.5&&b.x>.10&&b.x<1.&&b.y>.01&&b.y<.99) c=d; if(c.a<.01) discard;
        // the sun behind him draws his edge: where the drawing ends towards the light
        float r=c.a*(1.-min(e,e2)); vec3 k=c.rgb*vec3(1.03,.965,.985); k=mix(k,vec3(1.,.58,.27),r*.80)+vec3(1.,.42,.12)*r*.30; k+=c.rgb*vec3(.10,.07,.02)*warm*(1.-smoothstep(.08,.40,v.x)); vec2 g=(v-vec2(.514,.8965))/vec2(.078,.0165); float dark=(1.-piece)*(1.-smoothstep(.02,.09,dot(c.rgb,vec3(.33))))*step(abs(g.x),1.)*step(abs(g.y),1.); k+=dark*(vec3(.30,.05,.12)*smoothstep(-.9,.8,g.y)*.26+vec3(1.,.66,.30)*warm*.75*smoothstep(.13,.07,abs(abs(g.x+.10)-.52))*smoothstep(.34,.20,abs(g.y+.05))*step(.35,fract(g.y*3.2))); // what he looks at is in his glasses
        gl_FragColor=vec4(k,c.a); }`)}));return T.frustumCulled=!1,T.renderOrder=v,s.add(T),T},g=f(null,[0,0,Sr,va],2),A=f(h,is,1.9),p=f(d,is,2.1,!0),m=new Ot(g.geometry,new Tt({transparent:!0,depthWrite:!1,side:ln,uniforms:u,vertexShader:`${Hp}varying vec2 v;varying float h;void main(){ v=vec2(position.x/${Sr}.,1.-position.y/${va}.); vec3 p=live(vec3((position.x/${Sr}.-.5)*${n.toFixed(5)},v.y*H-.035,0.)); h=p.y; vec4 w=modelMatrix*vec4(p.x+max(0.,p.y)*${(-Ys.x/Ys.y).toFixed(4)},.006,max(-.02,p.y)*${(-Ys.z/Ys.y*.8).toFixed(4)},1.); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Er("varying vec2 v;varying float h;uniform sampler2D map;void main(){ float a=0.; for(int i=0;i<5;i++) a+=texture2D(map,v+vec2(float(i)-2.,0.)*(.003+h*.012),1.5+h*3.).a; gl_FragColor=vec4(.012,.0,.02,a/5.*.62*exp(-h*.75)); }")}));m.frustumCulled=!1,m.renderOrder=1,s.add(m);let w=(b,S,v,y=1,N=0)=>{let D=Math.cos(N),I=Math.sin(N),V=Math.cos(N+S),R=Math.sin(N+S),T=V*y*D+R*I,W=V*y*I-R*D,$=R*y*D-V*I,q=R*y*I+V*D;return[T,W,v[0]-T*b[0]-W*b[1],$,q,v[1]-$*b[0]-q*b[1],0,0,1]},E=(b,S,v)=>{let y=b>5e-4||S>5e-4;if(u.cut.value=y?1:0,A.visible=p.visible=y,!y)return;let N=322*.62,D=372,I=[v[0]-qs[0],v[1]-qs[1]],V=Math.min(N+D-1,Math.hypot(...I)),R=Math.atan2(I[1],I[0])+Math.acos(mn((N*N+V*V-D*D)/(2*N*V),-1,1)),T=R>0?R-Ei:R,W=[qs[0]+N*Math.cos(T),qs[1]+N*Math.sin(T)],$=Math.atan2(v[1]-W[1],v[0]-W[0]);$<0&&($+=Ei);let q=Nn(1,.62,b)-.5*Math.sin(Math.PI*b),le=Nn(zu,T,b),te=Nn(ku,$,S),ae=[qs[0]+322*q*Math.cos(le),qs[1]+322*q*Math.sin(le)];A.material.uniforms.A.value.set(...w(qs,le-zu,qs,q,zu)),p.material.uniforms.A.value.set(...w(Aa,te-ku,ae,1-.22*Math.sin(Math.PI*S),ku))};return{g:s,tick:(b,S)=>{let v=ss+.7,y=bi(S,[v,0,v+.95,1,v+2.35,1,v+3.5,0]),N=bi(S,[v+.1,0,v+1.05,1,v+2.45,1,v+3.45,0]),D=bi(S,[v+.8,0,v+1.35,1,v+1.8,.1,v+2.3,1.15]);E(y,N,[Nn(596,706,D),Nn(196,176,D)-6*Math.sin(Math.PI*mn(D,0,1))]);let I=bi(S,[_i+.35,0,_i+1.15,1,Gi+2.4,1,Gi+3.8,.35,Zn+.2,.35,Zn+1,.9,Zn+4,.9,Zn+5.6,0]),V=bi(S,[Gi+1.1,0,Gi+1.42,1,Gi+1.85,-.18,Gi+2.2,.62,Gi+2.75,0,Zn+2.3,0,Zn+2.65,.75,Zn+3.3,0]),R=bi(S,[2.2,0,4,1,v-.2,1,v+1.1,.2,_i+.4,.2,_i+1.5,-.75,Gi+4,-.75,Gi+6,.6,Zn-1,.6,Zn+1.4,-.4,Rn-4.5,-.4,Rn-2,0]);u.pose.value.set(.017*(.5-.5*Math.cos(Ei*b/3.9)),.03*Math.sin(b*.61)+.055*y-.035*I+.05*V,.067,.02*Math.sin(b*.47)+.026*R),u.more.value.set(-.55*I+.1*Math.sin(b*.33)*(1-I)+.16*y,.03*R,V+.45*y*(1-N*.3)),u.warm.value=bi(S,[Gc+.4,0,Gc+1.6,1,Gu,1,Gu+2.4,0])}}}var im=(...i)=>`vec3(${i.map(e=>e.toFixed(3)).join()})`,y_=[1,.84,.62],M_=[1,.82,.58],Wu=[.98,.66,.94],sm=[.86,.66,1.12],Hc=im(...y_),rm=im(...M_);var am={sumo:{box:[520,110],step:16,w:28,h:46,data:"9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17Pbs9uz27Pbs9uz27Pbs9uz17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9uz27Pbs9uz27Pbs9uz27PXs9ez17PXs9ez17PTs9ez17PXs9ez17PXs9ez17PXs9ez17PXs9ez27Pbs9uz27Pbs9uz27Pbs9ez17PXs9ez07PTs9Oz07PTs9Oz17PXs9ez17PXs9ez17PXs9ez17Pfs9+z37Pbs9uz27Pbs9uz17PXs9ez07PTs9Ov06/Tr9Oz07PTs9ez17PXs9ez17PXs9ez17PXs9+z37fft9+327fbt9u327fXs9ez07PTs8+vy6/Lq8+vz6/Ts9Oz17PXs9ez17PXs9ez17PXs9ez37fft9+337fft9u327fbt9e317fTs8uzx6/Dr8Orx6vLr8+z07PXs9ez17PXs9ez17PXs9ez17Pft9+337fft9+337fbt9u317fTt8+3w7O7s7uzu7O/s8Ozz7PTs9ez17PXs9ez17PXs9ez17PXs+O347fjt9+337fft9+327fXt9O3z7e/t7u3u7e7t7+3w7PLs9O317fXs9ez17PXs9ez27Pbs9uz47fjt+O347fjt9+337fft9u717vPu7+7u7u7u7+7v7vDu8u307fXt9e317Pbs9uz27Pbs9uz27Pjs+O347fjt+O347fjt9+737vXv8+/w7u/v7+/w7/Hv8e7z7fXt9e327fbt9uz27Pbs9uz26/br+ez57Pns+e357fnt+O747vjw9/H18fLw8fHv8PLx8/L08PXu9u727vbt9u327Pbs9uz26/br9uv57Pns+ez57Pnt+e357vrv+vP69vj19vX0+fP69fr2+Pf2+PP58vnx+O/37fbs9uz26/br9uv26/rs+uz67Prs+u367fru+/D89fv4+vn5+vb79fz2/Pf6+fr7+fz3/PX78vjt9+z26/br9ur26vbq+uz67Prs+uz67Prt++788f30+/n7/Pn89/z2/Pf8+fz7/Pv8/fr9+P32+e/36/br9ur26vbq9un76/vr++v76/vs++z77vvy+/b6+/r9+f33/ff8+f36/fr9+/38/P35/vf67/fr9un26fbp9ej16Pvr++v76/vr++v77Prt+vL5+fn8+P33//X+9f73/ff++P75/vv9/fr99frs9+n25/Xn9eb15vXm/Or86vzq++r76vvr+uz58Pn29fvw/+8C7wLwAvAC8QLzAfX/9/v49Pnr+Ob25PXk9OP04/Ti8+L96f3p/en86fzp++n66vns+PHz+O3+6wXsBe0E7wXvBfEG8f/w8/Hq9uT34vbg9N/z3vLe8t7y3v7o/uj+6P3n/Of75fjk9ef07/P27/rsBOwK7QzwDPIL8Qbt+Ozu8OT23PfZ9dnz2vHa8drx2vDa/+f/5//m/+b+4/vc99r14fXq8vTv+e777f/tAu4D7v/t+ezz6+zs4PHS9cv0zfLV8Njw2PDZ8NkB5gHmAeUB5ADe/9X/1f3c/On18e/37fns+O327vbv9+/07O/m5+Pd6c/ux/DG8M7v1u/X79jv2ALmAuYC5QPjBNsF1AbUBtoG5f/p9+vw8O3x7/Dx8PPy8u3p4uHd3tfkzenG68bsy+7V79fv2O/YA+YD5gPlBOMH3AjXCdUL1w7aCdv/3fXj8ur06/bs9+v14+bT3czbyuLJ58joyerN7dXv2O/Y79gD5gPmBOYF5AjfCdwJ2AzUEs8PzgPU+uD46Pjp+On56fbj5s3bwNvB48bpzOrP7NLu1+/Z79nv2QPnA+cE5wXmB+MI4AndCtkO0grSAtv85fro+en56fnp+Ofx3OXK4sbpzO7T7tfv2fDc8Nzw3PDbA+gD6QTpBeoF6wXpBuUG4gXiA+P/5/3p++n66frp+en56fjn9OLx3fHc8t/y4fPj8+Tz4vPi8+ID6wPrA+wD7QTwA/ED8APsAusA6/7r/ev86/vr++v66vrq+ur56vjp9uj37Pft9uz26/bq9un26QLuAu4C7gLvAvAC8gHyAfEA7//u/u397f3s/Oz87Pvs++z77Pvt++377vvv+vD58Pnw+e/57/nvAvEC8QLxAvEC8QHyAfIA8f/w/+/+7/7u/e797vzu/O787vzu/O/87/3w/vH98fzx+/L78/vz+/MB9gH2AfYB9QL0AfQA8wDy//H/8P7w/u/97/3v/e/97/3v/e/98P3x/vL/9P/0/vX99/33/ff99wH8AfwB/AD9AP0A/QD7//X/8v7x/vD+8P3w/e/97/3w/fD98P3x/fL+9QD8AP3//f/9//z+/P78AP4A/gD/AP8AAAAAAP//+f/z/vL+8f7w/vD98P3w/fD98P3x/fL+8//5AP8AAAAAAP/////+//4A/wD/AAAAAAAAAAAAAAD7//T+8v7x/vH+8P3w/fD98P3x/fH+8v71//sAAAAAAAAAAAAAAP8A/wAAAAAAAAAAAAAAAAAAAPz/9f7z/vL+8f7x/vH98f3x/fH98v7z/vb//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/P/2/vP+8v7x/vH+8f3x/fH98f7y/vP+9v/8AP8AAAAAAAAAAAAAAAAFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwQSBBIEEgQSBBIEEgQSBBIEEgUSBRIFEgUSBRIFEgUSBRIFEgUSBRMFEwUTBRMFEwUTBRMFEwUTBBIEEgQSBBIEEgQSBBIEEgQSBRIFEgUSBRIFEgUSBRIFEgUSBRIFEwUTBRMFEwUTBRMFEwUTBRMEEgQSBBIEEgQSBBIEEgQSBBIFEQURBREFEgUSBhIGEgUSBRIFEgUTBRMFEwUTBRMFEwUTBRMFEwQTBBIEEgQSBBIEEgQSBBIEEgURBhEGEQYRBhIGEgYSBhIGEgYSBhMFEwUTBRMFEwUTBRMFEwUTBBMEEgQSBBIEEgQSBBIEEgQSBhEGEQYRBhEGEQYSBhIGEgYSBhMGEwYTBRMFEwUTBRMFEwUTBRMEEwQSBBIEEgQSBBIEEgQRBBEGEQYRBhEGEQYRBhEGEgYSBhIGEwYTBhMGEwYUBRQFFAUTBRMEEwQTBBIEEgQSBBIEEQQRBBEEEQYQBhAGEQYRBhEGEQYRBhIGEgYTBhMGEwYUBhQFFAUUBRQFEwQTBBMEEgQSBBIEEQQRBBEEEQQRBhAGEAYQBhAGEQYRBhEGEgYSBhMGEwYUBhUGFQYVBRUFFAUUBBMEEwQSBBIEEQQRBBEEEQMRAxEFEAYQBhAGEAYQBhEGEQYRBhIGEwcTBxUIFwkaCBsGGQUWBRQEEwQTBBIEEgQRBBEDEQMQAxADEAUPBQ8FDwYPBhAGEAYRBhEGEgcTBxQJFwwdDB8LIAcfBRoFFQQTBBIEEgQRAxEDEAMQAxADEAMQBQ4FDgUOBQ8GDwYPBhAGEQYSBxMIFQwaDh0NHQweCh8HHQUWBBMEEgQRAxEDEAMQAxADDwMPAw8FDQUNBQ4FDgUOBQ8GDwYQBhEHEgkVDRoNGw0aDBwLHQkcBhcEEwQSAxEDEAMQAw8DDwMPAw8DDwUMBQwFDAUNBQ0FDgUOBQ8GEAcSCRUNGg4aDRoMGgsbCBwFFwQTAxEDEAMPAw8DDgMOAw4CDgIOBQsFCwULBQsFCwUMBQ0FDgUPBhEIFQwaDRoMGQsZCRoGHAMYAxIDEAMPAw4CDQINAg0CDQIMAgwFCQUJBQkFCQQJBAoDCgMLAw0EDwYUChgMFwsWChUFFQAZ/xYBEAINAgwCDAILAgsCCwILAgsCCwUGBQYFBgQGBAcDBwIIAQgACAAKAg0HDgoLCA0GDQAK/Qv8DP4KAQgBCQEJAQkBCQEJAQkBCQEJBQMFAwUDBAMDBAIEAAX+BfwF/AX+BgMEBwYGCQQK/wb8A/0E/wYBBQEGAQYBBgEGAAYABgAGAAYFAAUABQAEAAMBAQH/AvwE+Qb2A/b9/v4EAAMGAQb9Afz/AP8FAQMEAQUBBAAEAAQABP8D/wP/Awb9Bv0G/QX9A/0B/v7/+QH0A+//7/f29gD3/v3+AAD7//cG9wr6BPoC/QEAAAD/Af8B/gH+Af4BB/oH+gb6BvoE+gL6/fn2+PX08e/t6fLj+uH84QPeCdkJ3gvrDO0I6wbyA/r//f7+/v79/v3//f8I9wj3CPcH9gb2BPUA9Pjt+uLz3e/T9Mf5wv/GCMIOvRDEEtcR3wzgCecE9P77/fz9/Pz9/P38/Qn0CfQJ9AnzCPMH8gXwAOX91vjQ9MD0rfil/akJrg2vELYSxw/UCtUF4v/0/fr8+/z7+/v7/Pv8CvIK8gryCvEK8QnxCPAF6QDX/87+wfin+KH8oweoC6sMsAbGBtMJ2QHs/Pf7+fv6+/r7+/v7+/sL8AvwC/AL8ArwCvAJ8AnwCe0O7gnU/qr8pfqjAKYFrAa0/dP48Pv0+/j7+fv5+/r6+vr6+vr6+gzvDO8M7wzvC+8L8ArxCfMM9xH5DOoCxv69+rP5s/y7AMb85fb49/r6+vv5+/n6+fr6+vr5+vn6De4N7g3uDe4M7gvvCvEN8xf2HPkW/gwBBP8D9wLyAPD97vfz7ffq+PL7+/r6+fn5+fn5+fn6+foO7A7sDuwO7A7sDusO7BjvLPI2+DH8HwMIDQMNAQ0ADfYD4vnZ9t716vf2+Pj4+Pn4+fn5+fn5+Q/rD+sP6hDqEegS5RPkHeUu6T3wOvUn/Q4IBAz/DPoO6wfT89Hv3/Ln8/D19ff2+Pj5+Pn4+fj5D+oP6hDqEOkV4xffGeAf4CrhOeE36CD4DQMDBv4G+Afp/tHsz+nf7ujy7/Py9fT29/n4+fj5+PkP6g/qEOoR6BXhF94Z4BzgJeAx3i3kFfcH/wIB/wH8AfP73u3W5+Tt7PLw8/Pz9PT3+Pj5+fr5+g/rD+sP6hDpE+IU3xTnFOkW6RrqFPEI+wP+Af////7/+/32+e/08fXz9/P49fX19fj5+fr5+vn7DuwO7A7sDuwP6RDqDvEO8A7xC/UH+gP9Av4B/gD+//79/vz9+fz4+/f79/z5/Pr8+/37/fv8+/wM7wzvC/AK8wn3C/oL+gv4CfgG+gP9Av4B/gD+AP7//v7+/f78/vr9+f75Af0E/wT+Af4A/f/9/wf1B/YG9wX6BP4GAAgACP0F/QP9Av4B/gH+AP4A/v/////+//7//f/7Af0GAQgCCAAD/wH/AP8AA/sD/AL9Af7/AwAEAgMDAQL/Av8B/gH+Af8A/wD/AP//////////AP8DAgoDCwQJAQMAAf8B/wEB/gH+Af8AAP0G/Qn+BQABAQAB/wH/Af8A/wD/AP8A/wD/////AAAAAQIECQQMBQkBAwABAAEAAQH/Af8A/wAA/gX9Cf4EAAAAAAH/Af8B/wD/AP8A/wD/AP8AAAAAAAABAQMFAwkDBwECAAEAAQABAP8AAAAAAAAAAf8CAAEAAAAAAAAA/wD/AP8A/wD/AP8A/wAAAAAAAAAAAQEBAgECAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPmA+YD5gPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5gPmA+YD5gPmA+YD5QPlA+UD5gPmA+YD5gPmA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPnA+cD5wPmA+YD5gPmA+UD5QPlA+UD5QPlA+YD5gPmA+YD5wPnA+cD5wPnA+cD5wPoA+cD5wPnA+cD5wPnA+cD5gPmA+YD5QPlA+UD5QPlA+UD5QPmA+YD5gPnA+cD5wPnA+cD5wPnA+gD6APoA+cD5wPnA+cD5wPmA+YD5QPlA+UD5APkA+QD5QPlA+YD5gPmA+cD5wPnA+cD5wPnA+cD6APoA+gD6APoA+cD5wPnA+YD5gPlA+UD5ALjAuMD4wPkA+UD5gPmA+YD5wPnA+cD5wPoA+gD6APoA+gD6APoA+gD6APnA+cD5gPmA+UD5ALhAd0B3ALeAuMD5QPmA+YD5wPnA+cD6APoA+gD6APoA+gD6APoA+gD6APoA+gD5wPnA+YC5QLjAtwB2AHYAdkC3wLkA+YD5gPnA+cD6APoA+gD6APoA+gD6QPpA+kD6QPoA+gD6APoAucC5gLlAuIB2gHXANcB2QHeAuMD5gPnA+cD6APoA+gD6APoA+gD6APpA+kD6QPpA+kD6QPpAugC6ALnAuUB4QHZAdcB1wDYAN0C4wPmA+cD6APoA+gD6APpA+kD6QPpA+oD6gPqA+oD6gPpAukC6QLpAugC5gHhANkB1gHVAdYB3ALkA+cD6APoA+kD6QPpA+kE6QTpBOkD6gPqA+oD6gPqAuoC6gLqAuoC6gHpAuQB2QHUAdQB1QHcAucD6QPpA+kD6QTpBOkE6QTpBOoE6gPrA+sD6wPrAusC6wLrAuwB7ADuAPEB7gHaAdMB0gLVA+QF8AXuBOsE6gTqBOoE6gTqBOoE6gTqA+sD6wPrAuwC7ALsAuwC7QDx//X+9P/uAN0B0wHSA9UH4wjyB/MF8ATsBOsE6wTqBOoE6gTqBOoD7ALsAuwC7ALsAu0C7QHw//T99P7v/un/3QHVAdME1wjeCOcI7wbyBe8F7ATrBOsE6wTrBOsE6wLtAu0C7QLtAu0C7gLuAfH/9Pvw/Ov85f7cANUC0wbXCNwJ4wrqCO8G8AXtBewF7ATsBOwE7ATsAu0C7QLtAu4C7gLuAu8B8P7x+u366fzi/tr/0wHQA9MH2QviDOkK7wfwBu4F7QXsBewF7ATsBOwC7gLuAu4C7gLuAu4C7wHv/Oz66frk+9v91/3T/s8AzwbUDd8N6AvtCe8H7gbtBe0F7QXtBe0F7QLwAu8C7wLvAu8C7wLu/+j64/jh99f40PzR/dD+zgHMCs4R1RDgDuYL6QjsB+0G7gXuBe4F7wXvAvIC8gLyAvEC8QLwAe/+5PjX9dD0yfXF+cT9xAHEBsQOxhPKFdET2A7hCewH7wbwBvAF8QXxBfEC9wL3AvYC9gL2AfUB9P7w+uT22PXR9sj5wf69BL4JwA3EFNAW2BLhDewJ8gf0BvUG9Qb2BfYF9gIAAv8C/wL/Av8B/gD+//38+/r2+uz90//FBb4JvwzED80T4xL0D/kM/An9CP0H/gb+Bv4G/gb+AgoCCgIKAgoCCwELAQv/DP4M/A38Bf7mAdEHxgzFEM4T2xL6DwsNCwsJCQgICAcIBgcGBwYHBgcCFAIUAhQCFAIVAhYBFwAa/x79HvwV/f7/6wPfDdoT5RL2Dw0MFwsZChQIEAcPBw4GDQYNBg0GDQEaARoCGgIbAhwCHQIgASYAKQAjAhgBD/4CAvUK8wz/CwwIEQcZCiMKIAgVBxIHEQYRBhAGEAYQAR0BHQEeAh4CHwMhAyUAK/st/iMFGAUUAg8DCQYIBgwFEAQUCR4PJQ4kCRkHFAcTBhIGEgYSBhEBHwEfAR8CIAIhAyMDJ/sw8TbyNP0jBhgIFgcSBRAEDwUQDSIVLRgqFSQLGQcUBxQGEwYTBhIGEgEgASABIAIhAiMEJwIt+zX1OfQ69zQDIgkaCBgFFgMTBhUSKBYtFigUJQ4cCBUHFAYUBhMGEwYTASABIAEhASICJgQyATf9OPk3+TT9MAgiChkIFwUVAhQEFw0hESETIBEkDSMIHQYWBhQGFAYTBhMBIAEhASEBIwErATj/Ovw5/DQAKgkhDBwJFwYUBBMCEgASARAHEw4aECMOJgkkBxoGFQUUBRQFEwAgACAAIQAjACz/OP45/DQALAQiBxoHFgYTBRIEEQMQAg8CDgQPCRMNHQwkCiUIHAUVBRQFEwUTACAAIAAhACL/Kf40/TL+KgAiAxkEFQUSBBEEEAMPAw8DDgMOBA8GEQkWCRsIIwcdBRUFEwUTBRMAHwAfAB8AIAAj/ir+Jv8eABcCEwMRAxADDwMPAw4DDgMOAw4DDgUQBxMGFQQbAxcDEwQSBBIEEgEcARwBHAEcAhoAGgAWARIBEQIQAg8CDgIOAg4CDQINAg0CDQINAw0EDgMOAQ//DwEPAhADEAMQARYBFgEVAhMDEAIPAgwCDQINAg0CDQINAg0CDAIMAgwCDAIMAgsBCgEH/wX9Bv0H/woBDAINAg0BDwEPAg4DDQQMAwsCCwILAgsCDAIMAgwCDAILAgsBCwELAQoBCgAJ/wb8A/wE+wX+BwAJAQoBCgEJAQkCCAMIBAgECQMJAgoCCgEKAQsBCwELAQoBCgEKAQoBCQAJAAj+BvsE+wP7BP0F/wYABwAHAQUBBQEFAgQDBAMFAgcCCAEJAQkBCgEKAQoBCgEKAQkBCQEJAAgAB/4G/AT8A/wD/gP/BAAEAAQAAwACAAIBAgEBAQEBAwEGAQgBCAEJAQkBCQEJAQkBCQEJAQgABwAG/wX/A/8B/wH/AQACAAIAAgABAAEAAQAAAAAAAAABAAQBBwEIAQgBCQEJAQkBCQEIAQgACAAHAAYABAABAAAAAAAAAAEAAQABAAEAAQAAAAAAAAAAAAAAAwEGAQcBCAEIAQgBCAEIAQgBCAAHAAcABQADAAEAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAADAQYBBwEHAQgBCAEIAQgBCAEIAAcABgAFAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAMBBQEHAQcBCAEIAQgBCAEIAQcABwAGAAUAAgABAAAAAAAAAAAAAAAAAg4CDgIOAg4BDgEOAQ4BDwEPAQ8BDwAPABAAEAAQAA//D/8P/w//D/8O/w7+Dv4O/g7+Df4N/g0CDgIOAg4CDgEOAQ4BDgEPAQ8BDwEPAQ8AEAAQABAAD/8P/w//D/8P/w7/Dv4O/g7+Dv4N/g3+DQIOAg4CDgIOAg4BDgEOAQ8BDwEPAQ8BEAAQABAAEAAQ/w//D/8P/w//Dv8O/g7+Dv4O/g3+Df4NAg4CDgIOAg4CDgEOAQ4BDwEPAQ8BEAEQABAAEAAQ/xD/EP8P/w//D/8O/g7+Dv4O/g3+Df4N/g0CDgIOAg4CDgIOAg4BDgEPAQ8BDwEQARAAEAARABH/EP8Q/w//D/8P/w7+Dv4O/g7+Df4N/g3+DQIOAg4CDgIOAg4CDgIOAQ8BDwEQARABEQERABIAEv8R/xD/EP8P/w/+Dv4O/g7+Df4N/g3+Df4NAg0CDQIOAg4CDgIOAg4CDwEPARABEAERARMAFP8U/xP+Ef8Q/g/+D/4O/g7+Df4N/g3+Df4N/g0CDQINAg0CDQIOAg4CDgIPAg8BEAERARIBFAAUABT/E/4S/hD+D/4P/g7+Dv4N/g3+Df4N/g3+DQINAg0CDQINAg0CDgIOAg8CDwIQAREBEgETABMAE/8T/hL+EP4P/g7+Dv4N/g3+Df4N/gz+DP4MAg0CDQINAg0CDQINAg4CDgIPAhACEQETARMBEwAT/xP/Ev8Q/g/+Dv4O/g3+Df4N/gz+DP4M/gwDDAMMAwwDDQMNAw0DDgMOAg8CEAIRARMBEwETABMAEv8S/xH+D/4O/g3+Df4M/gz+DP4M/gz+DAMMAwwDDAMMAwwDDQMNAw4DDwMQAxICFAIUARIAEgAS/xL+Ef4P/g7+Df4M/Qz9DP0L/Qv9C/0LAwsDCwMLAwwDDAMMAw0EDQQOAxADEgQUAxMBEQAQ/xD+Ef4Q/g7+Df0M/Qz9C/0L/Qv9C/0L/QsDCwMLAwsDCwMLBAwEDAQNBQ4FDwQQBA8FDAILAQv/Cv0K/wz+Df0M/Qz9C/0L/Qr9Cv0K/Qr9CgMKAwoDCgMKBAoECwULBgwHDQYNBQsFBwYEBAMBAf8A/gL/Bv4J/Qr8CvwK/Ar9Cv0K/Qn9Cf0JAwkDCQMJBAoECgUKBQoHCwgLBwsFCAYDCAAG/gL9AP7/AAAE/wb9CPsI+wn8CfwJ/An9Cf0J/QkDCQMJAwkECQQJBQkGCQgJCAkGCAUEBgAH/gf8A/0B/wABAAP/BPwG+wf7CPwI/Aj8CPwI/Aj9CAMIAwgDCAQIBAgFCAYICAgIBQYDBAAD/AP6A/sC/AL+AAD+Av0D/AX7BvsH+wf8B/wH/Af8B/wHAwgDCAMIAwcEBwQHBQYHBAcBBv4E+wH5AfgB+QL5AvoB+/7+/AH7AfoD+gX7BvwG/Af8B/wH/AcDBwMHAwcDBwMHBAYEBQUCBf4F+wT5AvYB9gH1AfUB9gD2/fn7/fr++gH7BPsF/Ab8BvwG/Ab8BgMHAwcDBwMGAwYDBgMFAwQEAQT9BPoD9AHwAO3/7v7v/PH79/v/+gD7A/sE/AX8BfwG/Ab8BvwGAwYDBgMGAwYDBgMGAwUDBQMEAwID/wP2AfH/7v/u/e/68/r7+gH6AvsE+wT8BfwF/AX8BfwF/AYDBgMGAwYDBgMGAgYCBgIFAgUCBAICA/sB9f7x/PD68vn2+P75AvoD+wT8BfwF/AX8BfwF/AX8BQIGAgYCBgIGAgYCBgIGAgYCBgIGAgQB/v/3/fP68vj0+Pj3//gD+gT7BfwF/AX8BfwF/AX8BfwFAgYCBgIGAgYCBgIGAgYCBwEIAQkBBwAB//v99vv1+Pb4+vgC+Qb7BvwG/AX8BfwF/AX8BfwF/QUCBgIGAgYCBgIGAgYBBwEJ/w/+Ef8L/gX9/v36/Pr6/PsA+wb8C/wL/Aj8BvwF/AX8Bf0F/QT9BAIFAgUCBQIGAgYBBwEI/RD6G/ob/g4AA/7//f38/vz//AL9Bv0O/BH9Df0H/QX9Bf0E/QT9BP0EAgUCBQIFAgUCBgEH/gz5GPcf9xn+CQACAP3+/P38/f3+/wEBAAr9Ev0S/Qr9Bv0F/QT9BP0E/QQCBAIEAgQCBQIFAQb7EPgc+h/6FvwE/v4A+wD5/vn++QH6BP0CDP4Y/hgAD/4G/QT9BP0D/QP9AwMEAwQDBAIEAgQBBPwM/Bv+HgEZ/w3/AAP4Avf+9/35AP0CBf4V/Bv9Gv8P/gX9A/0D/QL9Av0CAwMDAwMDAwIDAgIAAv8GBwkLCw4ECQT8BvYD9//4/Pn+/gIE+QvyCvMF+QL9Af0C/QL9Av0C/QIEAgQCAwIDAQMAA/0F9gz0EfES8AnuCO0F9QH4//j++P3y//L28+rx7fH1+Pv+/AD8AfwB/QH9AQQBBAEEAQQABP8G+QrxDu4S6RDnC+YI6wP2AfgA+f/4/fP77vXt7O7t8fT1+Pr7//wA/AD9AP0ABAEEAQQBBAAF/QnzDu4R8RHuDuwJ8AT2AvkB+gD6//n9+Pv29/Tx9e758fb19fv9/P/9AP0A/QAFAQUBBQAF/wX7CfEP8xH4D/cL9wb5A/oC+wH7APv/+/77/Pv5+/b88f7x+vbz+/v9//3//QD9AAUBBQEFAAX/BPsH9BD6EP8N/gn8BfwD/AL8AfwA/P/8/vz8/fr9+P/0//P4+vT++f3+/f/9AP0ABQEFAQUABQAF/Qf9DgAOAQ0AB/4E/gP+Av4B/gD+//7+/v3++/75//b89ff69/37/f/9//0A/QAFAQUBBQEFAAcCCgcMBQ0BCwEG/wT/Av8B/wH+AP7//v///f/8//n/9vz1+vj9+v79//0A/QD9AAQBBAEFAQUBCQcMDw0IDAIIAQQAA/8C/wH/Af8A/wD////+//3/+//4//f/+P/4//0A/QD+AP4ABAEEAQQBBQELBQ0LDQcKAwUBAwACAAIAAQABAAAAAAD/AP8A/gD9APsB+QL4Afn//QD+AP4A/gADAAMBAwEDAQcCCQQJBQUCAwECAAIAAQABAAEAAAAAAAAA/wD/AP4A/QH8A/sC/QD+AP8A/wD/AAIAAgACAAEAAQACAQICAgECAQEAAQABAAEAAQAAAAAAAAD/AP8A/wD/Af8B/wAAAP8A/wD/AP8AAQABAAEAAAAAAAAAAAAAAAEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAQEBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADAAMAAwADAAQABAAEAAQABAAEAAQABQAFAAUABQAEAAQABAAE/wP/A/8D/wP/A/8D/wP/AgADAAMAAwADAAMABAAEAAQABAAEAAQABAAFAAUABQAFAAQABAAEAAT/A/8D/wP/A/8D/wP/Av8CAAMAAwADAAMAAwAEAAQABAAEAAQABAAFAAUABQAFAAUABQAEAAT/BP8D/wP/A/8D/wP/A/8C/wIAAwADAAMAAwADAAQABAAEAAQABAAEAAUABQAFAAUABQAFAAQABP8E/wP/A/8D/wP/A/8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAEAAUABQAFAAUABQAGAAUABQAE/wT/A/8D/wP/A/8C/wL/Av8CAAMAAwADAAMAAwADAAQABAAEAAQABQAFAAUABQAFAAYABgAFAAT/BP8D/wP/A/8C/wL/Av8C/wIAAwADAAMAAwADAAMABAAEAAQABQAFAAYABgEFAAUABgAGAAX/BP8E/wP/A/8D/wL/Av8C/wL/AgADAAMAAwADAAMAAwAEAAQABAAFAAUABwEHAQYABQAGAAcABv8E/wT/A/8D/wL/Av8C/wL/Av8CAAMAAwADAAMAAwADAAMABAAEAAUABgAIAAgBBwAG/wcACP8G/wT/A/8D/wL/Av8C/wL/Av8C/wIAAwADAAMAAwADAAMAAwAEAAQABQAGAAkBCQEH/wb+B/4J/wb/BP8D/wL/Av8C/wL/Av8B/wH/AQACAAIAAgADAAMAAwADAAT/BP8F/wYACQAJAAP/Af0E/Qf9Bf4D/gL+Av4C/gL/Af8B/wH/Af8BAAIAAgACAAIAAwAD/wP/BP8E/gX+Bf4G/Qb+Af7//gD9Av0C/QL9Av4C/gH+Af4B/wH/Af8B/wEAAgACAAIAAgAC/wP/A/8E/gX9BP0D/QL9Av0B/v/9/vz9/P/8Af0B/QH+Af4B/gH+Af8B/wD/AAACAAIAAgAC/wL/Av8D/gX9Bv0F/QL+AP/+//7+/f37/Pz8//wC/AL9Av0B/gH+AP4A/wD/AP8AAAEAAQAB/wH/Av8C/wP+Bf0H/Qb9Af7/APwA+//6//j+/P0A/AL8AvwC/QH+AP4A/wD/AP8A/wAAAQAB/wH/Af8B/wL/Av4E/Qf9Bv0B/f39+/z6/fr/9//4/vz9//0B/QL9Af4A/gD///////////8A/wD/AP8A/wH/Af8B/gP9A/0B/v79+/z6/Pr8+v74//X/9/76//7+AP4A/v///////////////wD/AP8A/wD/AP8A/wD+//79//sA+v/5/vj+9/73/vX/8//0/vb/+v/9//7//v/+//7//v/+//7/AP8A/wD////////////9APsB+QH4AvUC8wL0AfP/8f/w/vH+9P/4//z//f/+//7//v/+//7//v/////////////////+AP0A+wH5AvcD8wPxA/EB8P/w//D/8f71//kA/AD9AP0A/QD+AP4A/gD+/////////////v/+AP4A/QH8AvoD9wPyA+4C6wHsAO7/8P/y//cA+gD8APwA/QD9AP0A/QD+AP7//////////v/+//4A/gD9AfwC+gP2Au8D7ALrAusB7QDw//QA+QD7APwA/AD9AP0A/QD9AP0A/f/+//7//v/+//7//gD+AP0B/QP7A/YD7wPtAuwC7AHtAPD/9QD6AfwB/AH9Af0A/QD9AP0A/QD9/v7+/v7+//7//v/+AP4A/gH9A/0C+gPzA/AD7gLuAfAB9AH6AfwB/QH9Af0B/QH9Af0B/QH9Af3+/v7+/v7+/v7+//7//gD+Av4C/gH9AfsC+AP2A/YE+AP8Av8B/gH9Af0B/QH9Af0B/QH9Af0B/f7+/v7+/v7+/v7+/v/+AP4C/gL+AP8A/wH+Av0D/gQAAgH/A/4CAf4C/QL9Av0B/QH9Af0B/QH9/f79/v3+/f79/v3+/v7//wH+Af7///8AAQECAQIBAQIAAgAC/QT/AgP/Av4C/QL9Av0B/QH9Af39/v3+/f79/v3+/P78//wA/v/+/v3//wABAQEBAQAAAQEBBAIBBP8FBQEE/gL9Av0C/QL9Av0C/f39/f38/fz+/P77/vr++v/7/vv+/f4BAQMBAQAAAP4B/wMDAQQABf8G/wX+A/4C/QL9Av0C/QL9/P38/fz9/P37/fr9+P34/ff8+v3+/QIAAgAB/wD//wH+AgH/A/4G/gb+Bf4D/gP9Av0C/QL9Av38/fz9/P37/fv9+f32/PX79fv4+/z8//0A/gD+AP4A/wH+Av4F/gb+Bv8F/wP+A/0C/QL9Av0C/fz9/P38/fv9+v34/PT79Pv1+/f7+vv9/P/9AP4A/gD+Af4E/wb/Bv8G/wb/BP4D/QL9Av0C/QL9/P38/fz9+/36/ff89Pv0+/X79vv5/P39//0A/gD+Af4B/gT/Bv8G/wb/Bv4E/gL9Av0C/QL9Av38/fz9/P37/fr99/z0/PT89fz2/Pv8/v3//f/+AP4B/gH+A/8F/wb/Bf4F/gP9Av0C/QL9Af0B/f39/f38/fz9+vz4/Pb89v32/Pj9/P3+/f/9//4A/gD+Af4C/gP/BP8E/gP9A/0C/QH9Af4B/gH+/f39/f39/P37/fn9+P34/fj++v79/v7+//7//gD+AP4B/gH+Av4D/gP+Av0C/QH9Af4B/gH+Af7+/f79/v39/f39+/36/fr++v78/v7+//7//v/+AP4A/gH+Af4B/gL+Av4C/QH9Af4B/gH+Af4B/v7+/v7+/f79/v39/fz9+/78//7+/v7//v/+AP4A/gD+AP4B/gH+Af8B/wH+Af4A/gD+AP4A/gD+//7//v/+//4A/gD+//7+/v7+//7//v/+//4A/gD+AP4A/gD+AP8A/wD/AP8A/v/+AP4A/wD/AP///v/+AP4A/gH/Af8B/wD/AP7//v/+//4A/gD+AP4A/gD+AP8A/wD///////////8A/wD/AP8A/wD/AP8A/wD/Af8C/wL/Af8A/wD+AP4A/gD+AP4A/gD/AP8A/wD/AP///////////wD/AP8A/wD/AP8A/wD/AP8AAAEAAQAA/wD/AP8A/wD/AP4A/wD/AP8A/wD/AP8A/wD//wD/AAD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AAAAAAAAAAAAAAAAAAAAAAL/AgACAAIAAgACAAEAAQABAQEBAQEBAgAD/wP/A/4D/gL+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8CAAIAAgACAAIAAQABAAEBAQEBAQECAAMABP8E/gP+A/4C/gH+Af4B/gH+AP4A/gD+AP4A/gAC/wL/AgACAAIAAgACAAEAAQEBAQEBAQIBAwAF/gX+BP4D/gL+Af4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wIAAgACAAIAAQABAQEBAQEBAgIDAAH/AP0C/QP+Av4B/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8CAAIAAgACAAEBAQEBAQECAQAA/AD9/v/+Av4C/gL+Af4B/gH+AP4A/gD+AP4A/gAC/wL/Av8C/wL/AgACAAIAAgABAQECAQIA/wD6//n//P8C/wL+Av4B/gH+Af4A/gD+AP4A/gD+AAL/Av8C/wL/Av8C/wIAAgACAAEBAQIBAgAAAPkA+P/8/wL/Av8C/gH+Af4B/gD+AP4A/gD+AP4AAv8C/wL/Av8C/wL/AgACAAIAAgEBAgADAAIA/AD4////A/8D/wL/Av8B/gH+AP4A/wD/AP8A/wAC/gL+Av8C/wL/Av8C/wIAAgACAQEDAAYABAD9APsA//8F/wX/A/8C/wH/Af8A/wD/AP///////wL+Av4C/gL+Av8C/wL/AgADAAIBAQMABQD/APkB9wH5AQIBBwAG/wT/Av8B/wD/AP//////////Av4C/gL+Av4C/gL+A/8D/wMAAwECAAD7AfQB8QHwAfID+QMCAAb/Bv8D/wH/AP////////////8C/QL9Av0C/gP+A/4D/gT+BP4D/AH3//UA8gDvAO4A8QL3BPwCAP8E/gP/Af8A//////////7//gL9Av0C/QL9A/0D/QP9BPwE+gH1//L+9fz6/Pf89P31AvYE9wP7AAH/Av8A///////+//7//v/+Av0C/QL9A/0D/QP8A/wE+wP3AfL/8P31/QD+9v/tAvEF9AX0BPcB/gAAAAAA/wD+AP4A/gD+AP4C/AL8AvwD/AP8A/wE+wT7AvUB8QDs/+v/8gHoAuQF6AfuBe8D9QH7AP///wD+AP0A/QD9AP0A/QL8AvwC/AL8A/sD+wP7A/gC8gHuAOX/3ADbANsB3QXcB94E5QLxAvYB+wD9AP0A/QD9AP0A/QD9AvwC/AL8AvsC+wL7A/oC9gHwAuwA4v7X/tX/1QHWBNYG2QTiAu4D8wL4AfsB/AH8AfwB/AH8AfwC/AL8AvsC+wL7AvoC+QL2AfAB7P/k/df+1P/SAdIE1QXaBOYD7wLzAvgC+gL7AfsB/AH8AfwB/AL8AvwC+wL7AvsC+gL5AvcB8QDsAOb/2//VANIB0gPWBN0D5wPvA/QC+AL6AvsC+wL8AvwC/AL8AvwC/AL7AvsC+wL6AvkC+AHzAOwA5QDeANcB0gLSA9cE3gTmBO4D9QP4A/oC+wL7AvsC/AL8AvwC/AL8AvwC+wL7AvsC+gH5AfYA7gDkAN0B1wLTAtME1wXcBeQE7gP3A/kD+gP7A/sC+wL8AvwC/AL8AvwC/AL8AvsC+wL6AfoB+ADzAOcA3gHXAtMC0wTVBNsE5QTyBPkE+gP7A/sD+wP8A/wD/AP8AvwC/AL8AvwC/AL7AfsB+gD6APj/8f7o/94A2AHYA9wF5AXwBPgE+gT7BPsD+wP8A/wD/AP8A/wC/QL9Av0C/AL8AvwB+wH7APv/+//5/fL86v7kAeQF6gbyBvsG/gb8BfwE/AT8BPwD/AP8A/wD/AP9Av0C/QL9Av0C/AL8AfwA/AD8AP4A/P31/vAB7gT0BvwHAQgACf4G/QX9BP0E/QT9A/0D/QP9A/4D/gP+A/0C/QL9Av0C/AH8AP0B/gH+AfsB9wL1BPkF/gYBCQEK/wj/Bv4F/QT9BP0D/QP9A/0D/gP+A/4D/gP+Av4C/gL9Av0E/wX/Bv0F/AT5A/gE+QT8AwEIAgsBCQEG/wX+BP4E/gT+A/4D/gP/A/8D/wP/A/8D/wIAAAMCBgUNCAoIBAcABv4E/QX+BQEEBwgKDQgMBggBBf8E/gT+A/4D/gP+BP8E/wT/BP8EAAMAAQP+DP8TABUCEQMFBv8H/wT+Bf4JAQkMDBEPEQ4MCQMF/wT/BP8D/gP+A/4E/wT/BAAEAAQABAEDBAELARIBFAIOBAII/Qf9Bf0F/An+CwkMDg0OCwcHAgUABP8D/wP/A/8D/wUABQAFAAUABQAFAQUEBQcGCQYIBgIH+wf7BvwG/AX6B/gI/Aj/BwEHAgYBBAAD/wP/A/8C/wL/BQAFAAUABgAGAAcBCQMKBAkDCQEI/gf9B/0G/Qb8BvwH+Qf5BvsE/QP/BAAD/wL/Av8C/wL/Av8GAAYABgAGAAcACAELAgwDDAILAgkAB/4G/gb+Bf0F/QX9BvwE/QL+Af4B/gH/Af8B/wH/Af8B/wYABgAGAAcACAAKAAwBDQMMBAsECQEHAAb/Bf8F/gT+BP4E/wMAAQAA///9AP4A/wD/AP8A/wD/BgAGAAYABwAIAAv/DAANAwwFCgQIAgYABgAF/wT/BP8DAAMAAgEAAf4A/f39/P/+//////8A/wAGAAYABwAHAAkACwEMAgwFDAYJBAcCBgEFAAQABAADAAMAAgEBAf8C/QH7/Pv7/f3+/////wD/AAYABgAGAAcACQEMAwwEDAUMBgkEBgIFAQQBBAADAAMBAgEBAQAC/gP8Avr9+vr7/P7//v/+AP4ABgAGAAYABwAKAAwBDQMMBAwFCAMGAgUBBAEDAQMBAgECAQEBAAL9A/oD+P/4+/n8/f/+//4A/gAFAAUABgAHAAr/DQANAwwECgMGAgUBBAEDAQMBAgECAQEBAQEAAv0C9wP1AfX9+P39//4A/gD+AAQABAAFAAYACf8MAA0DCwMHAgUCBAEDAQMBAgECAQEBAQEAAQAB/gL3AvMC9P/4/v3//gD+AP4AAwADAAMABAAGAAgACQIHAgQBAwEDAQMBAgECAQIBAQEBAQABAAH/AfsC9wL3AfoA/QD+AP4A/gACAAIAAgABAAEAAQACAQIBAgECAQIBAgECAQIBAQEBAQEBAAEAAQAB/wH+Af4A/gD/AP8A/wD/AAEAAQABAAAAAAAAAAAAAQECAQIBAgECAQIBAQEBAQEBAQEAAQABAAEAAQAAAAAAAAAA/wD/AP8AAQAAAAAAAAAAAAAAAAAAAAEBAQEBAQIBAQEBAQEBAQEBAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEAAQABAAEAAAAAAAAAAAAAAAAAAAAA"}};var Vi=(i,e,t)=>i+(e-i)*t,Yu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},om=-200,lm=[-106,367],Wc=[-5,30.8],Xu=[-6.2,-91.3],Qu=[-7.5,133.2],wa=Math.hypot(...Xu),w_=Math.hypot(...Qu),Hi=132,Lo=342;function Zu(i,e=0){let t=[lm[0],lm[1]+e],n=0,s=0,r,a,o,l=1-.24*Math.sin(Math.PI*Math.min(1,Math.max(0,(i-Hi)/(Lo-Hi)))),c=w_*l;for(let h=0;h<24;h++){n=s/2;let d=Math.cos(n),u=Math.sin(n);r=[om+d*Wc[0]-u*Wc[1],i+u*Wc[0]+d*Wc[1]];let f=t[0]-r[0],g=t[1]-r[1],A=Math.min(Math.hypot(f,g),wa+c-.01),p=Math.atan2(g,f)+Math.acos((wa*wa+A*A-c*c)/(2*wa*A));a=[r[0]+wa*Math.cos(p),r[1]+wa*Math.sin(p)],s+=.6*(p-Math.atan2(-Xu[1],-Xu[0])-s)}return o=Math.atan2(a[1]-t[1],a[0]-t[0])-Math.atan2(Qu[1],Qu[0]),{"bench-fist":[om,i,n],"bench-fore":[...a,s],"bench-upper":[...t,o,l]}}var Fo=(...i)=>e=>{let t=0;for(;t<i.length-1&&e>=i[t+1][0];)t++;return e<=i[0][0]||t===i.length-1?i[t][1]:Vi(i[t][1],i[t+1][1],Yu(i[t][0],i[t+1][0],e))},Zs=240,qu=i=>e=>{let t=Math.min(i.length-1.001,Math.max(0,e*Zs)),n=t|0;return Vi(i[n],i[n+1],t-n)};function Cr(...i){let e=Fo(...i),t=Math.ceil(i.at(-1)[0]*Zs)+1,n=new Float32Array(t);for(let s=1;s<t;s++)n[s]=n[s-1]+e((s-.5)/Zs);return qu(n.map(s=>s/n[t-1]))}function Ju(i,e,{g:t,hz:n,damp:s,floor:r=1e9,back:a=0}){let o=Math.ceil(e*Zs)+2,l=2*Math.PI*n,c=new Float32Array(o),h=new Float32Array(o),d=[],u=1/Zs/4,f=Math.min(r,i(0)+t/l/l),g=0,A=i(0);for(let p=0;p<o;p++){c[p]=f-i(p/Zs),h[p]=r-f;for(let m=1;m<=4;m++){let w=i(p/Zs+m*u),E=(w-A)/u;A=w,g+=(t-l*l*(f-w)-2*s*l*(g-E))*u,f+=g*u,f>r&&(f=r,g>45?(d.push([p/Zs,g]),g*=-a):g=0)}}return{drop:qu(c),lift:qu(h),hits:d}}var cm=(i,e)=>[[452,i],[1051,i],[516,i],[955,i],...e,[598,764],[869,764],[575,812],[888,812]],$u=i=>18*(1-Yu(.3,1,(734.8-i)/208.4)),S_=i=>{let e=(734.8-i)/208.4,t=i-254+$u(i),n=585-72*e-52*e*e;return cm(i,[[633,i-40],[833,i-40],[641,i-144],[829.5,i-144],[665.5,t],[807,t],[738,t-40-37*e],[687.5,n],[778,n],[607+33*e*e,625-11*e*e],[861-38*e*e,625-11*e*e]])},Tr=(i,...e)=>[i,cm(i,[[e[0],i-40],[e[1],i-40],...e.slice(2)])],Sa={sumo:{keys:[Tr(734.8,652,806,[653,578],[810,593],[667,490],[798,490],[732,447],[683,588],[774,589],[609,627],[856,626]),Tr(693.2,652,806,[654,548],[811,550],[667,454],[800,454],[737,415],[689,551],[779,552],[607,625],[862,628]),Tr(650.4,632,836,[640,507],[829,507],[665,413],[808,413],[737,359],[685,541],[786,542],[597,627],[870,624]),Tr(610,633,833,[641,469],[829,468],[666,367],[807,367],[737,306],[687,524],[782,525],[600,632],[863,634]),Tr(565.2,634,832,[641,421],[830,421],[664,317],[808,317],[737,251],[686,483],[785,484],[618,610],[849,611]),Tr(549.2,635,832,[642,409],[829,408],[665,298],[809,299],[737,229],[685,476],[785,477],[624,609],[845,609]),Tr(526.4,636,832,[643,384],[828,385],[665,271],[808,271],[737,192],[685,461],[784,462],[636,610],[829,611])],path:S_,fade:[.25,.75],end:[.4,.8],flow:am.sumo,feet:764,shapes:[[8,8,46,8,50],[9,9,46,8,50],[10,10,52,8],[8,9,24,5],[8,11,20,3],[9,12,20,3],[11,12,30,4],[11,13,28,5],[12,14,28,5],[13,15,24,6],[14,16,24,6],[15,17,32,30],[16,18,32,30]]}};function b_({keys:i,path:e,shapes:t},n,s){let r=e(n),a=i[s][1],o=i[s+1][1],l=t.map(([c,h,d,u,f])=>{let g=r[c],A=f?g:r[h],p=v=>[r[v],a[v],o[v]],[m,w,E]=p(c),[_,b,S]=p(f?c:h);return[g[0],g[1],A[0]-g[0],A[1]-g[1],d,u,f||0,w[0]-m[0],w[1]-m[1],b[0]-_[0],b[1]-_[1],E[0]-m[0],E[1]-m[1],S[0]-_[0],S[1]-_[1]]});return(c,h)=>{let d=0,u=0,f=0,g=0,A=0;for(let p of l){let m=c-p[0],w=h-p[1],E=0,_;if(p[6]){let S=Math.hypot(m/p[4],w/p[6]);_=S<=1?0:(S-1)*Math.min(p[4],p[6])}else{let S=p[2]*p[2]+p[3]*p[3];E=S?Math.min(1,Math.max(0,(m*p[2]+w*p[3])/S)):0,_=Math.max(0,Math.hypot(m-E*p[2],w-E*p[3])-p[4])}let b=p[5]/(_*_+40);d+=b,u+=b*Vi(p[7],p[9],E),f+=b*Vi(p[8],p[10],E),g+=b*Vi(p[11],p[13],E),A+=b*Vi(p[12],p[14],E)}return[u/d,f/d,g/d,A/d]}}function E_({box:[i,e],step:t,w:n,h:s,data:r}){let a=atob(r),o=Int8Array.from(a,l=>l.charCodeAt(0));return(l,c,h,d)=>{let u=Math.min(n-1.001,Math.max(0,(c-i)/t)),f=Math.min(s-1.001,Math.max(0,(h-e)/t)),g=u|0,A=f|0,p=u-g,m=f-A,w=2*(l*n*s+A*n+g),E=2*n;for(let _ of[0,1])d[_]=Vi(Vi(o[w+_],o[w+_+2],p),Vi(o[w+E+_],o[w+E+_+2],p),m)/4;return d}}function hm(i,e,t,n,s,r,a=52,o=44){let{keys:l,flow:c,feet:h,order:d=2.1,fade:u=[.3,.7],end:f}=i,g=Math.min(...t.map(T=>T[0]))-16,A=Math.min(...t.map(T=>T[1]))-16,p=Math.max(...t.map(T=>T[2]))+24,m=Math.max(...t.map(T=>T[3]))+6,w=new Kt(1,1,a,o),E=w.attributes.position,_=E.count,b=new Float32Array(_),S=new Float32Array(_),v=new Float32Array(_*2),y=new Float32Array(_*2);for(let T=0;T<_;T++)b[T]=Vi(g,p,E.getX(T)+.5),S[T]=Vi(A,m,.5-E.getY(T)),E.setXYZ(T,...n(b[T],S[T]),0);w.setAttribute("ua",new rn(v,2)).setAttribute("ub",new rn(y,2));let N=new Tt({transparent:!0,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},m:{value:0},...r.uniforms},vertexShader:"attribute vec2 ua,ub;varying vec2 p,q,w;void main(){p=ua;q=ub;w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(r.glsl+"varying vec2 p,q,w;uniform sampler2D a,b;uniform float m;vec4 s(sampler2D t,vec2 u){ vec4 c=texture2D(t,u); c.a*=step(0.,min(min(u.x,u.y),min(1.-u.x,1.-u.y))); return vec4(c.rgb*c.a,c.a); } void main(){ vec4 c=mix(s(a,p),s(b,q),m); if(c.a<.01)discard; vec2 e=2./vec2(textureSize(a,0)); vec4 n=mix(s(a,p+e)+s(a,p-e)+s(a,p+vec2(e.x,-e.y))+s(a,p-vec2(e.x,-e.y)),s(b,q+e)+s(b,q-e)+s(b,q+vec2(e.x,-e.y))+s(b,q-vec2(e.x,-e.y)),m); gl_FragColor=vec4(alive(c.rgb/c.a,n.rgb/max(.01,n.a),w),c.a); }")}),D=new Ot(w,N);D.frustumCulled=!1,D.renderOrder=d;let I=null;D.other={};let V=c?.data&&E_(c),R=[0,0];return D.pose=(T,W)=>{let $=T+(W?1e4:0),q=J=>W&&D.other[J]||e[J];if($===I)return;I=$;let le=0;for(;le<l.length-2&&(T-l[le+1][0])*(l[1][0]-l[0][0])>0;)le++;let te=t[le],ae=t[le+1],ge=b_(i,T,le),Te=(T-l[le][0])/(l[le+1][0]-l[le][0]),Fe=T-(l[le][0]+l[le+1][0])/2;N.uniforms.a.value=q(le),N.uniforms.b.value=q(le+1),N.uniforms.m.value=Yu(...le===l.length-2&&f||u,Te);for(let J=0;J<_;J++){let He=b[J],Ne=S[J],[et,Be,$e,Re]=ge(He,Ne);V&&V(le,He,Ne-Fe*(h?Math.min(1,Math.max(0,(h-Ne)/214)):1),R);let vt=Te*R[0],wt=Te*R[1],ce=(1-Te)*R[0],Y=(1-Te)*R[1];v[J*2]=(He+et-vt-te[0])/(te[2]-te[0]),v[J*2+1]=1-(Ne+Be-wt-te[1])/(te[3]-te[1]),y[J*2]=(He+$e+ce-ae[0])/(ae[2]-ae[0]),y[J*2+1]=1-(Ne+Re+Y-ae[1])/(ae[3]-ae[1])}w.attributes.ua.needsUpdate=w.attributes.ub.needsUpdate=!0},D}var Js={"bench-body":[275,70,876,837],"bench-legs":[332,449,819,641],"bench-chest":[465,304,687,437],"bench-bar":[21,705,1130,957],"bench-fist":[543.7,809.4,614.9,874.1],"bench-fore":[540.1,737.6,604.1,859.2],"bench-upper":[530.3,811.2,623.1,990.4],sumo0:[543.2,369.6,928.8,831.2],sumo1:[543.2,332,928.8,831.2],sumo2:[543.2,288,928.8,831.2],sumo3:[543.2,227.2,928.8,831.2],sumo4:[543.2,178.4,928.8,831.2],sumo5:[543.2,158.4,928.8,831.2],sumo6:[543.2,124,928.8,831.2],sarm:[618.4,333.6,860.8,518.4],sbar:[420,652.8,1052,816.8],sl:[640,693.6,691.2,756],sr:[780.8,693.6,835.2,756],coach0:[176,64,452.8,838.4],coach1:[176.8,64,460,838.4],coach2:[176,64,452.8,838.4],desk:[178,88,975,836],...Object.fromEntries([0,1,2,3,4].map(i=>["turn"+i,[612,92,944,432]]))},T_=[[276,102],[587,122],[599,329],[290,366]],sf=["bench-body","bench-upper","bench-chest","bench-fore","bench-legs","bench-bar","bench-fist"],pm=["gym",...sf.map(i=>"gym-"+i)],C_=[...Object.keys(Js).filter(i=>!sf.includes(i)).map(i=>"gym-"+i),...[1,2,3,4].map(i=>"gym-down"+i),"gym-icon","gym-app"],$s=9.3,ba=10.35,mm=10.4,P_=$s+ba+mm,R_=1.1,Ku=.3,Pi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Mt=(i,e,t)=>{let n=Pi((t-i)/(e-i));return n*n*(3-2*n)},an=(i,e,t)=>i+(e-i)*t,Ci=(i,e,t)=>i>0?Math.exp(-i/t)*Math.sin(2*Math.PI*i/e):0,Pr=1,Zc=2.8,Kn=3.6,vn=6.85,D_=Cr([0,0],[.45,.8],[1.1,1],[1.55,.45],[Zc-Pr,0]),I_=Cr([0,0],[.24,.8],[.62,.36],[.95,.09],[1.32,.045],[1.42,0],[1.64,0],[1.86,.3],[2.2,.5],[2.6,.72],[2.95,.34],[vn-Kn,0]),No=Kn+1.4,Ks=Kn+1.64,gm=i=>Mt(No-.05,No,i)*(1-Mt(Ks,Ks+.05,i)),Qc=i=>(1-gm(i))*Mt(4.3,4.7,i)*(1-Mt(5.5,6.1,i))*(.8*Math.sin(i*57)+.5*Math.sin(i*83+1)),tf=i=>i<Pr?Hi:i<Kn?an(Hi,Lo,D_(i-Pr)):an(Lo,Hi,I_(i-Kn))+Qc(i),B_=Ju(tf,$s,{g:5160,hz:4.1,damp:.07}),L_=Fo([0,.12],[Pr,.25],[Zc,.55],[Kn,.62],[4.4,1],[5.6,1],[vn,.72],[vn+1.9,.28]),F_=Fo([Pr,0],[Zc,.22],[Kn,.22],[Kn+.3,.5],[4.6,.62],[5.7,.45],[vn,.08],[vn+1.2,0]),Ea=.65,js=3,Uo=3.92,Ri=5.1,$n=7.95,rs=8.1,Xc=8.42,as=9.02,rf=as+Uo-js,N_=Cr([0,0],[.28,.11],[.5,.13],[.9,.62],[1.25,.72],[1.6,.36],[1.8,0]),U_=Cr([0,0],[.35,.09],[.8,.09],[1.25,.3],[1.75,.6],[2.1,.4],[2.4,.26],[2.65,.24],[$n-Ri,0]),um=Cr([0,0],[.35,.62],[.66,1],[Uo-js,.92]),vm=i=>i<Ea?0:i<js?N_(i-Ea):i<Ri?1-um(i-js):i<as?U_(i-Ri):1-um(i-as),qc=Sa.sumo.keys[0][0],O_=Sa.sumo.keys.at(-1)[0],Am=i=>an(qc,O_,vm(i))+7*Ci(i-(i<Ri?Uo:rf),.3,.12),nf=Ju(Am,ba,{g:4360,hz:2.9,damp:.08,floor:qc,back:.3}),ju=nf.hits.filter(i=>i[0]>js),z_=Fo([0,.1],[Ea,.35],[1.4,.75],[2.4,.35],[js,.25],[Uo,.5],[4.5,.2],[Ri,.4],[6.2,1],[7.4,1],[$n,.75],[as,.5],[rf,.55]),Wi=5.32,Ti=5.78,k_=6.3,fm=24,Yc=Cr(...[0,.95,1.9,2.75,3.55].flatMap((i,e)=>[[i+.12,0],[i+.2,1],[i+[.62,.72,.55,.55,.42][e],1],[i+[.7,.8,.63,.63,.5][e],0]])),dm=i=>Pi((Yc(i+.05)-Yc(i-.05))*28),ef=`uniform vec4 heat,lamp;uniform vec3 amb,lampc;float rnd2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
vec3 alive(vec3 c,vec3 near,vec2 w){ float l=dot(c,vec3(.3,.6,.1)), s=smoothstep(.08,.24,c.r-c.b)*smoothstep(.08,.20,c.b/max(c.r,.01))*smoothstep(.12,.32,c.r), b=exp(-pow((w.x*.5+w.y-heat.y)/.15,2.));
  c=max(vec3(0.),c+(c-near)*s*(heat.x*1.9-.5)); c.gb*=1.-heat.z*vec2(.15,.18)*s; c+=${Hc}*(s*smoothstep(.30,.62,l)*heat.x*(.06+.50*b)+(1.-s)*l*b*.35);
  float f=lamp.z/(1.+pow(distance(w,lamp.xy)/.55,2.)); return c*amb+(c*1.7+.012)*lampc*f; }`,G_="uniform vec4 abc;uniform float drop;vec2 bow(vec2 p){ float x=abs(p.x), a=abc.x, L=abc.z-a, k=drop/(a*L+L*L/3.); if(x<a) return vec2(p.x,p.y+k*(a*a-x*x)*.5); float t=min(x,abc.y)-a, w=-k*(a*t+t*t*.5-t*t*t/(6.*L)); if(x<abc.y) return vec2(p.x,p.y+w); float e=atan(k*(a+t-t*t/(2.*L))), d=x-abc.y; return vec2(sign(p.x)*(abc.y+d*cos(e)-p.y*sin(e)),w+p.y*cos(e)-d*sin(e)); }",V_={"bench-bar":{n:3,arc:[135,108.6,82],rx:33,cy:126,ry:123,hub:[190,221,103,154],abc:[200,350,384],R:121},sbar:{n:2,arc:[101,78.6,0],rx:27,cy:103,ry:99,hub:[138,159,83,122],abc:[71,190,232],R:78}};function xm(i,{projector:e,shadow:t,quad:n,frag:s,rnd:r,LIVE:a,breath:o}){let l=[{fit:1.08,y:[1.04,.82],x:[0,0],z:4.75,pz:5.6,flip:1,off:0},{fit:1.06,y:[1.06,.9],x:[-.22,.02],z:4.75,pz:5.5,flip:-1,off:-.28},{fit:.78,y:[1.14,.86],x:[.3,.04],z:4.7,pz:4.25,flip:1,off:1.35}],c=new Tn,h=e(i.gym,{src:[0,.9,4],f:1.0164,hy:.4814,far:16228990,back:-3.4,rim:1}),d=14,u=-3.4,f=h.uniforms;Object.assign(f,{blur:{value:0},dim:{value:new F(1,1,1)},pool:{value:new Rt(0,1.2,1.5,0)},gloss:{value:new Oe(0,0)},lite:{value:0}}),h.fragmentShader=`uniform float blur,lite;uniform vec3 dim;uniform vec4 pool;uniform vec2 gloss;
`+h.fragmentShader.replace("vec3 c=texture2D(map,uv).rgb;",`vec3 c=texture2D(map,uv).rgb; float soft=blur*(al>.5?smoothstep(.2,3.,-w.z)+.4*smoothstep(1.6,3.4,w.z):1.); vec2 ux=dFdx(uv)*2048., uy=dFdy(uv)*2048.;
      if(soft>.02){ float lod=max(0.,.5*log2(max(dot(ux,ux),dot(uy,uy)))); vec3 wide=vec3(0.); if(lite>.5) wide=textureLod(map,uv,lod+soft*2.8).rgb; else for(int i=0;i<8;i++){ float n=float(i), q=sqrt((n+.5)*.125); wide+=textureLod(map,uv+vec2(cos(n*2.4),sin(n*2.4))*q*soft*.0062,lod+soft*1.8).rgb*.125; } c=mix(c,wide,min(1.,soft*5.)); } if(dim.g<.985&&lite<.5){ float l0=max(0.,.5*log2(max(dot(ux,ux),dot(uy,uy)))); c=max(c*.25,c+(c-textureLod(map,uv,l0+3.2).rgb)*(1.-dim.g)*1.1); } float wood=al>.5?smoothstep(.16,.34,c.r-c.b):0.;`).replace("gl_FragColor=vec4(c*gain,1.);","c+=wood*gloss.y*exp(-pow((w.x-gloss.x-w.z*.16)/.26,2.))*smoothstep(.02,.34,c.g)*vec3(1.,.84,.58); vec2 o2=vec2(w.x-pool.x,al>.5?(w.z<0.?w.z*pool.y/-3.4:w.z*.6):w.y-pool.y)*.8; float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.+(1.-dim.g)*(.9-wood)); c*=mix(dim,vec3(1.10,1.02,.90),pool.w*exp(-dot(o2,o2)/(pool.z*pool.z))); gl_FragColor=vec4(c*gain,1.);");let g=[n([-d,0,u],[d,0,u],[d,0,6],[-d,0,6],h,48),n([-d,0,u],[d,0,u],[d,8,u],[-d,8,u],h,48)];c.add(...g);let A=[0,1,2].map(P=>{let ue=new Tn;return ue.visible=!P,c.add(ue),ue}),p={},m=[[.0019,576],[.00225,655],[.00206,560]],w=834,E={b:0,c:1,s:1,d:2,t:2},_=45,b={value:1},S=[0,1,2].map(()=>({heat:{value:new Rt(0,-9,0,0)},lamp:{value:new Rt(-.25,1.24,0,0)},amb:{value:new F(1,1,1)},lampc:{value:new Et(1,1,1)}})),v={value:new Oe},y={value:[0,1,2].map(()=>new Rt)},N={value:[0,1,2].map(()=>new Rt)},D={value:new Et(1,1,1)},I={value:new Rt},V=P=>(ue,K)=>[(ue-m[P][1])*m[P][0],(w-K)*m[P][0]];function R(P,ue){let K=E[P[0]],[Ue,qe,be,Ft]=Js[P],[pt,mt]=V(K)(Ue,qe),[G,me]=V(K)(be,Ft),Se=new Kt(G-pt,mt-me,.../[ctd]/.test(P[0])?[48,80]:/body|legs/.test(P)?[30,40]:[1,1]);Se.translate((pt+G)/2,(mt+me)/2,0);let ee=new Ot(Se,new Tt({transparent:!0,depthWrite:!1,side:ln,uniforms:{map:{value:ue},glow:b,cut:{value:0},pen:{value:P[0]==="d"?new Rt(.035,.835,0,0):new Rt(-.69,1.13,0,0)},from:{value:P[0]==="t"?.33:-9},body:{value:P[0]==="t"?new Rt(.9,1.16,1.19,1.27):new Rt(.95,1.34,1.4,1.47)},grip:{value:P[0]==="c"&&P!=="coach2"?.17:.085},seec:D,pose:{value:new Rt(0,0,P[0]==="t"?.55:-.79,0)},give:/body|legs/.test(P)?v:{value:new Oe},...S[K],...P[0]==="c"?{heat:I}:{},see:P[0]==="t"?y:N},vertexShader:a+"varying vec2 u,w;uniform vec4 pen;uniform float grip;uniform vec2 give;uniform float from;void main(){u=uv;vec3 p=mix(position,live(position),smoothstep(from-.04,from+.04,position.x));vec2 h=(position.xy-pen.xy)/grip;p.xy+=pen.zw*exp(-dot(h,h)); float x=abs(position.x),y=position.y; p.y-=give.x*smoothstep(.37,.54,y)*(1.-smoothstep(mix(.19,.33,smoothstep(.55,.62,y)),mix(.25,.42,smoothstep(.55,.62,y)),x)); p.y-=give.y*smoothstep(.06,.13,y)*(1.-smoothstep(.13,.5,y))*step(.25,x); w=p.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:s(ef+"varying vec2 u,w;uniform sampler2D map;uniform float glow,cut;uniform vec4 see[3];uniform vec3 seec;void main(){vec4 c=texture2D(map,u);float q=texture2D(map,u+vec2(0.,cut)).a*step(u.y+cut,1.);c.a=min(c.a,mix(c.a,q,step(.0001,cut)*smoothstep(.62,.74,u.y)));if(c.a<.01)discard;vec2 e=2./vec2(textureSize(map,0));vec3 near=(texture2D(map,u+e).rgb+texture2D(map,u-e).rgb+texture2D(map,u+vec2(e.x,-e.y)).rgb+texture2D(map,u-vec2(e.x,-e.y)).rgb)*.25; float rim=0.; if(lamp.w>0.){ float a=texture2D(map,u-vec2(e.x*2.2,e.y*1.5)).a+texture2D(map,u-vec2(e.x*2.2,-e.y*1.5)).a; rim=max(0.,c.a-a)*lamp.w/(.4+pow(distance(w,lamp.xy)/.5,2.))*smoothstep(.31,.42,w.x)*step(w.x,.76); } c.rgb*=mix(1.,glow,smoothstep(.60,.80,c.r-c.b)); float dark=1.-smoothstep(.02,.09,c.g); c.rgb=alive(c.rgb,near,w)+lampc*rim; if(see[0].z>0.){ vec2 q=vec2(u.x,1.-u.y)*vec2(textureSize(map,0)); for(int i=0;i<2;i++){ vec4 z=see[i]; vec2 d=q-z.xy; d.y+=d.x*.14; float row=floor((q.y+see[2].x)/2.6), on=mix(step(.4,fract((q.y+see[2].x)/2.6))*step(d.x,z.z*(rnd2(vec2(row,3.))*1.5-.4)),.5*smoothstep(1.6,-.9,d.y/z.w+d.x/z.z),see[2].y); c.rgb+=seec*dark*on*see[2].z*(1.-smoothstep(z.z-.6,z.z+.4,abs(d.x)))*(1.-smoothstep(z.w-.6,z.w+.4,abs(d.y))); } } gl_FragColor=c;}")}));return ee.renderOrder=2,ee.frustumCulled=!1,ee.visible=!1,A[K].add(ee),p[P]=ee}function T(P,ue){let K=E[P[0]],Ue=V_[P],[qe,be,Ft,pt]=Js[P],mt=m[K][0],G=K?_:0,[me,Se]=V(K)(qe+G,be),[ee,xe]=V(K)(Ft+G,pt),Ge=K?[(qe+Ft)/2+G-m[1][1],w-qc]:[0,0],Ie=new Kt(ee-me,Se-xe,96,2);Ie.translate((me+ee)/2-Ge[0]*mt,(Se+xe)/2-Ge[1]*mt,0);let tt=new Ot(Ie,new Tt({transparent:!0,depthWrite:!1,uniforms:{map:{value:ue},abc:{value:new Rt(...Ue.abc,mt)},drop:{value:0},left:{value:new F},right:{value:new F},arc:{value:new F(...Ue.arc)},disc:{value:new Rt(Ue.rx,Ue.cy,Ue.ry,Ue.hub[1]+(K?8:10))},hub:{value:new Rt(...Ue.hub)},...S[K]},vertexShader:G_+"varying vec2 u,w;void main(){u=uv;vec2 p=bow(position.xy/abc.w)*abc.w;vec4 q=modelMatrix*vec4(p,0.,1.);w=q.xy;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:s(ef+`varying vec2 u,w;uniform sampler2D map;uniform vec3 left,right,arc;uniform vec4 disc,hub;void main(){ vec2 S=vec2(textureSize(map,0)), q=vec2(u.x*S.x,(1.-u.y)*S.y); bool r=q.x>S.x*.5; float X=r?S.x-q.x:q.x, y=q.y, on=1.; vec3 o=r?right:left;
        if(X<disc.w&&!(X>hub.x&&y>hub.z&&y<hub.w)){ on=0.; for(int i=0;i<${Ue.n};i++){ float v=q.y-o[i], e=1.-pow((v-disc.y)/disc.z,2.); if(e>0.&&X>arc[i]+disc.x*(1.-sqrt(e))-3.){ y=v; on=1.; break; } } if(on<.5&&X<arc[${Ue.n-1}]+8.&&abs(y-disc.y)<48.) on=1.; }
        vec4 c=textureGrad(map,vec2(u.x,1.-y/S.y),dFdx(u),dFdy(u)); c.a*=on; if(c.a<.01)discard; gl_FragColor=vec4(alive(c.rgb,c.rgb,w),c.a); }`)}));return tt.frustumCulled=!1,tt.userData.mid=Ge,tt.position.set(Ge[0]*mt,Ge[1]*mt,0),A[K].add(tt),p[P]=tt}let W=(P,ue)=>[P.material.uniforms.left,P.material.uniforms.right].forEach((K,Ue)=>K.value.set(...[0,1,2].map(qe=>ue((2-qe)*.045+Ue*.018,qe))));sf.forEach((P,ue)=>{let K=(P==="bench-bar"?T:R)(P,i["gym-"+P]);K.visible=!0,K.renderOrder=2+ue*.01});let $=new Tn,q=(743-m[1][1]+_)*m[1][0];A[1].add($);let le={},te=new Tn;te.scale.x=-1,A[0].add(te);for(let P of["bench-upper","bench-fore","bench-fist"]){let ue=le[P]=new Ot(p[P].geometry,p[P].material);ue.renderOrder=p[P].renderOrder,ue.frustumCulled=!1,te.add(ue)}function ae(P,ue,K=600,Ue=264){let qe=document.createElement("canvas");qe.width=1152/2,qe.height=Ue/2;let be=qe.getContext("2d");be.scale(.5,.5),be.translate(0,-K);for(let[xe,Ge,Ie,tt,rt,Lt]of ue){let qt=Math.max(1,Math.round(Math.hypot(Ie-xe,tt-Ge)/(rt*.6))+1);for(let nt=0;nt<qt;nt++){let gt=qt>1?nt/(qt-1):0;be.save(),be.translate(an(xe,Ie,gt),an(Ge,tt,gt)),be.scale(1,.26);let Ct=be.createRadialGradient(0,0,0,0,0,rt);Ct.addColorStop(0,`rgba(30,14,12,${Lt})`),Ct.addColorStop(.5,`rgba(30,14,12,${Lt*.45})`),Ct.addColorStop(1,"rgba(30,14,12,0)"),be.fillStyle=Ct,be.fillRect(-rt,-rt,2*rt,2*rt),be.restore()}}let Ft=new ui(qe);Ft.colorSpace=cn;let[pt,mt]=V(P)(0,K),[G,me]=V(P)(1152,K+Ue),Se=new Kt(G-pt,mt-me);Se.translate((pt+G)/2,(mt+me)/2,-.002);let ee=new Ot(Se,new ni({map:Ft,transparent:!0,depthWrite:!1,fog:!1}));return ee.renderOrder=1,ee.frustumCulled=!1,A[P].add(ee),ee}ae(0,[[330,806,822,806,190,.07],[322,792,408,786,36,.5],[744,786,830,792,36,.5],[300,648,304,648,36,.42],[848,648,852,648,36,.42],[500,828,652,828,38,.55]]),ae(1,[[240,826,420,806,120,.12],[210,812,282,828,36,.5],[342,786,436,799,34,.46],[600,822,960,822,120,.07],[600,820,666,800,34,.48],[898,800,966,820,34,.48]]),ae(2,[[300,800,860,800,200,.07],[222,744,222,744,30,.5],[378,824,462,824,46,.5],[583,639,583,639,24,.4],[556,762,650,764,36,.5],[690,710,740,710,28,.4],[702,757,702,757,22,.45],[808,794,808,794,22,.45],[930,768,930,768,22,.45],[897,721,897,721,18,.35],[808,772,808,772,120,.22]]);let ge=ae(1,[[561,806,561,806,52,.75],[1e3,806,1e3,806,52,.75]]),Te=ae(0,[[150,818,230,818,60,.42],[922,818,1002,818,60,.42],[230,816,922,816,26,.1]]),Fe={value:new Rt},J={value:new Rt},He="uniform vec4 beam,back;float ray(vec2 p,vec4 b){ float u=clamp((b.y-p.y)/b.y,0.,1.); return exp(-1.4*pow((p.x-mix(b.x,b.z,u))/mix(.12,b.w,u),2.)); }",Ne=P=>(P.onBeforeRender=(ue,K,Ue)=>{let qe=ue.getRenderTarget();P.material.uniforms.H.value=(qe?qe.height:ue.domElement.height)*.5,P.material.uniformsNeedUpdate=!0},P.frustumCulled=!1,P),et={value:1},Be={value:0},$e=[[-1.1,1,1.2],[.55,.24,3.2]].map(([P,ue,K])=>{let Ue=new Ot(new Kt(7,3.9).translate(0,1.95,0),new Tt({transparent:!0,depthWrite:!1,uniforms:{beam:Fe,back:J,air:et,sec:Be,a:{value:ue}},vertexShader:"varying vec2 w;void main(){w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s(He+`varying vec2 w;uniform float air,sec,a;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ if(ray(w,beam)+ray(w,back)<.004)discard; vec2 q=w*vec2(1.5,.9)+vec2(sec*.05,-sec*.035); float n=ns(q+ns(q*1.7+sec*.04)*1.1)*.65+ns(q*2.9-sec*.06)*.35, f=smoothstep(0.,.5,w.y)*(1.-.45*smoothstep(1.2,3.4,w.y)), r=ray(w,beam), p=ray(w,back)*.55; float k=a*air*f*(.45+.75*n)*(r+p); if(k<.003)discard; gl_FragColor=vec4(mix(vec3(1.,.50,.60),${rm},r/(r+p+.001)),min(.42,k*.6)); }`)}));return Ue.position.z=P,Ue.renderOrder=K,Ue.frustumCulled=!1,c.add(Ue),Ue}),Re=170,vt=new tn().setAttribute("position",new It(Array.from({length:Re},()=>[r(-1.7,1.7),r(0,2.9),r(-1,1.2)]).flat(),3)).setAttribute("v",new It(Array.from({length:Re},()=>[r(.015,.06),r(0,6.3),r(.007,.019)]).flat(),3)),wt={value:new F},ce=Ne(new hi(vt,new Tt({transparent:!0,depthWrite:!1,uniforms:{beam:Fe,back:J,sec:Be,air:et,kick:wt,H:{value:1}},vertexShader:He+"attribute vec3 v;uniform float sec,H,air;uniform vec3 kick;varying float o;void main(){ vec3 p=position; p.y=mod(p.y+v.x*sec,2.9); p.x+=.05*sin(sec*.37+v.y)+.02*sin(sec*1.1+v.y*3.); vec2 d=p.xy-kick.xy; p.xy+=normalize(d+.001)*kick.z*exp(-dot(d,d)*1.2); o=(.10+.95*air*max(ray(p.xy,beam),.6*ray(p.xy,back)))*(.55+.45*sin(sec*1.7*(.5+v.x*9.)+v.y))*smoothstep(0.,.2,p.y)*(1.-smoothstep(2.5,2.9,p.y)); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.6,v.z*projectionMatrix[1][1]*H/-q.z); }",fragmentShader:s("varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.86,o*(1.-d*d));}")})));ce.renderOrder=3,c.add(ce);let Y=[0,1,2].map(()=>({value:0}));function j(P,ue,K=3,Ue=[.97,.9,.82]){let qe=(pt,mt)=>new It(ue.flatMap(mt),pt),be=new tn().setAttribute("position",qe(3,pt=>pt.slice(0,3))).setAttribute("v",qe(3,pt=>pt.slice(3,6))).setAttribute("q",qe(4,pt=>pt.slice(6,10))).setAttribute("f",qe(4,pt=>pt.slice(10,14))),Ft=Ne(new hi(be,new Tt({transparent:!0,depthWrite:!1,uniforms:{sec:Y[P],H:{value:1}},vertexShader:"attribute vec3 v;attribute vec4 q,f;uniform float sec,H;varying float o,r;void main(){ float t=sec-q.x, u=t/q.y; o=0.; gl_Position=vec4(9.); gl_PointSize=1.; if(u>0.&&u<1.){ r=position.x*91.+v.x*57.+q.x*13.; vec3 p=position+v*(1.-exp(-f.x*t))/f.x; p.y=max(.012,p.y-f.y*t-f.z*t*t); p.x+=sin(t*1.7+r)*.03*u*step(.05,q.w); vec4 e=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*e; o=f.w*smoothstep(0.,.06,u)*pow(1.-u,1.4); gl_PointSize=max(1.8,mix(q.z,q.w,1.-pow(1.-u,2.5))*projectionMatrix[1][1]*H/-e.z); } }",fragmentShader:s(`varying float o,r;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec2 p=gl_PointCoord-.5; float d=length(p)*2., a=o*smoothstep(1.,.1,d+.32*ns(p*3.2+r)-.16); if(a<.004)discard; gl_FragColor=vec4(vec3(${Ue.map(pt=>pt.toFixed(2)).join()})*(1.05-.22*d*ns(p*3.-r)),a); }`)})));Ft.renderOrder=K,A[P].add(Ft)}let ie=(P,ue)=>Array.from({length:P},(K,Ue)=>ue(Ue,r(0,2*Math.PI),r())),we=P=>(w-P)*m[0][0],Ee=Zu(tf(5.2))["bench-fore"];j(0,[...ie(70,(P,ue,K)=>[(P%2?1:-1)*(.38+.05*Math.cos(ue)),we(Hi)-.02+.03*Math.sin(ue),P%3?-.03:.05,(.1+.34*K)*Math.cos(ue),.16*Math.sin(ue)-.03,.1*K,.22+.45*K,1.6+1.9*K,.02,.14+.2*K,2.4,.06+.12*K,0,.1+.16*r()**2]),...ie(40,(P,ue,K)=>[(P%2?1:-1)*(.38+.04*Math.cos(ue)),we(Hi)-.02,P%3?-.03:.05,(.1+.3*K)*Math.cos(ue),.14*Math.sin(ue),.1*K,vn-.12+.2*K,1.3+1.4*K,.02,.12+.16*K,2.6,.07+.1*K,0,.1+.14*r()**2]),...ie(15,(P,ue,K)=>[.02*Math.cos(ue),we(292),.06,.1*Math.cos(ue),.42+.25*K,.25,vn+.42+.35*P/15,.9+.7*K,.03,.2+.14*K,2.6,-.03,0,.24]),[Ee[0]*m[0][0],we(Ee[1])-.02,.03,0,0,0,5.2,Math.sqrt(we(Ee[1])/4.9),.017,.017,1,0,4.9,1],...ie(7,(P,ue,K)=>[Ee[0]*m[0][0],.015,.03,.35*Math.cos(ue),0,.1,5.2+Math.sqrt(we(Ee[1])/4.9),.22+.1*K,.009,.007,1,-.5-.4*K,2.4,.95])]);let at=P=>V(1)(P%2?1e3:561,0)[0],[Ke]=ju[0],[_t]=ju.find(P=>P[0]>as)||[rf],Pe=P=>P<as?Ke:_t;j(1,[...ie(18,(P,ue,K)=>[V(1)(P%2?853:711,0)[0],(w-qc)*m[1][0],.05,.12*Math.cos(ue),.1*Math.sin(ue),.1*K,.12+.2*K,1.1+K,.02,.1+.08*K,3,.06+.05*K,0,.3]),...ie(60,(P,ue,K)=>[r(-.75,1.25),.012,r(-.2,.5),.1*Math.cos(ue),.35+.65*K,0,(P%2?Ke:_t)+.02*K,.55,.009,.006,.6,0,3.4,.9]),...ie(20,(P,ue,K)=>[-.42+.17*Math.cos(ue),1.76+.14*Math.sin(ue),.03,(.5+.4*K)*Math.cos(ue),(.4+.4*K)*Math.sin(ue),0,Xc,.45+.4*K,.02,.07+.05*K,5,.05,0,.6])]),j(1,[Ke,_t].flatMap(P=>ie(46,(ue,K,Ue)=>[at(ue)+.05*Math.cos(K),.03,.06*Math.sin(K),(.9+3.4*Ue)*Math.cos(K),.5+1.5*r()**2,(.2+.8*Ue)*Math.sin(K),P+.02*Ue,.36+.36*Ue,.05,.15+.22*Ue,9,-.02,0,.42])),1.7,[.93,.79,.68]),j(2,ie(46,(P,ue,K)=>[-.247+.022*Math.cos(ue),.85,.01,.02*Math.cos(ue),.16+.07*K,0,-2+P*.27,2.1+K,.02,.09+.05*K,.55,0,0,.24]));let At=(P,ue,K)=>{let Ue=document.createElement("canvas");Ue.width=P,Ue.height=ue;let qe=Ue.getContext("2d");K(qe);let be=new ui(Ue);return be.colorSpace=cn,{x:qe,tx:be}},L="#1B1712",Gt=At(256,256,P=>{P.lineJoin=P.lineCap="round",P.fillStyle="#fff",P.strokeStyle=L,P.lineWidth=11,P.beginPath(),P.ellipse(128,108,108,90,0,2.35,2.35+5.7),P.lineTo(34,238),P.closePath(),P.fill(),P.stroke()}),ht=At(256,256,P=>{P.lineJoin=P.lineCap="round";for(let[ue,K,Ue]of[["rgba(120,10,50,.28)",28,7],["#F0357F",28,0],["#FF7FB0",7,-6]])P.strokeStyle=ue,P.lineWidth=K,P.beginPath(),P.moveTo(82,110+Ue),P.lineTo(115,143+Ue),P.lineTo(176,76+Ue),P.stroke()}),[yt,De]=[Gt,ht].map(({tx:P},ue)=>{let K=new Ot(new Kt(.46,.46).translate(ue?0:.23,ue?-.036:.23,0),new ni({map:P,transparent:!0,depthWrite:!1,fog:!1}));return K.position.set(ue?.23:-.66,ue?.266:1.5,.02),K.renderOrder=4+ue*.1,K});yt.add(De),yt.visible=!1,A[1].add(yt);let Dt=720,ut=450,ft=At(Dt,ut,()=>{}),[C,M]=m[2],ne=T_.map(([P,ue])=>[(P-M)*C,(w-ue)*C]);{let P=new Kt(1,1,20,14),ue=P.attributes.position,[K,Ue,qe,be]=ne,Ft=Ue[0]-qe[0],pt=be[0]-qe[0],mt=Ue[1]-qe[1],G=be[1]-qe[1],me=K[0]-Ue[0]+qe[0]-be[0],Se=K[1]-Ue[1]+qe[1]-be[1],ee=Ft*G-pt*mt,xe=(me*G-pt*Se)/ee,Ge=(Ft*Se-me*mt)/ee;for(let tt=0;tt<ue.count;tt++){let rt=ue.getX(tt)+.5,Lt=.5-ue.getY(tt),qt=xe*rt+Ge*Lt+1;ue.setXYZ(tt,((Ue[0]-K[0]+xe*Ue[0])*rt+(be[0]-K[0]+Ge*be[0])*Lt+K[0])/qt,((Ue[1]-K[1]+xe*Ue[1])*rt+(be[1]-K[1]+Ge*be[1])*Lt+K[1])/qt,0)}let Ie=new Ot(P,new ni({map:ft.tx,fog:!1,depthWrite:!1,transparent:!0}));Ie.renderOrder=1.5,Ie.frustumCulled=!1,A[2].add(Ie)}let _e=new Ot(new Kt(3.4,2.8),new Tt({transparent:!0,depthWrite:!1,uniforms:{lampc:S[2].lampc,k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:s("varying vec2 u;uniform vec3 lampc;uniform float k;void main(){float d=length(u*vec2(1.,1.1));gl_FragColor=vec4(lampc*1.3+.05,k*pow(max(0.,1.-d),1.5));}")}));_e.position.set(-.25,1.24,-.2),_e.renderOrder=1.1,_e.frustumCulled=!1,A[2].add(_e);let pe=["#FF7A33","#F0357F","#FFC46B","#2EA6E6","#EFE3D2"],Ye=Array.from({length:40},(P,ue)=>{let K=[0,1,1,2,2,3,2,1][ue%8],Ue=1+Math.floor(r(1,4));return{ind:K,bits:Array.from({length:Ue},()=>[r(34,130),pe[Math.floor(r(0,5))]])}}),Ze=-1;function de(P){let ue=fm*Yc(P),K=P-Ti,Ue=Mt(Wi+.02,Wi+.1,P),qe=K<0?Math.floor(Ue*20)*100+Math.floor(ue*4)+(P>4.1?Math.floor((P-4.1)*30):0):K<2.9?1e3+Math.floor(K*40):9999;if(qe===Ze)return;Ze=qe;let be=ft.x;be.setTransform(1,0,0,1,0,0),be.fillStyle="#1E1821",be.fillRect(0,0,Dt,ut),be.fillStyle="#2B2230",be.fillRect(0,0,Dt,34),["#FF5F57","#FEBC2E","#28C840"].forEach((pt,mt)=>{be.fillStyle=pt,be.beginPath(),be.arc(24+mt*24,17,7,0,7),be.fill()});let Ft=Math.max(0,ue-12);for(let pt=Math.floor(Ft);pt<ue;pt++){let mt=Ye[pt%40],G=60+(pt-Ft)*31;if(G<40)continue;be.globalAlpha=1-Ue;let me=Mt(0,.16,P-4.25-(pt-Ft)*.065);be.fillStyle="#6B5C72",me<1&&be.fillRect(22,G+3,14,7),me>0&&(be.strokeStyle="#3DDC84",be.lineWidth=5,be.lineCap=be.lineJoin="round",be.beginPath(),be.moveTo(29-9*me,G+7),be.lineTo(29-2*me,G+7+7*me),be.lineTo(29+10*me,G+7-8*me),be.stroke());let Se=58+mt.ind*34,ee=(ue-pt)*mt.bits.reduce((xe,Ge)=>xe+Ge[0]+12,0);for(let[xe,Ge]of mt.bits){let Ie=Pi(ee,0,xe);if(Ie>3&&(be.fillStyle=Ge,be.beginPath(),be.roundRect(Se,G,Ie,14,7),be.fill()),Se+=xe+12,ee-=xe+12,ee<=0)break}pt+1>=ue&&K<0&&Math.floor(P*3)%2===0&&(be.fillStyle="#fff",be.fillRect(Se,G-4,4,22)),be.globalAlpha=1}if(K>.1){let pt=.65+.38*Mt(.1,.36,K)-.03*Mt(.36,.5,K),mt=Mt(1,1.45,K),G=Mt(1.25,1.95,K),me=an(320,200,mt)*pt,Se=an(Dt/2,Dt*.225,mt),ee=242;if(be.save(),be.globalAlpha=Mt(.1,.28,K),be.translate(Se,ee),be.beginPath(),be.roundRect(-me/2,-me/2,me,me,me*.22),be.shadowColor="rgba(255,122,51,.9)",be.shadowBlur=46,be.fillStyle="#000",be.fill(),be.shadowBlur=0,be.clip(),be.drawImage(i["gym-icon"].image,-me/2,-me/2,me,me),be.restore(),G>0){let xe=i["gym-app"].image,Ge=700,Ie=Ge*xe.width/xe.height,tt=Dt*.45,rt=an(ut+10,54,G);be.save(),be.beginPath(),be.roundRect(tt,rt,Ie,Ge,24),be.fillStyle="#000",be.fill(),be.lineWidth=9,be.strokeStyle="#4A4048",be.stroke(),be.clip(),be.drawImage(xe,tt,rt,Ie,Ge),be.restore()}}ft.tx.needsUpdate=!0}de(0);let oe=new Ot(new Kt(2,2),new Tt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},span:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:s(`varying vec2 u;uniform float k,span;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){ float n=floor(u.y*11.+.15*u.x), d=h(n)*.30, a=clamp((k*1.9-d)/.62,0.,1.), b=clamp((k*1.9-.98-d)/.62,0.,1.), x=u.x/span; a=mix(a,a*a*(3.-2.*a),.5); b=mix(b,b*b*(3.-2.*b),.5); if(x>a||x<b) discard; float c=mod(n*2.+floor(n/3.),6.)+.5; vec3 v=c<1.?vec3(.96,.21,.50):c<2.?vec3(1.,.48,.20):c<3.?vec3(1.,.77,.42):c<4.?vec3(.77,.16,.28):c<5.?vec3(1.,.95,.90):vec3(1.,.36,.30); gl_FragColor=vec4(pow(v,vec3(2.2)),1.); }`)}));oe.renderOrder=20,oe.frustumCulled=!1,oe.visible=!1,c.add(oe);let ze=!1,z=null,ve=-1,se={g:c,smooth:!0,arrive:1.1,pose:0,glimpse:0,fit:.96,wide:62,bg:16228990,cam:[[.3,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5],[0,.96,0],49],pre:[[.15,1.1,4],[0,1.05,0],27]},Xe=(P,ue)=>an(Sa[P].keys[0][0],Sa[P].keys.at(-1)[0],ue);function ye(P,ue=0){let K=m[0][0],Ue=Zu(P,ue);p["bench-bar"].position.y=(w-P)*K;for(let qe in Ue)for(let be of[p[qe],le[qe]])be.position.set(Ue[qe][0]*K,(w-Ue[qe][1])*K,0),be.rotation.z=-Ue[qe][2],be.scale.y=Ue[qe][3]||1}ye(Hi);function Qe(P,ue){let K=m[1][0];p.pull.pose(P,ue),p.sarm.material.uniforms.cut.value=$u(P)/(Js.sarm[3]-Js.sarm[1]);for(let[Ue,qe,be]of[["sarm",0,526.4],["sl",-19,734.8],["sr",27,734.8]])p[Ue].position.set((_+qe)*K,(be-P)*K,0);p.sbar.position.y=(w-P)*K}let xt=0;function St(P,ue,K,Ue,qe=Wu,be=.3,Ft=0){Ue*=xt;let pt=S[P];pt.heat.value.set(ue,K,ue*.9,0),I.value.set(.22,K-.5,0,0),f.dim.value.set(...qe.map(mt=>an(1,mt,Math.min(1,Ue*2))*(1-Ue))),pt.amb.value.set(...qe.map(mt=>1-Ue*be*(2-mt))),f.pool.value.w=Math.min(1,Ue*2.2),f.blur.value=Ft*xt,et.value=.3+.7*Ue}function Me(P){let ue=tf(P),K=L_(P),Ue=B_.drop(P),qe=Pi((ue-Hi)/(Lo-Hi)),be=P>Kn?Mt(Kn,Kn+.15,P)*(1-Mt(vn-.5,vn+.2,P)):0,Ft=2.2+1.6*(Ue/7.8-1)+1.8*be;ye(ue,Ft),v.value.set(Ft*m[0][0],(1.2+3.4*be)*m[0][0]);let pt=p["bench-bar"].material.uniforms;pt.drop.value=Ue,W(p["bench-bar"],Ge=>1.5*Ci(P-Kn-.1-Ge,.12,.13)+2.6*Ci(P-vn+.12-Ge,.13,.2)),Te.material.opacity=.35+.65*qe;let mt=o(P,2.3),G=Mt(.25,Pr,P)*(1-Mt(5.6,vn+.55,P)),me=p["bench-chest"],Se=1+.08*G-.035*Mt(.93,1,qe)+.022*mt*(1-G);me.scale.y=Se,me.position.y=V(0)(0,437)[1]*(1-Se)-Ft*m[0][0];for(let Ge of["bench-fore","bench-upper"])p[Ge].scale.x=le[Ge].scale.x=1+.045*K;b.value=.72+F_(P)+.03*Qc(P);let ee=Mt(vn-.1,vn+.7,P);St(0,K,P<Kn?an(-.4,2.2,Mt(Zc-.5,Kn+.2,P)):P<vn?an(.35,1.75,Mt(Kn+.6,vn-.3,P)):an(-.2,2.6,Mt(vn,vn+1.1,P)),(.14+.3*K+.07*gm(P))*(1-.38*ee),Wu,.3,.35*Mt(4.3,No,P)*(1-Mt(Ks,vn-.2,P)));let xe=P>Ks?Math.exp(-(P-Ks)/.45)*Mt(Ks,Ks+.1,P):0;return f.pool.value.set(0,1.15,1.05+.55*ee+.35*xe,f.pool.value.w*(1+.35*xe)),f.gloss.value.set(an(-1,1,Mt(.2,$s-.4,P)),.34+.55*ee),et.value+=.45*ee*(1-Mt(vn+.7,vn+2.3,P))+.5*xe,Fe.value.set(1.45,3.5,.16+.02*Math.sin(P*.7),.52+.16*ee),J.value.set(-1.5,3.3,-.72,.46),wt.value.set(0,we(ue),.05*ee+.16*xe),[.0011*Qc(P),.0016*Qc(P+.4)+.004*Ci(P-vn,.5,.35),-.01+.035*Mt(Pr,5.2,P)-.035*Mt(5.9,vn+.9,P)]}function st(P){let ue=z_(P),K=P>rs,Ue=P>4.18&&P<Ri-.1,qe=Mt(4,4.18,P)*(1-Mt(Ri-.1,Ri+.08,P)),be=P>$n,Ft=be&&P<as?P-$n:P>Ea+1.8&&P<js?P-Ea-1.8:0,pt=vm(P),mt=Ft?Mt(0,.4,Ft)*(be?1-Mt(as-.12,as,P):1):0;Qe(Am(P)+mt*((be?3:1.4)*o(Ft,1.5)+(be?.55:.2)*(.6*Math.sin(P*51)+.4*Math.sin(P*77+1))),P>=js&&P<Uo+.2||P>=as);{let nt=mt*.0065*Math.sin(Ft*4.1);$.rotation.z=nt,$.position.set(q*(1-Math.cos(nt)),-q*Math.sin(nt),0)}let G=P<rs?Mt(rs-.16,rs,P):1-Mt(rs,rs+.2,P);p.coach0.visible=!K&&!Ue,p.coach1.visible=K,p.coach2.visible=Ue;let me=Ue?.007*Math.sin(P*23)*Math.sin(P*7.3):0;p.coach2.material.uniforms.pen.value.set(-.69,1.13,me,me*.35),Ue||(p.coach0.material.uniforms.pen.value.set(-.596,1.089,.02*G,-.115*G),p.coach1.material.uniforms.pen.value.set(-.533,.74,-.02*G,.115*G));let Se=nf.lift(P);ge.material.opacity=1-.85*Mt(0,80,Se),p.sbar.material.uniforms.drop.value=nf.drop(P),W(p.sbar,(nt,gt)=>{let Ct=P-Pe(P)-nt;return(Ct>0?-6.5*Math.exp(-Ct/.17)*Math.abs(Math.sin(Math.PI*Ct/.15)):0)+1.6*Ci(P-$n+.1-nt,.13,.2)+1.2*Ci(P-Ea-.62-nt,.12,.14)});let ee=P-rs-.08,xe=P-Xc;yt.visible=ee>0,ee>0&&(yt.scale.setScalar(Math.max(.01,1.08*Mt(0,.16,ee)-.08*Mt(.16,.28,ee))+.006*Math.sin(ee*3)-.13*Ci(xe+.02,.26,.14)),De.visible=xe>-.16,De.scale.setScalar(1+2.2*Pi(-xe/.16)**1.6-.16*Ci(xe,.22,.12)),De.rotation.z=.35*Pi(-xe/.16),De.material.opacity=Mt(-.16,-.06,xe));let Ge=Mt(0,.05,P-Pe(P))*Math.exp(-Math.max(0,P-Pe(P))/.22),Ie=Ci(P-Xc,.3,.14);for(let nt of["coach0","coach1","coach2"])p[nt].material.uniforms.pose.value.set(.02*o(P,2.6)-.01*Ge-.022*G,(K?.09*G-.05*Mt(rs,rs+.2,P)+.09*Math.sin(Math.PI*Pi((P-Xc-.05)/.5))+.13*(1-pt):Ue?.06*Mt(4.18,4.4,P)*(1-Mt(Ri-.32,Ri-.1,P))-.07:.13*(1-pt)-.03+.12*qe+.12*(P<rs?G:0))-.05*Ge,-.79,.03*(o(P,5.3)-.5));let tt=Mt($n-.1,$n+.7,P);St(1,ue,P<Ri?an(-.6,2.4,Mt(1.5,3,P)):P<$n?an(.1,1.7,Mt(5.8,$n-.2,P)):an(-.4,2.6,Mt($n,$n+1.2,P)),(.14+.27*ue)*(1-.38*tt));let rt=.1*Ci(P-Pe(P),1.35,1.3);f.pool.value.set(.18+rt*.6,1.1,1.25+.4*tt,f.pool.value.w),f.gloss.value.set(an(-.5,1.5,Mt(.3,ba-.5,P))+rt,.32+.5*tt),et.value+=.45*tt*(1-Mt($n+.7,$n+2.1,P)),Fe.value.set(-1.05+rt*.2,3.5,.24+rt,.56+.14*tt),J.value.set(1.9,3.3,1.1-rt,.44);let Lt=Math.max(0,P-Pe(P));wt.value.set(.18,.05,Lt>0?.42*(1-Math.exp(-Lt*5))*Math.exp(-Lt/1.6):0);let qt=0;for(let[nt,gt]of ju)qt-=.02*(gt/330)*Ci(P-nt,.115,.13);return[.004*Ci(P-Pe(P),.09,.12),qt-.004*Ie,.045*Mt(Ri,7.2,P)-.03*Mt($n-.2,$n+.8,P)]}let Pt=P=>dm(P)*(.55*Math.max(0,Math.sin(P*37))+.45*Math.max(0,Math.sin(P*53+1)));function ke(P){let ue=P-k_,K=ue<0?0:ue<.1?1:ue<.21?2:ue<.34?3:4,Ue=ue>.9?.075*Math.sin(Math.PI*Pi((ue-.9)/.42))+.05*Math.sin(Math.PI*Pi((ue-1.34)/.42)):0,qe=o(P,3.4),be=1.5*Mt(Wi-.42,Wi-.12,P)*(1-Mt(Wi-.07,Wi,P))-.35*Math.sin(Math.PI*Pi((P-Wi)/.22));for(let rt=0;rt<5;rt++)p["turn"+rt].visible=rt===K;p.desk.visible=!0,de(P),p.desk.material.uniforms.pen.value.set(.035,.835,.004*Math.sin(P*9)*dm(P),.004-.013*Pt(P)+.016*be),p["turn"+K].material.uniforms.pose.value.set(.01*qe,K?-Ue-.02*o(ue,3.1):-.035*o(P,2.9)+.05*Mt(Wi,Wi+.12,P)-.09*Mt(Ti+.02,Ti+.3,P),.55,0);let Ft=Mt(Wi+.02,Wi+.1,P)*(1-Mt(Ti+.02,Ti+.3,P)),pt=Mt(4.2,4.6,P)*(1-Mt(5.3,5.5,P)),mt=Mt(Ti+.05,Ti+.35,P),G=Mt(Ti+.1,Ti+1.5,P),me=mt*Math.exp(-Math.max(0,P-Ti-.35)/.8),Se=an(.5+.08*Ft,.08,G),ee=S[2];St(2,0,-9,Se,sm,.62),f.pool.value.set(-.25,1.24,.35+2.4*G,G),et.value=.22+.35*G,f.gloss.value.set(-1.4,.1+.35*G),Fe.value.set(1.6,3.5,.55,.6),J.value.set(-1.7,3.3,-.9,.5),wt.value.set(-.25,1.24,.25*me),ee.lampc.value.setRGB(an(an(.62,.55,pt),1,mt),an(an(.64,.74,pt),.5,mt),an(an(1.02,.9,pt),.26,mt)),D.value.setRGB(an(an(.6,.1,pt),1,mt),an(an(.62,1.25,pt),.5,mt),an(an(1.05,.45,pt),.26,mt));let xe=(.72+.05*Pt(P))*(1-.92*Ft)*(1-.5*G)+1*me;ee.lamp.value.set(-.25,1.24,xe*.9,1.1*xe);let[Ge,Ie,tt]=y.value;return K?(Ge.set(146,100,5.5,6),Ie.set(184,97,7,5.5)):(Ge.set(146,100,3.6,8),Ie.set(-99,0,1,1)),tt.set(Math.floor(fm*Yc(P))*2.6,mt,(.9+.8*me)*(1-.45*G)*(1-Ft),0),_e.material.uniforms.k.value=Math.min(.8,.16*xe+.75*mt*xe),[0,0,.03*Mt(0,5,P)+.03*Mt(Ti,Ti+.5,P)]}return se.lite=P=>{f.lite.value=P?1:0,$e[1].visible=!P},se.tick=(P,ue,K)=>{xt=Mt(0,.7,K),ze&&(z===null||K<ve-.5)&&(z=Math.max(R_,K)),ve=K;let Ue=ze?Math.max(0,K-z)%P_:0,qe=Ue<$s?0:Ue<$s+ba?1:2,be=Ue-[0,$s,$s+ba][qe],Ft=[$s,ba,mm][qe],pt=l[qe];A.forEach((Ie,tt)=>Ie.visible=tt===qe),Y[qe].value=ze?be:-1,Be.value=P-(qe?0:Pi(be-No,0,Ks-No));let[mt,G,me]=[Me,st,ke][qe](be),Se=1-.03*be/Ft-me,ee=Math.min(be,Ft-be),xe=be<Ft/2?.5+be/Ku/2:.5-(Ft-be)/Ku/2,Ge=K-z<Ft/2;oe.visible=ze&&ee<Ku&&!Ge,oe.material.uniforms.span.value=se.span||1,oe.material.uniforms.k.value=Pi(xe),h.uniforms.flip.value=pt.flip,h.uniforms.off.value=pt.off,se.fit=pt.fit*Se;for(let[Ie,tt]of[[se.cam,pt.z],[se.phone,pt.pz]])Ie[0][0]=pt.x[0]+mt,Ie[0][1]=pt.y[0]+G,Ie[0][2]=tt*Se,Ie[1][0]=pt.x[1]+mt,Ie[1][1]=pt.y[1]+G},se.later=C_,se.arrived=P=>{Object.assign(i,P);for(let K in Js)!p[K]&&!/^sumo\d/.test(K)&&(K==="sbar"?T:R)(K,i["gym-"+K]);let ue=Object.keys(Js).filter(K=>/^sumo\d/.test(K));p.pull=hm(Sa.sumo,ue.map(K=>i["gym-"+K]),ue.map(K=>Js[K]),(K,Ue)=>V(1)(K+_,Ue),s,{glsl:ef,uniforms:S[1]});for(let K of[1,2,3,4])p.pull.other[K]=i["gym-down"+K];$.add(p.pull),["sarm","sbar","sl","sr"].forEach((K,Ue)=>{$.add(p[K]),p[K].visible=!0,p[K].renderOrder=2.11+Ue*.01}),de(0),ze=!0},se}var Rr={cyan:3057382,pink:15742335,navy:1319739,paper:16774118,card:16776440,brass:13013036,iron:1380877,ink:1775378},wm=(()=>{let i=11;return(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647))})(),En=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),Kc="uniform vec4 body;uniform vec4 pose;vec3 live(vec3 p){ float a=pose.y*smoothstep(body.z,body.w,p.y); vec2 o=vec2(pose.z,body.z), q=p.xy-o; p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); p.y+=pose.x*smoothstep(body.x,body.y,p.y); float h=clamp(p.y/body.z,0.,1.2); p.x+=pose.w*h*h; return p; }",$c=(i,e)=>.5-.5*Math.cos(2*Math.PI*i/e);function H_(i,{src:e,f:t,hy:n,far:s,back:r,rim:a=0}){return i.wrapS=i.wrapT=ar,new Tt({side:ln,uniforms:{map:{value:i},src:{value:new F(...e)},f:{value:t},hy:{value:n},asp:{value:i.image.width/i.image.height},far:{value:new Et(s)},gain:{value:1},flip:{value:1},off:{value:0},back:{value:r},rim:{value:a}},vertexShader:"attribute float along;varying vec3 w;varying float al;void main(){al=along;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:En(`varying vec3 w;varying float al;uniform sampler2D map;uniform vec3 src,far;uniform float f,hy,asp,gain,flip,off,back,rim;
    void main(){ vec3 d=w-src; d.x=(d.x+off)*flip; // the same picture, mirrored or from a step aside: another corner of the room
      float z=-d.z;
      // closer than the picture reaches: mirror in world space, so floor boards and racks run on straight
      if(al>.5){ float e=f*max(abs(d.y)/(d.y<0.?hy:1.-hy),abs(d.x)/(.5*asp)); if(z<e) z=2.*e-z; }
      z=max(.35,z); vec2 uv=vec2(.5+d.x/z*f/asp,hy+d.y/z*f); vec3 c=texture2D(map,uv).rgb;
      vec2 o=max(vec2(0.),abs(uv-.5)-.5); if(al>.5) o.x=max(0.,abs(d.x/(src.z-back)*f/asp)-.5)*(1.-smoothstep(0.,4.,w.z-back)); // the haze of the wall runs out over the floor
      c=mix(c,far,.7*smoothstep(0.,.42,max(o.x,o.y)));
      // rim: evening light floods in where the picture ends and deepens outwards, so its mirrored copies never show
      float m=al>.5?(abs(d.x)-1.1-.345*max(0.,-d.z))*.14:max(abs(uv.x-.5)-.5,(uv.y-1.)*2.); c=mix(c,mix(vec3(1.,.84,.70),vec3(.80,.43,.40),smoothstep(.05,.75,m))/gain,rim*smoothstep(-.12,.20,m)); vec2 g=floor(gl_FragCoord.xy*.75); c*=1.+(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5)-.5)*.10; gl_FragColor=vec4(c*gain,1.); }`)})}function W_(i,e,{height:t=1.85,y:n=0,turn:s=0,fade:r=0,deep:a=.16,neck:o=0}){let l=i.image.width/i.image.height,c=new Kt(t*l,t,Math.round(90*Math.max(1,l)),130);c.translate(0,t/2,0);let h=new Tt({transparent:!0,side:ln,uniforms:{map:{value:i},zm:{value:e},deep:{value:a},gain:{value:1},fade:{value:r},body:{value:new Rt(.5,.74,.815,.85).multiplyScalar(t)},pose:{value:new Rt(0,0,o,0)}},vertexShader:Kc+"varying vec2 u;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:En("varying vec2 u;uniform sampler2D map;uniform float gain,fade;void main(){vec4 c=texture2D(map,u);c.a*=fade>0.?smoothstep(.01,fade,u.y):1.;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*gain,c.a);}")}),d=new Ot(c,h);return d.position.y=n,d.rotation.y=s,d.renderOrder=2,d.frustumCulled=!1,d}var os=(i,e,t,n=0,s=0,r=.004)=>{let a=new Ot(new Kt(i,e),new Tt({transparent:!0,depthWrite:!1,uniforms:{a:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:En("varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(.005,.0035,.0023,a*pow(max(0.,1.-length(u)),1.5));}")}));return a.rotation.x=-Math.PI/2,a.position.set(n,r,s),a.renderOrder=1,a},X_=(i,e,t,n,s,r=24)=>{let a=new Kt(1,1,r,r),o=a.attributes.position,l=new F(...i),c=new F(...e),h=new F(...t),d=new F(...n),u=new F,f=new F;for(let A=0;A<o.count;A++){let p=o.getX(A)+.5,m=o.getY(A)+.5;u.lerpVectors(l,c,p),f.lerpVectors(d,h,p),u.lerp(f,m),o.setXYZ(A,u.x,u.y,u.z)}a.setAttribute("along",new It(new Float32Array(o.count).fill(Math.abs(i[2]-t[2])>.1?1:0),1));let g=new Ot(a,s);return g.frustumCulled=!1,g};function Q_(i){let{g:e,tick:t,lite:n}=tm(os),s=new Ot(new fi(16,-bs,6.2),new Tt({vertexShader:"varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:En(`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float e=w.z+.85; vec3 c=mix(vec3(.055,.018,.07),vec3(.12,.042,.095),smoothstep(-2.5,3.,w.x)); c*=1.+(h(floor(w.xz*70.))-.5)*.20+(ns(w.xz*5.)-.5)*.16;
      c+=vec3(1.,.42,.20)*(.085*exp(-max(e,0.)*2.2)+.018)*(.75+.5*ns(vec2(w.x*2.,w.z*24.))); // the low sun runs over the moulded top
      vec2 q=w.xz*70.,i=floor(q); c+=vec3(1.,.70,.42)*step(.997,h(i))*(1.-smoothstep(.1,.45,length(fract(q)-.5)))*.5*h(i+4.);
      c=mix(c,vec3(1.,.60,.28),(1.-smoothstep(.0,.035,e))*.95); c=mix(c,vec3(.95,.84,.72),(1.-smoothstep(.012,.022,abs(e-.22)))*.70);
      float d=length(w.xz-vec2(-1.12,-.10)); c*=1.-.45*(1.-smoothstep(.0,.13,d)); c=mix(c,vec3(1.,.86,.70),(1.-smoothstep(.010,.022,abs(d-.13)))*.85); if(n.y<.5) c*=.6; gl_FragColor=vec4(c,1.); }`)}));s.position.set(0,bs/2,2.25),s.renderOrder=-1,s.frustumCulled=!1,e.add(s);let r=nm(i["me-engineer"],i["me-engineer-z"]);r.g.position.set(.8,0,0),e.add(os(1.1,.34,.55,.8,-.05),os(.4,.13,1.5,.67,-.07),os(.28,.12,1.5,1.07,-.01),os(.26,.1,1.4,.42,-.08),r.g);let a=[[0,2.7,4.55],[0,1.72,0],42],o=[[0,2.7,4.5],[0,1.82,0],62];return{g:e,tick:(c,h,d)=>{let u=d===Hu&&h===9,f=Math.max(0,d)%Rn;t(d,u),r.tick(u?0:Math.max(0,d),f);let g=u?0:.11*Math.sin(2*Math.PI*f/Rn);for(let A of[a,o])A[0][0]=g,A[1][0]=g*.1},lite:n,smooth:!0,pose:Hu,fit:.75,bg:Wp,cam:a,phone:o,pre:[[.1,2.5,4.2],[.2,1.6,0],44]}}var Dn=19.6,Ts=4.6,lf=2.15,Jc=Dn+Ts+lf,_m=.84,bn=60,of=9.8,Es=[16761370,2002918,9059824,16738835,1027735,13111342],ym=[{turn:7.4,wide:.95,low:.62,open:.15,hop:.4,look:{long:.82,belly:1.06,lens:3065318}},{turn:9.5,wide:1.05,low:.42,open:.55,hop:.62,spin:1,look:{left:!0,braid:!0}},{turn:10.5,wide:1.25,low:.5,open:.1,hop:0,drag:1,look:{long:1.32,belly:.9,beard:1.25,lens:15742335}},{turn:9,wide:1.15,low:.55,open:.75,hop:.56,look:{left:!0,belly:1.12,lens:9236680}},{turn:8,wide:.7,low:.2,open:1.05,hop:0,shy:1,look:{eyes:!0,mitt:1.32,long:.95,beard:.75}},{turn:12,wide:1.15,low:.28,open:-.25,hop:0,look:{left:!0,pack:!0,beard:1.7,long:1.1}}],cf=-2,q_=Ru(0,cf),ri=(i,e)=>{let t=e-cf,n=cf+.5*(t-Math.sqrt(t*t+1.2)),s=Fn.smoothstep(-e,100,122),r=Fn.smoothstep(Math.abs(i),18,60);return Ru(i,n)-q_+s*(4.4*Math.abs(Math.sin(i*.05+.9+e*.03))+2.2*Math.abs(Math.sin(i*.105+e*.17))+1*Math.abs(Math.sin(i*.27-e*.25))-3.2)+r*(1.8*Math.sin(i*.13+e*.09)+1.1*Math.sin(e*.21-i*.07))},Ta=(i,e,t,n)=>n.set(ri(i-t,e)-ri(i+t,e),2*t,ri(i,e-t)-ri(i,e+t)).normalize();function Y_(){let n=new Uint8Array(262144),s=c=>Float32Array.from({length:4096},(h,d)=>{let u=Math.sin(d*127.1+c*311.7+(d>>6)*74.7)*43758.5453;return u-Math.floor(u)}),r=s(1),a=s(2),o=(c,h,d)=>{let u=Math.floor(h),f=Math.floor(d),g=h-u,A=d-f,p=g*g*(3-2*g),m=A*A*(3-2*A),w=(N,D)=>c[(D&63)*64+(N&63)],E=w(u,f),_=w(u+1,f),b=w(u,f+1),S=w(u+1,f+1),v=E+(_-E)*p,y=b+(S-b)*p;return[v+(y-v)*m,((_-E)*(1-m)+(S-b)*m)*6*g*(1-g),(y-v)*6*A*(1-A)]};for(let c=0;c<256;c++)for(let h=0;h<256;h++){let[d,u,f]=o(r,(h+.5)/4,(c+.5)/4),g=(c*256+h)*4;n[g]=d*255,n[g+1]=(u/3+.5)*255,n[g+2]=(f/3+.5)*255,n[g+3]=o(a,(h+.5)/4,(c+.5)/4)[0]*255}let l=new $i(n,256,256);return l.wrapS=l.wrapT=Os,l.magFilter=Mn,l.minFilter=Yn,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var jn=`const vec3 SUN=vec3(.8457,.4440,.2960);uniform sampler2D nz;uniform float T,eve;
  vec4 tn(vec2 p){return texture2D(nz,p/64.);}
  float dusk(vec2 q){float r=4.6*abs(sin(q.x*.13+1.1))+2.4*abs(sin(q.x*.31+.5))+.9*abs(sin(q.x*.83));return smoothstep(-2.2,2.2,q.y+9.+58.*eve+r);}
  float cloud(vec2 q){return smoothstep(.46,.76,tn(q*vec2(.045,.060)-vec2(T*.115,T*.012)).r*.72+tn(q*.13-vec2(T*.33,0.)).a*.28);}
  float sunlit(vec2 q){return (1.-.62*cloud(q))*(1.-.88*dusk(q));}
  vec3 haze(float a){return mix(vec3(.86,.36,.56),vec3(1.,.56,.32),smoothstep(-.45,.45,a));}
  vec3 far_(vec3 c,vec3 w){return mix(c,haze(w.x/max(12.,-w.z)),smoothstep(45.,190.,length(w-cameraPosition))*.62);}
  vec3 dark(vec3 w){return far_(mix(vec3(.60,.32,.58),vec3(.50,.29,.60),dusk(w.xz))*(.94+.12*tn(w.xz*2.1).r),w);}
`,Mm=`uniform float gust,plain,rep[6];uniform vec4 pt,seg[6];uniform vec3 col[6];
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float wisps(vec2 q){ float g=smoothstep(.40,.75,tn(q*vec2(.035,.05)-vec2(T*.21,0.)).a+.35*(gust-1.)); return smoothstep(.50,.92,tn(vec2(q.x*.42-T*2.9,q.y*1.9+sin(q.x*.5-T*1.3)*.35)).r*.62+tn(vec2(q.x*.95-T*7.,q.y*4.3)).a*.38)*g; }
  vec3 snow(vec3 w,vec3 n,float open,float lines){ vec2 q=w.xz; float d=length(w-cameraPosition);
    vec4 A=tn(q*vec2(.16,.10)), B=tn(q*vec2(.9,.6)+7.), C=tn(q*4.1+3.); vec2 s=(A.gb-.5)*vec2(.72,.45)+(B.gb-.5)*vec2(.54,.36)+(C.gb-.5)*.62; if(plain<.5) s+=(tn(q*13.).gb-.5)*.47;
    s+=(tn(vec2(q.x*.55+q.y*.2,q.y*2.6-q.x*.3)+B.a*1.3).gb-.5)*vec2(.22,.95)*smoothstep(.35,.7,A.a); // ridges left by the wind
    vec3 N=normalize(n-vec3(s.x,0.,s.y)*.40); float day=sunlit(q)*open, dk=dusk(q), sun=clamp(dot(N,SUN),0.,1.), lit=smoothstep(.16,.80,sun);
    vec3 c=mix(mix(vec3(.62,.33,.57),vec3(.52,.31,.63),dk)*(.90+.20*lit),mix(vec3(.66,.36,.57),${Hc},lit),day); c+=vec3(.17,.12,.07)*smoothstep(.72,.98,sun)*day;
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
`;function Z_(i){let e=new Tn,t=new F,n=new Et(Rr.pink),s=G=>{let me=new Et(G);return new F(me.r,me.g,me.b)},r=(()=>{let G=7;return(me=0,Se=1)=>(G=G*16807%2147483647,me+(Se-me)*(G/2147483647))})();for(let G=0;G<288;G++)wm();let a=(...G)=>({value:G.length?G[0]:0}),o=a(),l=a(-99),c={plain:a(0),nz:a(Y_()),T:a(),eve:a(),gust:a(1),pt:a(new Rt),seg:a(Es.map(()=>new Rt)),col:a(Es.map(s)),rep:a(Es.map(()=>9)),now:o,wipe:l},h="uniform float wipe;float kept(vec2 q){return smoothstep(-1.6,1.6,q.x-wipe+(tn(q*.5).r-.5)*7.);}",d=new Kt(1,1,170,230),u=d.attributes.position,f=[];for(let G=0;G<u.count;G++){let me=u.getX(G)*2,Se=u.getY(G)+.5,ee=Math.sign(me)*Math.pow(Math.abs(me),1.5)*95-2,xe=7-Math.pow(Se,1.35)*133;u.setXYZ(G,ee,ri(ee,xe),xe),Ta(ee,xe,.15,t),f.push(t.x,t.y,t.z)}d.setAttribute("normal",new It(f,3));let g=new Ot(d,new Tt({side:ln,uniforms:c,vertexShader:"varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:En(`${jn}${Mm}varying vec3 w,n;void main(){gl_FragColor=vec4(snow(w,normalize(n),1.,1.),1.);}`)}));g.frustumCulled=!1,e.add(g),i.peaks.wrapS=i.peaks.wrapT=ar;let A=new Ot(new Kt(1200,420),new Tt({depthWrite:!1,uniforms:{...c,map:{value:i.peaks}},vertexShader:"varying vec2 u;void main(){u=vec2(position.x/204.+.42,position.y/115.+.16);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:En(`${jn}varying vec2 u;uniform sampler2D map;uniform float gust;
    float plume(vec2 p,vec2 o,float s){ vec2 d=(p-o)/s; if(d.x<0.||d.x>1.) return 0.; float y=d.y-.10*sqrt(d.x)-.05*(tn(vec2(d.x*4.-T*.7,o.x*50.)).r-.5), h=.02+.20*d.x; return exp(-y*y/(h*h))*(1.-d.x)*smoothstep(0.,.05,d.x)*smoothstep(.25,.75,tn(vec2(d.x*7.-T*1.1,d.y*16.+o.x*90.)).r*.7+tn(vec2(d.x*19.-T*2.3,d.y*30.)).a*.4); }
    void main(){ vec3 c=texture2D(map,vec2(u.x,min(u.y,.97))).rgb*1.12; float rock=1.-smoothstep(.50,.575,u.y), low=smoothstep(.06,-.06,u.y-.34-.16*eve-.03*sin(u.x*23.)-.02*sin(u.x*61.)); c=mix(c,c*vec3(.72,.62,.92)+vec3(.02,.0,.05),rock*low*.8);
      c+=vec3(1.,.72,.60)*.42*min(1.,plume(u,vec2(.237,.574),.13)+plume(u,vec2(.655,.545),.12)+plume(u,vec2(.832,.578),.14)+plume(u,vec2(.555,.562),.09))*(.6+.4*gust);
      float ci=smoothstep(.45,.85,tn(vec2(u.x*7.-T*.020,u.y*26.+u.x*5.)).r*.6+tn(vec2(u.x*19.-T*.05,u.y*60.+u.x*16.)).a*.4)*smoothstep(.56,.72,u.y); c=mix(c,vec3(1.,.70,.62),ci*.30); gl_FragColor=vec4(c,1.); }`)}));A.position.set(0,42,-300),A.renderOrder=-1,e.add(A);let{rides:p,shared:m,link:w}=Tp(Dn),E=Dn*bn+1,_=(G,me)=>{let Se=Math.ceil(me*bn*3),ee=Array.from({length:2*Se+1},(Ie,tt)=>Math.exp(-.5*((tt-Se)/(me*bn))**2)),xe=ee.reduce((Ie,tt)=>Ie+tt),Ge=Array.from({length:E},(Ie,tt)=>G(tt/bn));return Ge.map((Ie,tt)=>[0,1].map(rt=>ee.reduce((Lt,qt,nt)=>Lt+qt*Ge[Math.min(E-1,Math.max(0,tt+nt-Se))][rt],0)/xe))},b=new F(0,2.35,4.4),S=G=>Math.max(1,Math.hypot(G.x-b.x,G.z-b.z)/42),v=G=>2.35*Math.pow(S(G),.75),y=Fn.smoothstep,N=p.map((G,me)=>{let Se=ym[me],ee=_(nt=>{let gt=G.findLast(x=>x.t0<=nt)||G[0],Ct=Fn.clamp((nt-gt.t0)/(gt.t1-gt.t0),0,1);return[gt.a[0]+(gt.b[0]-gt.a[0])*Ct,gt.a[1]+(gt.b[1]-gt.a[1])*Ct]},.5),xe=[],Ge=me*.37,Ie=0,tt=1;ee.forEach((nt,gt)=>{let Ct=ee[Math.max(0,gt-1)],x=ee[Math.min(E-1,gt+1)],O=(x[0]-Ct[0])*bn/2,k=(x[1]-Ct[1])*bn/2,U=Math.hypot(O,k);Ge+=U/bn/Se.turn;let H=Math.min(1.35,U*.26)*Se.wide*Math.sin(2*Math.PI*Ge),Ce=U>.05?1/U:0;xe.push({x:nt[0]-k*Ce*H,z:nt[1]+O*Ce*H,t:gt/bn})});let rt=nt=>xe[Math.min(E-1,Math.max(0,nt))],Lt=6,qt=xe.map((nt,gt)=>[0,1].map(Ct=>{let x=Ct?"z":"x";return(rt(gt+Lt)[x]-2*nt[x]+rt(gt-Lt)[x])*(bn/Lt)**2}));if(xe.forEach((nt,gt)=>{let Ct=rt(gt-1),x=rt(gt+1),O=x.x-Ct.x,k=x.z-Ct.z,U=Math.hypot(O,k)*bn/2,H=Math.min(1,U/1.2)*.2;if(U>.05){Ie+=(O/(U/bn*2)-Ie)*H,tt+=(k/(U/bn*2)-tt)*H;let B=Math.hypot(Ie,tt)||1;Ie/=B,tt/=B}let Ce=0,it=0;for(let B=-4;B<=4;B++){let Z=qt[Math.min(E-1,Math.max(0,gt+B))];Ce+=Z[0]/9,it+=Z[1]/9}let Le=Math.min(1,(Se.shy?6:4+5.2*y(gt/bn,.3,2.4))/(Math.hypot(Ce,it)||1));Object.assign(nt,{v:U,hx:Ie,hz:tt,ax:Ce*Le,az:it*Le,y:ri(nt.x,nt.z),air:0,low:0,spin:0}),nt.lean=Math.atan2(nt.az*nt.hx-nt.ax*nt.hz,of)}),Se.hop)for(let nt=Math.round((2.2+me*.6)*bn),gt=Se.spin?1:3;nt<E-3*bn&&gt;nt++){let Ct=xe[nt],x=Math.round(Se.hop*bn);if(Math.abs(Ct.lean)>.12||Ct.v<2.6||xe[nt+x].v<2)continue;let O=(Se.spin?1.15:.95)*of*Se.hop**2/8*1.6;for(let k=-22;k<x+34;k++){let U=rt(nt+k),H=k/x;if(k>=0&&k<=x)U.air=4*O*H*(1-H),U.low=Math.max(U.low,.85*Math.sin(Math.PI*H)),Se.spin&&(U.spin=2*Math.PI*H*H*(3-2*H));else if(k<0)U.low=Math.max(U.low,1.05*y(k,-22,-7)*(1-y(k,-6,1)));else{let Ce=(k-x)/34;U.low=Math.max(U.low,1.25*Math.min(1,Ce*9)*(1-y(Ce,.12,1)))}}xe[nt+x].land=1,gt--,nt+=Math.round(bn*(3.4+me*.5))}return xe}),D=["x","z","t","v","hx","hz","ax","az","y","air","low","spin","lean"],I=(G,me,Se,ee=D)=>{let xe=Fn.clamp(me*bn,0,E-1),Ge=Math.min(E-2,Math.floor(xe)),Ie=xe-Ge,tt=G[Ge],rt=G[Ge+1];for(let Lt of ee)Se[Lt]=tt[Lt]+(rt[Lt]-tt[Lt])*Ie;return Se},V=(G,me,Se)=>{let ee=new Ot(G,me);return ee.frustumCulled=!1,ee.renderOrder=Se,e.add(ee),ee};function R(G,me,Se,ee,xe){let Ge=[],Ie=[],tt=[],rt=[],Lt=[],qt=G.filter((k,U,H)=>U%2===0),nt=null,gt=0,Ct=qt.filter(k=>nt&&Math.hypot(k.x-nt.x,k.z-nt.z)<.1?!1:(nt=k,!0));Ct.forEach((k,U)=>{let H=Ct[Math.max(0,U-1)],Ce=Ct[Math.min(Ct.length-1,U+1)],it=Ce.x-H.x,Le=Ce.z-H.z,B=Math.hypot(it,Le)||1,Z=me*(xe?S(k):v(k));gt+=Math.hypot(k.x-H.x,k.z-H.z),Ta(k.x,k.z,.2,t);for(let he of[-1,1]){let Ae=k.x-Le/B*he*Z,fe=k.z+it/B*he*Z;Ge.push(Ae,ri(Ae,fe)+.1,fe),Ie.push(k.t,he,k.lean||0,Math.min(1,(k.air||0)*7)),tt.push(-Le/B,it/B,gt),rt.push(t.x,t.y,t.z)}U&&Lt.push(2*U-2,2*U-1,2*U,2*U,2*U-1,2*U+1)});let x=(k,U)=>new It(k,U),O=new tn().setAttribute("position",x(Ge,3)).setAttribute("normal",x(rt,3)).setAttribute("a",x(Ie,4)).setAttribute("b",x(tt,3));O.setIndex(Lt),V(O,new Tt({transparent:!0,depthWrite:!1,side:ln,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{...c,c:{value:new Et(Se)}},vertexShader:"attribute vec4 a;attribute vec3 b;varying vec4 u;varying vec3 w,n,r;void main(){u=a;r=b;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:En(`${jn}${Mm}${h}varying vec4 u;varying vec3 w,n,r;uniform float now;uniform vec3 c;
      const float GW=${xe?".46":".36"};
      float cut(float s,float l,float k){ float x=abs(s-l*.10), g=GW*(1.-.22*abs(l)), side=s>l*.10?1.:-1., e=(x-g*1.62)/.17; return ${xe?"-pow(max(0.,1.-x*x/(g*g*1.5)),.8)":"-(1.-smoothstep(g*.62,g*1.18,x))"}+exp(-e*e)*(.10+.80*max(0.,-side*l))*k; }
      void main(){ float age=now-u.x; if(age<0.) discard; float s=u.y, l=clamp(u.z*1.4,-1.,1.), fine=1.-smoothstep(.16,.62,fwidth(s)), x=abs(s-l*.10), g=GW*(1.-.22*abs(l));
        float k=.25+1.5*tn(vec2(r.z*3.4,s*5.+9.)).r, dh=(cut(s+.07,l,k)-cut(s-.07,l,k))/.14, fl=1.-smoothstep(g*.70,g*1.20,x), e=(x-g*1.62)/.26, body=max(fl,exp(-e*e)*(.10+.85*max(0.,-sign(s-l*.10)*l))*k*(1.-smoothstep(.78,1.,abs(s))));
        vec3 N=normalize(n-vec3(r.x,0.,r.y)*dh*.62*fine), S=snow(w,N,1.-.35*fl*fine,0.); float day=sunlit(w.xz), old=smoothstep(0.,9.,age);
        float side=dot(vec2(r.x,r.y),SUN.xz)>0.?1.:-1., wall=smoothstep(.02,.22,side*(s-l*.10)/g), lee=smoothstep(.45,.95,-side*(s-l*.10)/g); // the wall next to the sun throws its shadow on the floor
        vec3 T_=c*mix(vec3(.50,.36,.66),vec3(1.16,1.05,.96),day*(1.-wall*fine))*(.80+.42*tn(vec2(r.z*7.,s*9.)).r); T_=mix(T_,vec3(1.,.86,.76),lee*fine*(.20+.45*day)); S=mix(S,far_(T_,w),mix(1.-smoothstep(.40,.95,abs(s)),fl,fine)*mix(${ee[0].toFixed(2)},${ee[1].toFixed(2)},old));
        ${xe?"S+=vec3(1.,.20,.42)*fl*(.10+.9*exp(-age*1.6)*pt.w);":""}
        gl_FragColor=vec4(S,body*(1.-smoothstep(.02,.6,u.w))*kept(w.xz)*(1.-.25*old)); }`)}),1)}N.forEach((G,me)=>R(G,.31,Es[me],[.95,.8]));let T=_(G=>(m.findLast(me=>me.t<=G)||m[0]).p,.28).map((G,me)=>({x:G[0],z:G[1],t:me/bn,y:ri(...G)}));R(T.filter((G,me,Se)=>!me||Math.hypot(G.x-Se[me-1].x,G.z-Se[me-1].z)>.004),.86,Rr.pink,[.95,.88],!0);let W=[new pn];for(let G=1;G<E;G++){let me=T[G-1],Se=T[G],ee=Se.x-me.x,xe=Se.z-me.z,Ge=Math.hypot(ee,xe);W.push(Ge<1e-6?W[G-1]:new pn().setFromAxisAngle(t.set(xe/Ge,0,-ee/Ge),Ge/(.7*S(Se))).multiply(W[G-1]))}let $=G=>Math.min(1.25,m.reduce((me,Se)=>{let ee=G-Se.t;return Se.i>=0&&ee>0&&ee<2.5?me+Math.min(1,ee/.07)*Math.exp(-ee*5.2):me},0)),q={...c,show:a(1),power:a(0)},le=V(new Ki(1,40,28),new Tt({transparent:!0,uniforms:q,vertexShader:"varying vec3 o,w,n;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:En(`${jn}varying vec3 o,w,n;uniform vec3 col[6];uniform float show,power,rep[6];void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w); float f=max(0.,dot(N,V)), day=sunlit(w.xz);
      float a=(atan(o.z,o.x)/6.2832+.5)*6.+o.y*1.7+(tn(o.xy*3.+o.z*2.).r-.5)*1.3, id=mod(floor(a),6.), e=abs(fract(a)-.5), band=(1.-smoothstep(.07,.17,e))*(1.-smoothstep(.80,.98,abs(o.y))); vec3 q=vec3(0.); float hot=0.; for(int i=0;i<6;i++) if(abs(float(i)-id)<.5){ q=col[i]; hot=rep[i]<.2?0.:exp(-(rep[i]-.2)*2.6); }
      vec3 c=mix(vec3(.93,.05,.30),q*1.05+.03,band*(.55+.45*hot)); c*=.62+.55*(dot(N,SUN)*.5+.5)*(.5+.5*day); c+=q*hot*band*.7;
      c=mix(c,vec3(1.,.93,.84),min(1.,smoothstep(.80,1.,f)*(.34+.42*power)+.10*power*f)); c+=vec3(1.,.62,.70)*pow(1.-f,2.6)*.85; c+=vec3(1.)*pow(max(0.,dot(reflect(-SUN,N),V)),60.)*(.4+.6*day); float sheen=smoothstep(.90,.99,dot(N,normalize(V+vec3(-.75,.95,.1)))); c=mix(min(c,vec3(1.)),vec3(1.,.97,.95),sheen*.32); gl_FragColor=vec4(c,show); }`)}),2),te=new Kt(1,1,1,1);te.translate(0,.5,0);let ae=V(te,new Tt({transparent:!0,depthWrite:!1,uniforms:{...c,c:{value:n},a:{value:1},ph:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:En(`${jn}varying vec2 u;uniform vec3 c;uniform float a,ph;void main(){float x=abs(u.x*2.-1.),e=(u.y-ph)/.16;gl_FragColor=vec4(mix(c,vec3(1.,.75,.78),.55*exp(-x*x*30.)),a*pow(1.-u.y,1.5)*(exp(-x*x*5.)*(1.-x))*(.62+.5*tn(vec2(u.x*3.,u.y*7.-T*.9)).r+.8*exp(-e*e)));}`)}),2),ge=Es.map((G,me)=>{let Se=ym[me],ee=!!Se.look.left,xe=Bp(Se.look),Ge=Fp(G,ee,c,jn,En),Ie=V(xe,Ge.skin,3),tt=V(xe,Ge.shade,1.5);return tt.matrixAutoUpdate=!1,tt.matrix=Ie.matrix,tt.matrixWorldAutoUpdate=!1,tt.matrixWorld=Ie.matrixWorld,{m:Ie,sh:tt,u:Ge.uniforms,who:Se,side:ee?-1:1,X:new F(1,0,0),Y:new F(0,1,0),Z:new F,up:new F,neck:new F,tip:new F,tv:new F,q:{},L:[]}}),Te=10,Fe=new Float32Array(6*Te*2*3),J=new Float32Array(6*Te*2*3),He=[],Ne=[];Es.forEach((G,me)=>{let Se=new Et(G),ee=new Et(16774114);for(let xe=0;xe<Te;xe++){let Ge=xe%4<2?Se:ee;if(He.push(Ge.r,Ge.g,Ge.b,Ge.r,Ge.g,Ge.b),xe){let Ie=(me*Te+xe)*2;Ne.push(Ie-2,Ie-1,Ie,Ie,Ie-1,Ie+1)}}});let et=new tn().setAttribute("position",new rn(Fe,3)).setAttribute("normal",new rn(J,3)).setAttribute("color",new It(He,3));et.setIndex(Ne);let Be=V(et,Np(c,jn,En),3),$e=new F(0,1,0),Re=new F,vt=new Vt,wt=new F,ce=new F,Y=()=>(3.6+1.3*Math.sin(c.T.value*.9)*Math.sin(c.T.value*.37+1))*c.gust.value;function j(G,me,Se){let ee=I(me,Se,G.q),xe=G.H=v(ee);Ta(ee.x,ee.z,.3*xe/2.35,G.Y);let Ge=ee.air>.01?Math.min(1,ee.air*2):0;G.Y.lerp($e,Ge*.55).normalize(),G.X.set(ee.hx,0,ee.hz),ee.spin&&G.X.applyAxisAngle($e,-ee.spin*G.side),G.X.addScaledVector(G.Y,-G.X.dot(G.Y)).normalize(),G.Z.crossVectors(G.X,G.Y),Re.set(ee.ax*(1-Ge),of,ee.az*(1-Ge)).normalize(),G.up.set(Re.dot(G.X),Re.dot(G.Y),Re.dot(G.Z)),G.edge=Math.atan2(G.up.z,G.up.y)*1.12*(1-Ge);let Ie=Math.min(1,Math.abs(ee.lean)/.8),tt=1-y(ee.v,.3,1.6);G.low=Fn.clamp((G.who.low*(1-tt)+.12*tt)*(.55+.75*Ie)+ee.low,0,1.25),G.pos=G.m.position.set(ee.x,ee.y+.04+ee.air,ee.z);let rt=.115*Fn.clamp(G.edge*8,-1,1),Lt=.545+.07-.15*G.low,qt=G.low*.4;return Re.set(Math.sin(.5)*qt*.28,Lt-.02,Math.cos(.5)*G.side*(qt*.28-G.low*.07)-rt),wt.set(G.up.z,0,-G.up.x),ce.crossVectors(wt,Re),Re.addScaledVector(ce,1),ce.cross(wt).multiplyScalar(-1/(1+G.up.y)),Re.add(ce),Re.z+=rt,G.neck.copy(G.pos).addScaledVector(G.X,Re.x*xe).addScaledVector(G.Y,Re.y*xe).addScaledVector(G.Z,Re.z*xe),G}let ie=-99,we=new F;function Ee(G){let me=G-ie;(me<0||me>.35)&&(ie=G-1.1,me=1.1,ge.forEach((Ge,Ie)=>{j(Ge,N[Ie],ie),Ge.L=Array.from({length:Te},(tt,rt)=>({p:Ge.neck.clone().add(t.set(.03*rt,-.05*rt,0)),v:new F})),Ge.was=Ge.neck.clone(),Ge.tip.set(0,0,0),Ge.tv.set(0,0,0),Ge.vel=new F}));let Se=Math.max(1,Math.ceil(me*60-.2)),ee=me/Se;if(me<=0)return;let xe=Y();for(let Ge=1;Ge<=Se;Ge++)ge.forEach((Ie,tt)=>{let rt=ie+ee*Ge;j(Ie,N[tt],rt);let Lt=Ie.H,qt=.098*Lt;we.subVectors(Ie.neck,Ie.was).divideScalar(ee),we.length()>25&&we.set(0,0,0),Ie.was.copy(Ie.neck),Re.set(xe,0,0).sub(we).multiplyScalar(.17),Re.addScaledVector(t.subVectors(we,Ie.vel),-.35/Math.max(ee*60,.5)),Ie.vel.copy(we),Re.y=Re.y*.6,Re.clampLength(0,1.7),Ie.tv.addScaledVector(t.subVectors(Re,Ie.tip),110*ee).multiplyScalar(Math.exp(-7.5*ee)),Ie.tip.addScaledVector(Ie.tv,ee),Ie.L.forEach((nt,gt)=>{if(!gt){nt.p.copy(Ie.neck);return}let Ct=Math.sin(rt*13+gt*1.15+tt*2)*(.8+.25*xe);nt.o??=new F,nt.o.copy(nt.p),nt.v.y-=7.5*ee,t.set(xe,0,0).sub(nt.v),nt.v.addScaledVector(t,Math.min(1,5.5*ee)),nt.v.y+=Ct*ee*9,nt.v.z+=Math.cos(rt*10.4+gt*.9+tt)*ee*7*(.6+.1*xe),nt.p.addScaledVector(nt.v,ee)});for(let nt=0;nt<4;nt++)for(let gt=1;gt<Te;gt++){let Ct=Ie.L[gt-1].p,x=Ie.L[gt].p;t.subVectors(x,Ct);let O=t.length()||1;if(gt===1)x.copy(Ct).addScaledVector(t,qt/O);else{let k=(O-qt)/O*.5;gt>1&&Ct.addScaledVector(t,gt===1?0:k),x.addScaledVector(t,-k)}Ie.L[0].p.copy(Ie.neck)}for(let nt=1;nt<Te;nt++){let gt=Ie.L[nt];gt.p.y=Math.max(gt.p.y,Ie.q.y-.5),gt.v.subVectors(gt.p,gt.o).divideScalar(ee).clampLength(0,18)}});ie=G}let at={o:[],v:[],b:[]},Ke=(G,me,Se,ee,xe,Ge)=>{at.o.push(...G),at.v.push(...me),at.b.push(Se,ee,xe,Ge)},_t=(G,me,Se,ee,xe,Ge,Ie,tt)=>{let rt=.06;for(;rt<1.6&&!(me+xe*rt-3.5*rt*rt<ri(G+ee*rt,Se+Ge*rt)+.02);rt+=.05);Ke([G,me,Se],[ee,xe,Ge],Ie,rt,tt,r(0,.45))};N.forEach((G,me)=>{let Se=0,ee=0;G.forEach((xe,Ge)=>{let Ie=v(xe)/2.35,tt=Math.abs(xe.lean),rt=Math.max(0,-(xe.ax*xe.hx+xe.az*xe.hz))*.05,Lt=xe.air>.02?0:(Math.min(1,tt*1.5)**1.4+rt)*Math.min(1,xe.v/3.2),qt=Math.sign(xe.lean)||1,nt=-xe.hz,gt=xe.hx,Ct=(x,O)=>{let k=r(),U=r(-.5,.5),H=xe.x+nt*qt*.2*Ie+xe.hx*U*Ie,Ce=xe.z+gt*qt*.2*Ie+xe.hz*U*Ie,it=O?r(-2.2,2.2):-qt*(.7+2.6*k)*(.5+tt),Le=xe.v*(O?.7:r(.25,.75)),B=nt*it+xe.hx*Le+r(-.4,.4),Z=gt*it+xe.hz*Le+r(-.4,.4),he=(O?r(1,2.6):r(.9,1.2+2.6*tt))*Math.sqrt(Ie),Ae=ri(H,Ce)+.06;x?Ke([H,Ae+.1,Ce],[B*.9,he*.62,Z*.9],xe.t+r(0,.016),r(.7,1.5),r(.7,1.5)*Ie,1+r(0,.9)):_t(H,Ae,Ce,B,he,Z,xe.t+r(0,.016),r(.05,.16)*Ie)};for(Se+=Lt*2.6;Se>1;Se--)Ct(!1);for(ee+=Lt*.95;ee>1;ee--)Ct(!0);if(xe.land)for(let x=0;x<34;x++)Ct(x%3===0,!0)})});let Pe=G=>-46+92*Fn.clamp((G-Dn-Ts)/(lf-.5),0,1.2),At=G=>Dn+Ts+(G+46)/92*(lf-.5);for(let G=0;G<430;G++){let me=-5-92*Math.pow(r(),1.25),Se=r(-1,1)*(4.5+.42*-me)-1,ee=(1.3+.05*-me)*r(.7,1.5);Ke([Se-5,ri(Se,me)+r(.1,.9)*ee,me],[r(9,17),r(.2,1.4),r(-.5,1.4)],At(Se)-r(.25,.6),r(1,1.7),ee,2+r(0,.9))}N.forEach((G,me)=>{let Se=G[E-1];for(let ee=0;ee<16;ee++)Ke([Se.x-4.5+r(-1,1),Se.y+r(.1,1.9),Se.z+r(.2,1.6)],[r(9,14),r(0,1),r(-.4,.4)],At(Se.x)-r(.3,.55),r(.9,1.4),r(2.2,3.6),2+r(0,.9))});for(let G=0;G<34;G++)Ke([3+r(-3.4,3.4),ri(3,-100)+r(.2,2),-100+r(-1,2.5)],[r(-3,5),r(.3,2),r(0,6)],r(-.35,.25),r(1.1,1.9),r(2.4,4.6),2+r(0,.9));let L=(G,me)=>new It(G,me),Gt=new tn().setAttribute("position",L(at.o,3)).setAttribute("v",L(at.v,3)).setAttribute("b",L(at.b,4)),ht=a(900),yt={transparent:!0,depthWrite:!1},De=G=>(G.onBeforeRender=me=>{let Se=me.getRenderTarget();ht.value=Se?Se.height:me.domElement.height,G.material.uniformsNeedUpdate=!0},G),Dt=(G,me,Se)=>{let ee=De(new hi(G,me));return ee.frustumCulled=!1,ee.renderOrder=Se,e.add(ee),ee};Dt(Gt,new Tt({...yt,uniforms:{...c,high:ht},vertexShader:`${jn}attribute vec3 v;attribute vec4 b;uniform float now,high,gust;varying vec4 o;varying float day;
    void main(){ float age=now-b.x, f=0.; vec3 p=position; gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); o=vec4(0.); day=0.; float end=b.w<1.?b.y+1.5:b.y; if(age<0.||age>end) return; float sz=b.z;
      if(b.w<1.){ float t=min(age,b.y); p+=v*t; p.y-=3.5*t*t; f=smoothstep(0.,.03,age)*(1.-smoothstep(b.y+.2,end,age)); if(age>b.y) sz*=1.-.3*smoothstep(b.y,end,age); }
      else { float u=age/b.y; p+=v*(1.-exp(-2.6*age))/2.6; p.x+=1.6*gust*age*age*.5; p.y+=.18*age; sz*=.45+1.1*sqrt(u); f=smoothstep(0.,b.w<2.?.10:.30,u)*pow(1.-u,1.4)*(b.w<2.?.62:.80); }
      day=sunlit(p.xz); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float s=projectionMatrix[1][1]*sz*high*.5/-q.z; o=vec4(f*min(1.,s/1.6),b.w,clamp((p.y-position.y)*.4+.55,0.,1.),1.); gl_PointSize=clamp(s,1.6,420.); }`,fragmentShader:En(`${jn}varying vec4 o;varying float day;void main(){ vec2 c=gl_PointCoord-.5; float d=length(c)*2.; if(d>1.) discard; vec3 lit=mix(vec3(.74,.52,.78),vec3(1.,.93,.85),clamp(day*(.55+.6*(c.x-c.y))+.12,0.,1.)); float a=o.x;
      if(o.y<1.) a*=smoothstep(1.,.55,d)*.95; else a*=(1.-d*d)*(1.-d*d)*smoothstep(.18,.72,tn(c*2.6+o.y*41.).r*.65+tn(c*6.+o.y*17.).a*.35+.18*(1.-d)); gl_FragColor=vec4(lit,a); }`)}),4);let ut=[],ft=[];for(let G=0;G<230;G++)ut.push(r(-7,7),r(-.8,6.5),1.2-26*r()**1.4),ft.push(r(),r(.5,1.4),r(.01,.022));Dt(new tn().setAttribute("position",L(ut,3)).setAttribute("b",L(ft,3)),new Tt({...yt,uniforms:{...c,high:ht},vertexShader:"attribute vec3 b;uniform float T,high,gust;varying float a;void main(){ vec3 p=position; float w=7.+.35*max(0.,-p.z); p.x=mod(p.x+T*b.y*.55+w,2.*w)-w; p.y=mod(p.y-T*.13*b.y+.3*sin(T*.5*b.y+b.x*40.)+1.,7.5)-1.; p.z+=.4*sin(T*.3+b.x*20.); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.4,projectionMatrix[1][1]*b.z*high*.5/-q.z); a=(.16+.84*pow(max(0.,sin(T*(.8+1.6*b.y)+b.x*50.)),10.))*smoothstep(.6,2.,-q.z); }",fragmentShader:En("varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.88,a*(1.-d*d)*.9);}")}),4);let C=[],M=[],ne=[],_e=[],pe=[],Ye=a(Es.map(()=>0));p.forEach((G,me)=>{let Se=G[G.length-1].b,ee=Se[0]+1.1,xe=Se[1]-.8,Ge=ri(ee,xe)-.05,Ie=2.05,tt=new Et(Es[me]),rt=new Et(Rr.ink),Lt=Ta(ee,xe,.3,new F),qt=(x,O,k,U,H)=>(C.push(x,O,k),M.push(U.r,U.g,U.b),ne.push(ee,Ge,xe,me),_e.push(H,Lt.x,Lt.y,Lt.z),C.length/3-1);for(let x=0;x<6;x++){let[O,k]=[x,x+1].map(H=>H/6*Math.PI*2),U=[[O,0],[k,0],[O,Ie],[k,Ie]].map(([H,Ce])=>qt(Math.cos(H)*.045,Ce,Math.sin(H)*.045,rt,0));pe.push(U[0],U[2],U[1],U[1],U[2],U[3])}let nt=12,gt=3,Ct=C.length/3;for(let x=0;x<=nt;x++)for(let O=0;O<=gt;O++){let k=x/nt;if(qt(k*1.08,Ie-.02-.7*(O/gt*(1-k)+k*.5),0,tt,k+.001),x&&O){let U=Ct+x*(gt+1)+O;pe.push(U,U-1,U-gt-1,U-1,U-gt-2,U-gt-1)}}});let Ze=new tn().setAttribute("position",L(C,3)).setAttribute("color",L(M,3)).setAttribute("o",L(ne,4)).setAttribute("e",L(_e,4));Ze.setIndex(pe);let de=`${jn}attribute vec3 color;attribute vec4 o,e;uniform float gust,kick[6];vec3 fly(out float f){ vec3 p=position; float k=0.; for(int i=0;i<6;i++) if(abs(float(i)-o.w)<.5) k=kick[i]; float g=gust*(.82+.18*sin(T*.9+o.w))+k*.7, a=e.x, t=T*(5.+3.*g)+o.w*1.7; f=cos(a*7.-t); p.z+=a*(.10+.13*g)*sin(a*7.-t); p.y-=a*a*.34*max(0.,1.25-g)-a*.05*sin(a*5.-t*1.1); p.x*=1.-.10*a*abs(f); float b=.012*p.y*p.y*(g+1.6*k*sin(T*19.)); p.x+=b; return p+o.xyz; }`;V(Ze,new Tt({side:ln,uniforms:{...c,kick:Ye},vertexShader:`${de}varying vec3 k;varying float s;void main(){ float f; vec3 p=fly(f); float day=sunlit(p.xz); k=color*mix(vec3(.66,.52,.80),vec3(1.12,1.04,.98),day); s=e.x*f; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:En("varying vec3 k;varying float s;void main(){gl_FragColor=vec4(k*(1.+.30*s)+.05*max(0.,s),1.);}")}),0),V(Ze,new Tt({...Uc,uniforms:{...c,kick:Ye},vertexShader:`${de}varying vec3 w;void main(){ float f; vec3 p=fly(f), n=e.yzw; w=p-SUN*(dot(p-o.xyz,n)/dot(SUN,n)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:En(`${jn}varying vec3 w;void main(){gl_FragColor=vec4(dark(w),1.);}`)}),1.5);let oe=W_(i["me-researcher"],i["me-researcher-z"],{height:1.5,neck:-.05}),ze=ri(.5,0);oe.position.set(.86,ze-.02,0),e.add(os(1.05,.49,.38,.93,-.1,ze+.02),os(.33,.2,.4,.67,-.05,ze+.03),os(.33,.2,.4,.96,-.05,ze+.03),os(.24,.16,.5,1.19,-.02,ze+.03),oe);let z=oe.material.uniforms={...oe.material.uniforms,...c,see:a(new Rt)};oe.renderOrder=5;let ve=`uniform float gust;vec2 blown(vec2 u){ float a=sin(T*2.1+u.y*30.)*.5+sin(T*5.3+u.x*24.+u.y*17.)*.32+sin(T*8.7-u.x*41.)*.18, g=min(gust,1.75), hair=smoothstep(.948,.992,u.y)*smoothstep(.26,.36,u.x);
    float L=smoothstep(.565,.485,u.y)*smoothstep(.462,.474,u.y)*smoothstep(.02,.07,u.x)*smoothstep(.27,.17,u.x), R=smoothstep(.76,.52,u.y)*smoothstep(.455,.505,u.y)*smoothstep(.53,.62,u.x)*(1.-smoothstep(.655,.69,u.x)), hood=smoothstep(.835,.862,u.y)*smoothstep(.905,.885,u.y)*smoothstep(.17,.21,u.x)*smoothstep(.33,.27,u.x);
    vec2 d=vec2(hair*(.010+.010*a+.0035*sin(u.x*170.+T*11.)),hair*(.0012*a-.0012)); d+=L*vec2(.010*a+.004,.0030*sin(T*6.1+u.x*30.))+R*vec2(.009*a+.006,.0025*sin(T*7.3+1.))+hood*vec2(.006*a,.003*sin(T*4.7)); return u-d*g; }`;oe.material.vertexShader=Kc+"varying vec2 u;varying vec3 w;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;w=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",oe.material.fragmentShader=En(`${jn}${ve}varying vec2 u;varying vec3 w;uniform sampler2D map;uniform float gain;uniform vec4 pt,see;
    void main(){ vec2 q=blown(u); vec4 c=texture2D(map,q); if(c.a<.01) discard; float shade=1.-(1.-.62*cloud(vec2(.86,0.)))*(1.-.45*eve), coat=smoothstep(.10,.34,c.r-c.g)*smoothstep(.01,.06,c.b-c.g);
      float f=tn(vec2(q.x*9.-T*1.5*gust,q.y*15.+q.x*6.)).r*.65+tn(vec2(q.x*20.-T*3.1,q.y*30.)).a*.35; c.rgb*=1.+coat*(f-.5)*.55; // folds that run through the jacket
      c.rgb*=mix(vec3(1.05,1.02,.98),vec3(.86,.82,.94),shade); float rim=c.a-texture2D(map,q+vec2(.016,.004)).a, cold=c.a-texture2D(map,q+vec2(-.007,.001)).a; c.rgb+=vec3(1.,.62,.36)*max(0.,rim)*.55*(1.-shade)+vec3(1.,.10,.34)*max(0.,cold)*see.w*.35;
      vec2 a=(q-vec2(.449,.9315))*vec2(.4504,1.), b=(q-vec2(.532,.9285))*vec2(.4504,1.); float l=1.-smoothstep(.02,.10,max(c.r,max(c.g,c.b))), in_=l*max(1.-smoothstep(.0145,.0165,length(a*vec2(.95,1.15))),1.-smoothstep(.0135,.0155,length(b*vec2(1.05,1.15)))); // the glasses: sky, snow, and the pink point on its way down
      vec2 e=abs(a.x)<abs(b.x)?a:b; vec3 sky=mix(vec3(.55,.18,.34),vec3(1.,.50,.24),smoothstep(.002,.013,e.y)); c.rgb+=in_*(sky*(.07*smoothstep(-.003,.004,e.y)+.015)+vec3(1.,.12,.40)*see.z*1.6*exp(-dot(e-see.xy,e-see.xy)*180000.)+vec3(1.,.7,.6)*.16*exp(-pow((e.x*.8+e.y-.004+.010*sin(T*.21))*420.,2.)));
      gl_FragColor=vec4(c.rgb*gain,c.a); }`),Ta(.86,-.6,.6,t),V(oe.geometry,new Tt({...Uc,uniforms:{...z,flat_:a(t.clone()),foot:a(oe.position.clone())},vertexShader:`${jn}${Kc}uniform vec3 flat_,foot;varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=(modelMatrix*vec4(live(position),1.)).xyz;w=p-SUN*(dot(p-foot,flat_)/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:En(`${jn}${ve}varying vec2 u;varying vec3 w;uniform sampler2D map;void main(){float a=texture2D(map,blown(u)).a;if(a<.5)discard;gl_FragColor=vec4(mix(vec3(1.),dark(w),.55*sunlit(vec2(.86,0.))+.25),1.);}`)}),1.4).position.copy(oe.position);let se=[];for(let G=0;G<26;G++)se.push(G/26,r(),r(-1,1));Dt(new tn().setAttribute("position",L(se,3)),new Tt({...yt,uniforms:{...c,high:ht,at:a(new F(.86-.012,ze+1.335,.17))},vertexShader:`uniform float T,high,gust;uniform vec3 at;varying vec2 o;void main(){ float c=T/4.2+.0, t0=.50+position.x*.26, age=(fract(c)-t0)*4.2; if(age<0.) age+=4.2; float life=1.5+.7*position.y, u=age/life; o=vec2(0.); gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); if(u>1.) return;
      float s=(1.-exp(-3.*age))/3.; vec3 p=at+vec3(.62,-.10,.34)*s*(1.1-.5*position.x)+vec3(.10*gust,.045,0.)*age*age*.8+vec3(.02,.03,.02)*position.z*(.3+age); vec4 q=viewMatrix*modelMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=projectionMatrix[1][1]*(.035+.21*sqrt(u))*high*.5/-q.z; o=vec2(smoothstep(0.,.08,u)*pow(1.-u,1.6)*(1.-.5*position.x),position.y); }`,fragmentShader:En(`${jn}varying vec2 o;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;gl_FragColor=vec4(mix(vec3(.92,.80,.90),vec3(1.,.95,.90),.5+c.x-c.y),o.x*(1.-d*d)*(1.-d*d)*.34*smoothstep(.15,.75,tn(c*2.4+o.y*31.+vec2(0.,T*.25)).r*.7+tn(c*5.5+o.y*13.).a*.3+.15));}`)}),6);let Xe=document.createElement("canvas");Xe.width=1150+Dn*130,Xe.height=220;let ye=Xe.getContext("2d"),Qe=new ui(Xe);Qe.colorSpace=cn;let xt=G=>"#"+G.toString(16).padStart(6,"0"),St=130,Me=1150,st=Me+Dn*St,Pt=198,ke=G=>Me+G*St,P=G=>14+G*28;ye.lineWidth=2,ye.strokeStyle="rgba(255,255,255,.45)";for(let G=0;G<6;G++)ye.beginPath(),ye.moveTo(0,P(G)),ye.lineTo(st,P(G)),ye.stroke();p.forEach((G,me)=>G.forEach(Se=>{ye.strokeStyle="rgba(255,255,255,.8)",ye.beginPath(),ye.moveTo(ke(Se.t1),P(me)),ye.lineTo(ke(Se.t1),Pt),ye.stroke(),ye.fillStyle=xt(Es[me]),ye.beginPath(),ye.roundRect(ke(Se.t0),P(me)-9,ke(Se.t1)-ke(Se.t0),18,5),ye.fill()})),ye.fillStyle="#FFF6EA";for(let G of m)G.i>=0&&(ye.beginPath(),ye.arc(ke(G.t-w/2),Pt,8,0,7),ye.fill());Qe.anisotropy=4;let ue={...c,map:{value:Qe},off:a(),show:a(1)},K=new Ot(new Kt(4.9,.9*250/220),new Tt({transparent:!0,depthWrite:!1,uniforms:ue,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:En(`varying vec2 u;uniform sampler2D map;uniform float off,show,rep[6];uniform vec3 col[6];uniform vec4 pt;void main(){ vec2 p=vec2(u.x*${Me}.,(1.-u.y)*250.-15.); float r=${Me}.-p.x, wave=0., glow=0., lane=clamp(floor(p.y/28.),0.,5.), y=p.y; vec4 bead=vec4(0.);
      for(int i=0;i<6;i++){ float t=rep[i]; if(t>4.) continue; float k=float(i), age=max(0.,t-.2); wave+=t>.2?sin((r-age*520.)*.045)*exp(-abs(r-age*520.)*.012)*exp(-age*1.7)*7.:0.; glow+=t>.2?exp(-pow((r-age*520.)/60.,2.))*exp(-age*1.5):0.;
        if(abs(k-lane)<.5){ float c=14.+28.*k, s=exp(-t*4.)*exp(-max(0.,r-t*${St}.)*.006); y=c+(p.y-c)/(1.+.42*s); }
        float f=min(1.,t/.2), by=mix(14.+28.*k,${Pt}.,f*f), d=length(vec2(r-t*${St}.,p.y-by)); if(t<.45) bead=max(bead,vec4(mix(col[i],vec3(1.),.45),(1.-smoothstep(7.,10.,d)+.5*exp(-d*d*.004))*(1.-smoothstep(.2,.45,t)))); }
      if(p.y>168.) y=p.y-wave; vec4 c=texture2D(map,vec2((off+p.x)/${st.toFixed(1)},1.-y/220.)); if(y<0.||y>220.) c=vec4(0.);
      if(c.a>.01) c.rgb/=c.a; float l=(1.-smoothstep(3.2,5.,abs(p.y-wave-${Pt}.))), dot_=step(.72,min(c.r,min(c.g,c.b)))*c.a*step(180.,p.y); c=mix(c,vec4(vec3(.871,.036,.212)+vec3(.3,.35,.35)*glow,1.),l*(1.-dot_)); c.rgb+=vec3(.5,.25,.3)*glow*exp(-abs(p.y-${Pt}.)*.10); c.a=max(c.a,.45*glow*exp(-abs(p.y-${Pt}.)*.10));
      c.rgb+=.35*exp(-r*.035)*c.a; c=mix(c,vec4(bead.rgb,1.),min(1.,bead.a)); gl_FragColor=vec4(c.rgb,c.a*show*smoothstep(0.,110.,p.x)); }`)}));K.position.set(0,5.14,-5.6),K.renderOrder=1,e.add(K);let Ue=V(new Kt(.018,.87),new ni({color:16774890,fog:!1,transparent:!0}),1);Ue.position.set(2.45,5.14,-5.59);let qe={},be=["x","z","y"],Ft={},pt=p.map((G,me)=>G.map(Se=>I(N[me],Se.t1+.06,{},["x","z"])));return{g:e,tick:(G,me,Se)=>{let ee=Math.max(0,Se*_m)%Jc,xe=y(ee,Dn+Ts-.7,Dn+Ts+.5)*(1-y(ee,Jc-.9,Jc)),Ge=y(ee,0,.45);o.value=ee,c.T.value=G%3600,c.eve.value=1-Math.exp(-Math.max(0,me)/34),c.gust.value=(.95+.35*Math.sin(G*.53)*Math.sin(G*.31+2)+.2*Math.sin(G*1.7))*(1+1.9*xe);let Ie=l.value=ee>Dn+Ts?Pe(ee):-99;z.pose.value.set(.016*$c(G,4.2),.09*($c(G,8)-.5),-.05,.04*($c(G,9.7)-.5)+.012*xe),I(T,ee,qe,be);let tt=S(qe),rt=$(ee),Lt=Ge*(ee>Dn+Ts?y(qe.x-Ie,-3,1):1),qt=.1*(1+Math.sin(G*1.5))*y(ee,Dn,Dn+1),nt=.62*tt*(1+.13*rt);le.position.set(qe.x,qe.y+nt*.8,qe.z);let gt=Math.min(E-1,ee*bn),Ct=Math.min(E-2,Math.floor(gt));le.quaternion.copy(W[Ct]).slerp(W[Ct+1],gt-Ct),le.scale.setScalar(nt),q.show.value=Lt,q.power.value=rt+qt,le.visible=Lt>.01,c.pt.value.set(qe.x,qe.y+nt,qe.z,(.42+.62*rt+qt)*Lt),ae.position.set(qe.x,qe.y+nt,qe.z),ae.rotation.y=Math.atan2(b.x-qe.x,b.z-qe.z),ae.scale.set((1.5+.5*rt)*tt,(11+2*rt)*tt,1);let x=m.findLast(k=>k.i>=0&&k.t<=ee);ae.material.uniforms.a.value=(.34+.42*rt+qt)*Lt,ae.material.uniforms.ph.value=x?(ee-x.t)*1.7:9,Ee(ee),ge.forEach((k,U)=>{j(k,N[U],ee);let{q:H,H:Ce,who:it,u:Le}=k,B=I(N[U],ee+.42,Ft,["x","z","hx","hz","v"]),Z=1-y(H.v,.25,1.4),he=y(ee,Dn-.4,Dn+.8),Ae=ee-Dn+U*.7,fe=Lt&&Ge*(ee>Dn+Ts?y(H.x-Ie,-3,1):1);k.m.visible=k.sh.visible=fe>.01,Le.show.value=fe,Be.material.uniforms.show.value=Math.min(1,Ge),k.m.quaternion.setFromRotationMatrix(vt.makeBasis(k.X,k.Y,k.Z)),k.m.scale.setScalar(Ce),k.m.updateMatrix(),k.m.updateMatrixWorld(!0);let Ve=Math.asin(Fn.clamp(-(H.hx*B.hz-H.hz*B.hx),-1,1))*1.15*(1-Z);if(Z>0){let Wt=qe.x-H.x,Bt=qe.z-H.z;Ve+=Z*Fn.clamp(-Math.atan2(H.hx*Bt-H.hz*Wt,H.hx*Wt+H.hz*Bt)+.55*k.side,-1.2,1.2)}let We=it.open+.55*Math.min(1,Math.abs(H.lean))+H.air*.55,ot=it.shy?Math.sin(ee*7.3)*.22*(1-Z)+Math.sin(ee*11.1)*.1*(1-Z):0,X=it.drag?Math.min(1,Math.max(0,H.lean*k.side)*1.7):0,re=[We+ot+Math.sin(ee*3.1+U)*.06,We-ot-X*1.9+Math.cos(ee*2.7+U)*.06,.25*H.lean,-.25*H.lean],Q=k.low,dt=.1*(1-Z)+.05*Math.sin(ee*2.2+U),Je=0;if(he>0){let Wt=Math.max(0,Math.sin(Ae*2.4)),Bt=lt=>lt*he;U===0&&(Je=.1*Math.abs(Math.sin(Ae*5.2))*he*(Math.sin(Ae*1.3)>0?1:0),Q+=Bt(.25*Math.abs(Math.cos(Ae*5.2))*(Math.sin(Ae*1.3)>0?1:0))),U===1&&(re[0]+=Bt(1.25+.35*Math.sin(Ae*8)*Wt)),U===2&&(re[0]+=Bt(-.95),re[1]+=Bt(-.95)),U===3&&(re[0]+=Bt(1.1*Wt),re[1]+=Bt(1.1*Wt),Q+=Bt(.35*(1-Wt)*Math.abs(Math.sin(Ae*2.4)))),U===4&&(Q+=Bt(.55+.12*Math.sin(Ae*4.4)),re[0]+=Bt(-1.5),re[1]+=Bt(-1.5),dt+=Bt(.3)),U===5&&(dt+=Bt(.16*Math.sin(Ae*1.1)),re[0]+=Bt(-.45),re[2]+=Bt(1))}Je&&(k.m.position.y+=Je*Ce*.4,k.m.updateMatrix(),k.m.updateMatrixWorld(!0)),Le.pose.value.set(k.edge,Q,Ve*.45,Ve),Le.up.value.copy(k.up),Le.arms.value.fromArray(re),Le.nod.value=dt,Le.foot.value.set(H.x,H.y+.03,H.z),Ta(H.x,H.z,.6,Le.flat_.value),Le.tip.value.set(k.tip.dot(k.X),k.tip.y*.6,k.tip.dot(k.Z));for(let Wt=0;Wt<Te;Wt++){let Bt=k.L[Wt].p,lt=k.L[Math.min(Te-1,Wt+1)].p,sn=k.L[Math.max(0,Wt-1)].p,Xt=(U*Te+Wt)*6,Yt=.058*Ce*(Wt?1:.7)*fe;t.subVectors(lt,sn).normalize(),Re.copy(k.Y).addScaledVector(t,-k.Y.dot(t)),Re.lengthSq()<.02&&Re.copy(k.Z),Re.normalize().applyAxisAngle(t,.5*Math.sin(ee*4+Wt*.5+U)),ce.crossVectors(t,Re);for(let Qt of[0,1]){let en=Qt?Yt:-Yt;Fe[Xt+Qt*3]=Bt.x+Re.x*en,Fe[Xt+Qt*3+1]=Bt.y+Re.y*en,Fe[Xt+Qt*3+2]=Bt.z+Re.z*en,J[Xt+Qt*3]=ce.x,J[Xt+Qt*3+1]=ce.y,J[Xt+Qt*3+2]=ce.z}}let bt=p[U].findLastIndex(Wt=>Wt.t1<=ee),Ut=bt<0?9:ee-p[U][bt].t1;c.rep.value[U]=Ut,Ut<2&&c.seg.value[U].set(pt[U][bt].x,pt[U][bt].z,qe.x,qe.z);let Ht=p[U][p[U].length-1].b;Ye.value[U]=Math.exp(-((H.x-Ht[0]-1.1)**2+(H.z-Ht[1]+.8)**2)/5)*Math.min(1,H.v/1.8)}),et.attributes.position.needsUpdate=et.attributes.normal.needsUpdate=!0;let O=1-Math.min(1,(-qe.z-34)/66);z.see.value.set(-.005+qe.x*.0012,.006-.013*O,(.55+.45*rt)*Lt,O*O*(.35+.65*rt)*Lt),ue.off.value=Math.min(ee,Dn)*St,ue.show.value=Ge*(1-y(ee,Dn+Ts+.2,Jc-.5)),Ue.material.opacity=ue.show.value},lite:G=>{c.plain.value=G?1:0},smooth:!0,pose:12.5/_m,fit:.75,bg:16229774,cam:[[0,2.35,4.4],[0,2.22,0],42],phone:[[0,2.35,3.6],[0,2.3,0],80],pre:[[.1,2.15,3.4],[.1,2.26,0],38]}}var hf=["peaks","me-engineer","me-engineer-z","me-researcher","me-researcher-z",...pm],Sm=i=>[["engineer",()=>Q_(i)],["researcher",()=>Z_(i)],["powerlifter",()=>xm(i,{projector:H_,shadow:os,quad:X_,frag:En,rnd:wm,LIVE:Kc,breath:$c})]];var ls=-343/256,er=3.125,Ps=384,eh=i=>ls+i/Ps,uf=i=>1-i/Ps,Cs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bm=(i,e,t)=>{let n=Cs((t-i)/(e-i));return n*n*(3-2*n)},J_=.09,Em=-.54,$_=[eh(480),uf(505),-.27],K_=-.73,j_=i=>i.toFixed(4),jc=i=>i.replace(/}\s*$/,`
#include <colorspace_fragment>
}`),Xn=(i=>(e=0,t=1)=>(i=i*16807%2147483647,e+(t-e)*(i/2147483647)))(77),Tm=`uniform vec3 eye;uniform vec3 turn;uniform vec2 air;
vec3 ray(vec3 p){ return vec3(eye.xy+(p.xy-eye.xy)*(eye.z-p.z)/eye.z,p.z); }
vec3 posed(vec3 p,float w){ p=ray(p); vec3 o=vec3(${$_.map(j_).join()}), q=p-o; vec3 a=turn*w; float c=cos(a.x),s=sin(a.x); q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x); c=cos(a.y);s=sin(a.y); q=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z); c=cos(a.z);s=sin(a.z); q=vec3(c*q.x-s*q.y,s*q.x+c*q.y,q.z); return o+q+vec3(0.,air.x*w+air.y*(1.-w)*smoothstep(-1.,-.62,p.y),0.); }`,ey=[[0,24,38,51,64,88,112,127,136,144,160,178,204,217,224,237,246,261,270,295,308,321,341,351,360,383,395,409,428,440,448,458,475,490,498,524,545,572,602,640,690,768],[0,14,32,54,70,86,102,120,138,164,192,204,220,232,250,258,281,310,324,332,340,352,359,374,395,404,419,433,444,468,478,498,518,538,550,561,568,575,582,589,608,629,659,681,688,705,712,729,768]],ty=[[262,51,382,64,.34],[186,295,284,308,.52],[205,224,300,237,.2],[230,140,328,145,.62],[94,112,300,116,.1],[120,458,186,475,.44],[202,395,262,409,.24],[196,440,262,458,.7],[828,83,908,88,.46],[868,250,932,258,.26],[968,332,1053,337,.6],[720,540,790,558,.16],[806,358,890,362,.34],[800,433,858,439,.55],[896,204,968,220,.3],[784,192,830,204,.12]];function Cm({tex:i,mask:e,relief:t,shapes:n,paper:s}){let r=new ci,a=new Et(s);r.background=a;let o={eye:{value:new F(0,0,4)},turn:{value:new F},air:{value:new Oe},life:{value:0},time:{value:0},sun:{value:new F(.6,.4,.7)},sunAt:{value:new F(eh(905),uf(300),.19)},smear:{value:new F},tear:{value:new F(0,1,1)},wind:{value:new Oe},t:{value:i},m:{value:e},paper:{value:a}},l=new wn(1200,768,{generateMipmaps:!0,minFilter:Yn,depthBuffer:!1});l.texture.colorSpace=cn,l.texture.anisotropy=4;function c(ce){let Y=new _s(-1,1,1,-1,0,1),j=new ci,ie=new Ot(new Kt(2,2),new Tt({depthTest:!1,uniforms:{t:o.t,m:o.m,paper:o.paper},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:jc(`varying vec2 v;uniform sampler2D t,m;uniform vec3 paper;float him(float x){return textureLod(m,vec2(x,v.y),0.).r;}
      void main(){ float d=2./1200., r=2., l=2.; if(him(v.x)>.02){ for(float i=1.;i<330.;i++){ if(l>1.&&v.x-i*d>0.&&him(v.x-i*d)<.02) l=i*d+3.*d; if(r>1.&&v.x+i*d<1.&&him(v.x+i*d)<.02) r=i*d+3.*d; if(l<1.||r<1.) break; } }
        float x=l>1.&&r>1.?v.x:l<r?v.x-2.*l:v.x+2.*r; vec3 c=l>1.&&r>1.&&him(v.x)>.02?paper:textureLod(t,vec2(x,v.y),0.).rgb; gl_FragColor=vec4(c,1.); }`)}));j.add(ie),ce.setRenderTarget(l),ce.render(j,Y),ce.setRenderTarget(null),ie.geometry.dispose(),ie.material.dispose()}let h=[{x0:0,x1:1200,y0:0,y1:768,z:-.78,still:1}];ey.forEach((ce,Y)=>{for(let j=0;j<ce.length-1;j++)h.push({x0:Y?560:0,x1:Y?1200:640,y0:ce[j],y1:ce[j+1],z:-Xn(.14,.7),side:Y*2-1})}),h.sort((ce,Y)=>ce.z-Y.z),ty.forEach(([ce,Y,j,ie,we])=>h.push({x0:ce,x1:j,y0:Y,y1:ie,z:we,loose:1,side:ce>560?1:-1}));for(let ce of h)Object.assign(ce,{x:0,v:0,l:0,lift:0,w:Xn(6.5,12),d:Xn(.26,.42),f:[Xn(.17,.5),Xn(.6,1.1),Xn(0,9),Xn(0,9)],g:Xn(.6,1.4)});for(let ce of h)ce.side>0&&ce.y1>236&&ce.y0<350&&(ce.g*=.22);let d=h.length,u=new Float32Array(d*12),f=new Float32Array(d*8),g=new Float32Array(d*16),A=new Float32Array(d*8),p=[];h.forEach((ce,Y)=>{for(let j=0;j<4;j++){let ie=j&1,we=j>>1,Ee=ce.still||ce.loose?0:.8,at=we?ce.y1+Ee:ce.y0-Ee;f.set([(ie?ce.x1:ce.x0)/1200,1-at/768],Y*8+j*2),g.set([we,ce.y1-ce.y0,ce.loose?1:0,ie],Y*16+j*4)}p.push(Y*4,Y*4+2,Y*4+1,Y*4+1,Y*4+2,Y*4+3)});let m=new tn().setAttribute("position",new rn(u,3).setUsage(Qs)).setAttribute("uv",new rn(f,2)).setAttribute("box",new rn(g,4)).setAttribute("lit",new rn(A,2).setUsage(Qs));m.setIndex(p);let w=new Ot(m,new Tt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...o,t:{value:l.texture}},vertexShader:"attribute vec4 box;attribute vec2 lit;varying vec4 b;varying vec2 v,l;varying vec3 w;void main(){v=uv;b=box;l=lit;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:jc(`varying vec4 b;varying vec2 v,l;varying vec3 w;uniform sampler2D t;uniform vec3 paper,sunAt,sun;uniform float life,time;
    void main(){ float k=l.y*.0014; vec3 c=texture2D(t,v).rgb; if(abs(l.y)>.02) c=vec3(texture2D(t,v+vec2(k,0.)).r,c.g,texture2D(t,v-vec2(k,0.)).b); float ink=smoothstep(.08,.40,distance(c,paper)); // how much of a strip there is here
      // the sun stands behind the bars and shows through what is light
      float r=length(vec2(w.x,w.y)-sunAt.xy)/sunAt.z, white=smoothstep(.38,.80,min(c.b,c.g)); c=mix(c,mix(vec3(1.,.80,.46),vec3(1.,.60,.30),smoothstep(-.8,.9,(sunAt.y-w.y)/sunAt.z)),(1.-smoothstep(.975,1.,r))*white*life*.9); c=mix(c,c*vec3(1.,.90,.74),exp(-r*.75)*white*life*.9); c+=vec3(.22,.08,.01)*exp(-r*1.3)*ink*life*.40;
      // a slice has an edge that takes the light and one that is in shade; they show as it moves
      float px=b.x*b.y, e=smoothstep(1.7,.2,px), s=smoothstep(2.6,.2,b.y-px), a=clamp(abs(l.x)*1.6,0.,1.)*life; c+=vec3(1.,.72,.50)*e*a*.34*ink; c*=1.-s*a*.42*ink;
      vec2 q=min(v,1.-v)*vec2(1200.,768.); c=mix(c,paper,(1.-ink)*life*(1.-smoothstep(0.,90.,min(q.x,q.y+40.*step(.5,1.-v.y))))); // the picture's own edge melts into the page
      float sheen=exp(-pow((w.x-sun.x*1.5-w.y*.35)/.34,2.)); c+=c*vec3(1.,.72,.62)*sheen*ink*life*(.10+.42*a);
      float o=b.z>.5?smoothstep(.0,.04,a)*smoothstep(.06,.3,ink):1.; gl_FragColor=vec4(c,o); }`)}));w.frustumCulled=!1,w.renderOrder=0,r.add(w);let E=document.createElement("canvas"),_=[t.width/3,t.height];E.width=t.width,E.height=t.height;let b=E.getContext("2d",{willReadFrequently:!0});b.drawImage(t,0,0);let S=b.getImageData(0,0,E.width,E.height).data,v=(ce,Y,j)=>{Y=Cs(Y,0,_[0]-1),j=Cs(j,0,_[1]-1);let ie=Math.min(_[0]-2,Y|0),we=Math.min(_[1]-2,j|0),Ee=Y-ie,at=j-we,Ke=(_t,Pe)=>S[((we+Pe)*E.width+ce*_[0]+ie+_t)*4];return((Ke(0,0)*(1-Ee)+Ke(1,0)*Ee)*(1-at)+(Ke(0,1)*(1-Ee)+Ke(1,1)*Ee)*at)/255},y=[()=>.004,ce=>-.085+K_*(ce-eh(716))],N=n.map(ce=>{let Y=ce.map(ie=>ie.x),j=ce.map(ie=>ie.y);return[Math.min(...Y),Math.max(...Y),Math.min(...j),Math.max(...j)]}),D=150,I=96,V=new Kt(er,2,D,I),R=V.attributes.position,T=new Float32Array(R.count*4),W=new Float32Array(R.count*3),$=new F;V.translate(ls+er/2,0,0);let q=(ce,Y)=>{let j=0;for(let[ie,we]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])j+=v(0,ce+ie,Y+we);return Em+(J_-Em)*j/5};for(let ce=0;ce<R.count;ce++){let Y=R.getX(ce),j=R.getY(ce),ie=(Y-ls)/er*_[0]-.5,we=(1-j)/2*_[1]-.5,Ee=_[0]/er,at=q(ie,we);$.set(-(q(ie+2,we)-q(ie-2,we))/4*Ee,(q(ie,we+2)-q(ie,we-2))/4*Ee,1).normalize(),W.set([$.x,$.y,$.z],ce*3),N.forEach((Pe,At)=>{let L=bm(.07,.02,Math.max(Pe[0]-Y,Y-Pe[1],Pe[2]-j,j-Pe[3]));at=Math.min(at,at+(y[At](Y)-.014-at)*L)}),R.setZ(ce,at);let Ke=(1-j)*Ps,_t=(Y-ls)*Ps;T.set([1-bm(395,585,Ke+(_t-480)*.1),v(1,ie,we),v(2,ie,we),0],ce*4)}V.setAttribute("normal",new rn(W,3)),V.setAttribute("ex",new rn(T,4));let le=new Ot(V,new Tt({transparent:!0,uniforms:o,vertexShader:Tm+"attribute vec4 ex;varying vec2 v_;varying vec3 N,w;varying vec4 e;void main(){v_=uv;e=ex;N=normal;vec3 p=posed(position,ex.x);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:jc(`varying vec2 v_;varying vec3 N,w;varying vec4 e;uniform sampler2D t,m;uniform vec3 sun,smear,tear;uniform float life,time;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){ vec2 v=v_; if(tear.x>0.){ vec2 s=gl_FragCoord.xy/tear.yz*2.-1.; float r=floor(s.y*21.); v.x+=(h(vec2(r,floor(tear.x*4.)))-.5)*.05*tear.x*smoothstep(.40,1.,abs(s.x)); } vec2 d=(v-smear.xy)*smear.z; float j=h(gl_FragCoord.xy)-.5; vec4 q=vec4(0.); if(smear.z>.001){ for(float i=-3.;i<4.;i++){ vec2 p=v-d*(i+j)/6.; float a=texture2D(m,p).r; q+=vec4(texture2D(t,p).rgb*a,a); } q/=7.; q.rgb/=max(.001,q.a); } else q=vec4(texture2D(t,v).rgb,texture2D(m,v).r); // what rushes past the camera is smeared
      if(q.a<.004) discard; vec3 c=q.rgb, soft=textureLod(t,v,3.2).rgb; float fine=dot(c-soft,vec3(.4,.45,.15)), y=dot(c,vec3(.3,.55,.15));
      vec3 n=normalize(N), L=normalize(sun), L0=normalize(vec3(.62,.42,.66)); float g=dot(n,L)-dot(n,L0); c*=1.+life*clamp(g*1.15,-.24,.34)*vec3(1.,.90,.80);
      // a slow light runs through the hair and the beard: only strands that already shine take it
      float a=n.x*.80+n.y*.55+n.z*.25, b=dot(L,vec3(.80,.55,.25)), band=exp(-pow((a-b*1.15+.42)/.20,2.)); c+=life*(e.y*band*(max(fine,0.)*1.35+y*.20)*vec3(1.,.74,.44)+e.z*exp(-pow((a-b*1.15+.30)/.26,2.))*max(fine,0.)*1.3*vec3(1.,.70,.42));
      float skin=(1.-e.y)*(1.-e.z)*smoothstep(.02,.10,c.r-c.b)*e.x; vec3 V=normalize(cameraPosition-w); c+=life*skin*vec3(1.,.66,.48)*pow(max(0.,dot(reflect(-L,n),V)),9.)*.13;
      gl_FragColor=vec4(c,q.a); }`)}));le.frustumCulled=!1,le.renderOrder=1,r.add(le);let te=130,ae=new Float32Array(te*3),ge=new Float32Array(te*4);for(let ce=0;ce<te;ce++){let Y=ce%3?Xn(-.55,.35):Xn(.35,1.9),j=(4-Y)/4;ae.set([(.06+Xn(-1.7,1.7))*j,Xn(-1.05,.95)*j,Y],ce*3),ge.set([Xn(),Xn(),Xn(),Xn()],ce*4)}let Te=new hi(new tn().setAttribute("position",new rn(ae,3)).setAttribute("s",new rn(ge,4)),new Tt({transparent:!0,depthWrite:!1,uniforms:{...o,scale:{value:900}},vertexShader:`attribute vec4 s;uniform float time,scale;uniform vec2 wind;varying float o;varying vec3 c;varying float k;void main(){ float life=fract(time*(.018+.02*s.x)+s.y); vec3 p=position; p+=vec3(.16*sin(time*(.11+.13*s.z)+s.w*40.)+.07*sin(time*(.31+.2*s.x)+s.y*30.),-.10+.34*life+.05*sin(time*(.23+.2*s.w)+s.z*20.),.05*sin(time*.2+s.x*30.)); p.xy+=wind*(.35+p.z*.5);
      vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float blur=abs(p.z)*.006; gl_PointSize=scale*(.0045+.006*s.w*s.w+blur)/max(.05,-q.z)*2.; k=.0045/(.0045+blur*1.6); float tw=.55+.45*sin(time*(.5+s.x)+s.z*50.); o=sin(3.1416*life)*tw*smoothstep(.1,.6,-q.z); c=s.x>.62?vec3(1.,.42,.10):s.x>.5?vec3(.90,.10,.32):vec3(1.,.93,.82); }`,fragmentShader:jc("uniform float life;varying float o,k;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c,life*o*k*.85*(1.-smoothstep(1.-k*.2-.55,1.,d)));}")}));Te.frustumCulled=!1,Te.renderOrder=.5;let Fe=[0,.35,.6,.78,.88,.94,.975,1],J=n.map((ce,Y)=>{let j=ce.slice(0,-1),ie=j.length,we=Math.sign(j.reduce((At,L,Gt)=>{let ht=j[(Gt+1)%ie];return At+L.x*ht.y-ht.x*L.y},0)),Ee=j.reduce((At,L)=>[At[0]+L.x/ie,At[1]+L.y/ie],[0,0]),at=new tn,Ke=[],_t=[],Pe=[];return Fe.forEach((At,L)=>j.forEach((Gt,ht)=>{let yt=Ee[0]+(Gt.x-Ee[0])*At,De=Ee[1]+(Gt.y-Ee[1])*At,Dt=j[(ht+ie-1)%ie],ut=j[(ht+1)%ie],ft=(ut.y-Dt.y)*we,C=(Dt.x-ut.x)*we,M=Math.hypot(ft,C)||1;if(Ke.push(yt,De,y[Y](yt)),_t.push(ft/M,C/M,At),L){let ne=L*ie+ht,_e=L*ie+(ht+1)%ie;Pe.push(ne-ie,ne,_e,ne-ie,_e,_e-ie)}})),at.setAttribute("position",new It(Ke,3)).setAttribute("e",new It(_t,3)),at.setIndex(Pe),{geo:at,box:N[Y],mid:Ee}}),He=Tm+"attribute vec3 e;varying vec2 p;varying vec3 r,w;void main(){p=position.xy;r=e;vec3 q=posed(position,1.);w=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",Ne={x:0,y:0,vx:0,vy:0,near:0},et=[],Be={yaw:0,pitch:0,roll:0,vy:0,vp:0,vr:0},$e=0,Re=0,vt=(ce,Y=[675,322])=>et.push({t:0,s:ce,at:Y,hit:new Uint8Array(d)});function wt(ce,{calm:Y,flight:j,life:ie}){for(let Pe of et)Pe.t+=ce;for(;et.length&&et[0].t>1.4;)et.shift();let we=Ne.near*Y;h.forEach((Pe,At)=>{if(Pe.still)return;let L=(Pe.y0+Pe.y1)/2,Gt=(L-Ne.y)/(Pe.loose?120:80),ht=Math.exp(-Gt*Gt)*we,yt=Pe.loose?1.6:1,Dt=(yt*ie*(.01*Math.sin($e*Pe.f[0]+Pe.f[2])+.006*Math.sin($e*Pe.f[1]+Pe.f[3]))+Pe.side*ht*.034*Pe.g*yt+Pe.side*j*(.16+.42*Pe.g)*yt-Pe.x)*Pe.w*Pe.w-2*Pe.d*Pe.w*Pe.v+Ne.vx*ht*Pe.g*13*yt;for(let ft of et){let C=Math.hypot(L-ft.at[1],((Pe.x0+Pe.x1)/2-ft.at[0])*.35)/620;!ft.hit[At]&&ft.t>C*.42&&(ft.hit[At]=1,Pe.v+=Pe.side*ft.s*Pe.g*(1.15-C)*yt)}Pe.v+=Dt*ce,Pe.x+=Pe.v*ce;let ut=Cs(Math.abs(Pe.v)*1.3+Math.abs(Pe.x)*1.6+ht*.35);Pe.l+=(ut-Pe.l)*Math.min(1,ce*(ut>Pe.l?14:3.2)),Pe.lift+=(ht*.1*Pe.g-Pe.lift)*Math.min(1,ce*5)});let Ee=Ne.near*Y*Cs((Ne.x-600)/900,-1,1)*.05,at=Ne.near*Y*Cs((Ne.y-330)/700,-1,1)*.034,Ke=ie*Y,_t=(Pe,At,L,Gt,ht)=>{Be[At]+=((L-Be[Pe])*Gt*Gt-2*ht*Gt*Be[At])*ce,Be[Pe]+=Be[At]*ce};_t("yaw","vy",Ee+Ke*.007*Math.sin($e*.31),4.2,.62),_t("pitch","vp",at+Ke*.006*Math.sin($e*.23+1),4.2,.62),_t("roll","vr",-Ee*.25+Ke*.003*Math.sin($e*.19+2),3.4,.6),Ne.vx*=Math.exp(-ce*9),Ne.vy*=Math.exp(-ce*9),o.wind.value.x+=(Ne.vx*.05*we-o.wind.value.x*1.2)*ce,o.wind.value.y+=(-Ne.vy*.05*we-o.wind.value.y*1.2)*ce}return{S:r,u:o,glass:J,GLASS:He,M:Ne,wave:vt,bake:c,head:Be,plate:l,dust:ce=>{Te.material.uniforms.scale.value=ce},nudge(ce){Be.vp+=ce},tick(ce,Y){let j=Y.life;$e+=ce;for(let At=Math.max(1,Math.ceil(ce/.0085)),L=0;L<At;L++)wt(ce/At,Y);let ie=o.eye.value;h.forEach((At,L)=>{let Gt=At.z+At.lift,ht=(ie.z-Gt)/ie.z;for(let yt=0;yt<4;yt++){let De=ls+f[L*8+yt*2]*er+At.x,Dt=f[L*8+yt*2+1]*2-1;u[L*12+yt*3]=ie.x+(De-ie.x)*ht,u[L*12+yt*3+1]=ie.y+(Dt-ie.y)*ht,u[L*12+yt*3+2]=Gt,A[L*8+yt*2]=At.l,A[L*8+yt*2+1]=Cs(At.v*1.6,-1,1)}}),m.attributes.position.needsUpdate=m.attributes.lit.needsUpdate=!0,o.turn.value.set(Be.yaw,Be.pitch,Be.roll);let we=.5-.5*Math.cos($e*2*Math.PI/4.6);o.air.value.set(j*.0035*we,j*.0075*we),o.life.value=j,o.time.value=$e;let Ee=$e*2*Math.PI/88,at=Ne.near*Y.calm*Cs((Ne.x-600)/900,-1,1),Ke=Ne.near*Y.calm*Cs((Ne.y-330)/700,-1,1);o.sunAt.value.set(eh(905)+.05*Math.sin(Ee*.7)*j,uf(312)+.07*Math.sin(Ee)*j,.19);let _t=o.sun.value,Pe=Math.min(1,ce*2.2);_t.x+=(.62+j*(.3*Math.sin(Ee*2.3)+.75*at)-_t.x)*Pe,_t.y+=(.42+j*(.22*Math.sin(Ee*1.7+.6)-.45*Ke)-_t.y)*Pe,_t.z=.66},rest(){$e=0,h.forEach(ce=>{ce.x=ce.v=ce.l=ce.lift=0});for(let ce in Be)Be[ce]=0;et.length=0},busy:()=>et.length>0}}var Ca=["engineer","researcher","powerlifter"],Dr=(i,e,t)=>i+(e-i)*t,xn=(i,e,t)=>new F(i,e,t),Xi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),An=(i,e,t)=>{let n=Xi((t-i)/(e-i));return n*n*(3-2*n)},th=0,Pm=0,Im=i=>(i-th>.25&&(Pm+=i-th-.016),th=Math.max(th,i),i-Pm),cs=()=>Im(performance.now()/1e3),ny=(i,e,t,n,s,r)=>{let a=r*r*r,o=a*r,l=o*r;return i+e*s*(r-6*a+8*o-3*l)+(t-i)*(10*a-15*o+6*l)+n*s*(-4*a+7*o-3*l)},iy=(i,e,t,n,s)=>{let r=1-s;return i.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(n,s*s*s)},nh=(i,e)=>new pn().setFromRotationMatrix(new Vt().lookAt(i,e,xn(0,1,0))),sy=xn(1,1,1),ff=2,Rs=.6,Rm=(i,e)=>[(590+i/5-571)/256,(256-(140+e/5))/256],ry=[[[340,270],[420,253],[500,261],[566,288],[586,314],[560,365],[510,430],[455,472],[390,488],[325,478],[303,440],[306,360],[320,295]],[[650,326],[662,290],[700,256],[760,238],[810,240],[818,262],[795,330],[760,395],[715,442],[674,458],[656,420],[645,370]]],ay=1.75,oy=7e6,df=[1,.82,.66,.52],ly=2,Dm={wide:.48,tall:.6},pf=900/620,mf=[[0,"#FFC46B"],[24,"#FFF3E6"],[7,"#FF7A33"],[13,"#F0357F"],[26,"#C42848"],[4,"#FF5C4D"],[20,"#FFC46B"],[10,"#FFF3E6"],[29,"#F0357F"],[16,"#FF7A33"]],sh=100/mf.length,cy="linear-gradient("+mf.map(([,i],e)=>`${i} ${e*sh}% ${(e+1)*sh}%`).join()+")",ih=(i,e)=>({opacity:1,clipPath:`polygon(${mf.flatMap(([t],n)=>[`${i+t}% ${n*sh}%`,`${i+t}% ${(n+1)*sh+.1}%`]).join()},${e}% 100%,${e}% 0%)`});async function kS(i){let e=new Bc({canvas:i.canvas,antialias:!0,powerPreference:"high-performance"}),t={};try{return await hy(e,t,i)}catch(n){throw t.kill?.(),e.getContext().isContextLost()||e.forceContextLoss(),n}}async function hy(i,e,{canvas:t,veil:n,hub:s,nodes:r,base:a,still:o,fine:l,onLost:c,first:h}){let d=new AbortController,u=(X,re,Q)=>X.addEventListener(re,Q,{signal:d.signal}),f=!1,g=!1,A=0,p=()=>{},m=()=>n.getAnimations().forEach(X=>X.cancel()),w=e.kill=()=>{f||(f=!0,A++,d.abort(),m(),p(),i.dispose())};u(t,"webglcontextlost",()=>{w(),g&&c()});let E=async X=>{let re=await new po().loadAsync(a+X+".webp"+(X==="portrait"?"":"?v=4898a8a4"));return/-[mz]$/.test(X)||(re.colorSpace=cn),re.anisotropy=8,re},[_,b,S,...v]=await Promise.all(["portrait","portrait-m","portrait-z",...hf].map(E)),y=async()=>{if(await new Promise(X=>setTimeout(X,0)),f)throw new Error("WebGL context lost while loading")};await y();let N=Object.fromEntries(hf.map((X,re)=>[X,v[re]])),D=1,I=1,V=1,R=()=>D<=860,T=new kn(35,1,.01,500),W=new kn(35,1,.01,500),$=new Oe,q=new ci;q.background=new Et(Rr.paper),q.fog=new Ya(Rr.paper,8,30);let le=(X,re,Q=4)=>{let dt=new wn(X,re,{samples:Q});return dt.texture.colorSpace=cn,dt},te=le(900,620),ae=le(4,4,2),ge=Object.fromEntries(Ca.map(X=>{let re=le(4,4),Q=re.texture;return Q.generateMipmaps=!0,Q.minFilter=Yn,[X,re]})),Te={};for(let[X,re]of Sm(N))Te[X]=re(),q.add(Te[X].g),await y();for(let X of[_,b,...v])i.initTexture(X),await y();let Fe=ry.map(X=>new ur([...X,X[0]].map(re=>new Oe(...Rm(...re)))).getPoints(60)),J=Cm({tex:_,mask:b,relief:S.image,shapes:Fe,paper:Rr.paper}),He=J.S;J.bake(i);let Ne=J.glass.map(({geo:X,box:[re,Q,dt,Je]},bt)=>{let Ut=Q-re,Ht=Je-dt,Wt=new Tt({transparent:!0,side:ln,uniforms:{...J.u,A:{value:null},B:{value:null},mixv:{value:0},on:{value:0},gleam:{value:-9},ex:{value:new Oe(1,1)},gain:{value:0},side:{value:bt?.42:0},shift:{value:new Oe},flown:{value:0},map:{value:ae.texture},pre:{value:te.texture},go:{value:0},bb:{value:new Rt(re-Ut*.02,dt-Ht*.02,Ut*1.04,Ht*1.04)},res:{value:new Oe(1,1)},thru:{value:0},a:{value:new Rt},b:{value:new Rt},f:{value:new Rt(1,1,1,1)}},vertexShader:J.GLASS,fragmentShader:`varying vec2 p;varying vec3 r,w;uniform sampler2D A,B,map,pre,t;uniform vec4 bb,a,b,f;uniform vec2 res,shift,ex;uniform vec3 sun;uniform float mixv,on,gain,side,flown,go,thru,life,gleam;
      // a room behind dark glass is never brighter than the sunlit skin beside it; on the flight it comes up to its own light
      vec3 tone(vec3 c,float e){ c*=mix(e,1.,flown); float l=dot(c,vec3(.3,.6,.1)); return mix(mix(vec3(l),c,1.25)/(1.+max(0.,l-.34)*1.3),c,flown); }
      float h(float n){return fract(sin(n*91.7+13.1)*4375.5);}
      vec3 seen(vec2 q){ vec2 d=q-b.xy, uv=clamp((q-bb.xy)/bb.zw+shift,.004,.996); float row=h(floor(p.y*52.)), e=smoothstep(0.,.35,mixv*1.35-row), g=smoothstep(0.,.35,go*1.35-row); vec3 c=vec3(0.);
        if(g<1.){ if(e<1.) c+=tone(texture2D(A,uv).rgb,ex.x)*(1.-e); if(e>0.) c+=tone(texture2D(B,uv).rgb,ex.y)*e; }
        if(g>0.){ float s=smoothstep(0.,.14,thru*1.14-row); vec3 z=vec3(0.); if(s<1.) z+=texture2D(pre,(a.xy+d*f.xy-bb.xy)/bb.zw+shift*(1.-thru)).rgb*(1.-s); z=tone(z,ex.y); if(s>0.) z+=texture2D(map,(gl_FragCoord.xy+(a.zw+d*f.zw-p)*b.zw)/res).rgb*s; c=mix(c,z,g); } return c; }
      void main(){ vec2 n=r.xy; float q=r.z; vec3 glass=texture2D(t,vec2((p.x-(${ls.toFixed(5)}))/${er.toFixed(3)},p.y/2.+.5)).rgb, V=normalize(cameraPosition-w);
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
}`}),Bt=new Ot(X,Wt);return Bt.frustumCulled=!1,Bt.renderOrder=2,He.add(Bt),Wt}),et=new ci,Be=new Ot(new Kt(2,2),new Tt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},rim:{value:0},tear:{value:0},asp:{value:1}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float k,rim,asp,tear;float h(float n){return fract(sin(n*91.7+3.1)*4375.5);}void main(){ float row=floor(v.y*17.+3.*h(floor(v.y*5.))), g=h(row+floor(tear*3.)*7.); if(tear>0.&&g>.45&&abs(v.x)>1.-tear*.42*(g-.45)/.55-.05*tear*sign(v.x)*h(row+9.)){ float c=h(row*1.7)*4.; vec3 b=c<1.?vec3(.92,.036,.21):c<2.?vec3(1.,.195,.033):c<3.?vec3(1.,.55,.147):vec3(.10,.012,.045); gl_FragColor=vec4(b,1.);
#include <colorspace_fragment>
 return; } float d=length(v*vec2(.86,1.)), s=(v.x*.8+v.y*.6-(1.-rim)*2.6+1.1)/.42, streak=exp(-s*s), a=k*(.35+.65*streak)+rim*smoothstep(.95,1.45,d)*.45; gl_FragColor=vec4(mix(vec3(1.,.62,.50),vec3(1.,.95,.86),streak),clamp(a,0.,1.));
#include <colorspace_fragment>
}`}));Be.frustumCulled=!1,et.add(Be);let $e=xn(...Rm(440,372),0),Re=null,vt="engineer",wt=null,ce=null,Y=0,j=0,ie=0,we=0,Ee=0,at=0,Ke=0,_t=1,Pe=cs(),At=0,L=null,Gt=-9,ht=4,yt=cs(),De=!1,Dt=0,ut=null,ft=null,C=1,M=0,ne=0,_e=0,pe=null,Ye=0,Ze={engineer:.95,researcher:.36,powerlifter:.5},de=[.15,.23],oe=[0,1].map(()=>({cur:"engineer",next:null,k:0,on:0})),ze={engineer:0,researcher:11,powerlifter:0},z=!1,ve=0,se="engineer",Xe=0,ye=0,Qe=null,xt=0,St=0,Me={in:0,inV:0,back:0,backV:0},st={x:0,y:0,sx:0,sy:0},Pt=X=>{let re=R()?Te[X].phone:Te[X].cam,Q=xn(...re[0]),dt=xn(...re[1]),Je=D*.47/I,bt=Te[X].fit,Ut=!R()&&bt>Je?Math.min(Te[X].wide||90,360/Math.PI*Math.atan(Math.tan(re[2]*Math.PI/360)*bt/Je)):re[2];return{pos:Q,q:nh(Q,dt),fov:Ut}},ke=()=>{ht=4,yt=cs()},P=X=>{for(let re of Ca)Te[re].g.visible=re===X};function ue(){P(Re||vt),ke()}p=()=>{let X=L;L=null,X?.()};let K=()=>wt||ce,Ue=()=>{let X=j!==Y?Math.min(1,Math.sqrt(21e5/($.x*$.y))):0;ae.setSize(Math.max(4,Math.round($.x*X)),Math.max(4,Math.round($.y*X)))};function qe(){j=Y,Gt=cs();let X=we;we=0,o||(j?Me.inV+=X*ff*.5/(1-Rs):(Me.backV-=X*9,J.wave(.75),J.nudge(-.1))),!j&&Re&&(ze[Re]=Math.max(0,cs()-Pe),se=Re,Xe=ye,Qe=null,oe.forEach(re=>{re.cur=Re,re.next=null,re.k=0}),vt=Re,Re=null),Ue(),ue(),p()}function be(X){Re=X,X&&(vt=X),Y=X?1:0,we=0,_e=X?1:0,Me.in=Me.inV=Me.back=Me.backV=0,Pe=Gt=cs(),j=Y,j||(Re=null),Ue(),ue(),p()}function Ft(X,re){return p(),Y=X,ie=j,Ee=X&&!j?.16:we,at=X?.34:-.42,Ke=cs(),_t=re,o||j===X?(qe(),Promise.resolve()):(X&&J.wave(-.55),Ue(),ke(),new Promise(Q=>{L=Q}))}let pt={async open(X){let re=++A;if(m(),!(!fe&&(await Promise.race([Ve,new Promise(Q=>setTimeout(Q,1200))]),re!==A||f)))return Re!==X&&(Pe=cs(),_e=0),Re=vt=X,ue(),Ft(1,At++?1.45:2)},close(){return A++,m(),Re?Ft(0,1.25):Promise.resolve()},set(X){A++,m(),be(X)},async swap(X,re){let Q=++A;if(m(),o){be(X),re();return}n.style.background=cy;try{await n.animate([ih(-30,-40),ih(100,-40)],{duration:230,easing:"cubic-bezier(.45,0,.7,1)",fill:"forwards"}).finished}catch{return}Q!==A||f||(m(),be(X),re(),n.animate([ih(-30,140),ih(100,140)],{duration:300,easing:"cubic-bezier(.3,0,.5,1)"}))},cancel(){A++,m()},still(X){o=X,X&&(st.x=st.y=st.sx=st.sy=0,J.rest(),Dt=0,M=ne=0,Me.in=Me.inV=Me.back=Me.backV=0,j!==Y&&be(Y?Re:null)),ke()},rest(X){De&&!X&&ke(),De=X},flying:()=>j!==Y,skip(){j!==Y&&(Ke=-99)},state:()=>({area:Re,shown:vt,p:j,target:Y,ratio:V,q:Ct,warm:fe,cover:x,world:Re||(K()===vt?vt:null),eyes:oe.map(X=>X.next||X.cur),life:Dt,portal:[ae.width,ae.height]}),freeze(X){j=Y=ie=X,_e=1,ke()}},mt=xn(0,0,4),G=xn(0,0,4);function me(X){let re=D/I,Q=R()?xn(.16,.13,0):xn(.06,.28,0);mt.copy(Q);let dt=Math.min(D/1.22,I*.3447,I>520?(I*.5-172)/.81:1e9);mt.z=R()?I/2/Math.tan(35*Math.PI/360)/dt:3.98,J.u.eye.value.copy(mt),G.copy(mt);let Je=1-Math.exp(-X*4);st.sx+=(st.x-st.sx)*Je,st.sy+=(st.y-st.sy)*Je;let bt=(Qt,en,_n,Qn,Qi)=>{for(let ei=0,Ds=Math.max(1,Math.ceil(X/.01)),Ln=X/Ds;ei<Ds;ei++)en+=((_n-Qt)*Qn*Qn-2*Qi*Qn*en)*Ln,Qt+=en*Ln;return[Qt,en]};[M,ne]=bt(M,ne,!Re&&!o&&(K()||pe!==null)?1:0,5.2,.72),[Me.in,Me.inV]=bt(Me.in,Me.inV,0,7.5,.52),[Me.back,Me.backV]=bt(Me.back,Me.backV,0,6.8,.5);let Ut=1-An(0,.3,j);G.x+=(st.sx*.2+Dt*.03*Math.sin(ve*.27))*Ut,G.y-=(st.sy*.1+Dt*.016*Math.sin(ve*.21+1))*Ut,G.lerp($e,M*.05),G.z+=Me.back;let Ht=Xi(j),Wt=nh(G,Q.clone().lerp($e,M*.05)),Bt=G,lt=Wt,sn=35,Xt=!1,Yt=0;if(Re&&Ht>0){let Qt=Pt(Re);if(Ht<Rs){let en=Ht/Rs,_n=.8*en+.2*en**6;Bt=iy(G,xn(Dr(G.x,$e.x,.55)-.55,$e.y-.36,Dr(G.z,0,.52)),$e.clone().add(xn(-.03,-.01,.62)),$e.clone().setZ(.012),_n);let Qn=nh(Bt,$e.clone().setZ(Math.min(-.02,Bt.z-.6)).lerp($e,1-An(.55,.95,_n)));lt=Wt.clone().slerp(Qn,An(0,.55,_n)).slerp(new pn,An(.62,1,_n)),lt.multiply(new pn().setFromAxisAngle(xn(0,0,1),-.075*Math.sin(Math.PI*An(.05,1,_n)))),sn=Dr(35,Qt.fov,An(.15,1,_n))}else{let en=(Ht-Rs)/(1-Rs),_n=.8,Qn=.5,Qi=en*(_n+en*(3-2*_n-Qn+en*(_n+Qn-2)));Bt=Qt.pos.clone().add(xn(0,-.35*Me.in,ff*(1-Qi)-Me.in).applyQuaternion(Qt.q)),lt=Qt.q.clone().multiply(new pn().setFromAxisAngle(xn(1,0,0),-.05*Me.in)),sn=Qt.fov+Math.sin(Math.PI*en)*(R()?3:9),Xt=!0,Yt=An(.2,1,en)}l&&!o&&Xt&&(Bt=Bt.clone().add(xn(st.sx*.22,-st.sy*.1,0).multiplyScalar(An(.9,1,Ht)).applyQuaternion(lt)))}return T.position.copy(Bt),T.quaternion.copy(lt),T.fov=sn,T.aspect=re,T.near=Xt?.15:.004,Yt>0?R()?T.setViewOffset(D,I,0,I*.27*Yt,D,I):T.setViewOffset(D,I,D*.255*Yt,0,D,I):T.clearViewOffset(),T.updateProjectionMatrix(),T.updateMatrixWorld(!0),{e:Ht,inside:Xt}}let Se=X=>{q.background.set(X.bg),q.fog.color.set(X.bg),[q.fog.near,q.fog.far]=X.fog||[50,90]},ee=(X,re)=>{i.setRenderTarget(X),i.render(q,re),i.setRenderTarget(null)};function xe(X,re=1){let Q=1.7*re,dt=Xi((T.position.x-mt.x)*Q,-.7,.7),Je=Xi((T.position.y-mt.y)*Q,-.35,.35);W.clearViewOffset(),W.position.set(...X.pre[0]),W.position.x+=dt,W.position.y+=Je,W.quaternion.copy(nh(W.position,xn(...X.pre[1]))),W.fov=X.pre[2],W.aspect=pf,W.near=.15,W.updateProjectionMatrix(),W.updateMatrixWorld(!0)}function Ge(X,re){let Q=Te[X];P(X),Q.small=!1,Q.span=1,Q.tick(o?6:re,9,o?Q.pose:X==="powerlifter"&&!z?0:ze[X]),Se(Q),xe(Q),ee(ge[X],W)}function Ie(X,re){ye+=X,re!==Qe&&(Qe=re,xt=ye),Re||(re&&re!==se?(se=re,Xe=ye):!re&&!o&&pe===null&&ye-Xe>9&&!oe[1].next&&(se=Ca[(Ca.indexOf(se)+1)%3],Xe=ye)),oe.forEach((Q,dt)=>{let Je=ye-xt>=de[dt];Q.next?(Q.k+=X/(re?.34:.95),Q.k>=1&&(Q.cur=Q.next,Q.next=null,Q.k=0)):!Re&&Q.cur!==se&&(o||ye-Xe>=(re?de[dt]:dt*.3))&&(o?Q.cur=se:(Q.next=se,Q.k=0));let bt=Re||re&&(Je||o)||pe===dt?1:0,Ut=bt-Q.on,Ht=X/(Re?.3:bt?.46:.75);Q.on=o||Math.abs(Ut)<=Ht?bt:Q.on+Math.sign(Ut)*Ht})}let tt=0,rt=0,Lt=0,qt=0,nt=0,gt=0,Ct=0,x=0,O=X=>{Ct=Xi(X,0,df.length-1),Ca.forEach(re=>Te[re].lite(Ct>=ly)),U()};function k(X){if(f||(requestAnimationFrame(k),document.hidden||!t.clientWidth))return;(t.clientWidth!==D||t.clientHeight!==I)&&U();let re=j!==Y;if(De&&!re||o&&ht<=0)return;let Q=X?Im(X/1e3):cs();ft??=Q;let dt=K(),Je=!re&&Q-yt>2.5&&!J.busy();if(!Re&&C<=0&&Je&&ht<=0)return;let bt=Re?Je&&Q-Pe>4&&!Te[Re].smooth:Je&&!dt;if(Q-tt<(bt?.03:.007))return;let Ut=Q-tt,Ht=Math.min(.05,Ut);if(tt=Q,ht--,gt++,!bt&&Ut<.12&&Q-ft>2){if(rt+=Ut,++Lt>=(re?24:60)){let Zt=rt/Lt;rt=Lt=0,Zt>(re?.026:.022)?(qt=0,Ct<df.length-1&&O(Ct+1)):Ct&&!re&&Zt<.0175&&++qt>=10&&nt<2&&(nt++,qt=0,O(Ct-1))}}else rt=Lt=0;if(re){let Zt=_t?Xi((Q-Ke)/_t):1,Di=j;j=ny(ie,Ee,Y,at,_t,Zt),Ut>0&&(we=(j-Di)/Ut),Zt>=1?(we=at,qe()):Y&&Zt>.84&&p()}C=Xi(C+(Q-yt>60&&!Re?-Ht/3:Ht*2));let Wt=Ht*C;if(ve+=Wt,!o&&!Re){ut??=Q;let Zt=Dt;Dt=An(.25,2.2,Q-ut),!Zt&&Dt&&J.wave(1.35,[400,300])}Ie(Ht,dt),_e=Xi(_e+Ht/.42*(Re?1:-1)),o&&(_e=Re?1:0);let Bt=Re||vt,lt=Te[Bt],sn=o?6:Math.max(0,Q-Pe);Re&&(P(Bt),lt.small=R(),lt.span=R()?1:.47,lt.tick(o?6:Q,o?9:sn-(lt.arrive||0),o?lt.pose:sn));let{e:Xt,inside:Yt}=me(Ht);Re&&Se(lt),(Re||s.style.opacity)&&(s.style.opacity=Re?1-An(.02,.17,Xt):"",s.style.setProperty("--go",Re?An(0,.22,Xt).toFixed(3):0));let Qt=(Xt-Rs)/.05,en=Re&&!o&&re?Math.exp(-Qt*Qt):0,_n=Re&&!o&&Yt?1-An(0,.1,Xt-Rs):0;St=Re&&!o&&re?Math.max(0,1-Math.abs(Xt-Rs)/.055):0,Be.material.uniforms.tear.value=St,J.u.tear.value.set(St,$.x,$.y),Be.material.uniforms.k.value=en*.38,Be.material.uniforms.rim.value=Yt?_n:1,Be.material.uniforms.asp.value=D/I;let Qn=()=>{en<.004&&_n<.004&&!St||(i.autoClear=!1,i.render(et,T),i.autoClear=!0)};if(J.M.near+=((o||!J.M.on?0:Q-yt<1.6?1:.35)-J.M.near)*(1-Math.exp(-Ht*2.6)),Yt||J.tick(Wt,{calm:1-An(0,.25,Xt),flight:Re?An(.05,.9,Xt/Rs):0,life:o?0:Dt}),Yt){if(x=re?0:o?1:An(.45,1.05,Q-Gt),x){let Zt=R();if(i.setScissor(0,0,Zt?D:D*Dr(1,Dm.wide,x),I),Zt){let Di=I*Dr(1,Dm.tall,x);i.setScissor(0,I-Di,D,Di)}}i.setScissorTest(x>0),i.render(q,T),i.setScissorTest(!1),Qn();return}let Qi=[...new Set(oe.flatMap(Zt=>[Zt.cur,Zt.next]))].filter(Boolean),ei=null,Ds=null;_e<1&&Qi.forEach((Zt,Di)=>{o||(ze[Zt]+=Wt),(o||ht>0||re||(gt+Di)%(Math.max(Qi.length,2)*(Ct?2:1))===0)&&Ge(Zt,Q)}),Re&&(P(Bt),Se(lt),_e<1&&Bt!=="powerlifter"&&lt.tick(o?6:Q,o?9:sn-(lt.arrive||0),o?lt.pose:sn),xe(lt,1-An(.05,.3,Xt)),Xt<.52&&ee(te,W),Ds=[0,.4].map(Zt=>xn(...lt.pre[1]).add(xn(0,Zt,0))),ei=Ds.map(Zt=>Zt.clone().project(W)));let Ln=Re?An(.35,.52,Xt):0;if(Ln>0){let Zt=Pt(Re);new Vt().compose(Zt.pos.clone().add(xn(0,0,ff).applyQuaternion(Zt.q)),Zt.q,sy).multiply(new Vt().makeTranslation(-$e.x,-$e.y,-$e.z)).multiply(T.matrixWorld).decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.copy(T.projectionMatrix),W.projectionMatrixInverse.copy(T.projectionMatrixInverse),W.updateMatrixWorld(!0),ee(ae,W);let ti=$e.clone().project(T),Pa=$e.clone().add(xn(.01,0,0)).project(T).sub(ti).x*100,gf=$e.clone().add(xn(0,.01,0)).project(T).sub(ti).y*100,[Oo,Lm]=Ds.map(Ir=>{let Ii=Ir.clone().project(W);return[$e.x+(Ii.x-ti.x)/Pa,$e.y+(Ii.y-ti.y)/gf]});Ne.forEach(({uniforms:Ir})=>{let Ii=Ir.bb.value,[vf,rh,Fm]=[Ii.x+(ei[0].x+1)/2*Ii.z,Ii.y+(ei[0].y+1)/2*Ii.w,Ii.y+(ei[1].y+1)/2*Ii.w],ah=Fm-rh,oh=Lm[1]-Oo[1],zo=ah**(1-Ln)*oh**Ln,Af=Ii.z/Ii.w/pf;Ir.a.value.set(vf,rh,...Oo),Ir.b.value.set(Dr(vf,Oo[0],Ln),Dr(rh,Oo[1],Ln),Pa*$.x/2,gf*$.y/2),Ir.f.value.set(ah/zo*Af**Ln,ah/zo,oh/zo*Af**(Ln-1),oh/zo)})}else Ne.forEach(({uniforms:Zt})=>{Zt.a.value.set(0,0,0,0),Zt.b.value.set(0,0,0,0),Zt.f.value.set(1,1,1,1)});Ne.forEach(({uniforms:Zt},Di)=>{let ti=oe[Di];Zt.A.value=ge[ti.cur].texture,Zt.B.value=ge[ti.next||ti.cur].texture,Zt.mixv.value=ti.k,Zt.on.value=ti.on,Zt.gain.value=o?ti.on:An(.15,.8,Re?1:Dt),Zt.ex.value.set(Ze[ti.cur],Ze[Re||ti.next||ti.cur]);{let Pa=ut===null?-1:Q-ut-1.05-Di*.1;Zt.gleam.value=o||Re||Pa<0?-9:-.25+Pa%13/.72}Zt.go.value=_e,Zt.thru.value=Ln,Zt.flown.value=An(.1,.5,Xt),Zt.shift.value.x=(Di?-.03:.03)*(1-An(.05,.3,Xt))});let Bm=An(.24,.56,Xt);J.u.smear.value.set(($e.x-ls)/er,$e.y/2+.5,re?Math.min(.16,Math.abs(we)*Bm*.13):0),J.dust($.y/2/Math.tan(T.fov*Math.PI/360)),i.render(He,T),Qn()}function U(){D=t.clientWidth||innerWidth,I=t.clientHeight||innerHeight;let X=Math.min(devicePixelRatio,ay,Math.sqrt(oy/(D*I)));V=Math.max(Math.min(X,.75),X*df[Ct]),i.setPixelRatio(V),i.setSize(D,I,!1),i.getDrawingBufferSize($),Ue();let re=(R()?Math.min(D/1.22,I*.3447):I*.3984)*V,Q=Math.round(Xi(re*.24*2.2,160,600));for(let dt of Ca)ge[dt].setSize(Q,Math.round(Q/pf));Ne.forEach(dt=>dt.uniforms.res.value.copy($)),ke()}U();let H=X=>{let re=Math.tan(35*Math.PI/360)*mt.z,Q=t.getBoundingClientRect();return new Oe(mt.x+((X.clientX-Q.left)/D*2-1)*re*D/I,mt.y-((X.clientY-Q.top)/I*2-1)*re)},Ce=X=>{let re=Fe.findIndex(Q=>{let dt=!1;for(let Je=0,bt=Q.length-1;Je<Q.length;bt=Je++)Q[Je].y>X.y!=Q[bt].y>X.y&&X.x<(Q[bt].x-Q[Je].x)*(X.y-Q[Je].y)/(Q[bt].y-Q[Je].y)+Q[Je].x&&(dt=!dt);return dt});return re<0?null:re},it=X=>oe[X].next||oe[X].cur,Le=X=>{if(X===pe)return;pe=X,s.style.cursor=X===null?"":"pointer";let re=X===null?null:it(X);r.forEach(Q=>{let dt=Q.dataset.area===re;dt!==Q.classList.contains("wake")&&(Q.classList.toggle("wake",dt),Q.dispatchEvent(new CustomEvent("lens",{detail:dt})))}),ke()};if(u(s,"click",X=>{if(Re||j!==Y||X.target.closest("a"))return;let re=H(X),Q=Ce(re);if(Q!==null){let dt=it(Q);Le(null),location.hash=dt}else o||(J.wave(.8,[(re.x-ls)*Ps,(1-re.y)*Ps]),ke())}),r.forEach(X=>{let re=X.dataset.area,Q=()=>{X.matches(":focus-visible")&&(ce=re),ke()};u(X,"pointerenter",()=>{wt=re,ke()}),u(X,"pointerleave",()=>{wt===re&&(wt=null),ke()}),u(X,"focus",Q),u(X,"blur",()=>{ce===re&&(ce=null),ke()}),l&&X.matches(":hover")&&(wt=re),X===document.activeElement&&Q()}),l){let X=null;u(window,"pointermove",re=>{if(Re||j!==Y)X=null,Le(null);else{let Q=H(re),dt=J.M,Je=re.target.closest?.("a");Le(Je?null:Ce(Q)),X&&!o&&(dt.vx=Xi(dt.vx+(Q.x-X.x)*5,-1.4,1.4),dt.vy=Xi(dt.vy+(Q.y-X.y)*-5,-1.4,1.4)),X=Q,dt.on=!Je,dt.x=(Q.x-ls)*Ps,dt.y=(1-Q.y)*Ps}o||(st.x=re.clientX/innerWidth*2-1,st.y=re.clientY/innerHeight*2-1,yt=cs())}),u(document.documentElement,"pointerleave",()=>{X=null,st.x=st.y=0,J.M.on=!1,Le(null)})}let B=async(X,...re)=>{i.setRenderTarget(X);let Q=re.map(dt=>i.compileAsync(dt,T));if(i.setRenderTarget(null),await Promise.all(Q),f)throw new Error("WebGL context lost while compiling")},Z=()=>B(null,He,et),he=()=>B(ge.engineer,q),Ae=()=>B(null,q),fe=!1;h?await Ae():(await Z(),await he());let Ve=(async()=>{h?(await Z(),await he()):await Ae(),fe=!0})().catch(()=>{});ue(),k(),g=!0;let We=()=>new Promise(X=>(window.requestIdleCallback||(re=>setTimeout(re,60)))(X)),ot=Te.powerlifter;return(async()=>{await We();let X={};await Promise.all(ot.later.map(async re=>{X[re]=await E(re)}));for(let re in X){do await We();while(j!==Y&&!f);if(f)return;i.initTexture(X[re])}ot.arrived(X),await he(),await Ae(),z=!0,ze.powerlifter=0,ke()})().catch(X=>console.warn("The gym story is off:",X?.message||"a picture did not load")),pt}export{kS as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
