# python3 tools/lens/make_cards.py: card artwork for the three areas, written into index.html between <!--art:NAME--> markers. Plain inline SVG, no script needed.
import math, pathlib, random, re
W,H=240,110
svg=lambda n,b:f'<svg class="art" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">{b}</svg>'
g=lambda i,a,b,x2=1,y2=1:f'<defs><linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs><rect width="{W}" height="{H}" fill="url(#{i})"/>'
f1=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')
def engineer():  # services (squares) in one home; pointing at the card draws the link to the second one
    random.seed(4); A,B=(80,30),(160,30); pts=[]
    while len(pts)<20:
        p=(random.uniform(42,198),random.uniform(56,102))
        if all(math.dist(p,q)>13 for q in pts): pts.append(p)
    L=lambda p,h:f'M{f1(h[0])} {f1(h[1])}L{f1(p[0])} {f1(p[1])}'
    one=''.join(L(p,A if p[0]<120 else B) for p in pts)
    two=''.join(f'<path pathLength="1" style="--d:{i*.018:.2f}s" d="{L(p,B if p[0]<120 else A)}"/>' for i,p in enumerate(pts))
    return svg('e',g('ce','#F0357F','#FF8A4C')+f'<path d="{one}" stroke="#fff" stroke-opacity=".75" fill="none"/><g class="draw" stroke="#FFE25C" stroke-width="1.4" fill="none">{two}</g><path fill="#1B1712" d="'+''.join(f'M{f1(x-2.6)} {f1(y-2.6)}h5.2v5.2h-5.2z' for x,y in pts)+'"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="10" fill="#FBF4E1" stroke="#1B1712" stroke-width="2"/><circle cx="{x}" cy="{y}" r="3.6" fill="#F0357F"/>' for x,y in (A,B)))
def researcher():  # ridge lines of a loss surface and a real gradient descent on it
    F=lambda x,z:.055*x*x+.018*z*z+.30*math.cos(x*1.7+.6)*math.cos(z*1.5)+.07*math.sin(x*3.1)
    P=lambda x,z:(120+x*(26+3.2*(z+3)), 34+(z+3)*11.5-F(x,z)*(24+2*(z+3)))
    rows=''
    for j in range(17):
        z=-3+j*.5; c=[P(-7+i*.25,z) for i in range(57)]; t=min(1,j/12)
        rows+=f'<path fill="#{int(255):02x}{int(196-58*t):02x}{int(120-70*t):02x}" d="M'+'L'.join(f'{f1(x)} {f1(y)}' for x,y in c)+f'V130H-60z"/>'
    def run(x,z):
        o=[]
        for _ in range(90):
            o.append(P(x,z)); h=1e-3; gx=(F(x+h,z)-F(x-h,z))/(2*h); gz=(F(x,z+h)-F(x,z-h))/(2*h); x-=gx*.22; z-=gz*.22
        return o
    # the start whose path travels furthest sideways while staying in the part a phone shows
    runs=[run(a*.1,b*.1) for a in range(-34,35) for b in range(-28,0)]; ok=[q for q in runs if all(56<u<184 and 14<v<96 for u,v in q) and q[-1][1]-q[0][1]>22]
    path=max(ok,key=lambda q:max(u for u,_ in q)-min(u for u,_ in q))
    d='M'+'L'.join(f'{f1(a)} {f1(b-2)}' for a,b in path); e=path[-1]; s=path[0]
    print('descent',s,e)
    return svg('r',g('cr','#FFF0DC','#FFB15E',0,1)+f'<g stroke="#8F2F0C" stroke-width=".9" stroke-linejoin="round">{rows}</g><path d="{d}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="path" pathLength="1"/><path d="{d}" fill="none" stroke="#F0357F" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" class="path" pathLength="1"/><circle cx="{f1(s[0])}" cy="{f1(s[1]-2)}" r="3.4" fill="#1B1712"/><circle class="end" cx="{f1(e[0])}" cy="{f1(e[1]-2)}" r="5.5" fill="#F0357F" stroke="#1B1712" stroke-width="2"/>')
def powerlifter():  # a loaded bar in front of a sunrise; pointing at the card pulls it, and the bar bends
    pl=''.join(f'<rect x="{x}" y="{y}" width="8" height="{h}" rx="2.5"/>' for x,y,h in [(78,34,60),(69,34,60),(60,34,60),(51,34,60)]); pr=''.join(f'<rect x="{x}" y="34" width="8" height="60" rx="2.5"/>' for x in (154,163,172,181))
    return svg('p',g('cp','#FF4F8B','#FF9A3D',0,1)+'<circle cx="120" cy="66" r="42" fill="#FFD27A"/><circle cx="120" cy="66" r="30" fill="#FFE9B0"/><path d="M0 96H240V110H0z" fill="#7A2217"/><path d="M0 96H240" stroke="#1B1712" stroke-width="2"/>'
      f'<g class="lift"><path class="bar" d="M38 64Q120 64 202 64" fill="none" stroke="#1B1712" stroke-width="5" stroke-linecap="round"/><g fill="#D92B2B" stroke="#1B1712" stroke-width="2">{pl}{pr}</g><g fill="#FBF4E1" stroke="#1B1712" stroke-width="1.6"><rect x="87.5" y="59" width="5" height="10"/><rect x="147.5" y="59" width="5" height="10"/><rect x="44" y="59" width="6" height="10"/><rect x="190" y="59" width="6" height="10"/></g></g>')
p=str(pathlib.Path(__file__).resolve().parents[2]/'index.html'); s=open(p).read()
for n,fn in (('engineer',engineer),('researcher',researcher),('powerlifter',powerlifter)):
    s,k=re.subn(rf'<!--art:{n}-->.*?<!--/art-->',lambda m:f'<!--art:{n}-->{fn()}<!--/art-->',s,flags=re.S); assert k==1,n
open(p,'w').write(s)
