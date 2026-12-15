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
def researcher():  # asynchronous workers (dials, each at its own pace) around one shared x (the bars); pointing at the card runs the dials and sends their updates
    X=[.5,-.35,0,.95,0,0,-.75,0,1,0,0,.6,0,-.3]; x0=lambda j:120+(j-6.5)*8; base=36
    dials=[(66,84,11.5,.62,1.1),(93,91,9,.30,1.9),(120,83,12.5,.85,.8),(148,92,8.5,.15,2.6),(175,83,11,.45,1.5)]; to=[(0,3),(1,6),(8,),(11,),(11,13)]
    bars=''.join(f'<rect x="{f1(x0(j)-2.7)}" y="{f1(base-22*v if v>0 else base)}" width="5.4" height="{f1(22*abs(v))}" fill="{'#F0357F' if v>0 else '#1B1712'}"/>' if v else f'<rect x="{f1(x0(j)-2.7)}" y="{base-1.5}" width="5.4" height="3" fill="#FBF4E1"/>' for j,v in enumerate(X))
    thread=lambda d,j:f'M{d[0]} {f1(d[1]-d[2])}Q{d[0]} 56 {f1(x0(j))} {base+(2 if X[j]>=0 else 22*-X[j]+2):.0f}'
    th=''.join(thread(d,j) for d,t in zip(dials,to) for j in t)
    dr=''.join(f'<path pathLength="1" style="--d:{.1+d[4]*.22:.2f}s" d="{thread(d,j)}"/>' for d,t in zip(dials,to) for j in t)
    def dial(x,y,r,k,t):
        a=2*math.pi*k; R=r-2.4; ex,ey=x+R*math.sin(a),y-R*math.cos(a)
        return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FBF4E1" stroke="#1B1712" stroke-width="2"/><g class="hand" style="--t:{t}s;transform-origin:{x}px {y}px"><path fill="#F0357F" d="M{x} {y}V{f1(y-R)}A{f1(R)} {f1(R)} 0 {int(k>.5)} 1 {f1(ex)} {f1(ey)}z"/>'
          f'<path stroke="#1B1712" stroke-width="2" stroke-linecap="round" d="M{x} {y}L{f1(ex)} {f1(ey)}"/></g>')
    return svg('r',g('cr','#FFE3C2','#FF9A4D',0,1)+f'<path d="{th}" stroke="#8F2F0C" stroke-opacity=".55" fill="none"/><g class="draw" stroke="#F0357F" stroke-width="2" fill="none">{dr}</g><path d="M60 {base}H180" stroke="#1B1712" stroke-width="1.2"/>{bars}'+''.join(dial(*d) for d in dials))
def powerlifter():  # a loaded bar in front of a sunrise; pointing at the card pulls it, and the bar bends
    pl=''.join(f'<rect x="{x}" y="{y}" width="8" height="{h}" rx="2.5"/>' for x,y,h in [(78,34,60),(69,34,60),(60,34,60),(51,34,60)]); pr=''.join(f'<rect x="{x}" y="34" width="8" height="60" rx="2.5"/>' for x in (154,163,172,181))
    return svg('p',g('cp','#FF4F8B','#FF9A3D',0,1)+'<circle cx="120" cy="66" r="42" fill="#FFD27A"/><circle cx="120" cy="66" r="30" fill="#FFE9B0"/><path d="M0 96H240V110H0z" fill="#7A2217"/><path d="M0 96H240" stroke="#1B1712" stroke-width="2"/>'
      f'<g class="lift"><path class="bar" d="M38 64Q120 64 202 64" fill="none" stroke="#1B1712" stroke-width="5" stroke-linecap="round"/><g fill="#D92B2B" stroke="#1B1712" stroke-width="2">{pl}{pr}</g><g fill="#FBF4E1" stroke="#1B1712" stroke-width="1.6"><rect x="87.5" y="59" width="5" height="10"/><rect x="147.5" y="59" width="5" height="10"/><rect x="44" y="59" width="6" height="10"/><rect x="190" y="59" width="6" height="10"/></g></g>')
p=str(pathlib.Path(__file__).resolve().parents[2]/'index.html'); s=open(p).read()
for n,fn in (('engineer',engineer),('researcher',researcher),('powerlifter',powerlifter)):
    s,k=re.subn(rf'<!--art:{n}-->.*?<!--/art-->',lambda m:f'<!--art:{n}-->{fn()}<!--/art-->',s,flags=re.S); assert k==1,n
open(p,'w').write(s)
