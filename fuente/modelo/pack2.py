# Parte el modelo en tres archivos: base (ligero, primero), fino (detalle, despues) y casco (al llegar a donar)
import gzip,json,struct,sys
src,out=sys.argv[1:3];d=gzip.decompress(open(src,'rb').read());n=struct.unpack('<I',d[:4])[0];h=json.loads(d[4:4+n]);B=d[4+n:]
def sale(nombre,sel):
    blob=bytearray();p={}
    for k,e in h['p'].items():
        for l,(o,v,f) in e.items():
            if not sel(k,l):continue
            p.setdefault(k,{})[l]=[len(blob),v,f];blob+=B[o:o+v*10+f*2]
    j=json.dumps({'s':h['s'],'p':p},separators=(',',':')).encode();j+=b' '*((4-len(j)%4)%4)
    try:
        import zopfli.gzip as z;g=z.compress(struct.pack('<I',len(j))+j+bytes(blob),numiterations=40)
    except ImportError:g=gzip.compress(struct.pack('<I',len(j))+j+bytes(blob),9)
    open(f'{out}/{nombre}.bin','wb').write(g);print(nombre,len(g))
C=('helmet','hstrap')
sale('patin-base',lambda k,l:l=='lo');sale('patin-fino',lambda k,l:l=='hi' and k not in C);sale('casco',lambda k,l:k in C)
