// A gnome on a snowboard, built from simple solids and merged into one geometry. He rides along +x, stands sideways, and looks where he goes.
// Colours are per vertex; `tint` marks the parts that take the colour of the rider. `sway` bends the hat and the beard.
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
function hat(){ // a tall cone whose tip falls back
  const path=new T.CatmullRomCurve3([[0,0,0],[0,.13,-.012],[0,.27,-.05],[0,.385,-.125],[0,.44,-.225]].map(a=>new T.Vector3(...a))), g=new T.TubeGeometry(path,26,1,24), p=g.attributes.position, c=new T.Vector3();
  for(let j=0;j<=26;j++){ const u=j/26; path.getPointAt(u,c); const r=.146*Math.pow(1-u,.80)+.012; for(let i=0;i<=24;i++){ const k=j*25+i; p.setXYZ(k,c.x+(p.getX(k)-c.x)*r,c.y+(p.getY(k)-c.y)*r,c.z+(p.getZ(k)-c.z)*r); } } g.computeVertexNormals(); return g; }
export function gnome(left){ // left: which shoulder goes first
  const BODY=.5, HEAD=1.02, b=(g,c,o={})=>part(g,c,{yaw:BODY,...o}), h=(g,c,o={})=>part(g,c,{yaw:HEAD,...o});
  const g=mergeGeometries([
    part(board(),CREAM,{tint:.82,at:[0,.012,0]}),
    ...[-.17,.17].flatMap(x=>[part(ball(.075),DARK,{at:[x,.085,.012],scale:[.95,.78,1.45]}),part(limb([x,.11,0],[x*.55,.26,0],.066),DARK)]),
    b(lathe([[0,.20],[.13,.205],[.195,.25],[.212,.32],[.195,.41],[.15,.50],[.09,.56],[0,.575]]),CREAM,{tint:1}),
    b(new T.TorusGeometry(.206,.022,10,30),DARK,{rot:[Math.PI/2,0,0],at:[0,.315,0]}), b(new T.BoxGeometry(.07,.06,.03),LENS,{at:[0,.315,.215]}),
    ...[-1,1].flatMap(s=>[b(limb([s*.15,.47,0],[s*.33,.43,.06],.056),CREAM,{tint:1}),b(ball(.056),CREAM,{tint:1,at:[s*.33,.43,.06]}),b(ball(.066),CREAM,{at:[s*.385,.425,.08]})]),
    h(ball(.145),SKIN,{at:[0,.64,.01]}),
    h(ball(1),CREAM,{at:[0,.545,.092],scale:[.135,.175,.088]}), h(ball(1),CREAM,{at:[0,.43,.135],scale:[.075,.12,.05],rot:[-.25,0,0]}), ...[-1,1].map(s=>h(ball(1),CREAM,{at:[s*.055,.607,.150],scale:[.066,.030,.035],rot:[0,0,-s*.35]})),
    h(ball(.048),NOSE,{at:[0,.640,.172]}),
    h(ball(1),DARK,{at:[0,.692,.052],scale:[.138,.050,.112]}), h(ball(1),LENS,{at:[0,.692,.082],scale:[.108,.036,.094]}),
    h(new T.TorusGeometry(.152,.040,14,36),CREAM,{rot:[Math.PI/2-.10,0,0],at:[0,.742,0]}), h(hat(),CREAM,{tint:1,at:[0,.735,0]}), h(ball(.040),CREAM,{at:[0,1.178,-.232]}),
  ]);
  if(left){ g.scale(1,1,-1); const i=g.attributes; for(const n of Object.keys(i)){ const a=i[n], z=a.itemSize; for(let t=0;t<a.count;t+=3) for(let q=0;q<z;q++){ const A=a.array, u=(t+1)*z+q, w=(t+2)*z+q, s=A[u]; A[u]=A[w]; A[w]=s; } } g.computeVertexNormals(); }
  return g;
}
export const gnomeSkin=(color,frag)=>new T.ShaderMaterial({transparent:true,uniforms:{c:{value:new T.Color(color)},sway:{value:new T.Vector2()},show:{value:1}},
  vertexShader:`attribute vec3 color;attribute float tint;uniform vec3 c;uniform vec2 sway;varying vec3 k,n,w;
    void main(){ k=mix(color,c,tint); vec3 p=position; float b=max(0.,p.y-.76); p.xz+=sway*b*b*2.6; n=normalize(mat3(modelMatrix)*normal); vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }`,
  fragmentShader:frag(`varying vec3 k,n,w; uniform float show; void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=normalize(vec3(.70,.55,.50)); float d=dot(N,L)*.5+.5, r=pow(1.-max(0.,dot(N,V)),3.);
    vec3 c=k*mix(vec3(.40,.24,.46),vec3(1.22,1.08,.96),smoothstep(.22,.86,d)); c+=k*vec3(.30,.16,.24)*max(0.,-N.y)*.8; c+=vec3(1.,.62,.52)*r*.34*smoothstep(.3,.8,d); c+=vec3(.30)*pow(max(0.,dot(reflect(-L,N),V)),28.); gl_FragColor=vec4(c,show); }`)});
