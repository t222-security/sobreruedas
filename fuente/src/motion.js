import * as T from 'three';
export const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};

/* curva por claves sin rebotes falsos (cubica monotona). K=[t0,v0,t1,v1,...] */
export function key(K,t){
  const n=K.length/2;if(t<=K[0])return K[1];if(t>=K[2*n-2])return K[2*n-1];
  let i=0;while(t>K[2*i+2])i++;const X=j=>K[2*j],Y=j=>K[2*j+1],d=j=>(Y(j+1)-Y(j))/(X(j+1)-X(j));
  const m=j=>{if(j===0||j===n-1)return 0;const a=d(j-1),b=d(j);if(a*b<=0)return 0;const h0=X(j)-X(j-1),h1=X(j+1)-X(j),w1=2*h1+h0,w2=h1+2*h0;return(w1+w2)/(w1/a+w2/b)};
  const h=X(i+1)-X(i),u=(t-X(i))/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*Y(i)+(u3-2*u2+u)*h*m(i)+(-2*u3+3*u2)*Y(i+1)+(u3-u2)*h*m(i+1);
}
/* version ciclica */
const cyc=(K,u)=>{u=u-Math.floor(u);if(!K.c){const n=K.length,a=[],p=K[n-2]-0===1?n-2:n;for(let i=0;i<p;i+=2)a.push([K[i],K[i+1]]);const e=[];for(const o of[-1,0,1])for(const q of a)e.push(q[0]+o,q[1]);K.c=e}return key(K.c,u)};

/* ---------- la zancada: deslizar, empujar hacia afuera con el canto interno, recoger ---------- */
const ZZ=[0,.36,.14,.36,.30,.52,.48,1.12,.60,1.72,.66,1.92,.76,1.62,.88,.72],XX=[0,.85,.28,.45,.55,-.35,.66,-.95,.76,-1.6,.87,-.45,.95,.6],HH=[0,0,.64,0,.71,.42,.80,.70,.90,.38,.97,.06],
 PP=[0,.05,.06,0,.60,0,.68,-.20,.77,-.46,.88,-.16,.95,.10],RR=[0,.07,.2,.03,.42,-.18,.58,-.36,.66,-.44,.78,-.2,.92,.02],FF=[0,.14,.14,.30,.38,.26,.58,.0,.66,-.08,.78,.04,.92,.10];
export function stride(u,s,V,per,A=1){
  u=u+(s>0?0:.5);u-=Math.floor(u);const e=.004,zv=q=>(cyc(ZZ,q+e)-cyc(ZZ,q-e))/(2*e*per);
  const yg=q=>-Math.atan2(zv(q)*s,V);let yaw=u<.655?yg(u):mix(yg(.65),yg(.0),ss(.67,.95,u));
  const h=Math.max(0,cyc(HH,u));
  return{x:mix(.35*s,cyc(XX,u),A),z:s*mix(.78,cyc(ZZ,u),A),h:h*A,yaw:(yaw*1.15)*A,pitch:cyc(PP,u)*A,roll:s*cyc(RR,u)*A,flex:mix(.12,cyc(FF,u),A),g:u<.655||A<.1?1:0,u};
}
export const lerpP=(a,b,t)=>{const o={};for(const k in a)o[k]=typeof a[k]==='number'?mix(a[k],b[k]??0,t):a[k];return o};
export const rotY=(p,psi,ox=0,oz=0)=>{const c=Math.cos(psi),s=Math.sin(psi);return{...p,x:p.x*c+p.z*s+ox,z:-p.x*s+p.z*c+oz,yaw:p.yaw+psi}};

/* ---------- contacto: ninguna pieza atraviesa el piso ---------- */
const HULL=[];for(const x of[-1.245,-.415,.415,1.245])for(let i=0;i<10;i++){const a=i/10*Math.PI*2;for(const z of[-.06,.06])HULL.push(x+.4*Math.cos(a),.4+.4*Math.sin(a),z)}
for(const q of[[1.55,1.28,.15],[1.5,1.15,.22],[.85,1.2,.53],[.85,1.45,.5],[.3,1.5,.48],[-1.38,1.5,.2],[-1.2,1.9,.35],[-.55,2.15,.58],[-1.25,3.45,.3],[-.55,3.35,.57],[.15,3.22,.46],[.4,3.85,.24],[-1.1,3.7,.2],[-.3,3.02,.66],[1.2,.35,.25],[-1.2,.35,.25]])HULL.push(q[0],q[1],q[2],q[0],q[1],-q[2]);
const M=new T.Matrix4(),E=new T.Euler();
export function low(p){E.set(p.roll,p.yaw,p.pitch,'YXZ');M.makeRotationFromEuler(E);const e=M.elements;let m=1e9;for(let i=0;i<HULL.length;i+=3){const y=e[1]*HULL[i]+e[5]*HULL[i+1]+e[9]*HULL[i+2];if(y<m)m=y}return m}
export function place(sk,p,base=0){
  const y=base+p.h-low(p);sk.root.position.set(p.x,y,p.z);sk.root.rotation.set(p.roll,p.yaw,p.pitch,'YXZ');sk.flex.value=p.flex;sk.spin(-(p.d??p.x)/.4);return y;
}
/* distancia recorrida con aceleracion */
export function ramp(V,t0,t1){const N=600,dt=.02,a=new Float32Array(N+1);for(let i=0;i<N;i++)a[i+1]=a[i]+V*ss(t0,t1,(i+.5)*dt)*dt;return t=>{if(t<=0)return 0;const f=t/dt,i=Math.floor(f);return i>=N?a[N]+V*(t-N*dt):mix(a[i],a[i+1],f-i)}}
