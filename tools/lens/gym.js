// The gym tells a story in three scenes, the same three as on the page: he trains (bench press), he coaches (an athlete pulls sumo), he writes the app.
// A body is never stretched or bent by code: every phase of a lift is a drawing of its own, and the one whose bar is nearest to the wanted height is shown.
import * as T from 'three';
const FRAMES={'bench-rack':[144.8,152,628,791.2],'bench-body':[218.4,272.8,1010.4,834.4], // left, top, right, bottom on the 1152x864 sheet; for a lift also the height of the bar's left end
  bench0:[105.6,62.4,828.8,563.2,182.8],bench1:[104.8,68.8,828.8,563.2,190],bench2:[106.4,81.6,828,563.2,203.6],bench3:[104.8,116,828,563.2,233.6],bench4:[104.8,135.2,828.8,563.2,252.4],bench5:[104,150.4,827.2,563.2,278.8],bench6:[105.6,174.4,828.8,563.2,299.6],bench7:[104,203.2,827.2,563.2,336],bench8:[104,228,827.2,563.2,361.6],bench9:[104,248,827.2,563.2,384.4],
  coach0:[176,64,452.8,838.4],coach1:[176.8,64,460,838.4],
  sumo0:[420,336,1052,831.2,734.8],sumo1:[420.8,296.8,1053.6,831.2,693.2],sumo2:[421.6,248.8,1055.2,832,650.4],sumo3:[420.8,208.8,1054.4,831.2,610],sumo4:[421.6,164,1054.4,832,565.2],sumo5:[421.6,149.6,1054.4,832,549.2],sumo6:[421.6,124.8,1054.4,832,526.4],
  desk0:[178.4,89.6,968,840.8],desk1:[178.4,89.6,968,840.8],desk2:[179.2,89.6,968,840.8]};
const SCREEN=[[279,104],[586,124],[597,327],[293,365]]; // corners of the monitor on the sheet, clockwise from the top left
const START=['bench-rack','bench-body','bench0'];
export const FIRST=['gym',...START.map(n=>'gym-'+n)], LATER=[...Object.keys(FRAMES).filter(n=>!START.includes(n)).map(n=>'gym-'+n),'gym-icon','gym-app'];
const A1=8.3, A2=8.8, A3=11.4, LOOP=A1+A2+A3, WAIT=1.1; // seconds
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), sm=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);}, mix=(a,b,u)=>a+(b-a)*u;

export function gym(t,{projector,shadow,quad,frag,rnd}){
  const VIEW=[{fit:.98,y:[1.06,.80],x:[.26,-.02],z:4.75,pz:4.75,flip:1,off:0},{fit:1.06,y:[1.06,.90],x:[-.22,.02],z:4.75,pz:5.5,flip:-1,off:.25},{fit:.78,y:[1.14,.86],x:[.24,-.02],z:4.70,pz:4.25,flip:1,off:1.35}]; // one camera for each scene
  const g=new T.Group(), mat=projector(t.gym,{src:[0,.9,4],f:1.0164,hy:.4814,far:0xF7A27E}), w=14, b=-3.4;
  g.add(quad([-w,0,b],[w,0,b],[w,0,6],[-w,0,6],mat,48),quad([-w,0,b],[w,0,b],[w,8,b],[-w,8,b],mat,48));
  const sets=[0,1,2].map(i=>{ const s=new T.Group(); s.visible=!i; g.add(s); return s; }), art={};

  // a drawing standing on the floor: U metres per pixel of the sheet, CX the column of the sheet that stands at x=0, F the row of the floor line
  const SHEET=[[.00215,575],[.00225,655],[.00206,560]], F=834, SET={b:0,c:1,s:1,d:2}, SHIFT={s:45};
  function sprite(n,tex){ const set=SET[n[0]], [x0,y0,x1,y1]=FRAMES[n], [U,CX]=SHEET[set], geo=new T.PlaneGeometry((x1-x0)*U,(y1-y0)*U); geo.translate(((x0+x1)/2-CX+(SHIFT[n[0]]||0))*U,(F-(y0+y1)/2)*U,0);
    const m=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:tex}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:frag('varying vec2 u;uniform sampler2D map;void main(){vec4 c=texture2D(map,u);if(c.a<.01)discard;gl_FragColor=c;}')})); m.renderOrder=n==='bench-rack'?2:n==='bench-body'?2.1:2.2; m.visible=false; sets[set].add(m); art[n]=m; }
  START.forEach(n=>{ sprite(n,t['gym-'+n]); art[n].visible=true; });
  // a shadow under a point of the drawing: the row says how far back on the floor it is, seen by that scene's camera
  const under=(set,px,py,w_,d_,k)=>{ const [U,CX]=SHEET[set], v=VIEW[set], h=Math.max(0,F-py)*U, z=v.z*h/(v.y[0]-h), x=(px-CX)*U, m=shadow(w_,d_,k,v.x[0]+(x-v.x[0])*(1+z/v.z),-z); sets[set].add(m); return m; };
  under(0,762,832,.34,.22,1.4); under(0,955,742,.36,.24,1.3); under(0,845,778,.24,.2,1.2); under(0,225,712,.6,.3,.9); under(0,272,772,.72,.34,1.0); under(0,530,712,.62,.3,.8); under(0,600,752,2.0,1.2,.5);
  under(1,265,832,.34,.2,1.3); under(1,400,808,.36,.2,1.3); under(1,330,820,.9,.5,.4); under(1,640,826,.36,.2,1.3); under(1,925,826,.36,.2,1.3); under(1,782,815,1.5,.6,.4);
  const plates=[557,1005].map(x=>under(1,x,812,.30,.24,1.3));
  sets[2].add(shadow(2.0,.9,.5,0,-.2),shadow(.7,.3,.9,.30,0),shadow(.4,.2,1.2,-.33,0),shadow(.22,.14,1.0,-.90,-1.0));

  // dust in the light, and the chalk and dust the plates throw up when they land
  const soft=document.createElement('canvas'); soft.width=soft.height=32; { const x=soft.getContext('2d'), r=x.createRadialGradient(16,16,0,16,16,16); r.addColorStop(0,'#fff'); r.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=r; x.fillRect(0,0,32,32); } const dot=new T.CanvasTexture(soft);
  const N=110,P=new Float32Array(N*3),vy=[]; for(let i=0;i<N;i++){P[i*3]=rnd(-1.5,1.5);P[i*3+1]=rnd(0,2.8);P[i*3+2]=rnd(-1.2,1.3);vy.push(rnd(.02,.08));}
  const pg=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(P,3)), dust=new T.Points(pg,new T.PointsMaterial({map:dot,color:0xFFF1DF,size:.035,transparent:true,opacity:.5,depthWrite:false})); dust.renderOrder=3; dust.frustumCulled=false; g.add(dust);
  const Q=56, qp=new Float32Array(Q*3), qv=Array.from({length:Q},(_,i)=>{ const a=rnd(0,Math.PI*2), v=rnd(.25,1); return [plates[i%2].position.x,plates[i%2].position.z,Math.cos(a)*v*.55,rnd(.15,.75),Math.sin(a)*v*.35]; });
  const puffG=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(qp,3)), puff=new T.Points(puffG,new T.PointsMaterial({map:dot,color:0xFFF8EE,size:.16,transparent:true,opacity:0,depthWrite:false})); puff.renderOrder=3; puff.frustumCulled=false; sets[1].add(puff);

  // the coach's verdict: a tick in a comic bubble
  const card=(cw,ch,draw)=>{ const c=document.createElement('canvas'); c.width=cw; c.height=ch; const x=c.getContext('2d'); draw(x); const tx=new T.CanvasTexture(c); tx.colorSpace=T.SRGBColorSpace; return {x,tx}; };
  const ink='#1B1712', bub=card(256,256,x=>{ x.lineJoin=x.lineCap='round'; x.fillStyle='#fff'; x.strokeStyle=ink; x.lineWidth=11; x.beginPath(); x.ellipse(128,108,108,90,0,2.35,2.35+5.7); x.lineTo(34,238); x.closePath(); x.fill(); x.stroke(); x.strokeStyle='#F0357F'; x.lineWidth=27; x.beginPath(); x.moveTo(82,110); x.lineTo(115,143); x.lineTo(176,76); x.stroke(); });
  const bubble=new T.Mesh(new T.PlaneGeometry(.46,.46).translate(.23,.23,0),new T.MeshBasicMaterial({map:bub.tx,transparent:true,depthWrite:false,fog:false})); bubble.position.set(-.66,1.50,.02); bubble.renderOrder=4; bubble.visible=false; sets[1].add(bubble);

  // the monitor: code is typed, the app's icon lands on it, then the app itself
  const SW=720, SH=450, mon=card(SW,SH,()=>{}), [U3,CX3]=SHEET[2], cor=SCREEN.map(([x,y])=>[(x-CX3)*U3,(F-y)*U3]);
  { const geo=new T.PlaneGeometry(1,1,20,14), p=geo.attributes.position, [A,B,C_,D]=cor, dx1=B[0]-C_[0], dx2=D[0]-C_[0], dy1=B[1]-C_[1], dy2=D[1]-C_[1], sx=A[0]-B[0]+C_[0]-D[0], sy=A[1]-B[1]+C_[1]-D[1], det=dx1*dy2-dx2*dy1, k=(sx*dy2-dx2*sy)/det, h=(dx1*sy-sx*dy1)/det;
    for(let i=0;i<p.count;i++){ const u=p.getX(i)+.5, v=.5-p.getY(i), q=k*u+h*v+1; p.setXYZ(i,((B[0]-A[0]+k*B[0])*u+(D[0]-A[0]+h*D[0])*v+A[0])/q,((B[1]-A[1]+k*B[1])*u+(D[1]-A[1]+h*D[1])*v+A[1])/q,0); }
    const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:mon.tx,fog:false,depthWrite:false,transparent:true})); m.renderOrder=1.5; m.frustumCulled=false; sets[2].add(m); }
  const HUE=['#FF7A33','#F0357F','#FFC46B','#2EA6E6','#EFE3D2'], code=Array.from({length:40},(_,i)=>{ const ind=[0,1,1,2,2,3,2,1][i%8], n=1+Math.floor(rnd(1,4)); return {ind,bits:Array.from({length:n},()=>[rnd(34,130),HUE[Math.floor(rnd(0,5))]])}; });
  let drawn=-1; function screen(s){ const typed=Math.min(26,s*5.4), pop=s-5.5, key=pop<0?Math.floor(typed*4):pop<2.6?1000+Math.floor(pop*40):9999; if(key===drawn) return; drawn=key; const x=mon.x; x.setTransform(1,0,0,1,0,0); x.fillStyle='#1E1821'; x.fillRect(0,0,SW,SH); x.fillStyle='#2B2230'; x.fillRect(0,0,SW,34); ['#FF5F57','#FEBC2E','#28C840'].forEach((c,i)=>{ x.fillStyle=c; x.beginPath(); x.arc(24+i*24,17,7,0,7); x.fill(); });
    const top=Math.max(0,typed-12); for(let i=Math.floor(top);i<typed;i++){ const l=code[i%40], y=60+(i-top)*31; if(y<40) continue; x.globalAlpha=pop>0?.14:1; x.fillStyle='#6B5C72'; x.fillRect(22,y+3,14,7); let cx=58+l.ind*34, left=(typed-i)*(l.bits.reduce((a,q)=>a+q[0]+12,0)); for(const [n,c] of l.bits){ const n_=clamp(left,0,n); if(n_>3){ x.fillStyle=c; x.beginPath(); x.roundRect(cx,y,n_,14,7); x.fill(); } cx+=n+12; left-=n+12; if(left<=0) break; } if(i+1>=typed&&pop<0&&Math.floor(s*3)%2===0){ x.fillStyle='#fff'; x.fillRect(cx,y-4,4,22); } x.globalAlpha=1; }
    if(pop>0){ const z=pop<.5?1.12*sm(0,.34,pop)-.12*sm(.3,.5,pop):1, move=sm(1.3,1.8,pop), S=mix(330,290,move)*z, cx=mix(SW/2,SW*.30,move), cy=242; x.save(); x.translate(cx,cy); x.beginPath(); x.roundRect(-S/2,-S/2,S,S,S*.22); x.shadowColor='rgba(255,122,51,.9)'; x.shadowBlur=46; x.fillStyle='#000'; x.fill(); x.shadowBlur=0; x.clip(); x.drawImage(t['gym-icon'].image,-S/2,-S/2,S,S); x.restore();
      if(move>0){ const im=t['gym-app'].image, ph=384, pw=ph*im.width/im.height, px=SW*.625, py=mix(SH+10,50,move); x.save(); x.beginPath(); x.roundRect(px,py,pw,ph,24); x.fillStyle='#000'; x.fill(); x.lineWidth=9; x.strokeStyle='#4A4048'; x.stroke(); x.clip(); x.drawImage(im,px,py,pw,ph); x.restore(); } }
    mon.tx.needsUpdate=true; }
  screen(0);

  // bands in the page's colours cross the picture; the scene changes under them
  const wipe=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:frag(`varying vec2 u;uniform float k;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){ float n=floor(u.y*11.+.15*u.x), d=h(n)*.30, a=clamp((k*1.9-d)/.62,0.,1.), b=clamp((k*1.9-.98-d)/.62,0.,1.); if(u.x>a||u.x<b) discard; float c=h(n+7.3)*6.; vec3 v=c<1.?vec3(.96,.21,.50):c<2.?vec3(1.,.48,.20):c<3.?vec3(1.,.77,.42):c<4.?vec3(.77,.16,.28):c<5.?vec3(1.,.95,.90):vec3(1.,.36,.30); gl_FragColor=vec4(pow(v,vec3(2.2)),1.); }`)})); wipe.renderOrder=20; wipe.frustumCulled=false; wipe.visible=false; g.add(wipe);

  let ready=false, base=null, seen=-1, lt=0;
  const world={g,smooth:true,arrive:1.1,pose:0,glimpse:0,fit:.96,wide:62,bg:0xF7A27E,cam:[[.30,1.02,4.75],[0,.94,0],31],phone:[[.25,1.1,5.0],[0,.96,0],49],pre:[[.15,1.1,4.0],[0,1.05,0],27]};
  const lift=(name,n,y)=>{ let b=0; for(let i=1;i<n;i++) if(Math.abs(FRAMES[name+i][4]-y)<Math.abs(FRAMES[name+b][4]-y)) b=i; for(let i=0;i<n;i++) art[name+i].visible=i===b; return b; };
  // the bench press, twice: down under control, a still bar on the chest, up, locked out
  function train(s){ const one=r=>r<0||r>2.75?0:r<1.2?sm(0,1.2,r):r<1.75?1:1-sm(1.75,2.75,r), k=Math.max(one(s-.7),one(s-4.35)); lift('bench',10,mix(FRAMES.bench0[4],FRAMES.bench9[4],k)); return 0; }
  // the sumo deadlift, twice: slow off the floor, locked out, down; the second one gets the coach's thumbs up
  function coach(s){ const pull=r=>r<0?0:Math.pow(sm(0,1.35,r),1.25), k=s<3.4?pull(s-.9):s<4.15?1-Math.pow((s-3.4)/.75,1.7):pull(s-5.0), done=s>6.75; lift('sumo',7,mix(FRAMES.sumo0[4],FRAMES.sumo6[4],k)); art.coach0.visible=!done; art.coach1.visible=done;
    plates.forEach(p=>p.material.uniforms.a.value=mix(1.3,.35,sm(0,.5,k)));
    const q=s-6.95; bubble.visible=q>0; if(q>0) bubble.scale.setScalar(q<.5?Math.max(.01,1.15*sm(0,.28,q)-.15*sm(.25,.45,q)):1+.015*Math.sin(q*4));
    const hit=s-4.15; puff.material.opacity=hit>0&&hit<.9?.7*(1-hit/.9)**1.5:0; if(puff.material.opacity>0){ for(let i=0;i<Q;i++){ const [x,z,a,b_,c]=qv[i], e=1-Math.exp(-hit*5); qp[i*3]=x+a*e; qp[i*3+1]=.04+b_*.42*e; qp[i*3+2]=z+c*e+.05; } puffG.attributes.position.needsUpdate=true; }
    return hit>0&&hit<.45?.012*Math.exp(-hit*9)*Math.cos(hit*62):0; }
  function build(s){ const end=s>6.2, typing=s<5.4&&s%1.9<1.55, i=end?2:typing&&Math.floor(s*7.5)%2?1:0; for(let j=0;j<3;j++) art['desk'+j].visible=j===i; screen(s); return 0; }

  world.tick=(s,since,clock)=>{ const dt=Math.min(.05,Math.max(0,s-lt)); lt=s; for(let i=0;i<N;i++){P[i*3+1]+=vy[i]*dt;if(P[i*3+1]>2.8)P[i*3+1]=0;} pg.attributes.position.needsUpdate=true;
    const u=T.MathUtils.smoothstep(since,0,.9); mat.uniforms.gain.value=1.5-.5*u; // a flash of light that settles on arrival
    if(ready&&(base===null||clock<seen-.5)) base=Math.max(WAIT,clock); seen=clock; const at=ready?Math.max(0,clock-base)%LOOP:0; // until the other drawings are here he holds the bar over his chest, and the story starts from there
    const i=at<A1?0:at<A1+A2?1:2, r=at-[0,A1,A1+A2][i], len=[A1,A2,A3][i], v=VIEW[i], near=1-.045*sm(0,len,r); sets.forEach((x,j)=>x.visible=j===i);
    const jolt=ready?[train,coach,build][i](r):0, d=Math.min(r,len-r), k=r<len/2?.5+r/.7:.5-(len-r)/.7, first=clock-base<len/2; wipe.visible=ready&&d<.35&&!first; wipe.material.uniforms.k.value=clamp(k);
    mat.uniforms.flip.value=v.flip; mat.uniforms.off.value=v.off; world.fit=v.fit*near;
    for(const [c,z] of [[world.cam,v.z],[world.phone,v.pz]]){ c[0][0]=v.x[0]; c[0][1]=v.y[0]+jolt; c[0][2]=z*near; c[1][0]=v.x[1]; c[1][1]=v.y[1]+jolt; } };
  world.later=LATER; world.arrived=x=>{ Object.assign(t,x); for(const n in FRAMES) if(!art[n]) sprite(n,t['gym-'+n]); screen(0); ready=true; };
  return world;
}
