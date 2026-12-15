import ctypes,numpy as np,json,sys,time,os
from skimage.measure import marching_cubes
import fast_simplification as fs
here=os.path.dirname(os.path.abspath(__file__))
L=ctypes.CDLL(here+'/sdf.so');F=ctypes.POINTER(ctypes.c_float);I=ctypes.POINTER(ctypes.c_int)
fp=lambda a:a.ctypes.data_as(F)
def spline(P,n=10,closed=True):
    P=np.array(P,float);m=len(P);out=[]
    for i in range(m):
        p0,p1,p2,p3=P[i-1],P[i],P[(i+1)%m],P[(i+2)%m]
        d=lambda a,b:max(np.linalg.norm(b-a)**.5,1e-4)
        t0=0;t1=t0+d(p0,p1);t2=t1+d(p1,p2);t3=t2+d(p2,p3)
        for t in np.linspace(t1,t2,n,endpoint=False):
            A1=(t1-t)/(t1-t0)*p0+(t-t0)/(t1-t0)*p1;A2=(t2-t)/(t2-t1)*p1+(t-t1)/(t2-t1)*p2;A3=(t3-t)/(t3-t2)*p2+(t-t2)/(t3-t2)*p3
            B1=(t2-t)/(t2-t0)*A1+(t-t0)/(t2-t0)*A2;B2=(t3-t)/(t3-t1)*A2+(t-t1)/(t3-t1)*A3
            out.append((t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2)
    return np.array(out,np.float32)
def setp(i,P):
    P=np.ascontiguousarray(P,np.float32);assert len(P)<=200;L.set_poly(i,len(P),fp(P))
SIDE=[(1.18,1.045),(1.44,1.09),(1.57,1.22),(1.53,1.40),(1.32,1.555),(1.02,1.68),(.72,1.84),(.44,2.04),(.24,2.26),(.13,2.52),(.06,2.85),(-1.10,2.85),(-1.17,2.45),(-1.20,2.05),(-1.33,1.72),(-1.38,1.45),(-1.30,1.24),(-1.10,1.19),(-.5,1.185),(.1,1.12),(.55,1.05)]
TOP=[(-1.40,0),(-1.31,.25),(-1.05,.405),(-.6,.44),(-.1,.43),(.4,.465),(.85,.525),(1.15,.50),(1.38,.39),(1.53,.18),(1.565,0),(1.53,-.18),(1.38,-.39),(1.15,-.50),(.85,-.525),(.4,-.465),(-.1,-.43),(-.6,-.44),(-1.05,-.405),(-1.31,-.25)]
CUFF=[(-1.6,2.34),(-1.2,2.30),(-.86,2.12),(-.55,1.97),(-.24,2.12),(.0,2.38),(.24,2.62),(.42,2.90),(.5,3.16),(.1,3.25),(-.5,3.32),(-1.1,3.47),(-1.6,3.51)]
FRAME=[(-1.36,.36),(-1.28,.29),(1.28,.29),(1.36,.36),(1.33,.52),(1.22,.80),(1.17,.985),(.55,.985),(.44,.84),(-.36,.84),(-.48,1.0),(-.52,1.135),(-1.19,1.135),(-1.27,.95),(-1.35,.52)]
GUARD=[(.20,1.17),(.75,1.12),(1.16,1.13),(1.25,1.22),(1.12,1.31),(.7,1.34),(.25,1.33),(.12,1.25)]
HELM=[(-2,-2),(2,-2),(2,.02),(1.1,.02),(.75,-.02),(.45,-.22),(.2,-.46),(-.2,-.5),(-.5,-.38),(-.8,-.30),(-1.2,-.30),(-2,-.3)]
setp(0,spline(SIDE,9));setp(1,spline(TOP,9));setp(2,spline(CUFF,8));setp(3,np.array(FRAME,np.float32));setp(4,spline(GUARD,8))
# casco: solo alisar la parte del borde
h=np.array(HELM,np.float32);mid=spline(HELM[3:10],8)[8:-16];setp(5,np.vstack([h[:3],mid,h[10:]]))
PARTS=[('shell',0,(-1.5,.95,-.65),(1.7,2.6,.65),.0125,8000,0),('cuff',1,(-1.45,1.85,-.72),(.6,3.95,.72),.0125,6500,0),('liner',2,(-1.4,1.05,-.65),(1.6,4.15,.65),.016,3600,0),
('tongue',3,(-.2,1.5,-.4),(1.1,4.25,.4),.013,2400,0),('frame',4,(-1.5,.2,-.35),(1.5,1.3,.35),.010,8500,0),('strap',5,(-.75,1.5,-.8),(.75,3.55,.8),.011,3000,0),('buckle',6,(-.6,1.6,-.1),(.6,3.55,.85),.009,4200,0),
('laces',7,(.35,1.3,-.4),(1.2,2.2,.4),.008,4200,0),('guard',8,(-1.5,1.0,-.65),(1.4,1.8,.65),.011,1800,0),('helmet',9,(-1.45,-.75,-1.2),(1.45,1.2,1.2),.018,6000,1),('hstrap',10,(-.9,-1.65,-1.0),(.8,.1,1.0),.014,1400,1)]
only=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else None
AO=int(os.environ.get('AO','64'))
os.makedirs(here+'/out',exist_ok=True)
for name,i,lo,hi,hh,tris,st in PARTS:
    if only and name not in only:continue
    t=time.time();n=np.array([int((b-a)/hh)+2 for a,b in zip(lo,hi)],np.int32);g=np.empty(n,np.float32);loa=np.array(lo,np.float32)
    L.grid(i,fp(loa),ctypes.c_float(hh),n.ctypes.data_as(I),fp(g))
    v,f,_,_=marching_cubes(g,0.0);v=(v*hh+loa).astype(np.float32);f=f.astype(np.int32)
    # quitar islas diminutas
    import trimesh;m=trimesh.Trimesh(v,f,process=False);cc=trimesh.graph.connected_components(m.edges_unique,nodes=np.arange(len(v)),min_len=1)
    keep=np.zeros(len(v),bool)
    for c in cc:
        if len(c)>250:keep[c]=True
    f=f[keep[f].all(1)];u,inv=np.unique(f,return_inverse=True);v=v[u];f=inv.reshape(-1,3).astype(np.int32)
    v=np.ascontiguousarray(v,np.float32);N=np.empty_like(v);L.snap(i,len(v),fp(v),fp(N),3)
    res={}
    for lod,T in(('hi',tris),('lo',max(tris//5,500))):
        V,FF=fs.simplify(v,f,target_count=T,agg=3) if len(f)>T else (v,f)
        V=np.ascontiguousarray(V,np.float32);N=np.empty_like(V);L.snap(i,len(V),fp(V),fp(N),0 if lod=='lo' else 1)
        a,b,c=V[FF[:,0]],V[FF[:,1]],V[FF[:,2]];fn=np.cross(b-a,c-a);flip=(fn*N[FF[:,0]]).sum(1).mean()<0
        if flip:FF=FF[:,::-1].copy()
        A=np.empty(len(V),np.float32);L.ao(st,len(V),fp(V),fp(N),fp(A),AO if lod=='hi' else 32,ctypes.c_float(.75))
        if lod=='hi':
            def bake(P,its=2):
                P=np.ascontiguousarray(P,np.float32);M=np.empty_like(P);L.snap(i,len(P),fp(P),fp(M),its);Q=np.empty(len(P),np.float32);L.ao(st,len(P),fp(P),fp(M),fp(Q),AO,ctypes.c_float(.75));return P,M,Q
            for ps in range(4):
                E=np.sort(np.vstack([FF[:,[0,1]],FF[:,[1,2]],FF[:,[2,0]]]),1);U,iv=np.unique(E,axis=0,return_inverse=True);iv=iv.reshape(-1)
                ln=np.linalg.norm(V[U[:,0]]-V[U[:,1]],axis=1);cand=np.where(ln>.045)[0]
                mp,mn,ma=bake((V[U[cand,0]]+V[U[cand,1]])/2)
                err=np.abs(ma-(A[U[cand,0]]+A[U[cand,1]])/2);dif=np.abs(A[U[cand,0]]-A[U[cand,1]])
                ok=((err>.075)|((dif>.25)&(ln[cand]>.12))|(ln[cand]>.6));mk=np.full(len(U),-1,np.int64);sel=cand[ok];
                if len(sel)==0 or len(FF)>tris*1.9:break
                mk[sel]=np.arange(len(sel))+len(V);V=np.vstack([V,mp[ok]]);N=np.vstack([N,mn[ok]]);A=np.concatenate([A,ma[ok]])
                m0,m1,m2=mk[iv[:len(FF)]],mk[iv[len(FF):2*len(FF)]],mk[iv[2*len(FF):]];o=[]
                for (a0,b0,c0),x,y,w in zip(FF,m0,m1,m2):
                    for _ in range(3):
                        k=(x>=0)+(y>=0)+(w>=0)
                        if (k==1 and x>=0) or (k==2 and w<0) or k in(0,3):break
                        a0,b0,c0,x,y,w=b0,c0,a0,y,w,x
                    if k==0:o.append((a0,b0,c0))
                    elif k==1:o+=[(a0,x,c0),(x,b0,c0)]
                    elif k==2:o+=[(x,b0,y),(a0,x,y),(a0,y,c0)]
                    else:o+=[(a0,x,w),(x,b0,y),(w,y,c0),(x,y,w)]
                FF=np.array(o,np.int32)
        res.update({lod+'_v':V,lod+'_n':N,lod+'_a':A,lod+'_f':FF.astype(np.int32)})
    np.savez(here+f'/out/{name}.npz',**res);print(name,n.tolist(),len(f),'->',len(res['hi_f']),len(res['hi_v']),'ao',res['hi_a'].min().round(2),round(time.time()-t,1),'s',flush=True)
