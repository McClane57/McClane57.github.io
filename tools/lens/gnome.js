// A gnome on a snowboard, built from simple solids and merged into one geometry. He rides along +x, stands sideways, and looks where he goes.
// Colours are per vertex; `tint` marks the parts that take the colour of the rider. `limb` says what a vertex belongs to, so the shader below can bend him:
// x: 0 on the board, 1 from the hips up, the legs in between; y: the head; z: the arm, 1 front, -1 back; w: the hat.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const CREAM=0xFFF3E2, SKIN=0xF2B08C, NOSE=0xE8806A, DARK=0x2A1E2C, LENS=0xFF9A2E;
export function part(geo,color,{tint=0,at=[0,0,0],rot=[0,0,0],scale=[1,1,1],yaw=0}={}){
  const g=geo.index?geo.toNonIndexed():geo, m=new T.Matrix4().compose(new T.Vector3(...at),new T.Quaternion().setFromEuler(new T.Euler(...rot)),new T.Vector3(...scale)); g.applyMatrix4(m); if(yaw) g.applyMatrix4(new T.Matrix4().makeRotationY(yaw));
  const n=g.attributes.position.count, c=new T.Color(color); g.deleteAttribute('uv'); g.setAttribute('color',new T.Float32BufferAttribute(Float32Array.from({length:n*3},(_,i)=>[c.r,c.g,c.b][i%3]),3)); g.setAttribute('tint',new T.Float32BufferAttribute(new Float32Array(n).fill(tint),1)); return g; }
export const ball=(r,w=22,h=16)=>new T.SphereGeometry(r,w,h), lathe=p=>new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),28), limb=(a,b,r)=>new T.TubeGeometry(new T.LineCurve3(new T.Vector3(...a),new T.Vector3(...b)),1,r,12);
function board(){ const L=.50,W=.115,s=new T.Shape(); s.absellipse(L-W,0,W,W,-Math.PI/2,Math.PI/2); s.absellipse(-L+W,0,W,W,Math.PI/2,Math.PI*1.5);
  const g=new T.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelSize:.010,bevelThickness:.008,bevelSegments:2,curveSegments:14,steps:1}); g.rotateX(-Math.PI/2);
  const p=g.attributes.position; for(let i=0;i<p.count;i++) p.setY(i,p.getY(i)+1.5*Math.max(0,Math.abs(p.getX(i))-.30)**2); g.computeVertexNormals(); return g; }
const bone=(g,x=1,y=0,z=0,w=0)=>{ const p=g.attributes.position, a=new Float32Array(p.count*4); for(let i=0;i<p.count;i++) a.set([typeof x==='function'?x(p.getY(i)):x,y,z,w],i*4); g.setAttribute('limb',new T.Float32BufferAttribute(a,4)); return g; };
const leg=(a,b,r)=>new T.TubeGeometry(new T.LineCurve3(new T.Vector3(...a),new T.Vector3(...b)),6,r,8);
function hat(long){ // a tall cone whose tip falls back
  const path=new T.CatmullRomCurve3([[0,0,0],[0,.13,-.012],[0,.27*long,-.05],[0,.385*long,-.125*long],[0,.44*long,-.225*long]].map(a=>new T.Vector3(...a))), g=new T.TubeGeometry(path,18,1,16), p=g.attributes.position, c=new T.Vector3();
  for(let j=0;j<=18;j++){ const u=j/18; path.getPointAt(u,c); const r=.146*Math.pow(1-u,.80)+.012; for(let i=0;i<=16;i++){ const k=j*17+i; p.setXYZ(k,c.x+(p.getX(k)-c.x)*r,c.y+(p.getY(k)-c.y)*r,c.z+(p.getZ(k)-c.z)*r); } } g.computeVertexNormals(); return [g,[c.x,c.y+.735,c.z]]; }
const BODY=.5, HEAD=1.02;
// left: which shoulder goes first; the rest is what makes him himself
export function gnome({left=false,belly=1,long=1,beard=1,braid=false,eyes=false,pack=false,mitt=1,lens=LENS}={}){
  const b=(g,c,o={})=>part(g,c,{yaw:BODY,...o}), h=(g,c,o={},w=0)=>bone(part(g,c,{yaw:HEAD,...o}),1,1,0,w), [cone,tip]=hat(long), s2=(x=11,y=8)=>[x,y];
  const g=mergeGeometries([
    bone(part(board(),CREAM,{tint:.82,at:[0,.012,0]}),0),
    ...[-.17,.17].flatMap(x=>[bone(part(ball(.075,...s2()),DARK,{at:[x,.085,.012],scale:[.95,.78,1.45]}),0),bone(part(new T.BoxGeometry(.035,.02,.17),lens,{at:[x,.105,.02]}),0),bone(part(leg([x,.11,0],[x*.55,.27,0],.066),DARK),y=>T.MathUtils.smoothstep(y,.10,.27))]),
    bone(b(lathe([[0,.20],[.13,.205],[.195,.25],[.212,.32],[.195,.41],[.15,.50],[.09,.56],[0,.575]]),CREAM,{tint:1,scale:[belly,1,belly]})),
    bone(b(new T.TorusGeometry(.206*belly,.022,6,24),DARK,{rot:[Math.PI/2,0,0],at:[0,.315,0]})), bone(b(new T.BoxGeometry(.07,.06,.03),LENS,{at:[0,.315,.215*belly]})),
    ...pack?[bone(b(ball(1,...s2()),0x7A3B22,{at:[0,.40,-.21],scale:[.13,.15,.09]})),bone(b(ball(1,...s2()),0xE9C08A,{at:[0,.50,-.22],scale:[.12,.045,.05]}))]:[],
    ...[-1,1].flatMap(s=>[bone(b(leg([s*.15,.47,0],[s*.33,.43,.06],.056),CREAM,{tint:1}),1,0,s),bone(b(ball(.056,...s2()),CREAM,{tint:1,at:[s*.33,.43,.06]}),1,0,s),bone(b(ball(.066*mitt,...s2()),CREAM,{at:[s*.385,.425,.08]}),1,0,s)]),
    h(ball(.145,16,12),SKIN,{at:[0,.64,.01]}),
    h(ball(1,18,12),CREAM,{at:[0,.545,.092],scale:[.135,.175*Math.sqrt(beard),.088]}), ...braid?[0,1,2].map(i=>h(ball(.052-.009*i,...s2()),i%2?0xFFE2C0:CREAM,{at:[0,.425-.062*i,.150-.004*i]})):[h(ball(1,14,10),CREAM,{at:[0,.545-.115*beard,.135],scale:[.075,.12*beard,.05],rot:[-.25,0,0]})], ...[-1,1].map(s=>h(ball(1,...s2()),CREAM,{at:[s*.055,.607,.150],scale:[.066,.030,.035],rot:[0,0,-s*.35]})),
    h(ball(.048,...s2()),NOSE,{at:[0,.640,.172]}),
    ...eyes?[-1,1].flatMap(s=>[h(ball(.040,...s2()),0xFFFFFF,{at:[s*.052,.692,.128]}),h(ball(.017,10,8),DARK,{at:[s*.050,.690,.164]})]):[h(ball(1,16,10),DARK,{at:[0,.692,.052],scale:[.138,.050,.112]}),h(ball(1,16,10),lens,{at:[0,.692,.082],scale:[.108,.036,.094]})],
    h(new T.TorusGeometry(.152,.040,9,22),CREAM,{rot:[Math.PI/2-.10,0,0],at:[0,.742,0]}), h(cone,CREAM,{tint:1,at:[0,.735,0]},1), h(ball(.040,...s2()),CREAM,{at:[tip[0],tip[1]+.003,tip[2]-.007]},1),
    bone(b(new T.TorusGeometry(.115,.036,8,18),CREAM,{tint:.35,rot:[Math.PI/2+.12,0,0],at:[0,.545,.005]})), // the scarf around the neck; its tail is a cloth of its own
  ]);
  if(left){ g.scale(1,1,-1); const i=g.attributes; for(const n of Object.keys(i)){ const a=i[n], z=a.itemSize; for(let t=0;t<a.count;t+=3) for(let q=0;q<z;q++){ const A=a.array, u=(t+1)*z+q, w=(t+2)*z+q, s=A[u]; A[u]=A[w]; A[w]=s; } } }
  return g;
}
// How he rides. The board rolls on the edge that is in the snow; from the hips up he balances along `up`, the direction gravity seems to have in the turn
// (his real acceleration plus g), and the knees take the difference. pose: edge angle, crouch, turn of the shoulders, turn of the head; arms: lift front, lift back, swing front, swing back.
export const RIDE=`attribute vec3 color;attribute float tint;attribute vec4 limb;uniform vec3 up,tip;uniform vec4 pose,arms;uniform float side,nod;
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
    p=mix(a,d+e,w); n=normalize(mix(na,nd,w)); }`;
const SKINFRAG=`varying vec3 k,n,w;varying float day;uniform float show;uniform vec4 pt;void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=SUN; if(!gl_FrontFacing) N=-N; float d=dot(N,L)*.5+.5, r=pow(1.-max(0.,dot(N,V)),3.), s=smoothstep(.30,.86,d)*(.35+.65*day);
    vec3 c=k*mix(vec3(.40,.24,.46),vec3(1.26,1.09,.94),s); c+=k*vec3(.34,.18,.28)*max(0.,-N.y)*.8; c+=vec3(1.,.62,.46)*r*(.12+.55*day)*smoothstep(.35,.85,d); c+=vec3(.34,.30,.26)*day*pow(max(0.,dot(reflect(-L,N),V)),28.);
    vec3 g=pt.xyz-w; float a=dot(g,g); c+=(k*.8+.2)*vec3(1.,.10,.36)*pt.w*max(0.,dot(N,g)/sqrt(a)+.35)*1.3/(1.+a*.10); gl_FragColor=vec4(c,show); }`;
// env: the light of the scene that every material here shares (see worlds.js); LIGHT: its shader text
export function gnomeSkin(color,left,env,LIGHT,frag){ const own={c:{value:new T.Color(color)},up:{value:new T.Vector3(0,1,0)},tip:{value:new T.Vector3()},pose:{value:new T.Vector4()},arms:{value:new T.Vector4()},side:{value:left?-1:1},nod:{value:0},show:{value:1},foot:{value:new T.Vector3()},flat_:{value:new T.Vector3(0,1,0)}}, uniforms={...env,...own};
  return {uniforms:own,
    skin:new T.ShaderMaterial({transparent:true,uniforms,vertexShader:`${LIGHT}${RIDE}uniform vec3 c;varying vec3 k,n,w;varying float day;void main(){vec3 p,m;ride(p,m);k=mix(color,c,tint);n=normalize(mat3(modelMatrix)*m);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:frag(LIGHT+SKINFRAG)}),
    // the same body pressed flat along the sun's rays. The darker of the two colours wins, so parts of it that lie over each other do not add up
    shade:new T.ShaderMaterial({...DARKER,uniforms,vertexShader:`${LIGHT}${RIDE}uniform vec3 foot,flat_;varying vec3 w;varying float up_;void main(){vec3 p,m;ride(p,m);vec3 q=(modelMatrix*vec4(p,1.)).xyz;up_=dot(q-foot,flat_);w=q-SUN*(up_/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:frag(LIGHT+`varying vec3 w;varying float up_;uniform float show;void main(){gl_FragColor=vec4(mix(vec3(1.),dark(w),show*(1.-smoothstep(1.,6.5,up_)*.45)),1.);}`)}) }; }
export const DARKER={blending:T.CustomBlending,blendEquation:T.MinEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,depthTest:false,depthWrite:false,transparent:true,side:T.DoubleSide};
export const clothSkin=(env,LIGHT,frag)=>new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{...env,show:{value:1}},vertexShader:`${LIGHT}attribute vec3 color;varying vec3 k,n,w;varying float day;void main(){k=color;n=normal;w=position;day=sunlit(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:frag(LIGHT+SKINFRAG)});
