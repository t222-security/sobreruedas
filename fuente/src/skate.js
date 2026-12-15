import * as T from 'three';
import {gunzipSync} from 'fflate';

/* ---------- geometría empaquetada ---------- */
export function unpack(gz){
  const u=gunzipSync(new Uint8Array(gz)),hl=new DataView(u.buffer,u.byteOffset).getUint32(0,true),meta=JSON.parse(new TextDecoder().decode(u.subarray(4,4+hl))),base=4+hl,out={};
  for(const k in meta.p){out[k]={};for(const l in meta.p[k]){
    const [o,n,c]=meta.p[k][l],g=new T.BufferGeometry();let q=base+o;
    const P=new Float32Array(n*3),N=new Int8Array(n*4),A=new Uint8Array(n*4),I=new Uint16Array(c),t=c/3;
    for(let d=0;d<3;d++){let v=0;for(let i=0;i<n;i++){const z=u[q+i]|u[q+n+i]<<8;v+=(z>>>1)^-(z&1);P[i*3+d]=v*meta.s}q+=2*n}
    for(let d=0;d<4;d++){let v=0;for(let i=0;i<n;i++){v=(v+u[q+i])<<24>>24;if(d<3)N[i*4+d]=v;else A[i*4]=v*2}q+=n}
    let hw=-1;for(let i=0;i<c;i++){const a=i%3,j=(i-a)/3,z=u[q+a*2*t+j]|u[q+(a*2+1)*t+j]<<8;const v=hw+1-z;I[i]=v;if(v>hw)hw=v}
    g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('ao',new T.BufferAttribute(A,4,true));g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingSphere();out[k][l]=g;
  }}
  return out;
}

/* ---------- material con sombra horneada y calcomanía ---------- */
export const uni={aoK:{value:1}};const ZERO={value:0},ONE={value:1};
const BEND='float bw=smoothstep(1.95,2.65,position.y)*uFlex;float bc=cos(bw),bs=-sin(bw);';
const BP='vec2 bq=transformed.xy-vec2(-.55,2.12);transformed.xy=vec2(-.55,2.12)+vec2(bq.x*bc-bq.y*bs,bq.x*bs+bq.y*bc);';
export function depthMat(flex){const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.onBeforeCompile=s=>{s.uniforms.uFlex=flex;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uFlex;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+BEND+BP)};return m}
export function mat(o,ex={}){
  const m=new T.MeshPhysicalMaterial(o);
  m.userData.hot={value:0};
  m.onBeforeCompile=s=>{
    s.uniforms.aoK=ex.aoK||uni.aoK;s.uniforms.hot=m.userData.hot;s.uniforms.uFlex=ex.flex||ZERO;s.uniforms.uMir=ex.mir||ONE;if(ex.decal)s.uniforms.decal={value:ex.decal};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 ao;uniform float uFlex;varying float vAo;varying vec3 vOp;varying vec3 vOn;').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+BEND+'objectNormal.xy=vec2(objectNormal.x*bc-objectNormal.y*bs,objectNormal.x*bs+objectNormal.y*bc);').replace('#include <begin_vertex>','#include <begin_vertex>\n'+BP+'vAo=ao.x;vOp=position;vOn=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float aoK;uniform float hot;uniform float uMir;varying float vAo;varying vec3 vOp;varying vec3 vOn;'+(ex.decal?'uniform sampler2D decal;':''))
      .replace('#include <color_fragment>','#include <color_fragment>\n'+(ex.decal?`vec2 duv;${ex.decalUv};vec4 dc=texture2D(decal,duv);float dm=smoothstep(.45,.7,abs(normalize(vOn).z))*step(0.,duv.x)*step(duv.x,1.)*step(0.,duv.y)*step(duv.y,1.);diffuseColor.rgb=mix(diffuseColor.rgb,dc.rgb,dc.a*dm);`:''))
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(ex.groove?`float gd=${ex.groove};float gw=fwidth(gd)+.0035;float gv=1.-smoothstep(.009,.009+gw*1.5,abs(gd));vec3 gn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));vec3 gg=dFdx(gd)*cross(dFdy(-vViewPosition),normal)+dFdy(gd)*cross(normal,dFdx(-vViewPosition));float ge=smoothstep(.034,.012,abs(gd))*sign(gd);normal=normalize(normal-normalize(gg+1e-6)*ge*.45);`:'float gv=0.;')).replace('#include <clearcoat_normal_fragment_begin>','vec3 clearcoatNormal=normal;')
      .replace('#include <opaque_fragment>','float aoF=mix(1.,vAo,aoK);aoF=aoF*aoF*.35+aoF*.65;aoF*=1.-.86*gv;outgoingLight*=aoF;outgoingLight+=hot*vec3(1.,.16,.12)*(.35+.65*pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),1.5));\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=>'sr'+(ex.decal?'d'+ex.decalUv:'')+(ex.groove||'');
  return m;
}

/* ---------- rueda ---------- */
function ringText(txt,fg,bg){
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,512,512);
  x.translate(256,256);x.fillStyle=fg;x.font='italic 900 46px Archivo,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
  const seg=[...txt];const R=196;const tot=seg.reduce((a,ch)=>a+x.measureText(ch).width+3,0);let a=0;const k=Math.PI*2/(2*Math.PI*R)*((2*Math.PI*R)/tot);
  seg.forEach(ch=>{const w=x.measureText(ch).width+3;a+=w/2*k;x.save();x.rotate(a);x.translate(0,-R);x.fillText(ch,0,0);x.restore();a+=w/2*k});
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
export function wheelParts(q=1){
  const V=(a,b)=>new T.Vector2(a,b);
  // uretano: perfil redondeado
  const prof=[];const w=.12,R=.40,r0=.215;
  prof.push(V(r0,-.085),V(r0+.012,-.098));prof.push(V(.30,-.113),V(.335,-.112));
  const RS=q?12:7;for(let i=0;i<=RS;i++){const a=-Math.PI/2+Math.PI*i/RS;prof.push(V(.335+.065*Math.pow(Math.max(Math.cos(a),0),.78),.112*Math.sin(a)))}
  prof.push(V(.30,.113),V(r0+.012,.098),V(r0,.085));
  const tire=new T.LatheGeometry(prof,q?44:22);tire.rotateX(Math.PI/2);
  const p=tire.attributes.position,uv=tire.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getZ(i)>0?p.getX(i):-p.getX(i))/.8+.5,p.getY(i)/.8+.5);
  // núcleo con radios
  const sh=new T.Shape();sh.absarc(0,0,.222,0,Math.PI*2);const n=5;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,h=new T.Path(),a0=a+.17,a1=a+Math.PI*2/n-.17;h.absarc(0,0,.185,a0,a1,false);h.absarc(0,0,.128,a1-.1,a0+.1,true);h.closePath();sh.holes.push(h)}
  const b=new T.Path();b.absarc(0,0,.085,0,Math.PI*2,true);sh.holes.push(b);
  const hub=new T.ExtrudeGeometry(sh,{depth:.13,bevelEnabled:true,bevelSize:.008,bevelThickness:.012,bevelSegments:q?2:1,curveSegments:q?14:6});hub.translate(0,0,-.065);
  // rodamiento: aro, tapa y aro interior
  const bp=[[.038,-.03],[.038,.03],[.052,.033],[.055,.024],[.090,.024],[.094,.033],[.110,.031],[.110,-.031],[.094,-.033],[.090,-.024],[.055,-.024],[.052,-.033],[.038,-.03]].map(q=>V(...q));
  const bear=new T.LatheGeometry(bp,q?26:12);bear.rotateX(Math.PI/2);
  // tornillo
  const ax=new T.LatheGeometry([V(0,-.26),V(.036,-.26),V(.036,.235),V(.085,.235),V(.088,.245),V(.080,.272),V(.048,.276),V(.044,.262),V(.040,.25),V(0,.25)],q?18:8);ax.rotateX(Math.PI/2);
  const nut=new T.LatheGeometry([V(0,-.262),V(.04,-.262),V(.045,-.276),V(.080,-.272),V(.088,-.245),V(.085,-.235),V(0,-.235)].reverse(),q?18:8);nut.rotateX(Math.PI/2);
  for(const g of [ax,nut,bear,hub,tire])g.computeVertexNormals&&g!==tire&&g.computeVertexNormals();
  return{tire,hub,bear,ax,nut};
}
const addAo=(g,f)=>{const n=g.attributes.position.count,a=new Uint8Array(n*4);const p=g.attributes.position;for(let i=0;i<n;i++)a[i*4]=255*Math.min(1,Math.max(0,f?f(p.getX(i),p.getY(i),p.getZ(i)):1));g.setAttribute('ao',new T.BufferAttribute(a,4,true));return g};

/* ---------- calcomanía con el logo del equipo ---------- */
export function logoTex(svgPath,color){
  const c=document.createElement('canvas');c.width=1024;c.height=740;const x=c.getContext('2d');x.scale(1024/1296,1024/1296);x.fillStyle=color;x.fill(new Path2D(svgPath),'evenodd');
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}

export const X=[-1.245,-.415,.415,1.245];
const WPS={};let RT=null;
/* pal: colores de cada pieza */
export function makeSkate(G,pal,o={}){
  const l=o.lod||'hi';if(!WPS[l]){const w=WPS[l]=wheelParts(l==='hi'?1:0);addAo(w.hub,(x,y,z)=>(.45+.55*Math.min(1,Math.abs(z)/.07))*(Math.hypot(x,y)>.2?.75:1));addAo(w.bear);addAo(w.ax);addAo(w.nut);addAo(w.tire,(x,y,z)=>.55+.45*Math.min(1,(Math.hypot(x,y)-.2)/.08))}const WP=WPS[l];
  const flex={value:0},mir={value:o.left?-1:1};const root=new T.Group(),P={};const aoK=o.aoK||{value:1};
  const M={
    shell:mat({color:pal.shell,roughness:.34,clearcoat:.9,clearcoatRoughness:.12,envMapIntensity:1},{aoK,flex,mir,groove:'min(abs(vOp.y-(1.36+.20*smoothstep(.5,-1.3,vOp.x)+.10*smoothstep(.7,1.5,vOp.x))),vOp.y>1.40?abs(vOp.x-(1.12-.35*(vOp.y-1.2))):9.)',decal:o.decal,decalUv:o.decal?'duv=vec2(((vOn.z>0.?vOp.x:-vOp.x)-(vOn.z>0.?-1.22:.50))/.72,(vOp.y-1.46)/.52)':''}),
    cuff:mat({color:pal.cuff,roughness:.36,clearcoat:.85,clearcoatRoughness:.14},{aoK,flex,mir,groove:'max(abs(vOp.y-(3.10+.12*(vOp.x+.5))),(vOp.x+.52)*2.)',decal:o.decal2,decalUv:o.decal2?'duv=vec2((vOn.z*uMir>0.?vOp.x+1.06:-vOp.x-.20)/.86,(vOp.y-2.33)/.62)':''}),
    liner:mat({color:pal.liner,roughness:.92,sheen:.6,sheenRoughness:.6,sheenColor:new T.Color('#777')},{aoK,flex,mir}),
    tongue:mat({color:pal.tongue,roughness:.85,sheen:.8,sheenRoughness:.5,sheenColor:new T.Color(pal.tongue).lerp(new T.Color('#fff'),.35)},{aoK,flex,mir}),
    frame:mat({color:pal.frame,roughness:.33,metalness:.8,clearcoat:.35},{aoK,flex,mir}),
    strap:mat({color:pal.strap,roughness:.6},{aoK,flex,mir}),
    buckle:mat({color:pal.buckle,roughness:.3,clearcoat:.6},{aoK,flex,mir}),
    laces:mat({color:pal.laces,roughness:.85},{aoK,flex,mir}),
    guard:mat({color:pal.guard,roughness:.55},{aoK,flex,mir})
  };
  const dm=depthMat(flex);if(o.left)root.scale.z=-1;
  for(const k in M){const m=new T.Mesh(G[k][l]||G[k].lo,M[k]);m.customDepthMaterial=dm;m.name=k;m.castShadow=o.shadow!==false;m.receiveShadow=o.shadow!==false&&l==='hi';P[k]=m;root.add(m)}
  const tireM=mat({color:'#fff',map:o.plain?null:(RT=RT||{})[pal.wheel]||(RT[pal.wheel]=ringText(' SOBRE RUEDAS ✦ 80 MM ✦',pal.wheelInk||'#7a3b00',pal.wheel)),roughness:.32,clearcoat:.5,clearcoatRoughness:.3,emissive:pal.wheel,emissiveIntensity:.10},{aoK:{value:1}});if(o.plain)tireM.color.set(pal.wheel);
  const hubM=mat({color:pal.hub,roughness:.35,clearcoat:.5},{aoK:{value:1}}),bearM=mat({color:'#d9dce0',metalness:1,roughness:.2},{aoK:{value:1}}),shieldM=bearM,axM=mat({color:'#c9ccd1',metalness:1,roughness:.25},{aoK:{value:1}});
  M.tire=tireM;M.hub=hubM;M.bear=bearM;M.ax=axM;
  P.wheels=X.map(x=>{const g=new T.Group();g.position.set(x,.4,0);if(o.left)g.scale.z=-1;const spin=new T.Group();g.add(spin);
    const t=new T.Mesh(WP.tire,tireM),h=new T.Mesh(WP.hub,hubM),b1=new T.Mesh(WP.bear,bearM),b2=new T.Mesh(WP.bear,bearM);b1.position.z=.055;b2.position.z=-.055;spin.add(t,h,b1,b2);
    const a=new T.Mesh(WP.ax,axM),n=new T.Mesh(WP.nut,axM);g.add(a,n);for(const m of [t,h])m.castShadow=o.shadow!==false;t.receiveShadow=h.receiveShadow=o.shadow!==false&&l==='hi';root.add(g);return{g,spin,t,h,b1,b2,a,n}});
  return{root,P,M,aoK,flex,left:!!o.left,spin(a){for(const w of P.wheels)w.spin.rotation.z=a}};
}
export function makeHelmet(c){
  const g=new T.Group(),aoK={value:1};const a=mat({color:c,roughness:.3,clearcoat:1,clearcoatRoughness:.1},{aoK}),b=mat({color:'#1b1b1e',roughness:.8},{aoK});
  const h=new T.Mesh(undefined,a),s=new T.Mesh(undefined,b);h.castShadow=s.castShadow=true;g.add(h,s);h.visible=s.visible=false;g.userData={M:[a,b],set(H){h.geometry=H.helmet.hi;s.geometry=H.hstrap.hi;h.visible=s.visible=true}};return g;
}

/* ---------- luz de estudio para reflejos ---------- */
export function studio(renderer,sky='#ffffff',ground='#6b4a3a',warm='#ffd2a0'){
  const s=new T.Scene();const dome=new T.Mesh(new T.SphereGeometry(20,24,16),new T.ShaderMaterial({side:T.BackSide,uniforms:{a:{value:new T.Color(sky).multiplyScalar(.75)},b:{value:new T.Color(ground).multiplyScalar(.5)}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b;void main(){float h=normalize(p).y;gl_FragColor=vec4(mix(b,a,smoothstep(-.25,.55,h)),1.);}'}));s.add(dome);
  const box=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  box('#ffffff',5,-4,9,5,7,4);box('#ffffff',3.2,9,4,5,2,8);box(warm,3.5,-10,2,-3,3,9);box('#ffffff',2.2,0,3,-11,12,2);box('#15151a',1,0,-2,10,14,3);
  const g=new T.PMREMGenerator(renderer),t=g.fromScene(s,.03).texture;g.dispose();return t;
}
