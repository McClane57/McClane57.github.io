// The portrait whose sunglass lenses are holes into three worlds. Progressive: the page works without this file.
// API: const lens = await start(...); lens.open(k) flies in, lens.swap(k) changes world behind a veil, lens.close() flies back, lens.set(k|null) places at once.
// The latest call wins: each one cancels whatever the previous one left unfinished. start() rejects if the scene cannot run.
import * as T from 'three';
import { makeWorlds, TEX, C } from './worlds.js';
/* global ART: a hash of the pictures, set by the build, so a browser never mixes old pictures with new code */

const AREAS=['engineer','researcher','powerlifter'];
const mixed=(a,b,u)=>a+(b-a)*u, V=(x,y,z)=>new T.Vector3(x,y,z), clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), sm=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const POW=2.3, ease=t=>t<.5?Math.pow(2*t,POW)/2:1-Math.pow(2-2*t,POW)/2, now=()=>performance.now()/1000;
const lookQ=(pos,at)=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(pos,at,V(0,1,0)));
const ONE=V(1,1,1), DIST=2.0; // how far behind the destination camera the world side of the portal sits

// Lens outlines, traced on the portrait (a 5x crop starting at 590,140 of the 1142x512 source; 256 px = 1 unit).
const px=(x,y)=>[(590+x/5-571)/256,(256-(140+y/5))/256];
const LENS=[[[340,270],[420,253],[500,261],[566,288],[586,314],[560,365],[510,430],[455,472],[390,488],[325,478],[303,440],[306,360],[320,295]],[[650,326],[662,290],[700,256],[760,238],[810,240],[818,262],[795,330],[760,395],[715,442],[674,458],[656,420],[645,370]]];
const X0=(228-571)/256, X1=(1028-571)/256; // the part of the source that assets/lens/portrait.webp covers

const FRAME=900/620; // the shape of the small picture of a world
// Between two stories bands in the page's colours run across the screen, like the ones between the scenes of the gym: [lead in %, colour]
const BANDS=[[0,'#FFC46B'],[24,'#FFF3E6'],[7,'#FF7A33'],[13,'#F0357F'],[26,'#C42848'],[4,'#FF5C4D'],[20,'#FFC46B'],[10,'#FFF3E6'],[29,'#F0357F'],[16,'#FF7A33']], STEP=100/BANDS.length;
const PAINT='linear-gradient('+BANDS.map(([,c],i)=>`${c} ${i*STEP}% ${(i+1)*STEP}%`).join()+')';
const edge=(x,far)=>({opacity:1,clipPath:`polygon(${BANDS.flatMap(([d],i)=>[`${x+d}% ${i*STEP}%`,`${x+d}% ${(i+1)*STEP+.1}%`]).join()},${far}% 100%,${far}% 0%)`});

export async function start(o){
  const R=new T.WebGLRenderer({canvas:o.canvas,antialias:true,powerPreference:'high-performance'}), life={};
  try { return await build(R,life,o); }
  catch(err){ life.kill?.(); if(!R.getContext().isContextLost()) R.forceContextLoss(); throw err; } // whatever failed, release the GPU and the listeners
}
async function build(R,life,{canvas,veil,hub,nodes,base,still,fine,onLost}){
  const ac=new AbortController(), on=(el,type,f)=>el.addEventListener(type,f,{signal:ac.signal});
  let dead=false, live=false, gen=0, settle=()=>{};
  const unveil=()=>veil.getAnimations().forEach(a=>a.cancel());
  const kill=life.kill=()=>{ if(dead) return; dead=true; gen++; ac.abort(); unveil(); settle(); R.dispose(); };
  on(canvas,'webglcontextlost',()=>{ kill(); if(live) onLost(); });
  const load=async n=>{ const x=await new T.TextureLoader().loadAsync(base+n+'.webp'+(n==='portrait'?'':'?v='+ART)); if(!n.endsWith('-z')) x.colorSpace=T.SRGBColorSpace; x.anisotropy=8; return x; };
  const [tex,...rest]=await Promise.all(['portrait',...TEX].map(load));
  if(dead) throw new Error('WebGL context lost while loading');
  const photos=Object.fromEntries(TEX.map((n,i)=>[n,rest[i]]));
  let W=1,H=1,ratio=1; const phone=()=>W<=860;
  const cam=new T.PerspectiveCamera(35,1,.01,500), pcam=new T.PerspectiveCamera(35,1,.01,500), size=new T.Vector2();
  const S1=new T.Scene(), S2=new T.Scene(); S1.background=new T.Color(C.paper); S2.background=new T.Color(C.paper); S2.fog=new T.Fog(C.paper,8,30);
  const rt=(w,h,samples=4)=>{const r=new T.WebGLRenderTarget(w,h,{samples});r.texture.colorSpace=T.SRGBColorSpace;return r;}, PRE=rt(900,620), RT=rt(4,4,2); // RT has its real size only during a flight
  const worlds=makeWorlds(photos); for(const k of AREAS) S2.add(worlds[k].g);

  /* the portrait with two holes, and a portal surface in each */
  const shapes=LENS.map(l=>new T.SplineCurve([...l,l[0]].map(a=>new T.Vector2(...px(...a)))).getPoints(60));
  const face=new T.ShaderMaterial({uniforms:{t:{value:tex},paper:{value:new T.Color(C.paper)},off:{value:0},seed:{value:0}},
    vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 p;uniform sampler2D t;uniform vec3 paper;uniform float off,seed;
    float h(float n){return fract(sin(n*91.7+seed*13.1)*4375.5);}
    void main(){ float row=floor(p.y*26.), sh=(h(row)-.5)*off*step(.45,h(row+7.))*smoothstep(.16,.62,distance(p,vec2(${px(440,372).map(v=>v.toFixed(4))}))); vec2 uv=vec2((p.x+sh-(${X0.toFixed(5)}))/${(X1-X0).toFixed(5)},p.y/2.+.5);
      vec2 u=clamp(uv,0.,1.); float in_=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
      vec3 c=vec3(texture2D(t,u+vec2(off*.02,0)).r,texture2D(t,u).g,texture2D(t,u-vec2(off*.02,0)).b);
      gl_FragColor=vec4(mix(paper,c,in_),1.);\n#include <colorspace_fragment>\n}`});
  const sheet=new T.Shape([[-14,-9],[14,-9],[14,9],[-14,9]].map(a=>new T.Vector2(...a))); shapes.forEach(p=>sheet.holes.push(new T.Path(p))); S1.add(new T.Mesh(new T.ShapeGeometry(sheet),face));
  // `pre` is a framed picture of the world, readable from afar; `thru` fades it into the view seen through the hole. Both are drawn at one place and size while they change (a, b and m below), so there is one figure and no seam
  const glass=shapes.map(p=>{ const x=p.map(q=>q.x),y=p.map(q=>q.y),a=Math.min(...x),b=Math.min(...y),w=Math.max(...x)-a,h=Math.max(...y)-b;
    const mat=new T.ShaderMaterial({uniforms:{map:{value:RT.texture},pre:{value:PRE.texture},bb:{value:new T.Vector4(a-w*.02,b-h*.02,w*1.04,h*1.04)},res:{value:new T.Vector2(1,1)},t:{value:tex},k:{value:1},thru:{value:0},a:{value:new T.Vector4()},b:{value:new T.Vector4()},m:{value:new T.Vector4(1,1,1,1)}},
      vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 p;uniform sampler2D map,pre;uniform vec4 bb;uniform vec2 res;uniform sampler2D t;uniform float k,thru;uniform vec4 a,b,m;void main(){vec3 glass=texture2D(t,vec2((p.x-(${X0.toFixed(5)}))/${(X1-X0).toFixed(5)},p.y/2.+.5)).rgb;vec2 d=p-b.xy;vec4 c=texture2D(map,(gl_FragCoord.xy+(a.zw+d*m.zw-p)*b.zw)/res),e=texture2D(pre,(a.xy+d*m.xy-bb.xy)/bb.zw);gl_FragColor=vec4(mix(mix(e.rgb,c.rgb,thru),glass,k),1.);\n#include <colorspace_fragment>\n}`});
    const o=new T.Mesh(new T.ShapeGeometry(new T.Shape(p)),mat); o.position.z=-.002; S1.add(o); return mat; });
  const HOLE=V(...px(440,372),0);

  /* state */
  let area=null, shown='engineer', over=null, foc=null, target=0, p=0, from=0, t0=0, dur=1, wt0=now(), visits=0, dark=1, land=null, dirty=4, lastMove=0, resting=false;
  const mouse={x:0,y:0,sx:0,sy:0};
  const wcam=k=>{ const c=phone()?worlds[k].phone:worlds[k].cam, pos=V(...c[0]), at=V(...c[1]), room=W*.47/H, need=worlds[k].fit;
    const fov=!phone()&&need>room?Math.min(worlds[k].wide||90,360/Math.PI*Math.atan(Math.tan(c[2]*Math.PI/360)*need/room)):c[2]; // a narrow window sees further up and down, so nothing slips under the story
    return {pos,q:lookQ(pos,at),fov}; };
  const wake=()=>{dirty=4;lastMove=now();};
  function dress(){ const k=area||shown; for(const a of AREAS) worlds[a].g.visible=a===k; wake(); }
  settle=()=>{ const l=land; land=null; l?.(); };
  const want=()=>over||foc; // the card under the pointer, else the one with visible keyboard focus
  const portal=()=>{ const k=p!==target?Math.min(1,Math.sqrt(2.1e6/(size.x*size.y))):0; RT.setSize(Math.max(4,Math.round(size.x*k)),Math.max(4,Math.round(size.y*k))); };
  function finish(){ p=target; if(!p) area=null; portal(); dress(); settle(); }
  function place(k){ area=k; if(k) shown=k; target=k?1:0; wt0=now(); finish(); }
  function fly(to,d){ settle(); target=to; from=p; t0=now(); dur=d; if(still||p===to){ finish(); return Promise.resolve(); } portal(); wake(); return new Promise(r=>{land=r;}); }
  const api={
    open(k){ gen++; unveil(); area=shown=k; wt0=now(); dress(); return fly(1,visits++?1.15:1.75); },
    close(){ gen++; unveil(); return area?fly(0,.95):Promise.resolve(); },
    set(k){ gen++; unveil(); place(k); },
    async swap(k,mid){ const id=++gen; unveil(); if(still){ place(k); mid(); return; } veil.style.background=PAINT;
      try { await veil.animate([edge(-30,-40),edge(100,-40)],{duration:230,easing:'cubic-bezier(.45,0,.7,1)',fill:'forwards'}).finished; } catch { return; } // cancelled by a newer call
      if(id!==gen||dead) return; unveil(); place(k); mid(); veil.animate([edge(-30,140),edge(100,140)],{duration:300,easing:'cubic-bezier(.3,0,.5,1)'}); },
    cancel(){ gen++; unveil(); }, // a swap called off before the next world was placed: the scene stays as it is
    still(v){ still=v; if(v){ mouse.x=mouse.y=mouse.sx=mouse.sy=0; if(p!==target) finish(); } wake(); },
    rest(v){ if(resting&&!v) wake(); resting=v; }, // the picture is scrolled out of sight: draw nothing
    flying:()=>p!==target, skip(){ if(p!==target) t0=-99; },
    state:()=>({area,shown,p,target,ratio,world:area||(want()===shown?shown:null),portal:[RT.width,RT.height]}), freeze(x){ p=target=from=x; wake(); }, // freeze: for screenshots of the flight
  };

  /* camera: hub framing, then a curve into the lens, then the same camera inside the world */
  function camera(){
    const asp=W/H, at=phone()?V(.16,.13,0):V(.06,.28,0), hp=at.clone();
    // pixels per unit on a phone: the same formula as --u in the page's CSS
    const u=Math.min(W/1.22,H*.3447,H>520?(H*.5-172)/.81:1e9); hp.z=phone()?H/2/Math.tan(35*Math.PI/360)/u:3.98;
    mouse.sx+=(mouse.x-mouse.sx)*.06; mouse.sy+=(mouse.y-mouse.sy)*.06; const calm=1-sm(0,.3,p); hp.x+=mouse.sx*.10*calm; hp.y-=mouse.sy*.05*calm;
    const hq=lookQ(hp,at), e=ease(p); let pos=hp,q=hq,f=35,inside=false,side=0;
    if(area&&e>0){ const w=wcam(area), cut=.62;
      if(e<cut){ const t=e/cut,u=1-t,B=HOLE.clone().setZ(Math.min(1.1,hp.distanceTo(HOLE)*.3)),D=HOLE.clone().setZ(.012); pos=hp.clone().multiplyScalar(u*u).addScaledVector(B,2*u*t).addScaledVector(D,t*t); q=hq.clone().slerp(new T.Quaternion(),sm(0,.8,t)); f=35+(w.fov-35)*t; }
      else { const t=(e-cut)/(1-cut); pos=w.pos.clone().add(V(0,0,DIST*(1-t)).applyQuaternion(w.q)); q=w.q; f=w.fov+Math.sin(Math.PI*t)*10; inside=true; side=sm(.25,1,t); }
      if(e>.98&&fine&&!still) pos=pos.clone().add(V(mouse.sx*.22,-mouse.sy*.10,0).applyQuaternion(q)); }
    cam.position.copy(pos); cam.quaternion.copy(q); cam.fov=f; cam.aspect=asp; cam.near=inside?.15:.01; // only the flight through the lens needs to see that close
    if(side>0){ if(phone()) cam.setViewOffset(W,H,0,H*.27*side,W,H); else cam.setViewOffset(W,H,W*.255*side,0,W,H); } else cam.clearViewOffset(); // make room for the story
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); return {e,inside};
  }
  const air=w=>{ S2.background.set(w.bg); S2.fog.color.set(w.bg); [S2.fog.near,S2.fog.far]=w.fog||[50,90]; };
  const into=(target_,c)=>{ R.setRenderTarget(target_); R.render(S2,c); R.setRenderTarget(null); };

  let last=0, slow=0, n=0;
  function frame(ts){
    if(dead) return; requestAnimationFrame(frame);
    if(document.hidden||!canvas.clientWidth) return; // hidden on Research and CV
    if(canvas.clientWidth!==W||canvas.clientHeight!==H) resize();
    const t=ts?ts/1000:now(), flying=p!==target; if(resting&&!flying||still&&dirty<=0) return; // ts: the display's own clock, so steps are even
    const calm=!flying&&t-lastMove>1.5&&t-wt0>4&&!(area&&worlds[area].smooth); if(t-last<(calm?.030:.012)) return;
    const dt=t-last; last=t; dirty--;
    // drop resolution rather than frames on a slow GPU
    if(flying&&dt<.25){ slow+=dt; if(++n===24){ if(slow/n>.026&&ratio>.8){ ratio=Math.max(.75,ratio*.75); resize(); } slow=n=0; } }
    if(flying){ const u=dur?clamp((t-t0)/dur):1; p=from+(target-from)*u; if(u>=1) finish(); else if(target&&u>.84) settle(); } // the story comes in while the camera slows down
    const hover=want();
    if(!area){ if(hover&&shown!==hover&&(dark>.6||still)){ shown=hover; wt0=t; dress(); }
      if(!hover&&dark>.995&&t-lastMove>1.5&&dirty<=0) return; } // nothing moves at rest
    const k=area||shown, w=worlds[k], wt=still?6:Math.max(0,t-wt0);
    w.tick(still?6:t,still?9:area?wt-(w.arrive||0):9,still?w.pose:area?wt:w.glimpse??t); // time, time since arrival, time of a run that starts with the visit
    const {e,inside}=camera(); // after tick: a world may move its own camera
    face.uniforms.off.value=area?e*.35:0; face.uniforms.seed.value=Math.floor(t*6);
    air(w); w.span=phone()?1:.47; // the part of the canvas that the story leaves free
    hub.style.opacity=area?1-sm(0,.16,e):'';
    if(inside){ R.render(S2,cam); return; }
    pcam.clearViewOffset(); pcam.position.set(...w.pre[0]); pcam.quaternion.copy(lookQ(V(...w.pre[0]),V(...w.pre[1]))); pcam.fov=w.pre[2]; pcam.aspect=FRAME; pcam.near=.15; pcam.updateProjectionMatrix(); pcam.updateMatrixWorld(true); into(PRE,pcam); const mark=[0,.4].map(y=>V(...w.pre[1]).add(V(0,y,0))), far=mark.map(v=>v.clone().project(pcam)); // the middle of the picture and a point above it: where both views show them
    const thru=area?sm(.36,.56,e):0;
    if(thru>0){ const c=wcam(area), M=new T.Matrix4().compose(c.pos.clone().add(V(0,0,DIST).applyQuaternion(c.q)),c.q,ONE).multiply(new T.Matrix4().makeTranslation(-HOLE.x,-HOLE.y,-HOLE.z)).multiply(cam.matrixWorld);
      M.decompose(pcam.position,pcam.quaternion,pcam.scale); pcam.projectionMatrix.copy(cam.projectionMatrix); pcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse); pcam.updateMatrixWorld(true); into(RT,pcam);
      const o=HOLE.clone().project(cam), sx=HOLE.clone().add(V(.01,0,0)).project(cam).sub(o).x*100, sy=HOLE.clone().add(V(0,.01,0)).project(cam).sub(o).y*100, [n0,n1]=mark.map(v=>{ const q=v.clone().project(pcam); return [HOLE.x+(q.x-o.x)/sx,HOLE.y+(q.y-o.y)/sy]; });
      glass.forEach(({uniforms:g})=>{ const q=g.bb.value, [x,y,top]=[q.x+(far[0].x+1)/2*q.z,q.y+(far[0].y+1)/2*q.w,q.y+(far[1].y+1)/2*q.w], h0=top-y, h1=n1[1]-n0[1], h=h0**(1-thru)*h1**thru, wide=q.z/q.w/FRAME;
        g.a.value.set(x,y,...n0); g.b.value.set(mixed(x,n0[0],thru),mixed(y,n0[1],thru),sx*size.x/2,sy*size.y/2); g.m.value.set(h0/h*wide**thru,h0/h,h1/h*wide**(thru-1),h1/h); }); }
    else glass.forEach(({uniforms:g})=>{ g.a.value.set(0,0,0,0); g.b.value.set(0,0,0,0); g.m.value.set(1,1,1,1); });
    const goal=area||hover===shown?0:1; dark+=(goal-dark)*(still?1:.16);
    glass.forEach(g=>{ g.uniforms.k.value=dark; g.uniforms.thru.value=thru; });
    R.render(S1,cam);
  }
  function resize(){ W=canvas.clientWidth||innerWidth; H=canvas.clientHeight||innerHeight; R.setPixelRatio(ratio); R.setSize(W,H,false); R.getDrawingBufferSize(size); portal(); glass.forEach(g=>g.uniforms.res.value.copy(size)); wake(); }
  ratio=Math.min(devicePixelRatio,innerWidth<=860?1.75:2); resize();
  nodes.forEach(n=>{ const k=n.dataset.area, seen=()=>{ if(n.matches(':focus-visible')) foc=k; wake(); };
    on(n,'pointerenter',()=>{ over=k; wake(); }); on(n,'pointerleave',()=>{ if(over===k) over=null; wake(); });
    on(n,'focus',seen); on(n,'blur',()=>{ if(foc===k) foc=null; wake(); }); if(fine&&n.matches(':hover')) over=k; if(n===document.activeElement) seen(); });
  if(fine) on(window,'pointermove',e=>{ if(still) return; mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1;lastMove=now(); });
  R.compile(S2,cam); dress(); frame(); live=true;
  // the frames of the gym story come after the scene is up; one picture per pause goes to the GPU, never during a flight
  const pause=()=>new Promise(r=>(window.requestIdleCallback||(f=>setTimeout(f,60)))(r)), w=worlds.powerlifter;
  (async()=>{ await pause(); const got={}; await Promise.all(w.later.map(async n=>{ got[n]=await load(n); })); for(const n in got){ do await pause(); while(p!==target&&!dead); if(dead) return; R.initTexture(got[n]); } w.arrived(got); R.compile(S2,cam); wake(); })().catch(err=>console.warn('The gym story is off:',err?.message||'a picture did not load'));
  return api;
}
