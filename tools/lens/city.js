// Engineer: a city on a circuit board. Datacenters are chips, roads are traces that only turn by 45 degrees, taxis carry the traffic.
// One round: a digger lays the road to a new datacenter, N+1 comes up, then one of the others goes dark and its taxis take the new road.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { part, limb } from './gnome.js';
const mixed=(a,b,u)=>a+(b-a)*u, rnd=(()=>{let s=23;return(a=0,b=1)=>{s=(s*16807)%2147483647;return a+(b-a)*(s/2147483647);};})(), sm=T.MathUtils.smoothstep, clamp=T.MathUtils.clamp;
const frag=s=>s.replace(/}\s*$/,'\n#include <colorspace_fragment>\n}');
export const FLOOR=-4, LOOP=28, SKY=0xFF9E86;
const INK=0x2B1833, CREAM=0xFFF3E2, GOLD=0xF2B23C, PINK=0xF0357F, GLASS=0x1B2340, TEAL=0x12B5A0;
const HAZE=`vec3 haze(vec3 c,vec3 w){ float d=length(w-cameraPosition), a=(w.x-cameraPosition.x)/max(8.,cameraPosition.z-w.z); return mix(c,mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a)),smoothstep(34.,120.,d)*.92); }`;
const WORLD='varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}';

// toy material: soft low sun from the right. tint marks the lamps (windows): they come on one after another as lit goes from 0 to 1
const toy=()=>new T.ShaderMaterial({uniforms:{lit:{value:1},warn:{value:0},dim:{value:1}},
  vertexShader:'attribute vec3 color;attribute float tint;varying vec3 k,n,w;varying float l;void main(){k=color;l=tint;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:frag(`varying vec3 k,n,w;varying float l;uniform float lit,warn,dim;${HAZE}
    void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),L=normalize(vec3(.62,.60,.50)); float d=dot(N,L)*.5+.5;
      vec3 c=k*mix(vec3(.46,.26,.44),vec3(1.22,1.10,.98),smoothstep(.20,.88,d))+k*vec3(.34,.14,.22)*max(0.,-N.y)+vec3(1.,.55,.45)*pow(1.-max(0.,dot(N,V)),3.)*.22+vec3(.28)*pow(max(0.,dot(reflect(-L,N),V)),24.);
      if(l>0.){ float on=smoothstep(l-.02,l,lit); c=mix(c,vec3(1.,.80,.30)*1.25,on); c=mix(c,vec3(.95,.05,.10),warn*(1.-on)); }
      c=mix(c*vec3(.50,.42,.56),c,dim); gl_FragColor=vec4(haze(c,w),1.); }`)});
const box=(w,h,d)=>new T.BoxGeometry(w,h,d);
function round(w,h,d,r){ const s=new T.Shape(), a=w/2-r, b=d/2-r; s.absarc(a,b,r,0,Math.PI/2); s.absarc(-a,b,r,Math.PI/2,Math.PI); s.absarc(-a,-b,r,Math.PI,Math.PI*1.5); s.absarc(a,-b,r,Math.PI*1.5,Math.PI*2); const g=new T.ExtrudeGeometry(s,{depth:h-.08,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:5}); g.rotateX(-Math.PI/2); g.translate(0,.04,0); return g; }

// a datacenter that is also a chip: gull-wing pins on two sides, a wall of racks in front, fans on the roof
function center({w,h,d,body=0x3B1C58,trim=PINK}){ const g=[part(round(w,h,d,.22),body,{at:[0,.30,0]}),part(round(w+.12,.20,d+.12,.24),trim,{at:[0,h+.22,0]}),part(round(w+.12,.14,d+.12,.24),trim,{at:[0,.26,0]})];
  const pins=6; for(const s of [-1,1]) for(let i=0;i<pins;i++){ const z=(i-(pins-1)/2)*d/(pins+.2); g.push(part(box(.34,.10,.26),GOLD,{at:[s*(w/2+.14),.86,z]}),part(box(.10,.86,.26),GOLD,{at:[s*(w/2+.28),.46,z]}),part(box(.42,.10,.26),GOLD,{at:[s*(w/2+.46),.06,z]})); }
  const cols=5, rows=7, X=c=>(c-(cols-1)/2)*w*.175; for(let r=0,i=0;r<rows;r++) for(let c=0;c<cols;c++,i++){ const y=.66+r*(h-.75)/(rows-1); if(Math.abs(X(c))>.6||y>1.45) g.push(part(box(w*.135,.17,.04),GLASS,{tint:.04+.94*i/(cols*rows),at:[X(c),y,d/2+.045]})); }
  g.push(part(box(1.15,1.25,.07),trim,{at:[0,.85,d/2+.04]}),part(box(.95,1.1,.05),GLASS,{at:[0,.78,d/2+.07],tint:.03}));
  for(const s of [-1,1]) g.push(part(new T.CylinderGeometry(.55,.62,.22,24),CREAM,{at:[s*w*.24,h+.50,-.1]}),part(new T.CylinderGeometry(.42,.42,.05,24),INK,{at:[s*w*.24,h+.62,-.1]}),...[0,1,2,3].map(k=>part(box(.78,.04,.12),CREAM,{at:[s*w*.24,h+.655,-.1],rot:[0,k*Math.PI/4,0]})));
  return mergeGeometries(g); }
function taxi(){ const Y=0xFFC414, check=(s,y,o)=>Array.from({length:8},(_,i)=>part(box(.085,.07,.03),(i+o)%2?INK:CREAM,{at:[-.30+i*.085,y,s*.395]}));
  return mergeGeometries([part(round(1.5,.34,.74,.16),Y,{at:[0,.20,0]}),part(round(.80,.30,.64,.14),Y,{at:[-.06,.54,0]}),part(box(.70,.20,.66),GLASS,{at:[-.06,.69,0]}),part(box(.83,.20,.50),GLASS,{at:[-.06,.69,0]}),part(box(.26,.13,.22),CREAM,{at:[-.06,.91,0],tint:.01}),
    ...[-1,1].flatMap(s=>[...check(s,.44,0),...check(s,.37,1),...[-.45,.45].flatMap(x=>[part(new T.CylinderGeometry(.18,.18,.14,16),INK,{at:[x,.18,s*.34],rot:[Math.PI/2,0,0]}),part(new T.CylinderGeometry(.08,.08,.16,12),CREAM,{at:[x,.18,s*.34],rot:[Math.PI/2,0,0]})]),part(box(.05,.10,.16),CREAM,{at:[.77,.38,s*.24],tint:.01}),part(box(.05,.10,.14),0xD3213A,{at:[-.77,.38,s*.25]})])]); }
// the digger faces +x: tracks, cab, and an arm in three parts that move
const digger=()=>mergeGeometries([...[-1,1].flatMap(s=>[part(round(2.1,.50,.42,.20),INK,{at:[0,.02,s*.62]}),...[-.7,-.23,.23,.7].map(x=>part(new T.CylinderGeometry(.15,.15,.46,14),CREAM,{at:[x,.27,s*.62],rot:[Math.PI/2,0,0]}))]),part(round(1.9,.62,1.25,.2),TEAL,{at:[-.12,.58,0]}),part(round(.86,.95,.62,.12),TEAL,{at:[.22,1.16,.30]}),part(box(.80,.56,.64),GLASS,{at:[.24,1.70,.30]}),part(box(.60,.56,.68),GLASS,{at:[.20,1.70,.30]}),part(box(.5,.22,1.1),CREAM,{at:[-.95,.95,0]}),part(new T.CylinderGeometry(.07,.07,.5,10),INK,{at:[-.55,1.4,-.35]}),part(new T.CylinderGeometry(.10,.12,.16,12),0xFF7A1F,{at:[.22,2.18,.30],tint:.01})]);
const arm=(l,r)=>part(limb([0,0,0],[l,0,0],r),TEAL), joint=r=>part(new T.CylinderGeometry(r,r,.34,16),CREAM,{rot:[Math.PI/2,0,0]});
const bucket=()=>mergeGeometries([part(new T.CylinderGeometry(.34,.34,.62,16,1,false,0,Math.PI),GOLD,{rot:[Math.PI/2,0,0],at:[.20,-.06,0]}),...[-.22,0,.22].map(z=>part(new T.ConeGeometry(.06,.20,6),CREAM,{at:[-.02,-.42,z],rot:[0,0,Math.PI*.85]}))]);

// a centre line: straight runs at 0, 45 or 90 degrees, with the corners a little rounded so that wheels can follow
function line(pts,r=.9){ const P=pts.map(p=>new T.Vector2(...p)), out=[P[0].clone()]; for(let i=1;i<P.length-1;i++){ const a=P[i-1],b=P[i],c=P[i+1], k=Math.min(r,a.distanceTo(b)/2,b.distanceTo(c)/2), p=b.clone().lerp(a,k/a.distanceTo(b)), q=b.clone().lerp(c,k/b.distanceTo(c)); for(let j=0;j<=8;j++){ const u=j/8; out.push(new T.Vector2(p.x*(1-u)**2+2*b.x*u*(1-u)+q.x*u*u,p.y*(1-u)**2+2*b.y*u*(1-u)+q.y*u*u)); } } out.push(P.at(-1).clone());
  const at=[0]; for(let i=1;i<out.length;i++) at.push(at[i-1]+out[i].distanceTo(out[i-1])); const len=at.at(-1);
  const pos=s=>{ s=clamp(s,0,len); let i=1; while(i<at.length-1&&at[i]<s) i++; const u=(s-at[i-1])/(at[i]-at[i-1]||1); return [out[i-1].x+(out[i].x-out[i-1].x)*u,out[i-1].y+(out[i].y-out[i-1].y)*u]; };
  return {out,at,len,pos,dir:s=>{ const a=pos(s-.35),b=pos(s+.35); return Math.atan2(-(b[1]-a[1]),b[0]-a[0]); }}; }
function ribbon(list,width,y,off=0){ const P=[],A=[],I=[]; for(const {out,at} of list){ const b=P.length/3; out.forEach((q,i)=>{ const f=out[Math.max(0,i-1)], l=out[Math.min(out.length-1,i+1)], d1=q.clone().sub(f).normalize(), d2=l.clone().sub(q).normalize(), mid=i&&i<out.length-1, d=(mid?d1.clone().add(d2):i?d1:d2).clone().normalize(), m=1/Math.max(.5,mid?d.dot(d1):1); for(const s of [-1,1]){ const k=(off+s*width/2)*m; P.push(q.x-d.y*k,y,q.y+d.x*k); A.push(at[i],s); } if(i) I.push(b+2*i-2,b+2*i-1,b+2*i,b+2*i,b+2*i-1,b+2*i+1); }); }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('a',new T.Float32BufferAttribute(A,2)); g.setIndex(I); return g; }

export function city(shadow){
  const g=new T.Group(), Y=FLOOR, add=(geo,mat,x=0,z=0,y=Y)=>{ const m=new T.Mesh(geo,mat); m.position.set(x,y,z); m.frustumCulled=false; g.add(m); return m; };
  // sky with a low sun, and the board
  add(new T.PlaneGeometry(900,320),new T.ShaderMaterial({depthWrite:false,vertexShader:WORLD,fragmentShader:frag(`varying vec3 w;void main(){ vec2 a=(w.xy-cameraPosition.xy)/(cameraPosition.z-w.z); vec3 c=mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a.x)); c=mix(c,mix(vec3(1.,.13,.45),vec3(1.,.62,.30),smoothstep(-.4,.4,a.x)),smoothstep(0.,.25,a.y));
    float r=length(a-vec2(-.10,.05)); c=mix(c,vec3(1.,.80,.46),1.-smoothstep(.084,.0853,r)); c+=vec3(.30,.18,.05)*exp(-r*7.); gl_FragColor=vec4(c,1.); }`)}),0,-240,40).renderOrder=-2;
  add(new T.PlaneGeometry(320,240).rotateX(-Math.PI/2),new T.ShaderMaterial({vertexShader:WORLD,fragmentShader:frag(`varying vec3 w;${HAZE}void main(){ vec3 c=mix(vec3(.60,.030,.22),vec3(.80,.085,.20),smoothstep(-16.,12.,w.x)); vec2 q=w.xz/1.5, f=abs(fract(q)-.5), e=fwidth(q); float l=max(1.-smoothstep(0.,e.x*1.2,.5-f.x),1.-smoothstep(0.,e.y*1.2,.5-f.y)); c*=1.+.16*l*(1.-smoothstep(.15,.5,max(e.x,e.y))); gl_FragColor=vec4(haze(c,w),1.); }`)}),0,-100).renderOrder=-1;

  // the plan; both roads share the trunk up to the fork
  const DC=[{x:-9.5,z:-38,k:'1'},{x:3.2,z:-47,k:'2'},{x:7.6,z:-39,k:'N'}], NEW={x:-2.7,z:-17.5}, trunk=[[1.9,-3],[1.9,-25]], FORK=22-.9;
  const R={two:line([...trunk,[1.9,-39.6],[3.2,-40.9],[3.2,-45]]),one:line([[-16,-18],[-16,-22],[-9.5,-28.5],[-9.5,-36]]),n:line([[17,-21],[17,-24],[7.6,-33.4],[7.6,-37]]),fresh:line([...trunk,[-.6,-27.5],[-3.6,-27.5],[-5.95,-25.15],[-5.95,-18.55],[-4.9,-17.5],[-4.1,-17.5]])}, GATE=R.fresh.len;

  // quiet copper: bundles of thin traces that turn by 45 degrees too, with vias at their ends
  const taken=[...DC.map(c=>[c.x,c.z,4]),[NEW.x,NEW.z,4]], clear=(x,z,r)=>taken.every(t=>Math.hypot(t[0]-x,t[1]-z)>t[2]+r); for(const r of Object.values(R)) for(let s=0;s<=r.len;s+=.8) taken.push([...r.pos(s),1.7]);
  const thin=[], vias=[], bundle=(p,n)=>{ const c=line(p,.02), hit=[]; for(let s=0;s<=c.len;s+=.6){ const q=c.pos(s); if(!clear(...q,n*.15)) return; hit.push([...q,n*.15+.1]); } taken.push(...hit);
    for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*.30; thin.push({c,o}); for(const [e,a,b] of [[0,0,1],[c.len,p.length-2,p.length-1]]){ const q=c.pos(e), d=Math.atan2(p[b][1]-p[a][1],p[b][0]-p[a][0]); vias.push([q[0]-Math.sin(d)*o,q[1]+Math.cos(d)*o]); } } };
  bundle([[-9,-9.3],[-4.6,-9.3],[-2.8,-11.1],[-.4,-11.1]],5); bundle([[4.4,-12],[4.4,-19],[8.4,-23],[8.4,-27]],5); bundle([[-1.6,-31],[-1.6,-35],[-4.4,-37.8],[-4.4,-50]],6); bundle([[-12,-12.2],[-8.4,-12.2],[-7,-13.6],[-7,-15.6]],3);
  for(let t=0;t<1300&&thin.length<230;t++){ const far=rnd()**(t<400?3.5:1.2), n=3+Math.floor(rnd(0,4)), a0=Math.floor(rnd(0,8))*Math.PI/4, a1=a0+(rnd()<.5?1:-1)*Math.PI/4, a2=rnd()<.5?a0:a1, p=[[rnd(-1,1)*(8+far*26),-8-far*62]]; for(const [a,l] of [[a0,rnd(2,6)],[a1,rnd(1.5,4)],[a2,rnd(1,5)]]){ const q=p.at(-1); p.push([q[0]+Math.cos(a)*l,q[1]+Math.sin(a)*l]); }
    bundle(p,n); }
  const flat=c=>new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:{c:{value:new T.Color(c)},o:{value:1}},vertexShader:WORLD,fragmentShader:frag(`varying vec3 w;uniform vec3 c;uniform float o;${HAZE}void main(){gl_FragColor=vec4(haze(c,w),o);}`)});
  add(mergeGeometries(thin.map(t=>ribbon([t.c],.10,.012,t.o))),flat(0xFF86A8)); add(mergeGeometries(vias.map(([x,z])=>new T.RingGeometry(.05,.15,14).rotateX(-Math.PI/2).translate(x,.02,z))),flat(0xFFC58A));
  // parts between the traces: capacitors, resistors, small chips
  const bits=[]; for(let t=0,n=0;t<700&&n<60;t++){ const far=rnd()**(t<200?3:1.2), z=-11-far*62, x=rnd(-1,1)*(7+far*30), k=n%3, r=k===2?1.5:.8; if(!clear(x,z,r)) continue; taken.push([x,z,r]); const m=new T.Matrix4().makeRotationY(Math.floor(rnd(0,4))*Math.PI/4).setPosition(x,0,z);
    const l=k===0?[part(new T.CylinderGeometry(.55,.55,1.25,24),[0x2EA6E6,CREAM,0x8A3DF0][Math.floor(n/3)%3],{at:[0,.68,0]}),part(new T.CylinderGeometry(.50,.55,.08,24),CREAM,{at:[0,1.34,0]}),part(new T.CylinderGeometry(.66,.66,.08,24),INK,{at:[0,.05,0]})]:k===1?[part(box(.9,.36,.62),n%2?0xB9744A:INK,{at:[0,.2,0]}),...[-1,1].map(s=>part(box(.22,.40,.66),CREAM,{at:[s*.48,.2,0]}))]:[part(round(1.8,.42,1.8,.08),INK,{at:[0,.14,0]}),part(new T.CylinderGeometry(.12,.12,.03,14),CREAM,{at:[-.6,.57,-.6]}),...[-1,1].flatMap(s=>[-.6,-.2,.2,.6].map(q=>part(box(.36,.08,.16),GOLD,{at:[s*1.02,.08,q]})))];
    bits.push(...l.map(b=>b.applyMatrix4(m))); n++; } add(mergeGeometries(bits),toy());

  // roads: asphalt between two copper edges; the new one appears behind the digger, its plan is a dashed line on the silkscreen
  const road=(list,y,head,from)=>{ const m=add(ribbon(list,1.75,y),new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:{head:{value:head},from:{value:from},plan:{value:0},o:{value:1}},vertexShader:'attribute vec2 a;varying vec2 u;varying vec3 w;void main(){u=a;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader:frag(`varying vec2 u;varying vec3 w;uniform float head,from,plan,o;${HAZE}void main(){ float v=abs(u.y), e=fwidth(u.y)*.8, d=abs(fract(u.x/1.5)-.5); if(u.x<from) discard; vec4 q;
      if(u.x>head){ float k=plan*(1.-smoothstep(.10-e,.10+e,abs(v-.86)))*step(.22,d); if(k<.02) discard; q=vec4(vec3(1.,.93,.82),k); }
      else { vec3 c=mix(vec3(.085,.030,.10),vec3(.95,.46,.06),smoothstep(.80-e,.80+e,v)); c=mix(c,vec3(1.,.90,.74),(1.-smoothstep(.055,.055+e,v))*step(d,.25)); q=vec4(mix(c,vec3(1.3,.72,.16),smoothstep(head-1.6,head,u.x)*plan*.8),o); }
      gl_FragColor=vec4(haze(q.rgb,w),q.a); }`)})); m.renderOrder=1; return m.material.uniforms; };
  road([R.one,R.two,R.n],.035,1e4,-1); const lay=road([R.fresh],.045,FORK,FORK-.1);

  // datacenters with a sign on the roof
  const sign=(text,bg,fg,w,h)=>{ const cv=document.createElement('canvas'); cv.width=512; cv.height=Math.round(512*h/w); const x=cv.getContext('2d'), tx=new T.CanvasTexture(cv); tx.colorSpace=T.SRGBColorSpace; tx.anisotropy=4;
    const draw=()=>{ x.fillStyle=bg; x.fillRect(0,0,cv.width,cv.height); x.strokeStyle=fg; x.lineWidth=16; x.strokeRect(18,18,cv.width-36,cv.height-36); x.fillStyle=fg; x.textAlign='center'; x.textBaseline='middle'; x.font=`700 ${cv.height*.66}px Oswald,"Arial Narrow",sans-serif`; x.fillText(text,cv.width/2,cv.height*.545); tx.needsUpdate=true; }; draw(); document.fonts?.load('700 40px Oswald').then(draw,()=>{}); return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,fog:false,side:T.DoubleSide})); };
  const place=(c,o,text,w,h,bg,fg)=>{ const m=add(center(o),toy(),c.x,c.z), s=sign(text,bg,fg,w,h); s.position.set(0,o.h+1.02+h/2,.5); const top=new T.Group(); top.add(s,new T.Mesh(mergeGeometries([-1,1].map(q=>part(box(.12,.7,.12),INK,{at:[q*w*.32,o.h+.72,.44]}))),toy())); m.add(top); const sh=shadow(o.w*2.3,o.d*2.2,.85,c.x-.7,c.z+.3,Y+.05); g.add(sh); return {m,top,sh:sh.material.uniforms.a,u:m.material.uniforms}; };
  const old=DC.map(c=>place(c,{w:5.2,h:4.6,d:3.6},c.k,2.3,1.7,'#2B1833','#FFF3E2')), fresh=place(NEW,{w:3.2,h:3.0,d:2.8,body:TEAL,trim:CREAM},'N+1',2.9,1.45,'#F0357F','#FFF6EA');
  const pad=add(new T.PlaneGeometry(4.9,4.0).rotateX(-Math.PI/2),flat(0x7A1240),NEW.x,NEW.z,Y+.03).material.uniforms.o;

  // cars: one speed for all; the gap divides the round, so the trunk carries on without a jump
  const V=4.5, GAP=12.6, QUEUE=5, SIDE=2, EVERY=15, car=taxi(), paint=toy(), cars=Array.from({length:QUEUE+2*SIDE},()=>add(car,paint));
  const drive=(m,r,s,show=1)=>{ m.visible=s>.1&&s<r.len-.1&&show>.02; if(!m.visible) return; const [x,z]=r.pos(s), k=Math.min(1,s/.8,r.len-s)*show; m.position.set(x,Y+.05+.02*Math.sin(s*9),z); m.rotation.y=r.dir(s); m.scale.setScalar(1.12*Math.max(.01,k)); };
  // the digger and what it throws up
  const D=new T.Group(), dm=toy(), joined=(geo,p,x,y)=>{ const m=new T.Mesh(geo,dm); m.position.set(x,y,0); p.add(m); return m; }; joined(digger(),D,0,0); const boom=joined(mergeGeometries([arm(1.75,.15),joint(.2)]),D,.75,1.15), stick=joined(mergeGeometries([arm(1.25,.12),joint(.17)]),boom,1.75,0), scoop=joined(bucket(),stick,1.25,0); g.add(D); D.traverse(o=>{o.frustumCulled=false;});
  const N=26, dp=new Float32Array(N*3), dg=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(dp,3)), jit=Array.from({length:N},()=>[rnd(-1,1),rnd(.4,1),rnd(-1,1)]), dot=document.createElement('canvas'); dot.width=dot.height=32; { const x=dot.getContext('2d'), r=x.createRadialGradient(16,16,0,16,16,16); r.addColorStop(0,'#fff'); r.addColorStop(.6,'rgba(255,255,255,.7)'); r.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=r; x.fillRect(0,0,32,32); }
  const dust=new T.Points(dg,new T.PointsMaterial({map:new T.CanvasTexture(dot),color:0xFFC27A,size:.34,transparent:true,opacity:.9,depthWrite:false,fog:false})); dust.frustumCulled=false; dust.renderOrder=3; g.add(dust);

  // the digger comes up the trunk in the place of one taxi (it would pass the fork at SLOT), waits at the fork, lays the road, folds its arm, backs off behind the plot and only then the datacenter comes up
  const SLOT=-.91, DIG=[.5,8.8], BACK=[9,12.4], UP=[10.2,11.4], OPEN=12, DOWN=[16.5,23.5], HIDE=FORK+6.3, FOLD=[1.15,-2.45,.2];
  const tick=(_,__,clock)=>{ const s=Math.max(0,clock)%LOOP, here=1-sm(s,LOOP-1.5,LOOP-.5), u=clamp((s-DIG[0])/(DIG[1]-DIG[0]),0,1), head=s>LOOP-1.1?mixed(GATE,FORK,sm(s,LOOP-1.1,LOOP-.05)):FORK+(GATE-FORK)*u;
    lay.head.value=head; lay.plan.value=1-sm(s,OPEN-.4,OPEN+.4)*(1-sm(s,LOOP-1.3,LOOP-1));
    // the digger drives ahead of the road and is gone when it is done
    const come=s>LOOP+SLOT-FORK/V?s-LOOP:s<DIG[0]?s:null, last=Math.min(FORK+(GATE-FORK)+1.1,GATE-.3), w=s*3.4, ds=come!==null?FORK+1.1+Math.min(0,come-SLOT-1.1/V)*V:s<BACK[0]?Math.min(head+1.1,last):mixed(last,HIDE,sm(s,...BACK)), [x,z]=R.fresh.pos(ds), k=come!==null?1:1-sm(s,BACK[1]-.5,BACK[1]), gone=come!==null?1:Math.max(1-sm(s,DIG[0],DIG[0]+.5),sm(s,DIG[1]-.1,BACK[0]+.3)); D.visible=k>.01&&ds>.1; D.position.set(x,Y+.05+Math.abs(Math.sin(s*13))*.03*(1-gone),z); D.rotation.y=R.fresh.dir(ds); D.scale.setScalar(Math.max(.001,k*1.05)); [[boom,.62+.20*Math.sin(w)],[stick,-1.75+.38*Math.sin(w+1.1)],[scoop,.55+.55*Math.sin(w+2.1)]].forEach(([m,a],i)=>{ m.rotation.z=mixed(a,FOLD[i],gone); });
    const [hx,hz]=R.fresh.pos(Math.min(head+3.2,GATE)); jit.forEach((j,i)=>{ const a=(s*1.3+i/N)%1; dp[i*3]=hx+j[0]*a*1.5; dp[i*3+1]=Y+.1+a*2.6*j[1]-a*a*2.6; dp[i*3+2]=hz+j[2]*a*1.5; }); dg.attributes.position.needsUpdate=true; dust.visible=u>0&&u<1;
    // N+1 comes up through the board as one solid piece, puts up its sign, then the lamps come on
    const r=clamp((s-UP[0])/(UP[1]-UP[0]),0,1), up=(1-(1-r)**3)*here; fresh.m.position.y=Y-(1-up)*4.8; fresh.m.visible=up>.01; fresh.top.position.y=-2.7*(1-sm(s,UP[1]-.25,UP[1]+.35)*(1-sm(s,LOOP-1.9,LOOP-1.5))); fresh.sh.value=.85*Math.min(1,up); fresh.u.lit.value=sm(s,UP[1]-.2,OPEN+.6)*1.05*(1-sm(s,LOOP-2.1,LOOP-1.5)); pad.value=.9;
    // the second datacenter goes dark for a while
    const off=sm(s,DOWN[0],DOWN[0]+.5)*(1-sm(s,DOWN[1],DOWN[1]+.8)), two=old[1].u; two.lit.value=1.05*(1-off); two.dim.value=1-.9*off; two.warn.value=off*(q=>q<0?0:q<.9?Math.sin(Math.PI*q/.3)**2:.10)(s-DOWN[0]-.1); // three red flashes, then it stays dark
    // a taxi picks its road at the fork: to datacenter 2 while it answers, to N+1 when it does not, and by turns when both are up
    let c=0; for(const [r,ph] of [[R.one,1],[R.n,4.5]]) for(let i=0;i<SIDE;i++) drive(cars[c++],r,(Math.max(0,clock)*V+ph+i*EVERY)%(SIDE*EVERY));
    for(let i=0;i<QUEUE;i++){ const n=Math.floor(s*V/GAP)-i, t0=n*GAP/V, at=t0+FORK/V, turn=at>OPEN&&at<LOOP-3&&(n%2===0||(at>DOWN[0]-.5&&at<DOWN[1])), his=[SLOT,LOOP+SLOT].some(q=>Math.abs(at-q)<.6); drive(cars[c++],turn?R.fresh:R.two,(s-t0)*V,his?0:1); } };
  return {g,tick};
}
