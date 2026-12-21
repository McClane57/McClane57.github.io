// Engineer: a city on a circuit board, a miniature in evening light. Datacenters are chips, roads are thick copper, taxis carry the requests in and the answers out.
// The story: on the first round the digger lays the last metres of the road to N+1 and lamps run along it to the gate. Then datacenter 2 browns out and loses power floor by floor, its sign last; the man hears it and turns his head; the taxis that are already there wait at its door,
// the next ones brake at the fork, think, and turn to N+1, which wakes up. The power comes back, the ones that waited go in, N+1 goes back to sleep. From then on the road is there.
// Everything is a function of the clock: the traffic is simulated once when the scene is built and played back.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { part, limb } from './gnome.js';
const {smoothstep:sm,clamp}=T.MathUtils, mixed=(a,b,u)=>a+(b-a)*u, rnd=(()=>{let s=23;return(a=0,b=1)=>{s=(s*16807)%2147483647;return a+(b-a)*(s/2147483647);};})();
const V3=(x,y,z)=>new T.Vector3(x,y,z), ONE=V3(1,1,1), TAU=Math.PI*2;
const frag=s=>s.replace(/}\s*$/,'\n#include <colorspace_fragment>\n}');
// a value that follows [time, value, time, value, ...] with soft ends
const keys=(s,k)=>{ if(s<=k[0]) return k[1]; for(let i=2;i<k.length;i+=2) if(s<k[i]) return mixed(k[i-1],k[i+1],sm(s,k[i-2],k[i])); return k.at(-1); };
export const FLOOR=-4, LOOP=36, SKY=0xFF9E86, POSE=14.2;
const INK=0x2B1833, CREAM=0xFFF3E2, GOLD=0xF2A93C, PINK=0xF0357F, GLASS=0x1B2340, TEAL=0x12B5A0, SILVER=0xD9CFD6;
// when things happen in a round
const OUT=7.5, DARK=2.0, WAKE=OUT+2.75, GO=WAKE+1.0, BACK=21, SLEEP=30;
// when the taxis for datacenter 2 set out: few before the outage, so that the ones that stop are seen; two reach the fork in the dark
const CALLS=[.3,3.1,6.1,7.3,9.6,11.8,14.2,17,20,23.4,27.5,31.5];
// tint of a vertex says what it is made of: 0 plain, below 0 a surface, 1..60 a window (floor + column/16), 64.. a lamp
const METAL=-1, GLOSS=-2, PANE=-3, WHEEL=-4, HEAD=64, STOP=65, LEFT=66, RIGHT=67, TAXI=68, DOOR=69, BEACON=70;

/* ---------- light ---------- */
// The disc hangs low; the light comes from the same side a little higher, so the shadows run to the viewer and stay in the picture.
const SUN=V3(-.17,.45,-1).normalize(), REG=[-31,-64,60]; // the square of the board (x, z, side) that has baked shadows
const f4=v=>v.toArray().map(q=>q.toFixed(4)).join();
const AIR=`uniform float time,plain;uniform sampler2D nz;const vec3 S=vec3(${f4(SUN)});
  float hash(float n){return fract(sin(n*91.7)*4375.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  float ns(vec2 p){vec2 i=floor(p),f=p-i;return texture2D(nz,(i+f*f*(3.-2.*f)+.5)/128.).r;}
  vec3 rim(float a){return mix(vec3(1.,.20,.42),vec3(1.,.50,.22),smoothstep(-.35,.35,a));}
  vec3 haze(vec3 c,vec3 w){ float d=length(w-cameraPosition); return mix(c,rim((w.x-cameraPosition.x)/max(8.,cameraPosition.z-w.z)),smoothstep(34.,120.,d)*.92); }
  // what a shiny surface sees: the evening sky, the glow round the light, and the glitter path under the disc
  vec3 sky(vec3 d,float sun){ float s=max(0.,dot(d,S)); vec3 c=mix(rim(d.x/(.35+abs(d.z))),vec3(.80,.30,.52),smoothstep(0.,.75,d.y)); if(d.y<0.) c=mix(c,vec3(.55,.05,.20),smoothstep(0.,-.25,d.y));
    float p=d.z<0.?d.x/-d.z+.10:9.; c=mix(c,vec3(dot(c,vec3(.4,.4,.2)))*vec3(1.05,.95,1.),.30); return c+sun*(vec3(1.,.72,.36)*(pow(s,420.)*7.+pow(s,30.)*.75)+vec3(1.,.62,.30)*exp(-p*p*70.)*exp(-max(d.y,0.)*4.)*.7); }`;
const LIGHT=`${AIR} uniform highp sampler2DShadow s0,s1; uniform mat4 m0,m1; uniform sampler2D lm; uniform float lk;
  float look(highp sampler2DShadow m,vec3 u,float r){ if(any(lessThan(u,vec3(.002)))||any(greaterThan(u,vec3(.998)))) return 1.; if(plain>.5) return texture(m,u); return (texture(m,u)+texture(m,u+vec3(r,.35*r,0.))+texture(m,u+vec3(-.8*r,.7*r,0.))+texture(m,u+vec3(-.2*r,-r,0.)))*.25; }
  float fixed_(vec3 w){ return look(s0,(m0*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.0012),.0009); }
  float moving(vec3 w){ return look(s1,(m1*vec4(w,1.)).xyz*.5+.5-vec3(0,0,.002),.0016); }
  float cloud(vec2 p){ if(plain>.5) return .85; return mix(.66,1.,smoothstep(.30,.62,ns(p*.055+vec2(time*.035,-time*.012))*.75+ns(p*.13+vec2(time*.05,3.))*.25)); }
  vec2 baked(vec2 p){ vec2 u=(p-vec2(${REG[0]}.,${REG[1]}.))/${REG[2]}.; vec2 e=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(0.),vec2(.04),1.-u); return texture2D(lm,u).rg*lk*e.x*e.y; } // how much of the sun and of the sky is hidden
  vec3 lit(vec3 k,vec3 N,float sun,float ao){ vec3 a=mix(vec3(.46,.12,.26),vec3(.40,.34,.56),N.y*.5+.5)+vec3(.46,.44,.44)*max(0.,N.z); return k*(a*ao+vec3(2.75,1.62,.86)*max(0.,dot(N,S))*sun); }
  // everything that lies flat on the board
  vec3 flat_(vec3 k,vec3 N,vec3 w,float shine,float metal){ vec2 b=baked(w.xz); float hi=smoothstep(.16,.20,w.y-(${FLOOR}.)), sun=mix(1.-b.x,hi>0.?fixed_(w+vec3(0,.05,0)):1.,hi)*moving(w)*cloud(w.xz), ao=1.-b.y*.9*(1.-hi); vec3 V=normalize(cameraPosition-w), R=reflect(-V,N); float F=.04+.96*pow(1.-max(0.,dot(N,V)),4.);
    return mix(lit(k,N,sun,ao)+sky(R,sun)*F*shine*ao*(.45+.55*sun),k*(sky(R,sun)*(.50+.70*sun)*1.35+vec3(.06)+vec3(1.6,1.2,.7)*max(0.,dot(N,S))*sun)*ao,metal); }`;
const WORLD='varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}';
const one=(n,w,h)=>{ const r=new T.WebGLRenderTarget(w,h||w,{depthTexture:new T.DepthTexture(w,h||w,T.UnsignedIntType)}); r.depthTexture.compareFunction=T.LessEqualCompare; r.depthTexture.minFilter=r.depthTexture.magFilter=T.LinearFilter; r.depthTexture.name=n; return r; };
const sunCam=(d,at,w,h)=>{ const c=new T.OrthographicCamera(-w,w,h,-h,1,260); c.position.copy(at).addScaledVector(d,130); c.up.set(0,1,0); if(Math.abs(d.y)>.99) c.up.set(0,0,-1); c.lookAt(at); c.updateMatrixWorld(true); return c; };
const seen=c=>new T.Matrix4().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);

/* ---------- materials ---------- */
const noise=new T.DataTexture(Uint8Array.from({length:128*128},()=>rnd(0,256)),128,128,T.RedFormat); noise.wrapS=noise.wrapT=T.RepeatWrapping; noise.magFilter=noise.minFilter=T.LinearFilter; noise.needsUpdate=true;
const U={time:{value:0},nz:{value:noise},plain:{value:0},s0:{value:null},s1:{value:null},m0:{value:new T.Matrix4()},m1:{value:new T.Matrix4()},lm:{value:null},lk:{value:0}}; // shared by the whole room; plain: a slow GPU gets one sample of a shadow, no clouds and no fine grain
// the parts and the buildings; `cab` is the version for the taxis: many at once, with a body that dips and wheels that roll and steer
const toy=(more={},cab=false)=>new T.ShaderMaterial({uniforms:{...U,pw:{value:99},fl:{value:new T.Vector3(.66,.64,7)},warn:{value:0},dim:{value:0},idle:{value:0},brown:{value:1},quiet:{value:0},...more},defines:cab?{CAB:1}:{},
  vertexShader:`attribute vec3 color;attribute float tint;varying vec3 k,n,w,o;varying float l;varying vec4 lamp;
    #ifdef CAB
    attribute vec4 ia;attribute vec4 ib;
    #endif
    void main(){ k=color;l=tint;o=position;lamp=vec4(0.); vec3 p=position,q=normal; mat4 M=modelMatrix;
    #ifdef CAB
      lamp=ia; float c,s; if(l<-3.5){ vec2 a=vec2(sign(p.x)*.46,.18); c=cos(ib.x/.18);s=sin(ib.x/.18); p.xy-=a; p.xy=vec2(p.x*c+p.y*s,p.y*c-p.x*s); q.xy=vec2(q.x*c+q.y*s,q.y*c-q.x*s); if(a.x>0.){ c=cos(ib.y);s=sin(ib.y); float z=sign(p.z)*.33; p.z-=z; p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); p.z+=z; q.xz=vec2(q.x*c+q.z*s,q.z*c-q.x*s); } p.xy+=a; }
      else { c=cos(ib.z);s=sin(ib.z); p.y-=.2; p.xy=vec2(p.x*c-p.y*s,p.y*c+p.x*s); q.xy=vec2(q.x*c-q.y*s,q.y*c+q.x*s); c=cos(ib.w);s=sin(ib.w); p.yz=vec2(p.y*c-p.z*s,p.z*c+p.y*s); q.yz=vec2(q.y*c-q.z*s,q.z*c+q.y*s); p.y+=.2; }
      M=modelMatrix*instanceMatrix;
    #endif
      n=normalize(mat3(M)*q); vec4 g=M*vec4(p,1.); w=g.xyz; gl_Position=projectionMatrix*viewMatrix*g; }`,
  fragmentShader:frag(`${LIGHT} varying vec3 k,n,w,o;varying float l;varying vec4 lamp;uniform float pw,warn,idle,dim,brown,quiet;uniform vec3 fl;
    void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-w),R=reflect(-V,N); float h=w.y-(${FLOOR}.), F=pow(1.-max(0.,dot(N,V)),4.);
      float sun=fixed_(w+N*.10)*cloud(w.xz); 
    #ifndef CAB
      sun*=moving(w+N*.10);
    #endif
      float ao=1.-baked(w.xz+N.xz*.32).y*.92*(1.-smoothstep(0.,1.5,h)); vec3 c;
      if(l<.5){ c=lit(k,N,sun,ao);
        if(l<-.5&&l>-1.5){ vec3 m=sky(R,sun); c=k*(mix(m,vec3(dot(m,vec3(.45,.35,.2))),.6)*(.85+.45*N.y)*1.25+vec3(.16,.10,.12)+vec3(1.,.8,.5)*max(0.,dot(N,S))*sun)*ao; }
        else if(l<-2.5&&l>-3.5) c=k*.35+sky(R,sun)*(.07+F*.8);
        else c+=sky(R,sun)*(F*.40+(l<-1.5?.028:.006))*ao;
        c+=vec3(1.,.58,.30)*pow(1.-max(0.,dot(N,V)),2.5)*smoothstep(-.25,.7,dot(N,S))*sun*.55; } // the light behind draws a line round everything
      else if(l<61.){ float id=l-1.,f=floor(id+.01),x=fract(o.x*8.7+id),y=(o.y-fl.x-f*fl.y)/.135, go=pw-f, on=smoothstep(0.,.25,go); if(go<1.1) on*=step(.42,hash(floor(time*19.)+id*7.)); // a tube flickers when it starts or dies
        float q=hash(id*3.1+fl.z), t=time/(8.+q*13.)+q*9., a=hash(floor(t)+id*5.),b=hash(floor(t)+1.+id*5.), v=mix(a,b,smoothstep(.93,1.,fract(t))); v=v<.13?.14:.90+.42*v; // people and jobs come and go
        vec3 off=vec3(.018,.016,.05)+sky(R,sun)*(.07+F*.5), in_=mix(vec3(1.05,.62,.20),vec3(1.1,.90,.50),q)*v*(1.12-.34*smoothstep(.9,-.9,y)); float rack=smoothstep(-.02,-.10,y)*step(.10,fract(o.x*4.35+id)), led=step(.55,x)*step(x,.80)*step(abs(y+.42),.13); in_=mix(mix(off*1.6,in_,smoothstep(.2,.5,v)),in_*vec3(.62,.50,.46),rack*.6); in_*=brown; in_+=vec3(.10,.95,.62)*led*.8*step(.45,hash(floor(time*(2.+q*5.))+floor(o.x*8.7+id)*11.)); // racks with their lamps
        off+=idle*vec3(.10,1.,.62)*step(.55,x)*step(x,.80)*step(abs(y+.42),.15)*(.25+.75*smoothstep(.2,1.,sin(time*2.1-f*.9+q*1.2)))*.9; c=mix(off,in_+sky(R,sun)*F*.25,on); }
      else if(l<64.5) c=mix(vec3(.55,.50,.45),vec3(1.5,1.35,1.),.9);
      else if(l<65.5) c=mix(k*.55+sky(R,sun)*.06,vec3(2.2,.16,.10),lamp.x);
      else if(l<66.5) c=mix(k*.6,vec3(2.,.80,.05),lamp.y); else if(l<67.5) c=mix(k*.6,vec3(2.,.80,.05),lamp.z);
      else if(l<68.5) c=vec3(1.25,1.0,.62);
      else if(l<69.5){ float on=smoothstep(.0,.5,pw)*(pw<1.?step(.4,hash(floor(time*17.))):1.); c=mix(vec3(.03,.02,.05)+vec3(.05,.03,.06)*step(.5,fract(o.y*7.))+sky(R,sun)*.05,mix(vec3(1.,.46,.12),vec3(1.25,.98,.58),smoothstep(0.,1.5,o.y))*brown,on); }
      else c=mix(vec3(.30,.03,.04),vec3(2.4,.18,.12),warn);
      c*=1.-.72*dim*step(l,69.5); c*=1.-.30*idle*step(l,.5); c+=k*vec3(1.6,.05,.04)*warn*exp(-length(o.xy-vec2(2.18,5.6))*.9)*.5;
      c=mix(c,vec3(.36,.05,.17)*(.35+.9*dot(c,vec3(.3,.5,.2))),quiet); gl_FragColor=vec4(mix(haze(c,w),c,dim*.85),1.); }`)});
// everything that lies on the board shares one program (a new program costs the first visit far more than a branch): 0 print, 1 the board itself, 2 thin traces, 3 copper, 4 the varnish of a road
const white=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1); white.needsUpdate=true;
const lies=(kind,{c=0xFFFFFF,shine=.6,metal=0,map,...more}={})=>new T.ShaderMaterial({side:T.DoubleSide,transparent:!!map,depthWrite:!map,uniforms:{...U,kind:{value:kind},c:{value:new T.Color(c)},shine:{value:shine},metal:{value:metal},map:{value:map||white},head:{value:1e4},from:{value:-1},hot:{value:0},skip:{value:new T.Vector2(-9,-9)},run:{value:new T.Vector2(-9,0)},...more},
  vertexShader:`attribute vec2 a;attribute float e;varying vec3 w,n;varying vec2 v,u;varying float q;uniform float head;uniform int kind;
    void main(){ v=uv;u=a;q=e;n=normal; vec3 p=position; if(kind>2) p.y*=smoothstep(head+.02,head-.7,a.x); w=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
  fragmentShader:frag(`${LIGHT} varying vec3 w,n;varying vec2 v,u;varying float q;uniform int kind;uniform vec3 c;uniform float shine,metal,head,from,hot;uniform vec2 skip,run;uniform sampler2D map;
    void main(){ vec3 N=vec3(0.,1.,0.), k=c, add=vec3(0.); float a=1., sh=shine, me=metal, d=length(w-cameraPosition), near=plain<.5?1.-smoothstep(12.,34.,d):0., e=fwidth(u.y);
      if(kind==0){ a=texture2D(map,v).a; if(a<.02) discard; }
      else if(kind==1){ k=mix(vec3(.50,.022,.19),vec3(.66,.060,.17),smoothstep(-16.,12.,w.x)); vec2 g=w.xz/1.5, f=abs(fract(g)-.5), s=fwidth(g); float l=max(1.-smoothstep(0.,s.x*1.2,.5-f.x),1.-smoothstep(0.,s.y*1.2,.5-f.y)); k*=1.+.14*l*(1.-smoothstep(.15,.5,max(s.x,s.y))); k*=1.+(ns(w.xz*.7)-.5)*.10;
        float weave=sin(w.x*56.5)*sin(w.z*56.5)*.012; N=normalize(vec3(((ns(w.xz*2.1)-.5)*.035+weave)*near,1.,((ns(w.xz*2.1+9.)-.5)*.035+weave)*near)); } // the glass cloth under the varnish
      else if(kind==2){ N=normalize(n); float p=smoothstep(56.5,59.9,fract((u.x-time*7.+q)/60.)*60.); add=vec3(1.5,1.05,.45)*p*p; }
      else { float edge=head-.10*sin(u.y*9.)*hot; if(u.x<from||u.x>edge) discard; N=normalize(n);
        if(kind==3){ float s=ns(vec2(u.x*1.3,u.y*60.)); N=normalize(N+vec3((s-.5)*.10,0.,(ns(vec2(u.x*3.,u.y*40.+9.))-.5)*.10)); vec2 q2=w.xz*24.,i2=floor(q2); float g=step(.991,h2(i2))*(1.-smoothstep(.15,.5,length(fract(q2)-.5))); add=vec3(2.,1.5,.8)*g*smoothstep(.5,1.,sin(time*1.3+h2(i2+3.)*40.+cameraPosition.x*9.))*near; }
        else { float x=abs(u.y), l=abs(fract(u.x/1.5)-.5), s=e*.8; bool open=u.x>skip.x&&u.x<skip.y; k=vec3(.050,.022,.074)*(1.+(ns(w.xz*14.)-.5)*.22+(ns(w.xz*1.1)-.5)*.35); k*=1.-.22*(1.-smoothstep(.05,.13,abs(abs(x-.5)-.31))); // the wheels polish two tracks in each lane
          float paint=open?0.:(1.-smoothstep(.045,.045+s,x))*smoothstep(.27,.25,l); paint=max(paint,(1.-smoothstep(.016,.016+s,abs(x-.90)))*.55*(open&&(shine>.41||u.y<0.)?0.:1.)); k=mix(k,vec3(.95,.80,.62)*(.8+.2*ns(w.xz*9.)),paint); N=normalize(N+vec3(ns(w.xz*11.)-.5,0.,ns(w.xz*11.+5.)-.5)*.10);
          if(run.x>-8.){ float q=u.x/1.15, id=(floor(q)+.5)*1.15; vec2 b=vec2(u.x-id,x-.84); float r=length(b), lit_=smoothstep(id-.1,id+.25,run.x), wave=exp(-max(0.,run.x-id)*.55); add+=vec3(1.9,1.02,.34)*lit_*((1.-smoothstep(.060,.060+max(s,.02),r))*(.55+1.6*wave+run.y)+exp(-r*r*22.)*(.10+.55*wave+.22*run.y))*step(from+3.2,id); } } } // lamps along the edge of the new road
      vec3 o=flat_(k,N,w,sh,me)+add; if(hot>0.) o=mix(o,vec3(1.7,.60,.10)+vec3(.5,.35,.1)*ns(w.xz*7.+time),clamp(hot*exp(-(head-u.x)*.75),0.,.92)); gl_FragColor=vec4(haze(o,w),a); }`)});

/* ---------- shapes ---------- */
const box=(w,h,d)=>new T.BoxGeometry(w,h,d), cyl=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n);
function round(w,h,d,r,b=.04){ const s=new T.Shape(), a=w/2-r, q=d/2-r; r=Math.max(.02,r-b+.04); s.absarc(a,q,r,0,Math.PI/2); s.absarc(-a,q,r,Math.PI/2,Math.PI); s.absarc(-a,-q,r,Math.PI,Math.PI*1.5); s.absarc(a,-q,r,Math.PI*1.5,TAU); const g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:5}); g.rotateX(-Math.PI/2); g.translate(0,b,0); return g; }
const pin=(x,y,z,s,k=1)=>[part(box(.34*k,.10*k,.26*k),GOLD,{tint:METAL,at:[x+s*.14*k,y,z]}),part(box(.10*k,y,.26*k),GOLD,{tint:METAL,at:[x+s*.28*k,y/2,z]}),part(box(.42*k,.10*k,.26*k),GOLD,{tint:METAL,at:[x+s*.46*k,.06*k,z]}),part(box(.62*k,.05*k,.40*k),SILVER,{tint:METAL,at:[x+s*.46*k,.03*k,z]})]; // a gull wing and its solder

// a datacenter that is also a chip: gull-wing pins on two sides, a wall of racks in front, a gate for two lanes
const ROWS=o=>o.rows||7, STEP=o=>(o.h-.85)/(ROWS(o)-1);
function center(o){ const {w,h,d,body=0x3B1C58,trim=PINK}=o, g=[part(round(w,h,d,.22),body,{tint:GLOSS,at:[0,.30,0]}),part(round(w+.14,.20,d+.14,.24),trim,{tint:GLOSS,at:[0,h+.22,0]}),part(round(w-.5,.10,d-.5,.12),INK,{at:[0,h+.38,0]}),part(round(w+.12,.14,d+.12,.24),trim,{tint:GLOSS,at:[0,.26,0]})];
  const pins=6; for(const s of [-1,1]) for(let i=0;i<pins;i++) g.push(...pin(s*w/2,.86,(i-(pins-1)/2)*d/(pins+.2),s));
  const cols=6, rows=ROWS(o), X=c=>(c-(cols-1)/2)*w*.150; for(let r=0;r<rows;r++){ const y=.66+r*STEP(o); if(y>1.62) g.push(part(box(w*.93,.035,.09),body,{tint:GLOSS,at:[0,y-.17,d/2+.045]})); // a ledge under every floor
    for(let c=0;c<cols;c++) if(Math.abs(X(c))>1.2||y>1.62) g.push(part(box(w*.124,.27,.04),GLASS,{tint:1+r+c/16,at:[X(c),y,d/2+.045]})); }
  g.push(part(box(2.24,1.34,.09),trim,{tint:GLOSS,at:[0,.80,d/2+.03]}),part(box(2.02,1.20,.05),GLASS,{at:[0,.72,d/2+.06],tint:DOOR}),part(box(2.5,.07,.42),trim,{tint:GLOSS,at:[0,1.52,d/2+.20]}),part(box(.05,1.2,.06),trim,{at:[0,.72,d/2+.07]}));
  for(const s of [-1,1]) g.push(part(cyl(.55,.62,.24),CREAM,{tint:GLOSS,at:[s*w*.24,h+.52,-.1]}),part(cyl(.46,.46,.05),INK,{at:[s*w*.24,h+.635,-.1]}));
  g.push(part(box(.7,.34,.5),SILVER,{at:[0,h+.60,-d*.28]}),part(cyl(.05,.05,.7,8),INK,{at:[w*.42,h+.75,d*.30]}),part(cyl(.13,.16,.26,14),0xD3213A,{tint:BEACON,at:[w*.42,h+1.16,d*.30]}),part(cyl(.10,.10,.02,16),CREAM,{at:[-w*.40,h+.43,d*.34]}));
  return mergeGeometries(g); }
const fan=()=>mergeGeometries([0,1,2,3].map(k=>part(box(.86,.03,.13),CREAM,{tint:GLOSS,rot:[0,k*Math.PI/4,0]})).concat(part(cyl(.10,.10,.07,12),INK)));
function taxi(){ const Y=0xFFC414, check=(s,y,o)=>Array.from({length:8},(_,i)=>part(box(.085,.07,.03),(i+o)%2?INK:CREAM,{at:[-.30+i*.085,y,s*.402]}));
  return mergeGeometries([part(round(1.5,.32,.74,.17,.06),Y,{tint:GLOSS,at:[0,.20,0]}),part(round(.84,.31,.64,.15,.07),Y,{tint:GLOSS,at:[-.08,.50,0]}),part(box(.66,.17,.735),GLASS,{tint:PANE,at:[-.08,.65,0]}),part(box(.935,.17,.48),GLASS,{tint:PANE,at:[-.08,.65,0]}),part(box(.28,.14,.20),CREAM,{at:[-.08,.87,0],tint:TAXI}),
    part(box(1.36,.10,.66),INK,{at:[0,.17,0]}),...[-1,1].map(s=>part(box(.07,.09,.70),SILVER,{tint:METAL,at:[s*.755,.24,0]})),
    ...[-1,1].flatMap(s=>[...check(s,.44,0),...check(s,.37,1),part(box(.10,.06,.08),Y,{tint:GLOSS,at:[.22,.60,s*.40]}),...[-.46,.46].flatMap(x=>[part(cyl(.18,.18,.15,18),INK,{tint:WHEEL,at:[x,.18,s*.33],rot:[Math.PI/2,0,0]}),part(cyl(.10,.10,.165,14),SILVER,{tint:WHEEL,at:[x,.18,s*.33],rot:[Math.PI/2,0,0]}),part(box(.17,.045,.17),INK,{tint:WHEEL,at:[x,.18,s*.33]})]),
      part(box(.05,.11,.17),CREAM,{at:[.780,.39,s*.23],tint:HEAD}),part(box(.05,.11,.17),0x9C1228,{at:[-.780,.39,s*.23],tint:STOP}),part(box(.055,.11,.07),0xE07A10,{at:[-.776,.39,s*.345],tint:s<0?LEFT:RIGHT}),part(box(.055,.09,.06),0xE07A10,{at:[.776,.39,s*.35],tint:s<0?LEFT:RIGHT})])]); }
// the digger faces +x: tracks, a house that slews on them, and an arm that is solved for the bucket
const tracks=()=>mergeGeometries([-1,1].flatMap(s=>[part(round(2.1,.50,.42,.20),INK,{at:[0,.02,s*.62]}),...[-.7,-.23,.23,.7].map(x=>part(cyl(.15,.15,.46,14),CREAM,{at:[x,.27,s*.62],rot:[Math.PI/2,0,0]})),...Array.from({length:9},(_,i)=>part(box(.08,.04,.46),SILVER,{at:[-.84+i*.21,.525,s*.62]}))]).concat(part(cyl(.42,.46,.16,20),INK,{at:[0,.52,0]})));
const house=()=>mergeGeometries([part(round(1.9,.62,1.25,.2,.07),TEAL,{tint:GLOSS,at:[-.12,.58,0]}),part(round(.86,.95,.62,.12,.05),TEAL,{tint:GLOSS,at:[.22,1.16,.30]}),part(box(.955,.54,.46),GLASS,{tint:PANE,at:[.22,1.68,.30]}),part(box(.66,.54,.715),GLASS,{tint:PANE,at:[.24,1.68,.30]}),part(round(.5,.30,1.16,.1),CREAM,{tint:GLOSS,at:[-.95,.86,0]}),part(cyl(.07,.07,.5,10),INK,{at:[-.55,1.4,-.35]}),part(cyl(.10,.12,.16,12),0xFF7A1F,{at:[.22,2.18,.30],tint:TAXI}),...[0,1,2].map(i=>part(box(.30,.03,.03),INK,{at:[-.55,1.0,.64]})).map((q,i)=>q.translate(0,-i*.09,0))]);
const arm=(l,r)=>part(limb([0,0,0],[l,0,0],r),TEAL,{tint:GLOSS}), joint=r=>part(cyl(r,r,.34,16),CREAM,{tint:GLOSS,rot:[Math.PI/2,0,0]});
const bucket=()=>mergeGeometries([part(new T.CylinderGeometry(.34,.34,.66,16,1,false,0,Math.PI),GOLD,{tint:METAL,rot:[Math.PI/2,0,0],at:[.20,-.06,0]}),...[-.24,-.08,.08,.24].map(z=>part(new T.ConeGeometry(.055,.20,6),CREAM,{at:[-.02,-.42,z],rot:[0,0,Math.PI*.85]}))]);
// the parts between the traces. Each gives its solids and its print [text, width, x, y, z, stands]
const PARTS={
  can:c=>({r:.8,g:[part(cyl(.54,.54,1.02),c,{tint:GLOSS,at:[0,.62,0]}),part(cyl(.50,.54,.05),c,{tint:GLOSS,at:[0,1.155,0]}),part(cyl(.50,.50,.04),SILVER,{tint:METAL,at:[0,1.185,0]}),part(cyl(.505,.54,.07),c,{tint:GLOSS,at:[0,.08,0]}),...[0,1].map(i=>part(box(.72,.012,.05),INK,{at:[0,1.208,0],rot:[0,Math.PI/4+i*Math.PI/2,0]})),part(new T.CylinderGeometry(.545,.545,.98,8,1,true,-.35,.7),CREAM,{at:[0,.62,0]}),...[.30,.56,.82].map(y=>part(box(.16,.05,.02),INK,{at:[0,y+.06,.548]})),part(cyl(.64,.66,.05),INK,{at:[0,.025,0]})]}),
  res:()=>({r:.85,g:[part(box(.92,.30,.60),0x1D1426,{tint:GLOSS,at:[0,.19,0]}),...[-1,1].flatMap(s=>[part(box(.20,.335,.62),SILVER,{tint:METAL,at:[s*.50,.19,0]}),part(new T.CylinderGeometry(.02,.16,.20,4,1,false,Math.PI/4),SILVER,{tint:METAL,scale:[1,1,2.6],at:[s*.62,.10,0]})])]}),
  cap:()=>({r:.75,g:[part(round(.70,.40,.56,.06),0xC98A5A,{tint:GLOSS,at:[0,.03,0]}),...[-1,1].map(s=>part(round(.20,.44,.60,.05),SILVER,{tint:METAL,at:[s*.40,.02,0]}))]}),
  chip:()=>({r:1.5,g:[part(round(1.8,.42,1.8,.08),0x21142B,{tint:GLOSS,at:[0,.16,0]}),part(cyl(.10,.10,.012,14),CREAM,{at:[-.66,.586,.66]}),...[-1,1].flatMap(s=>[-.6,-.2,.2,.6].flatMap(q=>pin(s*.9,.30,q,s,.62)))]}),
  xtal:()=>({r:1,g:[part(round(1.4,.40,.60,.29,.07),SILVER,{tint:METAL,at:[0,.06,0]}),part(round(1.56,.07,.76,.37,.02),SILVER,{tint:METAL,at:[0,.02,0]})]}),
  coil:()=>({r:.95,g:[part(new T.TorusGeometry(.46,.17,10,30),0x2F6B3C,{rot:[Math.PI/2,0,0],at:[0,.27,0]}),...Array.from({length:17},(_,i)=>{ const a=i/19*TAU+.5; return part(new T.TorusGeometry(.215,.042,6,12),0xE07A3A,{tint:METAL,rot:[0,-a,0],at:[Math.cos(a)*.46,.27,Math.sin(a)*.46]}); })]})};

/* ---------- lines ---------- */
// a centre line: straight runs at 0, 45 or 90 degrees, with the corners a little rounded so that wheels can follow
function line(pts,r=.9){ const P=pts.map(p=>new T.Vector2(...p)), out=[P[0].clone()]; for(let i=1;i<P.length-1;i++){ const a=P[i-1],b=P[i],c=P[i+1], k=Math.min(r,a.distanceTo(b)/2,b.distanceTo(c)/2), p=b.clone().lerp(a,k/a.distanceTo(b)), q=b.clone().lerp(c,k/b.distanceTo(c)); for(let j=0;j<=8;j++){ const u=j/8; out.push(new T.Vector2(p.x*(1-u)**2+2*b.x*u*(1-u)+q.x*u*u,p.y*(1-u)**2+2*b.y*u*(1-u)+q.y*u*u)); } } out.push(P.at(-1).clone()); return along(out); }
function along(out){ const at=[0]; for(let i=1;i<out.length;i++) at.push(at[i-1]+out[i].distanceTo(out[i-1])); const len=at.at(-1);
  const pos=s=>{ s=clamp(s,0,len); let a=1,b=at.length-1; while(a<b){ const m=(a+b)>>1; if(at[m]<s) a=m+1; else b=m; } const u=(s-at[a-1])/(at[a]-at[a-1]||1); return [mixed(out[a-1].x,out[a].x,u),mixed(out[a-1].y,out[a].y,u)]; };
  return {out,at,len,pos,dir:(s,e=.35)=>{ s=clamp(s,e,len-e); const a=pos(s-e),b=pos(s+e); return Math.atan2(-(b[1]-a[1]),b[0]-a[0]); }}; }
// the side vector and the mitre at every point of a line; positive is to the right of the way
const sides=out=>out.map((q,i)=>{ const f=out[Math.max(0,i-1)], l=out[Math.min(out.length-1,i+1)], mid=i&&i<out.length-1, d1=q.clone().sub(f).normalize(), d2=l.clone().sub(q).normalize(), d=(mid?d1.clone().add(d2):i?d1:d2).normalize(), m=1/Math.max(.5,mid?d.dot(d1):1); return [-d.y*m,d.x*m]; });
const lane=(c,off,back)=>{ const s=sides(c.out), o=c.out.map((q,i)=>new T.Vector2(q.x+s[i][0]*off,q.y+s[i][1]*off)); return along(back?o.reverse():o); };
// a profile [[across, up], ...] swept along lines
function sweep(list,prof,extra=[]){ const P=[],N=[],A=[],E=[],I=[]; list.forEach((c,li)=>{ const S=sides(c.out); for(let j=0;j<prof.length-1;j++){ const [x0,y0]=prof[j],[x1,y1]=prof[j+1], l=Math.hypot(x1-x0,y1-y0), ns=-(y1-y0)/l, nu=(x1-x0)/l, b=P.length/3; c.out.forEach((q,i)=>{ const [sx,sz]=S[i]; for(const [x,y] of [prof[j],prof[j+1]]){ P.push(q.x+sx*x,y,q.y+sz*x); N.push(sx*ns,nu,sz*ns); A.push(c.at[i],x); E.push(extra[li]||0); } if(i) I.push(b+2*i-2,b+2*i-1,b+2*i,b+2*i,b+2*i-1,b+2*i+1); }); } });
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3)).setAttribute('a',new T.Float32BufferAttribute(A,2)).setAttribute('e',new T.Float32BufferAttribute(E,1)); g.setIndex(I); return g; }

/* ---------- traffic ---------- */
// Cars that keep their distance (the intelligent driver model), one step in 1/30 s, played for four rounds; the cars born in the third are kept, and the round closes on itself.
// ways: {i,o} in and out of the building; {fi,fo} the same over the new road. `fork` is the place on `i` where the two part.
const CAR=1.5, FREE=4.7, ACC=2.0, SOFT=2.6, REC=9;
export function traffic({i,o,fi,fo},{every,seed=0,inside=3,fork=0,line:halt=0,calls}){
  const dt=1/30, W={i,o,fi,fo}, lim={}; // how fast a bend and a gate can be taken, seen from far enough to slow down
  for(const k in W) if(W[k]){ const c=W[k], n=Math.ceil(c.len*4), v=Array.from({length:n+1},(_,j)=>{ const s=j/4, b=Math.abs(c.dir(s+.45)-c.dir(s-.45))/.9, gate=k==='i'||k==='fi'?c.len-s:s; return Math.min(FREE,Math.sqrt(1.9/Math.max(.02,b)),gate<3.5?2.5:9); }); for(let j=n-1;j>=0;j--) v[j]=Math.min(v[j],Math.sqrt(v[j+1]**2+2*1.7*.25)); lim[k]=s=>v[clamp(Math.round(s*4),0,n)]; }
  const near=(a,b,far)=>{ let best=[1e9]; const B=Array.from({length:Math.ceil(b.len*5)},(_,j)=>b.pos(j/5)); for(let s=far;s<a.len;s+=.2){ const [x,y]=a.pos(s); B.forEach(([X,Y],j)=>{ const d=Math.hypot(x-X,y-Y); if(d<best[0]) best=[d,s,j/5]; }); } return best; };
  let sx=1e9, rx=-1e9, join=0; if(fi){ const c=near(fi,o,fork-3); sx=c[1]; rx=o.len-c[2]; for(let s=fo.len;s>0;s-=.1){ const [x,y]=fo.pos(s), r=fo.len-s, [X,Y]=o.pos(o.len-r); if(Math.hypot(x-X,y-Y)>.12){ join=r; break; } } }
  const n=calls?calls.length:Math.round(LOOP/every), live=[], back=[], done=[], start=calls||Array.from({length:n},(_,j)=>(j+.5+.22*Math.sin(j*2.4+seed))*every), wait=[]; let next=0;
  for(let f=0;f<LOOP*30*4;f++){ const t=f*dt, s=t%LOOP, off=fi&&s>OUT+.25&&s<BACK+.7, turn=fi&&s>OUT+.25&&s<BACK-1.2;
    while(next<n*4&&start[next%n]+LOOP*Math.floor(next/n)<=t){ wait.push(0); next++; }
    const born=(way,v)=>live.push({way,s:0,v,a:0,p:0,q:0,on:0,l:0,r:0,born:t,rec:[],roll:0});
    if(wait.length&&!live.some(c=>(c.way==='i'||c.way==='fi')&&c.s<3)){ wait.pop(); born('i',FREE); }
    for(const b of back) if(!b.gone&&b.at<=t&&!(b.way==='o'&&fi&&s>OUT-3&&s<BACK+.7)&&!live.some(c=>c.way===b.way&&c.s<3)){ b.gone=true; born(b.way,1); break; }
    for(const c of live){ const p=W[c.way], out=c.way==='o'||c.way==='fo', rem=p.len-c.s; let v0=lim[c.way](c.s+.3), gap=1e9, dv=0; const stand=q=>{ if(q-c.s-CAR/2<gap&&q>c.s){ gap=q-c.s-CAR/2; dv=c.v; } };
      if(!out&&fi){ if(c.way==='i'&&turn&&c.s<fork-3.2) c.way='fi'; if(c.way==='fi'&&!turn&&s>BACK-1.2&&c.s<fork-5) c.way='i';
        if(c.s<fork&&s>OUT+.25&&s<GO) v0=Math.min(v0,2.7); if(c.way==='fi'&&s>OUT&&s<GO+.1&&c.s<fork-2.8) stand(fork-1.95); if(c.way==='i'&&off&&c.s<halt) stand(halt); }
      if(c.way==='fi'&&c.s<sx-2.4&&live.some(q=>{ const r=W[q.way].len-q.s; return q.way==='o'&&r>rx-1.6&&r<rx+2.2+(q.v+1)*1.7; })) stand(sx-1.75); // turning left: let the others through
      if(c.way==='o'&&rem>rx+2.2&&live.some(q=>q.way==='fi'&&q.s>sx-2.2&&q.s<sx+2)) stand(p.len-rx-1.7);
      if(c.way==='fo'&&rem>join+2&&live.some(q=>{ const r=W[q.way].len-q.s; return q.way==='o'&&r>join-1.4&&r<join+2+q.v*1.05; })) stand(p.len-join-1.1);
      for(const q of live) if(q!==c){ const Q=W[q.way], qo=q.way==='o'||q.way==='fo'; if(qo!==out) continue; const same=q.way===c.way, d=out?rem-(Q.len-q.s):q.s-c.s; if(d<=0||!same&&(out?Q.len-q.s>join+.4:q.s>fork+1.3||c.s>fork+1.3)) continue; if(d-CAR<gap){ gap=d-CAR; dv=c.v-q.v; } }
      const want=.75+Math.max(0,c.v*.85+c.v*dv/(2*Math.sqrt(ACC*SOFT))), a=clamp(ACC*(1-(c.v/Math.max(.3,v0))**4-(gap<900?(want/Math.max(.05,gap))**2:0)),-6,ACC); c.a+=(a-c.a)*.4; }
    for(const c of live){ const p=W[c.way], v=Math.max(0,c.v+c.a*dt); c.a=(v-c.v)/dt; c.s+=(c.v+v)/2*dt; c.v=v; c.roll+=v*dt;
      c.q+=((-c.a*.030-c.p)*150-c.q*11)*dt; c.p+=c.q*dt; // the body on its springs: the nose dips, comes back and settles
      const stop=c.a<-.55||c.v<.12?1:0, hold=c.way==='i'&&off&&c.s>fork&&c.v<1.2&&c.s>halt-9; c.on+=(stop-c.on)*.36; c.l+=((hold||c.way==='fi'&&c.s<fork+2.6?1:0)-c.l)*.5; c.r+=((hold||c.way==='fo'&&p.len-c.s>join-1.5?1:0)-c.r)*.5;
      { const [x,z]=p.pos(c.s), h=p.dir(c.s,.5), was=c.rec.length?c.rec.at(-REC+2):h; let hh=h; while(hh-was>Math.PI) hh-=TAU; while(hh-was<-Math.PI) hh+=TAU; const st=clamp((p.dir(c.s+.7)-p.dir(c.s-.1)),-.6,.6); c.rec.push(x,z,hh,c.on,c.l,c.r,c.p,c.roll,st*c.v); } }
    for(let j=live.length;j--;){ const c=live[j], p=W[c.way]; if(c.s<p.len-.02) continue; live.splice(j,1); if(c.way==='i'||c.way==='fi') back.push({way:c.way==='i'?'o':'fo',at:t+inside}); if(c.born>=LOOP*2&&c.born<LOOP*3) done.push(c); } }
  return done.map(c=>({fresh:c.way[0]==='f',gate:c.way==='fi',t0:c.born-LOOP*2,n:c.rec.length/REC,d:new Float32Array(c.rec)})); }

/* ---------- the room ---------- */
// where the digger works: two strokes, each takes solder from the heap, lays a piece of road and pats it down
const STROKE=2.7, LAY=.2, STROKES=2, DONE=LAY+STROKES*STROKE, HEAP=[-5.0,-17.2], STAND=[[-5.2,-20.35],[-5.9,-20.5]];
export function city(shadow){
  const g=new T.Group(), all_=new T.Group(), Y=FLOOR, still=new T.Scene(), cars=new T.Scene(), dark=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});
  g.add(all_); const add=(geo,mat,x=0,z=0,y=Y)=>{ const m=new T.Mesh(geo,mat); m.position.set(x,y,z); m.frustumCulled=false; all_.add(m); return m; }, cast=(geo,x=0,z=0,y=Y)=>{ const m=new T.Mesh(geo,dark); m.position.set(x,y,z); m.frustumCulled=false; still.add(m); };
  const heavens=add(new T.PlaneGeometry(900,320),new T.ShaderMaterial({depthWrite:false,uniforms:{time:U.time,plain:U.plain,nz:U.nz},vertexShader:WORLD,fragmentShader:frag(`${AIR}varying vec3 w;void main(){ vec2 a=(w.xy-cameraPosition.xy)/(cameraPosition.z-w.z); vec3 c=mix(rim(a.x),mix(vec3(1.,.13,.45),vec3(1.,.62,.30),smoothstep(-.4,.4,a.x)),smoothstep(0.,.25,a.y));
    float r=length(a-vec2(-.10,.05)), e=fwidth(r); vec3 disc=mix(vec3(1.,.62,.26),vec3(1.,.88,.58),smoothstep(-.03,.11,a.y)); c+=vec3(.42,.24,.06)*exp(-r*7.)+vec3(.5,.25,.05)*exp(-max(0.,r-.084)*42.)*.55; c=mix(c,disc,1.-smoothstep(.0845-e,.0845+e,r));
    if(plain<.5&&a.y>.01&&a.y<.31){ vec2 q=vec2(a.x*3.2-time*.0035,a.y*19.); float f=ns(q)*.55+ns(q*vec2(2.3,2.1)+7.)*.28+ns(q*vec2(5.1,4.3)+time*.01)*.17, k=smoothstep(.50,.78,f)*smoothstep(.015,.06,a.y)*(1.-smoothstep(.17,.30,a.y)), up=smoothstep(.50,.78,ns(q+vec2(0.,-.30))*.55+ns(q*vec2(2.3,2.1)+vec2(7.,6.4))*.28+.085); // thin clouds, burning on the side of the sun
    vec3 cl=mix(vec3(1.,.70,.40),vec3(.93,.25,.44),clamp(up+r*.9,0.,1.)); c=mix(c,cl,k*(r<.0845?.62:.55)); } gl_FragColor=vec4(c,1.); }`)}),0,-240,40); heavens.renderOrder=.6; // drawn after what stands in front of it, so no pixel is shaded twice
  const first=add(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(new Float32Array(9),3)),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})); first.renderOrder=-9; g.add(first); // nothing to see: it is the place to draw the shadows before the picture
  add(new T.PlaneGeometry(320,240).rotateX(-Math.PI/2),lies(1,{shine:.62}),0,-100).renderOrder=.5;

  // the plan. Two lanes everywhere; the new road leaves the trunk at the fork and ends at the gate of N+1
  const DC=[{x:-9.5,z:-38,k:'1'},{x:1.0,z:-41.5,k:'2'},{x:7.6,z:-39,k:'N'}], NEW={x:-2.9,z:-23.6}, BIG={w:5.2,h:4.6,d:3.6}, SMALL={w:3.9,h:3.5,d:2.9,rows:6,body:TEAL,trim:CREAM};
  const R={two:line([[1.0,-3],[1.0,-25],[1.0,-41.2]],2),one:line([[-16,-18],[-16,-22],[-9.5,-28.5],[-9.5,-37.7]],2),n:line([[17,-21],[17,-24],[7.6,-33.4],[7.6,-38.7]],2),fresh:line([[1.0,-3],[1.0,-14.9],[-2.9,-18.8],[-2.9,-23.7]],2.2)}, FORK=11.9, GATE=R.fresh.len-1.55;

  // quiet copper: bundles of thin traces that turn by 45 degrees too, with vias at their ends. Now and then a signal runs along one
  const taken=[...DC.map(c=>[c.x,c.z,4.1]),[NEW.x,NEW.z,3.6],[...HEAP,1],[-5.5,-20.4,1.9],[-2.7,-12.2,1.2],[-1.1,-11.5,1.1],[-4.4,-14.4,1.2],[-1.5,-14.7,1]], clear=(x,z,r)=>taken.every(t=>Math.hypot(t[0]-x,t[1]-z)>t[2]+r); for(const r of Object.values(R)) for(let s=0;s<=r.len;s+=.8) taken.push([...r.pos(s),1.75]);
  const thin=[], phase=[], vias=[], bundle=(p,n)=>{ const c=line(p,.02), hit=[]; for(let s=0;s<=c.len;s+=.6){ const q=c.pos(s); if(!clear(...q,n*.15)) return; hit.push([...q,n*.15+.1]); } taken.push(...hit);
    for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*.30; thin.push(lane(c,o)); phase.push(rnd(0,60)); for(const [e,a,b] of [[0,0,1],[c.len,p.length-2,p.length-1]]){ const q=c.pos(e), d=Math.atan2(p[b][1]-p[a][1],p[b][0]-p[a][0]); vias.push([q[0]-Math.sin(d)*o,q[1]+Math.cos(d)*o]); } } };
  bundle([[-9,-9.0],[-5.4,-9.0],[-4.2,-10.2],[-2.6,-10.2]],4); bundle([[4.4,-12],[4.4,-19],[8.4,-23],[8.4,-27]],5); bundle([[-1.6,-28],[-1.6,-33],[-4.4,-35.8],[-4.4,-50]],6); bundle([[-6.3,-24],[-6.3,-27.6],[-4.7,-29.2],[-4.7,-34]],5); bundle([[-9.6,-14.6],[-7.6,-14.6],[-7,-15.2],[-7,-18]],3);
  for(let t=0;t<1300&&thin.length<220;t++){ const far=rnd()**(t<400?3.5:1.2), n=3+Math.floor(rnd(0,4)), a0=Math.floor(rnd(0,8))*Math.PI/4, a1=a0+(rnd()<.5?1:-1)*Math.PI/4, a2=rnd()<.5?a0:a1, p=[[rnd(-1,1)*(8+far*26),-8-far*62]]; for(const [a,l] of [[a0,rnd(2,6)],[a1,rnd(1.5,4)],[a2,rnd(1,5)]]){ const q=p.at(-1); p.push([q[0]+Math.cos(a)*l,q[1]+Math.sin(a)*l]); }
    bundle(p,n); }
  add(sweep(thin,[[-.055,.004],[-.03,.030],[.03,.030],[.055,.004]],phase),lies(2,{c:0xFF9599,shine:1.2,metal:.25}));
  add(mergeGeometries(vias.map(([x,z])=>new T.RingGeometry(.055,.15,14).rotateX(-Math.PI/2).translate(x,.034,z))),lies(0,{c:0xFFB060,metal:.7}));

  // parts between the traces, each with its print: resistors carry the codes an on-call engineer knows
  const atlas=document.createElement('canvas'); atlas.width=1024; atlas.height=512; const ink=atlas.getContext('2d'), words=[], cell=t=>{ let i=words.indexOf(t); if(i<0) i=words.push(t)-1; return i; }, bits=[], prints=[];
  const label=(t,w,m,x,y,z,stand)=>{ const i=cell(t), q=new T.PlaneGeometry(w,w*(stand?.25:.40)), u=q.attributes.uv; for(let j=0;j<4;j++) u.setXY(j,(i%4+u.getX(j))/4,1-(Math.floor(i/4)+1-u.getY(j))/8); if(!stand) q.rotateX(-Math.PI/2); prints.push(q.translate(x,y,z).applyMatrix4(m)); };
  const CODES=['503','404','200','502','504','429','301','418'], CHIPS=['NE555','RAFT','PAXOS','SRE-1'], CANS=[0x2EA6E6,0x8A3DF0,0x1D2B6B,0x2EA6E6]; let ref=0;
  const put=(kind,x,z,turn,i)=>{ const p=PARTS[kind](CANS[i%4]), m=new T.Matrix4().makeRotationY(turn).setPosition(x,0,z), up=Math.abs(turn)>.8?new T.Matrix4().makeRotationY(0).setPosition(x,0,z):m; bits.push(...p.g.map(b=>b.applyMatrix4(m))); 
    if(kind==='res') label(CODES[i%8],1.05,m,0,.352,0); if(kind==='chip'){ label(CHIPS[i%4],1.5,m,0,.592,-.12); label('2026',.9,m,.18,.592,.34); } if(kind==='can') label('100µF',1.0,up,0,1.215,0); if(kind==='xtal') label('16.000',1.1,m,0,.472,0);
    label({can:'C',res:'R',cap:'C',chip:'U',xtal:'Y',coil:'L'}[kind]+(++ref),.9,new T.Matrix4().setPosition(x,0,z),kind==='chip'?-1.0:.1,.018,p.r*(kind==='chip'?.95:1)+.22); taken.push([x,z,p.r]); return p.r; };
  put('res',-1.1,-11.5,0,0); put('can',-2.7,-12.2,.4,0); put('cap',-6.2,-11.6,-Math.PI/4,0); put('chip',-9.0,-21.6,0,0); put('coil',-4.4,-14.4,0,0); put('xtal',-1.5,-14.7,Math.PI/4,0); put('res',3.9,-19.5,0,1);
  const KIND=['res','can','chip','cap','res','coil','cap','xtal','res']; for(let t=0,n=0;t<900&&n<58;t++){ const far=rnd()**(t<200?3:1.2), z=-11-far*62, x=rnd(-1,1)*(7+far*30), k=KIND[n%9]; if(!clear(x,z,{chip:1.55,can:.85}[k]||1)) continue; put(k,x,z,Math.floor(rnd(-1,2))*Math.PI/4,n+2); n++; }
  // solder balls for the road, and far off the rest of the city
  for(let i=0;i<46;i++){ const a=i*2.4, r=.09*Math.sqrt(i)*1.25, h=Math.max(0,.52-r*.75); bits.push(part(new T.SphereGeometry(.125,9,7),GOLD,{tint:METAL,at:[HEAP[0]+Math.cos(a)*r,.11+h,HEAP[1]+Math.sin(a)*r]})); }
  for(let i=0;i<46;i++){ const x=(i-22.5)*4.4+rnd(-1.5,1.5), z=-rnd(76,104), h=rnd()**2*6+1.4, w=rnd(2.4,5.6); bits.push(part(box(w,h,3),0x4A1C52,{at:[x,h/2,z]}),part(box(w+.4,.25,3.3),PINK,{at:[x,h,z]})); if(i%3===0) bits.push(part(cyl(.06,.06,3,6),INK,{at:[x+w*.3,h+1.5,z]})); }
  const solids=mergeGeometries(bits); add(solids,toy({quiet:{value:.22}})); cast(solids); // the parts step back behind the story

  // roads: a thick strip of copper with a black varnish on it; the copper looks out at the edges and catches the sun
  const HALF=1.16, road=(list,lift,kind,more)=>{ const m=add(sweep(list,kind?[[-.99,lift+.100],[-.975,lift+.116],[.975,lift+.116],[.99,lift+.100]]:[[-HALF,0],[-HALF+.02,lift+.07],[-HALF+.07,lift+.10],[HALF-.07,lift+.10],[HALF-.02,lift+.07],[HALF,0]]),lies(kind?4:3,{c:0xFDBC6C,shine:kind?(lift?.40:.42):1,metal:kind?0:1,...more})); m.renderOrder=kind?.2:.3; };
  const old=[R.one,R.two,R.n], head={value:GATE}, hot={value:0}, run={value:new T.Vector2(-9,0)}, freshFrom={value:FORK-2.3}; road(old,0,0); road(old,0,1,{skip:{value:new T.Vector2(FORK-2.4,FORK+3.4)}}); road([R.fresh],-.004,0,{head,from:freshFrom,hot}); road([R.fresh],-.004,1,{head,from:freshFrom,hot,run,skip:{value:new T.Vector2(-9,FORK+3.0)}});
  // the dark line where the copper meets the board, and the plan of the new road on the silkscreen
  const foot=(list,more)=>{ const m=add(sweep(list,[[-1.62,.010],[-1.16,.010],[1.16,.010],[1.62,.010]]),new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{head:{value:1e4},from:{value:-1},plan:{value:0},...more},vertexShader:'attribute vec2 a;varying vec2 u;varying vec3 w;void main(){u=a;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader:frag(`varying vec2 u;varying vec3 w;uniform float head,from,plan;void main(){ if(u.x<from) discard; float v=abs(u.y), e=fwidth(u.y); vec4 c=vec4(.10,.0,.06,.62*pow(1.-smoothstep(1.10,1.60,v),1.6)*(1.-smoothstep(40.,80.,-w.z))); if(u.x>head) c=vec4(1.,.88,.78,plan*.85*(1.-smoothstep(.035,.035+e,abs(v-1.05)))*step(.24,abs(fract(u.x/.9)-.5))); gl_FragColor=c; }`)})); m.renderOrder=0; return m; }; const plan={value:0}; foot(old); foot([R.fresh],{head,from:freshFrom,plan});

  // datacenters with a sign on the roof, a pool of light at the gate and turning fans
  const sign=(text,bg,fg,w,h)=>{ const cv=document.createElement('canvas'); cv.width=512; cv.height=Math.round(512*h/w); const x=cv.getContext('2d'), tx=new T.CanvasTexture(cv); tx.colorSpace=T.SRGBColorSpace; tx.anisotropy=4;
    const draw=()=>{ x.fillStyle=bg; x.fillRect(0,0,cv.width,cv.height); x.strokeStyle=fg; x.lineWidth=16; x.strokeRect(18,18,cv.width-36,cv.height-36); x.fillStyle=fg; x.textAlign='center'; x.textBaseline='middle'; x.font=`700 ${cv.height*.66}px Oswald,"Arial Narrow",sans-serif`; x.fillText(text,cv.width/2,cv.height*.545); tx.needsUpdate=true; }; draw(); document.fonts?.load('700 40px Oswald').then(draw,()=>{}); return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,fog:false})); };
  const pool=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2).translate(0,0,.5), blades=fan(), fans=[];
  const place=(c,o,text,w,h,bg,fg)=>{ const geo=center(o), up=o.h+1.02, posts=mergeGeometries([...[-1,1].flatMap(q=>[part(box(.12,.8,.12),INK,{at:[q*w*.32,o.h+.70,.44]}),part(box(.07,.9,.07),INK,{at:[q*w*.32,o.h+.72,.16],rot:[-.42,0,0]})]),part(box(w+.08,h+.08,.10),INK,{at:[0,up+h/2,.435]}),part(box(w+.14,.07,.18),SILVER,{tint:METAL,at:[0,up+h+.05,.44]})]);
    const m=add(geo,toy({fl:{value:new T.Vector3(.66,STEP(o),c.x)}}),c.x,c.z), p=add(posts,toy(),c.x,c.z), s=sign(text,bg,fg,w,h); s.position.set(c.x,Y+up+h/2,c.z+.50); s.frustumCulled=false; all_.add(s); cast(geo,c.x,c.z); cast(posts,c.x,c.z);
    const l=add(pool,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{a:{value:1}},vertexShader:'varying vec2 u;void main(){u=vec2(position.x*2.,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:frag('varying vec2 u;uniform float a;void main(){ float x=abs(u.x)/(.42+u.y*.58); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(1.-smoothstep(.15,1.,x))*pow(1.-u.y,1.7)*smoothstep(0.,.03,u.y),1.); }')}),c.x,c.z+o.d/2+.06,Y+.135); l.scale.set(o.w*1.25,1,5.2); l.renderOrder=1;
    const f=[-1,1].map(q=>add(blades,toy(),c.x+q*o.w*.24,c.z-.1,Y+o.h+.675)); fans.push(f); return {u:m.material.uniforms,s:s.material.color,l:l.material.uniforms.a}; };
  const dc=DC.map((c,i)=>place(c,i===1?{...BIG,w:5.5,h:5.1}:BIG,c.k,2.3,1.7,'#2B1833','#FFF3E2')), fresh=place(NEW,SMALL,'N+1',2.7,1.4,'#F0357F','#FFF6EA');
  [...DC,NEW].forEach((c,i)=>label('U'+(i+1)+'0',1.7,new T.Matrix4(),c.x-(i<3?3.9:3.0),.018,c.z+(i<3?2.4:2.2)));
  const inkTex=new T.CanvasTexture(atlas), write=()=>{ ink.clearRect(0,0,1024,512); ink.fillStyle='#fff'; ink.textAlign='center'; ink.textBaseline='middle'; ink.font='700 52px "Space Mono",Menlo,monospace'; words.forEach((t,i)=>ink.fillText(t,(i%4)*256+128,Math.floor(i/4)*64+34,244)); inkTex.needsUpdate=true; }; inkTex.anisotropy=8; 
  // the atlas holds 32 words; the reference numbers beyond that stay unprinted
  const kept=prints.filter(q=>q.attributes.uv.getY(3)>=0); write(); document.fonts?.load('700 40px "Space Mono"').then(write,()=>{}); add(mergeGeometries(kept),lies(0,{c:0xFFE9D6,map:inkTex,shine:.3})).renderOrder=1;

  /* the taxis: one geometry, many places */
  const ways=c=>({i:lane(c,.50),o:lane(c,-.50,true)}), a=ways(R.two), b=ways(R.fresh), tracks_=[traffic({...a,fi:b.i,fo:b.o},{every:3,calls:CALLS,fork:FORK,line:R.two.len-4.3}),traffic(ways(R.one),{every:LOOP/5,seed:1,inside:4}),traffic(ways(R.n),{every:LOOP/4,seed:4,inside:5})].flat();
  const MAX=34, cab=taxi(), ia=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4).setUsage(T.DynamicDrawUsage), ib=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4).setUsage(T.DynamicDrawUsage); cab.setAttribute('ia',ia).setAttribute('ib',ib);
  const fleet=new T.InstancedMesh(cab,toy({},true),MAX); fleet.instanceMatrix.setUsage(T.DynamicDrawUsage); fleet.position.y=Y; fleet.frustumCulled=false; all_.add(fleet); const fleetShade=new T.InstancedMesh(cab,dark,MAX); fleetShade.instanceMatrix=fleet.instanceMatrix; fleetShade.position.y=Y; fleetShade.frustumCulled=false; cars.add(fleetShade);
  // under every car: its contact with the road, the light of its lamps in front, the red of its brakes behind
  const under=new T.PlaneGeometry(6.4,2.2).rotateX(-Math.PI/2).translate(1.2,.125,0); under.setAttribute('ia',ia); const glow=new T.InstancedMesh(under,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:'attribute vec4 ia;varying vec2 u;varying vec4 l;varying float z;void main(){u=position.xz;l=ia;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);z=-w.z;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:'varying vec2 u;varying vec4 l;varying float z;void main(){ vec2 d=max(abs(u)-vec2(.66,.27),0.); float s=1.-smoothstep(0.,.26,length(d)); float x=u.x-.75, f=x>0.?exp(-x*.75)*smoothstep(0.,.3,x)*(1.-smoothstep(.10,.42,abs(abs(u.y)-.10)/(.6+x*.35))):0., r=-u.x-.75; float b=r>0.?exp(-r*2.2)*(1.-smoothstep(.2,.9,abs(u.y))):0.; float fog=1.-smoothstep(36.,90.,z)*.8; gl_FragColor=vec4((vec3(1.,.74,.36)*f*.42+vec3(1.,.06,.03)*b*l.x*.85+vec3(1.,.35,.0)*(l.y*step(u.y,0.)+l.z*step(0.,u.y))*(1.-smoothstep(.0,.5,length(vec2(abs(u.x)-.8,abs(u.y)-.5))))*.5)*fog,s*.72*fog); }'}),MAX); glow.instanceMatrix=fleet.instanceMatrix; glow.position.y=Y; glow.frustumCulled=false; glow.renderOrder=1; all_.add(glow);

  /* the digger */
  const D=new T.Group(), dm=toy(), pieces=[], joined=(geo,p,x=0,y=0,z=0)=>{ const m=new T.Mesh(geo,dm), q=new T.Mesh(geo,dark); m.position.set(x,y,z); m.frustumCulled=q.frustumCulled=false; q.matrixAutoUpdate=q.matrixWorldAutoUpdate=false; q.matrixWorld=m.matrixWorld; p.add(m); cars.add(q); return m; };
  joined(tracks(),D); const top=joined(house(),D), boom=joined(mergeGeometries([arm(1.75,.15),joint(.2),part(box(.9,.10,.10),CREAM,{tint:GLOSS,at:[.95,.17,0]})]),top,.75,1.15), stick=joined(mergeGeometries([arm(1.25,.12),joint(.17)]),boom,1.75), scoop=joined(bucket(),stick,1.25), load=joined(mergeGeometries(Array.from({length:13},(_,i)=>part(new T.SphereGeometry(.12,8,6),GOLD,{tint:METAL,at:[.20+(i%4-1.5)*.13,.02+(i%3)*.045,((i*5)%7-3)*.085]}))),scoop);
  const rod=joined(part(cyl(.055,.055,1,10),SILVER,{tint:METAL}),top), sleeve=joined(part(cyl(.085,.085,1,10),INK,{tint:GLOSS}),top), D0=.115; D.scale.setScalar(1.05); all_.add(D);
  // two-bone solve in the plane of the arm: where the wrist of the bucket should be, in front of the slew axis and above the board
  const reach=(r,h,curl)=>{ const x=r/1.05-.75, y=h/1.05-1.15, d=clamp(Math.hypot(x,y),.7,2.97), A=1.75,B=1.25, e=Math.acos(clamp((A*A+d*d-B*B)/(2*A*d),-1,1)), k=Math.acos(clamp((A*A+B*B-d*d)/(2*A*B),-1,1)), u=Math.atan2(y,x)+e; boom.rotation.z=u; stick.rotation.z=k-Math.PI; scoop.rotation.z=curl-(u+k-Math.PI);
    const p=V3(.42,.95,.0), q=V3(.75+Math.cos(u)*.95+Math.sin(u)*.05,1.15+Math.sin(u)*.95-.14,0), w=q.clone().sub(p), l=w.length(); w.normalize(); const Q=new T.Quaternion().setFromUnitVectors(V3(0,1,0),w); for(const [m,at,len] of [[sleeve,.32,.62],[rod,l-.32,.64]]){ m.position.copy(p).addScaledVector(w,at); m.quaternion.copy(Q); m.scale.set(1,len,1); } };
  // what falls from the bucket
  const N=30, dp=new Float32Array(N*3), dg=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(dp,3)), jit=Array.from({length:N},()=>[rnd(-1,1),rnd(0,1),rnd(-1,1)]), soft=document.createElement('canvas'); soft.width=soft.height=32; { const x=soft.getContext('2d'), r=x.createRadialGradient(16,16,0,16,16,16); r.addColorStop(0,'#fff'); r.addColorStop(.55,'rgba(255,255,255,.8)'); r.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=r; x.fillRect(0,0,32,32); } const dot=new T.CanvasTexture(soft);
  const pour=new T.Points(dg,new T.PointsMaterial({map:dot,color:0xFFB84A,size:.24,transparent:true,depthWrite:false,fog:false})); pour.frustumCulled=false; pour.renderOrder=3; all_.add(pour);
  const MOTES=46, mp=new Float32Array(MOTES*3), mg=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(mp,3)), mj=Array.from({length:MOTES},()=>[rnd(-7,5),rnd(.2,6.5),rnd(-20,-4),rnd(0,TAU)]), motes=new T.Points(mg,new T.PointsMaterial({map:dot,color:0xFFD9A0,size:.055,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending,fog:false})); motes.frustumCulled=false; motes.renderOrder=3; all_.add(motes);

  /* shadows: the board keeps a picture of its own, drawn once from many directions (soft sun, open sky); what stands and what moves have a map each */
  const MID=V3(-1,FLOOR,-34), RAYS=[]; for(let i=0;i<48;i++){ const r=.052*Math.sqrt((i+.5)/48), a=i*2.39996; RAYS.push([SUN.clone().add(V3(Math.cos(a)*r,Math.sin(a)*r,0)).normalize(),1,0]); const e=Math.acos(Math.sqrt(1-(i+.5)/48*.97)), q=i*2.39996+1; RAYS.push([V3(Math.sin(e)*Math.cos(q),Math.cos(e),Math.sin(e)*Math.sin(q)).normalize(),0,1]); }
  const flatCam=new T.OrthographicCamera(-1,1,1,-1,0,1), addUp=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:{m:{value:null},M:{value:new T.Matrix4()},ch:{value:new T.Vector2()}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 u;uniform highp sampler2DShadow m;uniform mat4 M;uniform vec2 ch;void main(){ vec4 w=vec4(${REG[0]}.+u.x*${REG[2]}.,${FLOOR}.+.02,${REG[1]}.+u.y*${REG[2]}.,1.); vec3 q=(M*w).xyz*.5+.5; float s=1.-texture(m,vec3(q.xy,q.z-.0006)); gl_FragColor=vec4(ch*s*4./255.,0.,0.); }`}), sheet=new T.Scene(); sheet.add(new T.Mesh(new T.PlaneGeometry(2,2),addUp)); sheet.children[0].frustumCulled=false;
  let base=null, move=null, brush=null, lm=null, ray=0, fresh_=true, moveCam=null, all=false;
  const render=(R_,scene,cam,to,clear=true)=>{ R_.setRenderTarget(to); if(clear) R_.clear(); R_.render(scene,cam); };
  const shade=(R_,rays)=>{ if(!fresh_&&ray>=RAYS.length) return; const was=R_.getRenderTarget(), auto=R_.autoClear, col=R_.getClearColor(new T.Color()), al=R_.getClearAlpha(); R_.autoClear=false; R_.setClearColor(0,0);
    if(!base){ const small=innerWidth<=860; base=one('still',small?1024:2048); const c=sunCam(SUN,MID,34,24); render(R_,still,c,base); U.s0.value=base.depthTexture; U.m0.value.copy(seen(c)); move=one('moving',small?768:1280,small?640:1024); moveCam=sunCam(SUN,V3(-1,FLOOR,-28),13,10.5); U.s1.value=move.depthTexture; U.m1.value.copy(seen(moveCam)); brush=one('brush',small?1024:1536); lm=new T.WebGLRenderTarget(small?1024:2048,small?1024:2048,{depthBuffer:false}); R_.setRenderTarget(lm); R_.clear(); U.lm.value=lm.texture; }
    for(let n=rays;n>0&&ray<RAYS.length;n--,ray++){ const [d,x,y]=RAYS[ray], c=sunCam(d,MID,x?34:44,x?24:44); render(R_,still,c,brush); addUp.uniforms.m.value=brush.depthTexture; addUp.uniforms.M.value.copy(seen(c)); addUp.uniforms.ch.value.set(x,y); render(R_,sheet,flatCam,lm,false); U.lk.value=255/4/Math.ceil((ray+1)/2); if(ray===RAYS.length-1){ brush.dispose(); brush.depthTexture.dispose(); } }
    if(fresh_){ render(R_,cars,moveCam,move); fresh_=false; } R_.setRenderTarget(was); R_.autoClear=auto; R_.setClearColor(col,al); };
  first.onBeforeRender=R_=>shade(R_,all?RAYS.length:8); // the board's own shadows come a few rays with each picture

  /* power as a function of the time in a round, and the angle of the fans that follow it with their own weight */
  const p2=s=>7.4*(1-clamp((s-OUT)/DARK,0,1.08)+clamp((s-BACK)/1.9,0,1.08)), pn=s=>6.6*(clamp((s-WAKE)/1.7,0,1)-clamp((s-SLEEP)/2.6,0,1)), spin=f=>{ const n=LOOP*30, out=new Float32Array(n+1); let v=0,a=0; for(let i=0;i<n*2;i++){ v+=(f((i%n)/30)-v)/30/1.3; if(i>=n) out[i-n]=a; if(i>=n) a+=v*7/30; } const k=Math.round(a/(Math.PI/4))*(Math.PI/4)/(a||1); out[n]=a; return s=>{ const q=s*30, i=Math.min(n-1,Math.floor(q)); return mixed(out[i],out[i+1],q-i)*k; }; };
  const turn=[()=>1,s=>clamp(p2(s)/7,0,1),()=>.9,s=>clamp(pn(s)/6,0,1)].map(spin);
  const Q=new T.Quaternion(), E=new T.Euler(), P=new T.Vector3(), M4=new T.Matrix4(), yawTo=(from,to)=>Math.atan2(-(to[1]-from[1]),to[0]-from[0]);
  const HEADS=[FORK+4.0,FORK+5.8,GATE], REST=-.75;
  function dig(clock){ const s=clock-LAY, i=clamp(Math.floor(s/STROKE),0,STROKES-1), u=clamp(s/STROKE-i,0,1), at=k=>STAND[Math.min(STROKES-1,k)], went=sm(u,.86,1)*(i<STROKES-1?1:0), stand=[0,1].map(k=>mixed(at(i)[k],at(i+1)[k],went)), work=clock<DONE;
    const laid=mixed(HEADS[i],HEADS[i+1],sm(u,.50,.84)), end=R.fresh.pos(HEADS[i+1]-.55), toEnd=yawTo(stand,end), toHeap=yawTo(stand,HEAP), far=Math.hypot(end[0]-stand[0],end[1]-stand[1])-.25, farH=Math.hypot(HEAP[0]-stand[0],HEAP[1]-stand[1])-.15;
    head.value=work?laid:GATE; hot.value=work?keys(clock,[0,.5,LAY+.4,.6]):.95*(1-sm(clock,DONE-.2,DONE+4.5)); plan.value=1-sm(clock,DONE-.6,DONE+.4);
    const slew=keys(u,[0,0,.20,0,.46,1,.86,1,1,0]), r=keys(u,[0,farH,.20,farH,.33,2.3,.47,far,.84,far+.12,1,farH]), h=keys(u,[0,.95,.07,.42,.17,.50,.34,1.75,.48,1.35,.57,1.15,.63,.42,.68,.85,.74,.40,.79,.75,.84,.42,.90,1.3,1,.95]), curl=keys(u,[0,.75,.08,.55,.20,-.45,.46,-.50,.56,.85,.63,.20,1,.75]), rest=sm(clock,DONE+.32,DONE+1.15), ring=(t,hz,k)=>t>0?Math.exp(-t*k)*Math.sin(t*hz*TAU):0, tap=clock>DONE&&clock<DONE+.32?Math.abs(Math.sin((clock-DONE)/.16*Math.PI)):0, settle=.17*ring(clock-DONE-1.05,2.1,3.2); // done: two taps with the bucket, the arm comes down and rocks on its hydraulics
    const idle=Math.sin(clock*1.1)*.012*rest, yaw=mixed(toHeap,toEnd,clock>DONE?1:slew), away=-.62; D.position.set(stand[0],Y+.02+(work?Math.abs(Math.sin(clock*17))*.008:0),stand[1]); D.rotation.y=REST; top.rotation.y=mixed(yaw-REST,away-REST,rest); top.position.y=(work?.012*Math.sin(clock*41):.004*Math.sin(clock*33)*(1-sm(clock,DONE+2,DONE+3.5)))-settle*.12;
    const over=clock>DONE; reach(mixed(over?far+.12:r,2.35,rest),mixed(over?.42+.30*tap:h,.40,rest)+idle-settle,mixed(over?.20:curl,.35,rest)); load.visible=work&&u>.12&&u<.58; load.scale.setScalar(sm(u,.10,.18)*(1-sm(u,.50,.58))+.001);
    const f=work&&u>.47&&u<.70; pour.visible=f; if(f){ const [cx,cz]=[stand[0]+Math.cos(toEnd)*(far+.30),stand[1]-Math.sin(toEnd)*(far+.30)]; jit.forEach((j,n)=>{ const q=(u-.47-j[1]*.09)*STROKE, y=1.0-4.9*q*q*1.2, b=Math.max(0,q-.37); dp[n*3]=cx+j[0]*(.16+b*1.6); dp[n*3+1]=q<0||q>.62?-99:Y+.15+(q<.37?Math.max(0,y):Math.max(0,b*1.6-b*b*7)); dp[n*3+2]=cz+j[2]*(.16+b*1.6); }); dg.attributes.position.needsUpdate=true; } }

  const tick=(clock,still_)=>{ clock=Math.max(0,clock); const s=clock%LOOP, ss=clock%7200; all=!!still_; fresh_=true; U.time.value=ss;
    dig(clock);
    // power: 2 dies from the roof down and comes back from the ground up; N+1 is awake while it is needed
    const two=p2(s), nn=pn(s), off=1-clamp(two/7.4,0,1); dc[1].u.pw.value=two; dc[1].u.dim.value=sm(off,.1,1); // the sign of 2 is the last to go
    { const d=s-OUT; dc[1].u.brown.value=d>-.55&&d<DARK?1-.72*sm(d,-.55,-.45)*(1-sm(d,-.36,-.26))-.80*sm(d,-.16,-.08)*(1-sm(d,.02,.12))-.30*sm(d,.2,.5):1; } // it browns out twice before it goes
    dc[1].u.warn.value=(s>OUT+.5&&s<BACK+.8)?Math.pow(.5+.5*Math.sin((s-OUT-.5)*3.6-1.57),3):0; fresh.u.pw.value=nn; fresh.u.idle.value=1-sm(nn,0,2); run.value.set(clock<DONE?-9:mixed(FORK+1,GATE+1.5,sm(clock,DONE+.15,DONE+1.5)),.10+.75*clamp(nn/6,0,1));
    const lamp=(p,t)=>p>=1?1:p<=0?0:p*(Math.sin(t*61)*Math.sin(t*37)>-.2?1:.25), a2=lamp(clamp(two,0,1),s), an=lamp(clamp(nn-.4,0,1),s); dc.forEach((d,i)=>{ d.l.value=i===1?a2*.95*dc[1].u.brown.value*clamp(two/5,.15,1):.95; }); fresh.l.value=an*1.25; dc[1].s.setRGB(1,1,1).lerp(new T.Color(.13,.06,.16),s>OUT&&s<BACK+2.2?1-lamp(s<BACK?clamp((OUT+DARK+.75-s)/.45,0,1):clamp(two-5,0,1),s):0); fresh.s.setRGB(1,1,1).lerp(new T.Color(.34,.18,.36),1-lamp(clamp(nn-4.6,0,1),s+3));
    fans.forEach((f,i)=>f.forEach((m,j)=>{ m.rotation.y=(j?-1:1)*turn[i](s); }));
    let n=0; const blink=(s*1.5)%1<.55?1:0; for(const c of tracks_) for(const w of [s,s+LOOP]){ const q=(w-c.t0)*30; if(q<0||q>=c.n-1||n>=MAX||w>s&&c.fresh&&clock<LOOP) continue; // on the first round nobody can come from a road that is not there yet
      const i=Math.floor(q), f=q-i, d=c.d, v=j=>mixed(d[i*REC+j],d[(i+1)*REC+j],f), jolt=Math.sin(v(7)*2.1)*.006;
      E.set(0,v(2),0); P.set(v(0),.116+jolt,v(1)); M4.compose(P,Q.setFromEuler(E),ONE); fleet.setMatrixAt(n,M4); const spd=(d[(i+1)*REC+7]-d[i*REC+7])*30; ia.setXYZW(n,v(3),v(4)*blink,v(5)*blink,0); ib.setXYZW(n,v(7)%(TAU*.18*5),spd>.05?v(8)/spd:0,v(6),v(8)*-.055); n++; }
    fleet.count=glow.count=fleetShade.count=n; fleet.instanceMatrix.needsUpdate=ia.needsUpdate=ib.needsUpdate=true;
    mj.forEach((m,i)=>{ mp[i*3]=m[0]+Math.sin(ss*.16+m[3])*1.1; mp[i*3+1]=Y+(m[1]+ss*.10+m[3])%6.6; mp[i*3+2]=m[2]+Math.cos(ss*.12+m[3]*2.)*.9; }); mg.attributes.position.needsUpdate=true; };
  const hail=Math.min(...tracks_.filter(c=>c.gate).map(c=>c.t0+c.n/30).filter(t=>t>GO)); // the first taxi drives into N+1
  return {g,tick,hail,lite:v=>{ U.plain.value=v?1:0; }};
}

/* ---------- the man ---------- */
// His drawing on a plane with a little relief. At rest it is the drawing as it is; for the time of a gesture the free arm becomes two pieces on the same drawing, with the cloth painted in behind it.
const IW=977, IH=2138, BOX=[690,370,287,940], SHO=[850,485], ELB=[890,805], UP0=Math.atan2(320,40), FO0=Math.atan2(370,-40);
const ARM=[[824,427],[850,435],[872,420],[977,500],[977,1262],[875,1250],[847,1263],[812,1286],[786,1290],[777,1281],[780,1260],[798,1230],[801,1200],[801,1157],[796,1212],[785,1229],[769,1236],[758,1228],[765,1200],[774,1162],[779,1145],[798,1115],[819,1096],[829,1062],[831,980],[824,970],[819,950],[816,912],[820,900],[821,875],[820,850],[824,835],[818,815],[816,798],[809,777],[796,735],[784,662],[784,620],[790,555],[804,487],[813,452],[819,437]];
const BODY=`uniform vec4 neck,pose;uniform vec3 more;uniform float H;
  vec3 live(vec3 p){ float h=p.y/H, a=pose.y*smoothstep(.815,.85,h), t=smoothstep(.80,.845,h); vec2 o=vec2(neck.x,.815*H), q=p.xy-o; float r=exp(-q.x*q.x/.0225)*t; q.x+=sin(more.x)*(r*.062+t*.022); q.y-=more.z*(r*.017+t*.008); p.xy=o+vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a)); // the head turns, nods and tilts
    p.y+=pose.x*smoothstep(.50,.74,h); float c=clamp(h/.815,0.,1.2), tool=(1.-smoothstep(-.275,-.235,p.x))*(1.-smoothstep(.55,.62,h)); p.x+=pose.w*mix(c*c,.55*h/.585,tool)+more.y*mix(exp(-pow((h-.50)/.17,2.))-.35*smoothstep(.62,.80,h),0.,tool); p.y-=abs(more.y)*.16*smoothstep(.12,.45,h)*(1.-tool); return p; }`;
export function worker(map,zm,hail,H=1.98){
  const W=H*IW/IH, g=new T.Group(), canvas=draw=>{ const c=document.createElement('canvas'); c.width=BOX[2]; c.height=BOX[3]; const x=c.getContext('2d'); x.translate(-BOX[0],-BOX[1]); draw(x); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; t.anisotropy=8; return t; }, path=(x,p)=>{ x.beginPath(); p.forEach(q=>x.lineTo(...q)); x.closePath(); };
  const img=map.image, armOnly=(x,clip)=>{ x.save(); clip(x); x.clip(); path(x,ARM); x.clip(); x.drawImage(img,0,0); x.restore(); };
  const under=canvas(x=>{ x.drawImage(img,0,0); x.globalCompositeOperation='destination-out'; path(x,ARM); x.fill(); x.lineWidth=2.5; x.stroke(); x.globalCompositeOperation='destination-over'; const s=x.createLinearGradient(752,0,815,0); s.addColorStop(0,'#737f88'); s.addColorStop(.62,'#7f8b93'); s.addColorStop(.86,'#59646e'); s.addColorStop(1,'#3a434c'); x.fillStyle=s; path(x,[[748,1062],[790,1062],[797,1118],[803,1180],[809,1240],[813,1296],[748,1300]]); x.fill();
    armOnly(x,x=>{ x.beginPath(); x.arc(842,482,74,0,TAU); }); x.globalCompositeOperation='source-atop'; x.strokeStyle='rgba(38,58,82,.55)'; x.lineWidth=5; x.beginPath(); x.arc(842,482,73,-.5,2.2); x.stroke(); }); // the shoulder stays when the arm goes up
  const upper=canvas(x=>armOnly(x,x=>{ x.beginPath(); x.rect(600,300,500,ELB[1]-300); x.arc(...ELB,70,0,TAU); })), fore=canvas(x=>armOnly(x,x=>{ x.beginPath(); x.rect(600,ELB[1],500,600); x.arc(ELB[0],ELB[1],70,0,TAU); }));
  const uni={zm:{value:zm},pose:{value:new T.Vector4()},more:{value:new T.Vector3()},neck:{value:new T.Vector4(.067,0,0,0)},H:{value:H},cut:{value:0},under:{value:under},map:{value:map},warm:{value:0}};
  const face=(own,box,order,front)=>{ const nx=own?10:90, ny=own?30:130, geo=new T.PlaneGeometry(1,1,nx,ny), p=geo.attributes.position, u=geo.attributes.uv; for(let i=0;i<p.count;i++) p.setXY(i,box[0]+u.getX(i)*box[2],box[1]+(1-u.getY(i))*box[3]); // corners in pixels of the drawing
    const m=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:!own,depthTest:!front,uniforms:{...uni,own:{value:own||under},piece:{value:own?1:0},A:{value:new T.Matrix3()}},
      vertexShader:`${BODY}varying vec2 u,v;uniform sampler2D zm;uniform mat3 A;void main(){ u=uv; vec2 q=(A*vec3(position.xy,1.)).xy; v=vec2(position.x/${IW}.,1.-position.y/${IH}.); vec3 p=live(vec3((q.x/${IW}.-.5)*${W.toFixed(5)},(1.-q.y/${IH}.)*H,0.)); p.z+=texture2D(zm,v).r*.16; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader:frag(`varying vec2 u,v;uniform sampler2D map,under,own;uniform float cut,warm,piece;void main(){ vec4 c; float e,e2; if(piece>.5){ c=texture2D(own,u); e=texture2D(own,u+vec2(-.017,.0050)).a; e2=texture2D(own,u+vec2(-.007,.0066)).a; } else { c=texture2D(map,v); e=texture2D(map,v+vec2(-.0050,.0022)).a; e2=texture2D(map,v+vec2(-.0020,.0030)).a; } vec2 b=(vec2(v.x*${IW}.,(1.-v.y)*${IH}.)-vec2(${BOX[0]}.,${BOX[1]}.))/vec2(${BOX[2]}.,${BOX[3]}.); vec4 d=texture2D(under,vec2(b.x,1.-b.y)); if(piece<.5&&cut>.5&&b.x>.10&&b.x<1.&&b.y>.01&&b.y<.99) c=d; if(c.a<.01) discard;
        // the sun behind him draws his edge: where the drawing ends towards the light
        float r=c.a*(1.-min(e,e2)); vec3 k=c.rgb*vec3(1.03,.965,.985); k=mix(k,vec3(1.,.58,.27),r*.80)+vec3(1.,.42,.12)*r*.30; k+=c.rgb*vec3(.10,.07,.02)*warm*(1.-smoothstep(.08,.40,v.x)); vec2 g=(v-vec2(.514,.8965))/vec2(.078,.0165); float dark=(1.-piece)*(1.-smoothstep(.02,.09,dot(c.rgb,vec3(.33))))*step(abs(g.x),1.)*step(abs(g.y),1.); k+=dark*(vec3(.30,.05,.12)*smoothstep(-.9,.8,g.y)*.26+vec3(1.,.66,.30)*warm*.75*smoothstep(.13,.07,abs(abs(g.x+.10)-.52))*smoothstep(.34,.20,abs(g.y+.05))*step(.35,fract(g.y*3.2))); // what he looks at is in his glasses
        gl_FragColor=vec4(k,c.a); }`)})); m.frustumCulled=false; m.renderOrder=order; g.add(m); return m; };
  const body=face(null,[0,0,IW,IH],2), armU=face(upper,BOX,1.9), armF=face(fore,BOX,2.1,true);
  // his long shadow on the top of the chip: the same drawing laid down along the light, softer with every step from his feet
  const sh=new T.Mesh(body.geometry,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:uni,vertexShader:`${BODY}varying vec2 v;varying float h;void main(){ v=vec2(position.x/${IW}.,1.-position.y/${IH}.); vec3 p=live(vec3((position.x/${IW}.-.5)*${W.toFixed(5)},v.y*H-.035,0.)); h=p.y; vec4 w=modelMatrix*vec4(p.x+max(0.,p.y)*${(-SUN.x/SUN.y).toFixed(4)},.006,max(-.02,p.y)*${(-SUN.z/SUN.y*.8).toFixed(4)},1.); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader:frag('varying vec2 v;varying float h;uniform sampler2D map;void main(){ float a=0.; for(int i=0;i<5;i++) a+=texture2D(map,v+vec2(float(i)-2.,0.)*(.003+h*.012),1.5+h*3.).a; gl_FragColor=vec4(.012,.0,.02,a/5.*.62*exp(-h*.75)); }')})); sh.frustumCulled=false; sh.renderOrder=1; g.add(sh);
  const turnAt=(p,a,to,kx=1,axis=0)=>{ const c=Math.cos(axis), s=Math.sin(axis), C=Math.cos(axis+a), S=Math.sin(axis+a); // turn about p by a, stretch along the bone, move p to `to`
    const a11=C*kx*c+S*s, a12=C*kx*s-S*c, a21=S*kx*c-C*s, a22=S*kx*s+C*c; return [a11,a12,to[0]-a11*p[0]-a12*p[1],a21,a22,to[1]-a21*p[0]-a22*p[1],0,0,1]; };
  const wipe=(u,uf,hand)=>{ const on=u>.0005||uf>.0005; uni.cut.value=on?1:0; armU.visible=armF.visible=on; if(!on) return;
    const L1=322*.62, L2=372, d=[hand[0]-SHO[0],hand[1]-SHO[1]], l=Math.min(L1+L2-1,Math.hypot(...d)), th=Math.atan2(d[1],d[0])+Math.acos(clamp((L1*L1+l*l-L2*L2)/(2*L1*l),-1,1)), up=th>0?th-TAU:th, e=[SHO[0]+L1*Math.cos(up),SHO[1]+L1*Math.sin(up)]; let fo=Math.atan2(hand[1]-e[1],hand[0]-e[0]); if(fo<0) fo+=TAU;
    const k=mixed(1,.62,u)-.50*Math.sin(Math.PI*u), a=mixed(UP0,up,u), f=mixed(FO0,fo,uf), E=[SHO[0]+322*k*Math.cos(a),SHO[1]+322*k*Math.sin(a)]; armU.material.uniforms.A.value.set(...turnAt(SHO,a-UP0,SHO,k,UP0)); armF.material.uniforms.A.value.set(...turnAt(ELB,f-FO0,E,1-.22*Math.sin(Math.PI*uf),FO0)); };
  // s: time in the round
  const tick=(t,s)=>{ const W0=hail-1.0, u=keys(s,[W0,0,W0+.85,1,W0+1.75,1,W0+2.8,0]), uf=keys(s,[W0+.10,0,W0+.95,1,W0+1.85,1,W0+2.75,0]), sweep=keys(s,[W0+.85,0,W0+1.25,1,W0+1.8,.15]); // the taxi is in: he tips his helmet to it, once
    wipe(u,uf,[mixed(596,706,sweep),mixed(196,176,sweep)-6*Math.sin(Math.PI*clamp(sweep,0,1))]);
    const HIT=OUT+.32, see=keys(s,[HIT,0,HIT+.30,1.22,HIT+.52,.94,HIT+.8,1,W0+2.4,1,W0+3.8,.35,BACK+.5,.35,BACK+.9,1,BACK+4,.9,BACK+5.6,0]), nod=keys(s,[hail+.30,0,hail+.62,.8,hail+1.1,0,BACK+2.6,0,BACK+2.95,.75,BACK+3.6,0]), hip=keys(s,[.6,0,2.6,.7,HIT+.10,.7,HIT+.55,-1.25,HIT+.95,-.85,W0,-.85,W0+3.5,.6,BACK-1,.6,BACK+1.4,-.4,LOOP-4.5,-.4,LOOP-2,0]), grip=keys(s,[HIT+.16,0,HIT+.42,1.15,HIT+.8,1,GO+.6,1,GO+1.8,0]); // the first floors go dark: the head snaps round, the weight follows, he takes a breath and leans on the shovel
    uni.pose.value.set(.017*(.5-.5*Math.cos(TAU*t/3.9))+.014*grip,.030*Math.sin(t*.61)+.055*u-.035*see+.050*nod,.067,.020*Math.sin(t*.47)+.026*hip); uni.more.value.set(-.95*see+.10*Math.sin(t*.33)*(1-see)+.16*u,.030*hip,nod+.30*u*(1-uf*.3)-.5*grip); uni.warm.value=keys(s,[WAKE+.4,0,WAKE+1.6,1,SLEEP,1,SLEEP+2.4,0]); };
  return {g,tick};
}
