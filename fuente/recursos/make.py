import numpy as np,cv2,json
from PIL import Image
rng=np.random.default_rng(7);N=1024
fx=np.fft.fftfreq(N)[:,None]*N;fy=np.fft.fftfreq(N)[None]*N;F=np.hypot(fx,fy)
def band(lo,hi,p=0,seed=0):
    r=np.random.default_rng(seed);s=np.fft.fft2(r.normal(size=(N,N)));m=np.exp(-(F/hi)**2)*(1-np.exp(-(F/lo)**2))*np.where(F>0,np.maximum(F,1)**-p,0);x=np.fft.ifft2(s*m).real;return x/x.std()
blot=band(1,9,.8,1);mid=band(8,50,.7,2);fine=band(80,380,0,3);grain=band(220,600,0,4)
# rayones tileables
sc=np.zeros((N,N),np.float32)
for i in range(150):
    x,y=rng.uniform(0,N,2);a=rng.normal(0,.35)+(0 if rng.random()<.75 else rng.uniform(0,3));L=rng.uniform(60,420);n=14;k=rng.normal(0,.0035);pts=[]
    for j in range(n):
        pts.append((x,y));x+=np.cos(a)*L/n;y+=np.sin(a)*L/n;a+=k*L/n
    for ox in(-N,0,N):
        for oy in(-N,0,N):cv2.polylines(sc,[np.round((np.array(pts)+[ox,oy])*16).astype(np.int32)],False,float(rng.uniform(.25,1)),int(rng.choice([1,1,1,2])),cv2.LINE_AA,4)
pores=np.clip((band(120,330,0,9)-2.15)*1.6,0,1)
alb=.5+.085*blot+.05*mid+.035*fine+.10*sc-.30*pores
wear=.5+.20*mid+.14*blot+.16*fine+.45*sc*.6+.3*pores
hei=.5+.10*grain+.07*fine+.03*mid-.35*pores-.10*sc
im=np.clip(np.dstack([alb,wear,hei]),0,1);im=cv2.resize((im*255).astype(np.uint8),(640,640),interpolation=cv2.INTER_AREA)
Image.fromarray(im).save('site/img/piso.webp',quality=50,method=6)
# letras
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
f=TTFont('/tmp/d.ttf');gs=f.getGlyphSet();cm=f.getBestCmap();U=f['head'].unitsPerEm;G={}
for ch in 'SOBRERUEDA6:40130KMVIVA':
    if ch in G:continue
    p=DecomposingRecordingPen(gs);gs[cm[ord(ch)]].draw(p);o=[]
    for op,a in p.value:
        r=lambda q:[round(q[0]/U,4),round(q[1]/U,4)]
        if op=='moveTo':o.append(['M',*r(a[0])])
        elif op=='lineTo':o.append(['L',*r(a[0])])
        elif op=='qCurveTo':
            pts=list(a)
            for i in range(len(pts)-1):
                c=pts[i];e=pts[i+1] if i==len(pts)-2 else((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);o.append(['Q',*r(c),*r(e)])
        elif op=='curveTo':o.append(['C',*r(a[0]),*r(a[1]),*r(a[2])])
        elif op=='closePath':o.append(['Z'])
    G[ch]={'w':round(gs[cm[ord(ch)]].width/U,4),'c':o}
json.dump(G,open('src/glyphs.json','w'),separators=(',',':'))
# logo X-Voltage en vectores
from skimage import measure
L=np.array(Image.open('/home/claude/t222-security/sobreruedas/img/xvoltage.png').convert('RGBA')).astype(np.float32)
K=4;up=lambda a:cv2.GaussianBlur(cv2.resize(a,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC),(0,0),1.6)
A=up(L[...,3]/255);rgb=L[...,:3];gr=np.clip((rgb[...,1]-np.maximum(rgb[...,0],rgb[...,2]))/70,0,1)*L[...,3]/255;gr=up(gr)
def paths(m,x0,x1,mina):
    out=[]
    mm=m.copy();mm[:,:int(x0*K)]=0;mm[:,int(x1*K):]=0;mm=np.pad(mm,4)
    for c in measure.find_contours(mm,.5):
        a=.5*np.sum(c[:-1,1]*c[1:,0]-c[1:,1]*c[:-1,0])
        if abs(a)<mina:continue
        c=measure.approximate_polygon(c,.55);out.append('M'+'L'.join(f'{(q[1]-4)/K:.1f} {(q[0]-4)/K:.1f}' for q in c)+'Z')
    return ''.join(out)
print([ (i,round(float(A[:,i*K].max()),2)) for i in range(240,275,3)],[ (i,round(float(A[:,i*K].max()),2)) for i in range(860,900,4)])
V={'xo':paths(A,0,262,200),'xg':paths(gr,0,262,60),'vo':paths(A,262,868,200),'vg':paths(gr,262,868,60)}
json.dump(V,open('src/xv.json','w'));print({k:len(v) for k,v in V.items()},len(json.dumps(G)))
