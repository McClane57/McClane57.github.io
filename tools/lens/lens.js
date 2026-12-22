// The portrait whose sunglass lenses are holes into three worlds. Progressive: the page works without this file.
// API: const lens = await start(...); lens.open(k) flies in, lens.swap(k) changes world behind a veil, lens.close() flies back, lens.set(k|null) places at once.
// The latest call wins: each one cancels whatever the previous one left unfinished. start() rejects if the scene cannot run.
import * as T from 'three';
import { rooms, TEX, C } from './worlds.js';
import { portrait, X0, WIDE, PX } from './portrait.js';
/* global ART: a hash of the pictures, set by the build, so a browser never mixes old pictures with new code */

const AREAS=['engineer','researcher','powerlifter'];
const mixed=(a,b,u)=>a+(b-a)*u, V=(x,y,z)=>new T.Vector3(x,y,z), clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), sm=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
// the clock of the scene. It stands still while nothing can be seen (another tab, a stall, the picture scrolled away), so no story jumps ahead
let seen=0, lost=0; const clock=r=>{ if(r-seen>.25) lost+=r-seen-.016; seen=Math.max(seen,r); return r-lost; }, now=()=>clock(performance.now()/1000);
// one flight: from `a` with speed va to `b` with speed vb, no jerk at either end; a flight that is turned round keeps its speed for a moment
const path=(a,va,b,vb,d,u)=>{ const u3=u*u*u,u4=u3*u,u5=u4*u; return a+va*d*(u-6*u3+8*u4-3*u5)+(b-a)*(10*u3-15*u4+6*u5)+vb*d*(-4*u3+7*u4-3*u5); };
const bez=(a,b,c,d,t)=>{ const u=1-t; return a.clone().multiplyScalar(u*u*u).addScaledVector(b,3*u*u*t).addScaledVector(c,3*u*t*t).addScaledVector(d,t*t*t); };
const lookQ=(pos,at)=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(pos,at,V(0,1,0)));
const ONE=V(1,1,1), DIST=2.0, CUT=.60; // how far behind the destination camera the world side of the portal sits; the part of the flight on this side of the glass

// Lens outlines, traced on the portrait (a 5x crop starting at 590,140 of the 1142x512 source; 256 px = 1 unit).
const px=(x,y)=>[(590+x/5-571)/256,(256-(140+y/5))/256];
const LENS=[[[340,270],[420,253],[500,261],[566,288],[586,314],[560,365],[510,430],[455,472],[390,488],[325,478],[303,440],[306,360],[320,295]],[[650,326],[662,290],[700,256],[760,238],[810,240],[818,262],[795,330],[760,395],[715,442],[674,458],[656,420],[645,370]]];

// Quality is one thing for the whole site: how many pixels at most, and what happens when the frames come late: step by step fewer pixels, from the second step on plainer shading in every room
const DENSE=1.75, PIXELS=7e6, STEPS=[1,.82,.66,.52], PLAIN=2;
const FREE={wide:.48,tall:.60}; // the part of the canvas a story leaves free (on a phone with a little more, for a page that bounces); the rest is not drawn
const FRAME=900/620; // the shape of the small picture of a world
// Between two stories bands in the page's colours run across the screen, like the ones between the scenes of the gym: [lead in %, colour]
const BANDS=[[0,'#FFC46B'],[24,'#FFF3E6'],[7,'#FF7A33'],[13,'#F0357F'],[26,'#C42848'],[4,'#FF5C4D'],[20,'#FFC46B'],[10,'#FFF3E6'],[29,'#F0357F'],[16,'#FF7A33']], STEP=100/BANDS.length;
const PAINT='linear-gradient('+BANDS.map(([,c],i)=>`${c} ${i*STEP}% ${(i+1)*STEP}%`).join()+')';
const edge=(x,far)=>({opacity:1,clipPath:`polygon(${BANDS.flatMap(([d],i)=>[`${x+d}% ${i*STEP}%`,`${x+d}% ${(i+1)*STEP+.1}%`]).join()},${far}% 100%,${far}% 0%)`});

export async function start(o){
  const R=new T.WebGLRenderer({canvas:o.canvas,antialias:true,powerPreference:'high-performance'}), job={};
  R.debug.checkShaderErrors=false; // asking for the logs makes the page wait for the compiler; turn it on while working on a shader
  try { return await build(R,job,o); }
  catch(err){ job.kill?.(); if(!R.getContext().isContextLost()) R.forceContextLoss(); throw err; } // whatever failed, release the GPU and the listeners
}
async function build(R,job,{canvas,veil,hub,nodes,base,still,fine,onLost,first}){
  const ac=new AbortController(), on=(el,type,f)=>el.addEventListener(type,f,{signal:ac.signal});
  let dead=false, live=false, gen=0, settle=()=>{};
  const unveil=()=>veil.getAnimations().forEach(a=>a.cancel());
  const kill=job.kill=()=>{ if(dead) return; dead=true; gen++; ac.abort(); unveil(); settle(); R.dispose(); };
  on(canvas,'webglcontextlost',()=>{ kill(); if(live) onLost(); });
  const load=async n=>{ const x=await new T.TextureLoader().loadAsync(base+n+'.webp'+(n==='portrait'?'':'?v='+ART)); if(!/-[mz]$/.test(n)) x.colorSpace=T.SRGBColorSpace; x.anisotropy=8; return x; };
  const [tex,mask,relief,...pics]=await Promise.all(['portrait','portrait-m','portrait-z',...TEX].map(load));
  const go_on=async()=>{ await new Promise(r=>setTimeout(r,0)); if(dead) throw new Error('WebGL context lost while loading'); }; await go_on(); // the work before the first frame is cut into pieces: the page stays quick meanwhile
  const photos=Object.fromEntries(TEX.map((n,i)=>[n,pics[i]]));
  let W=1,H=1,ratio=1; const phone=()=>W<=860;
  const cam=new T.PerspectiveCamera(35,1,.01,500), pcam=new T.PerspectiveCamera(35,1,.01,500), size=new T.Vector2();
  const S2=new T.Scene(); S2.background=new T.Color(C.paper); S2.fog=new T.Fog(C.paper,8,30);
  const rt=(w,h,samples=4)=>{const r=new T.WebGLRenderTarget(w,h,{samples});r.texture.colorSpace=T.SRGBColorSpace;return r;}, PRE=rt(900,620), RT=rt(4,4,2), ROOM=Object.fromEntries(AREAS.map(k=>{ const r=rt(4,4), x=r.texture; x.generateMipmaps=true; x.minFilter=T.LinearMipmapLinearFilter; return [k,r]; })); // PRE and RT belong to a flight, RT has its real size only then; ROOM: the three rooms as they are seen, tiny, from outside
  const worlds={}; for(const [k,make] of rooms(photos)){ worlds[k]=make(); S2.add(worlds[k].g); await go_on(); }
  for(const x of [tex,mask,...pics]){ R.initTexture(x); await go_on(); }

  /* the portrait (portrait.js), and a portal surface in each lens */
  const shapes=LENS.map(l=>new T.SplineCurve([...l,l[0]].map(a=>new T.Vector2(...px(...a)))).getPoints(60)), me=portrait({tex,mask,relief:relief.image,shapes,paper:C.paper}), S1=me.S; me.bake(R);
  // A and B are two rooms seen from outside, `mixv` changes one for the other strip by strip. `pre` is the room of the flight, framed and readable from afar; `thru` changes it, strip by strip too, for the view seen through the hole. Both are drawn at one place and size while they change (a, b and m below), so there is one figure and no seam.
  // r: the way out to the rim and how near it is. The rim bends what is behind it, colours apart; the side wall of the glass shows where one looks at it aslant
  const glass=me.glass.map(({geo,box:[x0,x1,y0,y1]},i)=>{ const w=x1-x0,h=y1-y0;
    const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{...me.u,A:{value:null},B:{value:null},mixv:{value:0},on:{value:0},gleam:{value:-9},ex:{value:new T.Vector2(1,1)},gain:{value:0},side:{value:i?.42:0},shift:{value:new T.Vector2()},flown:{value:0},map:{value:RT.texture},pre:{value:PRE.texture},go:{value:0},bb:{value:new T.Vector4(x0-w*.02,y0-h*.02,w*1.04,h*1.04)},res:{value:new T.Vector2(1,1)},thru:{value:0},a:{value:new T.Vector4()},b:{value:new T.Vector4()},f:{value:new T.Vector4(1,1,1,1)}},
      vertexShader:me.GLASS,
      fragmentShader:`varying vec2 p;varying vec3 r,w;uniform sampler2D A,B,map,pre,t;uniform vec4 bb,a,b,f;uniform vec2 res,shift,ex;uniform vec3 sun;uniform float mixv,on,gain,side,flown,go,thru,life,gleam;
      // a room behind dark glass is never brighter than the sunlit skin beside it; on the flight it comes up to its own light
      vec3 tone(vec3 c,float e){ c*=mix(e,1.,flown); float l=dot(c,vec3(.3,.6,.1)); return mix(mix(vec3(l),c,1.25)/(1.+max(0.,l-.34)*1.3),c,flown); }
      float h(float n){return fract(sin(n*91.7+13.1)*4375.5);}
      vec3 seen(vec2 q){ vec2 d=q-b.xy, uv=clamp((q-bb.xy)/bb.zw+shift,.004,.996); float row=h(floor(p.y*52.)), e=smoothstep(0.,.35,mixv*1.35-row), g=smoothstep(0.,.35,go*1.35-row); vec3 c=vec3(0.);
        if(g<1.){ if(e<1.) c+=tone(texture2D(A,uv).rgb,ex.x)*(1.-e); if(e>0.) c+=tone(texture2D(B,uv).rgb,ex.y)*e; }
        if(g>0.){ float s=smoothstep(0.,.14,thru*1.14-row); vec3 z=vec3(0.); if(s<1.) z+=texture2D(pre,(a.xy+d*f.xy-bb.xy)/bb.zw+shift*(1.-thru)).rgb*(1.-s); z=tone(z,ex.y); if(s>0.) z+=texture2D(map,(gl_FragCoord.xy+(a.zw+d*f.zw-p)*b.zw)/res).rgb*s; c=mix(c,z,g); } return c; }
      void main(){ vec2 n=r.xy; float q=r.z; vec3 glass=texture2D(t,vec2((p.x-(${X0.toFixed(5)}))/${WIDE.toFixed(3)},p.y/2.+.5)).rgb, V=normalize(cameraPosition-w);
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
        gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}`});
    const o=new T.Mesh(geo,mat); o.frustumCulled=false; o.renderOrder=2; S1.add(o); return mat; });
  // light over everything for the moment in which the camera goes through the glass
  const S3=new T.Scene(), flash=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{k:{value:0},rim:{value:0},tear:{value:0},asp:{value:1}},vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'varying vec2 v;uniform float k,rim,asp,tear;float h(float n){return fract(sin(n*91.7+3.1)*4375.5);}void main(){ float row=floor(v.y*17.+3.*h(floor(v.y*5.))), g=h(row+floor(tear*3.)*7.); if(tear>0.&&g>.45&&abs(v.x)>1.-tear*.42*(g-.45)/.55-.05*tear*sign(v.x)*h(row+9.)){ float c=h(row*1.7)*4.; vec3 b=c<1.?vec3(.92,.036,.21):c<2.?vec3(1.,.195,.033):c<3.?vec3(1.,.55,.147):vec3(.10,.012,.045); gl_FragColor=vec4(b,1.);\n#include <colorspace_fragment>\n return; } float d=length(v*vec2(.86,1.)), s=(v.x*.8+v.y*.6-(1.-rim)*2.6+1.1)/.42, streak=exp(-s*s), a=k*(.35+.65*streak)+rim*smoothstep(.95,1.45,d)*.45; gl_FragColor=vec4(mix(vec3(1.,.62,.50),vec3(1.,.95,.86),streak),clamp(a,0.,1.));\n#include <colorspace_fragment>\n}'})); flash.frustumCulled=false; S3.add(flash);
  const HOLE=V(...px(440,372),0);

  /* state */
  let area=null, shown='engineer', over=null, foc=null, target=0, p=0, from=0, speed=0, v0=0, vEnd=0, t0=0, dur=1, wt0=now(), visits=0, land=null, landed=-9, dirty=4, lastMove=now(), resting=false, life=0, born=null, begun=null, pace=1, lean=0, leanV=0, go=0, pointed=null, turn=0;
  const EXPO={engineer:.95,researcher:.36,powerlifter:.50}, SOON=[.15,.23], eyes=[0,1].map(()=>({cur:'engineer',next:null,k:0,on:0})), clk={engineer:0,researcher:11,powerlifter:0}; let gymReady=false, idle=0, aim='engineer', aimed=0, eyeT=0, hovered=null, since=0, tear=0; // both lenses show one room, aim; the far one is a little late
  const land_={in:0,inV:0,back:0,backV:0}; // what is left of the speed when the camera arrives, on a spring: in the room, and in front of the portrait
  const mouse={x:0,y:0,sx:0,sy:0};
  const wcam=k=>{ const c=phone()?worlds[k].phone:worlds[k].cam, pos=V(...c[0]), at=V(...c[1]), room=W*.47/H, need=worlds[k].fit;
    const fov=!phone()&&need>room?Math.min(worlds[k].wide||90,360/Math.PI*Math.atan(Math.tan(c[2]*Math.PI/360)*need/room)):c[2]; // a narrow window sees further up and down, so nothing slips under the story
    return {pos,q:lookQ(pos,at),fov}; };
  const wake=()=>{dirty=4;lastMove=now();}, only=k=>{ for(const a of AREAS) worlds[a].g.visible=a===k; };
  function dress(){ only(area||shown); wake(); }
  settle=()=>{ const l=land; land=null; l?.(); };
  const want=()=>over||foc; // the card under the pointer, else the one with visible keyboard focus
  const portal=()=>{ const k=p!==target?Math.min(1,Math.sqrt(2.1e6/(size.x*size.y))):0; RT.setSize(Math.max(4,Math.round(size.x*k)),Math.max(4,Math.round(size.y*k))); };
  function finish(){ p=target; landed=now(); const v=speed; speed=0; if(!still){ if(p){ land_.inV+=v*DIST*.5/(1-CUT); } else { land_.backV-=v*9; me.wave(.75); me.nudge(-.10); } }
    if(!p&&area){ clk[area]=Math.max(0,now()-wt0); aim=area; aimed=eyeT; hovered=null; eyes.forEach(q=>{ q.cur=area; q.next=null; q.k=0; }); shown=area; area=null; } portal(); dress(); settle(); }
  function place(k){ area=k; if(k) shown=k; target=k?1:0; speed=0; go=k?1:0; land_.in=land_.inV=land_.back=land_.backV=0; wt0=landed=now(); p=target; if(!p) area=null; portal(); dress(); settle(); }
  function fly(to,d){ settle(); target=to; from=p; v0=to&&!p?.16:speed; vEnd=to?.34:-.42; t0=now(); dur=d; if(still||p===to){ finish(); return Promise.resolve(); } if(to) me.wave(-.55); portal(); wake(); return new Promise(r=>{land=r;}); }
  const api={
    async open(k){ const id=++gen; unveil(); if(!warm){ await Promise.race([warming,new Promise(r=>setTimeout(r,1200))]); if(id!==gen||dead) return; } if(area!==k){ wt0=now(); go=0; } area=shown=k; dress(); return fly(1,visits++?1.45:2.0); },
    close(){ gen++; unveil(); return area?fly(0,1.25):Promise.resolve(); },
    set(k){ gen++; unveil(); place(k); },
    async swap(k,mid){ const id=++gen; unveil(); if(still){ place(k); mid(); return; } veil.style.background=PAINT;
      try { await veil.animate([edge(-30,-40),edge(100,-40)],{duration:230,easing:'cubic-bezier(.45,0,.7,1)',fill:'forwards'}).finished; } catch { return; } // cancelled by a newer call
      if(id!==gen||dead) return; unveil(); place(k); mid(); veil.animate([edge(-30,140),edge(100,140)],{duration:300,easing:'cubic-bezier(.3,0,.5,1)'}); },
    cancel(){ gen++; unveil(); }, // a swap called off before the next world was placed: the scene stays as it is
    still(v){ still=v; if(v){ mouse.x=mouse.y=mouse.sx=mouse.sy=0; me.rest(); life=0; lean=leanV=0; land_.in=land_.inV=land_.back=land_.backV=0; if(p!==target) place(target?area:null); } wake(); },
    rest(v){ if(resting&&!v) wake(); resting=v; }, // the picture is scrolled out of sight: draw nothing
    flying:()=>p!==target, skip(){ if(p!==target) t0=-99; },
    state:()=>({area,shown,p,target,ratio,q,warm,cover,world:area||(want()===shown?shown:null),eyes:eyes.map(q=>q.next||q.cur),life,portal:[RT.width,RT.height]}), freeze(x){ p=target=from=x; go=1; wake(); }, // freeze: for screenshots of the flight
  };

  /* camera: hub framing, then past his cheek and into the near lens, then the same camera inside the world */
  const rest=V(0,0,4), hp=V(0,0,4);
  function camera(dt){
    const asp=W/H, at=phone()?V(.16,.13,0):V(.06,.28,0); rest.copy(at);
    // pixels per unit on a phone: the same formula as --u in the page's CSS
    const u=Math.min(W/1.22,H*.3447,H>520?(H*.5-172)/.81:1e9); rest.z=phone()?H/2/Math.tan(35*Math.PI/360)/u:3.98; me.u.eye.value.copy(rest); hp.copy(rest);
    const m=1-Math.exp(-dt*4); mouse.sx+=(mouse.x-mouse.sx)*m; mouse.sy+=(mouse.y-mouse.sy)*m;
    const spring=(x,v,goal,w,d)=>{ for(let i=0,k=Math.max(1,Math.ceil(dt/.01)),h=dt/k;i<k;i++){ v+=((goal-x)*w*w-2*d*w*v)*h; x+=v*h; } return [x,v]; };
    [lean,leanV]=spring(lean,leanV,!area&&!still&&(want()||pointed!==null)?1:0,5.2,.72); [land_.in,land_.inV]=spring(land_.in,land_.inV,0,7.5,.52); [land_.back,land_.backV]=spring(land_.back,land_.backV,0,6.8,.50);
    const calm=1-sm(0,.3,p); hp.x+=(mouse.sx*.20+life*.030*Math.sin(idle*.27))*calm; hp.y-=(mouse.sy*.10+life*.016*Math.sin(idle*.21+1))*calm; hp.lerp(HOLE,lean*.05); hp.z+=land_.back;
    const e=clamp(p), hq=lookQ(hp,at.clone().lerp(HOLE,lean*.05)); let pos=hp,q=hq,f=35,inside=false,side=0;
    if(area&&e>0){ const w=wcam(area);
      if(e<CUT){ const t0_=e/CUT, t=.80*t0_+.20*t0_**6; pos=bez(hp,V(mixed(hp.x,HOLE.x,.55)-.55,HOLE.y-.36,mixed(hp.z,0,.52)),HOLE.clone().add(V(-.03,-.01,.62)),HOLE.clone().setZ(.012),t); // low past his jaw, then straight through the glass
        const aim=lookQ(pos,HOLE.clone().setZ(Math.min(-.02,pos.z-.6)).lerp(HOLE,1-sm(.55,.95,t))); q=hq.clone().slerp(aim,sm(0,.55,t)).slerp(new T.Quaternion(),sm(.62,1,t)); q.multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),-.075*Math.sin(Math.PI*sm(.05,1,t)))); f=mixed(35,w.fov,sm(.15,1,t)); }
      else { const t=(e-CUT)/(1-CUT), a=.80, b=.50, g=t*(a+t*(3-2*a-b+t*(a+b-2))); pos=w.pos.clone().add(V(0,-.35*land_.in,DIST*(1-g)-land_.in).applyQuaternion(w.q)); q=w.q.clone().multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-.05*land_.in)); f=w.fov+Math.sin(Math.PI*t)*(phone()?3:9); inside=true; side=sm(.2,1,t); }
      if(fine&&!still&&inside) pos=pos.clone().add(V(mouse.sx*.22,-mouse.sy*.10,0).multiplyScalar(sm(.9,1,e)).applyQuaternion(q)); }
    cam.position.copy(pos); cam.quaternion.copy(q); cam.fov=f; cam.aspect=asp; cam.near=inside?.15:.004; // only the flight through the lens needs to see that close
    if(side>0){ if(phone()) cam.setViewOffset(W,H,0,H*.27*side,W,H); else cam.setViewOffset(W,H,W*.255*side,0,W,H); } else cam.clearViewOffset(); // make room for the story
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); return {e,inside};
  }
  const air=w=>{ S2.background.set(w.bg); S2.fog.color.set(w.bg); [S2.fog.near,S2.fog.far]=w.fog||[50,90]; };
  const into=(target_,c)=>{ R.setRenderTarget(target_); R.render(S2,c); R.setRenderTarget(null); };

  // The rooms from outside: the same framing whatever the lens, and the eye really moves in front of it, so what is far in the room follows the viewer
  function peep(w,k=1){ const s=1.7*k, dx=clamp((cam.position.x-rest.x)*s,-.7,.7), dy=clamp((cam.position.y-rest.y)*s,-.35,.35); pcam.clearViewOffset(); pcam.position.set(...w.pre[0]); pcam.position.x+=dx; pcam.position.y+=dy; pcam.quaternion.copy(lookQ(pcam.position,V(...w.pre[1]))); pcam.fov=w.pre[2]; pcam.aspect=FRAME; pcam.near=.15; pcam.updateProjectionMatrix(); pcam.updateMatrixWorld(true); }
  function room(k,t){ const w=worlds[k]; only(k); w.small=false; w.span=1; w.tick(still?6:t,9,still?w.pose:k==='powerlifter'&&!gymReady?0:clk[k]); air(w); peep(w); into(ROOM[k],pcam); }
  // At rest the glasses are black and one room is a faint reflection deep in them; it changes now and then, strip by strip. A card brings its room: the card moves first, then the near lens opens, then the far one
  function look(dt,hover){ eyeT+=dt; if(hover!==hovered){ hovered=hover; since=eyeT; }
    if(!area){ if(hover&&hover!==aim){ aim=hover; aimed=eyeT; } else if(!hover&&!still&&pointed===null&&eyeT-aimed>9&&!eyes[1].next){ aim=AREAS[(AREAS.indexOf(aim)+1)%3]; aimed=eyeT; } }
    eyes.forEach((q,i)=>{ const late=eyeT-since>=SOON[i];
      if(q.next){ q.k+=dt/(hover?.34:.95); if(q.k>=1){ q.cur=q.next; q.next=null; q.k=0; } }
      else if(!area&&q.cur!==aim&&(still||eyeT-aimed>=(hover?SOON[i]:i*.3))){ if(still) q.cur=aim; else { q.next=aim; q.k=0; } }
      const on=area||hover&&(late||still)||pointed===i?1:0, d=on-q.on, v=dt/(area?.30:on?.46:.75); q.on=still||Math.abs(d)<=v?on:q.on+Math.sign(d)*v; });
  }

  let last=0, slow=0, n=0, fine_=0, tries=0, count=0, q=0, cover=0;
  const quality=v=>{ q=clamp(v,0,STEPS.length-1); AREAS.forEach(k=>worlds[k].lite(q>=PLAIN)); resize(); };
  function frame(ts){
    if(dead) return; requestAnimationFrame(frame);
    if(document.hidden||!canvas.clientWidth) return; // hidden on Research and CV
    if(canvas.clientWidth!==W||canvas.clientHeight!==H) resize();
    const flying=p!==target; if(resting&&!flying||still&&dirty<=0) return; const t=ts?clock(ts/1000):now(); begun??=t; // ts: the display's own clock, so steps are even
    const hover=want(), quiet=!flying&&t-lastMove>2.5&&!me.busy();
    if(!area&&pace<=0&&quiet&&dirty<=0) return; // nobody has touched anything for a while: the scene has come to rest
    const calm=area?quiet&&t-wt0>4&&!worlds[area].smooth:quiet&&!hover; if(t-last<(calm?.030:.007)) return;
    const real=t-last, dt=Math.min(.05,real); last=t; dirty--; count++;
    // drop resolution rather than frames on a slow GPU, on Home, in flight and in the rooms alike; ten good seconds earn one step back, twice at most
    if(!calm&&real<.12&&t-begun>2){ slow+=real; if(++n>=(flying?24:60)){ const mean=slow/n; slow=n=0; if(mean>(flying?.026:.022)){ fine_=0; if(q<STEPS.length-1) quality(q+1); } else if(q&&!flying&&mean<.0175&&++fine_>=10&&tries<2){ tries++; fine_=0; quality(q-1); } } } else slow=n=0;
    if(flying){ const u=dur?clamp((t-t0)/dur):1, was=p; p=path(from,v0,target,vEnd,dur,u); if(real>0) speed=(p-was)/real; if(u>=1){ speed=vEnd; finish(); } else if(target&&u>.84) settle(); } // the story comes in while the camera slows down
    pace=clamp(pace+(t-lastMove>60&&!area?-dt/3:dt*2)); const step=dt*pace; idle+=step;
    if(!still&&!area){ born??=t; const was=life; life=sm(.25,2.2,t-born); if(!was&&life) me.wave(1.35,[400,300]); } // one wave from the back of his head outwards, then the sun crosses the glass
    look(dt,hover); go=clamp(go+dt/.42*(area?1:-1)); if(still) go=area?1:0;
    const k=area||shown, w=worlds[k], wt=still?6:Math.max(0,t-wt0);
    if(area){ only(k); w.small=phone(); w.span=phone()?1:.47; // the part of the canvas that the story leaves free
      w.tick(still?6:t,still?9:wt-(w.arrive||0),still?w.pose:wt); } // time, time since arrival, time of a run that starts with the visit
    const {e,inside}=camera(dt); // after tick: a world may move its own camera
    if(area) air(w);
    if(area||hub.style.opacity){ hub.style.opacity=area?1-sm(.02,.17,e):''; hub.style.setProperty('--go',area?sm(0,.22,e).toFixed(3):0); }
    const z=(e-CUT)/.05, lit=area&&!still&&flying?Math.exp(-z*z):0, rim=area&&!still&&inside?1-sm(0,.10,e-CUT):0; tear=area&&!still&&flying?Math.max(0,1-Math.abs(e-CUT)/.055):0; flash.material.uniforms.tear.value=tear; me.u.tear.value.set(tear,size.x,size.y); flash.material.uniforms.k.value=lit*.38; flash.material.uniforms.rim.value=inside?rim:1; flash.material.uniforms.asp.value=W/H;
    const shine=()=>{ if(lit<.004&&rim<.004&&!tear) return; R.autoClear=false; R.render(S3,cam); R.autoClear=true; };
    me.M.near+=((still||!me.M.on?0:t-lastMove<1.6?1:.35)-me.M.near)*(1-Math.exp(-dt*2.6)); if(!inside) me.tick(step,{calm:1-sm(0,.25,e),flight:area?sm(.05,.9,e/CUT):0,life:still?0:life});
    if(inside){ cover=flying?0:still?1:sm(.45,1.05,t-landed); if(cover){ const f=phone(); R.setScissor(0,0,f?W:W*mixed(1,FREE.wide,cover),H); if(f){ const h=H*mixed(1,FREE.tall,cover); R.setScissor(0,H-h,W,h); } } R.setScissorTest(cover>0); R.render(S2,cam); R.setScissorTest(false); shine(); return; }
    const all=[...new Set(eyes.flatMap(q=>[q.cur,q.next]))].filter(Boolean); let far=null, mark=null;
    if(go<1){ all.forEach((k,i)=>{ if(!still) clk[k]+=step; if(still||dirty>0||flying||(count+i)%(Math.max(all.length,2)*(q?2:1))===0) room(k,t); }); }
    if(area){ only(k); air(w); if(go<1&&k!=='powerlifter') w.tick(still?6:t,still?9:wt-(w.arrive||0),still?w.pose:wt); peep(w,1-sm(.05,.3,e)); if(e<.52) into(PRE,pcam); mark=[0,.4].map(y=>V(...w.pre[1]).add(V(0,y,0))); far=mark.map(v=>v.clone().project(pcam)); } // the middle of the picture and a point above it: where both views show them
    const thru=area?sm(.35,.52,e):0; // from .52 on the framed picture is not seen, nor drawn
   
    if(thru>0){ const c=wcam(area), M=new T.Matrix4().compose(c.pos.clone().add(V(0,0,DIST).applyQuaternion(c.q)),c.q,ONE).multiply(new T.Matrix4().makeTranslation(-HOLE.x,-HOLE.y,-HOLE.z)).multiply(cam.matrixWorld);
      M.decompose(pcam.position,pcam.quaternion,pcam.scale); pcam.projectionMatrix.copy(cam.projectionMatrix); pcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse); pcam.updateMatrixWorld(true); into(RT,pcam);
      const o=HOLE.clone().project(cam), sx=HOLE.clone().add(V(.01,0,0)).project(cam).sub(o).x*100, sy=HOLE.clone().add(V(0,.01,0)).project(cam).sub(o).y*100, [n0,n1]=mark.map(v=>{ const q=v.clone().project(pcam); return [HOLE.x+(q.x-o.x)/sx,HOLE.y+(q.y-o.y)/sy]; });
      glass.forEach(({uniforms:g})=>{ const q=g.bb.value, [x,y,top]=[q.x+(far[0].x+1)/2*q.z,q.y+(far[0].y+1)/2*q.w,q.y+(far[1].y+1)/2*q.w], h0=top-y, h1=n1[1]-n0[1], h=h0**(1-thru)*h1**thru, wide=q.z/q.w/FRAME;
        g.a.value.set(x,y,...n0); g.b.value.set(mixed(x,n0[0],thru),mixed(y,n0[1],thru),sx*size.x/2,sy*size.y/2); g.f.value.set(h0/h*wide**thru,h0/h,h1/h*wide**(thru-1),h1/h); }); }
    else glass.forEach(({uniforms:g})=>{ g.a.value.set(0,0,0,0); g.b.value.set(0,0,0,0); g.f.value.set(1,1,1,1); });
    glass.forEach(({uniforms:g},i)=>{ const q=eyes[i]; g.A.value=ROOM[q.cur].texture; g.B.value=ROOM[q.next||q.cur].texture; g.mixv.value=q.k; g.on.value=q.on; g.gain.value=still?q.on:sm(.15,.8,area?1:life); g.ex.value.set(EXPO[q.cur],EXPO[area||q.next||q.cur]); { const u=born===null?-1:t-born-1.05-i*.10; g.gleam.value=still||area||u<0?-9:-.12+(u%23)/.50; } g.go.value=go; g.thru.value=thru; g.flown.value=sm(.1,.5,e); g.shift.value.x=(i?-.03:.03)*(1-sm(.05,.3,e)); });
    const near=sm(.24,.56,e); me.u.smear.value.set((HOLE.x-X0)/WIDE,HOLE.y/2+.5,flying?Math.min(.16,Math.abs(speed)*near*.13):0);
    me.dust(size.y/2/Math.tan(cam.fov*Math.PI/360)); R.render(S1,cam); shine();
  }
  function resize(){ W=canvas.clientWidth||innerWidth; H=canvas.clientHeight||innerHeight; const best=Math.min(devicePixelRatio,DENSE,Math.sqrt(PIXELS/(W*H))); ratio=Math.max(Math.min(best,.75),best*STEPS[q]); R.setPixelRatio(ratio); R.setSize(W,H,false); R.getDrawingBufferSize(size); portal(); const u=(phone()?Math.min(W/1.22,H*.3447):H*.3984)*ratio, w=Math.round(clamp(u*.24*2.2,160,600)); for(const k of AREAS) ROOM[k].setSize(w,Math.round(w/FRAME)); // two pixels of a room for one of the glass
    glass.forEach(g=>g.uniforms.res.value.copy(size)); wake(); }
  resize();
  // the pointer over the picture: where it is there, how fast it goes, and which lens lies under it
  const spot=e=>{ const h=Math.tan(35*Math.PI/360)*rest.z, r=canvas.getBoundingClientRect(); return new T.Vector2(rest.x+((e.clientX-r.left)/W*2-1)*h*W/H,rest.y-((e.clientY-r.top)/H*2-1)*h); };
  const hit=q=>{ const i=shapes.findIndex(s=>{ let c=false; for(let a=0,b=s.length-1;a<s.length;b=a++) if((s[a].y>q.y)!==(s[b].y>q.y)&&q.x<(s[b].x-s[a].x)*(q.y-s[a].y)/(s[b].y-s[a].y)+s[a].x) c=!c; return c; }); return i<0?null:i; }, shows=i=>eyes[i].next||eyes[i].cur;
  const point=i=>{ if(i===pointed) return; pointed=i; hub.style.cursor=i===null?'':'pointer'; const k=i===null?null:shows(i); nodes.forEach(n=>{ const on=n.dataset.area===k; if(on!==n.classList.contains('wake')){ n.classList.toggle('wake',on); n.dispatchEvent(new CustomEvent('lens',{detail:on})); } }); wake(); };
  on(hub,'click',e=>{ if(area||p!==target||e.target.closest('a')) return; const q=spot(e), i=hit(q); if(i!==null){ const k=shows(i); point(null); location.hash=k; } else if(!still){ me.wave(.8,[(q.x-X0)*PX,(1-q.y)*PX]); wake(); } });
  nodes.forEach(n=>{ const k=n.dataset.area, seen=()=>{ if(n.matches(':focus-visible')) foc=k; wake(); };
    on(n,'pointerenter',()=>{ over=k; wake(); }); on(n,'pointerleave',()=>{ if(over===k) over=null; wake(); });
    on(n,'focus',seen); on(n,'blur',()=>{ if(foc===k) foc=null; wake(); }); if(fine&&n.matches(':hover')) over=k; if(n===document.activeElement) seen(); });
  if(fine){ let was=null; on(window,'pointermove',e=>{ if(area||p!==target){ was=null; point(null); } else { const q=spot(e), M=me.M; const card=e.target.closest?.('a'); point(card?null:hit(q)); if(was&&!still){ M.vx=clamp(M.vx+(q.x-was.x)*5,-1.4,1.4); M.vy=clamp(M.vy+(q.y-was.y)*-5,-1.4,1.4); } was=q; M.on=!card; M.x=(q.x-X0)*PX; M.y=(1-q.y)*PX; }
      if(still) return; mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1;lastMove=now(); });
    on(document.documentElement,'pointerleave',()=>{ was=null; mouse.x=mouse.y=0; me.M.on=false; point(null); }); }
  // The browser compiles beside the page, not in its way. First what the first picture needs, then the rest; a room drawn into a lens and a room on the screen are two programs
  const ready=async(to,...s)=>{ R.setRenderTarget(to); const jobs=s.map(x=>R.compileAsync(x,cam)); R.setRenderTarget(null); await Promise.all(jobs); if(dead) throw new Error('WebGL context lost while compiling'); };
  const face=()=>ready(null,S1,S3), lens=()=>ready(ROOM.engineer,S2), hall=()=>ready(null,S2); let warm=false;
  if(first) await hall(); else { await face(); await lens(); }
  const warming=(async()=>{ if(first){ await face(); await lens(); } else await hall(); warm=true; })().catch(()=>{});
  dress(); frame(); live=true;
  // the frames of the gym story come after the scene is up; one picture per pause goes to the GPU, never during a flight
  const pause=()=>new Promise(r=>(window.requestIdleCallback||(f=>setTimeout(f,60)))(r)), w=worlds.powerlifter;
  (async()=>{ await pause(); const got={}; await Promise.all(w.later.map(async n=>{ got[n]=await load(n); })); for(const n in got){ do await pause(); while(p!==target&&!dead); if(dead) return; R.initTexture(got[n]); } w.arrived(got); await lens(); await hall(); gymReady=true; clk.powerlifter=0; wake(); })().catch(err=>console.warn('The gym story is off:',err?.message||'a picture did not load'));
  return api;
}
