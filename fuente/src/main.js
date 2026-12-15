import * as T from 'three';
import {unpack,makeSkate,makeHelmet,studio,logoTex,mat} from './skate.js';
import {cl,mix,ss,key,stride,lerpP,rotY,place,low as lowest,ramp} from './motion.js';
import {FL,floorMat,dome,parts,trail,word,poster} from './fx.js';
import {makeCan,ice} from './can.js';
import {makeWorld} from './world.js';
import {mixer} from './trans.js';
import GL from './glyphs.json';
import LOGO from './logo.txt';

const U=p=>{const v=window.SR.m[p];return v?p+'?v='+v:p},SLOW=!!window.SR.slow;
const $=i=>document.getElementById(i),D=document,root=D.documentElement,rad=d=>d*Math.PI/180,PI=Math.PI;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,VID=window.SR.videos,N=VID.length;

/* ===== secciones ===== */
const st=[...D.querySelectorAll('[data-k]')].map(el=>({el,k:el.dataset.k,tx:el.querySelector('.pin,.box'),p:0,sp:0}));const by={};st.forEach(s=>by[s.k]=s);
let W=1,H=1,VH=1,narrow=false;
function measure(){VH=innerHeight;for(const s of st){s.top=s.el.getBoundingClientRect().top+scrollY;s.hh=s.el.offsetHeight;s.hold=Math.max(1,s.hh-VH)}const x=by.videos&&by.videos.el.querySelector('.txt');if(x)by.videos.tb={l:x.offsetLeft+x.offsetWidth,t:x.offsetTop}}
const V0=.17,V1=.40,vraw=y=>{const s=by.videos;return cl((y-s.top-V0*VH)/Math.max(1,s.hold-V1*VH))*(N-1)},vy=i=>{const s=by.videos;return s.top+V0*VH+Math.max(1,s.hold-V1*VH)*cl(i,0,N-1)/(N-1)};
let pick=-1,pickT=0;
const nav=$('nav'),kmn=$('kmn'),kmb=$('kmb');let vi=-1,lastKm=-1,SRf=null;const hoja=$('hoja');let hr={top:9e9,bottom:9e9};
/* titulos: cada palabra entra con empuje */
if(!RM)D.querySelectorAll('.txt h2,.hero h1,.fin h2').forEach(h=>{const w=h.textContent.split(' ');h.setAttribute('aria-label',h.textContent);h.innerHTML=w.map((q,i)=>`<span class="wd" aria-hidden="true"><i style="--i:${i}">${q}</i></span>`).join(' ')});
function ui(){
  const y=scrollY;for(const s of st)s.p=cl((y-s.top)/s.hold);
  let c=st[0];for(const s of st)if(y+(s.k==='pagar'?40:VH*.42)>=s.top)c=s;let t=c.el.dataset.nav||'l';{const g=by.pagar,q=g.tx.getBoundingClientRect();if(q.top<74&&q.bottom>64)t='s';else if(c.k==='pagar')t=y>g.top+g.hold-VH*.08?'r':'d'}hr=hoja.getBoundingClientRect();if(hr.top<50&&hr.bottom>50)t='w';if(nav.dataset.t!==t)nav.dataset.t=t;
  const p=by.ruta.p,km=Math.round(cl((p-.04)/.90)*130);if(km!==lastKm){lastKm=km;kmn.textContent=km;kmb.style.transform=`scaleX(${km/130})`;$('kmk').style.left=km/130*100+'%'}
  for(const s of st){const a=y+VH*.62>s.top&&y<s.top+s.hh-VH*.25;if(s.a!==a){s.a=a;s.el.classList.toggle('in',a)}}
  const rw=vraw(y);if(pick>=0&&(Math.abs(rw-pick)<.2||performance.now()-pickT>1700))pick=-1;const i=pick>=0?pick:Math.round(rw);if(i!==vi){vi=i;const v=VID[i];$('vt').textContent=v.titulo;$('vv').textContent=v.vistas;$('vc').textContent=`${i+1} de ${N}`;$('va').href='https://www.facebook.com/reel/'+encodeURIComponent(v.id)}if(SRf)SRf(i)
}
const goVid=(i,b)=>{i=Math.round(cl(i,0,N-1));pick=i;pickT=performance.now();scrollTo({top:vy(i),behavior:b||(RM?'instant':'smooth')})};
$('vprev').onclick=()=>goVid(vi-1);$('vnext').onclick=()=>goVid(vi+1);measure();

const cv=$('gl');let R;if(!window.SR.lite)try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){}
if(!R)flat();else{espera();boot().catch(e=>{console.error(e);flat()})}
function foto2d(){if(SRf)return;const fi=new Image();fi.className='fbv';fi.alt='';by.videos.tx.append(fi);let l=-1;SRf=i=>{if(i===l||by.videos.top-scrollY>VH*1.6)return;l=i;const f=VID[i].foto;fi.onerror=()=>{fi.onerror=null;fi.src='img/'+f+'.jpg'};fi.src=U('img/h-'+f+'.webp')}}
/* mientras baja el modelo la pagina ya se puede leer y usar */
const pre=()=>ui();function espera(){foto2d();addEventListener('scroll',pre,{passive:true});setTimeout(()=>{if(!root.classList.contains('on3d'))$('fb').src=U('img/patin.webp')},SLOW?0:1200);ui()}
function flat(){root.classList.add('no3d');$('fb').src=U('img/patin.webp');foto2d();addEventListener('scroll',ui,{passive:true});addEventListener('resize',()=>{measure();ui()});ui();window.SRtier=()=>{};window.SR.listo&&window.SR.listo()}

async function boot(){
  const low=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4&&Math.min(innerWidth,innerHeight)<560;
  R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.05;R.autoClear=false;R.setClearColor(0,0);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.transmissionResolutionScale=.6;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.5,700);S.environment=studio(R);S.fog=new T.Fog('#fff',20,80);
  const key1=new T.DirectionalLight('#fff',2.6);key1.castShadow=true;const sm=low?1024:2048;key1.shadow.mapSize.set(sm,sm);key1.shadow.bias=-.0006;key1.shadow.normalBias=.035;key1.shadow.radius=4;S.add(key1,key1.target);
  const rim=new T.DirectionalLight('#ffd9b0',1.2),fill=new T.HemisphereLight('#fff','#888',.5);S.add(rim,rim.target,fill);
  let dpr=Math.min(devicePixelRatio||1,low?1.2:1.75);
  function size(){W=cv.clientWidth;H=cv.clientHeight;narrow=W<700||W/H<1;R.setPixelRatio(dpr);R.setSize(W,H,false);cam.aspect=W/H;measure()}
  size();let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth!==lw||Math.abs(innerHeight-lh)>130){lw=innerWidth;lh=innerHeight;size()}});new ResizeObserver(measure).observe(D.body);

  /* ---- cargar ---- */
  const bar=$('lb');
  const baja=async(p,f,pr)=>{for(let k=0;;k++)try{const res=await(!k&&pr||fetch(U(p)));if(!res.ok)throw new Error(p+' '+res.status);const rd=res.body.getReader(),ch=[];let got=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;f&&f(got)}const all=new Uint8Array(got);let o=0;for(const c of ch){all.set(c,o);o+=c.length}return unpack(all)}catch(e){if(k>2)throw e;await new Promise(r=>setTimeout(r,1500*(k+1)))}};
  const G=await baja('patin-base.bin',n=>{bar.style.transform=`scaleX(${Math.min(1,n/window.SR.bytes)*.9})`},window.SR.bin);
  await Promise.race([D.fonts.load('900 40px "Archivo Black X"'),new Promise(r=>setTimeout(r,1500))]);
  /* el piso empieza liso y toma su textura en cuanto llega */
  {const g=new T.DataTexture(new Uint8Array([128,150,128,255]),1,1);g.needsUpdate=true;FL.tex.value=g;const p=new Promise(r=>new T.TextureLoader().load(U('img/piso.webp'),t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;FL.tex.value=t;window.SRdirty&&window.SRdirty();r()},undefined,r));await Promise.race([p,new Promise(r=>setTimeout(r,SLOW?0:500))])}bar.style.transform='scaleX(.95)';

  /* ---- patines: siempre en par, derecho e izquierdo ---- */
  const lt=logoTex(LOGO,'#17171a'),lw2=logoTex(LOGO,'#ffffff');
  const base={shell:'#f6f5f2',cuff:'#f6f5f2',liner:'#1a1a1d',tongue:'#d7262e',frame:'#70747d',strap:'#1c1c1f',buckle:'#d7262e',laces:'#f4f4f0',guard:'#1d1d20',wheel:'#ffb81c',hub:'#f4f2ee'};
  const lod=low?'lo':'hi',mk=(pal,o)=>[makeSkate(G,pal,{...o}),makeSkate(G,pal,{...o,left:true})];
  const A=mk(base,{decal2:lt,lod});A.forEach(s=>S.add(s.root));const[Rt,Lf]=A;
  const PAL=[{shell:'#1d1e22',cuff:'#1d1e22',liner:'#101012',tongue:'#2b2d33',buckle:'#8fd61f',laces:'#8fd61f',guard:'#0e0e10',wheel:'#8fd61f',hub:'#f4f2ee',strap:'#0f0f11',frame:'#9a9ea6',d:lw2},{shell:'#f4d40e',cuff:'#f4d40e',liner:'#1a1a1d',tongue:'#1a1a1d',buckle:'#1a1a1d',laces:'#1a1a1d',guard:'#1a1a1d',wheel:'#f2f2ee',hub:'#1a1a1d',strap:'#1a1a1d',frame:'#70747d',d:lt},{shell:'#d7262e',cuff:'#d7262e',liner:'#1a1a1d',tongue:'#f6f5f2',buckle:'#f6f5f2',laces:'#f6f5f2',guard:'#1a1a1d',wheel:'#f2f2ee',hub:'#1a1a1d',strap:'#1a1a1d',frame:'#70747d',d:lw2},{shell:'#1f6fd0',cuff:'#f6f5f2',liner:'#1a1a1d',tongue:'#1f6fd0',buckle:'#1a1a1d',laces:'#f6f5f2',guard:'#1a1a1d',wheel:'#ff7a1a',hub:'#f4f2ee',strap:'#1a1a1d',frame:'#70747d',d:lt}];
  const crew=PAL.map(p=>mk(p,{lod:'lo',plain:true,decal2:p.d}));crew.flat().forEach(s=>{s.root.visible=false;S.add(s.root)});

  const sky=dome();S.add(sky);const C=h=>new T.Color(h),tmp=new T.Color();
  const solid=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.62,envMapIntensity:.55,...o});
  const floor=(g,o,w=240)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w),floorMat(o));m.rotation.x=-PI/2;m.receiveShadow=true;g.add(m);return m};
  const sets={};const mkSet=(k,o)=>{const g=new T.Group();g.visible=false;S.add(g);const s=sets[k]={k,g,t:0,dist:0,fog:[26,95],hor:C('#888'),top:C('#888'),glow:C('#fff'),gk:.0,key:2.6,keyC:C('#fff'),rimC:C('#ffd9b0'),rimI:1.2,fillI:.5,env:.9,sh:9,lz:[7,11,8],shake:0,R:null,L:null,...o};return s};
  const pairFx=(s,c,o)=>{s.tr=[trail(c,o),trail(c,o)];s.tr.forEach(t=>s.g.add(t.m))};
  const pushTr=(s,life)=>{[s.R,s.L].forEach((p,i)=>{const t=s.tr[i];t.push(s.t,p.x+s.dist,p.z,s.base||0,p.g?1:0,p.w||.17);t.draw(s.t,s.dist,life)})};
  const rnd=(a=1,b)=>b===undefined?(Math.random()-.5)*2*a:a+Math.random()*(b-a);
  const cone0=mkCone(solid);

  /* ================= INICIO: entra a toda velocidad y frena de lado ================= */
  {const s=mkSet('hero',{hor:C('#b0161f'),top:C('#7d0d14'),glow:C('#f2453d'),gk:.5,fog:[22,74],key:3,rimC:C('#ffb3a0'),rimI:1.5,fillI:.45,lz:[6,11,7]});
   floor(s.g,{color:'#b5141d',vr:1.2,ca:'#f3e2dc',paint:'float cr=length(p-vec2(.3,0.));a+=(li(cr-4.7,.13)+li(cr-5.25,.05))*smoothstep(-3.2,-.8,p.x);a+=li(p.y+7.4,.16)*step(-3.,p.x);a+=li(p.x-13.,.14)*step(-7.4,p.y);'});
   const red=solid('#c21620',{roughness:.5});const w=word(GL,'RUEDAS',6.2,1.1,red);w.position.set(-1.5,0,-11.5);s.g.add(w);
   const q=new T.Shape();q.moveTo(0,0);q.lineTo(9,0);q.lineTo(9,4.6);q.lineTo(8,4.6);q.quadraticCurveTo(7.4,.4,0,0);const rp=new T.Mesh(new T.ExtrudeGeometry(q,{depth:9,bevelEnabled:false,curveSegments:24}),red);rp.position.set(11.5,0,-12);rp.castShadow=rp.receiveShadow=true;s.g.add(rp);
   pairFx(s,'#fbe9e2',{alpha:.55});s.dust=parts(150,{type:'puff',color:'#ffc9bf',alpha:.5,k:2.4,g:-.5});s.bits=parts(90,{type:'spark',color:'#ffd27a',alpha:1,k:1.2,g:22,streak:.03});s.g.add(s.dust.m,s.bits.m);
   const psi=-1.95,T0=1.35,T1=2.3,V=21,fin=-.10,S0=V*(T1-T0)/2.4,pos=t=>t<T0?-(T0-t)*V-S0:-S0*Math.pow(1-cl((t-T0)/(T1-T0)),2.4);
   s.sim=dt=>{const t=s.t,d=pos(t),b=ss(T0-.34,T0+.06,t),turn=ss(T0-.10,T0+.26,t)+(t>T0+.26?.07*Math.sin(cl((t-T0-.26)/.5)*PI*2)*Math.exp(-(t-T0)*3):0),idle=ss(T1+.35,T1+1.2,t),i1=Math.sin((t-T1)*1.5),tap=((t-T1)%7.5+7.5)%7.5;
     const out=[1,-1].map(sg=>{const a=stride(t/.82,sg,V,.82),go=rotY({...a,x:a.x+d},psi);
       const lean=-.50*ss(T0-.05,T0+.2,t)*(1-ss(T1-.28,T1+.12,t))+(t>T1-.1?.10*Math.sin(cl((t-T1+.1)/.55)*PI)*Math.exp(-(t-T1)*1.5):0);
       const sc=idle*i1*.26*sg,tp=sg>0&&idle>.9&&tap>5&&tap<6.4?Math.abs(Math.sin((tap-5)/1.4*PI*3)):0;
       const hold={x:d*Math.cos(psi)+(sg>0?.75:-1.05)+sc,z:-d*Math.sin(psi)+(sg>0?.95:-1.15),h:0,yaw:mix(psi,fin+(sg>0?-.05:.06),turn),pitch:tp*.22,roll:lean*(sg>0?1:.86),flex:.10+.26*ss(T0,T0+.2,t)*(1-ss(T1-.2,T1+.25,t))+.03*idle*Math.sin((t-T1)*1.5+1),g:1,u:0};
       const r=lerpP(go,hold,b);r.g=t>T1?0:b<.5?a.g:1;r.w=mix(.17,2.1,ss(T0-.05,T0+.12,t)*(1-ss(T1-.1,T1,t)));r.d=t<T0?d+a.x:-S0+sc;return r});
     s.R=out[0];s.L=out[1];s.shake=.10*ss(T0,T0+.15,t)*(1-ss(T0+.3,T1+.1,t));
     const sp=t>T0-.02?cl((T1-.06-t)/(T1-T0)):0;if(!s.still&&sp>0&&dt>.001)for(const p of out)for(let k=0;k<3;k++){const u=rnd(1.5),X=p.x+Math.cos(p.yaw)*u,Z=p.z-Math.sin(p.yaw)*u,c=Math.cos(psi)*V*sp,n=-Math.sin(psi)*V*sp;s.dust.emit(X,.12,Z+.2,c*.35+rnd(1.5),rnd(.4,2.6)*sp,n*.42+rnd(1.5),rnd(.7,1.5),rnd(.5,1.1));if(Math.random()<.6)s.bits.emit(X,.08,Z+.2,c*.5+rnd(2),rnd(1,6)*sp,n*.55+rnd(2),rnd(.3,.7),rnd(.02,.05))}
     s.dust.t=s.bits.t=t;pushTr(s,4.5)};
   s.keep=0;s.tStill=4.2;
   s.cam=(p,t)=>{const z=ss(0,T1,t);return{az:mix(33,16,z)+p*26,el:mix(5,8.5,z),tx:mix(7.5,.1,ss(.2,1.75,t)),ty:mix(2.5,1.95,z),tz:mix(-11,0,ss(.2,1.75,t)),fw:mix(7.5,5.2,z),fh:mix(6.8,5.0,z),sx:mix(.1,1,ss(.9,2.4,t)),ny:-.03,nz:.95}}}

  /* ================= SALIDA: arranca y agarra ritmo ================= */
  {const s=mkSet('salida',{hor:C('#ffb52b'),top:C('#ff8d1f'),glow:C('#fff0b8'),gk:.8,fog:[24,92],key:3.1,keyC:C('#ffe2b0'),rimC:C('#fff0c0'),rimI:1.6,lz:[-12,6.5,5],fillI:.55});
   s.f=floor(s.g,{color:'#ffae22',ca:'#fff6e0',cb:'#e2721a',paint:'a+=li(p.y-3.6,.12)+li(p.y+3.6,.12);a+=li(p.x-1.75,.22)*step(abs(p.y),3.6);float sg=fract(p.x/4.2);a+=li(p.y,.07)*step(3.,p.x)*step(sg,.54);b+=step(p.y,-5.2)*step(-5.6,p.y);'});
   const am=solid('#ff9d1c',{roughness:.5}),L=64,mv=[],add=(m,x)=>{s.g.add(m);mv.push([m,x])};
   const w=word(GL,'6:40',6.6,1.2,am);w.position.z=-9.5;add(w,10);
   const palm=makeWorld.palm({trunk:'#f58a17',leaf:'#ee7d12'});for(let i=0;i<9;i++){const q=palm.clone();q.position.z=-15-((i*7)%4)*4.4;q.scale.setScalar(1.15+((i*5)%3)*.25);q.rotation.y=i*1.9;add(q,i*L/9+4)}
   const lm=solid('#ef7f16'),lg=solid('#fff3cf',{emissive:'#ffe7a8',emissiveIntensity:.6});for(let i=0;i<4;i++){const g=new T.Group(),a=new T.Mesh(new T.CylinderGeometry(.10,.15,8.4,10),lm);a.position.y=4.2;const b=new T.Mesh(new T.BoxGeometry(.16,.16,2.6),lm);b.position.set(0,8.35,1.1);const c=new T.Mesh(new T.BoxGeometry(.34,.14,.9),lg);c.position.set(0,8.25,2.2);g.add(a,b,c);a.castShadow=b.castShadow=true;g.position.z=-5.9;add(g,i*16+1)}
   pairFx(s,'#fffaf0',{alpha:.8});s.dust=parts(90,{type:'puff',color:'#fff0cf',alpha:.42,k:2,g:-.4});s.g.add(s.dust.m);
   const V=15.5,t0=.75,go=ramp(V,t0,t0+1.9);let lu=0,u0=0;s.enter=()=>{lu=0;u0=0};
   s.sim=dt=>{const t=s.t;s.dist=go(t);const v=V*ss(t0,t0+1.9,t),per=mix(.62,1.02,ss(t0,t0+3,t));if(t>t0)u0+=dt/per;const u=.40+u0,k=ss(t0-.02,t0+.35,t),cr=ss(.1,.55,t)*(1-ss(t0,t0+.3,t));
     const out=[1,-1].map(sg=>{const a=stride(u,sg,Math.max(v,9),per);const rest=sg>0?{x:-.95,z:.95,h:0,yaw:-.92,pitch:0,roll:-.10-.16*cr,flex:.12+.22*cr,g:0,u:0}:{x:.55,z:-.5,h:0,yaw:0,pitch:0,roll:0,flex:.14+.26*cr,g:0,u:0};const r=lerpP(rest,a,k);r.g=k>.6?a.g:0;r.d=s.dist+r.x;return r});s.R=out[0];s.L=out[1];
     const c=Math.floor(u*2);if(c!==lu&&t>t0){lu=c;const p=Math.abs(out[0].z)>Math.abs(out[1].z)?out[0]:out[1];if(!s.still)for(let q=0;q<9;q++)s.dust.emit(p.x-.8+rnd(.5),.1,p.z+rnd(.3),-v*.55+rnd(1.4),rnd(.3,1.8),Math.sign(p.z)*rnd(.5,3),rnd(.5,1),rnd(.35,.8))}
     s.dust.t=t;s.f.material.userData.off.value=s.dist;for(const[m,x]of mv){const q=((x-s.dist)%L+L)%L;m.position.x=q>L*.62?q-L:q}pushTr(s,1.5)};
   s.tStill=4.3;
   s.cam=(p,t)=>{const z=ss(.4,3.2,t);return{az:mix(-26,-10,z)+p*34,el:mix(9,6.5,z),tx:-.1,ty:2.15,tz:0,fw:mix(5.8,6.4,z),fh:5.7,sx:-1,ny:.05,nz:1}}}

  /* ================= CAIDA: la rueda muerde una piedra ================= */
  {const s=mkSet('caida',{hor:C('#3a3e46'),top:C('#1f2227'),glow:C('#8a93a3'),gk:.5,fog:[20,72],key:3.3,keyC:C('#fff0dc'),rimC:C('#9fc0ff'),rimI:1.7,fillI:.4,lz:[8,10,4]});
   floor(s.g,{color:'#4b4d52',vr:1.5,rough:.86,bump:.10,k:.11,ca:'#e9e5d8',cb:'#ffc021',paint:'vec2 q=vec2(.4*p.x+.9165*p.y,-.9165*p.x+.4*p.y);b+=li(q.y-5.4,.13)+li(q.y-5.95,.13);a+=li(q.y+6.2,.14);'});
   const psi=-1.16,OX=5.6,loc=p=>rotY({...p,x:p.x-OX},psi);
   const po=poster(U('img/caida.webp'),3.9,5.1,{foot:1.1});po.position.set(-.3,3.75,-10.5);po.rotation.set(-.05,-.30,0);s.g.add(po);s.load=()=>po.userData.load();
   const sg0=new T.IcosahedronGeometry(.34,3);{const p=sg0.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.22*Math.sin(x*11+1)*Math.sin(z*9+y*7);p.setXYZ(i,x*k*1.2,y*k*.8,z*k)}sg0.computeVertexNormals()}const stone=new T.Mesh(sg0,solid('#b9b2a4',{roughness:.95}));stone.castShadow=stone.receiveShadow=true;s.g.add(stone);
   for(const[x,z]of[[-7.4,-9],[-9.6,-13.5]]){const q=cone0.clone();q.position.set(x,0,z);s.g.add(q)}
   pairFx(s,'#1c1d20',{alpha:.5});s.dust=parts(140,{type:'puff',color:'#b9b6ae',alpha:.42,k:2.2,g:-.3});s.sp=parts(160,{type:'spark',color:'#ffb33a',alpha:1.4,k:.9,g:24,streak:.028,add:true});s.g.add(s.dust.m,s.sp.m);
   const V=16,TH=1.34;s.loop=8.2;
   const R1={x:[-1,-40.2,0,-24.2,TH-.02,-3.08,TH,-2.76,1.56,-2.2,1.80,.4,2.08,3.2,2.5,5.5,3.05,6.5,4.35,6.5,4.95,6.7,5.6,6.7],h:[TH,0,1.50,.25,1.75,1.35,1.95,.9,2.08,0,2.2,.16,2.3,0],pitch:[TH-.02,0,1.46,-.62,1.66,-1.45,1.92,-.9,2.08,-.18,2.4,0],roll:[1.5,0,1.8,.7,2.08,1.40,2.28,1.46,4.35,1.46,4.66,.85,4.95,.0,5.1,-.08,5.3,0],yaw:[1.5,0,2.08,.25,3.05,1.35,4.35,1.35,4.95,.05,5.4,0],flex:[0,.14,TH,.3,1.6,.0,2.1,-.05,4.3,0,4.95,.42,5.45,.1],z:[0,.72,TH,.62,2.08,1.35,3.05,1.5,4.35,1.5,4.95,.95,5.6,.85]};
   const L1={x:[-1,-39.4,0,-23.4,TH,-2.1,1.62,1.7,1.95,4.2,2.2,5.9,2.9,8.0,3.3,8.2,3.95,8.2,4.5,7.5,5.6,7.5],h:[TH,0,1.50,.5,1.66,0,1.82,.32,2.02,0,2.12,.2,2.24,0],pitch:[TH,0,1.50,.22,1.66,-.12,1.85,-.42,2.1,0],roll:[1.62,0,1.86,-.55,2.04,-1.38,2.2,-1.46,3.95,-1.46,4.25,-.8,4.5,.06,4.7,0],yaw:[1.6,0,2.04,-.3,2.9,-1.0,3.95,-1.0,4.5,-.05,4.8,0],flex:[0,.14,TH,.26,1.66,.46,1.9,.1,3.95,0,4.5,.46,5.3,.12],z:[0,-.72,TH,-.62,1.66,-.5,2.04,-1.1,2.9,-1.6,3.95,-1.6,4.5,-.85,5.6,-.8]};
   const out2=ramp(17,5.85,7.2);let u=0;s.enter=()=>{u=0};const c0=Math.cos(psi),n0=-Math.sin(psi);
   s.sim=dt=>{const t=s.t;if(t<.02){s.tr.forEach(q=>q.clear());u=0}
     const ex=out2(t),rise=ss(5.55,6.0,t);if(t>5.55)u+=dt/.8;const B=ss(.35,.8,t);
     const P=(K,sg)=>{const q={g:1};for(const k in K)q[k]=key(K[k],t);if(t<TH){const a=stride((t-TH)/.95+.05,sg,V,.95,1-B);q.x+=a.x*(1-B);for(const k of['z','flex'])q[k]=mix(a[k],q[k],B);for(const k of['h','yaw','pitch','roll'])q[k]=a[k]+(k==='pitch'?q[k]:0);q.g=a.g}
       /* risa en el piso: los pies patalean */
       const lau=ss(3.25,3.4,t)*(1-ss(3.85,4.0,t));q.yaw+=lau*.10*Math.sin(t*21+sg);q.h+=lau*.06*Math.abs(Math.sin(t*21+sg*2));
       if(t>5.55){const a=stride(.12+u,sg,15,.8),g=a.g;Object.assign(q,lerpP(q,{...a,x:7.1+ex+a.x},rise));q.g=g}
       q.d=t<TH?q.x:sg>0?mix(q.x,-2.8+(t-TH)*16*Math.exp(-(t-TH)*.55),ss(TH,TH+.1,t)*(1-rise)):q.x;q.w=t>2.05&&t<3.1?.7:.17;return loc(q)};
     s.R=P(R1,1);s.L=P(L1,-1);s.shake=.16*Math.exp(-Math.abs(t-2.1)*7)+.07*Math.exp(-Math.abs(t-TH)*9);
     const a=Math.max(0,t-TH),k=loc({x:-.92+5.2*(1-Math.exp(-a*2.4)),z:.62+1.9*(1-Math.exp(-a*2)),yaw:0});stone.position.set(k.x,.16+Math.abs(Math.sin(Math.min(a*5.5,PI*3)))*.8*Math.exp(-a*2.4),k.z);stone.rotation.z=-9*(1-Math.exp(-a*2.2));
     if(!s.still&&dt>.001){if(t>=TH&&t<TH+.09){const q=loc({x:-.92,z:.62,yaw:0});for(let i=0;i<9;i++)s.sp.emit(q.x,.3,q.z,c0*8+rnd(5),rnd(1,8),n0*8+rnd(5),rnd(.25,.6),rnd(.02,.05))}
       for(const[p,a1,b1]of[[s.R,2.06,2.95],[s.L,2.02,2.85]])if(t>a1&&t<b1){const f=1-(t-a1)/(b1-a1);for(let i=0;i<3;i++){const ux=rnd(1.2),X=p.x+Math.cos(p.yaw)*ux,Z=p.z-Math.sin(p.yaw)*ux;s.sp.emit(X,.06,Z,-c0*3*f+rnd(3.5),rnd(1,7)*f,-n0*3*f+rnd(3.5),rnd(.2,.55),rnd(.018,.045));if(i<2)s.dust.emit(X,.1,Z,c0*4*f+rnd(1.4),rnd(.2,1.5),n0*4*f+rnd(1.4),rnd(.7,1.4),rnd(.5,1.1))}}}
     s.dust.t=s.sp.t=t;pushTr(s,5)};
   s.tStill=3.6;
   s.cam=(p,t)=>{const f=ss(1.1,2.3,t),e=ss(5.6,7.4,t);return{az:mix(6,20,f)+p*16,el:mix(9,17,f)-e*4,tx:mix(-1.2,-.1,f),ty:mix(2.5,1.45,f)+e*.6,tz:mix(-3.4,.2,f),fw:mix(7.6,8.3,f),fh:mix(6.8,6.4,f)+e*.6,sx:1,ny:.05,nz:1.02}}}

  /* ================= SALTO: del muelle al agua ================= */
  {const s=mkSet('salto',{hor:C('#f58f57'),top:C('#135f78'),glow:C('#ffd48a'),gk:.8,fog:[40,190],key:3,keyC:C('#ffd9a6'),rimC:C('#ffcf9a'),rimI:2,fillI:.6,lz:[-9,9,6],sh:13});
   const psi=-1.22,OX=7.6,YW=-2.7,ED=1.15,loc=p=>rotY({...p,x:p.x-OX},psi),spl={value:new T.Vector4(0,0,-9,0)},wt={value:0};
   const wm=new T.MeshPhysicalMaterial({color:'#05566a',roughness:.16,metalness:0,envMapIntensity:.17});wm.onBeforeCompile=q=>{q.uniforms.uS=spl;q.uniforms.uW=wt;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=(modelMatrix*vec4(position,1.)).xz;');
     q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;uniform vec4 uS;uniform float uW;vec2 wv(vec2 p){vec2 g=vec2(0.);float a=1.,f=.55;for(int i=0;i<6;i++){float th=float(i)*2.4;vec2 d=vec2(cos(th),sin(th));float ph=dot(d,p)*f+uW*(1.1+.35*float(i));g+=d*cos(ph)*a*f;a*=.62;f*=1.75;}return g;}').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nvec2 wg=wv(vG)*.085/(1.+vViewPosition.z*.018);float rr=length(vG-uS.xy),ag=uS.z;float foam=0.;if(ag>0.){float c=3.6*ag+.6;float e=exp(-pow((rr-c)*.55,2.))*exp(-ag*.75);wg+=normalize(vG-uS.xy+1e-4)*cos((rr-c)*3.4)*e*1.1;foam=smoothstep(1.3+ag*1.5,.2,abs(rr-c*.42))*exp(-ag*1.5)*.9+e*.16;}normal=normalize(normal+(viewMatrix*vec4(wg.x,0.,wg.y,0.)).xyz);')
      .replace('#include <opaque_fragment>','float fre=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.5);outgoingLight+=fre*vec3(.85,.36,.15)*.8;outgoingLight=mix(outgoingLight,vec3(.86,.97,1.),clamp(foam,0.,1.));\n#include <opaque_fragment>')};
   const wa=new T.Mesh(new T.PlaneGeometry(500,500),wm);wa.rotation.x=-PI/2;wa.position.y=YW;wa.receiveShadow=true;s.g.add(wa);
   const dock=new T.Group(),wd=solid('#c98d55',{roughness:.8}),wd2=solid('#a66f3f',{roughness:.85}),n=44,I=new T.InstancedMesh(new T.BoxGeometry(.92,.22,6.6),wd,n),m4=new T.Matrix4();for(let i=0;i<n;i++){m4.makeRotationY(((i*37)%7-3)*.004);m4.setPosition(-.5-i,-.12-((i*13)%5)*.012,((i*29)%7-3)*.05);I.setMatrixAt(i,m4);I.setColorAt(i,C('#ffffff').multiplyScalar(.82+((i*31)%9)*.035))}I.castShadow=I.receiveShadow=true;dock.add(I);
   for(const z of[-2.7,2.7]){const b=new T.Mesh(new T.BoxGeometry(44,.34,.3),wd2);b.position.set(-22,-.42,z);dock.add(b);for(let i=0;i<7;i++){const q=new T.Mesh(new T.CylinderGeometry(.24,.24,6,12),wd2);q.position.set(-.9-i*6.4,-1.4,z*1.17);q.castShadow=true;dock.add(q)}}
   dock.rotation.y=psi;{const q=loc({x:ED,z:0,yaw:0});dock.position.set(q.x,0,q.z)}s.g.add(dock);
   const po=poster(U('img/vuelo.webp'),6.2,8.6,{foot:1.5});po.position.set(-8.2,2.2,-15);po.rotation.set(0,.34,.03);s.g.add(po);s.load=()=>po.userData.load();
   pairFx(s,'#fff3e2',{alpha:.6});s.dr=parts(420,{type:'drop',color:'#d8f6f8',alpha:.95,k:.35,g:17,streak:.022});s.mist=parts(60,{type:'puff',color:'#f2feff',alpha:.42,k:1.6,g:2});s.g.add(s.dr.m,s.mist.m);
   const V=13.5,TO=1.75,AIR=1.95,TE=1.24,LAND=TO+AIR,warp=t=>{const u=cl(t/AIR),m=1.1*AIR;return(u*u*u-2*u*u+u)*m+(-2*u*u*u+3*u*u)*TE+(u*u*u-u*u)*m};
   s.loop=6.4;let done=0,wc=0;s.enter=()=>{done=0};
   s.sim=dt=>{const t=s.t;wc+=dt;if(t<.02){done=0;s.tr.forEach(q=>q.clear())}const out=[1,-1].map(sg=>{let q;if(t<TO){const k=1-ss(.55,1.15,t),a=stride(t/.92+.12,sg,V,.92,k),cr=ss(TO-.62,TO-.2,t)*(1-ss(TO-.14,TO,t));q={...a,x:a.x*k+(t-TO)*V,z:mix(a.z,.62*sg,1-k),flex:mix(a.flex,.12,1-k)+.34*cr,pitch:a.pitch+.16*ss(TO-.16,TO,t)};q.d=q.x}
       else{const tt=t-TO,u=warp(tt)+Math.max(0,tt-AIR)*1.1,m=cl(tt/AIR),y=10.6*u-10*u*u,yw=PI*2*ss(.02,.80,m),tuck=Math.sin(PI*cl(m*1.15)),sx=sg*.25*tuck;q={x:9.2*u+sg*.62*Math.sin(yw)+sx*Math.cos(yw),z:sg*.62*Math.cos(yw)-sx*Math.sin(yw),h:Math.max(y,-9)+(sg>0?.22:0)*tuck,yaw:yw+sg*.08*tuck,pitch:.16*(1-ss(0,.2,m))+.18*tuck-.95*ss(.62,1,m),roll:-sg*.16*tuck,flex:.02+.36*tuck-.2*ss(.6,.95,m),g:0,d:u*V,air:1-cl(m*5)+1}}
       return loc(q)});s.R=out[0];s.L=out[1];
     const e=loc({x:9.2*TE+.9,z:0,yaw:0});wt.value=wc;spl.value.set(e.x,e.z,t>LAND-.05?t-LAND+.06:-9,0);
     if(t>LAND-.06&&!done){done=1;if(!s.still){for(let i=0;i<400;i++){const a=rnd(0,PI*2),r=rnd(.3,1.15),up=rnd(2,14.5)*(1-r*.3),o=rnd(1.2,5.6);s.dr.emit(e.x+Math.cos(a)*r,YW,e.z+Math.sin(a)*r,Math.cos(a)*o,up,Math.sin(a)*o,rnd(.7,1.7),rnd(.035,.10)*(i%12===0?1.8:1),rnd(0,.22))}for(let i=0;i<46;i++){const a=rnd(0,PI*2);s.mist.emit(e.x+Math.cos(a)*.7,YW+.3,e.z+Math.sin(a)*.7,Math.cos(a)*rnd(1,5),rnd(2,9),Math.sin(a)*rnd(1,5),rnd(.6,1.3),rnd(.7,1.6),rnd(0,.15))}}}
     s.shake=t>LAND?.12*Math.exp(-(t-LAND)*5):0;s.dr.t=s.mist.t=t;pushTr(s,1.6)};
   s.tStill=2.7;
   s.cam=(p,t)=>{const c=key([0,-9.5,1.1,-3.6,TO,-1.2,LAND,4.6,7,4.6],t),y=key([0,2,TO-.2,1.9,TO+.9,3.9,LAND,-.9,LAND+1,-1.3],t),q=loc({x:c+2.2,z:0,yaw:0});return{az:mix(18,34,p),el:key([0,7,TO,4.5,TO+1,3.5,LAND,11,7,12],t),tx:q.x,ty:y,tz:q.z,fw:7.6,fh:key([0,7,TO,6.8,TO+1,7.6,LAND,8,7,8],t),sx:-1,ny:.05,nz:1.04}}}

  /* ================= FAMILIA: slalom en fila, esquivando conos ================= */
  {const s=mkSet('familia',{hor:C('#e9e9e6'),top:C('#d6d8da'),glow:C('#ffffff'),gk:.8,fog:[34,108],key:2.9,rimI:1,fillI:.75,env:1,lz:[6,12,-8],sh:16,crew:1});
   s.f=floor(s.g,{color:'#e6e6e2',vr:.55,ca:'#d7262e',cb:'#16161a',paint:'a+=li(p.y-5.2,.14)+li(p.y+5.2,.14);b+=li(p.y,.035);'});
   const K=13,SP=8,cs=[...Array(K)].map(()=>{const q=cone0.clone();q.scale.setScalar(.82);s.g.add(q);return q});s.tr=[...Array(10)].map((_,i)=>{const t=trail(i<2?'#ffb81c':['#7cc414','#e9c500','#d7262e','#1f6fd0'][(i>>1)-1],{alpha:.8,n:60});s.g.add(t.m);return t});
   const V=11.5,Af=1.32,zz=X=>Af*Math.cos(PI*X/SP),zp=X=>-Af*PI/SP*Math.sin(PI*X/SP),zq=X=>-Af*(PI/SP)**2*Math.cos(PI*X/SP);
   s.sim=dt=>{s.dist+=V*dt;const t=s.t;s.f.material.userData.off.value=s.dist;cs.forEach((q,i)=>{const L=K*SP;let x=((i*SP-s.dist)%L+L)%L;if(x>14)x-=L;q.position.set(x,0,0)});
     s.P=[];for(let i=0;i<5;i++)for(const sg of[1,-1]){const x=3.4-i*9.4+(sg>0?2.0:-2.0)-Math.pow(1-cl((t-i*.12)/1.6),3)*26,X=x+s.dist;const q={x,z:zz(X)+(sg>0?.10:-.10),h:0,yaw:-Math.atan(zp(X)),pitch:0,roll:cl(zq(X)*1.9,-.42,.42),flex:.16+.10*Math.abs(Math.sin(PI*X/SP)),g:1,d:X};s.P.push(q);const tr=s.tr[i*2+(sg>0?0:1)];tr.push(t,X,q.z,0,1,.17);tr.draw(t,s.dist,.75)}s.R=s.P[0];s.L=s.P[1]};
   s.tStill=3;s.cam=p=>({az:mix(101,122,p),el:mix(8,14,p),tx:mix(-1.2,-4.5,p),ty:1.5,tz:0,fw:mix(7.6,10.5,p),fh:mix(8.2,9.2,p),sx:narrow?0:mix(.42,.5,p),sy:.02,wide:1,ny:.10,nz:1.06,fov:20})}

  /* ================= RUTA y FINAL: carretera ================= */
  const Wd=makeWorld(S,GL,word);
  {const s=mkSet('ruta',{fog:[34,190],world:1,sh:11,fillI:.4,env:.75,free:0,fix:0});pairFx(s,'#ffd46a',{alpha:.85});const roll=p=>p*176;let u=0;
   s.sim=(dt,sec)=>{const p=sec.sp,go=1-ss(.78,.86,p);s.free+=17*go*dt;const d0=s.dist;s.dist=roll(p)+s.free;if(Math.abs(s.dist-d0)>30)s.tr.forEach(q=>q.clear());const v=Math.abs(s.dist-d0)/Math.max(dt,1e-3);u+=Math.min(1,Math.abs(s.dist-d0)/16.5);if(p>.86&&!s.fix)s.fix=s.free;if(p<.84)s.fix=0;s.pp=p;
     const a=[1,-1].map(sg=>{const q=stride(u,sg,16,1.02,go),br=ss(.90,.965,p),k=Math.sin(br*PI);q.roll+=-.30*k;q.yaw+=br*-.30;q.flex+=.2*k;q.x+=br*(sg>0?.7:-.7);q.d=s.dist+q.x;q.w=mix(.17,1.4,k);q.g=q.g&&v>1.5?1:0;return q});s.R=a[0];s.L=a[1];pushTr(s,1.25)};
   s.tStill=1.1;s.apply=()=>Wd.update(s.dist,s.pp,{sign:roll(1)+(s.fix||s.free),s1:s.s1,narrow});s.enter=()=>{s.s1=s.dist};
   s.cam=p=>({az:key([0,-74,.28,-58,.55,-8,.8,24,1,27],p),el:key([0,9,.3,5.5,.6,7,1,7.5],p),tx:.2,ty:2.0,tz:0,fw:key([0,6,.5,6.6,1,6.4],p),fh:key([0,7.4,.5,7,1,7.4],p),sx:key([0,.15,.5,.3,1,.62],p),sy:-.03,ny:.11,nz:1})}
  {const s=mkSet('final',{fog:[34,190],world:1,sh:11,fillI:.4,env:.7});pairFx(s,'#ffb13a',{alpha:1,add:true,n:110});
   s.sim=(dt,sec)=>{const V=18,p=sec.sp,ad=p*p*26;s.dist+=V*dt;const a=[1,-1].map(sg=>{const q=stride(s.dist/18.5,sg,V,1.03);q.d=s.dist+q.x;q.x+=ad;return q});s.R=a[0];s.L=a[1];a.forEach((q,i)=>{s.tr[i].push(s.t,q.x+s.dist,q.z,0,q.g,.19);s.tr[i].draw(s.t,s.dist,2.1)})};
   s.tStill=1.2;s.apply=()=>Wd.update(s.dist,1.12,{});s.cam=p=>({az:mix(-62,-86,ss(0,.6,p)),el:mix(5.2,5.6,p),tx:1+p*9,ty:2.1,tz:0,fw:5.6,fh:6.4,sx:.75,ny:.02,nz:1})}

  /* ================= VIDEOS: pantallas grandes en piso de espejo, los patines mueven la fila ================= */
  const cards=[],ring=new T.Group(),VS={f:0,drg:0,hv:-1,open:-1};
  {const s=mkSet('videos',{hor:C('#0f0d10'),top:C('#050506'),glow:C('#7a1a1f'),gk:.42,fog:[30,90],key:2.9,rimC:C('#ff8a5a'),rimI:3,fillI:.4,env:.95,lz:[4,12,9],sh:11});
   const HC=13.2,mir=new T.Group(),mring=new T.Group();mir.scale.y=-1;mir.add(mring);s.g.add(ring,mir);
   const fl=floor(s.g,{color:'#040406',vr:.38,k:.045,bump:.012,rough:.8,env:.22,ca:'#b9b2a8',cb:'#ffb81c',alpha:low?1:.58,paint:'a+=li(p.y-2.1,.045)*step(fract(p.x/3.),.5)*.8;'});fl.renderOrder=-1;
   /* etiqueta con las vistas, todas en una sola textura */
   const lc=D.createElement('canvas');lc.width=1024;const LR=Math.ceil(N/4);lc.height=128*LR;{const g=lc.getContext('2d');g.fillStyle='#fff';g.font='900 74px "Archivo Black X",Archivo,sans-serif';g.textBaseline='middle';VID.forEach((v,i)=>{const x=(i%4)*256,y=(i>>2)*128+64;g.fillText(v.vistas,x+4,y+4,248)})}
   const lt2=new T.CanvasTexture(lc);lt2.colorSpace=T.SRGBColorSpace;lt2.anisotropy=8;
   const blank=new T.DataTexture(new Uint8Array([24,24,28,255]),1,1);blank.needsUpdate=true;
   const fd={value:new T.Vector2(-9,-8)},VX='varying vec2 vU;varying vec4 vC;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);vC=gl_Position;}',
    FX=`varying vec2 vU;varying vec4 vC;uniform sampler2D tA,tH,tL;uniform float kh,a,br,hv,sw,px,al,mir;uniform vec2 fd,cell;uniform float cr;uniform vec3 am;
     float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
     void main(){vec2 p=(vU-.5)*vec2(9.,16.);float d=rr(p,vec2(4.5,8.),.5),w=fwidth(d);float A=1.-smoothstep(-w,0.,d);if(A<.004)discard;
      vec2 u=(vU-.5)/mix(1.10,1.03,a)+.5+vec2(px,0.);vec3 c=mir>.5?texture2D(tA,u,3.2).rgb:mix(texture2D(tA,u).rgb,texture2D(tH,u).rgb,kh);
      float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,mix(.62,1.04,a));c*=br;c*=1.-mix(.72,.25,a)*smoothstep(.30,.0,vU.y);
      vec2 q=(vU-vec2(.085,.028))/vec2(.56,.1575);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float t=texture2D(tL,(cell+q)*vec2(.25,cr)).a;c=mix(c,vec3(1.),t*.9*(1.-smoothstep(.1,.6,a))*min(1.,br*1.9));}
      if(mir<.5){/* boton de reproducir */
       float R=1.06*(1.+.12*hv),r=length(p),k=smoothstep(.2,.9,a);float ws=fwidth(r);float ci=1.-smoothstep(R-ws,R,r);vec2 tp=(p-vec2(.07,0.))/R;float tr=max(abs(tp.y)*.866+tp.x*.5,-tp.x)-.235;float wt=fwidth(tr);
       c=mix(c,c*.72,exp(-pow(max(r-R,0.)*1.1,2.))*k*.6);c=mix(c,mix(vec3(1.),am,hv),ci*k*.95);c=mix(c,vec3(.012,.012,.015),(1.-smoothstep(-wt,wt,tr))*k);
       float b=exp(-pow((p.x*.92+p.y*.38-mix(-13.,13.,sw))*.42,2.))*step(.001,sw)*step(sw,.999);c+=b*.20*vec3(1.,.96,.9);
       float bd=smoothstep(-.14-w,-.14,d);c=mix(c,am,bd*smoothstep(.35,1.,a));c=mix(c,vec3(.55),smoothstep(-.07-w,-.07,d)*(1.-smoothstep(.35,1.,a))*.35*(1.+hv));}
      else A*=pow(1.-vU.y,2.6)*.62;
      A*=al*smoothstep(fd.x,fd.y,vC.x/vC.w);gl_FragColor=vec4(c,A);
      #include <colorspace_fragment>
     }`;
   const pg=new T.PlaneGeometry(HC*9/16,HC),amb=C('#ffb81c');
   VID.forEach((v,i)=>{const u={tA:{value:blank},tH:{value:blank},tL:{value:lt2},kh:{value:0},a:{value:0},br:{value:.3},hv:{value:0},sw:{value:0},px:{value:0},al:{value:1},mir:{value:0},fd,cr:{value:1/LR},cell:{value:new T.Vector2(i%4,LR-1-(i>>2))},am:{value:amb}};
     const o={vertexShader:VX,fragmentShader:FX,transparent:true,depthWrite:false,toneMapped:false},m=new T.Mesh(pg,new T.ShaderMaterial({...o,uniforms:u})),r=new T.Mesh(pg,new T.ShaderMaterial({...o,uniforms:{...u,mir:{value:1}}}));
     m.userData={i,u,r,a:0,va:0,pw:0,c:C('#3a2a22')};ring.add(m);mring.add(r);cards.push(m)});
   /* resplandor de la pantalla activa: detras y sobre el piso */
   const gl1=(fs,w,h)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({uniforms:{c:{value:C('#000')},k:{value:1},fd},transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending,vertexShader:VX,fragmentShader:'varying vec2 vU;varying vec4 vC;uniform vec3 c;uniform float k;uniform vec2 fd;void main(){vec2 p=(vU-.5)*2.;float g;'+fs+'gl_FragColor=vec4(c*g*k*smoothstep(fd.x-.1,fd.y+.1,vC.x/vC.w),1.);\n#include <colorspace_fragment>\n}'}));
   const halo=gl1('vec2 q=max(abs(p*vec2(9.2,13.))-vec2(3.4,6.2),0.);g=exp(-length(q)*.62)*(1.-smoothstep(.6,1.,max(abs(p.x),abs(p.y))));',18.4,26),pool=gl1('g=exp(-dot(p*vec2(1.5,1.9),p*vec2(1.5,1.9))*1.6)*(1.-smoothstep(.7,1.,max(abs(p.x),abs(p.y))));',24,15);
   pool.rotation.x=-PI/2;pool.renderOrder=1;s.g.add(halo,pool);
   const ms=low?[]:mk(base,{decal2:lt,lod:'lo'});ms.forEach(k=>{k.root.traverse(o=>{o.castShadow=false});mir.add(k.root)});
   /* fotos: primero la ligera; la grande solo para las que estan cerca del frente */
   const avg=D.createElement('canvas');avg.width=avg.height=4;const ag=avg.getContext('2d',{willReadFrequently:true});
   const img=(src,f)=>{const im=new Image();im.src=src;im.decode().catch(()=>{im.src=src.replace(/img\/[vh]-(.+)\.webp.*/,'img/$1.jpg');return im.decode()}).then(()=>{const t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;f(t,im);window.SRdirty&&window.SRdirty()}).catch(()=>{})};
   const chica=i=>{const v=VID[i],q=cards[i]?.userData;if(!v||q.p)return;q.p=1;img(U('img/v-'+v.foto+'.webp'),(t,im)=>{const d=cards[i].userData;d.u.tA.value=t;d.ok=1;try{ag.drawImage(im,0,0,4,4);const q=ag.getImageData(0,0,4,4).data;let R=0,g=0,b=0,w=0;for(let k=0;k<64;k+=4){const m=Math.max(q[k],q[k+1],q[k+2]),e=.05+(m-Math.min(q[k],q[k+1],q[k+2]))/255;R+=q[k]*e;g+=q[k+1]*e;b+=q[k+2]*e;w+=e}d.c.setRGB(R/w/255,g/w/255,b/w/255,T.SRGBColorSpace);const h={};d.c.getHSL(h);d.c.setHSL(h.h,Math.min(.8,h.s*1.7+.10),.36);d.c.multiplyScalar(cl(.085/(.2126*d.c.r+.7152*d.c.g+.0722*d.c.b+1e-4),.2,2))}catch(e){}})};s.load=()=>{for(let k=-4;k<5;k++)chica(Math.round(VS.f)+k)};
   const big=(i,want)=>{const d=cards[i]?.userData;if(!d)return;if(want&&!d.h){d.h=1;img(U('img/h-'+VID[i].foto+'.webp'),t=>{if(d.h!==1){t.dispose();return}d.h=2;d.u.tH.value=t;d.kh=0})}else if(!want&&d.h===2){d.u.tH.value.dispose();d.u.tH.value=blank;d.u.kh.value=d.kh=0;d.h=0}};
   /* patines */
   pairFx(s,'#ffb81c',{alpha:.8,add:true});s.sp=parts(120,{type:'spark',color:'#ffb84a',alpha:1.2,k:1.1,g:20,streak:.028,add:true});s.g.add(s.sp.m);
   let f=0,v=0,go=0,dir=1,psi=-1.0,u=0,d=0,br=0,q=1,front=0,lay=null,sweep=-1;
   const det=x=>{const n=Math.round(x),r=x-n;return n+Math.sign(r)*.5*Math.pow(Math.abs(r)*2,2.6)};
   s.enter=()=>{f=det(vraw(by.videos.top+by.videos.sp*by.videos.hold));v=go=0;cards.forEach(m=>{m.userData.pw=0});s.sp.clear()};
   s.sim=(dt,sec)=>{const raw=vraw(by.videos.top+sec.sp*by.videos.hold),tg=VS.drg?raw:det(raw),f0=f,hard=RM||s.still;f=hard?tg:f+(tg-f)*(1-Math.exp(-dt*10));VS.f=f;front=pick>=0?pick:Math.round(f);
     const V=cl((f-f0)/Math.max(dt,1e-3)*7,-22,22);if(dt>.001)v=mix(v,V,1-Math.exp(-dt*(Math.abs(V)>Math.abs(v)?9:4.5)));
     cards.forEach((m,i)=>{const e=m.userData,t=i===front?1:0;if(hard){e.a=t;e.pw=1;e.kh=1}else{e.va+=((t-e.a)*130-e.va*17)*dt;e.a+=e.va*dt;e.pw=ss(.05+Math.abs(i-f)*.13,.55+Math.abs(i-f)*.13,s.t);e.kh=cl((e.kh||0)+dt*3)}e.hv=mix(e.hv||0,VS.hv===i?1:0,hard?1:1-Math.exp(-dt*12));if(t&&e.was!==front){e.sw=0}e.was=front;e.sw=cl((e.sw??1)+dt/.9)});
     const av=Math.abs(v),g1=av>1.6?1:0;if(g1){if(Math.sign(v)!==dir&&go<.5)dir=Math.sign(v);else if(Math.sign(v)!==dir)dir=Math.sign(v)}const g0=go;go=mix(go,g1,1-Math.exp(-dt*(g1?9:4)));br=mix(br,g0>go&&go>.06?1:0,1-Math.exp(-dt*10));
     s.dist+=v*dt;d+=av*dt;if(go>.05)u+=dt*mix(.7,1.35,cl(av/18));
     const park=-PI/2+.62*dir,run=dir>0?-.06:-PI+.06;psi+=(mix(park,run,ss(.12,.75,go))-psi)*(1-Math.exp(-dt*8));
     const id=1-go,t=s.t,rk=Math.sin(t*1.45)*.24*id,tp=(t%6.4)>4.6&&(t%6.4)<5.7?Math.abs(Math.sin(((t%6.4)-4.6)/1.1*PI*3))*id:0,[X,Z]=s.pos||[6.4,3.4];
     const P=sg=>{const a=stride(u,sg,Math.max(av,9),.9),r={x:rk*sg+(sg>0?.18:-.18),z:sg*.82,h:0,yaw:-sg*.06,pitch:sg>0?tp*.22:0,roll:-.34*br*(sg>0?1:.8),flex:.12+.22*br+.03*Math.sin(t*1.45+1),g:0,u:0};const o=rotY(lerpP(r,{...a,x:a.x*.8,z:a.z*.86},go),psi,X,Z);o.g=go>.3?a.g:0;o.d=d+rk*sg;return o};s.R=P(1);s.L=P(-1);
     if(!s.still&&br>.3&&av>1.5)for(const p of[s.R,s.L])s.sp.emit(p.x+rnd(.9),.06,p.z+rnd(.3),-v*.5+rnd(2),rnd(1,5),rnd(3),rnd(.2,.5),rnd(.02,.045));s.sp.t=t;pushTr(s,.9)};
   /* encuadre medido contra el texto real, para que nada quede encima de nada */
   s.cam=()=>{const n=narrow,b=by.videos.tb||{l:W*.4,t:H*.7},as=W/H;let vh,cx0,cy0,ty;if(n){q=1.0;const U=HC*q+5.9,r0=70,r1=Math.max(r0+120,b.t-8);vh=Math.max(U*H/(r1-r0),HC*q*9/16/.68/as);cx0=W/2;cy0=(r0+r1)/2;ty=U/2-1.1}
     else{const fr=W-b.l;q=as<1.35?1.18:1;const h=Math.min(H*.755,fr*.64*16/9),w=h*9/16;vh=HC*q*H/h;cx0=b.l+Math.max(30,(fr-w)*(as<1.35?.30:.36))+w/2;cy0=H*.5+20;ty=HC*q/2+.45}
     lay={vh,cx0,cy0,n};s.c=[cx0/W,1-cy0/H];const dist=vh/.4617,re=(1-cx0/W)*vh*as*(dist-4)/dist;s.pos=n?[0,1.2]:[Math.min(HC*q*9/32+3.7,re-2.1),3.0];
     return{az:0,el:n?3:4.2,tx:0,ty,tz:0,fw:.1,fh:vh*(n?.5:.84),sx:(cx0/W-.5)/.235,ny:cy0/H-.5+.215,sy:(cy0/H-.5-.02)/.6,nz:1}};
   s.apply=()=>{const n=narrow,y0=n?4.75:.45,cw=HC*q*9/16,X1=cw*(n?.98:1.0)+.35,X2=cw*.80;fd.value.set(...(n?[-9,-8]:[by.videos.tb.l/W*2-1+.02,by.videos.tb.l/W*2-1+.20]));
     cards.forEach((m,i)=>{const e=m.userData,U=e.u,x=i-f,ax=Math.abs(x),sg=Math.sign(x),a=e.a,vis=ax<5.2||i===front;m.visible=e.r.visible=vis;chica(i);big(i,SLOW?i===VS.open||i===front&&(Math.abs(v)<.4||!!e.h):ax<2.6||i===front||i===VS.open);if(!vis)return;
       const k=mix(.80,1,a)*q*(1+.015*e.hv),c=cl(ax),X=sg*(X1*(c*(1.6-.6*c))+X2*Math.max(0,ax-1)),z=mix(-2.6-ax*.9,1.4,a),ry=-sg*.52*c*(1-a);m.position.set(X,y0+HC*k/2+(1-e.pw)*-.6,z);m.rotation.y=ry;m.scale.set(k,k,1);m.renderOrder=20+z;e.r.position.copy(m.position);e.r.rotation.copy(m.rotation);e.r.scale.copy(m.scale);e.r.renderOrder=-40+z;
       U.a.value=cl(a);U.br.value=(e.ok?1:.5)*mix(.46-.05*Math.min(ax,4)+.22*e.hv,1.02,cl(a))*e.pw;U.hv.value=e.hv;U.sw.value=e.sw;U.px.value=cl(-x,-2,2)*.018;U.kh.value=e.h===2?e.kh:0;U.al.value=VS.open===i?0:1});
     const A0=cards[front],cc=A0.userData.c,kk=A0.userData.pw*(VS.open>=0?.3:1)*cl(A0.userData.a);tmp.copy(cc);halo.position.copy(A0.position);halo.position.z-=.5;halo.scale.setScalar(q);halo.renderOrder=A0.renderOrder-.2;const hc=halo.material.uniforms,pc=pool.material.uniforms,e1=s.still?1:.12;hc.c.value.lerp(cc,e1);pc.c.value.lerp(cc,e1);hc.k.value=.50*kk;pc.k.value=.26*kk*(n?.3:1);pool.position.set(A0.position.x,.012,4.2);s.glow.lerp(tmp.multiplyScalar(.40),e1);s.rimC.copy(hc.c.value).lerp(C('#ffd9b0'),.45);
     ms.forEach((k,i)=>{place(k,i?s.L:s.R)})};
   VS.rect=i=>{view(s,s.cam());s.apply();ring.updateMatrixWorld(true);const m=cards[i];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const a of[-1,1])for(const b of[-1,1]){const p=new T.Vector3(a*HC*9/32,b*HC/2,0).applyMatrix4(m.matrixWorld).project(cam),X=(p.x*.5+.5)*W,Y=(-p.y*.5+.5)*H;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}return{x:x0,y:y0,w:x1-x0,h:y1-y0}};
   VS.step=()=>(HC*q*9/16+.35)/lay.vh*H;s.tStill=1.6}

  /* ================= DONAR: el patin se desarma ================= */
  const helm=makeHelmet('#d7262e'),bottle=mkBottle();let tier=window.SR.amt||25;window.SRtier=v=>{tier=v};
  let casco=0;
  {const s=mkSet('donar',{hor:C('#ededeb'),top:C('#dcdedf'),glow:C('#fff'),gk:.9,fog:[30,90],key:2.7,fillI:.7,rimI:1,env:1.05,sh:8,ex:0});s.load=()=>{if(casco)return;casco=1;baja('casco.bin').then(H=>{helm.userData.set(H);window.SRdirty()}).catch(()=>{casco=0})};floor(s.g,{color:'#e9e9e6',vr:.45,ca:'#c9cacb',paint:'a+=li(p.y+6.,.05);'});s.g.add(helm,bottle);
   const ax=new T.LineSegments(new T.BufferGeometry().setFromPoints([[-.55,-2,0],[-.55,8.6,0],...[0,1,2,3].flatMap(i=>{const x=-1.245+.83*i+(i-1.5)*.26;return[[x,-1.02,-1.2],[x,-1.02,1.6]]})].map(q=>new T.Vector3(...q))),new T.LineDashedMaterial({color:'#9a9ca2',dashSize:.13,gapSize:.1,transparent:true,opacity:0}));ax.computeLineDistances();ax.position.y=2.0;s.g.add(ax);
   const K={10:0,25:0,40:0,60:0};let sp=0;s.sim=dt=>{const go=by.pagar.sp>.02?1-ss(.02,.5,by.pagar.sp):by.donar.sp>.02||by.pagar.sp>0?1:0;s.ex=mix(s.ex,go,1-Math.exp(-dt*2.6));const don=ss(.5,.95,s.ex);for(const k in K)K[k]=mix(K[k],(+k===tier?1:0)*don,1-Math.exp(-dt*7));s.R={x:0,z:0,h:0,yaw:0,pitch:0,roll:0,flex:0,d:0,g:0};s.L=null;sp+=dt*(1.2+5*K[40]+3*K[10])};
   s.apply=c=>{const e=s.ex,p=Rt.P,n=narrow,b=(a,q)=>{const t=cl((e-a)/(q-a));return t>=1?1:1-Math.pow(1-t,3)*Math.cos(t*2.2)};Rt.aoK.value=1-.45*e;
     p.liner.position.y=2.15*b(.28,.9);p.tongue.position.set(.75*b(.3,.95),1.95*b(.3,.95),0);p.cuff.position.y=.95*b(.18,.8);p.strap.position.set(1.15*b(.1,.7),.95*b(.12,.75),0);p.buckle.position.set(b(.05,.65),.7*b(.05,.65),b(.05,.65));p.laces.position.set(.35*b(.08,.6),.55*b(.08,.6),0);p.frame.position.y=-.62*b(0,.6);
     p.wheels.forEach((w,i)=>{const s1=.04*i,q=b(.3+s1,.86+s1);w.g.position.set(-1.245+.83*i+(i-1.5)*.26*b(.1+s1,.7+s1),.4-1.42*b(s1,.6+s1),0);w.b1.position.z=.055+(.42+.28*K[10])*q;w.b2.position.z=-.055-.42*q;w.a.position.z=.92*q;w.n.position.z=-.62*q;w.spin.rotation.z=-sp*e;w.b1.scale.setScalar(1+.5*K[10])});
     Rt.root.position.y+=2.0*b(0,.7);ax.material.opacity=.75*ss(.6,1,e);
     const az=rad(c.az),rx=Math.cos(az),rz=-Math.sin(az),right=n?1.85:2.55,pl=(g,side,y,k,q)=>{const a=ss(.35,1,e);g.visible=a>.01;if(g.visible){g.position.set(rx*side,y,rz*side);g.scale.setScalar(q*a*(1+.2*k))}};
     pl(helm,-right*.95,6.9,K[60],n?.72:.86);helm.rotation.y=az-.75+K[60]*.5+Math.sin(s.t*.8)*.15;pl(bottle,right,.95,K[25],n?1.1:1.25);bottle.rotation.set(0,s.t*.25,-.12);
     Rt.M.bear.userData.hot.value=K[10]*1.3;Rt.M.tire.userData.hot.value=K[40]*.5;helm.userData.M[0].userData.hot.value=K[60]*.35;s.lab=1};
   s.undo=()=>{const p=Rt.P;Rt.aoK.value=1;for(const k of['liner','tongue','cuff','strap','buckle','laces','frame'])p[k].position.set(0,0,0);p.wheels.forEach((w,i)=>{w.g.position.set(-1.245+.83*i,.4,0);w.b1.position.z=.055;w.b2.position.z=-.055;w.a.position.z=w.n.position.z=0;w.b1.scale.setScalar(1)});Rt.M.bear.userData.hot.value=Rt.M.tire.userData.hot.value=0};
   s.tStill=3;s.cam=()=>{const e=ss(0,.9,s.ex),p=by.donar.sp+by.pagar.sp*.8;return{az:22+p*16,el:mix(7,10,e),tx:0,ty:mix(1.95,4.15,e),tz:0,fw:mix(5.2,narrow?6.3:7.7,e),fh:mix(5.2,8.7,e),sx:-1,ny:0,nz:1,away:0}}}

  /* ================= EQUIPO: la tropa llega y queda lista ================= */
  {const s=mkSet('equipo',{hor:C('#b0161f'),top:C('#7d0d14'),glow:C('#f2453d'),gk:.5,fog:[24,78],key:3,rimC:C('#ffb3a0'),rimI:1.4,crew:1,sh:12,lz:[6,12,8]});floor(s.g,{color:'#b5141d',vr:1.2,ca:'#f3e2dc',paint:'a+=li(p.y-3.1,.14);a+=li(p.y+9.,.14);'});
   const red=solid('#c21620',{roughness:.5}),w=word(GL,'SOBRE',5.2,1,red);w.position.set(1,0,-17);s.g.add(w);
   const slot=[[0,0],[3.3,-2.5],[6.6,-5],[.5,-5.6],[3.9,-8.2]];
   s.sim=()=>{const t=s.t;s.P=[];slot.forEach(([x,z],i)=>{const a=cl((t-i*.14)/1.25),go=-Math.pow(1-a,2.2)*24,lz=ss(1.6,2.4,t);for(const sg of[1,-1]){const ph=t*1.7-i*.55,w=Math.sin(ph)*.20*sg*lz,tp=((t*.9-i*.16)%4+4)%4,tap=sg>0&&t>2.4&&tp<.5?Math.sin(tp/.5*PI):0;s.P.push({x:x-sg*.85,z:z+go+w,h:0,yaw:-PI/2-sg*.07,pitch:tap*.24,roll:0,flex:.10+.04*Math.sin(ph+1)+.24*Math.sin(cl((t-i*.14-.6)/1.0)*PI),g:0,d:go+w})}});s.R=s.P[0];s.L=s.P[1]};
   s.tStill=3;s.cam=p=>({az:mix(20,-4,p),el:mix(8,12,p),tx:mix(.5,1.5,p),ty:1.9,tz:-1.5,fw:mix(7,8.8,p),fh:mix(5.8,6.6,p),sx:1,ny:.02,nz:1})}

  /* ================= X-VOLTAGE: la lata ================= */
  let can=null;
  {const s=mkSet('marca',{hor:C('#070c05'),top:C('#030403'),glow:C('#3f9a14'),gk:.2,fog:[7,30],key:2.7,keyC:C('#f4ffe9'),rimC:C('#8dff4a'),rimI:3.4,fillI:.12,env:1.0,lz:[3,5,5],sh:3.2,near:.2,dref:5});
   floor(s.g,{color:'#040504',rough:1,vr:.6,env:.05,bump:.006,k:.2,alpha:.86},80);
   const bm=new T.MeshBasicMaterial({color:'#a6ff1f',toneMapped:false,fog:false});for(const[w,x]of[[1.5,2.3],[.2,3.75]]){const b=new T.Mesh(new T.PlaneGeometry(w,24),bm);b.position.set(x,3,-9.5);b.rotation.z=-.46;s.g.add(b)}
   s.mir=new T.Group();s.mir.scale.y=-1;s.holder=new T.Group();s.g.add(s.holder,s.mir);
   const icy=ice(13),im=new T.Matrix4(),q4=new T.Quaternion(),E=new T.Euler();[[-.46,0,.10,.30],[-.36,0,.42,.25],[-.66,0,-.22,.31],[-.52,.27,-.04,.24],[.44,0,.20,.29],[.62,0,-.12,.32],[.40,0,.50,.22],[.56,.27,.06,.25],[.78,0,.26,.22],[-.84,0,.14,.23],[.06,0,.60,.20],[-.2,0,.66,.17],[.26,0,.72,.16]].forEach(([x,y,z,r],i)=>{E.set(0,i*1.3,0);im.compose(new T.Vector3(x,y+r*.5,z),q4.setFromEuler(E),new T.Vector3(r,r,r));icy.setMatrixAt(i,im)});s.g.add(icy);
   s.dr=parts(140,{type:'drop',color:'#bdf5a0',alpha:.9,k:.5,g:9});s.g.add(s.dr.m);let hit=0,yy=3.4,rot=0,wob=0;s.enter=()=>{hit=0;s.dr.clear()};
   /* cae girando, rebota y queda de frente */
   s.sim=dt=>{const t=s.t,f=.62;yy=t<f?3.4*(1-(t/f)**2):t<1.12?.30*Math.sin((t-f)/.5*PI):t<1.36?.07*Math.sin((t-1.12)/.24*PI):0;rot=(t<1.36?(1-ss(0,1.36,t))*-9.4:0)+Math.sin(Math.max(0,t-1.6)*.6)*.17*ss(1.6,3.2,t);wob=t>f?Math.exp(-(t-f)*3.2)*Math.sin((t-f)*17)*.16:-.25;
     if(t>=f&&!hit){hit=1;if(!s.still)for(let i=0;i<120;i++){const a=rnd(0,PI*2),v=rnd(.6,3);s.dr.emit(Math.cos(a)*.28,.03,Math.sin(a)*.28,Math.cos(a)*v,rnd(.6,3.6),Math.sin(a)*v,rnd(.4,.95),rnd(.008,.034))}}s.dr.t=t;s.shake=t>f?.02*Math.exp(-(t-f)*9):0;
     /* los patines frenan detras de la lata */
     const d=-11*Math.pow(1-cl((t-.5)/1.5),2.2),id=Math.sin(t*1.5)*.10*ss(2.2,3,t),P=sg=>({x:d+(narrow?-.35:.55)+(sg>0?.6:-.6)+id*sg,z:-5.8+(sg>0?.85:-.95),h:0,yaw:-.22,pitch:0,roll:0,flex:.12+.2*Math.sin(cl((t-1.3)/.9)*PI),d:d+id*sg,g:0});s.R=P(1);s.L=P(-1)};
   s.apply=()=>{if(can)for(const c of[can,s.m2]){c.position.set(0,yy,0);c.rotation.set(0,rot,wob*.6)}};
   s.tStill=3;s.cam=p=>({az:mix(-12,14,p),el:mix(5,9,p),tx:.02,ty:.70,tz:0,fw:mix(2.1,1.75,p),fh:mix(1.95,1.72,p),sx:1,ny:0,nz:1.02})}

  /* ===== dibujar un escenario dentro de su franja ===== */
  const v3=new T.Vector3();let mx=0,my=0,cx=0,cy=0,orb=0,ov=0,drag=null;const tag=$('tag'),tH={10:'Rodamientos nuevos',25:'Comida y agua de un viaje',40:'Un juego de ruedas',60:'Casco y protecciones'};
  function view(s,c,q=0){
    const n=narrow,fov=c.fov||26,k=2*Math.tan(rad(fov/2)),rw=n?.94:c.wide?.9:.5,rh=n?.5:.84,dist=Math.max(c.fh/(k*rh),c.fw/(k*cam.aspect*rw))/(n?c.nz||1:1)*(q>0?1-.30*q:1-.42*q);
    const ox=n?0:(c.sx||0)*.235,oy=(n?-.215+(c.ny||0):(c.sy||0)*.6+.02)-(c.away||0)*1.05;cam.fov=fov;cam.near=s.near||.5;cam.setViewOffset(W,H,-ox*W,-oy*H,W,H);
    const az=rad(c.az)+cx*.16+(s.k==='hero'?orb:0)+q*.42*(s.k==='marca'?.5:1),el=rad(c.el)+cy*.07+(q<0?-q*.10:-q*.03),sh=RM?0:s.shake||0;v3.set(c.tx,c.ty,c.tz);cam.position.set(v3.x+dist*Math.sin(az)*Math.cos(el),Math.max(.25,v3.y+dist*Math.sin(el)),v3.z+dist*Math.cos(az)*Math.cos(el));if(sh){v3.x+=rnd(sh);v3.y+=rnd(sh)}cam.lookAt(v3);cam.updateMatrixWorld();s.fx=Math.max(0,dist-(s.dref||14));return az;
  }
  const hideAll=()=>{for(const k in sets)sets[k].g.visible=false;Wd.g.visible=false;crew.flat().forEach(s=>s.root.visible=false)};
  function paint(s,sec,tq=0,rt=null){
    const c=s.cam(sec.sp,s.t),az=view(s,c,tq);hideAll();s.g.visible=true;
    if(s.world){Wd.g.visible=true;const w=Wd.look(s.k==='final'?1.12:s.pp||0);s.hor=w.hor;s.top=w.top;s.glow=w.glow;s.gk=w.gk;s.keyC=s.rimC=w.sun;s.key=w.ki;s.lz=w.dir}
    const u=sky.userData.u;u.h.value.copy(s.hor);u.t.value.copy(s.top);u.g.value.copy(s.glow);u.k.value=s.gk;u.sun.value=u.cl.value=s.world?1:0;sky.position.copy(cam.position);
    if(s.world)u.d.value.set(...s.lz);else u.d.value.set(Math.sin(az+PI),.10,Math.cos(az+PI));
    S.fog.color.copy(s.hor);S.fog.near=s.fog[0]+s.fx;S.fog.far=s.fog[1]+s.fx;S.environmentIntensity=s.env;
    const tx=c.tx,tz=c.tz,l=Math.hypot(...s.lz),q=key1.shadow.camera;key1.intensity=s.key;key1.color.copy(s.keyC);key1.target.position.set(tx,0,tz);key1.position.set(tx+s.lz[0]/l*30,Math.max(s.lz[1]/l*30,7),tz+s.lz[2]/l*30);if(q.right!==s.sh){Object.assign(q,{left:-s.sh,right:s.sh,top:s.sh,bottom:-s.sh,near:4,far:70});q.updateProjectionMatrix()}
    rim.intensity=s.rimI;rim.color.copy(s.rimC);rim.target.position.set(tx,1.5,tz);rim.position.set(tx+9*Math.sin(az+2.75),5.5,tz+9*Math.cos(az+2.75));fill.intensity=s.fillI;fill.color.copy(s.top).lerp(tmp.set('#fff'),.5);fill.groundColor.copy(s.hor);
    if(s.crew){s.P.forEach((q,i)=>{const k=i<2?A[i]:crew[(i>>1)-1][i&1];k.root.visible=true;place(k,q)})}
    else[[Rt,s.R],[Lf,s.L]].forEach(([k,q])=>{k.root.visible=!!q;if(!q)return;place(k,q,s.base||0);if(q.air)k.root.position.y=q.h-lowest(q)*(q.air-1)});
    s.apply&&s.apply(c);
    R.setRenderTarget(rt);R.clear();R.render(S,cam);R.setRenderTarget(null);
    if(s.lab){s.lab=0;const on=s.ex>.8&&!tq&&by.pagar.el.getBoundingClientRect().top>VH*(narrow?.97:.35);tag.classList.toggle('on',on);if(on){const w=Rt.P.wheels[3];if(tier===10)w.b1.getWorldPosition(v3);else if(tier===40)w.t.getWorldPosition(v3);else if(tier===60)helm.getWorldPosition(v3);else if(tier===25){bottle.getWorldPosition(v3);v3.y+=2.35}else v3.set(0,3,0);v3.project(cam);const X=(v3.x*.5+.5)*W,Y=(-v3.y*.5+.5)*H;tag.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;tag.classList.toggle('up',tier===25||narrow&&tier!==60);tag.classList.toggle('fl',X>W*(narrow?.5:.26));const tt=tH[tier]?`$${tier} · ${tH[tier]}`:`$${tier}`;if(tag.dataset.t!==tt){tag.dataset.t=tt;tag.lastElementChild.textContent=tt}}}
    s.undo&&s.undo();
  }
  const setOf=k=>k==='pagar'?'donar':k;
  /* ===== que se ve a esta altura: un escenario, o dos mezclandose ===== */
  const mx2=mixer(R,low?0:4),TR={'hero>salida':[1,'#ffd27a','#ffb52b'],'salida>caida':[2,'#ffc77a','#8e8f94'],'caida>salto':[3,'#ffd9a0','#ff9a5a'],'salto>familia':[4,'#0c7c8c','#ffffff'],'familia>ruta':[5,'#ffb81c','#ffffff'],'ruta>videos':[6,'#ffb81c','#d7262e'],'videos>donar':[7,'#ffffff','#fff1d0'],'pagar>equipo':[8,'#b9121c','#b5141d'],'equipo>marca':[9,'#8dff4a','#b4ff1f'],'marca>final':[10,'#b4ff1f','#ffb13a']};
  let ys=scrollY,clock=0,jump=null,now=new Set();
  const lead=.20,tail=.14;
  function where(y){for(let i=0;i<st.length;i++){const a=st[i],b=st[i+1];if(!b)return{a};const e=a.top+a.hold;if(setOf(a.k)===setOf(b.k)){if(y<b.top)return{a:y<e?a:b};continue}const z0=b.top-a.top-a.hh>VH*.4?b.top-VH*1.02:Math.max(a.top+1,e-lead*VH),z1=b.top+tail*VH;if(y<z0)return{a};if(y<z1)return{a,b,t:(y-z0)/(z1-z0)}}}
  const fade=(sec,o)=>{if(!sec.tx||narrow&&sec.k==='pagar')o=1;o=Math.round(o*100)/100;if(sec.o!==o){sec.o=o;sec.tx.style.opacity=o;sec.tx.style.visibility=o<.01?'hidden':''}};
  function step(dt,draw=true){
    clock+=dt;cx=mix(cx,mx,1-Math.exp(-dt*4));cy=mix(cy,my,1-Math.exp(-dt*4));for(const s of st)s.sp=cl((ys-s.top)/s.hold);
    const w=where(ys);let A=w.a,B=w.b||null,t=w.t||0,kind=B?TR[A.k+'>'+B.k]:null,sA=sets[setOf(A.k)],sB=B?sets[setOf(B.k)]:null,secA=A;
    if(jump){jump.t+=dt/.95;const g=t>.5?B:A,sg=sets[setOf(g.k)];if(jump.t>=1||sg===jump.s)jump=null;else{B=g;sB=sg;sA=jump.s;secA=jump.sec;t=jump.t;kind=[1,'#fff3dc','#ffffff']}}
    for(const s of st){let o=1;if(jump)o=s===B?cl((t-.5)/.4):0;else if(B)o=s===A?1-cl(t/.26):s===B?cl((t-.64)/.28):1;if(s.k==='donar')o=Math.min(o,1-cl((scrollY-s.top-s.hold)/VH/.10));fade(s,o)}
    for(const s of st)if(s.top-ys<VH*2.6&&ys-s.top-s.hh<VH*1.5){const q=sets[setOf(s.k)];q.load&&q.load()}
    const act=new Set([sA,sB].filter(Boolean));for(const s of now)if(!act.has(s))s.run=false;now=act;
    for(const[s,sec,go]of[[sA,secA,true],[sB,B,t>.20]]){if(!s)continue;if(!s.run&&s.run!==0){s.run=0;s.t=0;(s.tr||[]).forEach(q=>q.clear());s.enter&&s.enter()}
      if(RM){if(!s.done){s.done=s.still=1;for(let i=0;i<s.tStill*60;i++){s.t+=1/60;s.sim(1/60,sec)}}else s.sim(1e-5,sec)}
      else if((go||s.run>0)&&(s.k!=='marca'||can)){s.run=1;s.t+=dt;if(s.loop&&s.t>s.loop)s.t=.0001;s.sim(dt,sec)}else s.sim(1e-5,sec)}
    if(!act.has(sets.donar))tag.classList.remove('on');
    if(!draw)return;
    if(!sB){paint(sA,secA);return}
    const bw=R.domElement.width,bh=R.domElement.height,k=low?.8:1;mx2.size(Math.round(bw*k),Math.round(bh*k));const q=RM?0:1;
    if(t<.995)paint(sA,secA,q*t*t,mx2.a);if(t>.005)paint(sB,B,-q*(1-t)*(1-t),mx2.b);tag.classList.remove('on');
    const u=mx2.u;u.t.value=cl(t,.0001,.9999);u.ty.value=RM?0:kind[0];u.as.value=W/H;u.T.value=clock%600;u.ca.value.set(kind[1]);u.cb.value.set(kind[2]);const kk=kind[0];u.c.value.set(...(kk===3?(narrow?[.5,.80]:[.27,.72]):kk===6||kk===7?(sets.videos.c||[.6,.5]):[.5,.5]));
    u.ca.value.convertLinearToSRGB();u.cb.value.convertLinearToSRGB();mx2.draw();
  }
  let wait=null;const needCan=()=>wait=wait||(async()=>{const c=await makeCan(low?0:1),s=sets.marca;s.holder.add(c);s.m2=c.clone();s.mir.add(s.m2);can=c;s.t=0;s.enter()})();sets.marca.load=needCan;

  /* ===== entrada ===== */
  if(!RM)addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}},{passive:true});
  const grab=$('grab');grab.addEventListener('pointerdown',e=>{drag=e.clientX;ov=0;grab.setPointerCapture(e.pointerId);grab.classList.add('on')});grab.addEventListener('pointermove',e=>{if(drag===null)return;const d=-(e.clientX-drag)/Math.min(innerWidth,900)*5;drag=e.clientX;orb+=d;ov=d*60});const up=()=>{drag=null;grab.classList.remove('on')};grab.addEventListener('pointerup',up);grab.addEventListener('pointercancel',up);
  grab.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){ov=e.key==='ArrowLeft'?4:-4;e.preventDefault()}});
  /* videos: tocar trae al frente, tocar el del frente lo abre grande, arrastrar pasa de uno a otro */
  {const el=by.videos.el,rc=new T.Raycaster(),sv=sets.videos,hit=(x,y)=>{view(sv,sv.cam());ring.updateMatrixWorld(true);rc.setFromCamera(new T.Vector2(x/W*2-1,-(y/H)*2+1),cam);const h=rc.intersectObjects(cards.filter(m=>m.visible)).sort((a,b)=>b.object.renderOrder-a.object.renderOrder)[0];return h&&(narrow||x>by.videos.tb.l)?h.object.userData.i:-1},ctl=e=>e.target.closest('a,button,dialog');
   let d=null,skip=0;
   el.addEventListener('pointerdown',e=>{skip=0;if(ctl(e)||e.button)return;pick=-1;d={x:e.clientX,y:e.clientY,r:vraw(scrollY),id:e.pointerId,on:0,lx:e.clientX,lt:e.timeStamp,v:0}});
   el.addEventListener('pointermove',e=>{if(!d){if(e.pointerType==='mouse'){const i=ctl(e)?-1:hit(e.clientX,e.clientY);if(i!==VS.hv){VS.hv=i;el.style.cursor=i>=0?'pointer':''}}return}
     const dx=e.clientX-d.x;if(!d.on){if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-d.y))return;d.on=1;VS.drg=1;VS.hv=-1;el.classList.add('drag');try{el.setPointerCapture(d.id)}catch(q){}}
     const dt=Math.max(1,e.timeStamp-d.lt);d.v=mix(d.v,(e.clientX-d.lx)/dt,.5);d.lx=e.clientX;d.lt=e.timeStamp;scrollTo({top:vy(d.r-dx/VS.step()),behavior:'instant'})});
   const end=e=>{if(!d)return;if(d.on){skip=1;VS.drg=0;el.classList.remove('drag');const r=d.r-(d.lx-d.x)/VS.step(),n=Math.round(r),k=Math.abs(d.v)>.35&&e.timeStamp-d.lt<90?Math.round(r-d.v*260/VS.step()):n;goVid(k===Math.round(d.r)&&Math.abs(d.v)>.35?k-Math.sign(d.v):k)}d=null};
   el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('pointerleave',()=>{VS.hv=-1});
   el.addEventListener('click',e=>{if(skip||ctl(e)){skip=0;return}const i=hit(e.clientX,e.clientY);if(i<0)return;i===vi?openV(i):goVid(i)});
   addEventListener('keydown',e=>{if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!$('vd').open){const k=e.key==='ArrowRight'?1:-1;if(vw.open)moveV(k);else if(by.videos.a&&Math.abs(scrollY-cl(scrollY,by.videos.top,by.videos.top+by.videos.hold))<9)goVid(vi+k);else return;e.preventDefault()}});
   /* visor grande: la pantalla sale de su sitio y vuelve a el */
   const vw=$('vw'),fg=$('vwf'),im=$('vwi');let cur=0,ani=null;
   const fill=i=>{cur=i;const v=VID[i];im.style.backgroundImage=`url(${U(`img/v-${v.foto}.webp`)})`;im.onerror=()=>{im.onerror=null;im.src=`img/${v.foto}.jpg`};im.src=U(`img/h-${v.foto}.webp`);im.alt=v.titulo;$('vwn').textContent=v.vistas;$('vwt').textContent=v.titulo;const h='https://www.facebook.com/reel/'+encodeURIComponent(v.id);$('vwa').href=$('vwp').href=h;$('vwl').disabled=i===0;$('vwr').disabled=i===N-1;const c=cards[i].userData.c;vw.style.setProperty('--c','#'+c.getHexString());VS.open=i};
   const fly=(i,back)=>{const r=VS.rect(i),b=fg.getBoundingClientRect(),k=[{transform:`translate(${r.x+r.w/2-b.x-b.width/2}px,${r.y+r.h/2-b.y-b.height/2}px) scale(${r.w/b.width},${r.h/b.height})`},{transform:'none'}];if(back)k.reverse();return fg.animate(k,{duration:RM?1:back?300:520,easing:back?'cubic-bezier(.5,0,.3,1)':'cubic-bezier(.16,1,.25,1)',fill:'both'})};
   const openV=i=>{if(vw.open)return;fill(i);vw.showModal();fly(i).onfinish=e=>e.target.cancel();requestAnimationFrame(()=>vw.classList.add('on'))};
   const shut=()=>{if(ani||!vw.open)return;vw.classList.remove('on');ani=fly(cur,1);ani.onfinish=()=>{vw.close();ani.cancel();ani=null;VS.open=-1;window.SRdirty()}};
   const moveV=k=>{const i=cl(cur+k,0,N-1);if(i===cur)return;fill(i);goVid(i,'instant');fg.animate([{transform:`translateX(${k*70}px) scale(.94)`,opacity:.2},{transform:'none',opacity:1}],{duration:RM?1:380,easing:'cubic-bezier(.16,1,.25,1)'})};
   $('vwl').onclick=()=>moveV(-1);$('vwr').onclick=()=>moveV(1);$('vwx').onclick=shut;vw.addEventListener('cancel',e=>{e.preventDefault();shut()});vw.addEventListener('click',e=>{if(e.target===vw||e.target.id==='vwb')shut()});vw.addEventListener('wheel',e=>e.preventDefault(),{passive:false});
   let tx=null;fg.addEventListener('pointerdown',e=>{tx=e.clientX});fg.addEventListener('pointerup',e=>{if(tx!==null&&Math.abs(e.clientX-tx)>40){moveV(e.clientX<tx?1:-1);fg.dataset.s=1;setTimeout(()=>delete fg.dataset.s,60)}tx=null});$('vwp').addEventListener('click',e=>{if(fg.dataset.s)e.preventDefault()});fg.addEventListener('dragstart',e=>e.preventDefault());
   window.SRvw=openV}

  removeEventListener('scroll',pre);ui();step(1/60);bar.style.transform='scaleX(1)';root.classList.add('on3d');SRf=null;for(const k in sets)sets[k].run=false;
  let tl=performance.now(),slow=0,nf=0,frozen=false,idle=0,ly=-1,lhv=-1;window.SRdirty=()=>{idle=0};
  const frame=t=>{requestAnimationFrame(frame);if(frozen)return;const raw=t-tl;tl=t;if(scrollY!==ly||VS.hv!==lhv){idle=0;ly=scrollY;lhv=VS.hv}else if(RM&&idle++>20)return;const dt=Math.min(.05,Math.max(.001,raw/1000));
    if(drag===null){orb+=ov*dt;ov*=Math.exp(-dt*2.2);if(Math.abs(ov)<.6)orb=mix(orb,Math.round(orb/(2*PI))*2*PI,1-Math.exp(-dt*1.5))}
    const gap=scrollY-ys;if(RM)ys=scrollY;else if(Math.abs(gap)>VH*2.2&&!jump){const f=where(ys),g=(f.t||0)>.5?f.b:f.a;jump={s:sets[setOf(g.k)],sec:{k:g.k,sp:g.sp},t:0};ys=scrollY}else ys=Math.abs(gap)<.3?scrollY:ys+gap*(1-Math.exp(-dt*7));
    ui();if(hr.top<=0&&hr.bottom>=innerHeight&&!jump){ys=scrollY;return}step(dt);
    if(raw<200){slow=mix(slow||raw,raw,.06);if(++nf>80&&slow>26&&dpr>.75){dpr=Math.max(.75,dpr*.8);if(dpr<1.05&&key1.shadow.mapSize.x>1024){key1.shadow.mapSize.set(1024,1024);if(key1.shadow.map){key1.shadow.map.dispose();key1.shadow.map=null}}size();nf=0;slow=0}}
  };requestAnimationFrame(frame);
  /* para revisar cuadros sueltos: y de scroll y segundos de la escena */
  window.SRshot=(y,t)=>{frozen=true;scrollTo(0,y);measure();ui();for(const k in sets)sets[k].run=false;jump=null;ys=scrollY;sets.donar.ex=0;const n=Math.max(1,Math.round(t*60));for(let i=0;i<n;i++){ui();step(1/60,false)}ui();step(1e-5,true);return[scrollY,Math.round(R.info.render.triangles)]};
  window.SRst=()=>st.map(s=>[s.k,s.top,s.hold]);window.SRcan=()=>needCan().then(()=>1);window.SRload=()=>{for(const k in sets)sets[k].load&&sets[k].load()};window.SRready=1;
  /* preparar los demas escenarios en ratos libres para que no haya tirones */
  (async()=>{try{await mx2.compile()}catch(e){}for(const k of['salida','caida','salto','familia','ruta','videos','donar','equipo','marca']){await new Promise(r=>setTimeout(r,350));if(frozen)return;if(k==='marca')await needCan();hideAll();const s=sets[k];s.g.visible=true;if(s.world)Wd.g.visible=true;if(s.crew)crew.flat().forEach(q=>q.root.visible=true);try{await R.compileAsync(S,cam)}catch(e){}}
    if(!low&&!SLOW)try{const H=await baja('patin-fino.bin');for(const k of A)for(const n in H)k.P[n].geometry=H[n].hi;window.SRfino=1;window.SRdirty()}catch(e){}})();
  window.SR.listo&&window.SR.listo();
}
function mkCone(solid){const g=new T.Group(),o=solid('#ff5a12',{roughness:.45}),w=solid('#f7f6f2',{roughness:.4}),a=new T.Mesh(new T.CylinderGeometry(.09,.40,1.5,28),o);a.position.y=.83;const b=new T.Mesh(new T.CylinderGeometry(.195,.268,.34,28),w);b.position.y=.95;const c=new T.Mesh(new T.BoxGeometry(1.05,.10,1.05),o);c.position.y=.05;for(const m of[a,b,c]){m.castShadow=m.receiveShadow=true;g.add(m)}return g}
function mkBottle(){
  const V=(a,b)=>new T.Vector2(a,b),ao1=g=>{g.setAttribute('ao',new T.BufferAttribute(new Uint8Array(g.attributes.position.count*4).fill(255),4,true));return g},bottle=new T.Group();
  const m=mat({color:'#8fd3ff',roughness:.08,clearcoat:1,transparent:true,opacity:.62,side:T.DoubleSide}),w=mat({color:'#3fa9ee',roughness:.15,transparent:true,opacity:.8}),c=mat({color:'#1668c7',roughness:.4}),l=mat({color:'#ffffff',roughness:.5});
  const pr=[[0,0],[.30,0],[.345,.04],[.35,.1]];for(let i=0;i<5;i++){const y=.16+i*.11;pr.push([.35,y],[.325,y+.045],[.35,y+.09])}pr.push([.35,1.15],[.34,1.22],[.26,1.42],[.15,1.56],[.135,1.6],[.135,1.72]);
  bottle.add(new T.Mesh(ao1(new T.LatheGeometry(pr.map(q=>V(...q)),40)),m));const wt=new T.Mesh(ao1(new T.CylinderGeometry(.30,.30,1.1,32)),w);wt.position.y=.6;wt.renderOrder=-1;const cp=new T.Mesh(ao1(new T.CylinderGeometry(.165,.165,.17,28)),c);cp.position.y=1.76;const lb=new T.Mesh(ao1(new T.CylinderGeometry(.356,.356,.38,40,1,true)),l);lb.position.y=.92;bottle.add(wt,cp,lb);bottle.visible=false;return bottle;
}
