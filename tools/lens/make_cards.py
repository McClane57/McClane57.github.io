# python3 tools/lens/make_cards.py: card artwork for the three areas, written into index.html between <!--art:NAME--> markers. Plain inline SVG, no script needed.
import math, pathlib, random, re
W,H=240,110
svg=lambda n,b:f'<svg class="art" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">{b}</svg>'
g=lambda i,a,b,x2=1,y2=1:f'<defs><linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs><rect width="{W}" height="{H}" fill="url(#{i})"/>'
f1=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')
def engineer():  # a circuit board with three datacenters; pointing at the card lays the road to N+1, with 45 degree turns
    thin=''.join(f'<path d="{d}"/>' for k in range(4) for d in (f'M0 {92+k*4}H{34-k*1.6:g}L{46-k*1.6:g} {104+k*4}V112',f'M240 {70+k*4}H{206+k*1.6:g}L{190+k*1.6:g} {86+k*4}V112',f'M{98+k*4} 0V{8-k*1.6:g}L{110+k*4} {20-k*1.6:g}V26'))
    road=lambda d,e='':f'<path {e}d="{d}" stroke="#F2B23C" stroke-width="11"/><path {e}d="{d}" stroke="#2B1833" stroke-width="7.6"/>'
    dash=lambda d:f'<path d="{d}" stroke="#FFF3E2" stroke-width="1" stroke-dasharray="4 4"/>'
    def dc(x,y,w,h,c,t): # pins, body, lamps, roof
        return f'<path d="M{x-4} {y+6}h{w+8}M{x-4} {y+12}h{w+8}M{x-4} {y+18}h{w+8}" stroke="#F2B23C" stroke-width="2.6"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2.5" fill="{c}" stroke="#1B1712" stroke-width="1.6"/>'+''.join(f'<path d="M{x+5} {f1(y+7+r*5)}h{w-10}" stroke="#FFE27A" stroke-width="2" stroke-dasharray="4 2.2"/>' for r in range(int((h-8)//5)))+(t or '')
    taxi=lambda x,y,a=0:f'<g transform="translate({x} {y}) rotate({a})"><rect x="-5.5" y="-3.2" width="11" height="6.4" rx="2" fill="#FFC414" stroke="#1B1712" stroke-width="1.3"/><rect x="-2" y="-2.2" width="3.4" height="4.4" fill="#1B2340"/></g>'
    main='M142 112V66L164 44V30'; new='M142 112V84L126 68H99'; sign='<rect x="58" y="32" width="38" height="17" rx="1.5" fill="#F0357F" stroke="#1B1712" stroke-width="1.6"/><text x="77" y="45.2" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="13" fill="#FFF6EA">N+1</text>'
    return svg('e',g('ce','#E0317F','#F0506A')+f'<g stroke="#FF9DB8" stroke-width="1.2" fill="none">{thin}</g><g fill="none" stroke-linejoin="round">{road("M30 112V80L14 64V30")}{road(main)}{dash(main)}<g class="draw">'+road(new,'pathLength="1" style="--d:0s" ')+f'</g></g>'+dc(2,8,28,24,'#3B1C58','')+dc(150,8,28,24,'#3B1C58','')+dc(196,14,28,24,'#3B1C58','')+dc(58,52,38,30,'#12B5A0',sign)+taxi(142,98,-90)+taxi(153,55,-45))
def researcher():  # riders on a mountain, each to his own low point at his own pace, and the shared pink point going down between them; pointing at the card rides it again
    ride=lambda x1,y1,n,a,x0=121,y0=26:'M'+'L'.join(f'{f1(x0+(x1-x0)*math.sin(u*math.pi/2)+a*math.sin(2*math.pi*n*u)*(.35+u)*math.sin(math.pi*min(1,u*1.0)) )} {f1(y0+(y1-y0)*u**1.25)}' for u in (k/40 for k in range(41)))
    men=[(68,86,3,4,'#FFC21A',.9,0),(91,97,2,5,'#8A3DF0',1.5,.1),(146,98,3,4,'#FF6A13',.7,.05),(172,84,2,5,'#1E8FE6',1.2,.15)]
    lines=''.join(f'<path d="M0 {y+d}Q120 {y-d} 240 {y+d}"/>' for y,d in [(34,-4),(43,-3),(52,-2),(62,0),(73,2),(85,4),(98,6)])
    tracks=''.join(f'<path class="ride" pathLength="1" style="--t:{t}s;--d:{d}s" stroke="{c}" stroke-width="2.4" d="{ride(x,y,n,a)}"/>' for x,y,n,a,c,t,d in men)
    dots=''.join(f'<circle cx="{x}" cy="{y}" r="4.2" fill="{c}" stroke="#1B1712" stroke-width="1.6"/>' for x,y,_,_,c,_,_ in men)
    return svg('r',g('cr','#FF6FA8','#FFB05E')+'<path fill="#FFF3E6" d="M0 46L18 34 30 40 52 20 66 30 84 18 104 27 121 12 140 25 158 17 176 31 196 21 214 35 228 30 240 40V110H0z"/><path fill="#F3B7CC" d="M121 12L140 25 158 17 176 31 196 21 214 35 228 30 240 40V60Q170 44 128 30z" opacity=".75"/>'
      f'<g stroke="#B5436B" stroke-opacity=".32" fill="none">{lines}</g><g fill="none" stroke-linecap="round" stroke-linejoin="round">{tracks}<path class="ride" pathLength="1" style="--t:1.6s;--d:0s" stroke="#F0357F" stroke-width="5" d="{ride(119,88,1,2)}"/></g>{dots}<circle cx="119" cy="88" r="7" fill="#FBF4E1" stroke="#F0357F" stroke-width="4"/>')
def powerlifter():  # a loaded bar in front of a sunrise; pointing at the card pulls it, and the bar bends
    pl=''.join(f'<rect x="{x}" y="{y}" width="8" height="{h}" rx="2.5"/>' for x,y,h in [(78,34,60),(69,34,60),(60,34,60),(51,34,60)]); pr=''.join(f'<rect x="{x}" y="34" width="8" height="60" rx="2.5"/>' for x in (154,163,172,181))
    return svg('p',g('cp','#FF4F8B','#FF9A3D',0,1)+'<circle cx="120" cy="66" r="42" fill="#FFD27A"/><circle cx="120" cy="66" r="30" fill="#FFE9B0"/><path d="M0 96H240V110H0z" fill="#7A2217"/><path d="M0 96H240" stroke="#1B1712" stroke-width="2"/>'
      f'<g class="lift"><path class="bar" d="M38 64Q120 64 202 64" fill="none" stroke="#1B1712" stroke-width="5" stroke-linecap="round"/><g fill="#D92B2B" stroke="#1B1712" stroke-width="2">{pl}{pr}</g><g fill="#FBF4E1" stroke="#1B1712" stroke-width="1.6"><rect x="87.5" y="59" width="5" height="10"/><rect x="147.5" y="59" width="5" height="10"/><rect x="44" y="59" width="6" height="10"/><rect x="190" y="59" width="6" height="10"/></g></g>')
p=str(pathlib.Path(__file__).resolve().parents[2]/'index.html'); s=open(p).read()
for n,fn in (('engineer',engineer),('researcher',researcher),('powerlifter',powerlifter)):
    s,k=re.subn(rf'<!--art:{n}-->.*?<!--/art-->',lambda m:f'<!--art:{n}-->{fn()}<!--/art-->',s,flags=re.S); assert k==1,n
open(p,'w').write(s)
