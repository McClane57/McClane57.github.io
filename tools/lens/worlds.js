// The three destinations. A generated figure of Dmitry, made from his portrait, stands at the origin; the room is a generated picture projected onto real geometry, so the camera can move in it.
import * as T from 'three';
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

const f=(x,z)=>.055*(x*x+z*z)+.17*Math.cos(x*2.1+.6)*Math.cos(z*1.9)+.06*Math.sin(x*3.3);
function researcher(tex){
  const g=new T.Group(), S=9,N=72,geo=new T.PlaneGeometry(S,S,N,N); geo.rotateX(-Math.PI/2); const p=geo.attributes.position, cols=[], lo=new T.Color(0xFF9E57),hi=new T.Color(0xFFE9D2),pk=new T.Color(C.pink),cy=new T.Color(C.cyan),t=new T.Color();
  const OZ=-2.6, H0=(x,z)=>f(x,z-OZ)*1.25-.62, H=(x,z)=>H0(x,z)-.75*Math.exp(-(x*x+(z-.7)*(z-.7))/1.5); // a hollow around the plinth keeps the surface from cutting through it
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)+OZ; p.setZ(i,z); const y=H0(x,z); p.setY(i,H(x,z)); t.copy(lo).lerp(hi,Math.min(1,Math.max(0,(y+.72)/1.3))); if(y<-.68)t.lerp(cy,.5); if(y>.25)t.lerp(pk,Math.min(.55,(y-.25)*.45)); cols.push(t.r,t.g,t.b);}
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
  g.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1})));
  const L=[], id=(i,j)=>j*(N+1)+i, pt=k=>L.push(p.getX(k),p.getY(k)+.002,p.getZ(k)); for(let j=0;j<=N;j+=2)for(let i=0;i<N;i++){pt(id(i,j));pt(id(i+1,j));pt(id(j,i));pt(id(j,i+1));}
  g.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(L,3)),new T.LineBasicMaterial({color:0xB5432A,transparent:true,opacity:.45})));
  // gradient descent: real steps down this surface to a minimum, then again
  let x=-2.9,z=-5.1; const path=[]; for(let i=0;i<46;i++){path.push(new T.Vector3(x,H(x,z)+.06,z)); const h=.001,gx=(H(x+h,z)-H(x-h,z))/(2*h),gz=(H(x,z+h)-H(x,z-h))/(2*h); x-=gx*.28;z-=gz*.28;}
  const curve=new T.CatmullRomCurve3(path), tube=new T.Mesh(new T.TubeGeometry(curve,160,.022,8),new T.MeshBasicMaterial({color:C.pink,fog:false})); g.add(tube); const tot=tube.geometry.index.count;
  const ink=new T.MeshBasicMaterial({color:C.ink,fog:false}), ball=new T.Mesh(new T.SphereGeometry(.085,24,16),ink); g.add(ball);
  const dots=new T.InstancedMesh(new T.SphereGeometry(.035,10,8),ink,path.length),M=new T.Matrix4(); path.forEach((v,i)=>dots.setMatrixAt(i,M.makeTranslation(v.x,v.y,v.z))); g.add(dots);
  const top=new T.MeshBasicMaterial({color:0xFFF6EA}), side=new T.MeshBasicMaterial({color:0xF2C9A4}), ped=new T.Mesh(new T.CylinderGeometry(.52,.52,1.2,64),[side,top,top]); ped.position.y=-.6; ped.add(new T.LineSegments(new T.EdgesGeometry(ped.geometry,30),new T.LineBasicMaterial({color:C.ink}))); g.add(ped);
  g.add(shadow(1.0,.5,.5,0,-.12),shadow(.36,.22,.6,-.2,-.06),shadow(.36,.22,.6,.2,-.06),person(tex['me-researcher'],tex['me-researcher-z'],{turn:.20}));
  const tick=s=>{const u=Math.min(1,(s*.17)%1.35),k=1-Math.pow(1-u,2.2); tube.geometry.setDrawRange(0,Math.floor(tot*k/3)*3); ball.position.copy(curve.getPointAt(Math.min(.999,k))); dots.count=Math.max(1,Math.floor(k*path.length));};
  return {g,tick,bg:0xFFF0E0,fog:[5,13],cam:[[.75,1.62,3.0],[-.02,1.0,0],39],phone:[[1.25,1.75,4.4],[0,1.10,0],40],pre:[[.6,1.6,2.6],[0,1.2,0],34]};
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
export const TEX=['aisle','gym','me-engineer','me-engineer-z','me-researcher','me-researcher-z','me-powerlifter','me-powerlifter-z'];
export const makeWorlds=t=>({engineer:engineer(t),researcher:researcher(t),powerlifter:powerlifter(t)});
