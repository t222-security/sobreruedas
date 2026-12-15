// Patín en línea modelado con campos de distancia. Unidades: 1 = 10 cm. x = punta, y = arriba, z = lado externo.
#include <math.h>
#include <stdlib.h>
#include <string.h>
typedef struct{float x,y,z;} V;
#define MAXP 200
static float PX[8][MAXP],PY[8][MAXP]; static int PN[8];
void set_poly(int id,int n,const float*xy){PN[id]=n;for(int i=0;i<n;i++){PX[id][i]=xy[2*i];PY[id][i]=xy[2*i+1];}}
enum{SIDE,TOPV,CUFFP,FRAMEP,GUARD,HELM};
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float ss(float a,float b,float x){float t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);}
static inline float mixf(float a,float b,float t){return a+(b-a)*t;}
static inline float smin(float a,float b,float k){float h=fmaxf(k-fabsf(a-b),0)/k;return fminf(a,b)-h*h*k*.25f;}
static inline float smax(float a,float b,float k){return -smin(-a,-b,k);}
static float poly(int id,float x,float y){
  int n=PN[id];float*X=PX[id],*Y=PY[id];float d=1e9,s=1;
  for(int i=0,j=n-1;i<n;j=i,i++){
    float ex=X[j]-X[i],ey=Y[j]-Y[i],wx=x-X[i],wy=y-Y[i];
    float t=cl((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1);float bx=wx-ex*t,by=wy-ey*t;d=fminf(d,bx*bx+by*by);
    int c1=y>=Y[i],c2=y<Y[j],c3=ex*wy>ey*wx; if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s;
  }
  return s*sqrtf(d);
}
static inline float rbox(float x,float y,float z,float a,float b,float c,float r){
  float qx=fabsf(x)-a+r,qy=fabsf(y)-b+r,qz=fabsf(z)-c+r;
  float ox=fmaxf(qx,0),oy=fmaxf(qy,0),oz=fmaxf(qz,0);
  return sqrtf(ox*ox+oy*oy+oz*oz)+fminf(fmaxf(qx,fmaxf(qy,qz)),0)-r;
}
static inline float cylz(float x,float y,float z,float r,float h,float e){
  float dx=sqrtf(x*x+y*y)-r+e,dz=fabsf(z)-h+e;float ox=fmaxf(dx,0),oz=fmaxf(dz,0);
  return sqrtf(ox*ox+oz*oz)+fminf(fmaxf(dx,dz),0)-e;
}
// --- superficies base
static float foot(float x,float y,float z){
  float s=poly(SIDE,x,y);
  float zz=z+.06f*ss(-.2f,1.5f,x);
  float tp=.34f*ss(-.2f,.9f,x)*ss(1.25f,2.2f,y);
  zz/=1.f-tp;
  // la suela entra un poco hacia abajo
  zz/=1.f-.10f*(1-ss(1.05f,1.42f,y));
  float t=poly(TOPV,x,zz);
  float k=mixf(.12f,.46f,ss(1.16f,1.6f,y));
  return smax(s,t,k);
}
static inline void tubeR(float y,float*c,float*rx,float*rz){*c=-.545f+.12f*(y-2.4f);*rx=.70f+.05f*ss(2.4f,3.7f,y);*rz=.485f+.075f*ss(2.3f,3.6f,y);}
static float tube(float x,float y,float z,float off){
  float c,rx,rz;tubeR(y,&c,&rx,&rz);rx+=off;rz+=off;float qx=x-c;
  // superelipse suave
  float a=fabsf(qx)/rx,b=fabsf(z)/rz;float n=2.35f;float k0=powf(powf(a,n)+powf(b,n)+1e-9f,1.f/n);
  float gx=powf(a/k0,n-1)/rx,gz=powf(b/k0,n-1)/rz;float g=sqrtf(gx*gx+gz*gz);
  return (k0-1)/fmaxf(g,.4f);
}
static float outer(float x,float y,float z){ // silueta total para que las correas abracen la bota
  float f=foot(x,y,z)-.005f;float t=fmaxf(tube(x,y,z,.045f),1.9f-y);
  return smin(f,t,.18f);
}
// --- piezas
static float p_shell(V p){
  float f=foot(p.x,p.y,p.z);
  // surcos de diseño
  float g1=fabsf(p.y-(1.36f+.20f*ss(.5f,-1.3f,p.x)+.10f*ss(.7f,1.5f,p.x)));
  (void)g1;
  // costilla de la puntera
  float g2=fabsf(p.x-(1.12f-.35f*(p.y-1.2f)));(void)g2;
  float d=smax(f,-(f+.055f),.02f);
  // boca de la bota
  float col=p.y-(2.46f-.10f*ss(-.9f,.1f,p.x));d=smax(d,col,.03f);
  // ranura de la lengüeta
  float slot=fmaxf(fabsf(p.z+.02f)-(.175f+.05f*ss(.4f,-.1f,p.x)),fmaxf(p.x-1.02f,1.45f-p.y));
  d=smax(d,-slot,.035f);
  // ventilas laterales
  for(int i=0;i<3;i++){float cx=-.12f-.21f*i,cy=1.80f+.02f*i;float ux=p.x-cx,uy=p.y-cy;float a=.5f;float rx=ux*cosf(a)+uy*sinf(a),ry=-ux*sinf(a)+uy*cosf(a);
    float v=sqrtf(powf(fmaxf(fabsf(ry)-.10f,0),2)+rx*rx)-.034f;d=smax(d,-fmaxf(v,.2f-fabsf(p.z)),.02f);}
  // respiradero de la puntera
  for(int i=-1;i<=1;i++){float v=sqrtf(powf(fmaxf(fabsf(p.x-1.27f)-.06f,0),2)+powf(p.z+.055f-.13f*i,2))-.022f;d=smax(d,-fmaxf(v,1.35f-p.y),.015f);}
  return d;
}
static float p_cuff(V p){
  float t=tube(p.x,p.y,p.z,.045f);
  float rib=fabsf(fabsf(p.y-(2.92f+.12f*(p.x+.5f)))-.16f);(void)rib;
  float d=smax(t,-(t+.06f),.025f);
  d=smax(d,poly(CUFFP,p.x,p.y)-.02f,.035f);
  float open=fmaxf(fabsf(p.z)-(.27f+.05f*ss(2.6f,3.4f,p.y)),-(p.x+.2f));d=smax(d,-open,.04f);
  // ventana trasera y laterales
  for(int i=0;i<4;i++){float uy=p.y-(2.66f+.12f*i),v=sqrtf(powf(fmaxf(fabsf(p.z)-.13f,0),2)+uy*uy)-.032f;d=smax(d,-fmaxf(v,p.x+.9f),.02f);}
  // disco del pivote
  float pv=cylz(p.x+.55f,p.y-2.15f,fabsf(p.z)-.535f,.15f,.035f,.02f);d=smin(d,pv,.03f);
  return d;
}
static float p_liner(V p){
  float f=foot(p.x,p.y,p.z)+.075f;
  float c=.04f*expf(-powf((p.y-3.55f)/.14f,2))-.13f*(1-ss(2.15f,2.75f,p.y));
  float q=.010f*(1-ss(0,.03f,fabsf(fmodf(p.y+.02f,.20f)-.10f)))*0.f;
  float t=tube(p.x,p.y,p.z,-.045f+c-q);t=fmaxf(t,1.8f-p.y);
  float d=smin(f,t,.15f);
  float top=p.y-(3.70f-.10f*ss(-1.2f,.2f,p.x));d=smax(d,top,.14f);
  float in=fmaxf(tube(p.x,p.y,p.z,-.19f-.0f),2.1f-p.y);d=smax(d,-in,.12f);
  // el frente baja para la lengüeta
  float fr=fmaxf(fabsf(p.z)-.2f,fmaxf(-(p.x+.05f),2.5f-p.y));d=smax(d,-fr,.06f);
  return d;
}
static float p_tongue(V p){
  float sf=smin(foot(p.x,p.y,p.z)+.02f,fmaxf(tube(p.x,p.y,p.z,-.02f+.13f*ss(3.1f,3.9f,p.y)),2.0f-p.y),.25f);
  float w=.15f+.12f*ss(2.2f,3.3f,p.y);
  float puff=.02f*(1-powf(cl(fabsf(p.z+.02f)/w,0,1),2));
  float q=.012f*(1-ss(0,.035f,fabsf(fmodf(p.y+10.f,.22f)-.11f)))*ss(2.5f,2.6f,p.y);
  float d=smax(fabsf(sf-puff+q)-.05f,fabsf(p.z+.02f*ss(2.6f,1.8f,p.y))-w,.07f);
  d=smax(d,p.y-3.90f,.12f);d=smax(d,-(p.x+.05f*1.f)+0.f-.0f,.05f);d=smax(d,p.x-.98f,.05f);d=smax(d,1.6f-p.y,.05f);
  return d;
}
static float p_frame(V p){
  float az=fabsf(p.z);
  float pf=poly(FRAMEP,p.x,p.y)-.03f;
  // cortes entre ejes
  for(int i=-1;i<=1;i++){float cx=.83f*i;float tri=sqrtf(powf(fmaxf(fabsf(p.x-cx)-.10f,0),2)+powf(p.y-(i==0?.60f:.66f),2))-(i==0?.085f:.095f);pf=smax(pf,-tri,.03f);
    float sc=sqrtf(powf((p.x-cx)/1.5f,2)+powf(p.y-.17f,2))-.15f;pf=smax(pf,-sc,.04f);}
  float gap=.160f+.05f*ss(.78f,1.0f,p.y);
  float plate=smax(pf,fabsf(az-gap-.03f)-.030f,.022f);
  // relieve exterior
  float rec=poly(FRAMEP,p.x,p.y)+.055f;plate=smax(plate,-fmaxf(rec,gap+.052f-az),.015f);
  for(int i=0;i<4;i++){float cx=-1.245f+.83f*i;plate=smin(plate,cylz(p.x-cx,p.y-.40f,az-.20f,.115f,.042f,.015f),.03f);}
  // plataformas
  float a=rbox(p.x-.86f,p.y-.985f,p.z,.34f,.055f,.265f,.025f);
  float b=rbox(p.x+.86f,p.y-1.135f,p.z,.36f,.055f,.265f,.025f);
  float m=rbox(p.x,p.y-.865f,p.z,.5f,.03f,.2f,.02f);
  float d=smin(plate,smin(a,b,.02f),.05f);d=smin(d,smax(m,pf,.02f),.03f);
  return d;
}
static float band(V p,float o,float th,float s,float hw){return smax(fabsf(o-th)-th*.72f,fabsf(s)-hw,.018f);}
static float p_strap(V p){ // correa superior y correa de 45 grados
  float o=outer(p.x,p.y,p.z);
  float s1=p.y-(3.02f+.10f*(p.x+.2f));
  float a=band(p,o,.032f,s1,.105f);a=smax(a,-(p.x+.30f),.03f);
  float dx=.80f,dy=.60f;float s2=-(p.x-.12f)*dy+(p.y-2.16f)*dx;
  float b=band(p,o,.036f,s2,.12f);b=smax(b,-(p.x+.16f),.03f);b=smax(b,1.6f-p.y,.03f);
  float an=1e9;{float u=p.x+.14f,w=p.y-1.965f;float q=sqrtf(u*u+w*w);an=smax(fabsf(o-.03f)-.034f,q-.10f,.03f);an=fmaxf(an,p.z);}
  return fminf(a,fminf(b,an));
}
static float p_buckle(V p){
  float d=1e9;
  { // hebilla superior
    float o=outer(p.x,p.y,p.z);float s=p.y-(3.02f+.10f*(p.x+.2f));float u=p.x+.06f;
    float body=smax(smax(fabsf(o-.085f)-.030f,fabsf(s)-.125f,.03f),fabsf(u)-.21f,.04f);body=fmaxf(body,-p.z);
    float lever=smax(smax(fabsf(o-.128f)-.022f,fabsf(s)-.075f,.03f),fabsf(u+.07f)-.20f,.04f);lever=fmaxf(lever,-p.z);
    d=smin(body,lever,.02f);
    float r=fabsf(fmodf(p.x+10.f,.045f)-.0225f);float rack=smax(smax(fabsf(o-.066f-.012f*ss(.004f,.018f,r))-.014f,fabsf(s)-.055f,.012f),fabsf(p.x-.24f)-.16f,.02f);d=fminf(d,fmaxf(rack,-p.z));
  }
  { // hebilla de 45
    float o=outer(p.x,p.y,p.z);float s=-(p.x-.12f)*.60f+(p.y-2.16f)*.80f;float u=(p.x-.12f)*.80f+(p.y-2.16f)*.60f;u+=.10f;
    float body=smax(smax(fabsf(o-.092f)-.030f,fabsf(s)-.14f,.03f),fabsf(u)-.20f,.04f);body=fmaxf(body,-p.z);
    float lever=smax(smax(fabsf(o-.135f)-.022f,fabsf(s)-.085f,.03f),fabsf(u+.06f)-.19f,.04f);lever=fmaxf(lever,-p.z);
    d=fminf(d,smin(body,lever,.02f));
  }
  return d;
}
static float p_laces(V p){
  float o=smin(foot(p.x,p.y,p.z),10,.01f);float d=1e9;float z=p.z+.02f;
  float top[5]={.50f,.64f,.78f,.92f,1.04f};
  for(int i=0;i<4;i++){
    float m=(top[i]+top[i+1])*.5f,sl=(top[i+1]-top[i])/.46f;
    for(int s=-1;s<=1;s+=2){float q=(p.x-m)-s*sl*z;q/=sqrtf(1+sl*sl);float h=.035f+.018f*(s>0)*(1-ss(0,.10f,fabsf(z)));float oo=o-h;
      float l=sqrtf(q*q*.55f+oo*oo)-.026f;l=smax(l,fabsf(z)-.25f,.02f);d=fminf(d,l);}
  }
  for(int i=0;i<5;i++)for(int s=-1;s<=1;s+=2){float q=sqrtf(powf(p.x-top[i],2)+powf(z-s*.245f,2));float e=smax(smax(q-.045f,fabsf(o-.012f)-.02f,.01f),-(q-.018f),.008f);d=fminf(d,e);}
  return fmaxf(d,1.35f-p.y);
}
static float p_guard(V p){ // protector lateral y talonera
  float f=foot(p.x,p.y,p.z);float az=fabsf(p.z);
  float d=smax(fabsf(f-.012f)-.028f,poly(GUARD,p.x,p.y)-.02f,.03f);d=smax(d,.2f-az,.02f);
  for(int i=0;i<2;i++){float q=sqrtf(powf(p.x-(.42f+.62f*i),2)+powf(p.y-1.235f,2));d=smax(d,-smax(q-.04f,.0f-(f-.012f),.005f),.01f);}
  float h=smax(fabsf(f-.012f)-.028f,smax(p.x+1.06f+.5f*fabsf(p.y-1.45f),fabsf(p.y-1.50f)-.22f,.06f),.03f);
  return fminf(d,h);
}
static float p_helmet(V p){ // casco
  float x=p.x/1.24f,y=p.y/1.02f,z=p.z/1.0f;float k0=sqrtf(x*x+y*y+z*z),k1=sqrtf(x*x/1.5376f+y*y/1.0404f+z*z);
  float e=k1>1e-4f?k0*(k0-1)/k1:-1;
  float d=smax(e,-(e+.13f),.04f);
  d=smax(d,-(poly(HELM,p.x,p.y)),.05f);
  for(int i=-2;i<=2;i++){float w=fabsf(p.z-.29f*i);for(int j=0;j<3;j++){float L=i%2?.17f:.20f;float cx=-.52f+.52f*j+(i%2?.0f:.0f);if(abs(i)==2&&j==2)continue;
      float v=sqrtf(powf(fmaxf(fabsf(p.x-cx)-L*.7f,0),2)+w*w)-.058f;d=smax(d,-fmaxf(v,.35f-p.y),.03f);}}
  float rim=sqrtf(powf(e+.04f,2)+powf(poly(HELM,p.x,p.y)-.0f,2))-.055f;d=smin(d,rim,.03f);
  return d;
}
static float p_hstrap(V p){ // correas del casco
  float az=fabsf(p.z);float d=1e9;
  float ax[3]={.52f,-.02f,-.62f},ay[3]={-.10f,-1.12f,-.18f},azz[3]={.84f,.50f,.80f};
  for(int i=0;i<2;i++){int a=i?2:0;float bx=ax[1]-ax[a],by=ay[1]-ay[a],bz=azz[1]-azz[a];float wx=p.x-ax[a],wy=p.y-ay[a],wz=az-azz[a];
    float t=cl((wx*bx+wy*by+wz*bz)/(bx*bx+by*by+bz*bz),0,1);float qx=wx-bx*t,qy=wy-by*t,qz=wz-bz*t;d=fminf(d,sqrtf(qx*qx*.35f+qy*qy*.35f+qz*qz*3.f)-.035f);}
  float r=sqrtf(powf(sqrtf(powf(p.z*1.0f,2)+powf((p.y+1.0f)*1.15f,2))-.52f,2)*3.f+powf(p.x+.02f,2)*.4f)-.035f;if(p.y<-1.02f)d=fminf(d,r);
  float bk=rbox(p.x+.02f,p.y+1.45f,p.z,.07f,.04f,.12f,.02f);return fminf(d,bk);
}
static float wheels(V p){float d=1e9;for(int i=0;i<4;i++){float q=cylz(p.x+1.245f-.83f*i,p.y-.40f,p.z,.40f,.12f,.08f);d=fminf(d,q);}return d;}
float sdf(int id,float x,float y,float z){V p={x,y,z};switch(id){case 0:return p_shell(p);case 1:return p_cuff(p);case 2:return p_liner(p);case 3:return p_tongue(p);case 4:return p_frame(p);case 5:return p_strap(p);case 6:return p_buckle(p);case 7:return p_laces(p);case 8:return p_guard(p);case 9:return p_helmet(p);case 10:return p_hstrap(p);}return 1;}
static float scene(int set,V p){if(set==1)return fminf(p_helmet(p),p_hstrap(p));float d=wheels(p);for(int i=0;i<9;i++)d=fminf(d,sdf(i,p.x,p.y,p.z));return d;}
void grid(int id,const float*lo,float h,const int*n,float*out){
  #pragma omp parallel for schedule(dynamic,4)
  for(int i=0;i<n[0];i++)for(int j=0;j<n[1];j++)for(int k=0;k<n[2];k++)out[(size_t)(i*n[1]+j)*n[2]+k]=sdf(id,lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);
}
static void grad(int id,float*p,float*g,float e){for(int a=0;a<3;a++){float q[3]={p[0],p[1],p[2]};q[a]+=e;float A=sdf(id,q[0],q[1],q[2]);q[a]-=2*e;float B=sdf(id,q[0],q[1],q[2]);g[a]=(A-B)/(2*e);}}
void snap(int id,int n,float*P,float*N,int iters){
  #pragma omp parallel for schedule(dynamic,64)
  for(int i=0;i<n;i++){float*p=P+3*i,g[3];for(int k=0;k<iters;k++){float d=sdf(id,p[0],p[1],p[2]);grad(id,p,g,.003f);float l=g[0]*g[0]+g[1]*g[1]+g[2]*g[2];if(l<.02f)break;float s=cl(d/l,-.02f,.02f);for(int a=0;a<3;a++)p[a]-=g[a]*s;}
    grad(id,p,g,.006f);float l=sqrtf(g[0]*g[0]+g[1]*g[1]+g[2]*g[2])+1e-9f;for(int a=0;a<3;a++)N[3*i+a]=g[a]/l;}
}
void ao(int set,int n,const float*P,const float*N,float*A,int rays,float maxd){
  #pragma omp parallel for schedule(dynamic,32)
  for(int i=0;i<n;i++){const float*p=P+3*i,*m=N+3*i;float t[3],b[3];float s=m[2]>=0?1:-1,a=-1/(s+m[2]),c=m[0]*m[1]*a;t[0]=1+s*m[0]*m[0]*a;t[1]=s*c;t[2]=-s*m[0];b[0]=c;b[1]=s+m[1]*m[1]*a;b[2]=-m[1];
    float acc=0;for(int r=0;r<rays;r++){float u=(r+.5f)/rays,v=fmodf(r*.6180339887f+i*.754877f,1.f)*6.2831853f;float R=sqrtf(u),zc=sqrtf(1-u);float d[3];for(int k=0;k<3;k++)d[k]=t[k]*R*cosf(v)+b[k]*R*sinf(v)+m[k]*zc;
      float T=.03f;float hit=0;for(int k=0;k<28&&T<maxd;k++){V q={p[0]+m[0]*.012f+d[0]*T,p[1]+m[1]*.012f+d[1]*T,p[2]+m[2]*.012f+d[2]*T};float D=scene(set,q);if(D<.004f){hit=1-T/maxd*.6f;break;}T+=fmaxf(D*.85f,.012f);}
      acc+=hit;}
    A[i]=1-acc/rays;}
}
