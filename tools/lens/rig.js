// The deadlift: one skeleton for all its drawings. They were made one by one, so a knee or an elbow lands a little differently in each of them, and shown in turn they make the body wander.
// Here every joint has one smooth path as a function of the bar's height. The two drawings nearest to that height are moved onto the skeleton and cross-faded.
// Limbs keep the lengths they have in the drawings; the bar and the plates move as rigid pieces. Numbers are pixels of the 1152x864 sheet (src/rig.py in the drafts fits the paths).
import * as T from 'three';
import { FLOW } from './flow.js';
const mix=(a,b,u)=>a+(b-a)*u, sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};

// Bench press, seen from the foot end of the bench, as the main camera of a meet sees it: the lift lies in the plane of the picture. On the chest the upper arms are drawn at about 45 degrees to the torso. Nothing bends: the fist stays on the bar, and the forearm and the upper arm are straight pieces on joints.
// Elbows kept at 45 degrees point a little towards us halfway, so there the upper arm is seen up to 24 % shorter; at the top and on the chest it has its full length.
// For the height y of the bar: where the joints of the left arm are (pixels of the sheet, x from its middle), how far each piece is turned from the way it was drawn, and the length of the upper arm. The right arm is the mirror image.
const HAND=-200, SHO=[-106,367], WRIST=[-5,30.8], FORE=[-6.2,-91.3], UPPER=[-7.5,133.2], LF=Math.hypot(...FORE), LONG=Math.hypot(...UPPER);
export const TOP=132, CHEST=342; // at the top the elbow is 6 degrees short of straight: closer to straight, it snaps
// sink: how far the shoulders go down into the pad, in pixels
export function press(y,sink=0){ const SHOULDER=[SHO[0],SHO[1]+sink]; let fist=0, fore=0, wrist, elbow, upper; const near=1-.24*Math.sin(Math.PI*Math.min(1,Math.max(0,(y-TOP)/(CHEST-TOP)))), LU=LONG*near;
  for(let i=0;i<24;i++){ fist=fore/2; const c=Math.cos(fist), s=Math.sin(fist); wrist=[HAND+c*WRIST[0]-s*WRIST[1],y+s*WRIST[0]+c*WRIST[1]]; // the wrist takes half of the forearm's lean, the wrap covers the joint
    const dx=SHOULDER[0]-wrist[0], dy=SHOULDER[1]-wrist[1], d=Math.min(Math.hypot(dx,dy),LF+LU-.01), a=Math.atan2(dy,dx)+Math.acos((LF*LF+d*d-LU*LU)/(2*LF*d)); elbow=[wrist[0]+LF*Math.cos(a),wrist[1]+LF*Math.sin(a)];
    fore+=.6*(a-Math.atan2(-FORE[1],-FORE[0])-fore); }
  upper=Math.atan2(elbow[1]-SHOULDER[1],elbow[0]-SHOULDER[0])-Math.atan2(UPPER[1],UPPER[0]);
  return {'bench-fist':[HAND,y,fist],'bench-fore':[...elbow,fore],'bench-upper':[...SHOULDER,upper,near]}; }
// The steel. A lift is written as the speed of the hands over time: leaving the chest or the floor, the slow part where it is hardest, the way out of it, the lockout. The plates are a mass on a spring (the bar), so they come late, hang lower and ring on.
export const curve=(...k)=>t=>{ let i=0; while(i<k.length-1&&t>=k[i+1][0]) i++; return t<=k[0][0]||i===k.length-1?k[i][1]:mix(k[i][1],k[i+1][1],sm(k[i][0],k[i+1][0],t)); };
const RATE=240, track=f=>t=>{ const x=Math.min(f.length-1.001,Math.max(0,t*RATE)), i=x|0; return mix(f[i],f[i+1],x-i); };
export function ride(...k){ const v=curve(...k), n=Math.ceil(k.at(-1)[0]*RATE)+1, f=new Float32Array(n); for(let i=1;i<n;i++) f[i]=f[i-1]+v((i-.5)/RATE); return track(f.map(x=>x/f[n-1])); } // 0..1 of the way
// hand: height of the hands (pixels of the sheet, down is positive); g: gravity in the same pixels; hz, damp: how the loaded bar swings; floor: where the plates stand, back: how much of the speed they keep when they land.
// Gives how far the plates hang below the line of the hands, how high they are above the floor, and the landings
export function swing(hand,T,{g,hz,damp,floor=1e9,back=0}){ const n=Math.ceil(T*RATE)+2, w=2*Math.PI*hz, drop=new Float32Array(n), lift=new Float32Array(n), hits=[], dt=1/RATE/4; let y=Math.min(floor,hand(0)+g/w/w), v=0, h0=hand(0);
  for(let i=0;i<n;i++){ drop[i]=y-hand(i/RATE); lift[i]=floor-y; for(let j=1;j<=4;j++){ const h=hand(i/RATE+j*dt), vh=(h-h0)/dt; h0=h; v+=(g-w*w*(y-h)-2*damp*w*(v-vh))*dt; y+=v*dt; if(y>floor){ y=floor; if(v>45){ hits.push([i/RATE,v]); v*=-back; } else v=0; } } }
  return {drop:track(drop),lift:track(lift),hits}; }

// shapes say which joints a piece of the drawing follows: joint, joint, radius, weight; a fifth number makes it an upright ellipse (joint, -, width, weight, height)
// Sumo: only the athlete's body is led by the skeleton; his straight arms, the bar with its plates and the two hands are rigid pieces in front of him. The torso, hips and knees; the feet stay where they are.
const sumo=(h,p)=>[[452,h],[1051,h],[516,h],[955,h],...p,[598,764],[869,764],[575,812],[888,812]];
// He starts with his chest over the bar and stands up: while he leans, his shoulders are up to 18 px lower above the bar (dip) and the head is close to them.
export const dip=h=>18*(1-sm(.3,1,(734.8-h)/208.4));
const sumoPath=h=>{ const v=(734.8-h)/208.4, s=h-254+dip(h), hip=585-72*v-52*v*v; return sumo(h,[[633,h-40],[833,h-40],[641,h-144],[829.5,h-144],[665.5,s],[807,s],[738,s-40-37*v],[687.5,hip],[778,hip],[607+33*v*v,625-11*v*v],[861-38*v*v,625-11*v*v]]); };
const S=(h,...p)=>[h,sumo(h,[[p[0],h-40],[p[1],h-40],...p.slice(2)])];
export const LIFTS={
  sumo:{keys:[S(734.8,652,806,[653,578],[810,593],[667,490],[798,490],[732,447],[683,588],[774,589],[609,627],[856,626]),
      S(693.2,652,806,[654,548],[811,550],[667,454],[800,454],[737,415],[689,551],[779,552],[607,625],[862,628]),
      S(650.4,632,836,[640,507],[829,507],[665,413],[808,413],[737,359],[685,541],[786,542],[597,627],[870,624]),
      S(610,633,833,[641,469],[829,468],[666,367],[807,367],[737,306],[687,524],[782,525],[600,632],[863,634]),
      S(565.2,634,832,[641,421],[830,421],[664,317],[808,317],[737,251],[686,483],[785,484],[618,610],[849,611]),
      S(549.2,635,832,[642,409],[829,408],[665,298],[809,299],[737,229],[685,476],[785,477],[624,609],[845,609]),
      S(526.4,636,832,[643,384],[828,385],[665,271],[808,271],[737,192],[685,461],[784,462],[636,610],[829,611])], path:sumoPath,fade:[.25,.75],end:[.4,.8], // end: at the top his face lets go only when he is locked out
   
    flow:FLOW.sumo,feet:764,shapes:[[8,8,46,8,50],[9,9,46,8,50],[10,10,52,8],[8,9,24,5],[8,11,20,3],[9,12,20,3],[11,12,30,4],[11,13,28,5],[12,14,28,5],[13,15,24,6],[14,16,24,6],[15,17,32,30],[16,18,32,30]]}};

// At height h, between drawings k and k+1: where a point of the posed figure lies in each of the two, as offsets from (x,y)
export function bend({keys,path,shapes},h,k){ const J=path(h), Ja=keys[k][1], Jb=keys[k+1][1];
  const sh=shapes.map(([i,j,r,w,ry])=>{ const a=J[i], b=ry?a:J[j], d=q=>[J[q],Ja[q],Jb[q]], [ji,ai,bi]=d(i), [jj,aj,bj]=d(ry?i:j); return [a[0],a[1],b[0]-a[0],b[1]-a[1],r,w,ry||0,ai[0]-ji[0],ai[1]-ji[1],aj[0]-jj[0],aj[1]-jj[1],bi[0]-ji[0],bi[1]-ji[1],bj[0]-jj[0],bj[1]-jj[1]]; });
  return (x,y)=>{ let W=0,ax=0,ay=0,bx=0,by=0;
    for(const s of sh){ const dx=x-s[0], dy=y-s[1]; let t=0,d; if(s[6]){ const e=Math.hypot(dx/s[4],dy/s[6]); d=e<=1?0:(e-1)*Math.min(s[4],s[6]); } else { const L=s[2]*s[2]+s[3]*s[3]; t=L?Math.min(1,Math.max(0,(dx*s[2]+dy*s[3])/L)):0; d=Math.max(0,Math.hypot(dx-t*s[2],dy-t*s[3])-s[4]); }
      const w=s[5]/(d*d+40); W+=w; ax+=w*mix(s[7],s[9],t); ay+=w*mix(s[8],s[10],t); bx+=w*mix(s[11],s[13],t); by+=w*mix(s[12],s[14],t); }
    return [ax/W,ay/W,bx/W,by/W]; }; }

// What the skeleton leaves unaligned between two neighbouring drawings (the outline of the thighs, the shorts, the belt): a field of small shifts, so that the shape flows instead of being swapped.
function field({box:[x0,y0],step,w,h,data}){ const s=atob(data), d=Int8Array.from(s,c=>c.charCodeAt(0)); return (k,x,y,o)=>{ const u=Math.min(w-1.001,Math.max(0,(x-x0)/step)), v=Math.min(h-1.001,Math.max(0,(y-y0)/step)), i=u|0, j=v|0, a=u-i, b=v-j, q=2*(k*w*h+j*w+i), l=2*w;
  for(const c of [0,1]) o[c]=mix(mix(d[q+c],d[q+c+2],a),mix(d[q+l+c],d[q+l+c+2],a),b)/4; return o; }; }

// The mesh of one lift. tex: its drawings in the order of keys; boxes: their left, top, right, bottom on the sheet; at: sheet pixel to metres
export function puppet(lift,tex,boxes,at,frag,skin,nx=52,ny=44){
  const {keys,flow,feet,order=2.1,fade=[.3,.7],end}=lift, x0=Math.min(...boxes.map(b=>b[0]))-16, y0=Math.min(...boxes.map(b=>b[1]))-16, x1=Math.max(...boxes.map(b=>b[2]))+24, y1=Math.max(...boxes.map(b=>b[3]))+6;
  const geo=new T.PlaneGeometry(1,1,nx,ny), p=geo.attributes.position, n=p.count, X=new Float32Array(n), Y=new Float32Array(n), A=new Float32Array(n*2), B=new Float32Array(n*2);
  for(let i=0;i<n;i++){ X[i]=mix(x0,x1,p.getX(i)+.5); Y[i]=mix(y0,y1,.5-p.getY(i)); p.setXYZ(i,...at(X[i],Y[i]),0); }
  geo.setAttribute('ua',new T.BufferAttribute(A,2)).setAttribute('ub',new T.BufferAttribute(B,2));
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:null},b:{value:null},m:{value:0},...skin.uniforms},vertexShader:'attribute vec2 ua,ub;varying vec2 p,q,w;void main(){p=ua;q=ub;w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:frag(skin.glsl+`varying vec2 p,q,w;uniform sampler2D a,b;uniform float m;vec4 s(sampler2D t,vec2 u){ vec4 c=texture2D(t,u); c.a*=step(0.,min(min(u.x,u.y),min(1.-u.x,1.-u.y))); return vec4(c.rgb*c.a,c.a); } void main(){ vec4 c=mix(s(a,p),s(b,q),m); if(c.a<.01)discard; vec2 e=2./vec2(textureSize(a,0)); vec4 n=mix(s(a,p+e)+s(a,p-e)+s(a,p+vec2(e.x,-e.y))+s(a,p-vec2(e.x,-e.y)),s(b,q+e)+s(b,q-e)+s(b,q+vec2(e.x,-e.y))+s(b,q-vec2(e.x,-e.y)),m); gl_FragColor=vec4(alive(c.rgb/c.a,n.rgb/max(.01,n.a),w),c.a); }`)});
  const mesh=new T.Mesh(geo,mat); mesh.frustumCulled=false; mesh.renderOrder=order; let last=null; mesh.other={}; // other: drawings that take the place of some of tex, on the way down
  // the field was measured halfway between the two drawings: it travels with the bar, and fades out towards feet that stand still
  const shift=flow?.data&&field(flow), o=[0,0];
  mesh.pose=(h,down)=>{ const id=h+(down?1e4:0), pic=i=>down&&mesh.other[i]||tex[i]; if(id===last) return; last=id; let k=0; while(k<keys.length-2&&(h-keys[k+1][0])*(keys[1][0]-keys[0][0])>0) k++;
    const bA=boxes[k], bB=boxes[k+1], f=bend(lift,h,k), u=(h-keys[k][0])/(keys[k+1][0]-keys[k][0]), off=h-(keys[k][0]+keys[k+1][0])/2; mat.uniforms.a.value=pic(k); mat.uniforms.b.value=pic(k+1); mat.uniforms.m.value=sm(...(k===keys.length-2&&end||fade),u);
    for(let i=0;i<n;i++){ const x=X[i], y=Y[i], [ax,ay,bx,by]=f(x,y); if(shift) shift(k,x,y-off*(feet?Math.min(1,Math.max(0,(feet-y)/214)):1),o);
      const p0=u*o[0], p1=u*o[1], q0=(1-u)*o[0], q1=(1-u)*o[1]; A[i*2]=(x+ax-p0-bA[0])/(bA[2]-bA[0]); A[i*2+1]=1-(y+ay-p1-bA[1])/(bA[3]-bA[1]); B[i*2]=(x+bx+q0-bB[0])/(bB[2]-bB[0]); B[i*2+1]=1-(y+by+q1-bB[1])/(bB[3]-bB[1]); }
    geo.attributes.ua.needsUpdate=geo.attributes.ub.needsUpdate=true; };
  return mesh; }
