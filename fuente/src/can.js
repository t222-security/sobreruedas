import * as T from 'three';
import XV from './xv.json';
/* lata X-Voltage 8.4 fl oz: etiqueta redibujada en vectores a partir de la foto del producto */
const R=.265,H=1.34;
export async function makeCan(q=1){
  await Promise.race([Promise.all([document.fonts.load('800 90px "Lata SR"','CLEAN'),document.fonts.load('500 40px Archivo')]),new Promise(r=>setTimeout(r,2500))]);
  const W=q?3072:2048,K=W/3072,Hh=Math.round(2230*K);const c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d');x.scale(K,K);const YB=865;
  /* mitad negra, mitad verde */
  x.fillStyle='#0b0c0b';x.fillRect(0,0,3072,YB);const g=x.createLinearGradient(0,YB,0,2230);g.addColorStop(0,'#27b51a');g.addColorStop(.5,'#1fae14');g.addColorStop(1,'#19a010');x.fillStyle=g;x.fillRect(0,YB,3072,2230-YB);
  x.fillStyle='#0b0c0b';x.fillRect(0,YB-3,3072,6);
  const front=cx=>{
    x.save();x.translate(cx,0);
    const grd=x.createLinearGradient(0,120,0,470);grd.addColorStop(0,'#0f7d17');grd.addColorStop(.5,'#1ea51f');grd.addColorStop(1,'#35bf2b');
    x.save();x.translate(-137*2.0,185);x.scale(2.0,2.35);x.fillStyle='#e9eeea';x.fill(new Path2D(XV.xo),'evenodd');x.fillStyle=grd;x.fill(new Path2D(XV.xg),'evenodd');x.restore();
    const S=1.60;const gv=x.createLinearGradient(0,38,0,108);gv.addColorStop(0,'#35c12c');gv.addColorStop(1,'#128a1c');
    x.save();x.translate(-563*S,505);x.scale(S,S*1.9);x.translate(0,-30);x.fillStyle='#e9eeea';x.fill(new Path2D(XV.vo),'evenodd');x.fillStyle=gv;x.fill(new Path2D(XV.vg),'evenodd');x.restore();
    x.fillStyle='#0c100c';x.textAlign='center';x.textBaseline='alphabetic';x.font='800 172px "Lata SR",Archivo,Arial';['CLEAN','ENERGY','DRINK'].forEach((t,i)=>x.fillText(t,0,1090+i*152));
    x.textAlign='left';x.font='500 66px Archivo,Arial';[['+ Powered by Natural Plant',0],['Energy (Ginseng, Guarana &',44],['Yerba Mate)',44],['+ Herbal Energy Formula',0],['+ Allergen-Free',0],['+ Non-GMO Ingredients Used',0]].forEach(([t,d],i)=>x.fillText(t,-405+d,1500+i*82));
    x.font='500 60px Archivo,Arial';x.fillText('Net Contents 8.4 fl oz',-405,2050);x.restore()};
  front(768);front(2304);
  /* columna de letra pequena entre los dos frentes */
  x.fillStyle='#0c100c';for(const cx of[0,1536,3072])for(let k=0;k<34;k++){let w=-150;const y=1420+k*19;while(w<140){const l=12+((k*37+w*w)%31);x.fillRect(cx+w,y,l,7);w+=l+8}}
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;map.wrapS=T.RepeatWrapping;
  /* gotas de frio: mapa de normales */
  const N=q?1024:512,h=new Float32Array(N*N),rnd=(s=>()=>(s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296))(20);
  const drop=(X,Y,r,e)=>{const rx=r*.62;for(let j=-Math.ceil(r*e);j<=Math.ceil(r*e);j++)for(let i=-Math.ceil(rx);i<=Math.ceil(rx);i++){const d=(i/rx)**2+(j/(r*e))**2;if(d<1){const a=((X+i)%N+N)%N|0,b=Y+j|0;if(b>=0&&b<N){const v=Math.sqrt(1-d)*r;if(v>h[b*N+a])h[b*N+a]=v}}}};
  const f=N/1024;for(let i=0;i<1500;i++)drop(rnd()*N,rnd()*N,(1.2+Math.pow(rnd(),5)*8.5)*f,1+rnd()*.35);for(let i=0;i<26;i++){const X=rnd()*N,Y=rnd()*N*.8,r=(5+rnd()*5)*f;drop(X,Y,r,1.35);for(let k=1;k<14;k++)if(rnd()<.5)drop(X+(rnd()-.5)*2,Y-k*9*f,(1+rnd()*1.6)*f,1.3)}
  const nc=document.createElement('canvas');nc.width=nc.height=N;const nx=nc.getContext('2d'),im=nx.createImageData(N,N),D=im.data;for(let y=0;y<N;y++)for(let X=0;X<N;X++){const a=h[y*N+(X+1)%N]-h[y*N+(X+N-1)%N],b=h[Math.min(N-1,y+1)*N+X]-h[Math.max(0,y-1)*N+X];let vx=-a*.5,vy=b*.5;const l=Math.hypot(vx,vy,1);const o=4*(y*N+X);D[o]=(vx/l*.5+.5)*255;D[o+1]=(vy/l*.5+.5)*255;D[o+2]=(1/l*.5+.5)*255;D[o+3]=255}nx.putImageData(im,0,0);
  const nrm=new T.CanvasTexture(nc);nrm.wrapS=T.RepeatWrapping;nrm.anisotropy=8;
  const can=new T.Group(),V=(a,b)=>new T.Vector2(a,b);
  const body=new T.MeshPhysicalMaterial({map,metalness:.22,roughness:.30,clearcoat:1,clearcoatRoughness:.06,clearcoatNormalMap:nrm,clearcoatNormalScale:new T.Vector2(.9,.9),normalMap:nrm,normalScale:new T.Vector2(.35,.35),envMapIntensity:1.25});
  /* perfil del cuerpo: el mapa se estira solo a lo alto */
  const pr=[[R*.80,.045],[R*.93,.075],[R*.985,.115],[R,.16],[R,.4],[R,.8],[R,1.10],[R,1.165],[R*.99,1.2],[R*.965,1.232],[R*.93,1.262],[R*.905,1.285]];const B=new T.LatheGeometry(pr.map(p=>V(...p)),q?96:56);{const p=B.attributes.position,u=B.attributes.uv;for(let i=0;i<p.count;i++)u.setY(i,(p.getY(i)-.045)/1.24)}B.computeVertexNormals();
  const al=new T.MeshPhysicalMaterial({color:'#d9dde0',metalness:1,roughness:.22,clearcoat:.4,envMapIntensity:1.3}),brush=new T.MeshPhysicalMaterial({color:'#c6cace',metalness:1,roughness:.34,envMapIntensity:1.15});
  const L=(a,m,s=72)=>{const g=new T.LatheGeometry(a.map(p=>V(...p)),q?s:40);const k=new T.Mesh(g,m);can.add(k);return k};
  can.add(new T.Mesh(B,body));
  /* borde, tapa hundida con su canal y fondo */
  L([[R*.905,1.284],[R*.90,1.296],[R*.925,1.304],[R*.948,1.316],[R*.952,1.33],[R*.94,1.341],[R*.915,1.343],[R*.893,1.336],[R*.884,1.318],[R*.872,1.285],[R*.852,1.272],[R*.825,1.274],[R*.812,1.288],[R*.80,1.293],[R*.6,1.292],[R*.58,1.288],[R*.2,1.288],[0,1.288]],al);
  L([[0,.05],[R*.5,.035],[R*.66,.012],[R*.70,0],[R*.745,0],[R*.78,.018],[R*.80,.046]],brush);
  /* marca de apertura y anilla */
  const ring=(rx,ry,w,z)=>{const s=new T.Shape();s.absellipse(0,0,rx+w,ry+w,0,Math.PI*2);const ho=new T.Path();ho.absellipse(0,0,rx,ry,0,Math.PI*2,true);s.holes.push(ho);const g=new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:true,bevelSize:.0022,bevelThickness:.0022,bevelSegments:2,curveSegments:26});g.rotateX(-Math.PI/2);const m=new T.Mesh(g,al);m.position.set(0,1.288,z);can.add(m);return m};
  ring(.066,.052,.003,.098);
  {const s=new T.Shape(),w=.056;s.moveTo(-w*.72,.075);s.bezierCurveTo(-w*.9,.11,w*.9,.11,w*.72,.075);s.bezierCurveTo(w*.95,.03,w,-.03,w*.98,-.075);s.bezierCurveTo(w*.9,-.135,-w*.9,-.135,-w*.98,-.075);s.bezierCurveTo(-w,-.03,-w*.95,.03,-w*.72,.075);const o=new T.Path();o.absellipse(0,-.072,.034,.034,0,Math.PI*2,true);s.holes.push(o);const n=new T.Path();n.absellipse(0,.0,.026,.015,0,Math.PI*2,true);s.holes.push(n);
   const g=new T.ExtrudeGeometry(s,{depth:.007,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:18});g.rotateX(-Math.PI/2);g.rotateY(Math.PI);const m=new T.Mesh(g,al);m.position.set(0,1.297,0);m.rotation.x=.05;can.add(m);const rv=new T.Mesh(new T.CylinderGeometry(.014,.017,.012,20),al);rv.position.set(0,1.308,-.0);can.add(rv)}
  can.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  /* gotas con volumen */
  if(q){const n=170,dg=new T.SphereGeometry(1,10,8),dm=new T.MeshPhysicalMaterial({color:'#ffffff',roughness:.02,metalness:0,transparent:true,opacity:.34,envMapIntensity:2.6,clearcoat:1,depthWrite:false}),I=new T.InstancedMesh(dg,dm,n),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,y=.17+rnd()*.98,s=.0028+Math.pow(rnd(),3)*.0085;E.set(0,a,0);M.compose(new T.Vector3(Math.sin(a)*R,y,Math.cos(a)*R),Q.setFromEuler(E),new T.Vector3(s,s*(1.1+rnd()*.5),s*.55));I.setMatrixAt(i,M)}can.add(I)}
  /* frente mirando a +z: en LatheGeometry u=0 esta en +z */
  can.children[0].rotation.y=-Math.PI/2;can.userData={body,H};return can;
}
/* cubo de hielo con esquinas gastadas */
export function ice(n){
  const g=new T.BoxGeometry(1,1,1,7,7,7),p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=v.clone().clampScalar(-.36,.36),d=v.clone().sub(a);if(d.lengthSq()>0)d.normalize().multiplyScalar(.14);v.copy(a).add(d);const w=1+.03*Math.sin(v.x*9+v.y*7)*Math.sin(v.z*8+2);p.setXYZ(i,v.x*w,v.y*w,v.z*w)}g.computeVertexNormals();
  const m=new T.MeshPhysicalMaterial({color:'#d9eefb',roughness:.09,transparent:true,envMapIntensity:2.1,clearcoat:1,side:T.DoubleSide,depthWrite:true});
  m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vI;').replace('#include <begin_vertex>','#include <begin_vertex>\nvI=position;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vI;').replace('#include <opaque_fragment>','float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),1.6);float cl0=smoothstep(.35,.0,length(vI*vec3(1.,1.3,1.)))*.5+.5*smoothstep(.02,.0,abs(sin(vI.x*23.+vI.y*17.)*sin(vI.z*19.+vI.x*11.))-.02);diffuseColor.a=clamp(.30+.62*fr+.18*cl0,0.,.94);outgoingLight+=vec3(.75,.92,1.)*(.05+.16*fr+.07*cl0);\n#include <opaque_fragment>')};
  const I=new T.InstancedMesh(g,m,n);I.castShadow=true;return I;
}
