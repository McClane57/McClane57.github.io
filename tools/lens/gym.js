// The gym tells a story in three scenes, the same three as on the page: he trains (bench press), he coaches (an athlete pulls sumo), he writes the app.
// The bench press is made of rigid pieces on joints, the deadlift of a few drawings led by one skeleton (both in rig.js).
import * as T from 'three';
import { CHEST, LIFTS, TOP, dip, press as bench, puppet } from './rig.js';
const FRAMES={'bench-body':[275,70,876,837],'bench-legs':[332,449,819,641],'bench-chest':[465,304,687,437], // left, top, right, bottom on the 1152x864 sheet
  'bench-bar':[21,705,1130,957],'bench-fist':[543.7,809.4,614.9,874.1],'bench-fore':[540.1,737.6,604.1,859.2],'bench-upper':[530.3,811.2,623.1,990.4], // these move: each lies with its joint at x 576, y 834
  sumo0:[543.2,369.6,928.8,831.2],sumo1:[543.2,332.0,928.8,831.2],sumo2:[543.2,288.0,928.8,831.2],sumo3:[543.2,227.2,928.8,831.2],sumo4:[543.2,178.4,928.8,831.2],sumo5:[543.2,158.4,928.8,831.2],sumo6:[543.2,124.0,928.8,831.2],sarm:[618.4,333.6,860.8,518.4],sbar:[420.0,652.8,1052.0,816.8],sl:[640.0,693.6,691.2,756.0],sr:[780.8,693.6,835.2,756.0],
  coach0:[176,64,452.8,838.4],coach1:[176.8,64,460,838.4],coach2:[176,64,452.8,838.4],desk:[178,88,975,836],...Object.fromEntries([0,1,2,3,4].map(i=>['turn'+i,[612,92,944,432]]))};
const SCREEN=[[276,102],[587,122],[599,329],[290,366]]; // corners of the monitor on the sheet, a little under the frame, clockwise from the top left
const START=['bench-body','bench-upper','bench-chest','bench-fore','bench-legs','bench-bar','bench-fist']; // the bench press from back to front
export const FIRST=['gym',...START.map(n=>'gym-'+n)], LATER=[...Object.keys(FRAMES).filter(n=>!START.includes(n)).map(n=>'gym-'+n),...[1,2,3,4].map(i=>'gym-down'+i),'gym-icon','gym-app']; // down1..4: sumo1..4 with a composed face, for lowering the bar
const A1=8.3, A2=8.4, A3=10, LOOP=A1+A2+A3, WAIT=.1, CUT=.30; // seconds; CUT: half of a change of scene
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), sm=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);}, mix=(a,b,u)=>a+(b-a)*u;

export function gym(t,{projector,shadow,quad,frag,rnd,LIVE,breath}){
  const VIEW=[{fit:1.08,y:[1.04,.82],x:[0,0],z:4.75,pz:5.6,flip:1,off:0},{fit:1.06,y:[1.06,.90],x:[-.22,.02],z:4.75,pz:5.5,flip:-1,off:-.28},{fit:.78,y:[1.14,.86],x:[.30,.04],z:4.70,pz:4.25,flip:1,off:1.35}]; // one camera for each scene
  const g=new T.Group(), mat=projector(t.gym,{src:[0,.9,4],f:1.0164,hy:.4814,far:0xF7A27E,back:-3.4,rim:1}), w=14, b=-3.4;
  g.add(quad([-w,0,b],[w,0,b],[w,0,6],[-w,0,6],mat,48),quad([-w,0,b],[w,0,b],[w,8,b],[-w,8,b],mat,48));
  const sets=[0,1,2].map(i=>{ const s=new T.Group(); s.visible=!i; g.add(s); return s; }), art={};

  // a drawing standing on the floor: U metres per pixel of the sheet, CX the column of the sheet that stands at x=0, F the row of the floor line
  const SHEET=[[.0019,576],[.00225,655],[.00206,560]], F=834, SET={b:0,c:1,s:1,d:2,t:2}, SHIFT=45, glow={value:1}; // glow: how hard the chest works, it only touches the orange of the muscles
  const at=set=>(x,y)=>[(x-SHEET[set][1])*SHEET[set][0],(F-y)*SHEET[set][0]];
  function sprite(n,tex){ const set=SET[n[0]], [x0,y0,x1,y1]=FRAMES[n], [l,top]=at(set)(x0,y0), [r,b]=at(set)(x1,y1), geo=new T.PlaneGeometry(r-l,top-b,...(/[ct]/.test(n[0])?[30,80]:[1,1])); geo.translate((l+r)/2,(top+b)/2,0);
    const m=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{map:{value:tex},glow,cut:{value:0},pen:{value:0},from:{value:n[0]==='t'?.33:-9},body:{value:n[0]==='t'?new T.Vector4(.90,1.16,1.19,1.27):new T.Vector4(.95,1.34,1.40,1.47)},pose:{value:new T.Vector4(0,0,n[0]==='t'?.55:-.79,0)}},vertexShader:LIVE+'varying vec2 u;uniform float pen,from;void main(){u=uv;vec3 p=mix(position,live(position),smoothstep(from-.04,from+.04,position.x));vec2 h=(position.xy-vec2(-.69,1.13))/.09;p.xy+=vec2(pen,pen*.35)*exp(-dot(h,h));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', // pen: the writing hand; from: what lies left of it keeps still (the raised thumb while he nods)
      fragmentShader:frag('varying vec2 u;uniform sampler2D map;uniform float glow,cut;void main(){vec4 c=texture2D(map,u);float q=texture2D(map,u+vec2(0.,cut)).a*step(u.y+cut,1.);c.a=min(c.a,mix(c.a,q,step(.0001,cut)*smoothstep(.62,.74,u.y)));if(c.a<.01)discard;c.rgb*=mix(1.,glow,smoothstep(.60,.80,c.r-c.b));gl_FragColor=c;}')})); m.renderOrder=2; m.frustumCulled=false; m.visible=false; sets[set].add(m); return art[n]=m; }
  START.forEach((n,i)=>{ const m=sprite(n,t['gym-'+n]); m.visible=true; m.renderOrder=2+i*.01; });
  const twin={}, right=new T.Group(); right.scale.x=-1; sets[0].add(right); for(const n of ['bench-upper','bench-fore','bench-fist']){ const m=twin[n]=new T.Mesh(art[n].geometry,art[n].material); m.renderOrder=art[n].renderOrder; m.frustumCulled=false; right.add(m); } // the other arm is the mirror image
  // shadows are painted on the sheet of the drawing, right under what touches the floor: [x, y, x, y, half width, strength]
  function ground(set,marks,y0=600,H=264){ const c=document.createElement('canvas'); c.width=1152/2; c.height=H/2; const x=c.getContext('2d'); x.scale(.5,.5); x.translate(0,-y0);
    for(const [ax,ay,bx,by,r,a] of marks){ const n=Math.max(1,Math.round(Math.hypot(bx-ax,by-ay)/(r*.6))+1); for(let i=0;i<n;i++){ const u=n>1?i/(n-1):0; x.save(); x.translate(mix(ax,bx,u),mix(ay,by,u)); x.scale(1,.26); const q=x.createRadialGradient(0,0,0,0,0,r); q.addColorStop(0,`rgba(30,14,12,${a})`); q.addColorStop(.5,`rgba(30,14,12,${a*.45})`); q.addColorStop(1,'rgba(30,14,12,0)'); x.fillStyle=q; x.fillRect(-r,-r,2*r,2*r); x.restore(); } }
    const tx=new T.CanvasTexture(c); tx.colorSpace=T.SRGBColorSpace; const [l,top]=at(set)(0,y0), [r,b]=at(set)(1152,y0+H), geo=new T.PlaneGeometry(r-l,top-b); geo.translate((l+r)/2,(top+b)/2,-.002);
    const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,fog:false})); m.renderOrder=1; m.frustumCulled=false; sets[set].add(m); return m; }
  ground(0,[[330,806,822,806,190,.07],[322,792,408,786,36,.5],[744,786,830,792,36,.5],[300,648,304,648,36,.42],[848,648,852,648,36,.42],[500,828,652,828,38,.55]]);
  ground(1,[[240,826,420,806,120,.12],[210,812,282,828,36,.5],[342,786,436,799,34,.46],[600,822,960,822,120,.07],[600,820,666,800,34,.48],[898,800,966,820,34,.48]]);
  ground(2,[[300,800,860,800,200,.07],[222,744,222,744,30,.5],[378,824,462,824,46,.5],[583,639,583,639,24,.4],[556,762,650,764,36,.5],[690,710,740,710,28,.4],[702,757,702,757,22,.45],[808,794,808,794,22,.45],[930,768,930,768,22,.45],[897,721,897,721,18,.35],[808,772,808,772,120,.22]]);
  const weight=ground(1,[[561,806,561,806,52,.75],[1000,806,1000,806,52,.75]]); // under the plates, it fades as they leave the floor

  // dust in the light, and the chalk and dust the plates throw up when they land
  const soft=document.createElement('canvas'); soft.width=soft.height=32; { const x=soft.getContext('2d'), r=x.createRadialGradient(16,16,0,16,16,16); r.addColorStop(0,'#fff'); r.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=r; x.fillRect(0,0,32,32); } const dot=new T.CanvasTexture(soft);
  const N=110,P=new Float32Array(N*3),vy=[]; for(let i=0;i<N;i++){P[i*3]=rnd(-1.5,1.5);P[i*3+1]=rnd(0,2.8);P[i*3+2]=rnd(-1.2,1.3);vy.push(rnd(.02,.08));}
  const pg=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(P,3)), dust=new T.Points(pg,new T.PointsMaterial({map:dot,color:0xFFF1DF,size:.035,transparent:true,opacity:.5,depthWrite:false})); dust.renderOrder=3; dust.frustumCulled=false; g.add(dust);
  const Q=56, qp=new Float32Array(Q*3), qv=Array.from({length:Q},(_,i)=>{ const a=rnd(0,Math.PI*2), v=rnd(.25,1); return [at(1)(i%2?1000:561,0)[0],.06,Math.cos(a)*v*.55,rnd(.15,.75),Math.sin(a)*v*.35]; });
  const puffG=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(qp,3)), puff=new T.Points(puffG,new T.PointsMaterial({map:dot,color:0xE9DCCB,size:.10,transparent:true,opacity:0,depthWrite:false})); puff.renderOrder=3; puff.frustumCulled=false; sets[1].add(puff);

  // the coach's verdict: a tick in a comic bubble
  const card=(cw,ch,draw)=>{ const c=document.createElement('canvas'); c.width=cw; c.height=ch; const x=c.getContext('2d'); draw(x); const tx=new T.CanvasTexture(c); tx.colorSpace=T.SRGBColorSpace; return {x,tx}; };
  const ink='#1B1712', bub=card(256,256,x=>{ x.lineJoin=x.lineCap='round'; x.fillStyle='#fff'; x.strokeStyle=ink; x.lineWidth=11; x.beginPath(); x.ellipse(128,108,108,90,0,2.35,2.35+5.7); x.lineTo(34,238); x.closePath(); x.fill(); x.stroke(); x.strokeStyle='#F0357F'; x.lineWidth=27; x.beginPath(); x.moveTo(82,110); x.lineTo(115,143); x.lineTo(176,76); x.stroke(); });
  const bubble=new T.Mesh(new T.PlaneGeometry(.46,.46).translate(.23,.23,0),new T.MeshBasicMaterial({map:bub.tx,transparent:true,depthWrite:false,fog:false})); bubble.position.set(-.66,1.50,.02); bubble.renderOrder=4; bubble.visible=false; sets[1].add(bubble);

  // the monitor: code runs in, the checks go green from top to bottom, the app's icon lands, then the app itself
  const SW=720, SH=450, mon=card(SW,SH,()=>{}), [U3,CX3]=SHEET[2], cor=SCREEN.map(([x,y])=>[(x-CX3)*U3,(F-y)*U3]);
  { const geo=new T.PlaneGeometry(1,1,20,14), p=geo.attributes.position, [A,B,C_,D]=cor, dx1=B[0]-C_[0], dx2=D[0]-C_[0], dy1=B[1]-C_[1], dy2=D[1]-C_[1], sx=A[0]-B[0]+C_[0]-D[0], sy=A[1]-B[1]+C_[1]-D[1], det=dx1*dy2-dx2*dy1, k=(sx*dy2-dx2*sy)/det, h=(dx1*sy-sx*dy1)/det;
    for(let i=0;i<p.count;i++){ const u=p.getX(i)+.5, v=.5-p.getY(i), q=k*u+h*v+1; p.setXYZ(i,((B[0]-A[0]+k*B[0])*u+(D[0]-A[0]+h*D[0])*v+A[0])/q,((B[1]-A[1]+k*B[1])*u+(D[1]-A[1]+h*D[1])*v+A[1])/q,0); }
    const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:mon.tx,fog:false,depthWrite:false,transparent:true})); m.renderOrder=1.5; m.frustumCulled=false; sets[2].add(m); }
  const HUE=['#FF7A33','#F0357F','#FFC46B','#2EA6E6','#EFE3D2'], code=Array.from({length:40},(_,i)=>{ const ind=[0,1,1,2,2,3,2,1][i%8], n=1+Math.floor(rnd(1,4)); return {ind,bits:Array.from({length:n},()=>[rnd(34,130),HUE[Math.floor(rnd(0,5))]])}; });
  let drawn=-1; function screen(s){ const typed=Math.min(26,s*6.4), pop=s-5.5, key=pop<0?Math.floor(typed*4)+(s>4.1?Math.floor((s-4.1)*30):0):pop<2.9?1000+Math.floor(pop*40):9999; if(key===drawn) return; drawn=key; const x=mon.x; x.setTransform(1,0,0,1,0,0); x.fillStyle='#1E1821'; x.fillRect(0,0,SW,SH); x.fillStyle='#2B2230'; x.fillRect(0,0,SW,34); ['#FF5F57','#FEBC2E','#28C840'].forEach((c,i)=>{ x.fillStyle=c; x.beginPath(); x.arc(24+i*24,17,7,0,7); x.fill(); });
    const top=Math.max(0,typed-12); for(let i=Math.floor(top);i<typed;i++){ const l=code[i%40], y=60+(i-top)*31; if(y<40) continue; x.globalAlpha=1-sm(-.05,.22,pop); const ok=sm(0,.16,s-4.25-(i-top)*.065); x.fillStyle='#6B5C72'; if(ok<1) x.fillRect(22,y+3,14,7); if(ok>0){ x.strokeStyle='#3DDC84'; x.lineWidth=5; x.lineCap=x.lineJoin='round'; x.beginPath(); x.moveTo(29-9*ok,y+7); x.lineTo(29-2*ok,y+7+7*ok); x.lineTo(29+10*ok,y+7-8*ok); x.stroke(); } let cx=58+l.ind*34, left=(typed-i)*(l.bits.reduce((a,q)=>a+q[0]+12,0)); for(const [n,c] of l.bits){ const n_=clamp(left,0,n); if(n_>3){ x.fillStyle=c; x.beginPath(); x.roundRect(cx,y,n_,14,7); x.fill(); } cx+=n+12; left-=n+12; if(left<=0) break; } if(i+1>=typed&&pop<0&&Math.floor(s*3)%2===0){ x.fillStyle='#fff'; x.fillRect(cx,y-4,4,22); } x.globalAlpha=1; }
    if(pop>.1){ const z=.65+.38*sm(.1,.36,pop)-.03*sm(.36,.5,pop), move=sm(1.0,1.45,pop), up=sm(1.25,1.95,pop), S=mix(320,200,move)*z, cx=mix(SW/2,SW*.225,move), cy=242; x.save(); x.globalAlpha=sm(.1,.28,pop); x.translate(cx,cy); x.beginPath(); x.roundRect(-S/2,-S/2,S,S,S*.22); x.shadowColor='rgba(255,122,51,.9)'; x.shadowBlur=46; x.fillStyle='#000'; x.fill(); x.shadowBlur=0; x.clip(); x.drawImage(t['gym-icon'].image,-S/2,-S/2,S,S); x.restore();
      if(up>0){ const im=t['gym-app'].image, ph=700, pw=ph*im.width/im.height, px=SW*.45, py=mix(SH+10,54,up); x.save(); x.beginPath(); x.roundRect(px,py,pw,ph,24); x.fillStyle='#000'; x.fill(); x.lineWidth=9; x.strokeStyle='#4A4048'; x.stroke(); x.clip(); x.drawImage(im,px,py,pw,ph); x.restore(); } }
    mon.tx.needsUpdate=true; }
  screen(0);

  // bands in the page's colours cross the picture; the scene changes under them
  const wipe=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{k:{value:0},span:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:frag(`varying vec2 u;uniform float k,span;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){ float n=floor(u.y*11.+.15*u.x), d=h(n)*.30, a=clamp((k*1.9-d)/.62,0.,1.), b=clamp((k*1.9-.98-d)/.62,0.,1.), x=u.x/span; a=mix(a,a*a*(3.-2.*a),.5); b=mix(b,b*b*(3.-2.*b),.5); if(x>a||x<b) discard; float c=mod(n*2.+floor(n/3.),6.)+.5; vec3 v=c<1.?vec3(.96,.21,.50):c<2.?vec3(1.,.48,.20):c<3.?vec3(1.,.77,.42):c<4.?vec3(.77,.16,.28):c<5.?vec3(1.,.95,.90):vec3(1.,.36,.30); gl_FragColor=vec4(pow(v,vec3(2.2)),1.); }`)})); wipe.renderOrder=20; wipe.frustumCulled=false; wipe.visible=false; g.add(wipe);

  let ready=false, base=null, seen=-1, lt=0;
  const world={g,smooth:true,arrive:1.1,pose:0,glimpse:0,fit:.96,wide:62,bg:0xF7A27E,cam:[[.30,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5.0],[0,.96,0],49],pre:[[.15,1.1,4.0],[0,1.05,0],27]};
  const span=(name,k)=>mix(LIFTS[name].keys[0][0],LIFTS[name].keys.at(-1)[0],k);
  function press(y){ const U=SHEET[0][0], p=bench(y); art['bench-bar'].position.y=(F-y)*U; for(const n in p) for(const m of [art[n],twin[n]]){ m.position.set(p[n][0]*U,(F-p[n][1])*U,0); m.rotation.z=-p[n][2]; m.scale.y=p[n][3]||1; } }
  press(TOP);
  function haul(h,down){ const U=SHEET[1][0]; art.pull.pose(h,down); art.sarm.material.uniforms.cut.value=dip(h)/(FRAMES.sarm[3]-FRAMES.sarm[1]); // the sleeve comes down over the arm while he leans
    for(const [n,dx,at0] of [['sarm',0,526.4],['sbar',0,734.8],['sl',-19,734.8],['sr',27,734.8]]) art[n].position.set((SHIFT+dx)*U,(at0-h)*U,0); }
  // the bench press, twice: a breath in, down under control, a still bar on the chest that gives a little under it, up, locked out; the bar leaves and reaches the top softly, so the elbows do not snap.
  // the second one is harder: it slows down a third of the way up (stick) and the chest glows more
  const stick=(u,b,c=.34)=>u-b*(Math.sin(2*Math.PI*(u-c))+Math.sin(2*Math.PI*c))/(2*Math.PI);
  function train(s){ const q=u=>u*u*u*(4-3*u), two=s>4.2, r=s-(two?4.3:.7), up=two?1.5:1.2, go=clamp((r-1.85)/up), k=r<0?0:r<1.3?q(r/1.3):r<1.85?1:q(1-stick(go,two?.5:.2)); press(mix(TOP,CHEST,k));
    const air=sm(-.45,.35,r)*(1-sm(.5,1.1,go)), m=art['bench-chest'], z=1+.075*air-.03*sm(.94,1,k)+.012*breath(s,2.2)*(1-air); m.scale.y=z; m.position.y=at(0)(0,437)[1]*(1-z);
    glow.value=.78+.22*sm(0,1,k)+(two?.34:.2)*sm(0,.12,go)*(1-sm(.75,1,go)); return 0; }
  // the sumo deadlift, twice: slow off the floor, locked out, down; the second one gets the coach's thumbs up
  function coach(s){ const pull=(r,d,b)=>r<0?0:Math.pow(sm(0,1,stick(clamp(r/d),b,.42)),1.25), hold=s<3.8?s-2.25:s-6.4, k=(s<3.05?pull(s-.9,1.35,0):s<3.8?1-Math.pow((s-3.05)/.75,1.7):pull(s-4.8,1.6,.45))-(hold>0&&(s<3.05||s>6.4)?.02*breath(hold,s<3.05?.8:1.7):0), done=s>6.6, note=s>3.98&&s<4.86, n0=sm(3.8,3.98,s)*(1-sm(4.86,5.04,s)); haul(span('sumo',k),s>=3.05&&s<3.8); art.coach0.visible=!done&&!note; art.coach1.visible=done; art.coach2.visible=note; // between the pulls he looks down and writes
    art.coach2.material.uniforms.pen.value=note?.007*Math.sin(s*23)*Math.sin(s*7.3):0;
    weight.material.opacity=1-.85*sm(0,.4,k);
    const q=s-6.8; bubble.visible=q>0; if(q>0) bubble.scale.setScalar(q<.5?Math.max(.01,1.15*sm(0,.28,q)-.15*sm(.25,.45,q)):1+.015*Math.sin(q*4));
    for(const n of ['coach0','coach1','coach2']) art[n].material.uniforms.pose.value.set(.020*breath(s,2.6),done?0:note?.06*sm(3.98,4.2,s)*(1-sm(4.64,4.86,s))-.07:.13*(1-k)-.03+.12*n0,-.79,.03*(breath(s,5.3)-.5)); // he breathes, and his eyes follow the bar
    const hit=s-3.8; puff.material.opacity=hit>0&&hit<.6?.38*(1-hit/.6)**1.5:0; if(puff.material.opacity>0){ for(let i=0;i<Q;i++){ const [x,z,a,b_,c]=qv[i], e=1-Math.exp(-hit*5); qp[i*3]=x+a*e; qp[i*3+1]=.04+b_*.42*e; qp[i*3+2]=z+c*e+.05; } puffG.attributes.position.needsUpdate=true; }
    return hit>0&&hit<.45?.012*Math.exp(-hit*9)*Math.cos(hit*62):0; }
  // he reads while the code runs in and the checks go green; the app lands, and he turns to us: five drawings, the head leads and the thumb comes last; then he nods
  function build(s){ const turn=6.05, q=s-turn, i=q<0?0:q<.10?1:q<.21?2:q<.34?3:4, yes=q>.9?.075*Math.sin(Math.PI*clamp((q-.9)/.42))+.05*Math.sin(Math.PI*clamp((q-1.34)/.42)):0, air=breath(s,3.4); for(let j=0;j<5;j++) art['turn'+j].visible=j===i; art.desk.visible=true; screen(s);
    art['turn'+i].material.uniforms.pose.value.set(.010*air,i?-yes-.02*breath(q,3.1):-.035*breath(s,2.9)-.05*sm(5.65,5.95,s),.55,0); return 0; }

  world.tick=(s,since,clock)=>{ const dt=Math.min(.05,Math.max(0,s-lt)); lt=s; for(let i=0;i<N;i++){P[i*3+1]+=vy[i]*dt;if(P[i*3+1]>2.8)P[i*3+1]=0;} pg.attributes.position.needsUpdate=true;
    const u=T.MathUtils.smoothstep(since,0,.9); mat.uniforms.gain.value=1.5-.5*u; // a flash of light that settles on arrival
    if(ready&&(base===null||clock<seen-.5)) base=Math.max(WAIT,clock); seen=clock; const at=ready?Math.max(0,clock-base)%LOOP:0; // until the other drawings are here he holds the bar over his chest, and the story starts from there
    const i=at<A1?0:at<A1+A2?1:2, r=at-[0,A1,A1+A2][i], len=[A1,A2,A3][i], v=VIEW[i], near=1-.045*sm(0,len,r); sets.forEach((x,j)=>x.visible=j===i);
    const jolt=ready?[train,coach,build][i](r):0, d=Math.min(r,len-r), k=r<len/2?.5+r/CUT/2:.5-(len-r)/CUT/2, first=clock-base<len/2; wipe.visible=ready&&d<CUT&&!first; wipe.material.uniforms.span.value=world.span||1; wipe.material.uniforms.k.value=clamp(k);
    mat.uniforms.flip.value=v.flip; mat.uniforms.off.value=v.off; world.fit=v.fit*near;
    for(const [c,z] of [[world.cam,v.z],[world.phone,v.pz]]){ c[0][0]=v.x[0]; c[0][1]=v.y[0]+jolt; c[0][2]=z*near; c[1][0]=v.x[1]; c[1][1]=v.y[1]+jolt; } };
  world.later=LATER; world.arrived=x=>{ Object.assign(t,x); for(const n in FRAMES) if(!art[n]&&!/^sumo\d/.test(n)) sprite(n,t['gym-'+n]); const names=Object.keys(FRAMES).filter(n=>/^sumo\d/.test(n)); art.pull=puppet(LIFTS.sumo,names.map(n=>t['gym-'+n]),names.map(n=>FRAMES[n]),(x,y)=>at(1)(x+SHIFT,y),frag); for(const i of [1,2,3,4]) art.pull.other[i]=t['gym-down'+i]; sets[1].add(art.pull); ['sarm','sbar','sl','sr'].forEach((n,i)=>{ art[n].visible=true; art[n].renderOrder=2.11+i*.01; }); screen(0); ready=true; };
  return world;
}
