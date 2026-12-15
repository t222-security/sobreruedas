import * as T from 'three';
/* ---------- piso pintado y gastado ---------- */
export const FL={tex:{value:null}};
export function floorMat(o){
  /* paint: GLSL que suma a "a" (pintura blanca) y "b" (pintura de acento) segun p=(x,z) en el suelo */
  const m=new T.MeshStandardMaterial({color:o.color,roughness:o.rough??.78,metalness:0,envMapIntensity:o.env??.5,transparent:!!o.alpha,opacity:o.alpha||1});
  const off={value:0};m.userData.off=off;
  m.onBeforeCompile=s=>{s.uniforms.tW=FL.tex;s.uniforms.uOff=off;s.uniforms.cA={value:new T.Color(o.ca||'#fff')};s.uniforms.cB={value:new T.Color(o.cb||'#fff')};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=(modelMatrix*vec4(position,1.)).xz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;uniform sampler2D tW;uniform float uOff;uniform vec3 cA,cB;float li(float d,float w){float f=fwidth(d);return 1.-smoothstep(w-f,w+f,abs(d));}')
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec2 p=vec2(vG.x+uOff,vG.y);vec3 w1=texture2D(tW,p*${(o.k||.062).toFixed(4)}).rgb,w2=texture2D(tW,p.yx*${((o.k||.062)*3.7).toFixed(4)}+.37).rgb;
      float al=(w1.r-.5)*${(o.vr??1).toFixed(2)}+(w2.r-.5)*${((o.vr??1)*.7).toFixed(2)};diffuseColor.rgb*=1.+al*1.15;
      float a=0.,b=0.;${o.paint||''}
      float wr=smoothstep(.16,.42,w1.g*.62+w2.g*.38+.02);a*=mix(.15,1.,wr);b*=mix(.15,1.,wr);
      diffuseColor.rgb=mix(diffuseColor.rgb,cA*(1.+al*.5),clamp(a,0.,1.));diffuseColor.rgb=mix(diffuseColor.rgb,cB*(1.+al*.5),clamp(b,0.,1.));
      float hgt=w2.b*.7+w1.b*.3;`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(w2.g-.5)*.34-(a+b)*.14,.05,1.);')
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec2 dh=vec2(dFdx(hgt),dFdy(hgt))*${(o.bump??.05).toFixed(3)};vec3 R1=cross(sy,normal),R2=cross(normal,sx);float det=dot(sx,R1);vec3 gr=sign(det)*(dh.x*R1+dh.y*R2);float fd=1./(1.+dot(vViewPosition,vViewPosition)*.0016);normal=normalize(abs(det)*normal-gr*fd);}`)};
  m.customProgramCacheKey=()=>'fl'+(o.paint||'')+(o.k||'')+(o.vr??'')+(o.bump??'');return m;
}
/* ---------- fondo con degradado ---------- */
export function dome(){
  const u={h:{value:new T.Color()},t:{value:new T.Color()},g:{value:new T.Color()},d:{value:new T.Vector3(0,.1,-1)},k:{value:0},sun:{value:0},cl:{value:0}};
  const m=new T.Mesh(new T.SphereGeometry(300,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:u,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 p;uniform vec3 h,t,g,d;uniform float k,sun,cl;float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 q=normalize(p);float y=max(q.y,0.);vec3 c=mix(h,t,pow(smoothstep(0.,.75,y),.7));float a=max(dot(q,normalize(d)),0.);float kk=k*smoothstep(-.06,.03,q.y);c=mix(c,g,kk*pow(a,14.));c+=g*kk*.5*pow(a,90.);if(cl>0.){vec2 m=q.xz/(q.y+.16)*vec2(1.1,1.9);float f=vn(m)*.5+vn(m*2.1+7.)*.26+vn(m*4.3+3.)*.15+vn(m*9.1)*.09;float d1=smoothstep(.50,.78,f)*smoothstep(.015,.16,q.y);c=mix(c,mix(h,vec3(1.),.55)+g*.10*a,d1*.8);}c=mix(c,vec3(1.,.97,.88),sun*smoothstep(.9985,.9989,a));c+=(n(gl_FragCoord.xy)-.5)/170.;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`}));
  m.renderOrder=-100;m.frustumCulled=false;m.userData.u=u;return m;
}
/* ---------- polvo, chispas y gotas ---------- */
const PV=`attribute vec3 aO,aV;attribute vec4 aT;uniform float uT,uG,uK,uSt;varying vec2 vU;varying float vA,vS;
void main(){float age=uT-aT.x;float f=age/aT.y;vU=uv*2.-1.;vS=aT.w;if(age<0.||f>1.||aT.y<=0.){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}vA=f;
 float e=(1.-exp(-uK*age))/uK;vec3 c=aO+aV*e+vec3(0.,-.5*uG*age*age,0.);c.y=max(c.y,aO.y*0.-9.);vec4 mv=modelViewMatrix*vec4(c,1.);float s=aT.z;
 if(uSt>0.){vec3 v=aV*exp(-uK*age)+vec3(0.,-uG*age,0.);vec4 b=modelViewMatrix*vec4(c-v*uSt,1.);vec2 d=mv.xy-b.xy;float L=length(d);vec2 q=L>1e-4?d/L:vec2(0.,1.);vec2 r=vec2(q.y,-q.x);mv.xy+=q*position.y*(s+L)*1.+r*position.x*s;}
 else{float g=s*(1.+f*2.4);float a=vS*6.28+f*(vS-.5)*2.;mv.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*g;}
 gl_Position=projectionMatrix*mv;}`;
export function parts(n,o){
  const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);
  const O=new T.InstancedBufferAttribute(new Float32Array(n*3),3),V=new T.InstancedBufferAttribute(new Float32Array(n*3),3),A=new T.InstancedBufferAttribute(new Float32Array(n*4),4);for(const a of[O,V,A])a.setUsage(T.DynamicDrawUsage);g.setAttribute('aO',O);g.setAttribute('aV',V);g.setAttribute('aT',A);g.instanceCount=n;
  const u={uT:{value:0},uG:{value:o.g||0},uK:{value:o.k||.01},uSt:{value:o.streak||0},c:{value:new T.Color(o.color)},al:{value:o.alpha??.5}};
  const frag=o.type==='puff'?`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){float r=length(vU);float n=ns(vU*2.2+vS*31.)*.6+ns(vU*5.+vS*77.)*.4;float a=smoothstep(1.,.15,r+(n-.5)*.75)*pow(1.-vA,1.6)*smoothstep(0.,.06,vA)*al;if(a<.004)discard;gl_FragColor=vec4(c*(.86+.28*n),a);
   #include <colorspace_fragment>
   }`:o.type==='drop'?`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;void main(){float r=length(vU);if(r>1.)discard;float hl=smoothstep(.45,.1,length(vU-vec2(-.3,.35)));float rim=smoothstep(.55,1.,r);gl_FragColor=vec4(mix(c,vec3(1.),hl*.95+rim*.35),al*(1.-smoothstep(.8,1.,vA))*(1.-smoothstep(.9,1.,r)));
   #include <colorspace_fragment>
   }`:`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;void main(){float a=(1.-smoothstep(.2,1.,abs(vU.x)))*(1.-smoothstep(.3,1.,abs(vU.y)))*pow(1.-vA,1.2)*al;gl_FragColor=vec4(mix(c,vec3(1.,.95,.8),(1.-vA)*.6),a);
   #include <colorspace_fragment>
   }`;
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:u,vertexShader:PV,fragmentShader:frag,transparent:true,depthWrite:false,blending:o.add?T.AdditiveBlending:T.NormalBlending}));m.frustumCulled=false;m.renderOrder=o.order||5;
  let i=0;return{m,u,set t(v){u.uT.value=v},get t(){return u.uT.value},clear(){A.array.fill(0);A.needsUpdate=true},emit(x,y,z,vx,vy,vz,life,size,delay=0){O.setXYZ(i,x,y,z);V.setXYZ(i,vx,vy,vz);A.setXYZW(i,u.uT.value+delay,life,size,Math.random());i=(i+1)%n;O.needsUpdate=V.needsUpdate=A.needsUpdate=true}};
}
/* ---------- estela de las ruedas en el piso ---------- */
export function trail(color,o={}){
  const N=o.n||90,g=new T.BufferGeometry(),P=new Float32Array(N*6),A=new Float32Array(N*2),U=new Float32Array(N*2),I=[];for(let i=0;i<N-1;i++)I.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);for(let i=0;i<N;i++){U[2*i]=-1;U[2*i+1]=1}
  const pa=new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage),aa=new T.BufferAttribute(A,1).setUsage(T.DynamicDrawUsage);g.setAttribute('position',pa);g.setAttribute('a',aa);g.setAttribute('s',new T.BufferAttribute(U,1));g.setIndex(I);
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{c:{value:new T.Color(color)},k:{value:o.alpha??.9}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:o.add?T.AdditiveBlending:T.NormalBlending,vertexShader:'attribute float a,s;varying float vA,vS;void main(){vA=a;vS=s;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying float vA,vS;uniform vec3 c;uniform float k;void main(){float e=${o.soft?'pow(1.-vS*vS,1.5)':'1.-smoothstep(.7,1.,abs(vS))'};gl_FragColor=vec4(c,vA*k*e);
  #include <colorspace_fragment>
  }`}));m.frustumCulled=false;m.renderOrder=2;
  const H=[];let last=-1;return{m,clear(){H.length=0;last=-1},push(t,X,z,y,a,w){if(H.length&&t-last<.012&&H.length>2){H[0]=[t,X,z,y,a,w];}else{H.unshift([t,X,z,y,a,w]);last=t;if(H.length>N)H.length=N}},
    draw(t,dist,life=1){const n=H.length;for(let i=0;i<N;i++){const h=H[Math.min(i,n-1)]||[0,0,0,0,0,0],b=H[Math.min(i+1,n-1)]||h,c=H[Math.max(i-1,0)]||h;let dx=c[1]-b[1],dz=c[2]-b[2];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const w=h[5]*.5,x=h[1]-dist,y=h[3]+.02;P[i*6]=x-dz*w;P[i*6+1]=y;P[i*6+2]=h[2]+dx*w;P[i*6+3]=x+dz*w;P[i*6+4]=y;P[i*6+5]=h[2]-dx*w;const f=i<n-1?Math.max(0,1-(t-h[0])/life)*h[4]*Math.min(1,i/2):0;A[2*i]=A[2*i+1]=f*f*(3-2*f)}pa.needsUpdate=aa.needsUpdate=true}};
}
/* ---------- letras en 3D ---------- */
export function word(G,txt,size,depth,mat,o={}){
  const g=new T.Group();let x=0;for(const ch of txt){const q=G[ch];if(!q){x+=.3;continue}const sp=new T.ShapePath();for(const c of q.c){if(c[0]==='M')sp.moveTo(c[1],c[2]);else if(c[0]==='L')sp.lineTo(c[1],c[2]);else if(c[0]==='Q')sp.quadraticCurveTo(c[1],c[2],c[3],c[4]);else if(c[0]==='C')sp.bezierCurveTo(c[1],c[2],c[3],c[4],c[5],c[6])}
    const ge=new T.ExtrudeGeometry(sp.toShapes(),{depth:depth/size,bevelEnabled:true,bevelSize:.006,bevelThickness:.008,bevelSegments:2,curveSegments:7});const m=new T.Mesh(ge,mat);m.position.x=x*size;m.scale.setScalar(size);m.castShadow=m.receiveShadow=true;g.add(m);x+=q.w*(o.track||.965)}
  g.userData.w=x*size;if(o.center!==false)g.children.forEach(m=>m.position.x-=x*size/2);return g;
}
/* foto grande montada en un panel */
export function poster(url,w,h,o={}){
  const g=new T.Group(),im=new T.MeshStandardMaterial({color:'#777',roughness:.55,envMapIntensity:.4}),fr=new T.MeshStandardMaterial({color:o.frame||'#f4f3f0',roughness:.5});
  const f=new T.Mesh(new T.BoxGeometry(w+.5,h+.5+(o.foot||1),.16),fr);f.position.y=-(o.foot||1)/2+.0;const p=new T.Mesh(new T.PlaneGeometry(w,h),im);p.position.z=.085;f.castShadow=f.receiveShadow=true;p.receiveShadow=true;g.add(f,p);
  if(o.legs)for(const x of[-w*.36,w*.36]){const l=new T.Mesh(new T.CylinderGeometry(.09,.09,o.legs,8),new T.MeshStandardMaterial({color:o.leg||'#888',roughness:.5}));l.position.set(x,-h/2-.6-o.legs/2,-.05);l.castShadow=true;g.add(l)}
  g.userData.load=()=>{if(g.userData.ok)return;g.userData.ok=1;new T.TextureLoader().load(url,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const a=t.image.width/t.image.height,b=w/h;if(a>b){t.repeat.set(b/a,1);t.offset.x=(1-b/a)/2}else{t.repeat.set(1,a/b);t.offset.y=(1-a/b)/2}im.map=t;im.color.set('#fff');im.needsUpdate=true;window.SRdirty&&window.SRdirty()})};return g;
}
