import numpy as np,json,struct,os,sys
here=os.path.dirname(os.path.abspath(__file__));names=['shell','cuff','liner','tongue','frame','strap','buckle','laces','guard','helmet','hstrap']
S=4.6/4095;blob=bytearray();meta={'s':S,'p':{}}
def reorder(v,n,a,f):
    # orden por primera aparición: comprime mejor
    order=np.full(len(v),-1,np.int64);k=0;flat=f.reshape(-1)
    _,first=np.unique(flat,return_index=True);seq=flat[np.sort(first)];order[seq]=np.arange(len(seq));return v[seq],n[seq],a[seq],order[f]
for nm in names:
    z=np.load(f'{here}/out/{nm}.npz');e={}
    for lod in('hi','lo'):
        if lod=='lo' and nm in('helmet','hstrap'):continue
        v,n,a,f=z[lod+'_v'],z[lod+'_n'],z[lod+'_a'],z[lod+'_f']
        # ordenar triángulos por posición
        c=v[f].mean(1);q=((c-c.min(0))/(np.ptp(c,axis=0).max()+1e-6)*31).astype(int);f=f[np.lexsort((q[:,2],q[:,1],q[:,0]))]
        v,n,a,f=reorder(v,n,a,f);assert len(v)<65536
        arr=np.zeros((len(v),6),np.int16);arr[:,:3]=np.round(v/S);b=np.zeros((len(v),4),np.int8);b[:,:3]=np.round(n*127);b[:,3]=np.round(a*127)
        # planos de bytes con diferencias: gzip los deja chiquitos
        o=len(blob);d=np.diff(arr[:,:3],axis=0,prepend=np.zeros((1,3),np.int16)).astype(np.int16);zz=((d<<1)^(d>>15)).astype(np.uint16)
        for k in range(3):blob+=(zz[:,k]&255).astype(np.uint8).tobytes();blob+=(zz[:,k]>>8).astype(np.uint8).tobytes()
        for k in range(4):blob+=np.diff(b[:,k],prepend=np.int8(0)).astype(np.int8).tobytes()
        # indices: distancia al mayor visto
        fl=f.reshape(-1).astype(np.int64);hw=np.maximum.accumulate(np.concatenate([[-1],fl]))[:-1];dd=(hw+1-fl).astype(np.uint16)
        for k in range(3):blob+=(dd[k::3]&255).astype(np.uint8).tobytes();blob+=(dd[k::3]>>8).astype(np.uint8).tobytes()
        e[lod]=[o,len(v),f.size]
    meta['p'][nm]=e
h=json.dumps(meta,separators=(',',':')).encode();h+=b' '*((4-len(h)%4)%4)
import gzip;out=struct.pack('<I',len(h))+h+bytes(blob);z=gzip.compress(out,9);open(sys.argv[1],'wb').write(z);print(len(out),'gz',len(z))
