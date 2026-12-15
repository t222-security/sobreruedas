import * as T from 'three';
/* Mezcla de dos escenarios a pantalla completa. Cada cambio tiene su logica:
   0 fundido, 1 barrido de velocidad, 2 nube de polvo, 3 luz de sol, 4 el agua sube, 5 entrar por la rueda,
   6 se hace de noche, 7 luz blanca, 8 pintura, 9 X electrica, 10 barras de luz */
export function mixer(R,samples){
  const mk=()=>{const t=new T.WebGLRenderTarget(4,4,{samples,type:T.UnsignedByteType,depthBuffer:true});t.texture.colorSpace=T.SRGBColorSpace;t.texture.internalFormat='RGBA8';t.texture.generateMipmaps=false;t.isXRRenderTarget=true;return t};
  let a=null,b=null;
  const u={tA:{value:null},tB:{value:null},t:{value:0},ty:{value:0},as:{value:1},T:{value:0},c:{value:new T.Vector2()},ca:{value:new T.Color()},cb:{value:new T.Color()}};
  const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
  precision highp float;varying vec2 v;uniform sampler2D tA,tB;uniform float t,as,T;uniform int ty;uniform vec2 c;uniform vec3 ca,cb;
  #define S smoothstep
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s/.97;}
  vec2 cl2(vec2 q){return 1.-abs(1.-abs(q));}
  vec3 A(vec2 q){return texture2D(tA,cl2(q)).rgb;}vec3 B(vec2 q){return texture2D(tB,cl2(q)).rgb;}
  /* desenfoque en una direccion (o radial si la direccion depende de q) */
  vec3 bA(vec2 q,vec2 d){vec3 s=vec3(0.);float j=h(gl_FragCoord.xy*.013)-.5;for(int i=0;i<18;i++)s+=A(q+d*((float(i)+j)/17.-.5));return s/18.;}
  vec3 bB(vec2 q,vec2 d){vec3 s=vec3(0.);float j=h(gl_FragCoord.xy*.017)-.5;for(int i=0;i<18;i++)s+=B(q+d*((float(i)+j)/17.-.5));return s/18.;}
  vec3 scr(vec3 a,vec3 b){return 1.-(1.-a)*(1.-clamp(b,0.,1.));}
  void main(){
    vec2 q=v,p=(v-.5)*vec2(as,1.),pc=(v-c)*vec2(as,1.);float w=sin(3.14159*t),e=t*t*(3.-2.*t);vec3 o;float mn=min(as,1.);
    if(ty==1){ /* velocidad: el mundo se estira hacia atras y aparece el siguiente entre las rayas */
      float s1=fb(vec2(p.x*.55+t*2.6,p.y*11.)),s2=n(vec2(p.x*.35+t*4.5,p.y*46.));float f=s1*.72+s2*.28;float k=S(-.20,.20,e*1.75-.38-f+(v.x-.5)*.45);
      vec2 d=vec2(.02+.22*w*w,0.);vec3 a=bA(q+vec2(e*e*.30,0.),d*step(.001,w)),b=bB(q-vec2((1.-e)*(1.-e)*.30,0.),d*step(.001,w));o=mix(a,b,k);
      float r=pow(n(vec2(p.x*.5+t*7.,p.y*70.)),9.)*2.4+pow(n(vec2(p.x*.3+t*5.,p.y*24.)),7.)*1.2;o=scr(o,mix(ca,vec3(1.,.95,.82),.75)*r*w*w);
    }else if(ty==2){ /* polvo: una nube tapa y al asentarse ya estas en el otro lugar */
      vec2 g=p*1.7/mn*.8+vec2(-t*1.1,-t*.35);float f=fb(g+.55*vec2(fb(g*1.3+4.),fb(g*1.3+9.)));float x=e*1.9-.45+(v.x-.5)*-.30;float k=S(-.16,.22,x-f);
      vec2 d=vec2(.05*w,.01*w);o=mix(bA(q+(f-.5)*.05*w,d),bB(q+(f-.5)*.05*w,d),k);
      float f2=fb(g*1.35-vec2(t*.9,0.)),lf=fb(g*1.05+vec2(.16,.20))-fb(g*1.05);float den=exp(-pow((x-f)*2.5,2.))*S(0.,.22,t)*S(1.,.72,t);float lit=.50+.62*f2+lf*2.1;vec3 dc=mix(ca,cb,S(.25,.85,t))*clamp(.22+lit*.78,.45,1.35);o=mix(o,dc,clamp(den*(.62+.62*f2),0.,.95));o=mix(o,dc,S(.35,.8,f2)*.30*w+.10*w);
    }else if(ty==3||ty==7){ /* luz: el sol (o el foco) crece, lo baña todo y al bajar hay otra escena */
      float r=length(pc);vec2 d=-(v-c)*(.22*w*w);o=mix(bA(q,d),bB(q,d),S(.30,.72,e+(.25-r*.28)));
      float g=w*w;float core=exp(-r*r*mix(16.,3.4,g))*1.15*g,ray;vec2 dn=pc/(r+1e-4);ray=.25+.95*n(dn*4.2+vec2(T*.22,3.));ray*=.35+.95*n(dn*11.+vec2(9.,-T*.3));float ry=ray*ray*exp(-r*.75)*g*1.5;
      vec3 lc=ty==3?mix(vec3(1.,.93,.74),vec3(1.,.58,.24),clamp(r*.95,0.,1.)):mix(vec3(1.),cb,clamp(r*.5,0.,1.));o=mix(o,o*(1.-.30*g)+lc*.16*g,ty==7?1.:.6);o=scr(o,lc*(core+ry+.10*g));o=mix(o,lc,clamp(core*.6,0.,.9));
    }else if(ty==4){ /* agua: la camara se hunde, burbujas, y la espuma abre a la escena siguiente */
      float hy=mix(-.12,1.22,S(0.,.60,t)),wv=sin(p.x*5.+T*2.2)*.020+sin(p.x*11.3-T*3.1)*.010+(n(vec2(p.x*3.,T*.9))-.5)*.05;float dy=q.y-(hy+wv);float un=S(.004,-.004,dy),dp=clamp(-dy,0.,1.);
      vec2 rf=vec2(sin(q.y*26.+T*3.)+n(p*7.+T)*1.4,cos(q.x*22.-T*2.6)+n(p*7.-T)*1.4)*.0075*un;vec3 a=A(q+rf);
      vec3 dw=mix(vec3(.10,.55,.62),vec3(.01,.20,.27),S(0.,1.05,dp));float cau=pow(1.-abs(n(p*6.+vec2(T*.5,-T*.35))-n(p*6.3-vec2(T*.4,T*.3))),9.);a=mix(a,mix(a*dw*1.9,dw,.35+.45*S(0.,.7,t)),un);a+=un*cau*.16*vec3(.6,1.,1.)*(1.-dp);
      a=mix(a,vec3(.93,.99,1.),S(.020,.0,abs(dy+.006+.012*(n(p*22.+T*2.)-.5)))*.85*S(0.,.08,t));
      float bu=0.,hl=0.;for(int i=0;i<4;i++){float sc=5.+float(i)*4.5;vec2 g=p*sc+vec2(float(i)*3.7+sin(T+q.y*6.)*.18,-T*(1.3+float(i)*.45));vec2 id=floor(g),f=fract(g)-.5;float r=h(id+float(i));if(r>.60){vec2 o2=(vec2(h(id+7.1),h(id+3.3))-.5)*.5;float R0=.08+.17*h(id+1.7),l=length(f-o2);bu+=S(R0,R0-.05,l)*S(R0-.11,R0-.01,l)*.9;hl+=S(.06,.0,length(f-o2-vec2(-R0*.35,R0*.4)));}}
      a+=(bu*.40+hl*.8)*un*S(.05,.35,t)*vec3(.85,1.,1.);
      float fo=fb(p*3.4/mn*.8+vec2(0.,-T*.35-t*2.))*.75+n(p*17.+vec2(0.,-T*1.2))*.25;float x=S(.40,.98,t)*1.75-.36-fo+(.5-abs(q.y-.45))*.22;float k=S(-.05,.20,x);vec3 b=B(q+(fo-.5)*.06*(1.-t));
      o=mix(a,vec3(.95,.99,1.),S(-.30,.0,x)*S(.38,.52,t));o=mix(o,b,k);
    }else if(ty==5){ /* rueda: llega rodando, crece y pasas por el centro */
      vec2 ce=mix(vec2(.5*as*.9,-.34),vec2(0.),S(0.,.55,t));vec2 g=p-ce;float R=.05*pow(62.,t)*(as>1.?1.:.86)*S(-.02,.08,t)+1e-4;float r=length(g)/R,an=atan(g.y,g.x)+t*-9.;float px=1.6*fwidth(r);
      vec2 d=-(g/vec2(as,1.))*(.16*t*t);vec3 a=bA(q,d);a*=1.-.55*exp(-max(r-1.,0.)*R*9.)*S(0.,.15,t);
      vec2 zb=(v-.5-ce/vec2(as,1.)*(1.-t))*mix(1.55,1.,S(.25,1.,t))+.5;vec3 b=B(zb);b*=mix(.55,1.,S(.15,.8,t))*(1.-.45*S(.36,.55,r)*(1.-S(.7,1.,t)));
      float kk=(r-.55)/.45,pr=sqrt(max(0.,1.-pow(2.*kk-1.,2.)));vec2 L=normalize(vec2(-.5,.8));float li=dot(normalize(g+1e-5),L)*(kk*2.-1.);vec3 ti=vec3(1.,.69,.10)*(.42+.42*pr+.34*li)+vec3(1.,.95,.8)*pow(max(0.,pr*.75+li*.45),14.)*.8;ti*=1.-.25*S(.03,.0,abs(kk-.36))-.25*S(.03,.0,abs(kk-.64));
      float tx=S(.30,.5,n(vec2(an*15.,floor(kk*1.)*3.)))*S(.09,.06,abs(kk-.5));ti=mix(ti,ti*vec3(.62,.45,.25),tx*.55);
      float fd=1.-S(.40,.66,t);float sp=abs(fract(an/6.28318*5.+.5)-.5)/5.*6.28318*r;float hub=max(S(.46-px,.46+px,r),S(.085+px,.085-px,sp)*step(r,.5))*1.;hub=max(hub,S(.22+px,.22-px,r))*step(r,.56);vec3 hc=vec3(.95,.94,.91)*(.72+.28*dot(normalize(g+1e-5),L));float br=S(.17+px,.17-px,r);hc=mix(hc,vec3(.78,.80,.84)*(.55+.7*abs(sin(an*3.+r*30.))),br);hc=mix(hc,vec3(.08),S(.07+px,.07-px,r));
      float rim=S(.46-px,.46+px,r)*step(r,.56);float hk=max(hub*fd,rim);
      o=mix(b,hc,hk);o=mix(o,ti,S(.55-px,.55+px,r));o=mix(o,a,S(1.-px,1.+px,r));
    }else if(ty==6){ /* noche: el dia se apaga hasta quedar un aro de luz, y el aro enciende la tarima */
      float r=length(pc);float ia=mix(2.1,.0,S(0.,.56,t)),ib=mix(.0,2.2,S(.44,1.,t));vec3 a=A(q);float lu=dot(a,vec3(.3,.55,.15));a=mix(a,mix(vec3(lu),a,.6)*vec3(.50,.42,.85),S(0.,.5,t));a*=S(ia+.05,ia-.62,r)*(1.-.5*S(.2,.55,t));
      vec3 b=B(q)*S(ib+.05,ib-.75,r);o=mix(a,b,S(.42,.58,t));float R=mix(.62,.30,S(.15,.6,t))*(1.+1.4*S(.72,1.,t));float an=atan(pc.y,pc.x);float g=w*w;float d=abs(r-R);float sw=.55+.45*sin(an*2.-T*5.);
      o+=vec3(1.,.70,.18)*(exp(-d*95.)*1.1+exp(-d*13.)*.36)*sw*g+vec3(.84,.15,.18)*exp(-abs(r-R*1.16)*130.)*.8*g;vec2 sg=floor(v*vec2(as,1.)*70.);float stt=step(.988,h(sg))*S(.35,.0,length(fract(v*vec2(as,1.)*70.)-.5));o+=stt*g*(.4+.6*sin(T*3.+h(sg+2.)*40.))*S(.35,.7,r);
    }else if(ty==8){ /* pintura: cae desde arriba, cubre y se vuelve piso */
      float cx=p.x*2.6/mn*.75;float dr=fb(vec2(cx,1.7))*.62+pow(n(vec2(cx*2.7,5.)),2.)*.42+.03*sin(T*1.5+cx*4.);float y=1.-q.y;float fr=S(0.,.68,t)*1.95-.62+dr;float d=fr-y;float pa=S(-.003,.004,d);float th=S(0.,.07,d);
      vec3 a=A(q+vec2(0.,-.02*t));a*=1.-.35*S(-.07,.0,d)*(1.-pa);float gl=n(vec2(cx*3.+d*1.5,d*5.-T*.3));vec3 pc2=ca*(.80+.30*gl);pc2+=vec3(1.,.75,.7)*pow(S(.0,.035,d)*S(.075,.035,d),2.)*.55;pc2+=vec3(1.,.8,.75)*pow(gl,10.)*.5*th;
      float k=S(.50,1.,t+.22*(q.y-.5)+(gl-.5)*.12);o=mix(a,mix(pc2,bB(q,vec2(0.,.05*(1.-t))),k*k*(3.-2.*k)),pa);
    }else if(ty==9){ /* X electrica: se abre como el logo */
      vec2 g=p/mn*vec2(1.,1.);float j=(fb(p*5.+vec2(T*1.7,-T*1.2))-.5)*.16;vec2 n1=normalize(vec2(.76,-.65)),n2=normalize(vec2(.76,.65));float x=min(abs(dot(g,n1)),abs(dot(g,n2)));float W=-.03+pow(t,2.1)*1.35;float d=x+j*(1.-t*.6)-W;float k=S(.012,-.012,d);
      vec2 dd=normalize(g+1e-4)*.05*w;vec3 a=bA(q,dd*.8)*(1.-.75*S(0.,.75,t));vec3 b=B((v-.5)*mix(1.25,1.,t)+.5);o=mix(a,b,k);float g2=S(0.,.12,t)*S(1.,.80,t);
      float bo=0.;for(int i=0;i<3;i++){float fi=float(i);float jj=(fb(vec2(dot(g,vec2(n1.y,-n1.x))*5.+fi*9.,T*3.2+fi*5.))-.5)*.55;float j2=(fb(vec2(dot(g,vec2(n2.y,-n2.x))*5.-fi*7.,T*3.6-fi*3.))-.5)*.55;bo+=.0045/(abs(dot(g,n1)+jj*(.35+W))+.0018)+.0045/(abs(dot(g,n2)+j2*(.35+W))+.0018);}
      float fl=.65+.35*step(.35,h(vec2(floor(T*18.),1.)));o+=vec3(.45,1.,.16)*(exp(-abs(d)*34.)*1.15+exp(-abs(d)*7.)*.28)*g2*fl;o+=vec3(.75,1.,.5)*min(bo,1.6)*g2*(1.-S(.35,.75,t))*fl*.62;
    }else if(ty==10){ /* barras de luz: la diagonal verde se vuelve la linea de la carretera */
      vec2 dr=normalize(vec2(.90,.44));float s=dot(p,dr)/(as*.5+.5)*.5+.5;float bn=floor(s*13.);float f=e*1.62-.31+(h(vec2(bn,3.))-.5)*.24;float d=s-f;float k=S(.07,-.07,d);vec2 bl=vec2(dr.x,dr.y)*.16*w*w;
      o=mix(bA(q+dr*e*e*.10,bl),bB(q-dr*(1.-e)*(1.-e)*.16,bl),k);vec3 lc=mix(vec3(.65,1.,.12),vec3(1.,.72,.12),S(.25,.75,t));float lw=n(vec2(bn,T*.5+dot(p,vec2(-dr.y,dr.x))*1.4));o=scr(o,lc*(exp(-abs(d)*22.)*1.1+exp(-abs(d)*6.)*.35)*w*(.55+.75*lw));
      float fs=pow(S(.5,.0,abs(fract(s*13.)-.5)),6.)*exp(-abs(d)*8.);o=scr(o,lc*fs*w*.8);
    }else o=mix(A(q),B(q),e);
    gl_FragColor=vec4(o,1.);}`}));m.frustumCulled=false;const sc=new T.Scene();sc.add(m);const cm=new T.OrthographicCamera(-1,1,1,-1,0,1);
  return{u,get a(){return a},get b(){return b},size(w,h){if(!a){a=mk();b=mk();u.tA.value=a.texture;u.tB.value=b.texture}if(a.width!==w||a.height!==h){a.setSize(w,h);b.setSize(w,h)}},compile(){return R.compileAsync(sc,cm)},draw(){R.setRenderTarget(null);R.render(sc,cm)}};
}
