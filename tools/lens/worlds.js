// The three destinations. A generated figure of Dmitry, made from his portrait, stands at the origin; the room is a generated picture projected onto real geometry, so the camera can move in it.
import * as T from 'three';
import { run, M, D } from './async.js';
export const C={cyan:0x2EA6E6,pink:0xF0357F,navy:0x14233B,paper:0xF0E6CE,card:0xFBF4E1,brass:0xC6902C,iron:0x15120D,ink:0x1B1712};
const rnd=(()=>{let s=11;return(a=0,b=1)=>{s=(s*16807)%2147483647;return a+(b-a)*(s/2147483647);};})();
const frag=s=>s.replace(/}\s*$/,'\n#include <colorspace_fragment>\n}');

// Projects a picture from the viewpoint it was drawn from: f = focal length / image height, hy = horizon height in the image (0 bottom, 1 top).
function projector(tex,{src,f,hy,far}){ tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;
  return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{map:{value:tex},src:{value:new T.Vector3(...src)},f:{value:f},hy:{value:hy},asp:{value:tex.image.width/tex.image.height},far:{value:new T.Color(far)},gain:{value:1}},
    vertexShader:'attribute float along;varying vec3 w;varying float al;void main(){al=along;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:frag(`varying vec3 w;varying float al;uniform sampler2D map;uniform vec3 src,far;uniform float f,hy,asp,gain;
    void main(){ vec3 d=w-src; float z=-d.z;
      // closer than the picture reaches: mirror in world space, so floor boards and racks run on straight
      if(al>.5){ float e=f*max(abs(d.y)/(d.y<0.?hy:1.-hy),abs(d.x)/(.5*asp)); if(z<e) z=2.*e-z; }
      z=max(.35,z); vec2 uv=vec2(.5+d.x/z*f/asp,hy+d.y/z*f); vec3 c=texture2D(map,uv).rgb;
      vec2 o=max(vec2(0.),abs(uv-.5)-.5); c=mix(c,far,smoothstep(0.,.42,max(o.x,o.y))); gl_FragColor=vec4(c*gain,1.); }`)}); }

// The cut-out with a little relief: it catches parallax like a low bas-relief, the face and folds stay photographic.
function person(tex,ztex,{height=1.85,y=0,turn=0,fade=0,deep=.16}){ const asp=tex.image.width/tex.image.height, geo=new T.PlaneGeometry(height*asp,height,Math.round(90*Math.max(1,asp)),130); geo.translate(0,height/2,0);
  const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{map:{value:tex},zm:{value:ztex},deep:{value:deep},gain:{value:1},fade:{value:fade}},
    vertexShader:'varying vec2 u;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=position;p.z+=texture2D(zm,uv).r*deep;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader:frag('varying vec2 u;uniform sampler2D map;uniform float gain,fade;void main(){vec4 c=texture2D(map,u);c.a*=fade>0.?smoothstep(.01,fade,u.y):1.;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*gain,c.a);}')});
  const m=new T.Mesh(geo,mat); m.position.y=y; m.rotation.y=turn; m.renderOrder=2; m.frustumCulled=false; return m; }
const shadow=(w,d,a,x=0,z=0,y=.004)=>{ const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:a}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:frag('varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(.005,.0035,.0023,a*pow(max(0.,1.-length(u)),1.5));}')})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.renderOrder=1; return m; };
const quad=(a,b,c,d,mat,n=24)=>{ const g=new T.PlaneGeometry(1,1,n,n),p=g.attributes.position,A=new T.Vector3(...a),B=new T.Vector3(...b),Cc=new T.Vector3(...c),D=new T.Vector3(...d),q=new T.Vector3(),r=new T.Vector3(); for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i)+.5;q.lerpVectors(A,B,u);r.lerpVectors(D,Cc,u);q.lerp(r,v);p.setXYZ(i,q.x,q.y,q.z);} g.setAttribute('along',new T.Float32BufferAttribute(new Float32Array(p.count).fill(Math.abs(a[2]-c[2])>.1?1:0),1)); const m=new T.Mesh(g,mat); m.frustumCulled=false; return m; };

function engineer(t){
  const g=new T.Group(), mat=projector(t.aisle,{src:[0,1.35,2.9],f:1.207,hy:.485,far:0xF59A8C});
  const a=1.19,c=2.72,n=6,e=-11; // aisle half-width, rack height, near and far ends
  g.add(quad([-a,0,e],[a,0,e],[a,0,n],[-a,0,n],mat),quad([-a,0,n],[-a,0,e],[-a,c,e],[-a,c,n],mat),quad([a,0,e],[a,0,n],[a,c,n],[a,c,e],mat),quad([-a,c,n],[a,c,n],[a,c,e],[-a,c,e],mat),quad([-a,0,e],[a,0,e],[a,c,e],[-a,c,e],mat));
  const me=person(t['me-engineer'],t['me-engineer-z'],{height:1.85,turn:.10}); g.add(shadow(1.0,.5,.55,0,-.1),shadow(.36,.22,.5,-.23,-.05),shadow(.36,.22,.5,.23,-.05),me);
  // the service map hangs in the air behind him: every node gains a second home
  const cv=document.createElement('canvas'); cv.width=1024; cv.height=640; const x=cv.getContext('2d'), tx=new T.CanvasTexture(cv); tx.colorSpace=T.SRGBColorSpace;
  const map=new T.Mesh(new T.PlaneGeometry(1.95,1.22),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,side:T.DoubleSide})); map.position.set(0,1.60,-.75); map.renderOrder=1; g.add(map);
  const homes=[[150,120],[874,120],[512,60]], nodes=Array.from({length:54},(_,i)=>({x:i%2?rnd(30,360):rnd(664,994),y:rnd(190,600),a:i%3,b:(i+1+(i%2))%3,t:rnd(0,1)}));
  let last=-1; const tick=s=>{ if(Math.abs(s-last)<.05) return; last=s; const ph=(s*.16)%1.5; x.clearRect(0,0,1024,640); x.lineWidth=2;
    const line=(n,h,col)=>{x.strokeStyle=col;x.beginPath();x.moveTo(n.x,n.y);x.lineTo(...homes[h]);x.stroke();};
    for(const n of nodes){ line(n,n.a,'rgba(255,255,255,.5)'); if(ph>n.t) line(n,n.b,`rgba(255,226,92,${.6*Math.min(1,(ph-n.t)*8)})`); }
    for(const n of nodes){ x.fillStyle=ph>n.t?'#FFE25C':'#FFFFFF'; x.fillRect(n.x-4,n.y-4,8,8); }
    for(const h of homes){ x.strokeStyle='#FFFFFF'; x.lineWidth=5; x.beginPath(); x.arc(...h,20,0,7); x.stroke(); x.fillStyle='#F0357F'; x.fill(); x.lineWidth=2; } tx.needsUpdate=true; };
  return {g,tick,bg:0xF59A8C,cam:[[.22,1.46,2.15],[0,1.31,0],40],phone:[[.16,1.52,2.5],[0,1.46,0],44],pre:[[.1,1.5,1.75],[0,1.50,0],40]};
}

// Asynchronous distributed optimisation around him: six dials are workers, each with its own pace; the row of bars over his head is the shared x.
// A dial that completes its turn sends the few coordinates it was asked for, they land on their bars and x changes at once, nobody waits.
// Every move is taken from a real run of the method (async.js), then a new run starts.
const HALL={f:1.30,hy:.488,z:-4.4,a:3.87,c:3.59}; // how the room was drawn: focal length, horizon, back wall, half width, height
const LOOP=19, RUN=17.4;
const DIALS=[[.47,1.76,.02,.125],[-.60,1.66,-.50,.145],[-.70,1.14,-.80,.170],[.66,1.22,-.70,.150],[-.58,.66,-.45,.130],[.66,.70,-.85,.165]]; // x, y, z, radius of each worker; the first one hangs over his open hand
function researcher(t){
  const g=new T.Group(), me=person(t['me-researcher'],t['me-researcher-z'],{}), mat=projector(t.hall,{src:[0,1.35,4],f:HALL.f,hy:HALL.hy,far:0xF7A27E}), {a,c,z:e}=HALL, n=6;
  g.add(quad([-a,0,e],[a,0,e],[a,0,n],[-a,0,n],mat),quad([-a,0,n],[-a,0,e],[-a,c,e],[-a,c,n],mat),quad([a,0,e],[a,0,n],[a,c,n],[a,c,e],mat),quad([-a,c,n],[a,c,n],[a,c,e],[-a,c,e],mat),quad([-a,0,e],[a,0,e],[a,c,e],[-a,c,e],mat));
  g.add(shadow(1.0,.5,.5,0,-.12),shadow(.36,.22,.6,-.22,-.06),shadow(.36,.22,.6,.2,-.06),me); me.position.x=.09; mat.uniforms.gain.value=1.22;
  const {jobs,states,fly}=run(RUN), pink=new T.Color(C.pink), sun=new T.Color(0xFFE25C), down=new T.Color(0xFF7A1A), white=new T.Color(0xFFF6EA), m4=new T.Matrix4(), v=new T.Vector3(), q=new T.Quaternion(), sc=new T.Vector3(), col=new T.Color();
  const X=j=>(j-(D-1)/2)*.072, BY=2.16, BZ=-.62, bend=x=>BZ-.16*x*x; // where bar j stands
  // the shared x: a bar per coordinate, up for positive and down for negative; a coordinate that became zero stays as a small stub
  const flat=c=>new T.MeshBasicMaterial({color:c,fog:false}), box=new T.BoxGeometry(1,1,1), bars=new T.InstancedMesh(box,flat(0xFFFFFF),D), rail=new T.Mesh(new T.BoxGeometry(D*.072+.06,.008,.012),flat(0xFFF6EA)); rail.position.set(0,BY,BZ-.03); g.add(bars,rail);
  const H=v=>Math.sign(v)*.26*Math.abs(v)**.8;
  const dial=([x,y,z,r])=>{ const m=new T.Mesh(new T.PlaneGeometry(r*2.2,r*2.2),new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:{k:{value:0},hot:{value:0}},
    vertexShader:'varying vec2 u;void main(){u=(uv*2.-1.)*1.1;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:frag(`varying vec2 u;uniform float k,hot;void main(){ float d=length(u),e=fwidth(d)+.002,a=atan(u.x,u.y)/6.2831853; a=a<0.?a+1.:a;
      vec3 c=mix(vec3(1.,.955,.87),vec3(.875,.034,.212),step(a,k)*smoothstep(.80+e,.80,d)*.92);
      float tk=abs(fract(a*12.+.5)-.5)/12.*6.2831853*d; c=mix(c,vec3(.011,.008,.006),(1.-smoothstep(.012,.012+e,tk))*step(.82,d));
      vec2 h=vec2(sin(k*6.2831853),cos(k*6.2831853)); float on=dot(u,h),of=abs(dot(u,vec2(h.y,-h.x))); c=mix(c,vec3(.011,.008,.006),(1.-smoothstep(.03,.03+e,of))*step(-.12,on)*(1.-step(.78,on)));
      c=mix(c,vec3(.011,.008,.006),1.-smoothstep(.07,.07+e,d)); c=mix(c,vec3(1.,.76,.11),hot*smoothstep(.80,.82,d)); c=mix(c,vec3(.011,.008,.006),smoothstep(.95-e,.95,d));
      gl_FragColor=vec4(c,1.-smoothstep(1.-e,1.,d)); }`)})); m.position.set(x,y,z); m.rotation.y=-x*.35; m.renderOrder=1; g.add(m); return m; };
  const dials=DIALS.map(dial);
  // chalk threads between each dial and the row
  const path=DIALS.map(([x,y,z,r])=>new T.QuadraticBezierCurve3(new T.Vector3(x,y+r,z),new T.Vector3(x*1.12,(y+BY)/2+.12,(z+BZ)/2),new T.Vector3(x*.8,BY-.03,bend(x*.8)-.02)));
  path.forEach(c=>g.add(new T.Mesh(new T.TubeGeometry(c,40,.0045,5),flat(0xFFF6EA))));
  // the messages: one small cube per coordinate sent
  const MAX=M*D, bits=new T.InstancedMesh(box,flat(0xFFFFFF),MAX); bits.frustumCulled=bars.frustumCulled=false; bits.renderOrder=3; g.add(bits);
  const put=(mesh,i,x,y,z,a,b,c,color)=>{ mesh.setMatrixAt(i,m4.compose(v.set(x,y,z),q,sc.set(a,b,c))); mesh.setColorAt(i,color); };
  const from=new T.Vector3(), tick=s=>{ const now=s%LOOP, end=T.MathUtils.smoothstep(now,RUN,LOOP-.1); let n=0, at=0; while(at+1<states.length&&states[at+1].t<=now) at++;
    const S=states[at], P=states[Math.max(0,at-1)], mix=at?T.MathUtils.smoothstep(now-S.t,0,.28):1, job=jobs.filter(o=>now>=o.start&&now<o.back), sent=at?jobs[at-1].up:[], flash=Math.max(0,1-(now-S.t)/.45);
    for(let j=0;j<D;j++){ let y=P.x[j]+(S.x[j]-P.x[j])*mix; y+=(states[0].x[j]-y)*end; const h=H(y), zero=Math.abs(h)<.012; col.copy(zero?white:h>0?pink:down); if(at&&sent.includes(j)) col.lerp(white,flash*.3);
      put(bars,j,X(j),BY+(zero?0:h/2),bend(X(j)),.046,zero?.024:Math.abs(h),.046,col); }
    DIALS.forEach((d,i)=>{ const o=job.find(o=>o.i===i), u=dials[i].material.uniforms; if(!o){ u.k.value=0; u.hot.value=0; return; }
      const k=Math.min(1,(now-o.start)/(o.done-o.start)), sendT=(now-o.done)/fly; u.k.value=k*(1-T.MathUtils.smoothstep(sendT,.0,.35)); u.hot.value=sendT>0?Math.max(0,1-sendT):0; if(sendT<=0) return;
      const up=sendT<1, list=up?o.up:o.down, p=up?sendT:sendT-1;
      list.forEach((j,a)=>{ const lag=.35*a/Math.max(1,list.length), r=T.MathUtils.smoothstep((p-lag)/.65,0,1), e=up?r:1-r; if(n>=MAX||r<=0||r>=1) return;
        path[i].getPoint(Math.min(1,e),from); const m=T.MathUtils.smoothstep(e,.45,1); from.x+=(X(j)-from.x)*m; from.y+=(BY-from.y)*m*m; from.z+=(bend(X(j))-from.z)*m;
        put(bits,n++,from.x,from.y,from.z,.030,.030,.030,up?(S.x[j]||o.down.includes(j)?sun:white):white); }); });
    bits.count=n; bits.instanceMatrix.needsUpdate=bars.instanceMatrix.needsUpdate=true; if(bits.instanceColor) bits.instanceColor.needsUpdate=true; bars.instanceColor.needsUpdate=true; };
  return {g,tick,fit:.75,bg:0xF7A27E,cam:[[.24,1.50,2.75],[0,1.42,0],40],phone:[[.16,1.60,3.2],[0,1.64,0],49],pre:[[.1,1.6,2.1],[0,1.62,0],40]};
}

function powerlifter(t){
  const g=new T.Group(), mat=projector(t.gym,{src:[0,.9,4],f:1.807,hy:.467,far:0xF7A27E}); const w=14,b=-3.4;
  g.add(quad([-w,0,b],[w,0,b],[w,0,6],[-w,0,6],mat,48),quad([-w,0,b],[w,0,b],[w,8,b],[-w,8,b],mat,48));
  const me=person(t['me-powerlifter'],t['me-powerlifter-z'],{deep:.14}); g.add(shadow(1.05,.55,.95,0,-.13),shadow(.34,.22,.9,-.19,-.07),shadow(.34,.22,.9,.19,-.07),shadow(.5,.5,.6,-.93,-.1),shadow(.5,.5,.6,.93,-.1),me);
  const N=240,P=new Float32Array(N*3),vy=[]; for(let i=0;i<N;i++){P[i*3]=rnd(-1.5,1.5);P[i*3+1]=rnd(0,2.8);P[i*3+2]=rnd(-1.2,1.3);vy.push(rnd(.02,.08));}
  const pg=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(P,3)), dust=new T.Points(pg,new T.PointsMaterial({color:0xFFFFFF,size:.012,transparent:true,opacity:.5,depthWrite:false})); dust.renderOrder=3; dust.frustumCulled=false; g.add(dust);
  let lt=0; const tick=(s,since)=>{ const dt=Math.min(.05,Math.max(0,s-lt)); lt=s; for(let i=0;i<N;i++){P[i*3+1]+=vy[i]*dt;if(P[i*3+1]>2.8)P[i*3+1]=0;} pg.attributes.position.needsUpdate=true;
    const k=T.MathUtils.smoothstep(since,.0,.9), v=1.5-.5*k; mat.uniforms.gain.value=v; me.material.uniforms.gain.value=1.15-.15*k; }; // a flash of light that settles on arrival
  return {g,tick,arrive:1.1,bg:0xF7A27E,cam:[[.30,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5.0],[0,.96,0],49],pre:[[.15,1.1,4.0],[0,1.05,0],27]};
}
export const TEX=['aisle','hall','gym','me-engineer','me-engineer-z','me-researcher','me-researcher-z','me-powerlifter','me-powerlifter-z'];
export const makeWorlds=t=>({engineer:engineer(t),researcher:researcher(t),powerlifter:powerlifter(t)});
