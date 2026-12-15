import zipfile,pickle,numpy as np,onnx,onnxruntime as ort,time,os,cv2
from onnx import helper as H,numpy_helper as NH,TensorProto as TP
z=zipfile.ZipFile('m.pth');root=z.namelist()[0].split('/')[0]
class U(pickle.Unpickler):  # solo acepta tensores: nada de codigo ajeno
    def find_class(s,m,n):
        if (m,n)==('torch._utils','_rebuild_tensor_v2'):return lambda st,off,size,stride,*a:np.lib.stride_tricks.as_strided(st[off:],size,[x*st.itemsize for x in stride]).copy()
        if (m,n)==('collections','OrderedDict'):import collections;return collections.OrderedDict
        if m=='torch' and n=='FloatStorage':return np.float32
        if m=='torch' and n=='HalfStorage':return np.float16
        raise pickle.UnpicklingError(m+'.'+n)
    def persistent_load(s,p):return np.frombuffer(z.read(f'{root}/data/{p[2]}'),p[1])
d=U(z.open(root+'/data.pkl')).load();d=d.get('params',d);print(len(d),[ (k,v.shape) for k,v in list(d.items())[:3]])
nodes=[];init=[];x='x';ks=sorted({int(k.split('.')[1]) for k in d})
for k in ks:
    w=d[f'body.{k}.weight'].astype(np.float32)
    if w.ndim==4:
        init+=[NH.from_array(w,f'w{k}'),NH.from_array(d[f'body.{k}.bias'].astype(np.float32),f'b{k}')];nodes.append(H.make_node('Conv',[x,f'w{k}',f'b{k}'],[f'o{k}'],kernel_shape=[3,3],pads=[1,1,1,1]))
    else:init.append(NH.from_array(w.reshape(-1,1,1),f'p{k}'));nodes.append(H.make_node('PRelu',[x,f'p{k}'],[f'o{k}']))
    x=f'o{k}'
init.append(NH.from_array(np.array([1,1,4,4],np.float32),'sc'));nodes+=[H.make_node('DepthToSpace',[x],['ps'],blocksize=4,mode='CRD'),H.make_node('Resize',['x','','sc'],['nn'],mode='nearest',nearest_mode='floor',coordinate_transformation_mode='asymmetric'),H.make_node('Add',['ps','nn'],['y'])]
g=H.make_graph(nodes,'g',[H.make_tensor_value_info('x',TP.FLOAT,[1,3,None,None])],[H.make_tensor_value_info('y',TP.FLOAT,[1,3,None,None])],init);m=H.make_model(g,opset_imports=[H.make_opsetid('',16)]);m.ir_version=8
S=ort.InferenceSession(m.SerializeToString(),providers=['CPUExecutionProvider'])
src='/home/claude/t222-security/sobreruedas/img/';out='/home/claude/sr3d/site/img/'
for n in 'sueno animal ruta campo multitud ferrocarril rio azotea cuabas minas lagosuenos torre arcoiris vuelo helicoptero glorieta najasa mortal lago flip'.split():
    t=time.time();im=cv2.imread(src+n+'.jpg');h,w=im.shape[:2];r=9/16
    if w/h>r:nw=int(h*r);im=im[:,(w-nw)//2:(w-nw)//2+nw]
    else:nh=int(w/r);y=(h-nh)//3;im=im[y:y+nh]
    X=im[...,::-1].astype(np.float32)/255;Y=S.run(None,{'x':X.transpose(2,0,1)[None]})[0][0].transpose(1,2,0)[...,::-1];Y=(np.clip(Y,0,1)*255).astype(np.uint8)
    a=cv2.resize(Y,(720,1280),interpolation=cv2.INTER_AREA);b=cv2.resize(im,(720,1280),interpolation=cv2.INTER_LANCZOS4);f=cv2.addWeighted(a,.78,b,.22,0)
    # un toque de contraste y color
    l=cv2.cvtColor(f,cv2.COLOR_BGR2LAB);l[...,0]=cv2.addWeighted(l[...,0],.8,cv2.createCLAHE(1.6,(6,6)).apply(l[...,0]),.2,0);f=cv2.cvtColor(l,cv2.COLOR_LAB2BGR)
    cv2.imwrite(f'h-{n}.png',f);cv2.imwrite(out+f'h-{n}.webp',f,[cv2.IMWRITE_WEBP_QUALITY,74]);cv2.imwrite(out+f'v-{n}.webp',cv2.resize(f,(288,512),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,74]);print(n,round(time.time()-t,1),os.path.getsize(out+f'h-{n}.webp')//1024,'KB',flush=True)
