// The three destinations. A generated drawing of Dmitry, made from his portrait in the style of the PowerliftME pictures, stands at the origin; the gym is a drawn picture projected onto real geometry, so the camera can move in it.
import * as T from 'three';
import { run, height, M } from './async.js';
import { gnome, gnomeSkin, clothSkin, DARKER } from './gnome.js';
import { city, worker, FLOOR, LOOP as ROUND, SKY, POSE } from './city.js';
import { gym, FIRST } from './gym.js';
import { KEY_ } from './light.js';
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
      // rim: evening light floods in where the picture ends and deepens outwards, so its mirrored copies never show
      float m=al>.5?(abs(d.x)-1.1-.345*max(0.,-d.z))*.14:max(abs(uv.x-.5)-.5,(uv.y-1.)*2.); c=mix(c,mix(vec3(1.,.84,.70),vec3(.80,.43,.40),smoothstep(.05,.75,m))/gain,rim*smoothstep(-.12,.20,m)); vec2 g=floor(gl_FragCoord.xy*.75); c*=1.+(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5)-.5)*.10; gl_FragColor=vec4(c*gain,1.); }`)}); }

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
  const {g,tick,hail,lite}=city(shadow), X=.83, ME=1.38, // he stands clear of the fork, so the taxis that stop there are seen; the camera is a step to the side too
     top=new T.Mesh(new T.BoxGeometry(20,-FLOOR,6.2),new T.ShaderMaterial({vertexShader:'varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader:frag(`varying vec3 w,n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float e=w.z+.85; vec3 c=mix(vec3(.055,.018,.07),vec3(.12,.042,.095),smoothstep(-2.5,3.,w.x)); c*=1.+(h(floor(w.xz*70.))-.5)*.20+(ns(w.xz*5.)-.5)*.16;
      c+=vec3(1.,.42,.20)*(.085*exp(-max(e,0.)*2.2)+.018)*(.75+.5*ns(vec2(w.x*2.,w.z*24.))); // the low sun runs over the moulded top
      vec2 q=w.xz*70.,i=floor(q); c+=vec3(1.,.70,.42)*step(.997,h(i))*(1.-smoothstep(.1,.45,length(fract(q)-.5)))*.5*h(i+4.);
      c=mix(c,vec3(1.,.60,.28),(1.-smoothstep(.0,.035,e))*.95); c=mix(c,vec3(.95,.84,.72),(1.-smoothstep(.012,.022,abs(e-.22)))*.70);
      float d=length(w.xz-vec2(-.42,-.10)); c*=1.-.45*(1.-smoothstep(.0,.13,d)); c=mix(c,vec3(1.,.86,.70),(1.-smoothstep(.010,.022,abs(d-.13)))*.85); if(n.y<.5) c*=.6; gl_FragColor=vec4(c,1.); }`)})); top.position.set(0,FLOOR/2,2.25); top.renderOrder=-1; top.frustumCulled=false; g.add(top);
  const me=worker(t['me-engineer'],t['me-engineer-arm'],t['me-engineer-z'],hail); me.g.position.set(ME,0,0); g.add(shadow(1.1,.34,.55,ME,-.05),shadow(.40,.13,1.5,ME-.13,-.070),shadow(.28,.12,1.5,ME+.27,-.010),shadow(.26,.10,1.4,ME-.38,-.080),me.g);
  const cam=[[X,2.7,4.55],[X,1.72,0],42], phone=[[X,2.7,4.5],[X,1.82,0],62];
  const act=(s,since,clock)=>{ const still=clock===POSE&&since===9, r=Math.max(0,clock)%ROUND; tick(clock,still); me.tick(still?0:Math.max(0,clock),r);
    // the camera breathes a little sideways, so the miniature has depth without the pointer
    const x=still?0:.11*Math.sin(2*Math.PI*r/ROUND); for(const c of [cam,phone]){ c[0][0]=X+x; c[1][0]=X+x*.10; } };
  return {g,tick:act,lite,smooth:true,pose:POSE,fit:.75,bg:SKY,cam,phone,pre:[[X+.1,2.5,4.2],[X+.2,1.6,0],44]};
}

// The mountain is the function six workers minimise together, and the riders are the workers (async.js is the real run).
// Every rider goes to his own hollow at his own pace; each arrival moves the shared pink point at once, and that one goes down to the common minimum.
// A report travels as a light under the snow, from the rider to the point, and its new place goes back to him the same way. Only the newest report is bright, and the shorter the ride, the fainter its light.
// The one event: the last of them reaches his flag, the point sinks into the common minimum, and a single ring of light runs back up all six tracks. Then it is quiet, until a gust takes them back to the top.
const RUN=19.6, CALM=5.4, GUST=1.9, MET=19.15, LOOP=RUN+CALM+GUST, PACE=.84, FPS=60, G=9.8, RIDERS=[0xFFC21A,0x1E8FE6,0x8A3DF0,0xFF6A13,0x0FAE97,0xC8102E];
// Who they are. turn: metres per pair of turns, wide: how far they swing, low: how deep they sit, open: how wide the arms go, hop: seconds of air, spin: turns in the air
const CREW=[{turn:7.4,wide:.95,low:.62,open:.15,hop:.40,look:{long:.82,belly:1.06,lens:0x2EC5E6}},              // in a hurry: short steps, small quick hops
  {turn:9.5,wide:1.05,low:.42,open:.55,hop:.62,spin:1,look:{left:true,braid:true}},                                // the show-off: spins
  {turn:10.5,wide:1.25,low:.50,open:.10,hop:0,drag:1,look:{long:1.32,belly:.90,beard:1.25,lens:0xF0357F}},      // the carver: a hand in the snow
  {turn:9,wide:1.15,low:.55,open:.75,hop:.56,look:{left:true,belly:1.12,lens:0x8CF0C8}},                       // the loud one: all arms
  {turn:8,wide:.70,low:.20,open:1.05,hop:0,shy:1,look:{eyes:true,mitt:1.32,long:.95,beard:.75}},             // his first winter
  {turn:12,wide:1.15,low:.28,open:-.25,hop:0,look:{left:true,pack:true,beard:1.7,long:1.1}}];                      // has seen it all
const NEAR=-2, base=height(0,NEAR), ground=(x,z)=>{ const d=z-NEAR, c=NEAR+.5*(d-Math.sqrt(d*d+1.2)); // the slope flattens into a ledge where he stands
  const r=T.MathUtils.smoothstep(-z,100,122), k=T.MathUtils.smoothstep(Math.abs(x),18,60); return height(x,c)-base+r*(4.4*Math.abs(Math.sin(x*.050+.9+z*.03))+2.2*Math.abs(Math.sin(x*.105+z*.17))+1.*Math.abs(Math.sin(x*.27-z*.25))-3.2)+k*(1.8*Math.sin(x*.13+z*.09)+1.1*Math.sin(z*.21-x*.07)); };
const up3=(x,z,e,out)=>out.set(ground(x-e,z)-ground(x+e,z),2*e,ground(x,z-e)-ground(x,z+e)).normalize();
// Smooth noise in a small picture that repeats: value, its two slopes, and a second noise. Cheaper than computing it for every pixel, and its mipmaps calm the distance.
function noise(){ const N=64, Q=4, S=N*Q, d=new Uint8Array(S*S*4), h=k=>Float32Array.from({length:N*N},(_,i)=>{ const v=Math.sin(i*127.1+k*311.7+(i>>6)*74.7)*43758.5453; return v-Math.floor(v); }), A=h(1), B=h(2);
  const at=(H,x,y)=>{ const i=Math.floor(x), j=Math.floor(y), u=x-i, v=y-j, s=u*u*(3-2*u), t=v*v*(3-2*v), g=(a,b)=>H[(b&63)*N+(a&63)], a=g(i,j), b=g(i+1,j), c=g(i,j+1), e=g(i+1,j+1), p=a+(b-a)*s, q=c+(e-c)*s; return [p+(q-p)*t,((b-a)*(1-t)+(e-c)*t)*6*u*(1-u),(q-p)*6*v*(1-v)]; };
  for(let y=0;y<S;y++) for(let x=0;x<S;x++){ const [v,a,b]=at(A,(x+.5)/Q,(y+.5)/Q), k=(y*S+x)*4; d[k]=v*255; d[k+1]=(a/3+.5)*255; d[k+2]=(b/3+.5)*255; d[k+3]=at(B,(x+.5)/Q,(y+.5)/Q)[0]*255; }
  const t=new T.DataTexture(d,S,S); t.wrapS=t.wrapT=T.RepeatWrapping; t.magFilter=T.LinearFilter; t.minFilter=T.LinearMipmapLinearFilter; t.generateMipmaps=true; t.anisotropy=2; t.needsUpdate=true; return t; }
// The light of the evening: a low sun from the right, clouds that pass, and the shadow of the peaks behind us that climbs the slope. sunlit is 0 in the shade
const clamp01=x=>Math.min(1,Math.max(0,x));
const LIGHT=`const vec3 SUN=vec3(.8457,.4440,.2960);uniform sampler2D nz;uniform float T,eve;
  vec4 tn(vec2 p){return texture2D(nz,p/64.);}
  float dusk(vec2 q){float r=4.6*abs(sin(q.x*.13+1.1))+2.4*abs(sin(q.x*.31+.5))+.9*abs(sin(q.x*.83));return smoothstep(-2.2,2.2,q.y+9.+58.*eve+r);}
  float cloud(vec2 q){return smoothstep(.46,.76,tn(q*vec2(.045,.060)-vec2(T*.115,T*.012)).r*.72+tn(q*.13-vec2(T*.33,0.)).a*.28);}
  float sunlit(vec2 q){return (1.-.62*cloud(q))*(1.-.88*dusk(q));}
  vec3 haze(float a){return mix(vec3(.86,.36,.56),vec3(1.,.56,.32),smoothstep(-.45,.45,a));}
  vec3 far_(vec3 c,vec3 w){return mix(c,haze(w.x/max(12.,-w.z)),smoothstep(45.,190.,length(w-cameraPosition))*.62);}
  vec3 dark(vec3 w){return far_(mix(vec3(.60,.32,.58),vec3(.50,.29,.60),dusk(w.xz))*(.94+.12*tn(w.xz*2.1).r),w);}
`;
const SNOW=`uniform float gust,plain,few,rep[6],bri[6];uniform vec4 pt,seg[6];uniform vec3 col[6];
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float wisps(vec2 q){ float g=smoothstep(.40,.75,tn(q*vec2(.035,.05)-vec2(T*.21,0.)).a+.35*(gust-1.)); return smoothstep(.50,.92,tn(vec2(q.x*.42-T*2.9,q.y*1.9+sin(q.x*.5-T*1.3)*.35)).r*.62+tn(vec2(q.x*.95-T*7.,q.y*4.3)).a*.38)*g; }
  vec3 snow(vec3 w,vec3 n,float open,float lines){ vec2 q=w.xz; float d=length(w-cameraPosition);
    vec4 A=tn(q*vec2(.16,.10)), B=tn(q*vec2(.9,.6)+7.), C=tn(q*4.1+3.); vec2 s=(A.gb-.5)*vec2(.72,.45)+(B.gb-.5)*vec2(.54,.36)+(C.gb-.5)*.62; if(plain<.5) s+=(tn(q*13.).gb-.5)*.47;
    s+=(tn(vec2(q.x*.55+q.y*.2,q.y*2.6-q.x*.3)+B.a*1.3).gb-.5)*vec2(.22,.95)*smoothstep(.35,.7,A.a); // ridges left by the wind
    vec3 N=normalize(n-vec3(s.x,0.,s.y)*.40); float day=sunlit(q)*open, dk=dusk(q), sun=clamp(dot(N,SUN),0.,1.), lit=smoothstep(.16,.80,sun);
    vec3 c=mix(mix(vec3(.62,.33,.57),vec3(.52,.31,.63),dk)*(.90+.20*lit),mix(vec3(.66,.36,.57),${KEY_},lit),day); c+=vec3(.17,.12,.07)*smoothstep(.72,.98,sun)*day;
    float l=w.y/(few>.5?3.:1.5), g=fwidth(l), wi=wisps(q)*(1.-smoothstep(60.,110.,d)); c=mix(c,vec3(.62,.07,.26),(1.-smoothstep(g*.6,g*1.5,abs(fract(l+.5)-.5)))*.42*lines*(1.-.8*wi)*smoothstep(-2.5,-7.,w.z)*smoothstep(-112.,-88.,w.z)*(1.-smoothstep(.25,.6,g)));
    // under the snow: the shared point, the ring that leaves it with every report, and the reports themselves
    float grain=.72+.56*C.r, a=length(q-pt.xz), k=pt.w*(.60*exp(-a*a*.10)+.75*exp(-a*1.5));
    vec3 add=vec3(0.);
    for(int i=0;i<6;i++){ float t=rep[i]; if(t>1.2) continue; float back=t-.20, end=1.-smoothstep(.9,1.2,t); vec2 o=seg[i].xy, ab=seg[i].zw-o; float L=length(ab)+.001, u=clamp(dot(q-o,ab)/(L*L),0.,1.), e=length(q-o-ab*u), wd=.11+.0042*d;
      float out_=t/.20, go=smoothstep(u-.02,u+.10,out_)*exp(-max(0.,out_-u)*2.6)*bri[i], ho=smoothstep(-.02,.12,back/.20-(1.-u))*exp(-max(0.,back/.20-(1.-u))*2.2)*bri[i];
      float line=exp(-e*e/(wd*wd))+.22*exp(-e*e/(wd*wd*9.)); add+=col[i]*line*go*.95+vec3(1.,.09,.34)*line*ho*.45*end;
      if(back>0.){ float R=.6+back*6.5, z=(a-R)/(.30+back*.5); k+=exp(-z*z)*exp(-back*2.6)*.24*pt.w*end*bri[i]; } }
    k=min(1.,k*grain); c=mix(c,vec3(1.,.13,.40)*(.80+.35*lit),k*.86); c+=vec3(1.,.55,.52)*k*k*.35; float m=min(1.,max(add.r,max(add.g,add.b))); c=mix(c,add*grain,m*.85)+add*.12;
    // powder: every grain is a small mirror, and it answers one angle only
    float px=exp2(ceil(log2(max(d*.0030,.008)))); vec3 V=normalize(cameraPosition-w); if(d<80.&&plain<.5) for(int i=0;i<2;i++){ vec2 id=floor(q/px)+float(i)*37., f=fract(q/px)-.5; float r=hs(id), r2=hs(id+19.7); float on=smoothstep(.970,1.,sin(r*6.283+dot(V.xz,vec2(31.,17.))*(1.+r2)+T*(.35+.5*r2))); c+=vec3(1.,.90,.78)*on*(1.-smoothstep(.10,.34,length(f-.3*(vec2(r2,r)-.5))))*(.07+.85*day*lit)*(1.-smoothstep(26.,80.,d))*.8; px*=2.; }
    c=mix(c,mix(vec3(.80,.60,.80),vec3(1.,.93,.86),day),wi*.55);
    return far_(c,w); }
`;
function researcher(t){
  const g=new T.Group(), v=new T.Vector3(), pink=new T.Color(C.pink), lin=c=>{ const q=new T.Color(c); return new T.Vector3(q.r,q.g,q.b); }, dice=(()=>{ let s=7; return (a=0,b=1)=>{ s=(s*16807)%2147483647; return a+(b-a)*(s/2147483647); }; })();
  for(let i=0;i<288;i++) rnd(); // the other rooms draw from the same row of numbers after this one, so it takes as many as it always did
  const U=(...a)=>({value:a.length?a[0]:0}), now=U(), wipe=U(-99), env={plain:U(0),nz:U(noise()),T:U(),eve:U(),gust:U(1),pt:U(new T.Vector4()),seg:U(RIDERS.map(()=>new T.Vector4())),col:U(RIDERS.map(lin)),rep:U(RIDERS.map(()=>9)),bri:U(RIDERS.map(()=>0)),few:U(0),met:U(-1),now,wipe};
  const WIPE='uniform float wipe;float kept(vec2 q){return smoothstep(-1.6,1.6,q.x-wipe+(tn(q*.5).r-.5)*7.);}'; // what the gust at the end has not covered yet
  // snow: low sun from the right, lilac shade, and the level lines of the function
  const geo=new T.PlaneGeometry(1,1,170,230), p=geo.attributes.position, nrm=[]; for(let i=0;i<p.count;i++){ const a=p.getX(i)*2, b=p.getY(i)+.5, x=Math.sign(a)*Math.pow(Math.abs(a),1.5)*95-2, z=7-Math.pow(b,1.35)*133; p.setXYZ(i,x,ground(x,z),z); up3(x,z,.15,v); nrm.push(v.x,v.y,v.z); }
  geo.setAttribute('normal',new T.Float32BufferAttribute(nrm,3)); const field=new T.Mesh(geo,new T.ShaderMaterial({side:T.DoubleSide,uniforms:env,
    vertexShader:'varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:frag(`${LIGHT}${SNOW}varying vec3 w,n;void main(){gl_FragColor=vec4(snow(w,normalize(n),1.,1.),1.);}`)})); field.frustumCulled=false; g.add(field);
  // the far chain is a picture behind it: the light leaves the feet of the peaks first, snow blows off their tops, thin cloud goes over
  t.peaks.wrapS=t.peaks.wrapT=T.MirroredRepeatWrapping; const sky=new T.Mesh(new T.PlaneGeometry(1200,420),new T.ShaderMaterial({depthWrite:false,uniforms:{...env,map:{value:t.peaks}},vertexShader:'varying vec2 u;void main(){u=vec2(position.x/204.+.42,position.y/115.+.16);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:frag(`${LIGHT}varying vec2 u;uniform sampler2D map;uniform float gust;
    float plume(vec2 p,vec2 o,float s){ vec2 d=(p-o)/s; if(d.x<0.||d.x>1.) return 0.; float y=d.y-.10*sqrt(d.x)-.05*(tn(vec2(d.x*4.-T*.7,o.x*50.)).r-.5), h=.02+.20*d.x; return exp(-y*y/(h*h))*(1.-d.x)*smoothstep(0.,.05,d.x)*smoothstep(.25,.75,tn(vec2(d.x*7.-T*1.1,d.y*16.+o.x*90.)).r*.7+tn(vec2(d.x*19.-T*2.3,d.y*30.)).a*.4); }
    void main(){ vec3 c=texture2D(map,vec2(u.x,min(u.y,.97))).rgb*1.12; float rock=1.-smoothstep(.50,.575,u.y), low=smoothstep(.06,-.06,u.y-.34-.16*eve-.03*sin(u.x*23.)-.02*sin(u.x*61.)); c=mix(c,c*vec3(.72,.62,.92)+vec3(.02,.0,.05),rock*low*.8);
      c+=vec3(1.,.72,.60)*.42*min(1.,plume(u,vec2(.237,.574),.13)+plume(u,vec2(.655,.545),.12)+plume(u,vec2(.832,.578),.14)+plume(u,vec2(.555,.562),.09))*(.6+.4*gust);
      float ci=smoothstep(.45,.85,tn(vec2(u.x*7.-T*.020,u.y*26.+u.x*5.)).r*.6+tn(vec2(u.x*19.-T*.05,u.y*60.+u.x*16.)).a*.4)*smoothstep(.56,.72,u.y); c=mix(c,vec3(1.,.70,.62),ci*.30); gl_FragColor=vec4(c,1.); }`)})); sky.position.set(0,42,-300); sky.renderOrder=-1; g.add(sky);

  const {rides,shared,link}=run(RUN);
  // The run gives each rider a list of straight steps. He rides the same steps as one smooth line: averaged over about half a second, with his own turns laid over it
  const K=RUN*FPS+1, soft=(f,sd)=>{ const n=Math.ceil(sd*FPS*3), w=Array.from({length:2*n+1},(_,i)=>Math.exp(-.5*((i-n)/(sd*FPS))**2)), sum=w.reduce((a,b)=>a+b), raw=Array.from({length:K},(_,i)=>f(i/FPS)); return raw.map((_,i)=>[0,1].map(c=>w.reduce((a,q,j)=>a+q*raw[Math.min(K-1,Math.max(0,i+j-n))][c],0)/sum)); };
  const eye=new T.Vector3(0,2.35,4.4), far=q=>Math.max(1,Math.hypot(q.x-eye.x,q.z-eye.z)/42), tall=q=>2.35*Math.pow(far(q),.75), SM=T.MathUtils.smoothstep;
  const HOPS=[15.10,17.15,3]; // the show-off overshoots his hollow, and has to hop back to it
  const lines=rides.map((l,i)=>{ const who=CREW[i], step=soft(s=>{ const o=l.findLast(o=>o.t0<=s)||l[0], u=T.MathUtils.clamp((s-o.t0)/(o.t1-o.t0),0,1); return [o.a[0]+(o.b[0]-o.a[0])*u,o.a[1]+(o.b[1]-o.a[1])*u]; },.5), pts=[]; let way=i*.37, hx=0, hz=1; const [ha,hb,hn]=HOPS, hop=k=>i===1&&k>ha*FPS&&k<hb*FPS?(k/FPS-ha)/(hb-ha)*hn:-1; if(i===1){ const was=step.slice(); for(let k=Math.ceil(ha*FPS);k<hb*FPS;k++){ const u=hop(k), n=Math.floor(u), f=SM(u-n,.34,.86), w=(n+f)/hn*(hb-ha)*FPS+ha*FPS, j=Math.min(K-2,Math.floor(w)), e=w-j; step[k]=[0,1].map(c=>was[j][c]+(was[j+1][c]-was[j][c])*e); } }
    step.forEach((p,k)=>{ const a=step[Math.max(0,k-1)], b=step[Math.min(K-1,k+1)], dx=(b[0]-a[0])*FPS/2, dz=(b[1]-a[1])*FPS/2, v=Math.hypot(dx,dz); way+=v/FPS/who.turn; const m=hop(k)>=0?0:Math.min(1.35,v*.26)*who.wide*(i===1?1-SM(k/FPS,ha-.5,ha)+SM(k/FPS,hb,hb+.5):1)*Math.sin(2*Math.PI*way), e=v>.05?1/v:0; pts.push({x:p[0]-dz*e*m,z:p[1]+dx*e*m,t:k/FPS}); });
    const at=k=>pts[Math.min(K-1,Math.max(0,k))], H=6, acc=pts.map((q,k)=>[0,1].map(c=>{ const n=c?'z':'x'; return (at(k+H)[n]-2*q[n]+at(k-H)[n])*(FPS/H)**2; }));
    pts.forEach((q,k)=>{ const a=at(k-1), b=at(k+1), dx=b.x-a.x, dz=b.z-a.z, v=Math.hypot(dx,dz)*FPS/2, g=Math.min(1,v/1.2)*.20; if(v>.05){ hx+=(dx/(v/FPS*2)-hx)*g; hz+=(dz/(v/FPS*2)-hz)*g; const n=Math.hypot(hx,hz)||1; hx/=n; hz/=n; }
      let ax=0, az=0; for(let j=-4;j<=4;j++){ const e=acc[Math.min(K-1,Math.max(0,k+j))]; ax+=e[0]/9; az+=e[1]/9; } const f=Math.min(1,(who.shy?6:4+5.2*SM(k/FPS,.3,2.4))/(Math.hypot(ax,az)||1)); // what he feels in the turn, in metres per second squared
      Object.assign(q,{v,hx,hz,ax:ax*f,az:az*f,y:ground(q.x,q.z),air:0,low:0,spin:0}); q.lean=Math.atan2(q.az*q.hx-q.ax*q.hz,G); });
    // small jumps between two turns: he sits down, pushes off, is a stone in the air, and takes the landing with his knees
    if(who.hop) for(let k=Math.round((2.2+i*.6)*FPS), left=who.spin?1:3; k<K-3*FPS&&left;k++){ const q=pts[k], n=Math.round(who.hop*FPS); if(Math.abs(q.lean)>.12||q.v<2.6||pts[k+n].v<2) continue;
      const h=(who.spin?1.15:.95)*G*who.hop**2/8*1.6; for(let j=-22;j<n+34;j++){ const o=at(k+j), u=j/n; if(j>=0&&j<=n){ o.air=4*h*u*(1-u); o.low=Math.max(o.low,.85*Math.sin(Math.PI*u)); if(who.spin) o.spin=2*Math.PI*u*u*(3-2*u); } else if(j<0) o.low=Math.max(o.low,1.05*SM(j,-22,-7)*(1-SM(j,-6,1))); else { const e=(j-n)/34; o.low=Math.max(o.low,1.25*Math.min(1,e*9)*(1-SM(e,.12,1))); } } pts[k+n].land=1; left--; k+=Math.round(FPS*(3.4+i*.5)); }
    if(i===1) for(let k=Math.ceil(ha*FPS);k<hb*FPS;k++){ const u=hop(k), n=Math.floor(u), f=u-n, q=pts[k], a=clamp01((f-.34)/.50); q.air=f>.34&&f<.84?4*.62*a*(1-a):0; q.low=Math.max(q.low,f<.34?1.15*SM(f,0,.26)*(1-SM(f,.27,.36)):f<.84?.35:1.1*(1-SM(f,.86,1))); q.lean*=.3; if(n>0&&f<.34) q.low=Math.max(q.low,1.1*(1-SM(f,0,.10))); if(Math.floor(hop(k+1))===n&&f<.84&&hop(k+1)-n>=.84) q.land=1; }
    return pts; });
  const KEYS=['x','z','t','v','hx','hz','ax','az','y','air','low','spin','lean'], mid=(l,s,out,keys=KEYS)=>{ const f=T.MathUtils.clamp(s*FPS,0,K-1), i=Math.min(K-2,Math.floor(f)), u=f-i, a=l[i], b=l[i+1]; for(const k of keys) out[k]=a[k]+(b[k]-a[k])*u; return out; };
  // A track is cut into the snow: a floor in his colour, a steep wall on the side of the edge, and a lip of thrown snow on the other. It is lit like the snow around it.
  const mesh=(geo,mat,order)=>{ const m=new T.Mesh(geo,mat); m.frustumCulled=false; m.renderOrder=order; g.add(m); return m; };
  function track(pts,half,color,tint,ball){ const P=[], A=[], D=[], N=[], I=[], keep=pts.filter((q,i,a)=>i%2===0); let o=null, along=0; const l=keep.filter(q=>{ if(o&&Math.hypot(q.x-o.x,q.z-o.z)<.10) return false; o=q; return true; });
    l.forEach((q,i)=>{ const f=l[Math.max(0,i-1)], e=l[Math.min(l.length-1,i+1)], dx=e.x-f.x, dz=e.z-f.z, m=Math.hypot(dx,dz)||1, W=half*(ball?far(q):tall(q)); along+=Math.hypot(q.x-f.x,q.z-f.z); up3(q.x,q.z,.2,v); for(const s of [-1,1]){ const x=q.x-dz/m*s*W, z=q.z+dx/m*s*W; P.push(x,ground(x,z)+.10,z); A.push(q.t,s,q.lean||0,Math.min(1,(q.air||0)*7)); D.push(-dz/m,dx/m,along); N.push(v.x,v.y,v.z); } if(i) I.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1); });
    const F=(a,n)=>new T.Float32BufferAttribute(a,n), b=new T.BufferGeometry().setAttribute('position',F(P,3)).setAttribute('normal',F(N,3)).setAttribute('a',F(A,4)).setAttribute('b',F(D,3)); b.setIndex(I);
    mesh(b,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{...env,c:{value:new T.Color(color)},len:{value:along}},vertexShader:'attribute vec4 a;attribute vec3 b;varying vec4 u;varying vec3 w,n,r;void main(){u=a;r=b;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:frag(`${LIGHT}${SNOW}${WIPE}varying vec4 u;varying vec3 w,n,r;uniform float now,met,len;uniform vec3 c;
      const float GW=${ball?'.46':'.36'};
      float cut(float s,float l,float k){ float x=abs(s-l*.10), g=GW*(1.-.22*abs(l)), side=s>l*.10?1.:-1., e=(x-g*1.62)/.17; return ${ball?'-pow(max(0.,1.-x*x/(g*g*1.5)),.8)':'-(1.-smoothstep(g*.62,g*1.18,x))'}+exp(-e*e)*(.10+.80*max(0.,-side*l))*k; }
      void main(){ float age=now-u.x; if(age<0.) discard; float s=u.y, l=clamp(u.z*1.4,-1.,1.), fine=1.-smoothstep(.16,.62,fwidth(s)), x=abs(s-l*.10), g=GW*(1.-.22*abs(l));
        float k=.25+1.5*tn(vec2(r.z*3.4,s*5.+9.)).r, dh=(cut(s+.07,l,k)-cut(s-.07,l,k))/.14, fl=1.-smoothstep(g*.70,g*1.20,x), e=(x-g*1.62)/.26, body=max(fl,exp(-e*e)*(.10+.85*max(0.,-sign(s-l*.10)*l))*k*(1.-smoothstep(.78,1.,abs(s))));
        vec3 N=normalize(n-vec3(r.x,0.,r.y)*dh*.62*fine), S=snow(w,N,1.-.35*fl*fine,0.); float day=sunlit(w.xz), old=smoothstep(0.,9.,age);
        float side=dot(vec2(r.x,r.y),SUN.xz)>0.?1.:-1., wall=smoothstep(.02,.22,side*(s-l*.10)/g), lee=smoothstep(.45,.95,-side*(s-l*.10)/g); // the wall next to the sun throws its shadow on the floor
        vec3 T_=c*mix(vec3(.50,.36,.66),vec3(1.16,1.05,.96),day*(1.-wall*fine))*(.80+.42*tn(vec2(r.z*7.,s*9.)).r); T_=mix(T_,vec3(1.,.86,.76),lee*fine*(.20+.45*day)); S=mix(S,far_(T_,w),mix(1.-smoothstep(.40,.95,abs(s)),fl,fine)*mix(${tint[0].toFixed(2)},${tint[1].toFixed(2)},old));
        ${ball?'S+=vec3(1.,.20,.42)*fl*(.10+.6*exp(-age*1.6)*pt.w);':''}
        if(met>0.){ float z=(1.-r.z/len)-met, up=exp(-pow(z/.036,2.)), tail=step(z,0.)*exp(z*7.); S+=(mix(c,vec3(1.,.90,.74),up*.8)*1.5*up+(c*.9+vec3(.12,.06,.05))*.55*tail*(1.-met*.5))*(fl*.85+.15)*(1.-smoothstep(1.,1.25,met)); } // the ring of light on its way up
        gl_FragColor=vec4(S,body*(1.-smoothstep(.02,.6,u.w))*kept(w.xz)*(1.-.25*old)); }`)}),1); }
  lines.forEach((l,i)=>track(l,.31,RIDERS[i],[.95,.80]));
  const common=soft(s=>(shared.findLast(q=>q.t<=s)||shared[0]).p,.28).map((p,k)=>({x:p[0],z:p[1],t:k/FPS,y:ground(...p)}));
  track(common.filter((q,i,a)=>!i||Math.hypot(q.x-a[i-1].x,q.z-a[i-1].z)>.004),0.86,C.pink,[.95,.88],true);
  // the shared point is a glass ball: it rolls in its groove and carries the colours of the six, since it is the mean of the six
  const roll=[new T.Quaternion()]; for(let k=1;k<K;k++){ const a=common[k-1], b=common[k], dx=b.x-a.x, dz=b.z-a.z, d=Math.hypot(dx,dz); roll.push(d<1e-6?roll[k-1]:new T.Quaternion().setFromAxisAngle(v.set(dz/d,0,-dx/d),d/(.7*far(b))).multiply(roll[k-1])); }
  const beat=s=>Math.min(1.25,shared.reduce((m,q)=>{ const u=s-q.t; return q.i>=0&&u>0&&u<2.5?m+Math.min(1,u/.07)*Math.exp(-u*5.2):m; },0));
  const ballU={...env,show:U(1),power:U(0)}, ball=mesh(new T.SphereGeometry(1,40,28),new T.ShaderMaterial({transparent:true,uniforms:ballU,vertexShader:'varying vec3 o,w,n;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader:frag(`${LIGHT}varying vec3 o,w,n;uniform vec3 col[6];uniform float show,power,rep[6];void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w); float f=max(0.,dot(N,V)), day=sunlit(w.xz);
      float a=(atan(o.z,o.x)/6.2832+.5)*6.+o.y*1.7+(tn(o.xy*3.+o.z*2.).r-.5)*1.3, id=mod(floor(a),6.), e=abs(fract(a)-.5), band=(1.-smoothstep(.07,.17,e))*(1.-smoothstep(.80,.98,abs(o.y))); vec3 q=vec3(0.); float hot=0.; for(int i=0;i<6;i++) if(abs(float(i)-id)<.5){ q=col[i]; hot=rep[i]<.2?0.:exp(-(rep[i]-.2)*2.6); }
      vec3 c=mix(vec3(.93,.05,.30),q*1.05+.03,band*(.55+.45*hot)); c*=.62+.55*(dot(N,SUN)*.5+.5)*(.5+.5*day); c+=q*hot*band*.7;
      c=mix(c,vec3(1.,.93,.84),min(1.,smoothstep(.80,1.,f)*(.34+.42*power)+.10*power*f)); c+=vec3(1.,.62,.70)*pow(1.-f,2.6)*.85; c+=vec3(1.)*pow(max(0.,dot(reflect(-SUN,N),V)),60.)*(.4+.6*day); float sheen=smoothstep(.90,.99,dot(N,normalize(V+vec3(-.75,.95,.1)))); c=mix(min(c,vec3(1.)),vec3(1.,.97,.95),sheen*.32); gl_FragColor=vec4(c,show); }`)}),2);
  const quadG=new T.PlaneGeometry(1,1,1,1); quadG.translate(0,.5,0);
  const beam=mesh(quadG,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...env,c:{value:pink},a:{value:1},ph:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:frag(`${LIGHT}varying vec2 u;uniform vec3 c;uniform float a,ph;void main(){float x=abs(u.x*2.-1.),e=(u.y-ph)/.16;gl_FragColor=vec4(mix(c,vec3(1.,.75,.78),.55*exp(-x*x*30.)),a*pow(1.-u.y,1.5)*(exp(-x*x*5.)*(1.-x))*(.62+.5*tn(vec2(u.x*3.,u.y*7.-T*.9)).r+.8*exp(-e*e)));}`)}),2);

  // riders with their long shadows, and the tail of each scarf
  const men=RIDERS.map((c,i)=>{ const who=CREW[i], left=!!who.look.left, geo=gnome(who.look), s=gnomeSkin(c,left,env,LIGHT,frag), m=mesh(geo,s.skin,3), sh=mesh(geo,s.shade,1.5); sh.matrixAutoUpdate=false; sh.matrix=m.matrix; sh.matrixWorldAutoUpdate=false; sh.matrixWorld=m.matrixWorld;
    return {m,sh,u:s.uniforms,who,side:left?-1:1,X:new T.Vector3(1,0,0),Y:new T.Vector3(0,1,0),Z:new T.Vector3(),up:new T.Vector3(),neck:new T.Vector3(),tip:new T.Vector3(),tv:new T.Vector3(),q:{},L:[]}; });
  const SEG=10, sp=new Float32Array(M*SEG*2*3), sn=new Float32Array(M*SEG*2*3), sc=[], si=[]; RIDERS.forEach((c,i)=>{ const a=new T.Color(c), w=new T.Color(0xFFF3E2); for(let k=0;k<SEG;k++){ const q=k%4<2?a:w; sc.push(q.r,q.g,q.b,q.r,q.g,q.b); if(k){ const o=(i*SEG+k)*2; si.push(o-2,o-1,o,o,o-1,o+1); } } });
  const cloth=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(sp,3)).setAttribute('normal',new T.BufferAttribute(sn,3)).setAttribute('color',new T.Float32BufferAttribute(sc,3)); cloth.setIndex(si); const tails=mesh(cloth,clothSkin(env,LIGHT,frag),3);
  // where and how rider i stands at the time s
  const g0=new T.Vector3(0,1,0), W=new T.Vector3(), B=new T.Matrix4(), cx=new T.Vector3(), c2=new T.Vector3(), wind=()=>(3.6+1.3*Math.sin(env.T.value*.9)*Math.sin(env.T.value*.37+1))*env.gust.value;
  function stand(o,l,s){ const q=mid(l,s,o.q), H=o.H=tall(q); up3(q.x,q.z,.3*H/2.35,o.Y); const a=q.air>.01?Math.min(1,q.air*2):0; o.Y.lerp(g0,a*.55).normalize();
    o.X.set(q.hx,0,q.hz); if(q.spin) o.X.applyAxisAngle(g0,-q.spin*o.side); o.X.addScaledVector(o.Y,-o.X.dot(o.Y)).normalize(); o.Z.crossVectors(o.X,o.Y);
    W.set(q.ax*(1-a),G,q.az*(1-a)).normalize(); o.up.set(W.dot(o.X),W.dot(o.Y),W.dot(o.Z)); o.edge=Math.atan2(o.up.z,o.up.y)*1.12*(1-a); const k=Math.min(1,Math.abs(q.lean)/.8), rest=1-SM(q.v,.3,1.6);
    o.low=T.MathUtils.clamp((o.who.low*(1-rest)+.12*rest)*(.55+.75*k)+q.low,0,1.25); o.pos=o.m.position.set(q.x,q.y+.04+q.air,q.z);
    // the neck, moved the way the shader moves it
    const e=.115*T.MathUtils.clamp(o.edge*8,-1,1), h=.545+.07-.15*o.low, f=o.low*.40; W.set(Math.sin(.5)*f*.28,h-.02,Math.cos(.5)*o.side*(f*.28-o.low*.07)-e); cx.set(o.up.z,0,-o.up.x); c2.crossVectors(cx,W); W.addScaledVector(c2,1); c2.cross(cx).multiplyScalar(-1/(1+o.up.y)); W.add(c2); W.z+=e;
    o.neck.copy(o.pos).addScaledVector(o.X,W.x*H).addScaledVector(o.Y,W.y*H).addScaledVector(o.Z,W.z*H); return o; }
  // cloth and hats: small bodies on springs, moved through time in small steps. After a jump in time the last second is played again, so any moment looks the same
  let simT=-99; const n0=new T.Vector3();
  function sim(s){ let ds=s-simT; if(ds<0||ds>.35){ simT=s-1.1; ds=1.1; men.forEach((o,i)=>{ stand(o,lines[i],simT); o.L=Array.from({length:SEG},(_,k)=>({p:o.neck.clone().add(v.set(.03*k,-.05*k,0)),v:new T.Vector3()})); o.was=o.neck.clone(); o.tip.set(0,0,0); o.tv.set(0,0,0); o.vel=new T.Vector3(); }); }
    const n=Math.max(1,Math.ceil(ds*60-.2)), h=ds/n; if(ds<=0) return; const w=wind();
    for(let j=1;j<=n;j++) men.forEach((o,i)=>{ const T0=simT+h*j; stand(o,lines[i],T0); const H=o.H, seg=.098*H; n0.subVectors(o.neck,o.was).divideScalar(h); if(n0.length()>25) n0.set(0,0,0); o.was.copy(o.neck);
      // the tip of the hat wants to lie in the air stream, and is late for everything
      W.set(w,0,0).sub(n0).multiplyScalar(.17); W.addScaledVector(v.subVectors(n0,o.vel),-.35/Math.max(h*60,.5)); o.vel.copy(n0); W.y=W.y*.6; W.clampLength(0,1.7); o.tv.addScaledVector(v.subVectors(W,o.tip),110*h).multiplyScalar(Math.exp(-7.5*h)); o.tip.addScaledVector(o.tv,h);
      o.L.forEach((q,k)=>{ if(!k){ q.p.copy(o.neck); return; } const fl=Math.sin(T0*13+k*1.15+i*2)*(.8+.25*w); q.o??=new T.Vector3(); q.o.copy(q.p); q.v.y-=7.5*h; v.set(w,0,0).sub(q.v); q.v.addScaledVector(v,Math.min(1,5.5*h)); q.v.y+=fl*h*9; q.v.z+=Math.cos(T0*10.4+k*.9+i)*h*7*(.6+.1*w); q.p.addScaledVector(q.v,h); });
      for(let r=0;r<4;r++) for(let k=1;k<SEG;k++){ const a=o.L[k-1].p, b=o.L[k].p; v.subVectors(b,a); const d=v.length()||1; if(k===1) b.copy(a).addScaledVector(v,seg/d); else { const e=(d-seg)/d*.5; if(k>1) a.addScaledVector(v,k===1?0:e); b.addScaledVector(v,-e); } o.L[0].p.copy(o.neck); }
      for(let k=1;k<SEG;k++){ const q=o.L[k]; q.p.y=Math.max(q.p.y,o.q.y-.5); q.v.subVectors(q.p,q.o).divideScalar(h).clampLength(0,18); } });
    simT=s; }

  // snow in the air. The whole run is known, so every crumb has its place and time from the start and the GPU does the rest
  const S={o:[],v:[],b:[]}, spray=(o,vel,t,life,size,kind)=>{ S.o.push(...o); S.v.push(...vel); S.b.push(t,life,size,kind); };
  const crumb=(x,y,z,vx,vy,vz,t,size)=>{ let a=.06; for(;a<1.6;a+=.05) if(y+vy*a-3.5*a*a<ground(x+vx*a,z+vz*a)+.02) break; spray([x,y,z],[vx,vy,vz],t,a,size,dice(0,.45)); };
  lines.forEach((l,i)=>{ let c=0, m=0; l.forEach((q,k)=>{ const H=tall(q)/2.35, L=Math.abs(q.lean), brake=Math.max(0,-(q.ax*q.hx+q.az*q.hz))*.05, f=q.air>.02?0:(Math.min(1,L*1.5)**1.4+brake)*Math.min(1,q.v/3.2), sd=Math.sign(q.lean)||1, rx=-q.hz, rz=q.hx;
      const one=(mist,burst)=>{ const u=dice(), a=dice(-.5,.5), x=q.x+rx*sd*.20*H+q.hx*a*H, z=q.z+rz*sd*.20*H+q.hz*a*H, out=burst?dice(-2.2,2.2):-sd*(.7+2.6*u)*(.5+L), go=q.v*(burst?.7:dice(.25,.75)); const vx=rx*out+q.hx*go+dice(-.4,.4), vz=rz*out+q.hz*go+dice(-.4,.4), vy=(burst?dice(1,2.6):dice(.9,1.2+2.6*L))*Math.sqrt(H), y=ground(x,z)+.06;
        if(mist) spray([x,y+.1,z],[vx*.9,vy*.62,vz*.9],q.t+dice(0,.016),dice(.7,1.5),dice(.7,1.5)*H,1+dice(0,.9)); else crumb(x,y,z,vx,vy,vz,q.t+dice(0,.016),dice(.05,.16)*H); };
      for(c+=f*2.6;c>1;c--) one(false); for(m+=f*.95;m>1;m--) one(true); if(q.land) for(let n=0;n<34;n++) one(n%3===0,true); }); });
  // the gust that ends the story and covers the tracks
  const front=s=>-46+92*T.MathUtils.clamp((s-RUN-CALM)/(GUST-.5),0,1.2), when=x=>RUN+CALM+(x+46)/92*(GUST-.5);
  for(let n=0;n<430;n++){ const z=-5-92*Math.pow(dice(),1.25), x=dice(-1,1)*(4.5+.42*-z)-1, sz=(1.3+.05*-z)*dice(.7,1.5); spray([x-5,ground(x,z)+dice(.1,.9)*sz,z],[dice(9,17),dice(.2,1.4),dice(-.5,1.4)],when(x)-dice(.25,.6),dice(1.,1.7),sz,2+dice(0,.9)); }
  lines.forEach((l,i)=>{ const q=l[K-1]; for(let n=0;n<16;n++) spray([q.x-4.5+dice(-1,1),q.y+dice(.1,1.9),q.z+dice(.2,1.6)],[dice(9,14),dice(0,1),dice(-.4,.4)],when(q.x)-dice(.30,.55),dice(.9,1.4),dice(2.2,3.6),2+dice(0,.9)); for(let n=0;n<22;n++) spray([q.x-3.4+dice(-.7,.7),q.y+dice(.2,2.2),q.z+dice(.5,1.8)],[dice(6,9),dice(0,.7),dice(-.3,.3)],when(q.x)-dice(.34,.44),dice(.75,1.0),dice(3.2,4.4),2+dice(.4,.9)); }); // it hides them before they go
  for(let n=0;n<70;n++){ const o=[3+dice(-4.2,4.2),ground(3,-100)+dice(.2,4.2),-100+dice(-1,3.5)], v=[dice(-2,4.5),dice(.2,1.6),dice(0,5)], t=-dice(.35,.85), life=dice(1.5,2.3), size=dice(4,7.5), kind=2+dice(.3,.9); spray(o,v,t,life,size,kind); spray(o,v,t+LOOP,life,size,kind); }
  for(let n=0;n<60;n++){ const x=3+dice(-1,1)*26, z=-100+dice(-4,3), o=[x,ground(x,z)+dice(.1,1.6),z], v=[dice(1,8),dice(.1,.9),dice(0,3)], t=-dice(.1,1.1), life=dice(1.2,2.4), size=dice(2.2,5.5), kind=2+dice(.2,.9); spray(o,v,t,life,size,kind); spray(o,v,t+LOOP,life,size,kind); } // the same cloud before and after the turn of the loop: they are put back inside it and ride out of it
  { const q=common[Math.round(MET*FPS)]; for(let n=0;n<46;n++){ const a=dice(0,6.283), c=Math.cos(a), e=Math.sin(a), h=far(q); if(n%2) spray([q.x+c*.5*h,q.y+.1,q.z+e*.5*h],[c*dice(1.2,3.4)*h,dice(.5,1.6)*h,e*dice(1.2,3.4)*h],MET+dice(0,.05),dice(.5,1.0),dice(.5,1.1)*h,1+dice(0,.9)); else crumb(q.x+c*.5*h,q.y+.1,q.z+e*.5*h,c*dice(1,3)*h,dice(1.2,2.8)*h,e*dice(1,3)*h,MET+dice(0,.04),dice(.06,.15)*h); } } // the point lands: a puff of snow
  const fa=(a,n)=>new T.Float32BufferAttribute(a,n), dustG=new T.BufferGeometry().setAttribute('position',fa(S.o,3)).setAttribute('v',fa(S.v,3)).setAttribute('b',fa(S.b,4)), high=U(900), dots={transparent:true,depthWrite:false};
  const sized=m=>{ m.onBeforeRender=R=>{ const r=R.getRenderTarget(); high.value=r?r.height:R.domElement.height; m.material.uniformsNeedUpdate=true; }; return m; }, points=(geo,mat,o)=>{ const m=sized(new T.Points(geo,mat)); m.frustumCulled=false; m.renderOrder=o; g.add(m); return m; };
  points(dustG,new T.ShaderMaterial({...dots,uniforms:{...env,high},vertexShader:`${LIGHT}attribute vec3 v;attribute vec4 b;uniform float now,high,gust;varying vec4 o;varying float day;
    void main(){ float age=now-b.x, f=0.; vec3 p=position; gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); o=vec4(0.); day=0.; float end=b.w<1.?b.y+1.5:b.y; if(age<0.||age>end) return; float sz=b.z;
      if(b.w<1.){ float t=min(age,b.y); p+=v*t; p.y-=3.5*t*t; f=smoothstep(0.,.03,age)*(1.-smoothstep(b.y+.2,end,age)); if(age>b.y) sz*=1.-.3*smoothstep(b.y,end,age); }
      else { float u=age/b.y; p+=v*(1.-exp(-2.6*age))/2.6; p.x+=1.6*gust*age*age*.5; p.y+=.18*age; sz*=.45+1.1*sqrt(u); f=smoothstep(0.,b.w<2.?.10:.30,u)*pow(1.-u,1.4)*(b.w<2.?.62:.80); }
      day=sunlit(p.xz); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float s=projectionMatrix[1][1]*sz*high*.5/-q.z; o=vec4(f*min(1.,s/1.6),b.w,clamp((p.y-position.y)*.4+.55,0.,1.),1.); gl_PointSize=clamp(s,1.6,420.); }`,
    fragmentShader:frag(`${LIGHT}varying vec4 o;varying float day;void main(){ vec2 c=gl_PointCoord-.5; float d=length(c)*2.; if(d>1.) discard; vec3 lit=mix(vec3(.74,.52,.78),vec3(1.,.93,.85),clamp(day*(.55+.6*(c.x-c.y))+.12,0.,1.)); float a=o.x;
      if(o.y<1.) a*=smoothstep(1.,.55,d)*.95; else a*=(1.-d*d)*(1.-d*d)*smoothstep(.18,.72,tn(c*2.6+o.y*41.).r*.65+tn(c*6.+o.y*17.).a*.35+.18*(1.-d)); gl_FragColor=vec4(lit,a); }`)}),4);
  // ice crystals that hang in the cold air
  const ice=[], iw=[]; for(let n=0;n<230;n++){ ice.push(dice(-7,7),dice(-.8,6.5),1.2-26*dice()**1.4); iw.push(dice(),dice(.5,1.4),dice(.010,.022)); }
  points(new T.BufferGeometry().setAttribute('position',fa(ice,3)).setAttribute('b',fa(iw,3)),new T.ShaderMaterial({...dots,uniforms:{...env,high},vertexShader:`attribute vec3 b;uniform float T,high,gust;varying float a;void main(){ vec3 p=position; float w=7.+.35*max(0.,-p.z); p.x=mod(p.x+T*b.y*.55+w,2.*w)-w; p.y=mod(p.y-T*.13*b.y+.3*sin(T*.5*b.y+b.x*40.)+1.,7.5)-1.; p.z+=.4*sin(T*.3+b.x*20.); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.4,projectionMatrix[1][1]*b.z*high*.5/-q.z); a=(.16+.84*pow(max(0.,sin(T*(.8+1.6*b.y)+b.x*50.)),10.))*smoothstep(.6,2.,-q.z); }`,
    fragmentShader:frag('varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.95,.88,a*(1.-d*d)*.9);}')}),4);

  // a flag in every hollow: a cloth in the wind, pushed again by whoever rides past
  const fp=[], fc=[], fo=[], fw=[], fi=[], kick=U(RIDERS.map(()=>0)); rides.forEach((l,i)=>{ const q=l[l.length-1].b, x=q[0]+1.1, z=q[1]-.8, y=ground(x,z)-.05, h=2.05, c=new T.Color(RIDERS[i]), k=new T.Color(C.ink), n=up3(x,z,.3,new T.Vector3());
    const put=(px,py,pz,col,a)=>{ fp.push(px,py,pz); fc.push(col.r,col.g,col.b); fo.push(x,y,z,i); fw.push(a,n.x,n.y,n.z); return fp.length/3-1; };
    for(let s=0;s<6;s++){ const [a,b]=[s,s+1].map(j=>j/6*Math.PI*2), e=[[a,0],[b,0],[a,h],[b,h]].map(([r,y])=>put(Math.cos(r)*.045,y,Math.sin(r)*.045,k,0)); fi.push(e[0],e[2],e[1],e[1],e[2],e[3]); }
    const NX=12, NY=3, s=fp.length/3; for(let a=0;a<=NX;a++) for(let b=0;b<=NY;b++){ const u=a/NX; put(u*1.08,h-.02-.70*(b/NY*(1-u)+u*.5),0,c,u+.001); if(a&&b){ const e=s+a*(NY+1)+b; fi.push(e,e-1,e-NY-1,e-1,e-NY-2,e-NY-1); } } });
  const flagG=new T.BufferGeometry().setAttribute('position',fa(fp,3)).setAttribute('color',fa(fc,3)).setAttribute('o',fa(fo,4)).setAttribute('e',fa(fw,4)); flagG.setIndex(fi);
  const FLY=`${LIGHT}attribute vec3 color;attribute vec4 o,e;uniform float gust,kick[6];vec3 fly(out float f){ vec3 p=position; float k=0.; for(int i=0;i<6;i++) if(abs(float(i)-o.w)<.5) k=kick[i]; float g=gust*(.82+.18*sin(T*.9+o.w))+k*.7, a=e.x, t=T*(5.+3.*g)+o.w*1.7; f=cos(a*7.-t); p.z+=a*(.10+.13*g)*sin(a*7.-t); p.y-=a*a*.34*max(0.,1.25-g)-a*.05*sin(a*5.-t*1.1); p.x*=1.-.10*a*abs(f); float b=.012*p.y*p.y*(g+1.6*k*sin(T*19.)); p.x+=b; return p+o.xyz; }`;
  mesh(flagG,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...env,kick},vertexShader:`${FLY}varying vec3 k;varying float s;void main(){ float f; vec3 p=fly(f); float day=sunlit(p.xz); k=color*mix(vec3(.66,.52,.80),vec3(1.12,1.04,.98),day); s=e.x*f; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:frag('varying vec3 k;varying float s;void main(){gl_FragColor=vec4(k*(1.+.30*s)+.05*max(0.,s),1.);}')}),0);
  mesh(flagG,new T.ShaderMaterial({...DARKER,uniforms:{...env,kick},vertexShader:`${FLY}varying vec3 w;void main(){ float f; vec3 p=fly(f), n=e.yzw; w=p-SUN*(dot(p-o.xyz,n)/dot(SUN,n)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:frag(`${LIGHT}varying vec3 w;void main(){gl_FragColor=vec4(dark(w),1.);}`)}),1.5);

  // He: the drawing as it is, and over it the wind in his hair and jacket, the light of the evening, and what his glasses see
  const me=person(t['me-researcher'],t['me-researcher-z'],{height:1.50,neck:-.050}), gy=ground(.5,0); me.position.set(.86,gy-.02,0); g.add(shadow(1.05,.49,.38,.93,-.1,gy+.02),shadow(.33,.2,.4,.67,-.05,gy+.03),shadow(.33,.2,.4,.96,-.05,gy+.03),shadow(.24,.16,.5,1.19,-.02,gy+.03),me); // clear of the flags, so every rider is seen to the end
  const mine=me.material.uniforms={...me.material.uniforms,...env,see:U(new T.Vector4())}; me.renderOrder=5;
  const CLOTH=`uniform float gust;vec2 blown(vec2 u){ float a=sin(T*2.1+u.y*30.)*.5+sin(T*5.3+u.x*24.+u.y*17.)*.32+sin(T*8.7-u.x*41.)*.18, g=min(gust,1.75), hair=smoothstep(.948,.992,u.y)*smoothstep(.26,.36,u.x);
    float L=smoothstep(.565,.485,u.y)*smoothstep(.462,.474,u.y)*smoothstep(.02,.07,u.x)*smoothstep(.27,.17,u.x), R=smoothstep(.76,.52,u.y)*smoothstep(.455,.505,u.y)*smoothstep(.53,.62,u.x)*(1.-smoothstep(.655,.69,u.x)), hood=smoothstep(.835,.862,u.y)*smoothstep(.905,.885,u.y)*smoothstep(.17,.21,u.x)*smoothstep(.33,.27,u.x);
    vec2 d=vec2(hair*(.010+.010*a+.0035*sin(u.x*170.+T*11.)),hair*(.0012*a-.0012)); d+=L*vec2(.010*a+.004,.0030*sin(T*6.1+u.x*30.))+R*vec2(.009*a+.006,.0025*sin(T*7.3+1.))+hood*vec2(.006*a,.003*sin(T*4.7)); return u-d*g; }`;
  me.material.vertexShader=LIVE+'varying vec2 u;varying vec3 w;uniform sampler2D zm;uniform float deep;void main(){u=uv;vec3 p=live(position);p.z+=texture2D(zm,uv).r*deep;w=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}';
  me.material.fragmentShader=frag(`${LIGHT}${CLOTH}varying vec2 u;varying vec3 w;uniform sampler2D map;uniform float gain;uniform vec4 pt,see;
    void main(){ vec2 q=blown(u); vec4 c=texture2D(map,q); if(c.a<.01) discard; float shade=1.-(1.-.62*cloud(vec2(.86,0.)))*(1.-.45*eve), coat=smoothstep(.10,.34,c.r-c.g)*smoothstep(.01,.06,c.b-c.g);
      float f=tn(vec2(q.x*9.-T*1.5*gust,q.y*15.+q.x*6.)).r*.65+tn(vec2(q.x*20.-T*3.1,q.y*30.)).a*.35; c.rgb*=1.+coat*(f-.5)*.55; // folds that run through the jacket
      c.rgb*=mix(vec3(1.05,1.02,.98),vec3(.86,.82,.94),shade); float rim=c.a-texture2D(map,q+vec2(.016,.004)).a, cold=c.a-texture2D(map,q+vec2(-.007,.001)).a; c.rgb+=vec3(1.,.62,.36)*max(0.,rim)*.55*(1.-shade)+vec3(1.,.10,.34)*max(0.,cold)*see.w*.35;
      vec2 a=(q-vec2(.449,.9315))*vec2(.4504,1.), b=(q-vec2(.532,.9285))*vec2(.4504,1.); float l=1.-smoothstep(.02,.10,max(c.r,max(c.g,c.b))), in_=l*max(1.-smoothstep(.0145,.0165,length(a*vec2(.95,1.15))),1.-smoothstep(.0135,.0155,length(b*vec2(1.05,1.15)))); // the glasses: sky, snow, and the pink point on its way down
      vec2 e=abs(a.x)<abs(b.x)?a:b; vec3 sky=mix(vec3(.55,.18,.34),vec3(1.,.50,.24),smoothstep(.002,.013,e.y)); c.rgb+=in_*(sky*(.07*smoothstep(-.003,.004,e.y)+.015)+vec3(1.,.12,.40)*see.z*1.6*exp(-dot(e-see.xy,e-see.xy)*180000.)+vec3(1.,.7,.6)*.16*exp(-pow((e.x*.8+e.y-.004+.010*sin(T*.21))*420.,2.)));
      gl_FragColor=vec4(c.rgb*gain,c.a); }`);
  // his long shadow on the ledge
  up3(.86,-.6,.6,v); mesh(me.geometry,new T.ShaderMaterial({...DARKER,uniforms:{...mine,flat_:U(v.clone()),foot:U(me.position.clone())},vertexShader:`${LIGHT}${LIVE}uniform vec3 flat_,foot;varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=(modelMatrix*vec4(live(position),1.)).xyz;w=p-SUN*(dot(p-foot,flat_)/dot(SUN,flat_));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:frag(`${LIGHT}${CLOTH}varying vec2 u;varying vec3 w;uniform sampler2D map;void main(){float a=texture2D(map,blown(u)).a;if(a<.5)discard;gl_FragColor=vec4(mix(vec3(1.),dark(w),.55*sunlit(vec2(.86,0.))+.25),1.);}`)}),1.4).position.copy(me.position);
  // breath in cold air: it leaves with the chest going down, hangs, and the wind takes it
  const br=[]; for(let n=0;n<26;n++) br.push(n/26,dice(),dice(-1,1)); points(new T.BufferGeometry().setAttribute('position',fa(br,3)),new T.ShaderMaterial({...dots,uniforms:{...env,high,at:U(new T.Vector3(.86-.012,gy+1.335,.17))},vertexShader:`uniform float T,high,gust;uniform vec3 at;varying vec2 o;void main(){ float c=T/4.2+.0, t0=.50+position.x*.26, age=(fract(c)-t0)*4.2; if(age<0.) age+=4.2; float life=1.5+.7*position.y, u=age/life; o=vec2(0.); gl_PointSize=0.; gl_Position=vec4(2.,2.,2.,1.); if(u>1.) return;
      float s=(1.-exp(-3.*age))/3.; vec3 p=at+vec3(.62,-.10,.34)*s*(1.1-.5*position.x)+vec3(.10*gust,.045,0.)*age*age*.8+vec3(.02,.03,.02)*position.z*(.3+age); vec4 q=viewMatrix*modelMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=projectionMatrix[1][1]*(.035+.21*sqrt(u))*high*.5/-q.z; o=vec2(smoothstep(0.,.08,u)*pow(1.-u,1.6)*(1.-.5*position.x),position.y); }`,
    fragmentShader:frag(`${LIGHT}varying vec2 o;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;gl_FragColor=vec4(mix(vec3(.92,.80,.90),vec3(1.,.95,.90),.5+c.x-c.y),o.x*(1.-d*d)*(1.-d*d)*.34*smoothstep(.15,.75,tn(c*2.4+o.y*31.+vec2(0.,T*.25)).r*.7+tn(c*5.5+o.y*13.).a*.3+.15));}`)}),6);

  // the same run as six threads in the sky: a block is one step of one rider, its end is a report; the pink line takes all of them as they come
  const cv=document.createElement('canvas'); cv.width=1150+RUN*130; cv.height=220; const x=cv.getContext('2d'), tx=new T.CanvasTexture(cv); tx.colorSpace=T.SRGBColorSpace; const hex=n=>'#'+n.toString(16).padStart(6,'0');
  const PX=130, WIN=1150, LONG=WIN+RUN*PX, on=198, X=q=>WIN+q*PX, Y=i=>14+i*28; // drawn once, then the window slides over it
  x.lineWidth=2; x.strokeStyle='rgba(255,255,255,.45)'; for(let i=0;i<M;i++){ x.beginPath(); x.moveTo(0,Y(i)); x.lineTo(LONG,Y(i)); x.stroke(); }
  rides.forEach((l,i)=>l.forEach(o=>{ x.strokeStyle='rgba(255,255,255,.8)'; x.beginPath(); x.moveTo(X(o.t1),Y(i)); x.lineTo(X(o.t1),on); x.stroke(); x.fillStyle=hex(RIDERS[i]); x.beginPath(); x.roundRect(X(o.t0),Y(i)-9,X(o.t1)-X(o.t0),18,5); x.fill(); }));
  x.fillStyle='#FFF6EA'; for(const q of shared) if(q.i>=0){ x.beginPath(); x.arc(X(q.t-link/2),on,8,0,7); x.fill(); } tx.anisotropy=4;
  // it breathes with the slope: a lane swells when its rider reports, a bead of his colour falls to the pink line, and the line carries the wave away
  const barU={...env,map:{value:tx},off:U(),show:U(1)}, bars=new T.Mesh(new T.PlaneGeometry(4.9,.9*250/220),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:barU,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:frag(`varying vec2 u;uniform sampler2D map;uniform float off,show,rep[6];uniform vec3 col[6];uniform vec4 pt;void main(){ vec2 p=vec2(u.x*${WIN}.,(1.-u.y)*250.-15.); float r=${WIN}.-p.x, wave=0., glow=0., lane=clamp(floor(p.y/28.),0.,5.), y=p.y; vec4 bead=vec4(0.);
      for(int i=0;i<6;i++){ float t=rep[i]; if(t>4.) continue; float k=float(i), age=max(0.,t-.2); wave+=t>.2?sin((r-age*520.)*.045)*exp(-abs(r-age*520.)*.012)*exp(-age*1.7)*7.:0.; glow+=t>.2?exp(-pow((r-age*520.)/60.,2.))*exp(-age*1.5):0.;
        if(abs(k-lane)<.5){ float c=14.+28.*k, s=exp(-t*4.)*exp(-max(0.,r-t*${PX}.)*.006); y=c+(p.y-c)/(1.+.42*s); }
        float f=min(1.,t/.2), by=mix(14.+28.*k,${on}.,f*f), d=length(vec2(r-t*${PX}.,p.y-by)); if(t<.45) bead=max(bead,vec4(mix(col[i],vec3(1.),.45),(1.-smoothstep(7.,10.,d)+.5*exp(-d*d*.004))*(1.-smoothstep(.2,.45,t)))); }
      if(p.y>168.) y=p.y-wave; vec4 c=texture2D(map,vec2((off+p.x)/${LONG.toFixed(1)},1.-y/220.)); if(y<0.||y>220.) c=vec4(0.);
      if(c.a>.01) c.rgb/=c.a; float l=(1.-smoothstep(3.2,5.,abs(p.y-wave-${on}.))), dot_=step(.72,min(c.r,min(c.g,c.b)))*c.a*step(180.,p.y); c=mix(c,vec4(vec3(.871,.036,.212)+vec3(.3,.35,.35)*glow,1.),l*(1.-dot_)); c.rgb+=vec3(.5,.25,.3)*glow*exp(-abs(p.y-${on}.)*.10); c.a=max(c.a,.45*glow*exp(-abs(p.y-${on}.)*.10));
      c.rgb+=.35*exp(-r*.035)*c.a; c=mix(c,vec4(bead.rgb,1.),min(1.,bead.a)); gl_FragColor=vec4(c.rgb,c.a*show*smoothstep(0.,110.,p.x)); }`)})); bars.position.set(0,5.14,-5.6); bars.renderOrder=1; g.add(bars);
  const edge=mesh(new T.PlaneGeometry(.018,.87),new T.MeshBasicMaterial({color:0xFFF6EA,fog:false,transparent:true}),1); edge.position.set(2.45,5.14,-5.59);

  // on a phone the camera goes after the group down the slope, and comes back to him when they arrive
  const mean={x:0,y:0,z:0}, follow=(s,on)=>{ const c=world.phone, u=on?SM(s,1.3,3.6)*(1-SM(s,MET-5.2,MET-1.2)):0, n=men.length; mean.x=mean.y=mean.z=0; let wide=5; for(const o of men){ mean.x+=o.q.x/n; mean.y+=o.q.y/n; mean.z+=o.q.z/n; } for(const o of men) wide=Math.max(wide,Math.abs(o.q.x-mean.x)+3.1);
    const D=4.9-mean.z, near=Math.tan(35*Math.PI/180), far_=Math.min(near,wide/D/.462); c[1][0]=mean.x*4.9/D*u; c[1][1]=2.35+T.MathUtils.lerp(-.60,(mean.y+1.6-2.35)*4.9/D,u); c[2]=360/Math.PI*Math.atan(Math.exp(T.MathUtils.lerp(Math.log(near),Math.log(far_),u))); };
  const world={}, a={}, CK=['x','z','y'], ahead={}, reports=rides.map((l,i)=>l.map(o=>mid(lines[i],o.t1+.06,{},['x','z'])));
  const tick=(time,since,clock)=>{ const s=Math.max(0,clock*PACE)%LOOP, blow=SM(s,RUN+CALM-.7,RUN+CALM+.5)*(1-SM(s,LOOP-.9,LOOP)), start=SM(s,0,.5), m=s-MET, met=m>0&&s<RUN+CALM, glow=met?Math.min(1,m/.10)*Math.exp(-Math.max(0,m-.1)*1.5):0; env.met.value=met?m/1.55:-1; env.few.value=world.small?1:0; now.value=s; env.T.value=time%3600; env.eve.value=1-Math.exp(-Math.max(0,since)/34); env.gust.value=(.95+.35*Math.sin(time*.53)*Math.sin(time*.31+2)+.2*Math.sin(time*1.7))*(1+1.9*blow); const gx=wipe.value=s>RUN+CALM?front(s):-99;
    mine.pose.value.set(.016*breath(time,4.2),.09*(breath(time,8)-.5),-.050,.04*(breath(time,9.7)-.5)+.012*blow); if(met){ const e=Math.max(0,1-Math.abs((m-.75)/.62-.5)*2); mine.pose.value.y+=.115*e*e*(3-2*e); } // and he nods, once
    mid(common,s,a,CK); const k=far(a), hit=beat(s), alive=s>RUN+CALM?SM(a.x-gx,-3,1):1, calm=.13*(1+Math.sin(time*1.1))*SM(s,RUN+.6,RUN+2), sink=met?.42*(1-Math.exp(-m*9)*Math.cos(m*15)*(1+m*2))*Math.min(1,m/.08):0, r=.62*k*(1+.07*hit*(1-SM(s,MET-2,MET))+.10*glow); // the point comes to rest: it sinks into the snow, rises a little, and lies still
    ball.position.set(a.x,a.y+r*(.80-sink),a.z); const f=Math.min(K-1,s*FPS), fi_=Math.min(K-2,Math.floor(f)); ball.quaternion.copy(roll[fi_]).slerp(roll[fi_+1],f-fi_); ball.scale.setScalar(r); ballU.show.value=alive; ballU.power.value=hit+calm; ball.visible=alive>.01;
    env.pt.value.set(a.x,a.y+r,a.z,(.40+.34*hit*(1-SM(s,MET-1.5,MET))+.9*glow+calm)*alive);
    beam.position.set(a.x,a.y+r,a.z); beam.rotation.y=Math.atan2(eye.x-a.x,eye.z-a.z); beam.scale.set((1.5+.5*hit)*k,(11+2*hit)*k,1); const last=shared.findLast(q=>q.i>=0&&q.t<=s); beam.material.uniforms.a.value=(.45*(1-SM(s,.8,3.2))+.62*glow)*alive; beam.material.uniforms.ph.value=last?(s-last.t)*1.7:9;
    sim(s); let newest=-1, young=9; rides.forEach((l,i)=>{ const o=l.findLast(o=>o.t1<=s); if(o&&s-o.t1<young&&Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1])>2){ young=s-o.t1; newest=i; } });
    men.forEach((o,i)=>{ stand(o,lines[i],s); const {q,H,who,u}=o, lead=mid(lines[i],s+.42,ahead,['x','z','hx','hz','v']), rest=1-SM(q.v,.25,1.4), done=SM(s,RUN-.4,RUN+.8)*(1-.82*SM(s,RUN+1.9,RUN+3.2)), idle=s-RUN+i*.7, cheer=met?Math.max(0,1-Math.abs((m-.10-i*.045)/.34-.5)*2):0;
      const show=s>RUN+CALM?SM(q.x-gx,-1.2,.2):1; o.m.visible=o.sh.visible=show>.01; u.show.value=show; tails.material.uniforms.show.value=1;
      o.m.quaternion.setFromRotationMatrix(B.makeBasis(o.X,o.Y,o.Z)); o.m.scale.setScalar(H); o.m.updateMatrix(); o.m.updateMatrixWorld(true);
      // eyes and shoulders go into the next turn before the board does; at rest he looks at the point they share
      let look=Math.asin(T.MathUtils.clamp(-(q.hx*lead.hz-q.hz*lead.hx),-1,1))*1.15*(1-rest); if(rest>0){ const dx=a.x-q.x, dz=a.z-q.z; look+=rest*T.MathUtils.clamp(-Math.atan2(q.hx*dz-q.hz*dx,q.hx*dx+q.hz*dz)+.55*o.side,-1.2,1.2); }
      const lift=who.open+.55*Math.min(1,Math.abs(q.lean))+q.air*.55, wob=i===1?.55*Math.exp(-Math.max(0,s-HOPS[1])*2.2)*SM(s,HOPS[0],HOPS[1])*Math.sin((s-HOPS[1])*11):who.shy?Math.sin(s*7.3)*.22*(1-rest)+Math.sin(s*11.1)*.10*(1-rest):0, drag=who.drag?Math.min(1,Math.max(0,q.lean*o.side)*1.7):0;
      let L=[lift+wob+Math.sin(s*3.1+i)*.06,lift-wob-drag*1.9+Math.cos(s*2.7+i)*.06,.25*q.lean,-.25*q.lean], low=o.low, nod=.10*(1-rest)+.05*Math.sin(s*2.2+i), hop=0;
      if(done>0){ const beat_=Math.max(0,Math.sin(idle*2.4)), n=x=>x*done; // the calm at the end, each in his own way
        if(i===0){ hop=.10*Math.abs(Math.sin(idle*5.2))*done*(Math.sin(idle*1.3)>0?1:0); low+=n(.25*Math.abs(Math.cos(idle*5.2))*(Math.sin(idle*1.3)>0?1:0)); }
        if(i===1){ L[0]+=n(1.25+.35*Math.sin(idle*8)*beat_); } if(i===2){ L[0]+=n(-.95); L[1]+=n(-.95); } if(i===3){ L[0]+=n(1.1*beat_); L[1]+=n(1.1*beat_); low+=n(.35*(1-beat_)*Math.abs(Math.sin(idle*2.4))); }
        if(i===4){ low+=n(.55+.12*Math.sin(idle*4.4)); L[0]+=n(-1.5); L[1]+=n(-1.5); nod+=n(.30); } if(i===5){ nod+=n(.16*Math.sin(idle*1.1)); L[0]+=n(-.45); L[2]+=n(1.0); } }
      if(cheer>0){ const e=Math.sin(Math.PI*Math.min(1,cheer)*.5); hop=Math.max(hop,.42*e); L[0]+=1.0*e; L[1]+=1.0*e; low=Math.max(0,low-.25*e); } // the light passes and each of them jumps, one after another
      if(hop) { o.m.position.y+=hop*H*.4; o.m.updateMatrix(); o.m.updateMatrixWorld(true); }
      u.pose.value.set(o.edge,low,look*.45,look); u.up.value.copy(o.up); u.arms.value.fromArray(L); u.nod.value=nod; u.foot.value.set(q.x,q.y+.03,q.z); up3(q.x,q.z,.6,u.flat_.value);
      u.tip.value.set(o.tip.dot(o.X),o.tip.y*.6,o.tip.dot(o.Z));
      // the scarf's tail: a band around the chain, turned a little along its length
      for(let n=0;n<SEG;n++){ const p=o.L[n].p, e=o.L[Math.min(SEG-1,n+1)].p, d=o.L[Math.max(0,n-1)].p, at=(i*SEG+n)*6, half=.058*H*(n?1:.7)*show; v.subVectors(e,d).normalize(); W.copy(o.Y).addScaledVector(v,-o.Y.dot(v)); if(W.lengthSq()<.02) W.copy(o.Z); W.normalize().applyAxisAngle(v,.5*Math.sin(s*4+n*.5+i)); c2.crossVectors(v,W); for(const m of [0,1]){ const y=m?half:-half; sp[at+m*3]=p.x+W.x*y; sp[at+m*3+1]=p.y+W.y*y; sp[at+m*3+2]=p.z+W.z*y; sn[at+m*3]=c2.x; sn[at+m*3+1]=c2.y; sn[at+m*3+2]=c2.z; } }
      const n=rides[i].findLastIndex(o=>o.t1<=s), age=n<0?9:s-rides[i][n].t1; env.rep.value[i]=s>MET+.9?9:age; if(n>=0){ const o=rides[i][n], big=SM(Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1]),1.2,7); env.bri.value[i]=big*(newest===i?1:.22)*(1-SM(s,MET,MET+.8))*(world.small?0:1); } if(age<2) env.seg.value[i].set(reports[i][n].x,reports[i][n].z,a.x,a.z);
      const fl=rides[i][rides[i].length-1].b; kick.value[i]=Math.exp(-((q.x-fl[0]-1.1)**2+(q.z-fl[1]+.8)**2)/5)*Math.min(1,q.v/1.8)+(met?1.5*Math.exp(-Math.max(0,m-i*.05)*3.2)*Math.min(1,m*12):0); });
    if(world.small) follow(s,since!==9);
    cloth.attributes.position.needsUpdate=cloth.attributes.normal.needsUpdate=true;
    // what the glasses see: the point comes down the slope behind the viewer's shoulder
    const down=1-Math.min(1,(-a.z-34)/66); mine.see.value.set(-.005+a.x*.0012,.006-.013*down,(.55+.45*hit)*alive,down*down*(.35+.65*hit)*alive);
    barU.off.value=Math.min(s,RUN)*PX; barU.show.value=world.small?0:start*(1-SM(s,RUN+CALM+.2,LOOP-.5)); bars.visible=edge.visible=barU.show.value>.002; edge.material.opacity=barU.show.value; };
  Object.assign(world,{g,tick,lite:v=>{ env.plain.value=v?1:0; },smooth:true,pose:12.5/PACE,fit:.75,bg:0xF7A58E,cam:[[0,2.35,4.4],[0,2.22,0],42],phone:[[0,2.35,4.9],[0,2.02,0],70],pre:[[.1,2.15,3.4],[.1,2.26,0],38]}); return world;
}

export const TEX=['peaks','me-engineer','me-engineer-arm','me-engineer-z','me-researcher','me-researcher-z',...FIRST];
// to be made in this order, one at a time. Every room has g, tick(time, since arrival, clock of the story), the cameras cam, phone and pre (from outside), and lite(on) for a slow GPU
export const rooms=t=>[['engineer',()=>engineer(t)],['researcher',()=>researcher(t)],['powerlifter',()=>gym(t,{projector,shadow,quad,frag,rnd,LIVE,breath})]];
