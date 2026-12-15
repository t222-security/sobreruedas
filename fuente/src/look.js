import * as T from 'three';
import {unpack,makeSkate,makeHelmet,studio,logoTex} from './skate.js';
(async()=>{
  const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(innerWidth,innerHeight);document.body.appendChild(r.domElement);r.toneMapping=T.NeutralToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  const G=unpack(await (await fetch('patin.bin')).arrayBuffer());const svg=await (await fetch('logo.txt')).text();
  const s=new T.Scene();s.environment=studio(r);s.environmentIntensity=1;
  const k=new T.DirectionalLight('#fff3e0',2.6);k.position.set(3,7,5);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-4,right:4,top:5,bottom:-2,near:1,far:18});k.shadow.bias=-.0004;k.shadow.normalBias=.02;k.shadow.radius=4;s.add(k);
  await document.fonts.ready;
  const sk=makeSkate(G,window.PAL||{shell:'#f7f6f3',cuff:'#f7f6f3',liner:'#1a1a1d',tongue:'#d7262e',frame:'#70747d',strap:'#1c1c1f',buckle:'#d7262e',laces:'#f2f2ee',guard:'#1d1d20',wheel:'#ffb81c',hub:'#f4f2ee'},{decal2:logoTex(svg,'#17171a')});s.add(sk.root);
  const gr=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.35}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;s.add(gr);
  const he=makeHelmet(G,'#f7f6f3');he.position.set(-20,2,0);s.add(he);
  const c=new T.PerspectiveCamera(26,innerWidth/innerHeight,.1,100);
  window.shot=(x,y,z,tx,ty,tz,f)=>{c.fov=f||26;c.updateProjectionMatrix();c.position.set(x,y,z);c.lookAt(tx,ty,tz);r.render(s,c);return r.info.render.triangles};window.sk=sk;window.he=he;window.scene=s;window.ready=1;
})().catch(e=>{window.ready='ERR '+e.stack});
