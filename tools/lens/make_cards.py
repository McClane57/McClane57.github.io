# python3 tools/lens/make_cards.py: card artwork for the three areas, written into index.html between <!--art:NAME--> markers. Plain inline SVG with CSS keyframes, no script needed for the picture.
# Each picture plays one small moment: an element carries --in (site.js puts `play` on the card when it is pointed at, focused or its lens is) and, where the end is not the resting picture, --out (`bye`, when the pointer has left).
import math, pathlib, random, re
W,H=240,110
svg=lambda n,b:f'<svg class="art" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">{b}</svg>'
g=lambda i,a,b,x2=1,y2=1:f'<defs><linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs><rect width="{W}" height="{H}" fill="url(#{i})"/>'
f1=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')
f2=lambda v:(f'{v:.2f}'.rstrip('0').rstrip('.') or '0').replace('-0.','-.').replace('0.','.',1) if abs(v)<1 else f'{v:.2f}'.rstrip('0').rstrip('.')
clamp=lambda x,a=0,b=1:min(b,max(a,x))
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(clamp((x-a)/(b-a)))
def keys(name,f,n=16,at=None):  # @keyframes sampled from a function of 0..1
    at=at or [k/n for k in range(n+1)]; rows=[(u,f(u)) for u in at]; keep=[q for i,q in enumerate(rows) if not(0<i<len(rows)-1 and rows[i-1][1]==q[1]==rows[i+1][1])]
    return f'@keyframes {name}{{'+''.join(f'{f1(u*100)}%{{{v}}}' for u,v in keep)+'}'
tr=lambda x,y,a=0,sx=1,sy=1:f'transform:translate({f1(x)}px,{f1(y)}px)'+(f' rotate({f1(a)}deg)' if abs(a)>.04 else ' rotate(0deg)')+(f' scale({f2(sx)},{f2(sy)})' if (sx,sy)!=(1,1) else '')
play=lambda i,o='':f'style="--in:{i}'+(f';--out:{o}' if o else '')+'" data-m '
gnome=lambda hat,ski='':f'<path d="M-2.6 0L-2.2-4.6H2.2L2.6 0Z" fill="{hat}" stroke="#1B1712" stroke-width=".9"/><path d="M-2.4-4.8Q0 1 2.4-4.8Z" fill="#FFF6EA"/><circle cy="-5.4" r="1" fill="#F7A98A"/><path d="M-3-5.6Q0-7 3-5.6L.9-12.6Z" fill="{hat}" stroke="#1B1712" stroke-width=".9" stroke-linejoin="round"/>{ski}'
def along(pts,r=5):  # a polyline with rounded corners, as a function of 0..1 of its length: x, y, heading
    P=[pts[0]]
    for a,b,c in zip(pts,pts[1:],pts[2:]):
        for q,(m,n) in ((r,(a,b)),): d=math.dist(a,b); e=math.dist(b,c); A=(b[0]+(a[0]-b[0])*r/d,b[1]+(a[1]-b[1])*r/d); C=(b[0]+(c[0]-b[0])*r/e,b[1]+(c[1]-b[1])*r/e)
        P+=[tuple((1-t)**2*A[i]+2*t*(1-t)*b[i]+t*t*C[i] for i in (0,1)) for t in (0,.25,.5,.75,1)]
    P.append(pts[-1]); L=[0]
    for a,b in zip(P,P[1:]): L.append(L[-1]+math.dist(a,b))
    H=[0]
    for a,b in zip(P,P[1:]): h=math.degrees(math.atan2(b[1]-a[1],b[0]-a[0])); H.append(h if len(H)<2 else h-360*round((h-H[-1])/360))
    def f(u):
        s=clamp(u)*L[-1]; k=next((i for i in range(1,len(L)) if L[i]>=s-1e-9),len(L)-1); t=(s-L[k-1])/((L[k]-L[k-1]) or 1); a,b=P[k-1],P[k]; q=lambda s_:next((H[i] for i in range(1,len(L)) if L[i]>=s_-1e-9),H[-1])
        return a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(q(max(0,s-2))+q(min(L[-1],s+2)))/2
    return f
def engineer():  # a circuit board with three datacenters; the road to N+1 is laid, a taxi turns into it, the new building lights up floor by floor and the foreman jumps
    T=3.0; thin=''.join(f'<path d="{d}"/>' for k in range(4) for d in (f'M0 {92+k*4}H{34-k*1.6:g}L{46-k*1.6:g} {104+k*4}V112',f'M240 {70+k*4}H{206+k*1.6:g}L{190+k*1.6:g} {86+k*4}V112',f'M{98+k*4} 0V{8-k*1.6:g}L{110+k*4} {20-k*1.6:g}V26'))
    road=lambda d,e='':f'<path {e}d="{d}" stroke="#F2B23C" stroke-width="11"/><path {e}d="{d}" stroke="#2B1833" stroke-width="7.6"/>'
    dash=lambda d,e='':f'<path {e}d="{d}" stroke="#FFF3E2" stroke-width="1" stroke-dasharray="4 4"/>'
    def dc(x,y,w,h,c,t,lit=''): # pins, body, lamps, roof
        return f'<path d="M{x-4} {y+6}h{w+8}M{x-4} {y+12}h{w+8}M{x-4} {y+18}h{w+8}" stroke="#F2B23C" stroke-width="2.6"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2.5" fill="{c}" stroke="#1B1712" stroke-width="1.6"/>'+''.join((f'<path d="M{x+5} {f1(y+7+r*5)}h{w-10}" stroke="#0A6B61" stroke-width="2" stroke-dasharray="4 2.2"/>' if lit else '')+f'<path {lit(r) if lit else ""}d="M{x+5} {f1(y+7+r*5)}h{w-10}" stroke="#FFE27A" stroke-width="2" stroke-dasharray="4 2.2"/>' for r in range(int((h-8)//5)))+(t or '')
    taxi=lambda x,y,a=0,e='':f'<g {e}transform="translate({x} {y}) rotate({a})"><path d="M5 -2.4L15 -6V6L5 2.4Z" fill="#FFF0B0" opacity=".28"/><rect x="-5.5" y="-3.2" width="11" height="6.4" rx="2" fill="#FFC414" stroke="#1B1712" stroke-width="1.3"/><rect x="-2" y="-2.2" width="3.4" height="4.4" fill="#1B2340"/></g>'
    main='M142 112V66L164 44V30'; new='M142 112V84L126 68H99'
    way=along([(142,98),(142,84),(126,68),(104,68)],5); up=along([(153,55),(164,44),(164,20)],4)
    go=lambda u:sm(.34,.80,u); drive=lambda p,g:(lambda u:(lambda q:tr(q[0],q[1],q[2]))(p(g(u))))
    lay=lambda u:f'stroke-dashoffset:{f2(1-sm(.03,.44,u))}'; hop=lambda u:-7*max(0,math.sin(math.pi*(u-.78)/.11)) if .78<u<.89 else -3.5*max(0,math.sin(math.pi*(u-.89)/.07)) if .89<u<.96 else 0
    css='<style>'+keys('e-lay',lay,12)+keys('e-un',lambda u:f'stroke-dashoffset:{f2(sm(.35,1,u))}',8)+keys('e-hot',lambda u:f'stroke-dashoffset:{f2(.07-sm(.03,.44,u)*1.0)};opacity:{f1(sm(0,.05,u)*(1-sm(.42,.5,u)))}',14)+keys('e-taxi',drive(way,go),26)+keys('e-back',drive(way,lambda u:1-sm(0,.72,u)),14)+keys('e-up',drive(up,lambda u:sm(.02,.42,u)),14)+keys('e-down',drive(up,lambda u:1-sm(.1,.9,u)),10)+keys('e-hop',lambda u:f'transform:translate(114px,{f1(98+hop(u))}px) scale({f2(1.45*(1+.012*abs(hop(u))))},{f2(1.45*(1-(.14 if .74<u<.78 or .96<u<.98 else 0)))})',50)+'@keyframes e-on{from{opacity:0}40%{opacity:1}55%{opacity:.3}to{opacity:1}}@keyframes e-off{from{opacity:1}to{opacity:0}}@keyframes e-sign{0%{transform:scale(1)}40%{transform:scale(1.16,.94)}70%{transform:scale(.97,1.04)}to{transform:scale(1)}}</style>'
    sign=f'<g {play(f"e-sign .5s {T*.80:.2f}s ease-out both")}class="o" ><rect x="58" y="32" width="38" height="17" rx="1.5" fill="#F0357F" stroke="#1B1712" stroke-width="1.6"/><text x="77" y="45.2" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="13" fill="#FFF6EA">N+1</text></g>'
    lit=lambda r:play(f'e-on .28s {T*.80+(3-r)*.13:.2f}s both','e-off .3s both')+'class="lamp" '
    e=play(f'e-lay {T}s linear both','e-un .9s linear both')+'class="new" pathLength="1" '
    return svg('e',css+g('ce','#E0317F','#F0506A')+f'<g stroke="#FF9DB8" stroke-width="1.2" fill="none">{thin}</g><g fill="none" stroke-linejoin="round">{road("M30 112V80L14 64V30")}<g>{road(new,e)}<path {play(f"e-hot {T}s linear both")}class="hot" pathLength="1" d="{new}" stroke="#FFE9B0" stroke-width="7" stroke-dasharray=".07 2"/></g>{road(main)}{dash(main)}</g>'+taxi(153,55,-45,play(f'e-up {T}s linear both','e-down .9s linear both'))+dc(2,8,28,24,'#3B1C58','')+dc(150,8,28,24,'#3B1C58','')+dc(196,14,28,24,'#3B1C58','')+dc(58,52,38,30,'#12B5A0',sign,lit)+f'<g {play(f"e-hop {T}s linear both")}transform="translate(114 98) scale(1.45)">{gnome("#FFC21A")}</g>'+taxi(142,98,-90,play(f'e-taxi {T}s linear both','e-back .9s linear both')))
def researcher():  # riders on a mountain, each to his own low point at his own pace; every arrival moves the shared pink point at once, a quarter of the way down
    T=3.4; ride=lambda x1,y1,n,a,x0=121,y0=26:[(x0+(x1-x0)*math.sin(u*math.pi/2)+a*math.sin(2*math.pi*n*u)*(.35+u)*math.sin(math.pi*min(1,u)),y0+(y1-y0)*u**1.25) for u in (k/40 for k in range(41))]
    line=lambda P:'M'+'L'.join(f'{f1(x)} {f1(y)}' for x,y in P)
    men=[(68,86,3,4,'#FFC21A',.66),(91,97,2,5,'#8A3DF0',.93),(146,98,3,4,'#FF6A13',.54),(172,84,2,5,'#1E8FE6',.79)]; HOME,GO=.13,.15  # the share of the moment when they are up again, and when they start
    lines=''.join(f'<path d="M0 {y+d}Q120 {y-d} 240 {y+d}"/>' for y,d in [(34,-4),(43,-3),(52,-2),(62,0),(73,2),(85,4),(98,6)])
    css=tracks=dots=''; P0=ride(119,88,1,2)
    def on(P):  # uniform in length, as the stroke is
        L=[0]
        for a,b in zip(P,P[1:]): L.append(L[-1]+math.dist(a,b))
        def f(u):
            s_=clamp(u)*L[-1]; k=next((i for i in range(1,len(L)) if L[i]>=s_-1e-9),len(L)-1); t=(s_-L[k-1])/((L[k]-L[k-1]) or 1); return P[k-1][0]+(P[k][0]-P[k-1][0])*t,P[k-1][1]+(P[k][1]-P[k-1][1])*t
        return f
    gone=lambda u:sm(0,.09,u)
    for i,(x,y,n,a,c,end) in enumerate(men):
        q=on(ride(x,y,n,a)); s_=lambda u,end=end:(lambda t:t**1.45*(1.25-.25*t) if t<1 else 1)(clamp((u-GO-.012*i)/(end-GO-.012*i)))
        def man(u,q=q,s_=s_,x=x,y=y):
            if u<HOME: t=sm(0,1,u/HOME); X,Y=x+(121+(i-1.5)*3-x)*t,y+(26-y)*t-26*math.sin(math.pi*t); return tr(X,Y,(-14 if x>121 else 14)*math.sin(math.pi*t),1.05,1.05)
            k=s_(u); X,Y=q(k); b=(1-sm(0,.06,k))*(i-1.5)*3; dx=q(min(1,k+.03))[0]-q(max(0,k-.03))[0]; return tr(X+b,Y,clamp(dx*3.2,-24,24)*(1-sm(.94,1,k)),1.05,1.05)
        css+=keys(f'r-m{i}',man,34)+keys(f'r-t{i}',lambda u:f'stroke-dashoffset:{f2(gone(u) if u<HOME else 1-s_(u))};stroke-opacity:{f1(1-gone(u) if u<HOME else 1)}',24)
        tracks+=f'<path {play(f"r-t{i} {T}s linear both")}class="ride" pathLength="1" stroke="{c}" stroke-width="2.4" d="{line(ride(x,y,n,a))}"/>'; dots+=f'<g {play(f"r-m{i} {T}s linear both")}transform="translate({x} {y}) scale(1.05)">{gnome(c)}<path d="M-5 .6H4.4L6 -.6" fill="none" stroke="#1B1712" stroke-width="1.1" stroke-linecap="round"/></g>'
    pace=lambda u:sum(.25*sm(m[5]+.01,m[5]+.065,u) for m in men); q0=on(P0); hit=lambda u:sum(max(0,math.sin(math.pi*clamp((u-m[5])/.08))) for m in men)
    at=sorted({k/20 for k in range(21)}|{round(m[5]+d,3) for m in men for d in (.01,.03,.05,.065,.08)}-{x for x in ()}); at=[u for u in at if u<=1]
    css+=keys('r-p',lambda u:(lambda k:tr(*q0(k),0,1+.42*hit(u),1+.42*hit(u)))(1-gone(u) if u<HOME else pace(u)),at=at)+keys('r-l',lambda u:f'stroke-dashoffset:{f2(gone(u) if u<HOME else 1-pace(u))}',at=at)
    return svg('r',f'<style>{css}</style>'+g('cr','#FF6FA8','#FFB05E')+'<circle cx="196" cy="20" r="11" fill="#FFE9B0"/><path fill="#FFF3E6" d="M0 46L18 34 30 40 52 20 66 30 84 18 104 27 121 12 140 25 158 17 176 31 196 21 214 35 228 30 240 40V110H0z"/><path fill="#F3B7CC" d="M121 12L140 25 158 17 176 31 196 21 214 35 228 30 240 40V60Q170 44 128 30z" opacity=".75"/>'
      f'<g stroke="#B5436B" stroke-opacity=".32" fill="none">{lines}</g><g fill="none" stroke-linecap="round" stroke-linejoin="round">{tracks}<path {play(f"r-l {T}s linear both")}class="ride" pathLength="1" stroke="#F0357F" stroke-width="5" d="{line(P0)}"/></g><g {play(f"r-p {T}s linear both")}transform="translate(119 88)"><circle r="7" fill="#FBF4E1" stroke="#F0357F" stroke-width="4"/></g>{dots}')
def powerlifter():  # a sumo deadlift against the sunrise, seen from the front at true scale (1 px = 7.5 mm): the bar bends before the plates leave the floor, sticks at the knee, and the view rises with it
    UP,DN=2.7,1.35; FLOOR=96; mix=lambda a,b,u:a+(b-a)*u
    def pose(h,flex,brace=0): # h: 0 floor .. 1 lockout; flex: how far the bar bends in px; all heights above the floor
        bar=32+72*h; hand=bar+flex; hip=(mix(11,8,h),mix(70-3*brace,121,h)+flex*.6); knee=(mix(33,20,sm(.1,.9,h)),mix(51,65,sm(0,.7,h))); foot=(26,7); sh=hand+82; return bar,hand,hip,knee,foot,sh
    seg=lambda a,b,L:(lambda dx,dy:(120-a[0],FLOOR-a[1],math.degrees(math.atan2(dx,-dy))+0,1,math.hypot(dx,dy)/L))(-(b[0]-a[0]),-(b[1]-a[1]))
    def rise(u): # height and bend over the pull
        t=u*UP; brace=sm(.05,.35,t)*(1-sm(.5,.8,t)); k=clamp((t-.72)/1.35); h=clamp(k-.17*math.sin(2*math.pi*k)*(.6 if k<.5 else 1)); h=h*h*(3-2*h)*.35+h*.65; w=t-2.07; ring=(-2.2*math.exp(-6*w)*math.sin(19*w)) if w>0 else 0; flex=5.5*sm(.35,.72,t)*(1-.45*sm(1.7,2.1,t))+ring; return h,flex,brace
    def fall(u): t=u*DN; k=clamp(t/.95); h=1-(k*k*(1.5-.5*k)); w=t-.95; b=(3.2*abs(math.sin(9*w))*math.exp(-6.5*w)) if w>0 else 0; return h+b/72,3*(1-sm(.9,1.05,t)),0
    cam=lambda h:74*sm(0,.92,h) # inside the frame of the whole man, 2/3 of the size
    parts={'torso':lambda p:(120,FLOOR-p[2][1],0,1,(p[5]-p[2][1])/68),'thigh':lambda p:seg(p[3],p[2],56),'shin':lambda p:seg(p[4],p[3],56),'arm':lambda p:(0,FLOOR-p[1]),'head':lambda p:(120,FLOOR-p[5]),'rod':lambda p:(88,FLOOR-p[0],-math.degrees(math.atan2(p[1]-p[0],23))),'plate':lambda p:(74,FLOOR-p[0],-math.degrees(math.atan2(p[1]-p[0],23))*.28)}
    css=''.join(keys(f'p-{n}{w}',lambda u:tr(*f(pose(*fn(u)))),k) for w,fn,k in (('u',rise,27),('d',fall,18)) for n,f in parts.items())+keys('p-camu',lambda u:tr(0,cam(rise(u)[0])),18)+keys('p-camd',lambda u:tr(0,cam(fall(u)[0])),14)
    puff=lambda x,d:f'<circle {play("none",f"p-puff .8s .9s both")}class="puff" cx="{x}" cy="93" r="{d}" fill="#FFE3C4"/>'
    css+='@keyframes p-puff{from{opacity:0;transform:translateY(0) scale(.2)}20%{opacity:.75}to{opacity:0;transform:translateY(-7px) scale(1.7)}}@keyframes p-sun{0%{transform:scale(1)}45%{transform:scale(.97)}78%{transform:scale(1.10)}to{transform:scale(1.05)}}@keyframes p-sund{from{transform:scale(1.05)}to{transform:scale(1)}}'
    end=pose(*rise(1)); css+=''.join(f'html:not(.motion) .pl-{n}{{{tr(*f(end))}}}' for n,f in parts.items())+f'html:not(.motion) .pl-cam{{{tr(0,cam(1))}}}' # without motion the card shows the lift done
    m=lambda n:play(f'p-{n}u {UP}s linear both',f'p-{n}d {DN}s linear both'); p0=pose(0,0); stat=lambda n:(lambda v:f'class="pl-{n}" transform="translate({f1(v[0])} {f1(v[1])})'+(f' rotate({f1(v[2])})' if len(v)>2 else '')+(f' scale({f2(v[3])} {f2(v[4])})' if len(v)>3 else '')+'"')(parts[n](p0)); K='stroke="#1B1712" stroke-width="1.6" stroke-linejoin="round"'
    side=(f'<g {m("thigh")}{stat("thigh")}><path d="M-9.5 1Q-11 -30 -9 -58H9.5Q11.5 -28 8.5 1Q0 7 -9.5 1Z" fill="#E98A66" {K}/><path d="M-10.6 -20Q-11 -40 -9 -60H9.5Q11 -40 10.4 -20Q0 -16 -10.6 -20Z" fill="#22183F" {K}/></g>'
      f'<g {m("shin")}{stat("shin")}><path d="M-6 0Q-10.5 -28 -8 -54Q0 -60 8 -54Q9.5 -28 6 0Z" fill="#E98A66" {K}/><path d="M-6 1Q-10.4 -24 -8.4 -44H8.4Q9.4 -24 6 1Z" fill="#FBF4E1" {K}/><path d="M-8.7 -39H8.7M-9 -34.5H9" stroke="#F0357F" stroke-width="2"/></g><path d="M84.5 96V92Q87 86.5 94 86.5H100Q102.5 90 102 96Z" fill="#C42848" {K}/>')
    half=(f'<g {m("plate")}{stat("plate")}><path d="M-36 0H13" stroke="#1B1712" stroke-width="5" stroke-linecap="round"/><g fill="#453D39" stroke="#1B1712" stroke-width="2">'+''.join(f'<rect x="{x}" y="-30" width="8" height="60" rx="2.5"/>' for x in (4,-5,-14,-23))+'</g><g fill="#FBF4E1" stroke="#1B1712" stroke-width="1.6"><rect x="12.5" y="-5" width="5" height="10"/><rect x="-30" y="-5" width="6" height="10"/></g></g>'
      f'<g {m("rod")}{stat("rod")}><path d="M0 0H24" stroke="#1B1712" stroke-width="5" stroke-linecap="round"/></g>')
    arms=f'<g {m("arm")}{stat("arm")}><path d="M109 0H131" stroke="#1B1712" stroke-width="5"/>'+''.join(f'<path d="M{x-4.6} -1Q{x-6.4} -40 {x-7} -84H{x+7}Q{x+6.4} -40 {x+4.6} -1Z" fill="#E98A66" {K}/><rect x="{x-5.2}" y="-6.5" width="10.4" height="11" rx="4.5" fill="#F6E9DC" {K}/><path d="M{x-2} -5V3M{x+1.4} -5V3" stroke="#1B1712" stroke-width=".9"/>' for x in (109,131))+'</g>'
    torso=f'<g {m("torso")}{stat("torso")}><path d="M-15 6Q-19 -30 -24 -72H24Q19 -30 15 6Z" fill="#C42848" {K}/><path d="M-15 7L-16.6 -6H16.6L15 7Z" fill="#1B1712"/><path d="M-15.5 5H15.5Q19 14 17 22Q8 25 0 17Q-8 25 -17 22Q-19 14 -15.5 5Z" fill="#22183F" {K}/><rect x="-5" y="-5" width="10" height="11" rx="1.5" fill="none" stroke="#F2B23C" stroke-width="1.8"/></g>'
    head=f'<g {m("head")}{stat("head")}><path d="M-7 -8H7L9 3H-9Z" fill="#D87955" {K}/><path d="M-10 -19Q-10 -32 0 -32Q10 -32 10 -19Q10 -5 0 -4Q-10 -5 -10 -19Z" fill="#E98A66" {K}/><path d="M-10 -17Q-9.4 -5 0 -4Q9.4 -5 10 -17Q7 -12.5 0 -13Q-7 -12.5 -10 -17Z" fill="#B9793C"/><path d="M-3 -9.4H3" stroke="#1B1712" stroke-width="1.2"/><path d="M-10.4 -21Q-12 -34 0 -35Q12 -34 10.4 -21Q8 -27 0 -27Q-8 -27 -10.4 -21Z" fill="#E2AE57" {K}/><path d="M-10.5 -22H10.5L9.4 -16.4H2L0 -20L-2 -16.4H-9.4Z" fill="#1B1712"/></g>'
    both=lambda b:f'{b}<g transform="matrix(-1 0 0 1 240 0)">{b}</g>'
    return svg('p',f'<style>{css}</style>'+g('cp','#FF4F8B','#FF9A3D',0,1)+f'<g {play(f"p-sun {UP}s ease-in-out both",f"p-sund {DN}s ease-in-out both")}class="o"><circle cx="120" cy="60" r="46" fill="#FFD27A"/><circle cx="120" cy="60" r="33" fill="#FFE9B0"/></g><g transform="translate(46.8 37.4) scale(.61)"><g class="pl-cam" {play(f"p-camu {UP}s linear both",f"p-camd {DN}s linear both")}><path d="M-90 96H330V230H-90z" fill="#7A2217"/><path d="M-90 96H330" stroke="#1B1712" stroke-width="2"/>{torso}{head}{both(side)}{both(half)}{arms}{both(puff(62,5)+puff(48,4)+puff(80,3.4))}</g></g>')
p=str(pathlib.Path(__file__).resolve().parents[2]/'index.html'); s=open(p).read()
for n,fn in (('engineer',engineer),('researcher',researcher),('powerlifter',powerlifter)):
    s,k=re.subn(rf'<!--art:{n}-->.*?<!--/art-->',lambda m:f'<!--art:{n}-->{fn()}<!--/art-->',s,flags=re.S); assert k==1,n
open(p,'w').write(s)
