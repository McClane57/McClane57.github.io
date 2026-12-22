# python3 make_relief.py mask.png: the relief of the portrait for portrait.js. Needs numpy, ffmpeg and cwebp. Run once per portrait; the results are committed.
# mask.png: the person cut out of assets/lens/portrait.webp, white on black (macOS Vision, VNGeneratePersonSegmentationRequest, accurate).
# Writes assets/lens/portrait-m.webp (the mask with the light on the back of his head added) and portrait-z.webp (three panels: depth, hair, beard).
import pathlib, subprocess, sys, tempfile
import numpy as np
W,H=1200,768; art=pathlib.Path(__file__).resolve().parents[2]/'assets/lens'
raw=lambda f,fmt,n:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),'-vf',f'scale={W}:{H}','-f','rawvideo','-pix_fmt',fmt,'-'],capture_output=True,check=True).stdout,np.uint8).reshape(H,W,n).astype(float)
def save(a,name,*q):
    a=np.clip(np.rint(a),0,255).astype(np.uint8); a=np.repeat(a[...,None],3,2) if a.ndim==2 else a
    with tempfile.TemporaryDirectory() as d:
        p=pathlib.Path(d)/'a.ppm'; p.write_bytes(b'P6\n%d %d\n255\n'%(a.shape[1],a.shape[0])+a.tobytes()); subprocess.run(['cwebp','-quiet',*q,str(p),'-o',str(art/name)],check=True)
im,m=raw(art/'portrait.webp','rgb24',3),raw(sys.argv[1],'gray',1)[...,0]/255
def blur(a,s):
    k=np.exp(-.5*(np.arange(-3*s,3*s+1)/s)**2); k/=k.sum()
    for ax in (0,1): a=np.apply_along_axis(lambda v:np.convolve(np.pad(v,3*s,'edge'),k,'valid'),ax,a)
    return a
X,Y=np.meshgrid(np.arange(W),np.arange(H))
# the orange light on the back of his head belongs to him, not to the strips behind
grow=m.copy()
for d in range(1,15): grow[:,:-d]=np.maximum(grow[:,:-d],m[:,d:]*min(1,(15-d)/6))
warm=np.clip((im[...,0]-im[...,1]-70)/60,0,1)*np.clip((im[...,0]-150)/50,0,1)*((X<420)&(Y>78)&(Y<400)); m=np.maximum(m,grow*warm)
save(255*m,'portrait-m.webp','-q','55','-m','6')
# depth in metres towards the viewer, zero at the middle of the near lens: a head turned 55 degrees to the right, from its proportions
P=[(690,318,0),(640,300,.002),(735,300,-.026),(765,310,-.050),(795,285,-.062),(722,318,-.022),(735,362,-.006),(745,378,-.012),(700,385,-.018),(715,340,-.012),(650,365,.002),(600,350,.006),(560,300,.004),(540,340,0),(500,300,-.008),(455,310,-.016),(425,270,-.018),(440,355,-.022),(415,320,-.028),(395,340,-.050),
 (600,240,.002),(660,230,-.008),(720,220,-.026),(755,205,-.052),(560,200,-.004),(480,200,-.014),(420,190,-.034),(372,200,-.078),(360,240,-.092),(378,330,-.090),(392,390,-.090),(385,120,-.085),(440,60,-.082),(520,30,-.082),(600,22,-.086),(680,50,-.088),(740,110,-.086),(765,170,-.080),(500,110,-.034),(600,100,-.036),(680,130,-.042),(560,150,-.016),(640,170,-.018),
 (690,420,-.016),(712,430,-.028),(680,445,-.016),(640,430,-.008),(660,480,-.022),(690,500,-.038),(630,520,-.030),(590,470,-.010),(540,430,-.012),(560,500,-.028),(500,420,-.026),(480,380,-.026),(470,440,-.048),(520,520,-.052),(560,580,-.056),(440,500,-.056),(400,470,-.070),(420,580,-.062),(520,640,-.050),(610,580,-.064),
 (360,420,-.082),(320,500,-.070),(300,600,-.046),(330,660,-.036),(220,570,-.074),(120,620,-.092),(60,700,-.10),(200,720,-.052),(400,740,-.030),(520,720,-.034),(600,740,-.036),(650,640,-.050),(700,560,-.060),(760,620,-.044),(810,660,-.040),(740,720,-.040),(860,640,-.074),(920,720,-.092),(860,760,-.062),(0,768,-.11),(1200,768,-.12),(1200,0,-.12),(0,0,-.12),(1000,500,-.11),(100,300,-.11)]
p=np.array(P,float); q=p[:,:2]/400; n=len(q); U=lambda r2:np.where(r2>0,.5*r2*np.log(np.maximum(r2,1e-12)),0)
A=np.zeros((n+3,n+3)); A[:n,:n]=U(((q[:,None]-q[None])**2).sum(2))+np.eye(n)*2e-3; A[:n,n]=1; A[:n,n+1:]=q; A[n,:n]=1; A[n+1:,:n]=q.T
c=np.linalg.solve(A,np.r_[p[:,2],0,0,0]); w,h=200,128; gx,gy=np.meshgrid((np.arange(w)+.5)*6/400,(np.arange(h)+.5)*6/400)
z=sum(c[i]*U((gx-q[i,0])**2+(gy-q[i,1])**2) for i in range(n))+c[n]+c[n+1]*gx+c[n+2]*gy; print('depth',z.min(),z.max())
# hair and beard: soft areas around hand-placed centres
area=lambda L:np.clip(sum(np.exp(-.5*(((gx*400-x)/a)**2+((gy*400-y)/b)**2)**2) for x,y,a,b in L),0,1)
hair=area([(480,110,95,75),(620,80,105,55),(700,130,55,45),(420,230,48,90),(560,170,60,40)]); beard=area([(520,400,55,70),(580,480,70,45),(655,490,45,38),(655,400,35,14),(500,330,22,40)])
save(np.hstack([255*np.clip((z+.12)/.14,0,1),255*hair,255*beard]),'portrait-z.webp','-q','92','-m','6')
