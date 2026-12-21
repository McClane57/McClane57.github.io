// The three destinations. A generated drawing of Dmitry, made from his portrait in the style of the PowerliftME pictures, stands at the origin; the gym is a drawn picture projected onto real geometry, so the camera can move in it.
import * as T from 'three';
import { run, height, M } from './async.js';
import { gnome, gnomeSkin } from './gnome.js';
import { city, worker, FLOOR, LOOP as ROUND, SKY, POSE } from './city.js';
import { gym, FIRST } from './gym.js';
export const C={cyan:0x2EA6E6,pink:0xF0357F,navy:0x14233B,paper:0xFFF3E6,card:0xFFFCF8,brass:0xC6902C,iron:0x15120D,ink:0x1B1712};
const rnd=(()=>{let s=11;return(a=0,b=1)=>{s=(s*16807)%2147483647;return a+(b-a)*(s/2147483647);};})();
const frag=s=>s.replace(/}\s*$/,'\n#include <colorspace_fragment>\n}');

// A standing figure breathes and nods: the chest rises above the waist, the head turns on the neck as one piece; legs and feet stay where they are.
// body: heights of waist, chest, neck and chin; pose: breath in metres, nod in radians, where the neck is in x, how far the weight shifts sideways
const LIVE=`uniform vec4 body;uniform vec4 pose;vec3 live(vec3 p){ float a=pose.y*smoothstep(body.z,body.w,p.y); vec2 o=vec2(pose.z,body.z), q=p.xy-o; p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); p.y+=pose.x*smoothstep(body.x,body.y,p.y); float h=clamp(p.y/body.z,0.,1.2); p.x+=pose.w*h*h; return p; }`;
const breath=(s,every)=>.5-.5*Math.cos(2*Math.PI*s/every);

// Projects a picture from the viewpoint it was drawn from: f = focal length / image height, hy = horizon height in the image (0 bottom, 1 top).
function projector(tex,{src,f,hy,far,back,rim=0}){ tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;
  return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{map:{value:tex},src:{value:new T.Vector3(...src)},f:{value:f},hy:{value:hy},asp:{value:tex.image.width/tex.image.height},far:{value:new T.Color(far)},gain:{value:1},flip:{value:1},off:{value:0},back:{value:back},rim:{value:rim}},
    vertexShader:'attribute float along;varying vec3 w;varying float al;void main(){al=along;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:frag(`varying vec3 w;varying float al;uniform sampler2D map;uniform vec3 src,far;uniform float f,hy,asp,gain,flip,off,back,rim;
    void main(){ vec3 d=w-src; d.x=(d.x+off)*flip; // the same picture, mirrored or from a step aside: another corner of the room
      float z=-d.z;
      // closer than the picture reaches: mirror in world space, so floor boards and racks run on straight
      if(al>.5){ float e=f*max(abs(d.y)/(d.y<0.?hy:1.-hy),abs(d.x)/(.5*asp)); if(z<e) z=2.*e-z; }
      z=max(.35,z); vec2 uv=vec2(.5+d.x/z*f/asp,hy+d.y/z*f); vec3 c=texture2D(map,uv).rgb;
      vec2 o=max(vec2(0.),abs(uv-.5)-.5); if(al>.5) o.x=max(0.,abs(d.x/(src.z-back)*f/asp)-.5)*(1.-smoothstep(0.,4.,w.z-back)); // the haze of the wall runs out over the floor
      c=mix(c,far,.7*smoothstep(0.,.42,max(o.x,o.y)));
      // rim: light floods in where the picture ends, so its mirrored copies never show
      float m=al>.5?(abs(d.x)-1.1-.345*max(0.,-d.z))*.14:max(abs(uv.x-.5)-.5,(uv.y-1.)*2.); c=mix(c,vec3(1.,.90,.80)/gain,rim*smoothstep(-.12,.20,m)); vec2 g=floor(gl_FragCoord.xy*.75); c*=1.+(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5)-.5)*.10; gl_FragColor=vec4(c*gain,1.); }`)}); }

// The cut-out with a little relief: it catches parallax like a low bas-relief, the face and folds stay photographic.
function person(tex,ztex,{height=1.85,y=0,turn=0,fade=0,deep=.16,neck=0}){ const asp=tex.image.width/tex.image.height, geo=new T.PlaneGeometry(height*asp,height,Math.round(90*Math.max(1,asp)),130); geo.translate(0,height/2,0);
  const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{map:{value:tex},zm:{value:ztex},deep:{value:deep},gain:{value:1},fade:{value:fade},body:{value:new T.Vector4(.50,.74,.815,.85).multiplyScalar(height)},pose:{value:new T.Vector4(0,0,neck,0)}},
    vertexShader:LIVE+'varying vec2 u;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader:frag('varying vec2 u;uniform sampler2D map;uniform float gain,fade;void main(){vec4 c=texture2D(map,u);c.a*=fade>0.?smoothstep(.01,fade,u.y):1.;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*gain,c.a);}')});
  const m=new T.Mesh(geo,mat); m.position.y=y; m.rotation.y=turn; m.renderOrder=2; m.frustumCulled=false; return m; }
const shadow=(w,d,a,x=0,z=0,y=.004)=>{ const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:a}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:frag('varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(.005,.0035,.0023,a*pow(max(0.,1.-length(u)),1.5));}')})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.renderOrder=1; return m; };
const quad=(a,b,c,d,mat,n=24)=>{ const g=new T.PlaneGeometry(1,1,n,n),p=g.attributes.position,A=new T.Vector3(...a),B=new T.Vector3(...b),Cc=new T.Vector3(...c),D=new T.Vector3(...d),q=new T.Vector3(),r=new T.Vector3(); for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i)+.5;q.lerpVectors(A,B,u);r.lerpVectors(D,Cc,u);q.lerp(r,v);p.setXYZ(i,q.x,q.y,q.z);} g.setAttribute('along',new T.Float32BufferAttribute(new Float32Array(p.count).fill(Math.abs(a[2]-c[2])>.1?1:0),1)); const m=new T.Mesh(g,mat); m.frustumCulled=false; return m; };

// The board city (city.js) lies below; he stands on the top of a big chip at its edge, with a shovel: the road to N+1 is his.
function engineer(t){
  const {g,tick}=city(shadow), top=new T.Mesh(new T.BoxGeometry(16,-FLOOR,6.2),new T.ShaderMaterial({vertexShader:'varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader:frag(`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float e=w.z+.85; vec3 c=mix(vec3(.055,.018,.07),vec3(.12,.042,.095),smoothstep(-2.5,3.,w.x)); c*=1.+(h(floor(w.xz*70.))-.5)*.20+(ns(w.xz*5.)-.5)*.16;
      c+=vec3(1.,.42,.20)*(.085*exp(-max(e,0.)*2.2)+.018)*(.75+.5*ns(vec2(w.x*2.,w.z*24.))); // the low sun runs over the moulded top
      vec2 q=w.xz*70.,i=floor(q); c+=vec3(1.,.70,.42)*step(.997,h(i))*(1.-smoothstep(.1,.45,length(fract(q)-.5)))*.5*h(i+4.);
      c=mix(c,vec3(1.,.60,.28),(1.-smoothstep(.0,.035,e))*.95); c=mix(c,vec3(.95,.84,.72),(1.-smoothstep(.012,.022,abs(e-.22)))*.70);
      float d=length(w.xz-vec2(-1.12,-.10)); c*=1.-.45*(1.-smoothstep(.0,.13,d)); c=mix(c,vec3(1.,.86,.70),(1.-smoothstep(.010,.022,abs(d-.13)))*.85); if(n.y<.5) c*=.6; gl_FragColor=vec4(c,1.); }`)})); top.position.set(0,FLOOR/2,2.25); top.renderOrder=-1; top.frustumCulled=false; g.add(top);
  const me=worker(t['me-engineer'],t['me-engineer-z']); me.g.position.set(.80,0,0); g.add(shadow(1.1,.34,.55,.80,-.05),shadow(.40,.13,1.5,.67,-.070),shadow(.28,.12,1.5,1.07,-.010),shadow(.26,.10,1.4,.42,-.080),me.g);
  const cam=[[0,2.7,4.55],[0,1.72,0],42], phone=[[0,2.7,4.5],[0,1.82,0],62];
  const act=(s,since,clock)=>{ const still=clock===POSE&&since===9, r=Math.max(0,clock)%ROUND; top.visible=me.g.visible=tick(clock,still,still||since!==9); me.tick(still?0:Math.max(0,clock),r);
    // the camera breathes a little sideways, so the miniature has depth without the pointer
    const x=still?0:.11*Math.sin(2*Math.PI*r/ROUND); for(const c of [cam,phone]){ c[0][0]=x; c[1][0]=x*.10; } };
  return {g,tick:act,smooth:true,pose:POSE,fit:.75,bg:SKY,cam,phone,pre:[[.1,2.5,4.2],[.2,1.6,0],44]};
}

// The mountain is the function six workers minimise together, and the riders are the workers (async.js is the real run).
// Every rider goes to his own hollow at his own pace; each arrival moves the shared pink point at once, and that one goes down to the common minimum.
const RUN=19.6, LOOP=21.4, PACE=.84, FPS=60, RIDERS=[0xFFC21A,0x1E8FE6,0x8A3DF0,0xFF6A13,0x0FAE97,0xC8102E];
const NEAR=-2, base=height(0,NEAR), ground=(x,z)=>{ const d=z-NEAR, c=NEAR+.5*(d-Math.sqrt(d*d+1.2)); // the slope flattens into a ledge where he stands
  const r=T.MathUtils.smoothstep(-z,100,122), k=T.MathUtils.smoothstep(Math.abs(x),18,60); return height(x,c)-base+r*(4.4*Math.abs(Math.sin(x*.050+.9+z*.03))+2.2*Math.abs(Math.sin(x*.105+z*.17))+1.*Math.abs(Math.sin(x*.27-z*.25))-3.2)+k*(1.8*Math.sin(x*.13+z*.09)+1.1*Math.sin(z*.21-x*.07)); };
function researcher(t){
  const g=new T.Group(), v=new T.Vector3(), flat=(c,o=1)=>new T.MeshBasicMaterial({color:c,fog:false,transparent:o<1,opacity:o,depthWrite:o===1}), pink=new T.Color(C.pink);
  const HAZE='vec3 haze(float a){return mix(vec3(.86,.36,.56),vec3(1.,.56,.32),smoothstep(-.45,.45,a));}';
  // snow: low sun from the right, lilac shade, and the level lines of the function
  const geo=new T.PlaneGeometry(1,1,170,230), p=geo.attributes.position, nrm=[]; for(let i=0;i<p.count;i++){ const a=p.getX(i)*2, b=p.getY(i)+.5, x=Math.sign(a)*Math.pow(Math.abs(a),1.5)*95-2, z=7-Math.pow(b,1.35)*133, e=.15; p.setXYZ(i,x,ground(x,z),z); v.set(ground(x-e,z)-ground(x+e,z),2*e,ground(x,z-e)-ground(x,z+e)).normalize(); nrm.push(v.x,v.y,v.z); }
  geo.setAttribute('normal',new T.Float32BufferAttribute(nrm,3)); const snow=new T.Mesh(geo,new T.ShaderMaterial({side:T.DoubleSide,
    vertexShader:'varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:frag(`varying vec3 w,n;${HAZE}
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float bump(vec2 p){return ns(p*vec2(.16,.10))*1.5+ns(p*vec2(.9,.6))*.20+ns(p*4.1)*.05+ns(p*13.)*.012;}
    void main(){ float d=length(w-cameraPosition), e=.03+d*.004; vec2 q=w.xz; float b=bump(q); vec3 N=normalize(n+vec3(b-bump(q+vec2(e,0)),0.,b-bump(q+vec2(0,e)))/e*.30);
      float sun=clamp(dot(N,normalize(vec3(.80,.42,.28))),0.,1.); vec3 c=mix(vec3(.62,.33,.55),vec3(1.,.80,.66),smoothstep(.18,.80,sun)); c+=vec3(.16,.11,.07)*smoothstep(.74,.98,sun);
      float l=w.y/1.5, g=fwidth(l); c=mix(c,vec3(.62,.07,.26),(1.-smoothstep(g*.6,g*1.5,abs(fract(l+.5)-.5)))*.42*smoothstep(-2.5,-7.,w.z)*smoothstep(-112.,-88.,w.z)*(1.-smoothstep(.25,.6,g)));
      c=mix(c,haze(w.x/max(12.,-w.z)),smoothstep(45.,190.,d)*.62); gl_FragColor=vec4(c,1.); }`)})); snow.frustumCulled=false; g.add(snow);
  // the far chain is a picture behind it
  t.peaks.wrapS=t.peaks.wrapT=T.MirroredRepeatWrapping; const sky=new T.Mesh(new T.PlaneGeometry(1200,420),new T.ShaderMaterial({depthWrite:false,uniforms:{map:{value:t.peaks}},vertexShader:'varying vec2 u;void main(){u=vec2(position.x/204.+.42,position.y/115.+.16);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:frag('varying vec2 u;uniform sampler2D map;void main(){gl_FragColor=vec4(texture2D(map,vec2(u.x,min(u.y,.97))).rgb*1.12,1.);}')})); sky.position.set(0,42,-300); sky.renderOrder=-1; g.add(sky);
  const me=person(t['me-researcher'],t['me-researcher-z'],{height:1.50,neck:-.050}), gy=ground(.5,0); me.position.set(.86,gy-.02,0); g.add(shadow(1.05,.49,.38,.93,-.1,gy+.02),shadow(.33,.2,.4,.67,-.05,gy+.03),shadow(.33,.2,.4,.96,-.05,gy+.03),shadow(.24,.16,.5,1.19,-.02,gy+.03),me); // clear of the flags, so every rider is seen to the end

  const {rides,shared,link}=run(RUN), now={value:0}, end={value:0};
  // The run gives each rider a list of straight steps. He rides the same steps as one smooth line: averaged over about half a second, with turns of constant length laid over it
  const K=RUN*FPS+1, soft=(f,sd)=>{ const n=Math.ceil(sd*FPS*3), w=Array.from({length:2*n+1},(_,i)=>Math.exp(-.5*((i-n)/(sd*FPS))**2)), sum=w.reduce((a,b)=>a+b), raw=Array.from({length:K},(_,i)=>f(i/FPS)); return raw.map((_,i)=>[0,1].map(c=>w.reduce((a,q,j)=>a+q*raw[Math.min(K-1,Math.max(0,i+j-n))][c],0)/sum)); };
  const lines=rides.map((l,i)=>{ const step=soft(s=>{ const o=l.findLast(o=>o.t0<=s)||l[0], u=T.MathUtils.clamp((s-o.t0)/(o.t1-o.t0),0,1); return [o.a[0]+(o.b[0]-o.a[0])*u,o.a[1]+(o.b[1]-o.a[1])*u]; },.5), pts=[]; let way=i*.37, hx=0, hz=1, lean=0;
    step.forEach((p,k)=>{ const a=step[Math.max(0,k-1)], b=step[Math.min(K-1,k+1)], dx=(b[0]-a[0])*FPS/2, dz=(b[1]-a[1])*FPS/2, v=Math.hypot(dx,dz); way+=v/FPS/9; const m=Math.min(1.35,v*.26)*Math.sin(2*Math.PI*way), e=v>.05?1/v:0; pts.push({x:p[0]-dz*e*m,z:p[1]+dx*e*m,t:k/FPS,v}); });
    pts.forEach((q,k)=>{ const a=pts[Math.max(0,k-1)], b=pts[Math.min(K-1,k+1)], dx=b.x-a.x, dz=b.z-a.z, v=Math.hypot(dx,dz)*FPS/2, g=Math.min(1,v/1.2)*.16; const ox=hx, oz=hz; if(v>.05){ hx+=(dx/(v/FPS*2)-hx)*g; hz+=(dz/(v/FPS*2)-hz)*g; const n=Math.hypot(hx,hz)||1; hx/=n; hz/=n; } const turn=(ox*hz-oz*hx)*FPS; lean+=(T.MathUtils.clamp(turn*v*.085,-.62,.62)-lean)*.10; q.hx=hx; q.hz=hz; q.lean=lean; q.y=ground(q.x,q.z); }); return pts; });
  const mid=(l,s,out)=>{ const f=T.MathUtils.clamp(s*FPS,0,K-1), i=Math.min(K-2,Math.floor(f)), u=f-i, a=l[i], b=l[i+1]; for(const k in a) out[k]=a[k]+(b[k]-a[k])*u; return out; };
  // a track on the snow that appears as it is ridden
  function track(pts,width,color,a0,a1){ const P=[], A=[], I=[]; pts.forEach((q,i)=>{ const f=pts[Math.max(0,i-1)], l=pts[Math.min(pts.length-1,i+1)], dx=l.x-f.x, dz=l.z-f.z, m=Math.hypot(dx,dz)||1; for(const s of [-1,1]){ const x=q.x-dz/m*s*width, z=q.z+dx/m*s*width; P.push(x,ground(x,z)+.10,z); A.push(q.t,s); } if(i) I.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1); });
    const b=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('a',new T.Float32BufferAttribute(A,2)); b.setIndex(I);
    const m=new T.Mesh(b,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{now,end,c:{value:new T.Color(color)}},vertexShader:'attribute vec2 a;varying vec2 u;void main(){u=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:frag(`varying vec2 u;uniform float now,end;uniform vec3 c;void main(){float age=now-u.x;if(age<0.)discard;gl_FragColor=vec4(c,mix(${a0.toFixed(2)},${a1.toFixed(2)},smoothstep(0.,7.,age))*(1.-end)*(1.-smoothstep(.7,1.,abs(u.y))));}`)})); m.frustumCulled=false; m.renderOrder=1; g.add(m); }
  const thin=l=>l.filter((q,k)=>!(k%2)); lines.forEach((l,i)=>track(thin(l),.26,RIDERS[i],.95,.55));
  const common=soft(s=>(shared.findLast(q=>q.t<=s)||shared[0]).p,.28).map((p,k)=>({x:p[0],z:p[1],t:k/FPS,y:ground(...p)})), hit=s=>shared.reduce((m,q)=>{ const u=(s-q.t)/.7; return q.i>=0&&u>0&&u<1?Math.max(m,Math.sin(Math.PI*u)**2):m; },0);
  track(thin(common).filter((q,i,a)=>!i||Math.hypot(q.x-a[i-1].x,q.z-a[i-1].z)>.01),.44,C.pink,1,1);
  // riders, the shared point with its light, and the wire between them that flashes on every report
  const quadG=new T.PlaneGeometry(1,1); quadG.translate(0,.5,0);
  const bodies=[gnome(false),gnome(true)], men=RIDERS.map((c,i)=>{ const m=new T.Mesh(bodies[i%2],gnomeSkin(c,frag)), s=shadow(1.3,.75,.62,0,0,.01); m.frustumCulled=s.frustumCulled=false; m.add(s); g.add(m); return m; });
  // snow thrown up by the edge
  const PUFF=16, dustP=new Float32Array(M*PUFF*3), dustA=new Float32Array(M*PUFF), dustG=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(dustP,3)).setAttribute('a',new T.BufferAttribute(dustA,1)), dust=new T.Points(dustG,new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'attribute float a;varying float o;void main(){o=a;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(26.,projectionMatrix[1][1]*(.16+.5*(1.-a))*420./-p.z);}',fragmentShader:frag('varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.92,o*.75*(1.-d*d));}')})); dust.frustumCulled=false; dust.renderOrder=3; g.add(dust);
  const jit=Array.from({length:M*PUFF*3},()=>rnd(-1,1));
  const ball=new T.Mesh(new T.SphereGeometry(1,28,18),flat(C.pink)), core=new T.Mesh(new T.SphereGeometry(.55,20,14),flat(0xFFF6EA)); core.position.set(0,.12,.62); ball.add(core); g.add(ball);
  const beam=new T.Mesh(quadG,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:pink},a:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:frag('varying vec2 u;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c,a*(1.-u.y)*(1.-abs(u.x*2.-1.)));}')})); beam.renderOrder=2; g.add(beam);
  const wire=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(M*6),3)), wires=new T.LineSegments(wire,flat(0xFFFFFF,.75)); wires.frustumCulled=false; wires.renderOrder=1; g.add(wires);
  const pulses=RIDERS.map(c=>{ const m=new T.Mesh(new T.SphereGeometry(.34,14,10),flat(0xFFF27A)); g.add(m); return m; });
  // a flag in every hollow, the big pink one at the common minimum
  const flag=(x,z,h,c)=>{ const y=ground(x,z), pole=new T.Mesh(new T.CylinderGeometry(.05,.05,h,6),flat(C.ink)), cl=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,-h*.36,0,h*.5,-h*.18,0],3)),new T.MeshBasicMaterial({color:c,side:T.DoubleSide,fog:false})); pole.position.set(x,y+h/2,z); cl.position.set(x,y+h,z); g.add(pole,cl); };
  rides.forEach((l,i)=>{ const q=l[l.length-1].b; flag(q[0]+1.1,q[1]-.8,2,RIDERS[i]); });
  // the same run as six threads in the sky: a block is one step of one rider, its end is a report; the pink line takes all of them as they come
  const cv=document.createElement('canvas'); cv.width=1150+RUN*130; cv.height=220; const x=cv.getContext('2d'), tx=new T.CanvasTexture(cv); tx.colorSpace=T.SRGBColorSpace; const hex=n=>'#'+n.toString(16).padStart(6,'0');
  const lanes=new T.Mesh(new T.PlaneGeometry(4.9,.9),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,fog:false})); lanes.position.set(0,5.14,-5.6); lanes.renderOrder=1; g.add(lanes);
  const PX=130, WIN=1150, LONG=WIN+RUN*PX, on=198, X=q=>WIN+q*PX, Y=i=>14+i*28; // drawn once, then the window slides over it
  x.lineWidth=2; x.strokeStyle='rgba(255,255,255,.45)'; for(let i=0;i<M;i++){ x.beginPath(); x.moveTo(0,Y(i)); x.lineTo(LONG,Y(i)); x.stroke(); }
  rides.forEach((l,i)=>l.forEach(o=>{ x.strokeStyle='rgba(255,255,255,.8)'; x.beginPath(); x.moveTo(X(o.t1),Y(i)); x.lineTo(X(o.t1),on); x.stroke(); x.fillStyle=hex(RIDERS[i]); x.beginPath(); x.roundRect(X(o.t0),Y(i)-9,X(o.t1)-X(o.t0),18,5); x.fill(); }));
  x.strokeStyle=hex(C.pink); x.lineWidth=8; x.beginPath(); x.moveTo(0,on); x.lineTo(LONG,on); x.stroke(); x.fillStyle='#FFF6EA'; for(const q of shared) if(q.i>=0){ x.beginPath(); x.arc(X(q.t-link/2),on,8,0,7); x.fill(); } tx.repeat.x=WIN/LONG; tx.anisotropy=4;
  const edge=new T.Mesh(new T.PlaneGeometry(.018,.87),flat(0xFFF6EA)); edge.position.set(2.45,5.14,-5.59); g.add(edge);
  const a={}, b={}, eye=new T.Vector3(0,2.35,4.4), far=q=>Math.max(1,Math.hypot(q.x-eye.x,q.z-eye.z)/42);
  const X0=new T.Vector3(), Y0=new T.Vector3(), Z0=new T.Vector3(), B=new T.Matrix4(), R0=new T.Quaternion(), old={};
  const tick=(_,__,clock)=>{ const s=Math.max(0,clock*PACE)%LOOP, e0=.3; now.value=s; end.value=T.MathUtils.smoothstep(s,LOOP-.9,LOOP-.1); const show=T.MathUtils.smoothstep(s,0,.35)*(1-end.value)+.001, grow=.8+.2*show; me.material.uniforms.pose.value.set(.016*breath(_,4.2),.09*(breath(_,8)-.5),-.050,.04*(breath(_,9.7)-.5));
    mid(common,s,a); const k=far(a), beat=hit(s), face=Math.atan2(eye.x-a.x,eye.z-a.z);
    ball.position.set(a.x,a.y+.9*k,a.z); ball.rotation.y=face; ball.scale.setScalar(k*(.68+.17*beat)*show); beam.position.set(a.x,a.y+k,a.z); beam.rotation.y=face; beam.scale.set(1.5*k,(11+3*beat)*k,1); beam.material.uniforms.a.value=(.35+.45*beat)*show;
    lines.forEach((l,i)=>{ mid(l,s,b); const r=far(b), H=2.35*Math.pow(r,.75), m=men[i], run_=Math.min(1,b.v/4), bob=Math.sin(s*5.2+i*1.7)*.018+Math.abs(b.lean)*-.10;
      // stand on the slope, nose along the ride, leaning into the turn
      X0.set(b.hx,(ground(b.x+b.hx*e0,b.z+b.hz*e0)-ground(b.x-b.hx*e0,b.z-b.hz*e0))/(2*e0),b.hz).normalize(); Y0.set(-(ground(b.x+e0,b.z)-ground(b.x-e0,b.z))/(2*e0),1,-(ground(b.x,b.z+e0)-ground(b.x,b.z-e0))/(2*e0)).normalize().lerp(Z0.set(0,1,0),.45).normalize(); Y0.applyQuaternion(R0.setFromAxisAngle(X0,b.lean)); Z0.crossVectors(X0,Y0).normalize(); Y0.crossVectors(Z0,X0); m.quaternion.setFromRotationMatrix(B.makeBasis(X0,Y0,Z0));
      m.position.set(b.x,b.y+.03,b.z); m.scale.set(H*grow,H*grow*(1+bob),H*grow); m.visible=show>.01; m.renderOrder=2; m.material.uniforms.show.value=show; m.children[0].material.uniforms.a.value=.62*show; m.material.uniforms.sway.value.set(-.55*run_+Math.sin(s*6.1+i*2)*.10,b.lean*(i%2?1.2:-1.2)*-1+Math.sin(s*4.3+i)*.12);
      wire.attributes.position.set([b.x,b.y+H*.45,b.z,a.x,a.y+.9*k,a.z],i*6);
      for(let n=0;n<PUFF;n++){ const age=((s*1.9+n/PUFF)%1)*.55, c=i*PUFF+n, q=mid(l,s-age,old), w=Math.min(1,Math.abs(q.lean)*2.4)*Math.min(1,q.v/3)*(s>age?1:0), side=-Math.sign(q.lean||1); dustP[c*3]=q.x-q.hz*side*age*3.2+jit[c*3]*age*1.1; dustP[c*3+1]=q.y+.1+age*(2.3+jit[c*3+1])-age*age*4.2; dustP[c*3+2]=q.z+q.hx*side*age*3.2+jit[c*3+2]*age*1.1; dustA[c]=w*(1-age/.55)*show; }
      const o=rides[i].findLast(o=>o.t1<=s), e=o?(s-o.t1)/(link*1.7):1, live=e<1, w=live?Math.sin(Math.PI*e)**2:0; pulses[i].visible=live; if(live){ pulses[i].position.set(b.x+(a.x-b.x)*w,b.y+H*.45+(a.y+.9*k-b.y-H*.45)*w,b.z+(a.z-b.z)*w); pulses[i].scale.setScalar(Math.pow(r,.8)*(.35+.65*Math.sqrt(w))); } });
    wire.attributes.position.needsUpdate=dustG.attributes.position.needsUpdate=dustG.attributes.a.needsUpdate=true; wires.material.opacity=.7*show; tx.offset.x=Math.min(s,RUN)*PX/LONG; lanes.material.opacity=show; };
  return {g,tick,smooth:true,pose:12.5/PACE,fit:.75,bg:0xF7A58E,cam:[[0,2.35,4.4],[0,2.22,0],42],phone:[[0,2.35,3.6],[0,2.30,0],80],pre:[[.1,2.1,3.4],[.1,2.0,0],44]};
}

export const TEX=['peaks','me-engineer','me-engineer-z','me-researcher','me-researcher-z',...FIRST];
export const makeWorlds=t=>({engineer:engineer(t),researcher:researcher(t),powerlifter:gym(t,{projector,shadow,quad,frag,rnd,LIVE,breath})});
