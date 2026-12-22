// The portrait in depth: a relief of his head that turns after the pointer, the glitch strips behind it as separate slices on springs, dust, a low sun, and the glass of the sunglasses.
// At rest and seen from the resting camera it is, pixel for pixel, the still picture of the page: every part is placed along the rays of that camera.
import * as T from 'three';

// The picture is 1200x768 px, 384 px = 1 unit; (X0,1) is its top left corner.
export const X0=(228-571)/256, WIDE=3.125, PX=384;
const X=x=>X0+x/PX, Y=y=>1-y/PX, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), sm=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const NEAR=.09, FAR=-.54, NECK=[X(480),Y(505),-.27], SLANT=-.73; // depth of white and black in the relief; what the head turns on; how the far lens recedes
const n=x=>x.toFixed(4), out=s=>s.replace(/}\s*$/,'\n#include <colorspace_fragment>\n}');
const seeded=(s=>(a=0,b=1)=>{s=(s*16807)%2147483647;return a+(b-a)*(s/2147483647);})(77);

// Turns the head about the neck and lets the chest breathe. w: how much of the head's motion a point follows
const POSE=`uniform vec3 eye;uniform vec3 turn;uniform vec2 air;
vec3 ray(vec3 p){ return vec3(eye.xy+(p.xy-eye.xy)*(eye.z-p.z)/eye.z,p.z); }
vec3 posed(vec3 p,float w){ p=ray(p); vec3 o=vec3(${NECK.map(n).join()}), q=p-o; vec3 a=turn*w; float c=cos(a.x),s=sin(a.x); q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x); c=cos(a.y);s=sin(a.y); q=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z); c=cos(a.z);s=sin(a.z); q=vec3(c*q.x-s*q.y,s*q.x+c*q.y,q.z); return o+q+vec3(0.,air.x*w+air.y*(1.-w)*smoothstep(-1.,-.62,p.y),0.); }`;

// Borders between the strips of the picture, found as rows where many columns change colour at once; left and right of the head
const ROWS=[[0,24,38,51,64,88,112,127,136,144,160,178,204,217,224,237,246,261,270,295,308,321,341,351,360,383,395,409,428,440,448,458,475,490,498,524,545,572,602,640,690,768],
  [0,14,32,54,70,86,102,120,138,164,192,204,220,232,250,258,281,310,324,332,340,352,359,374,395,404,419,433,444,468,478,498,518,538,550,561,568,575,582,589,608,629,659,681,688,705,712,729,768]];
// Blocks that come loose from the strips and hang in the air in front of them: x, y, right, bottom, depth
const LOOSE=[[262,51,382,64,.34],[186,295,284,308,.52],[205,224,300,237,.20],[230,140,328,145,.62],[94,112,300,116,.10],[120,458,186,475,.44],[202,395,262,409,.24],[196,440,262,458,.70],
  [828,83,908,88,.46],[868,250,932,258,.26],[968,332,1053,337,.60],[720,540,790,558,.16],[806,358,890,362,.34],[800,433,858,439,.55],[896,204,968,220,.30],[784,192,830,204,.12]];

export function portrait({tex,mask,relief,shapes,paper}){
  const S=new T.Scene(), pap=new T.Color(paper); S.background=pap;
  const u={eye:{value:new T.Vector3(0,0,4)},turn:{value:new T.Vector3()},air:{value:new T.Vector2()},life:{value:0},time:{value:0},sun:{value:new T.Vector3(.6,.4,.7)},sunAt:{value:new T.Vector3(X(905),Y(300),.19)},smear:{value:new T.Vector3()},tear:{value:new T.Vector3(0,1,1)},wind:{value:new T.Vector2()},t:{value:tex},m:{value:mask},paper:{value:pap}};

  /* the strips without him: every row runs on behind the head as its own mirror image. Drawn once */
  const plate=new T.WebGLRenderTarget(1200,768,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false}); plate.texture.colorSpace=T.SRGBColorSpace; plate.texture.anisotropy=4;
  function bake(R){ const c=new T.OrthographicCamera(-1,1,1,-1,0,1), s=new T.Scene(), q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,uniforms:{t:u.t,m:u.m,paper:u.paper},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:out(`varying vec2 v;uniform sampler2D t,m;uniform vec3 paper;float him(float x){return textureLod(m,vec2(x,v.y),0.).r;}
      void main(){ float d=2./1200., r=2., l=2.; if(him(v.x)>.02){ for(float i=1.;i<330.;i++){ if(l>1.&&v.x-i*d>0.&&him(v.x-i*d)<.02) l=i*d+3.*d; if(r>1.&&v.x+i*d<1.&&him(v.x+i*d)<.02) r=i*d+3.*d; if(l<1.||r<1.) break; } }
        float x=l>1.&&r>1.?v.x:l<r?v.x-2.*l:v.x+2.*r; vec3 c=l>1.&&r>1.&&him(v.x)>.02?paper:textureLod(t,vec2(x,v.y),0.).rgb; gl_FragColor=vec4(c,1.); }`)})); s.add(q); R.setRenderTarget(plate); R.render(s,c); R.setRenderTarget(null); q.geometry.dispose(); q.material.dispose(); }

  /* slices */
  const list=[{x0:0,x1:1200,y0:0,y1:768,z:-.78,still:1}];
  ROWS.forEach((r,side)=>{ for(let i=0;i<r.length-1;i++) list.push({x0:side?560:0,x1:side?1200:640,y0:r[i],y1:r[i+1],z:-seeded(.14,.70),side:side*2-1}); });
  list.sort((a,b)=>a.z-b.z); LOOSE.forEach(([x0,y0,x1,y1,z])=>list.push({x0,x1,y0,y1,z,loose:1,side:x0>560?1:-1}));
  for(const s of list) Object.assign(s,{x:0,v:0,l:0,lift:0,w:seeded(6.5,12),d:seeded(.26,.42),f:[seeded(.17,.5),seeded(.6,1.1),seeded(0,9),seeded(0,9)],g:seeded(.6,1.4)});
  for(const s of list) if(s.side>0&&s.y1>236&&s.y0<350) s.g*=.22; // beside the glasses a long strip would read as a spike on the frame
  const N=list.length, pos=new Float32Array(N*12), uvs=new Float32Array(N*8), box=new Float32Array(N*16), lit=new Float32Array(N*8), idx=[];
  list.forEach((s,i)=>{ for(let k=0;k<4;k++){ const r=k&1, b=k>>1, o=s.still?0:s.loose?0:.8, y=(b?s.y1+o:s.y0-o); uvs.set([(r?s.x1:s.x0)/1200,1-y/768],i*8+k*2); box.set([b,s.y1-s.y0,s.loose?1:0,r],i*16+k*4); } idx.push(i*4,i*4+2,i*4+1,i*4+1,i*4+2,i*4+3); });
  const geo=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage)).setAttribute('uv',new T.BufferAttribute(uvs,2)).setAttribute('box',new T.BufferAttribute(box,4)).setAttribute('lit',new T.BufferAttribute(lit,2).setUsage(T.DynamicDrawUsage)); geo.setIndex(idx);
  const slices=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{...u,t:{value:plate.texture}},
    vertexShader:'attribute vec4 box;attribute vec2 lit;varying vec4 b;varying vec2 v,l;varying vec3 w;void main(){v=uv;b=box;l=lit;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader:out(`varying vec4 b;varying vec2 v,l;varying vec3 w;uniform sampler2D t;uniform vec3 paper,sunAt,sun;uniform float life,time;
    void main(){ float k=l.y*.0014; vec3 c=texture2D(t,v).rgb; if(abs(l.y)>.02) c=vec3(texture2D(t,v+vec2(k,0.)).r,c.g,texture2D(t,v-vec2(k,0.)).b); float ink=smoothstep(.08,.40,distance(c,paper)); // how much of a strip there is here
      // the sun stands behind the bars and shows through what is light
      float r=length(vec2(w.x,w.y)-sunAt.xy)/sunAt.z, white=smoothstep(.38,.80,min(c.b,c.g)); c=mix(c,mix(vec3(1.,.80,.46),vec3(1.,.60,.30),smoothstep(-.8,.9,(sunAt.y-w.y)/sunAt.z)),(1.-smoothstep(.975,1.,r))*white*life*.9); c=mix(c,c*vec3(1.,.90,.74),exp(-r*.75)*white*life*.9); c+=vec3(.22,.08,.01)*exp(-r*1.3)*ink*life*.40;
      // a slice has an edge that takes the light and one that is in shade; they show as it moves
      float px=b.x*b.y, e=smoothstep(1.7,.2,px), s=smoothstep(2.6,.2,b.y-px), a=clamp(abs(l.x)*1.6,0.,1.)*life; c+=vec3(1.,.72,.50)*e*a*.34*ink; c*=1.-s*a*.42*ink;
      vec2 q=min(v,1.-v)*vec2(1200.,768.); c=mix(c,paper,(1.-ink)*life*(1.-smoothstep(0.,90.,min(q.x,q.y+40.*step(.5,1.-v.y))))); // the picture's own edge melts into the page
      float sheen=exp(-pow((w.x-sun.x*1.5-w.y*.35)/.34,2.)); c+=c*vec3(1.,.72,.62)*sheen*ink*life*(.10+.42*a);
      float o=b.z>.5?smoothstep(.0,.04,a)*smoothstep(.06,.3,ink):1.; gl_FragColor=vec4(c,o); }`)})); slices.frustumCulled=false; slices.renderOrder=0; S.add(slices);

  /* the relief of him */
  const cv=document.createElement('canvas'), P=[relief.width/3,relief.height]; cv.width=relief.width; cv.height=relief.height; const cx=cv.getContext('2d',{willReadFrequently:true}); cx.drawImage(relief,0,0); const pic=cx.getImageData(0,0,cv.width,cv.height).data;
  const at=(panel,x,y)=>{ x=clamp(x,0,P[0]-1); y=clamp(y,0,P[1]-1); const i=Math.min(P[0]-2,x|0), j=Math.min(P[1]-2,y|0), f=x-i, g=y-j, q=(a,b)=>pic[((j+b)*cv.width+panel*P[0]+i+a)*4]; return ((q(0,0)*(1-f)+q(1,0)*f)*(1-g)+(q(0,1)*(1-f)+q(1,1)*f)*g)/255; };
  const glassZ=[()=>.004,x=>-.085+SLANT*(x-X(716))], flat=shapes.map(p=>{ const a=p.map(q=>q.x), b=p.map(q=>q.y); return [Math.min(...a),Math.max(...a),Math.min(...b),Math.max(...b)]; });
  const GX=150, GY=96, body=new T.PlaneGeometry(WIDE,2,GX,GY), bp=body.attributes.position, ex=new Float32Array(bp.count*4), nn=new Float32Array(bp.count*3), v3=new T.Vector3(); body.translate(X0+WIDE/2,0,0);
  const deep=(x,y)=>{ let s=0; for(const [a,b] of [[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]) s+=at(0,x+a,y+b); return FAR+(NEAR-FAR)*s/5; };
  for(let i=0;i<bp.count;i++){ const x=bp.getX(i), y=bp.getY(i), a=(x-X0)/WIDE*P[0]-.5, b=(1-y)/2*P[1]-.5, k=P[0]/WIDE; let z=deep(a,b);
    v3.set(-(deep(a+2,b)-deep(a-2,b))/4*k,(deep(a,b+2)-deep(a,b-2))/4*k,1).normalize(); nn.set([v3.x,v3.y,v3.z],i*3);
    flat.forEach((f,l)=>{ const inside=sm(.07,.02,Math.max(f[0]-x,x-f[1],f[2]-y,y-f[3])); z=Math.min(z,z+(glassZ[l](x)-.014-z)*inside); });
    bp.setZ(i,z); const py=(1-y)*PX, px=(x-X0)*PX; ex.set([1-sm(395,585,py+(px-480)*.10),at(1,a,b),at(2,a,b),0],i*4); }
  body.setAttribute('normal',new T.BufferAttribute(nn,3)); body.setAttribute('ex',new T.BufferAttribute(ex,4));
  const him=new T.Mesh(body,new T.ShaderMaterial({transparent:true,uniforms:u,
    vertexShader:POSE+'attribute vec4 ex;varying vec2 v_;varying vec3 N,w;varying vec4 e;void main(){v_=uv;e=ex;N=normal;vec3 p=posed(position,ex.x);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader:out(`varying vec2 v_;varying vec3 N,w;varying vec4 e;uniform sampler2D t,m;uniform vec3 sun,smear,tear;uniform float life,time;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){ vec2 v=v_; if(tear.x>0.){ vec2 s=gl_FragCoord.xy/tear.yz*2.-1.; float r=floor(s.y*21.); v.x+=(h(vec2(r,floor(tear.x*4.)))-.5)*.05*tear.x*smoothstep(.40,1.,abs(s.x)); } vec2 d=(v-smear.xy)*smear.z; float j=h(gl_FragCoord.xy)-.5; vec4 q=vec4(0.); if(smear.z>.001){ for(float i=-3.;i<4.;i++){ vec2 p=v-d*(i+j)/6.; float a=texture2D(m,p).r; q+=vec4(texture2D(t,p).rgb*a,a); } q/=7.; q.rgb/=max(.001,q.a); } else q=vec4(texture2D(t,v).rgb,texture2D(m,v).r); // what rushes past the camera is smeared
      if(q.a<.004) discard; vec3 c=q.rgb, soft=textureLod(t,v,3.2).rgb; float fine=dot(c-soft,vec3(.4,.45,.15)), y=dot(c,vec3(.3,.55,.15));
      vec3 n=normalize(N), L=normalize(sun), L0=normalize(vec3(.62,.42,.66)); float g=dot(n,L)-dot(n,L0); c*=1.+life*clamp(g*1.15,-.24,.34)*vec3(1.,.90,.80);
      // a slow light runs through the hair and the beard: only strands that already shine take it
      float a=n.x*.80+n.y*.55+n.z*.25, b=dot(L,vec3(.80,.55,.25)), band=exp(-pow((a-b*1.15+.42)/.20,2.)); c+=life*(e.y*band*(max(fine,0.)*1.35+y*.20)*vec3(1.,.74,.44)+e.z*exp(-pow((a-b*1.15+.30)/.26,2.))*max(fine,0.)*1.3*vec3(1.,.70,.42));
      float skin=(1.-e.y)*(1.-e.z)*smoothstep(.02,.10,c.r-c.b)*e.x; vec3 V=normalize(cameraPosition-w); c+=life*skin*vec3(1.,.66,.48)*pow(max(0.,dot(reflect(-L,n),V)),9.)*.13;
      gl_FragColor=vec4(c,q.a); }`)})); him.frustumCulled=false; him.renderOrder=1; S.add(him);

  /* dust in the light behind him */
  const D=130, dp=new Float32Array(D*3), ds=new Float32Array(D*4); for(let i=0;i<D;i++){ const z=i%3?seeded(-.55,.35):seeded(.35,1.9), k=(4-z)/4; dp.set([(.06+seeded(-1.7,1.7))*k,seeded(-1.05,.95)*k,z],i*3); ds.set([seeded(),seeded(),seeded(),seeded()],i*4); }
  const dust=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(dp,3)).setAttribute('s',new T.BufferAttribute(ds,4)),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...u,scale:{value:900}},
    vertexShader:`attribute vec4 s;uniform float time,scale;uniform vec2 wind;varying float o;varying vec3 c;varying float k;void main(){ float life=fract(time*(.018+.02*s.x)+s.y); vec3 p=position; p+=vec3(.16*sin(time*(.11+.13*s.z)+s.w*40.)+.07*sin(time*(.31+.2*s.x)+s.y*30.),-.10+.34*life+.05*sin(time*(.23+.2*s.w)+s.z*20.),.05*sin(time*.2+s.x*30.)); p.xy+=wind*(.35+p.z*.5);
      vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float blur=abs(p.z)*.006; gl_PointSize=scale*(.0045+.006*s.w*s.w+blur)/max(.05,-q.z)*2.; k=.0045/(.0045+blur*1.6); float tw=.55+.45*sin(time*(.5+s.x)+s.z*50.); o=sin(3.1416*life)*tw*smoothstep(.1,.6,-q.z); c=s.x>.62?vec3(1.,.42,.10):s.x>.5?vec3(.90,.10,.32):vec3(1.,.93,.82); }`,
    fragmentShader:out('uniform float life;varying float o,k;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c,life*o*k*.85*(1.-smoothstep(1.-k*.2-.55,1.,d)));}')})); dust.frustumCulled=false; dust.renderOrder=.5; // behind him: a speck over a face is dirt S.add(dust);

  /* the two glasses: a mesh in rings, so the shader knows how far a point is from the rim */
  const RINGS=[0,.35,.6,.78,.88,.94,.975,1], glass=shapes.map((p,l)=>{ const q=p.slice(0,-1), m=q.length, turn=Math.sign(q.reduce((s,a,i)=>{ const b=q[(i+1)%m]; return s+a.x*b.y-b.x*a.y; },0)), c=q.reduce((a,b)=>[a[0]+b.x/m,a[1]+b.y/m],[0,0]), g=new T.BufferGeometry(), a=[], e=[], ii=[];
    RINGS.forEach((r,j)=>q.forEach((v,i)=>{ const x=c[0]+(v.x-c[0])*r, y=c[1]+(v.y-c[1])*r, f=q[(i+m-1)%m], h=q[(i+1)%m], nx=(h.y-f.y)*turn, ny=(f.x-h.x)*turn, k=Math.hypot(nx,ny)||1; a.push(x,y,glassZ[l](x)); e.push(nx/k,ny/k,r); if(j){ const o=j*m+i, w=j*m+(i+1)%m; ii.push(o-m,o,w,o-m,w,w-m); } }));
    g.setAttribute('position',new T.Float32BufferAttribute(a,3)).setAttribute('e',new T.Float32BufferAttribute(e,3)); g.setIndex(ii); return {geo:g,box:flat[l],mid:c}; });
  const GLASS=POSE+'attribute vec3 e;varying vec2 p;varying vec3 r,w;void main(){p=position.xy;r=e;vec3 q=posed(position,1.);w=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}';

  /* motion */
  const M={x:0,y:0,vx:0,vy:0,near:0}, waves=[], head={yaw:0,pitch:0,roll:0,vy:0,vp:0,vr:0}; let time=0, impulse=0;
  const wave=(s,at_=[675,322])=>waves.push({t:0,s,at:at_,hit:new Uint8Array(N)});
  function step(dt,{calm,flight,life}){ // calm: the pointer's share (none in flight); flight 0..1: how far the camera has gone in
    for(const w of waves) w.t+=dt; while(waves.length&&waves[0].t>1.4) waves.shift();
    const reach=M.near*calm;
    list.forEach((s,i)=>{ if(s.still) return; const cy=(s.y0+s.y1)/2, dy=(cy-M.y)/(s.loose?120:80), near=Math.exp(-dy*dy)*reach, far=s.loose?1.6:1;
      let goal=far*life*(.010*Math.sin(time*s.f[0]+s.f[2])+.006*Math.sin(time*s.f[1]+s.f[3]))+s.side*near*.034*s.g*far+s.side*flight*(.16+.42*s.g)*far;
      let acc=(goal-s.x)*s.w*s.w-2*s.d*s.w*s.v+M.vx*near*s.g*13*far;
      for(const w of waves){ const far_=Math.hypot(cy-w.at[1],((s.x0+s.x1)/2-w.at[0])*.35)/620; if(!w.hit[i]&&w.t>far_*.42){ w.hit[i]=1; s.v+=s.side*w.s*s.g*(1.15-far_)*far; } }
      s.v+=acc*dt; s.x+=s.v*dt; const l=clamp(Math.abs(s.v)*1.3+Math.abs(s.x)*1.6+near*.35); s.l+=(l-s.l)*Math.min(1,dt*(l>s.l?14:3.2)); s.lift+=(near*.10*s.g-s.lift)*Math.min(1,dt*5); });
    // the head follows late and settles softly
    const ty=M.near*calm*clamp((M.x-600)/900,-1,1)*.050, tp=M.near*calm*clamp((M.y-330)/700,-1,1)*.034, idle=life*calm;
    const sp=(k,v,goal,w,d)=>{ head[v]+=((goal-head[k])*w*w-2*d*w*head[v])*dt; head[k]+=head[v]*dt; };
    sp('yaw','vy',ty+idle*.007*Math.sin(time*.31),4.2,.62); sp('pitch','vp',tp+idle*.006*Math.sin(time*.23+1),4.2,.62); sp('roll','vr',-ty*.25+idle*.003*Math.sin(time*.19+2),3.4,.6);
    M.vx*=Math.exp(-dt*9); M.vy*=Math.exp(-dt*9); u.wind.value.x+=(M.vx*.05*reach-u.wind.value.x*1.2)*dt; u.wind.value.y+=(-M.vy*.05*reach-u.wind.value.y*1.2)*dt;
  }
  return {S,u,glass,GLASS,M,wave,bake,head,plate,
    dust:s=>{ dust.material.uniforms.scale.value=s; },
    nudge(v){ head.vp+=v; },
    tick(dt,o){ const life=o.life; time+=dt; for(let k=Math.max(1,Math.ceil(dt/.0085)),i=0;i<k;i++) step(dt/k,o);
      const E=u.eye.value; list.forEach((s,i)=>{ const z=s.z+s.lift, k=(E.z-z)/E.z; for(let c=0;c<4;c++){ const X_=X0+uvs[i*8+c*2]*WIDE+s.x, Y_=uvs[i*8+c*2+1]*2-1; pos[i*12+c*3]=E.x+(X_-E.x)*k; pos[i*12+c*3+1]=E.y+(Y_-E.y)*k; pos[i*12+c*3+2]=z; lit[i*8+c*2]=s.l; lit[i*8+c*2+1]=clamp(s.v*1.6,-1,1); } }); geo.attributes.position.needsUpdate=geo.attributes.lit.needsUpdate=true;
      u.turn.value.set(head.yaw,head.pitch,head.roll); const br=.5-.5*Math.cos(time*2*Math.PI/4.6); u.air.value.set(life*.0035*br,life*.0075*br); u.life.value=life; u.time.value=time;
      // the sun goes up and down over a minute and a half; the light on him goes with it, and leans a little to the pointer
      const a=time*2*Math.PI/88, px=M.near*o.calm*clamp((M.x-600)/900,-1,1), py=M.near*o.calm*clamp((M.y-330)/700,-1,1); u.sunAt.value.set(X(905)+.05*Math.sin(a*.7)*life,Y(312)+.07*Math.sin(a)*life,.19); const L=u.sun.value, m=Math.min(1,dt*2.2); L.x+=(.62+life*(.30*Math.sin(a*2.3)+.75*px)-L.x)*m; L.y+=(.42+life*(.22*Math.sin(a*1.7+.6)-.45*py)-L.y)*m; L.z=.66; },
    rest(){ time=0; list.forEach(s=>{ s.x=s.v=s.l=s.lift=0; }); for(const k in head) head[k]=0; waves.length=0; },
    busy:()=>waves.length>0};
}
